"""Lanes crossed in one go, per atlas edge, from OSM way-level `lanes` (tools/osm/crossing-*.txt, D rows; community, ODbL).
  python3 tools/osm/match_lanes.py [--no-name-fallback]      writes pipeline/data/lanes.json
Value = lanes x 10 (uint8, 0 = unknown), the format of lens.json lanes_xing.
Per edge: a 30 m cut each side of the middle; carriageways parallel within 25 degrees. Ways with the street's own name win;
without one, only a way within 9 m. Two-way way: its lanes. One-way atlas edge: the nearest carriageway. Two-way atlas edge
on a divided road: nearest carriageway of each direction, summed; unknown if the other carriageway exists but is untagged.
Two-way atlas edge where OSM shows one one-way carriageway only (and the atlas itself has no direction for it: edge_type, edge_dir): the two
sources contradict each other, so the edge stays unknown. It is not filled from its neighbours and takes no name-level value either.
Boulevard or street-level LRT (crossed in two steps): one direction. Then the length-weighted median along +-R of the same
street (turn lanes at a junction do not make the street wider); a gap is filled where 70% of that stretch is tagged.
Other edges still unknown keep the name-level value of 23.12.2026 (tagged share >= 0.7; frozen in pipeline/data/lanes_name.json, the
script that made it was never committed), unless --no-name-fallback."""
import base64, glob, json, math, os, re, sys
import numpy as np
from shapely.geometry import LineString
from shapely.strtree import STRtree
repo = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))); out = repo + '/pipeline/data/lanes.json'; fallback = '--no-name-fallback' not in sys.argv
sys.path.insert(0, repo + '/pipeline')
from width_v22 import stretches, R
J = lambda n: json.load(open(repo + '/data/' + n + '.json', encoding='utf-8'))
d = lambda s, t: np.frombuffer(base64.b64decode(s), t)
C, Z, V, NET = J('core'), J('lens'), J('v3'), J('net')
N = d(C['nodes'], 'f4').reshape(-1, 2).astype(float); E = d(C['edges'], 'i4').reshape(-1, 2); ew = d(C['ew'], 'f4').astype(float)
ES = d(C['e_street'], 'u2'); SN = C['snames']; m = len(ew)
et = d(V['edge_type'], 'u1'); ped = (d(V.get('v43_edge_ped', V['edge_ped']), 'u1') > 0) | ((et & 4) > 0); ow = (et & 8) > 0
edir = d(V['edge_dir'], 'u1') > 0
split = (d(Z['edge_wblvd'], 'u1') == 1) | (d(NET['red'], 'u1') == 1)

def norm(n):
    n = (n or '').replace('״', '"').replace("''", '"').replace('׳', "'").replace('איינ', 'אינ').strip()
    return re.sub(r"^(שדרות|שד'|דרך|רחוב)\s+", '', n)
def same(a, b): return bool(a and b) and (a == b or a.endswith(' ' + b) or b.endswith(' ' + a))

ROAD = {'trunk', 'primary', 'secondary', 'tertiary', 'unclassified', 'residential', 'living_street'}
def rows(pat): return [l.rstrip('\n').split('|') for l in open(sorted(glob.glob(repo + '/tools/osm/' + pat))[-1], encoding='utf-8') if l[0] != '#']
def pts(s): return [tuple(map(float, p.split(','))) for p in s.split()]
G, meta = [], []
for r in rows('crossing-*.txt'):
    if r[0] != 'D' or r[3] not in ROAD: continue
    mm = re.match(r'\s*(\d+)', r[5])
    if not mm or not 1 <= int(mm.group(1)) <= 12: continue
    one = {'yes': 1, '1': 1, 'true': 1, '-1': -1}.get(r[7], 0); P = pts(r[8])
    if one == -1: P = P[::-1]
    for a, b in zip(P, P[1:]):
        if a != b: G.append(LineString([a, b])); meta.append((int(mm.group(1)), one != 0, norm(r[2]), r[1]))
tagged = {x[3] for x in meta}
U, um = [], []          # one-way carriageways without a lanes tag
for r in rows('oneway-*.txt'):
    if r[3] not in ROAD or r[1].split('/')[-1] in tagged or r[1] in tagged: continue
    P = pts(r[5]); P = P[::-1] if r[2] == '-1' else P
    for a, b in zip(P, P[1:]):
        if a != b: U.append(LineString([a, b])); um.append(norm(r[0]))
