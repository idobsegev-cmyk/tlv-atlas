"""Section 32 (23.12.2026): the ways that are not streets and are made for walking and riding, for the map.

The street network (core.json) has the streets, and 39 km of paths and car-free streets that the city lists with them. It does
not have most footbridges and underpasses, the bicycle paths that run on their own (the promenade, Yarkon park, bridges over the
Ayalon), and some short footpaths. This step collects them from the city's layers and writes conn.json `ways`:

  bridges (550)   t_yeud "גשר להולכי רגל" and "מעבר תת קרקעי להולכי רגל". Bridges for cars, trains and road signs are left out, and so
                  are the bridges that belong to one building (PRIVATE below): nothing open says who may cross them, and when.
  bike paths (577) the parts that do not run along a street. A path within the street's own width (building front to building
                  front, lens.json corr_m) and in line with it belongs to the street, when the street is marked as having a path.
  streets (507)   footpaths ("שביל", "משעול", "סמטת", campus ways "מתחם") and footbridges that the network left out.

`ways`: {k, xy, cnt, n, g, w, y, two, len, ch, src}. k: 1 bike path, 2 footbridge, 3 footbridge with a bike path, 4 underpass,
5 footpath, 6 underpass with a bike path. n: a name or "". g: the garden it runs through or "". w: width in dm, 0 unknown.
y: year built, 0 unknown. two: 1 both ways, 0 one way, 2 unknown. len: metres. ch: metres of the whole chain of ways it is part of.

The page draws them in every map view, stronger when walking or riding. They carry no score, and no score reads them: the walking
times still go around a missing bridge (docs/ways-v32.md lists the bridges that would shorten them).

  python3 -I pipeline/paths_v32.py --raw <folder of the city's layers> [--data data] [--out data/conn.json] [--report FILE]
"""
import argparse, base64, heapq, json, os, re
import numpy as np
from scipy.spatial import cKDTree

STEP = 4.0        # m between sample points
NEAR = 12.0       # m from the street's line: on the street, whatever its width
SIDE = 4.0        # m added to half the street's width
JOIN = 28.0       # m a run goes on along its own line past the last point off the street, to meet the street
MIN_RUN = 20.0    # m, a shorter run is the edge of a junction
PRIVATE = {120: 'לב דיזנגוף, דרום', 121: 'לב דיזנגוף, צפון', 142: 'מגדל המוזיאון', 144: 'מגדל נווה צדק', 145: 'מלון קרלטון', 146: 'הקריה', 154: 'בית חולים איכילוב'}
NAMES = {414: 'גשר יהודית (יצחק נבון)', 115: 'גשר בבלי', 113: 'גשר שבע טחנות', 101: 'גשר גני התערוכה', 119: 'גשר תחנת סבידור מרכז – הבורסה',
         132: 'גשר עזריאלי – תחנת השלום', 126: 'גשר ווקופ', 135: 'גשר התערוכה', 122: 'גשר המשאלות', 117: 'גשר הילטון', 129: 'גשר הילטון', 139: 'גשר ראש ציפור',
         149: 'גשר המכבייה', 166: 'גשר ויליאם מאן', 168: 'גשר איינשטיין', 158: 'גשר אנדרומדה', 131: 'גשר צ׳ארלס קלור', 127: 'גשר אתרים'}
FOOT = ('שביל', 'משעול', 'סמטת', 'מתחם', 'טיילת', 'מדרגות', 'רחבה')


def dec(s, t):
    return np.frombuffer(base64.b64decode(s), dtype=t)


def enc(a):
    return base64.b64encode(np.asarray(a).tobytes()).decode('ascii')


def load(p):
    return json.load(open(p, encoding='utf-8'))


