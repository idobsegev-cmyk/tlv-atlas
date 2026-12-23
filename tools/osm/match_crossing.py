"""Section 39: what the street is like to cross, per atlas edge, from OSM (community, ODbL) and the city's speed layer (387).

For each edge a line across the street at its middle (45 m each way) is cut against:
  - OSM one-way carriageways (tools/osm/oneway-*.txt): two carriageways of the same road running opposite ways, 4-60 m apart and
    one of them within 30 m of the centreline, make a divided road; sep = the distance between their centrelines.
  - OSM barriers (tools/osm/crossing-*.txt, fence / railing / guard rail / jersey barrier, not walls or hedges) parallel to the
    edge (25 degrees): between the two carriageways = a fenced median; at the kerb of an undivided street (the building line minus
    the sidewalk, 1.5 m in, 1 m out) = a kerb railing.
  - the city's posted speed (tools/sources/raw/gis-speed.json, layer 387 of 6.12.2026): the segment parallel to the edge and nearest
    to its middle, within 15 m.
  - OSM pedestrian crossings (nodes): how many within 12 m of the edge, and how many of them have a refuge island (crossing:island=yes).
Writes pipeline/data/xing39.json: sep_dm, fmed, krail, speed, xn, xisl (uint8, base64; 255 = none or not found).
  python3 tools/osm/match_crossing.py
"""
import base64, glob, json, math, os
import numpy as np
from shapely.geometry import LineString, Point
from shapely.strtree import STRtree

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
ROAD = {'motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'unclassified', 'residential'}
FENCE = {'fence', 'railing', 'guard_rail', 'jersey_barrier', 'handrail'}
dec = lambda s, t: np.frombuffer(base64.b64decode(s), t)
b64 = lambda a: base64.b64encode(np.asarray(a, np.uint8).tobytes()).decode('ascii')
ang = lambda g: math.atan2(g.coords[-1][1] - g.coords[0][1], g.coords[-1][0] - g.coords[0][0])
par = lambda a, b, t: abs((a - b + math.pi / 2) % math.pi - math.pi / 2) <= math.radians(t)


def segs(pts):
    return [LineString([pts[i], pts[i + 1]]) for i in range(len(pts) - 1) if pts[i] != pts[i + 1]]


def main():
    C = json.load(open(os.path.join(ROOT, 'data', 'core.json'))); Z = json.load(open(os.path.join(ROOT, 'data', 'lens.json')))
    P = C['proj']; loc = lambda lon, lat: ((lon - P['lon0']) * P['kx'], (lat - P['lat0']) * P['ky'])
    N = dec(C['nodes'], np.float32).reshape(-1, 2).astype(float); E = dec(C['edges'], np.int32).reshape(-1, 2); m = len(E)
    corr = dec(Z['corr_m'], np.uint8).astype(float); sw = dec(Z['sw_dm'], np.uint8).astype(float)
    ow, bars, xs = [], [], []
    for l in open(sorted(glob.glob(os.path.join(ROOT, 'tools', 'osm', 'oneway-*.txt')))[-1], encoding='utf-8'):
        if l[0] == '#': continue
        r = l.rstrip('\n').split('|')
        if r[3] not in ROAD: continue
        pts = [tuple(map(float, p.split(','))) for p in r[5].split()]
        ow += segs(pts[::-1] if r[2] == '-1' else pts)
    for l in open(sorted(glob.glob(os.path.join(ROOT, 'tools', 'osm', 'crossing-*.txt')))[-1], encoding='utf-8'):
        r = l.rstrip('\n').split('|')
        if r[0] == 'B' and r[2] in FENCE: bars += segs([tuple(map(float, p.split(','))) for p in r[4].split()])
        if r[0] == 'C': xs.append((tuple(map(float, r[6].split(','))), r[3] == 'yes'))
    S = json.load(open(os.path.join(ROOT, 'tools', 'sources', 'raw', 'gis-speed.json')))
    sp, spv = [], []
    for g, a in S['features']:
        for part in g:
            for s in segs([loc(*q) for q in part]): sp.append(s); spv.append(int(a.get('speed') or 0))
    T_ow, T_b, T_sp = STRtree(ow), STRtree(bars), STRtree(sp)
    T_x = STRtree([Point(p) for p, _ in xs]); oa = [ang(g) for g in ow]; ba = [ang(g) for g in bars]; sa = [ang(g) for g in sp]
    out = {k: np.full(m, 255, np.uint8) for k in ('sep_dm', 'speed')}
    out.update({k: np.zeros(m, np.uint8) for k in ('fmed', 'krail', 'xn', 'xisl')})
    for i, (a, b) in enumerate(E):
        p0, p1 = N[a], N[b]; L = float(np.hypot(*(p1 - p0)))
        if L < 3: continue
        d = (p1 - p0) / L; nr = np.array([-d[1], d[0]]); mid = (p0 + p1) / 2; ea = math.atan2(d[1], d[0])
        cut = LineString([mid - nr * 45, mid + nr * 45]); edge = LineString([p0, p1])
        off = lambda g: (lambda x: float(np.dot(np.array(x.coords[0]) - mid, nr)) if x.geom_type == 'Point' else None)(g.intersection(cut))
        pos, neg = [], []
        for j in T_ow.query(cut):
            if not par(oa[j], ea, 30): continue
            o = off(ow[j])
            if o is None: continue
            (pos if abs((oa[j] - ea + math.pi) % (2 * math.pi) - math.pi) < math.pi / 2 else neg).append(o)
        best = None
        for o1 in pos:
            for o2 in neg:
                s = abs(o1 - o2)
                if 4 <= s <= 60 and min(abs(o1), abs(o2)) <= 30 and (best is None or s < best[0]): best = (s, min(o1, o2), max(o1, o2))
        if best: out['sep_dm'][i] = min(254, round(best[0] * 4))      # quarter metres, so up to 63 m fit
        kerb = (corr[i] / 2 - sw[i] / 10) if corr[i] not in (0, 255) and sw[i] < 250 else None
        for j in T_b.query(cut):
            if not par(ba[j], ea, 25): continue
            o = off(bars[j])
            if o is None: continue
            if best and best[1] + 1 < o < best[2] - 1: out['fmed'][i] = 1
            elif not best and kerb and kerb - 1.5 <= abs(o) <= kerb + 1.0: out['krail'][i] = 1
        bs = None
        for j in T_sp.query(edge.buffer(15)):
            if not par(sa[j], ea, 25): continue
            dd = sp[j].distance(Point(mid))
            if dd <= 15 and (bs is None or dd < bs[0]): bs = (dd, spv[j])
        if bs: out['speed'][i] = bs[1]
        near = [k for k in T_x.query(edge.buffer(12))]
        out['xn'][i] = min(254, len(near)); out['xisl'][i] = min(254, sum(xs[k][1] for k in near))
    res = {k: b64(v) for k, v in out.items()}
    res['src'] = {'osm': os.path.basename(sorted(glob.glob(os.path.join(ROOT, 'tools', 'osm', 'crossing-*.txt')))[-1]), 'speed': 'TLV GIS layer 387, imported 6.12.2026'}
    json.dump(res, open(os.path.join(ROOT, 'pipeline', 'data', 'xing39.json'), 'w'), separators=(',', ':'))
    ew = dec(C['ew'], np.float32).astype(float); km = lambda k: round(float(ew[k].sum() / 1000), 1)
    print(json.dumps({'divided_km': km(out['sep_dm'] < 255), 'fenced_median_km': km(out['fmed'] > 0), 'kerb_rail_km': km(out['krail'] > 0),
                      'speed_matched_km': km(out['speed'] < 255), 'speed_km': {int(s): km(out['speed'] == s) for s in np.unique(out['speed']) if s < 255},
                      'edges_with_crossing': km(out['xn'] > 0), 'with_island': km(out['xisl'] > 0)}, ensure_ascii=False))


if __name__ == '__main__':
    main()