T, TU = STRtree(G), STRtree(U)
ang = lambda g: math.atan2(g.coords[-1][1] - g.coords[0][1], g.coords[-1][0] - g.coords[0][0])

raw = np.full(m, np.nan); lone = np.zeros(m, bool)
for e, (a, b) in enumerate(E):
    p0, p1 = N[a], N[b]; L = float(np.hypot(*(p1 - p0)))
    if ped[e] or L < 3: continue
    u = (p1 - p0) / L; nr = np.array([-u[1], u[0]]); mid = (p0 + p1) / 2; ea = math.atan2(u[1], u[0]); name = norm(SN[ES[e]])
    cut = LineString([mid - nr * 30, mid + nr * 30])
    def hits(tree, geoms):
        for j in tree.query(cut):
            diff = (ang(geoms[j]) - ea + math.pi) % (2 * math.pi) - math.pi
            if min(abs(diff), math.pi - abs(diff)) > math.radians(25): continue
            x = geoms[j].intersection(cut)
            if x.geom_type != 'Point': continue
            yield int(j), abs(float(np.dot(np.array(x.coords[0]) - mid, nr))), 1 if abs(diff) < math.pi / 2 else -1
    H = [(o, meta[j], s) for j, o, s in hits(T, G)]
    own = [h for h in H if same(h[1][2], name)]
    near = min((h for h in H if h[0] <= 9), key=lambda h: h[0], default=None)
    # no way carries the street's name: take the road that the nearest way (9 m) belongs to, both its carriageways
    H = own or ([h for h in H if h == near or same(h[1][2], near[1][2])] if near else [])
    if not H: continue
    H.sort(key=lambda h: h[0]); o, (n, one, nm, hw), s = H[0]
    if not one: raw[e] = n / 2 if split[e] else n; continue
    if ow[e]: raw[e] = n; continue
    other = next((h for h in H[1:] if h[1][1] and h[2] == -s), None)
    if other: raw[e] = (n + other[1][0]) / 2 if split[e] else n + other[1][0]; continue
    if any(s2 == -s and (same(um[j], name) if own else same(um[j], H[0][1][2]) or o2 <= 9) for j, o2, s2 in hits(TU, U)): continue
    if edir[e]: raw[e] = n
    else: lone[e] = True

mid = (N[E[:, 0]] + N[E[:, 1]]) / 2; ST = stretches(ES, mid, R)
val = np.zeros(m)
for e in range(m):
    if ped[e] or lone[e]: continue
    idx = ST[e]; idx = idx[~ped[idx]]; ok = ~np.isnan(raw[idx])
    if not ok.any(): continue
    if np.isnan(raw[e]) and ew[idx][ok].sum() < 0.7 * ew[idx].sum(): continue
    v, w = raw[idx][ok], ew[idx][ok]; k = np.argsort(v); c = np.cumsum(w[k]); val[e] = v[k][np.searchsorted(c, c[-1] / 2)]
new = np.round(val * 10).astype(np.uint8)
old = d(json.load(open(repo + '/pipeline/data/lanes_name.json'))['lanes_xing'], 'u1')
fb = (new == 0) & (old > 0) & ~ped & ~lone
if fallback: new = np.where(fb, old, new)
km = lambda k: round(float(ew[k].sum() / 1000), 1)
meta_out = {'src': 'OpenStreetMap (community), way-level lanes, Geofabrik ' + os.path.basename(sorted(glob.glob(repo + '/tools/osm/crossing-*.txt'))[-1])[9:-4],
            'cover': 0.7, 'xing_lanes': [2.0, 6.0], 'km': km(new > 0)}
json.dump({'lanes_xing': base64.b64encode(new.astype(np.uint8).tobytes()).decode(), 'meta': meta_out}, open(out, 'w'), ensure_ascii=False)
both = (old > 0) & (val > 0)
print(json.dumps({'old_km': km(old > 0), 'new_km': km(new > 0), 'per_edge_km': km(val > 0), 'name_fallback_km': km(fb) if fallback else 0, 'lone_unknown_km': km(lone), 'lone_had_name_value_km': km(lone & (old > 0)), 'road_km': km(~ped),
    'both_km': km(both), 'agree_within_half_lane': round(float(ew[both & (np.abs(val * 10 - old) <= 5)].sum() / ew[both].sum()), 3),
    'per_edge_lower': round(float(ew[both & (val * 10 < old - 5)].sum() / ew[both].sum()), 3), 'per_edge_higher': round(float(ew[both & (val * 10 > old + 5)].sum() / ew[both].sum()), 3)}))