def lines(path, P):
    for f in load(path)['features']:
        g = f['geometry']
        if not g:
            continue
        for ln in (g['coordinates'] if g['type'] == 'MultiLineString' else [g['coordinates']]):
            if len(ln) < 2:
                continue
            a = np.array([[(c[0] - P['lon0']) * P['kx'], (c[1] - P['lat0']) * P['ky']] for c in ln])
            keep = np.r_[True, np.hypot(*np.diff(a, axis=0).T) > 0.05]
            if keep.sum() > 1:
                yield f['properties'], a[keep]


def sample(a, step=STEP):
    """Points along a polyline with their chainage and heading; the vertices are kept."""
    out = []
    s0 = 0.0
    for p, q in zip(a[:-1], a[1:]):
        L = np.hypot(*(q - p)); n = max(1, int(np.ceil(L / step)))
        for t in np.arange(n) / n:
            out.append((*(p + t * (q - p)), s0 + t * L, *((q - p) / L)))
        s0 += L
    d = (a[-1] - a[-2]) / np.hypot(*(a[-1] - a[-2]))
    out.append((*a[-1], s0, *d))
    return np.array(out)


def thin(a, tol=0.6):
    """Douglas-Peucker."""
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


TWO = {'דו סטרי': 1, 'חד סטרי': 0}


def year(p):
    try: y = int(p.get('bitzua') or 0)
    except ValueError: return 0
    return y if 1980 < y < 2027 else 0


