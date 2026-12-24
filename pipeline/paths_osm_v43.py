"""Section 43 (night of 23-24.12.2026): footpaths that no city layer has, from OpenStreetMap, added to conn.json `ways`.

Section 32 drew the ways that are not streets from the city's layers. The city has no layer of park and promenade footpaths, so
paths without a bike path were missing (Yarkon park, Darom park, HaHorshot, the shore). Ido approved OSM as a community source on
21.12 and asked for these paths in every mode on 23.12 (build chat, turns 161 and 166, with the overnight go-ahead of turn 171).

Input: tools/osm/paths-<date>.txt (workflow osm-paths: highway = footway, path, pedestrian, steps, cycleway, track, bridleway;
sidewalks and crossings left out). Each OSM way is cut into the runs that lie away from every street of the network and from
every way already in conn.json: what is left is a path of its own. A run must be 20 m long (steps 8 m) and lie inside the city.
Outside the parks, a run that keeps along a street for 70% of its length is that street's pavement, and stays out.

Written: the new ways are appended to conn.json `ways` with k = 5 (footpath), and 2 / 4 (footbridge, underpass) only for those seen in the
aerial photo (BRIDGES). No bicycle paths: those come only from the city's layer;
n = the OSM name when it is not a street's;
w = 0 and y = 0 (OSM does not say), two = 1; `osm` = 1 on these ways and 0 on the city's; `g` from the gardens of conn.json; `ch`
recomputed over all ways. `src` names both sources. The step is idempotent: ways with osm = 1 are dropped before it runs.
The score of a park (270-hood-profile.js) counts them: Yarkon 59 -> 69, HaHorshot 65 -> 72, Darom 78 -> 82. No other score reads `ways`. The ways to stations and places do not walk on them either: an end that
stops at a fence looks the same as one that meets the street.

  python3 -I pipeline/paths_osm_v43.py [--osm tools/osm/paths-2026-12-23.txt] [--data data] [--out data/conn.json]
Needs numpy and scipy.
"""
import argparse, base64, glob, json, os, re
import numpy as np
from scipy.spatial import cKDTree

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
STEP = 4.0        # m between sample points
NEAR_ST = 11.0    # m from a street's centre line: a footway this close runs along the street (an untagged sidewalk)
SIDE = 3.0        # m beyond half the street's width, for wide streets
NEAR_W = 7.0      # m from a way already drawn: the same way
MIN_RUN, MIN_STEPS = 20.0, 8.0
# Bridges and underpasses were looked at one by one in the city's aerial photo of August 2022 (24.12.2026). Of the 50 that OSM has and the city's
# layer does not, one is a footbridge of its own (גשר נחושתן, over the park line). The others are the pavement of a street's bridge (20), a ramp or
# a second copy of a bridge the city's layer has (5), a passage of one building, a hotel or an army base (7), and stairs to a garage, a pier, a
# building site or something the photo does not settle (17).
BRIDGES = {'200854892'}
CITY_SRC = 'שכבות הגשרים (550), שבילי האופניים (577) והרחובות (507), עיריית תל אביב-יפו'


def dec(s, t):
    return np.frombuffer(base64.b64decode(s), dtype=t)


def enc(a):
    return base64.b64encode(np.asarray(a).tobytes()).decode('ascii')


def sample(a, step=STEP):
    out, s0 = [], 0.0
    for p, q in zip(a[:-1], a[1:]):
        L = np.hypot(*(q - p))
        if L < 1e-6:
            continue
        n = max(1, int(np.ceil(L / step)))
        for t in np.arange(n) / n:
            out.append((*(p + t * (q - p)), s0 + t * L, *((q - p) / L)))
        s0 += L
    d = a[-1] - a[-2]; d = d / max(np.hypot(*d), 1e-6)
    out.append((*a[-1], s0, *d))
    return np.array(out)