def length(a):
    return float(np.hypot(*np.diff(a, axis=0).T).sum())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--raw', required=True); ap.add_argument('--data', default='data'); ap.add_argument('--out', default='data/conn.json'); ap.add_argument('--report')
    o = ap.parse_args()
    C, L = load(os.path.join(o.data, 'core.json')), load(os.path.join(o.data, 'lens.json'))
    conn = load(os.path.join(o.data, 'conn.json'))
    P = C['proj']; N = dec(C['nodes'], np.float32).reshape(-1, 2).astype(float); E = dec(C['edges'], np.int32).reshape(-1, 2)
    ew = dec(C['ew'], np.float32); width = dec(L['corr_m'], np.uint8).astype(float); bike = dec(L['edge_bike'], np.uint8)
    # the network as points, each with its edge and heading
    q, own, head = [], [], []
    for e, (a, b) in enumerate(E):
        v = N[b] - N[a]; D = np.hypot(*v); n = max(1, int(np.ceil(D / STEP)))
        for t in (np.arange(n) + .5) / n:
            q.append(N[a] + t * v); own.append(e); head.append(v / max(D, 1e-6))
    q, own, head = np.array(q), np.array(own), np.array(head); tree = cKDTree(q)

    def beside(S, only_paths):
        """For each sample: does it belong to a street of the network."""
        dd, ii = tree.query(S[:, :2], k=12)
        r = np.zeros(len(S), bool)
        for k in range(ii.shape[1]):
            e = own[ii[:, k]]; par = np.abs((head[ii[:, k]] * S[:, 3:5]).sum(1)) > 0.85
            has = bike[e] > 0 if only_paths else np.ones(len(S), bool)
            r |= has & par & ((dd[:, k] < NEAR) | (dd[:, k] < width[e] / 2 + SIDE))
        # crossing a street at an angle is not running along it
        return r

    def runs(a, only_paths):
        S = sample(a); off = ~beside(S, only_paths); s = S[:, 2]; out = []
        i = 0
        while i < len(S):
            if not off[i]:
                i += 1; continue
            j = i
            while j + 1 < len(S) and (off[j + 1] or (s[min(len(S) - 1, j + 6)] - s[j] < 6 * STEP + 1 and off[j + 1:j + 7].any())):
                j += 1
            if s[j] - s[i] >= MIN_RUN:
                u = np.searchsorted(s, s[i] - JOIN); v = min(len(S) - 1, np.searchsorted(s, s[j] + JOIN))
                out.append(S[u:v + 1, :2])
            i = j + 1
        return out

    # gardens, for a name
    gard = []
    for f in load(os.path.join(o.raw, 'green_areas.geojson'))['features']:
        g, p = f['geometry'], f['properties']
        nm = (p.get('shem_gan') or p.get('shem') or p.get('name') or '').strip()
        if not g or not nm:
            continue
        for poly in (g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]):
            if not poly or len(poly[0]) < 4:
                continue
            r = np.array([[(c[0] - P['lon0']) * P['kx'], (c[1] - P['lat0']) * P['ky']] for c in poly[0]])
            gard.append((nm, r, r.min(0), r.max(0)))

    def inside(r, x, y):
        a, b = r, np.roll(r, 1, axis=0)
        c = (a[:, 1] > y) != (b[:, 1] > y)
        with np.errstate(divide='ignore', invalid='ignore'):
            return bool((c & (x < (b[:, 0] - a[:, 0]) * (y - a[:, 1]) / (b[:, 1] - a[:, 1]) + a[:, 0])).sum() % 2)

    def garden(a):
        S = sample(a, 12)[:, :2]; c = {}
        for x, y in S:
            for nm, r, lo, hi in gard:
                if lo[0] <= x <= hi[0] and lo[1] <= y <= hi[1] and inside(r, x, y):
                    c[nm] = c.get(nm, 0) + 1; break
        nm = max(c, key=c.get) if c else ''
        # the register calls most of its gardens by an address or a contractor's note: only real names are kept
        return nm if re.match(r'(פארק|גן |גני |חוף |יער|חורשת )', nm) and '-' not in nm and c[nm] >= 0.5 * len(S) else ''

    ways = []   # dict(k, a, n, w, y, two)
    bk = list(lines(os.path.join(o.raw, 'bike.geojson'), P))
    for p, a in bk:
        for r in runs(a, True):
            ways.append(dict(k=1, a=r, n='', w=float(p.get('width') or 0), y=year(p), two=TWO.get(p.get('direction'), 2)))
    bs = [sample(a)[:, :2] for _, a in bk]; btree = cKDTree(np.vstack(bs)); bown = np.repeat(np.arange(len(bs)), [len(z) for z in bs])
    st = [(p, a) for p, a in lines(os.path.join(o.raw, 'streets.geojson'), P)]
    sb = [(p, a) for p, a in st if p['t_sug'] == 'גשר']
    used = set(); report = []
    for p, a in lines(os.path.join(o.raw, 'bridges.geojson'), P):
        kind = p['t_yeud']
        if kind not in ('גשר להולכי רגל', 'מעבר תת קרקעי להולכי רגל'):
            continue
        num = int(p['id_gesher'] or 0)
        if num in PRIVATE:
            continue
        # the streets layer draws the same bridge with its ramps
        g = a; T = cKDTree(sample(a, 2)[:, :2])
        for i, (sp, sa) in enumerate(sb):
            d, _ = T.query(sample(sa, 2)[:, :2])
            if (d < 9).mean() > 0.35 and length(sa) > length(g):
                g = sa
            if (d < 9).mean() > 0.35:
                used.add(i)
        d, i = btree.query(sample(g, 2)[:, :2]); has = (d < 9).mean() > 0.5
        under = kind != 'גשר להולכי רגל'; w = dict(k=(6 if has else 4) if under else (3 if has else 2), a=g, n=NAMES.get(num, ''), w=0, y=0, two=1)
        if has:   # the path that crosses it: its width, year and directions
            q_ = bk[int(np.bincount(bown[i[d < 9]]).argmax())][0]
            w.update(w=float(q_.get('width') or 0), y=year(q_), two=TWO.get(q_.get('direction'), 2))
        ways.append(w)
        report.append((num, p['shem'], g, has, under))
    for p, a in st:
        if p['t_sug'] in FOOT:
            for r in runs(a, False):
                if np.hypot(*(r[0] - r[-1])) > 5 or length(r) > MIN_RUN:
                    ways.append(dict(k=5, a=r, n='', w=0, y=0, two=1))
    # a footpath drawn on top of a bike path or a bridge is the same way
    solid = cKDTree(np.vstack([sample(w['a'])[:, :2] for w in ways if w['k'] != 5]))
    ways = [w for w in ways if w['k'] != 5 or (solid.query(sample(w['a'])[:, :2])[0] < 6).mean() < 0.7]
    # chains: ways that meet within 30 m. The length of its chain says how far out on the map a way is drawn
    pts = [sample(w['a'], 10)[:, :2] for w in ways]; own2 = np.repeat(np.arange(len(ways)), [len(z) for z in pts]); wt = cKDTree(np.vstack(pts))
    root = list(range(len(ways)))
    def find(i):
        while root[i] != i:
            root[i] = root[root[i]]; i = root[i]
        return i
    for i, w in enumerate(ways):
        for end in (w['a'][0], w['a'][-1]):
            for j in set(own2[wt.query_ball_point(end, 30)].tolist()): root[find(i)] = find(j)
    total = {}
    for i, w in enumerate(ways): total[find(i)] = total.get(find(i), 0) + length(w['a'])
    for i, w in enumerate(ways): w['ch'] = total[find(i)]
    xy, cnt = [], []
    for w in ways:
        a = thin(w['a']); xy.append(np.round(a)); cnt.append(len(a)); w['len'] = length(w['a']); w['g'] = garden(w['a'])
    conn['ways'] = {'k': [w['k'] for w in ways], 'cnt': enc(np.array(cnt, np.uint16)), 'xy': enc(np.vstack(xy).astype(np.int16)), 'ex': None, 'n': [w['n'] for w in ways],
                    'g': [w['g'] for w in ways], 'w': [int(round(w['w'] * 10)) for w in ways], 'y': [w['y'] for w in ways], 'two': [w['two'] for w in ways], 'len': [int(round(w['len'])) for w in ways], 'ch': [int(round(w['ch'])) for w in ways],
                    'src': 'שכבות הגשרים (550), שבילי האופניים (577) והרחובות (507), עיריית תל אביב-יפו'}
    json.dump(conn, open(o.out, 'w', encoding='utf-8'), separators=(',', ':'), ensure_ascii=False)
    for k, nm in ((1, 'bike paths off the streets'), (2, 'footbridges'), (3, 'footbridges with a bike path'), (4, 'underpasses'), (6, 'underpasses with a bike path'), (5, 'footpaths')):
        z = [w['len'] for w in ways if w['k'] == k]; print(nm, len(z), 'km', round(sum(z) / 1000, 1))

    # what the network lacks: the walk between the two ends of each bridge, on the network against the bridge itself
    adj = [[] for _ in N]
    for (a, b), w in zip(E, ew):
        adj[a].append((b, w)); adj[b].append((a, w))
    nt = cKDTree(N)

    def walk(a, b, lim=4000.0):
        D = {a: 0.0}; h = [(0.0, a)]
        while h:
            d, n = heapq.heappop(h)
            if n == b: return d
            if d > D.get(n, 1e9) or d > lim: continue
            for m, w in adj[n]:
                if d + w < D.get(m, 1e9):
                    D[m] = d + w; heapq.heappush(h, (d + w, m))
        return float('inf')
    rows = []
    for num, nm, g, has, under in report:
        (da, a), (db, b) = nt.query(g[0]), nt.query(g[-1])
        if a == b or da > 120 or db > 120: continue
        net, direct = walk(int(a), int(b)), length(g) + da + db
        if net > direct + 100: rows.append((net - direct, num, nm, round(length(g)), round(direct), net, has))
    rows.sort(reverse=True)
    txt = '\n'.join('| %s | %s | %d | %d | %s | %s |' % (r[1], r[2], r[3], r[4], 'יותר מ-4,000' if r[5] == float('inf') else round(r[5]), 'כן' if r[6] else 'לא') for r in rows)
    print('bridges and underpasses that would shorten the walk by 100 m or more:', len(rows)); print(txt)
    if o.report:
        open(o.report, 'w', encoding='utf-8').write(txt + '\n')


if __name__ == '__main__':
    main()