def thin(a, tol=0.6):
    if len(a) < 3:
        return a
    keep = np.zeros(len(a), bool); keep[[0, -1]] = True
    st = [(0, len(a) - 1)]
    while st:
        i, j = st.pop()
        if j - i < 2:
            continue
        d = a[j] - a[i]; L = np.hypot(*d); v = a[i + 1:j] - a[i]
        h = np.abs(v[:, 0] * d[1] - v[:, 1] * d[0]) / L if L > 1e-6 else np.hypot(*v.T)
        k = int(h.argmax())
        if h[k] > tol:
            keep[i + 1 + k] = True; st += [(i, i + 1 + k), (i + 1 + k, j)]
    return a[keep]


def length(a):
    return float(np.hypot(*np.diff(a, axis=0).T).sum())


def inside(r, x, y):
    a, b = r, np.roll(r, 1, axis=0)
    c = (a[:, 1] > y) != (b[:, 1] > y)
    with np.errstate(divide='ignore', invalid='ignore'):
        return bool((c & (x < (b[:, 0] - a[:, 0]) * (y - a[:, 1]) / (b[:, 1] - a[:, 1]) + a[:, 0])).sum() % 2)


def polys(L):
    cnt = dec(L['cnt'], np.uint16); xy = dec(L['xy'], np.int16).reshape(-1, 2).astype(float)
    out, i = [], 0
    for n in cnt.tolist():
        out.append(xy[i:i + n]); i += n
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--osm', default=sorted(glob.glob(os.path.join(ROOT, 'tools/osm/paths-*.txt')))[-1])
    ap.add_argument('--data', default=os.path.join(ROOT, 'data')); ap.add_argument('--out', default=os.path.join(ROOT, 'data/conn.json'))
    o = ap.parse_args()
    J = lambda f: json.load(open(os.path.join(o.data, f), encoding='utf-8'))
    C, L, B, conn = J('core.json'), J('lens.json'), J('base.json'), J('conn.json')
    N = dec(C['nodes'], np.float32).reshape(-1, 2).astype(float); E = dec(C['edges'], np.int32).reshape(-1, 2)
    width = dec(L['corr_m'], np.uint8).astype(float)
    snames = set(C['snames']) | set(C['snames0'])

    # the ways already in conn.json, without an earlier run of this step
    W = conn['ways']; cnt = dec(W['cnt'], np.uint16); xy = dec(W['xy'], np.int16).reshape(-1, 2).astype(float)
    keys = ['k', 'n', 'g', 'w', 'y', 'two', 'len', 'ch']
    osm_old = W.get('osm') or [0] * len(cnt)
    ways, i = [], 0
    for j, n in enumerate(cnt.tolist()):
        a = xy[i:i + n]; i += n
        if osm_old[j]:
            continue
        ways.append(dict({k: W[k][j] for k in keys}, a=a, osm=0))
    n_city = len(ways)

    # the street network as points with the street's width
    q, own, head = [], [], []
    for e, (a, b) in enumerate(E):
        v = N[b] - N[a]; D = np.hypot(*v); n = max(1, int(np.ceil(D / STEP)))
        for t in (np.arange(n) + .5) / n:
            q.append(N[a] + t * v); own.append(e); head.append(np.arctan2(v[1], v[0]))
    q, own, head = np.array(q), np.array(own), np.array(head); tree = cKDTree(q)
    wt = cKDTree(np.vstack([sample(w['a'])[:, :2] for w in ways]))
    city = [r for r in polys(B['city']) if len(r) > 3]
    lo, hi = np.vstack(city).min(0), np.vstack(city).max(0)
    gard = [(g['n'], np.array(ring, float).reshape(-1, 2)) for g in conn['gardens'] for ring in (g.get('r') or [])]
    gard = [(nm, r, r.min(0), r.max(0)) for nm, r in gard if len(r) > 3]

    def in_city(x, y):
        return lo[0] <= x <= hi[0] and lo[1] <= y <= hi[1] and any(inside(r, x, y) for r in city)

    def garden(a):
        S = sample(a, 12)[:, :2]; c = {}
        for x, y in S:
            for nm, r, l0, h0 in gard:
                if l0[0] <= x <= h0[0] and l0[1] <= y <= h0[1] and inside(r, x, y):
                    c[nm] = c.get(nm, 0) + 1; break
        nm = max(c, key=c.get) if c else ''
        return nm if re.match(r'(פארק|גן |גני |חוף |יער|חורשת )', nm) and '-' not in nm and c[nm] >= 0.5 * len(S) else ''

    def free(S, on_bridge):
        """Samples that are a path of their own: away from every street (a bridge or an underpass crosses one) and every way."""
        dw, _ = wt.query(S[:, :2])
        ok = dw > NEAR_W
        if not on_bridge:
            dd, ii = tree.query(S[:, :2], k=6)
            near = (dd < NEAR_ST) | (dd < width[own[ii]] / 2 + SIDE)
            ok &= ~near.any(1)
        return ok

    def pavement(a):
        """The share of a path that runs along a street (same heading, up to 20 m from its middle, or half its width and 9 m): the street's own pavement."""
        S = sample(a); dd, ii = tree.query(S[:, :2], k=12)
        turn = np.abs(((np.arctan2(S[:, 4], S[:, 3])[:, None] - head[ii] + np.pi / 2) % np.pi) - np.pi / 2)
        return float(((dd < np.maximum(20, width[own[ii]] / 2 + 9)) & (turn < np.radians(22))).any(1).mean())

    # green areas (gardens, parks, beaches, campuses as the base map draws them) and buildings
    def boxed(rs):
        return [(r, r.min(0), r.max(0)) for r in rs if len(r) > 3]
    green = boxed(polys(B['green']) + polys(conn['parks']) + polys(B['beach']))
    bld = boxed(polys(B['bld']))
    gtree = cKDTree(np.vstack([r for r, _, _ in green])) if green else None

    def within(rs, x, y):
        return any(l0[0] <= x <= h0[0] and l0[1] <= y <= h0[1] and inside(r, x, y) for r, l0, h0 in rs)

    cand, seen = [], 0
    for line in open(o.osm, encoding='utf-8'):
        if line.startswith('#') or not line.strip():
            continue
        f = line.rstrip('\n').split('|')
        if len(f) < 10:
            continue
        nm, wid, hw, br, tn, foot, bic, _, _, pts = f[:10]
        if (br == '1' or tn == '1') and wid not in BRIDGES:
            continue
        a = np.array([[float(v) for v in p.split(',')] for p in pts.split()])
        keep = np.r_[True, np.hypot(*np.diff(a, axis=0).T) > 0.05]
        a = a[keep]
        if len(a) < 2:
            continue
        seen += 1
        br, tn = br == '1', tn == '1'
        S = sample(a); ok = free(S, br or tn); s = S[:, 2]
        # a bicycle path is drawn only where the city's own layer has one. Of the 53 that OSM adds none is marked as one in the aerial photo:
        # they are park paths where riding is allowed (footpaths here), second copies of the city's paths, and a pump track (left out)
        if hw == 'cycleway' and foot not in ('yes', 'designated', 'permissive'):
            continue
        k = 4 if tn else 2 if br else 5
        need = MIN_STEPS if hw == 'steps' else MIN_RUN
        j = 0
        while j < len(S):
            if not ok[j]:
                j += 1; continue
            e = j
            while e + 1 < len(S) and ok[e + 1]:
                e += 1
            if s[e] - s[j] >= need:
                r = S[j:e + 1, :2]
                m = r[len(r) // 2]
                if in_city(*m) and not within(bld, *m):
                    G = sample(r, 10)[:, :2]
                    gf = float(np.mean([within(green, x, y) for x, y in G]))
                    cand.append(dict(k=k, a=r, n=nm if nm and nm not in snames and not re.fullmatch(r'[\d\s/.-]+', nm) else '', g='', w=0, y=0, two=1, osm=1,
                                     gf=gf, L=length(r), hw=hw, special=br or tn))
            j = e + 1

    # a run outside a green area is kept only when both its ends meet the network: a street, a way, or another run.
    # That keeps the passages between streets and drops the stubs into courtyards and parking lots.
    ends = np.array([w['a'][z] for w in cand for z in (0, -1)])
    cp = [sample(w['a'], 6)[:, :2] for w in cand]; cown = np.repeat(np.arange(len(cand)), [len(z) for z in cp]); ctree = cKDTree(np.vstack(cp))

    def meets(i, pt):
        if tree.query(pt)[0] < 18 or wt.query(pt)[0] < 12:
            return True
        return any(j != i for j in cown[ctree.query_ball_point(pt, 8)].tolist())
    added, along = [], 0
    for i, w in enumerate(cand):
        if w['gf'] < 0.5 and not w['special'] and pavement(w['a']) >= 0.7:
            along += 1; continue
        if w['special']:
            ok = True
        elif w['hw'] == 'steps':   # stairs lead somewhere: both ends meet the network
            ok = meets(i, w['a'][0]) and meets(i, w['a'][-1])
        elif w['gf'] >= 0.5:   # in a park: a short piece only when it joins something
            ok = w['L'] >= 30 or (meets(i, w['a'][0]) and meets(i, w['a'][-1]))
        else:
            ok = w['L'] >= 40 and meets(i, w['a'][0]) and meets(i, w['a'][-1])
        if ok:
            added.append(w)
    for w in added:
        w['len'] = int(round(length(w['a']))); w['g'] = garden(w['a'])
    ways += added

    # chains of ways that meet within 30 m (section 32): how far out on the map a way is drawn
    pts = [sample(w['a'], 10)[:, :2] for w in ways]; own2 = np.repeat(np.arange(len(ways)), [len(z) for z in pts]); T2 = cKDTree(np.vstack(pts))
    root = list(range(len(ways)))

    def find(i):
        while root[i] != i:
            root[i] = root[root[i]]; i = root[i]
        return i
    for i, w in enumerate(ways):
        for end in (w['a'][0], w['a'][-1]):
            for j in set(own2[T2.query_ball_point(end, 30)].tolist()):
                root[find(i)] = find(j)
    total = {}
    for i, w in enumerate(ways):
        total[find(i)] = total.get(find(i), 0) + length(w['a'])
    out_xy, out_cnt = [], []
    for i, w in enumerate(ways):
        w['ch'] = int(round(total[find(i)]))
        a = thin(w['a']) if w['osm'] else w['a']
        out_xy.append(np.round(a)); out_cnt.append(len(a))
    conn['ways'] = {'k': [w['k'] for w in ways], 'cnt': enc(np.array(out_cnt, np.uint16)), 'xy': enc(np.vstack(out_xy).astype(np.int16)), 'ex': None,
                    'n': [w['n'] for w in ways], 'g': [w['g'] for w in ways], 'w': [w['w'] for w in ways], 'y': [w['y'] for w in ways],
                    'two': [w['two'] for w in ways], 'len': [int(w['len']) for w in ways], 'ch': [w['ch'] for w in ways],
                    'osm': [w['osm'] for w in ways],
                    'src': CITY_SRC + '; שבילים בפארקים ובטיילת מ-OpenStreetMap (%d, מקור קהילתי)' % len(added)}
    json.dump(conn, open(o.out, 'w', encoding='utf-8'), separators=(',', ':'), ensure_ascii=False)
    print('osm ways read', seen, '| candidate runs', len(cand), '| city ways', n_city, '| added', len(added), '| in green', sum(w['gf'] >= .5 for w in added), '| left out, a street\'s own pavement', along)
    for k, nm in ((5, 'footpaths'), (2, 'footbridges'), (4, 'underpasses')):
        z = [w['len'] for w in added if w['k'] == k]
        print('  ', nm, len(z), 'km', round(sum(z) / 1000, 1))
    gz = {}
    for w in added:
        if w['g']:
            gz[w['g']] = gz.get(w['g'], 0) + w['len']
    for g, v in sorted(gz.items(), key=lambda x: -x[1])[:12]:
        print('   in', g, round(v / 1000, 1), 'km')


if __name__ == '__main__':
    main()
