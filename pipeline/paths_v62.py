"""Section 62 (31.12.2026, Ido): a way without cars that leads from one place to another is a street, only quieter.

Section 32 and 43 put the ways that are not streets in conn.json `ways` (city bridges, underpasses and bicycle paths, and OSM footpaths), as
pieces with no score. This step groups the pieces into ways a person would recognise, measures each one, scores it and writes
data/paths.json. It reads data/, tools/osm/paths-<date>.txt, raw/bridges.geojson (names of bridges and tunnels) and raw/canopy.geojson (shade;
raw/fetch_all.py; without the file the shade of the last run is kept). No other file changes: no street score moves.

GROUPING   a name in the data keeps its pieces together (up to 60 m apart). A bridge or tunnel of the city's bridges layer takes the short
           unnamed pieces and the other structures that continue from it (8 m, up to 4 steps of 200 m or less). Else the park the data names,
           or the garden around it (2 ha and up); else pieces that touch. A way is listed from 80 m, or at any length when it is a bridge, a
           tunnel or has a name, and only when it meets the street network at least once.
ENTRANCES  the end of a piece within 30 m of a street edge, or a point of it within 8 m (not for bridges and tunnels), 40 m apart at least.
DETOUR     between the two farthest entrances: along the way, against the shortest walk on the street network.
RESIDENTS  address points (a_pop) within 400 and 800 m on foot, and 2,500 m by bicycle, from an entrance, along the street network.
           `gain`: residents whose walk to one of the 7 daily needs or to a railway or light-rail station is 50 m or more shorter with this way.
SCORES     the index's own thresholds and weights (web/src/030-model.js COMP), on what can be measured for a way:
   walking    no cars 14 (100) . daily needs at the entrances 24 (w_dest) . distance between entrances 9.5 (200 m = 100, 400 m = 0, the
              standard of a main road) . shade 9.5 (60% = 100, 15% = 0) . width 9.5 (1.5 m = 0, 3.5 m = 100), only where the city gives it.
   cycling    where riding is allowed (city bicycle path, or OSM cycleway / bicycle=yes|designated on half the length): path 60 (width 2.5 m
              and up = 100, else 70), network 15 (b_net at the entrances), comfort 25 (shade, businesses, green). bicycle=no or stairs: none.
              Otherwise the rule for a car-free street without a path: 55, and up to 10 by comfort.
   transit    frequency 29, main stop 21, rapid transit 17, as they are at the entrances.
   combined   as section 58: own^(1/3) x surroundings^(2/3), at most surroundings + 15. own = walking without daily needs 0.5, cycling 0.3.
              surroundings = u_surr of the streets at the entrances.
Never measured: jobs, noise on the way itself, wheelchair access, lighting of city paths. They are written as missing, not guessed.

  python3 pipeline/paths_v62.py
"""
import base64, heapq, json, math, os, sys
from collections import Counter, defaultdict
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OSM = os.path.join(ROOT, 'tools', 'osm', 'paths-2026-12-23.txt')
LON0, LAT0 = 34.7818, 32.0853
KX = 111320.0 * math.cos(math.radians(LAT0)); KY = 110574.0
NEEDS = ['food', 'pharmacy', 'clinic', 'kinder', 'school', 'park', 'cafe']
BRIDGE, UNDER, RIDES = (2, 3), (4, 6), (1, 3, 6)
PARKWORD = ('גן', 'גני', 'גינת', 'פארק', 'חורשת', 'שדרת', 'כיכר')


def load(name):
    with open(os.path.join(ROOT, 'data', name + '.json'), encoding='utf-8') as f:
        return json.load(f)


def dec(s, t):
    return np.frombuffer(base64.b64decode(s), dtype=t)


def u8(s):
    a = dec(s, np.uint8).astype(float); a[a == 255] = np.nan
    return a / 100


def proj(c):
    return ((c[0] - LON0) * KX, (c[1] - LAT0) * KY)


def densify(p, step):
    out = [p[0]]
    for a, b in zip(p[:-1], p[1:]):
        n = max(1, int(math.ceil(np.hypot(*(b - a)) / step)))
        out += [a + (b - a) * k / n for k in range(1, n + 1)]
    return np.array(out)


class Grid:
    def __init__(self, cell):
        self.c = cell; self.g = defaultdict(list)

    def add(self, p, v):
        self.g[(int(p[0] // self.c), int(p[1] // self.c))].append((float(p[0]), float(p[1]), v))

    def near(self, p, r):
        k = int(r // self.c) + 1; cx, cy = int(p[0] // self.c), int(p[1] // self.c)
        for dx in range(-k, k + 1):
            for dy in range(-k, k + 1):
                for x, y, v in self.g.get((cx + dx, cy + dy), ()):
                    d = math.hypot(x - p[0], y - p[1])
                    if d <= r:
                        yield d, v


class UF:
    def __init__(self, n):
        self.p = list(range(n))

    def f(self, i):
        while self.p[i] != i:
            self.p[i] = self.p[self.p[i]]; i = self.p[i]
        return i

    def u(self, a, b):
        self.p[self.f(a)] = self.f(b)


def dijkstra(adj, seeds, lim):
    d = {}; h = [(w, n) for n, w in seeds]; heapq.heapify(h)
    while h:
        v, n = heapq.heappop(h)
        if n in d:
            continue
        d[n] = v
        for m, w in adj[n]:
            if m not in d and v + w <= lim:
                heapq.heappush(h, (v + w, m))
    return d


def relax(adj, base, shortcuts):
    """Distances that become shorter when the shortcuts (a, b, length) are added."""
    new = {}; h = []
    def get(n):
        return new.get(n, base[n])
    sc = defaultdict(list)
    for a, b, w in shortcuts:
        sc[a].append((b, w)); sc[b].append((a, w))
    for a, lst in sc.items():
        for b, w in lst:
            if get(a) + w < get(b) - 1:
                new[b] = get(a) + w; heapq.heappush(h, (new[b], b))
    while h:
        v, n = heapq.heappop(h)
        if v > new[n]:
            continue
        for m, w in adj[n] + sc.get(n, []):
            if v + w < get(m) - 1:
                new[m] = v + w; heapq.heappush(h, (v + w, m))
    return new


def inside(x, y, rings):
    c = False
    for r in rings:
        j = len(r) - 1
        for i in range(len(r)):
            (ax, ay), (bx, by) = r[i], r[j]
            if (ay > y) != (by > y) and x < (bx - ax) * (y - ay) / (by - ay) + ax:
                c = not c
            j = i
    return c


def crosses(a, b, c, d):
    o = lambda p, q, r: (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])
    return o(a, b, c) * o(a, b, d) < 0 and o(c, d, a) * o(c, d, b) < 0


def le(n):
    return ('ל' if 'א' <= n[:1] <= 'ת' else 'ל-') + n


def road(n):
    words = ('שדרות', 'דרך', 'כיכר', 'ככר', 'סמטת', 'סמטה', 'שביל', 'הטיילת', 'טיילת', 'גשר', 'נתיב', 'מעלה', 'משעול', 'פארק', 'רחבת', 'מדרגות', 'גן')
    return n if n.startswith(words) else 'רחוב ' + n


def goodname(s):
    return bool(s) and len(s) > 1 and not s[:1].isdigit() and 'רגלי בלבד' not in s


def main():
    C, X, LZ, LB, CONN, MORE, RT = (load(k) for k in ('core', 'extra', 'lens', 'lbl', 'conn', 'more', 'routes'))
    N = dec(C['nodes'], np.float32).reshape(-1, 2).astype(float)
    E = dec(C['edges'], np.int32).reshape(-1, 2)
    EW = dec(C['ew'], np.float32).astype(float)
    ES = dec(C['e_street'], np.uint16)
    SN = C['snames']
    adj = [[] for _ in range(len(N))]
    for (a, b), w in zip(E.tolist(), EW.tolist()):
        adj[a].append((b, w)); adj[b].append((a, w))
    egrid = Grid(40)
    for e, (a, b) in enumerate(E.tolist()):
        for p in densify(np.array([N[a], N[b]]), 8):
            egrid.add(p, e)
    veh = dec(LZ['veh'], np.uint16).astype(float) * 100
    L = {k: u8(LZ[k]) for k in ('w_dest', 't_freq', 't_acc', 't_rapid', 'u_surr', 'b_net')}
    pop = dec(X['a_pop'], np.float32).astype(float)
    anode = dec(C['a_node'], np.int32); aoff = dec(C['a_off'], np.float32).astype(float)
    napop = defaultdict(list)
    for n, o, p in zip(anode.tolist(), aoff.tolist(), pop.tolist()):
        napop[n].append((o, p))
    agrid = Grid(60)
    for p, s, num in zip(dec(C['a_xy'], np.float32).reshape(-1, 2), dec(C['a_street'], np.uint16), dec(C['a_num'], np.uint16)):
        agrid.add(p, (C['anames'][s], int(num)))
    bgrid = Grid(100)
    for i, p in enumerate(dec(X['biz_xy'], np.int16).reshape(-1, 2).astype(float)):
        bgrid.add(p, i)
    stops = dec(RT['stops']['xy'], np.int16).reshape(-1, 2).astype(float)

    def poi(k):
        r = C['pois'][k]
        return dec(r['xy'], np.float32).reshape(-1, 2).astype(float), dec(r['node'], np.int32), dec(r['off'], np.float32).astype(float), r.get('n') or []

    base = {}
    for k in NEEDS + ['rail_now']:
        _, nd, of, _ = poi(k)
        a = np.full(len(N), 4000.0)
        for n, v in dijkstra(adj, [(int(n), float(o)) for n, o in zip(nd, of) if n >= 0], 3000).items():
            a[n] = v
        base[k] = a
    stations = poi('rail_now')
    gardens = LB['gardens']
    hoods = [[np.array(r).reshape(-1, 2).tolist() for r in h['rings']] for h in C['hoods']]

    def hood_of(x, y):
        return next((i for i, rings in enumerate(hoods) if inside(x, y, rings)), -1)

    # ---------- the pieces ----------
    W = CONN['ways']
    XY = dec(W['xy'], np.int16).reshape(-1, 2).astype(float)
    ways, i0 = [], 0
    for c in dec(W['cnt'], np.uint16).tolist():
        ways.append(XY[i0:i0 + c]); i0 += c
    n = len(ways)
    dense = [densify(p, 6) for p in ways]
    wgrid = Grid(20)
    for i, p in enumerate(dense):
        for q in p:
            wgrid.add(q, i)

    # names of bridges and tunnels, from the city's layer, for the city pieces that lie on them
    sgrid = Grid(20)
    bpath = os.path.join(ROOT, 'raw', 'bridges.geojson')
    with open(bpath, encoding='utf-8') as f:
        for ft in json.load(f)['features']:
            pr = ft['properties']
            if 'הולכי רגל' not in (pr.get('t_yeud') or ''):
                continue
            nm = (pr.get('shem') or '').strip()
            g = ft.get('geometry') or {}
            lines = g.get('coordinates') or []
            if g.get('type') == 'LineString':
                lines = [lines]
            elif g.get('type') == 'Polygon' or g.get('type') == 'MultiLineString':
                pass
            elif g.get('type') == 'MultiPolygon':
                lines = [r for p in lines for r in p]
            for ln in lines:
                if nm and len(ln) > 1:
                    for q in densify(np.array([proj(c) for c in ln]), 4):
                        sgrid.add(q, (nm, pr.get('t_sug') or ''))

    struct = {}
    for i in range(n):
        if W['k'][i] in BRIDGE + UNDER and not W['osm'][i]:
            hit = Counter()
            for q in dense[i]:
                m = min(sgrid.near(q, 6), default=None)
                if m:
                    hit[m[1][0]] += 1
            if hit and hit.most_common(1)[0][1] >= 0.5 * len(dense[i]):
                struct[i] = hit.most_common(1)[0][0]

    # OSM tags of the pieces that came from OSM, matched by place
    ogrid = Grid(10); tags = []
    with open(OSM, encoding='utf-8') as f:
        for line in f:
            if line.startswith('#'):
                continue
            r = line.rstrip('\n').split('|')
            for q in densify(np.array([[float(v) for v in q.split(',')] for q in r[9].split()]), 4):
                ogrid.add(q, len(tags))
            tags.append({'hw': r[2], 'bike': r[6], 'surf': r[7], 'lit': r[8]})
    wtag = []
    for i in range(n):
        wtag.append([(m[1] if m else None) for m in (min(ogrid.near(q, 2.5), default=None) for q in dense[i])] if W['osm'][i] else [])

    key = []
    for i in range(n):
        if W['n'][i]:
            key.append('n:' + W['n'][i]); continue
        if i in struct:
            key.append('s:' + struct[i]); continue
        if W['g'][i]:
            key.append('g:' + W['g'][i]); continue
        m = ways[i][len(ways[i]) // 2]
        best = None
        for g in gardens:
            if g.get('a', 0) >= 20000 and g.get('n') and math.hypot(g['x'] - m[0], g['y'] - m[1]) < 0.55 * math.sqrt(g['a']):
                if best is None or g['a'] > best['a']:
                    best = g
        if best:
            nm = best['n']
            if not nm.startswith(PARKWORD):
                nm = ('פארק ' if 'פארק' in best.get('t', '') else 'גן ') + nm
            key.append('g:' + nm)
        else:
            key.append('')

    # a bridge or tunnel is one way with what continues it: from an end that meets no street, on to a street; and on to a station near it
    touching = [set() for _ in range(n)]
    for i in range(n):
        for q in (ways[i][0], ways[i][-1]):
            for _, j in wgrid.near(q, 10):
                if j != i:
                    touching[i].add(j); touching[j].add(i)
    sxy = poi('rail_now')[0]

    def onstreet(q):
        return any(True for _ in egrid.near(q, 30))

    def free(j, k):
        return key[j] != k and (key[j] == '' or key[j].startswith('s:') and W['len'][j] < 200)

    for i in sorted((i for i in range(n) if key[i].startswith(('s:', 'n:')) and W['k'][i] in BRIDGE + UNDER and W['len'][i] >= 100), key=lambda i: (-W['len'][i], i)):
        k = key[i]
        for end, other in ((ways[i][0], ways[i][-1]), (ways[i][-1], ways[i][0])):
            at_, seen = end, {i}
            for _ in range(4):
                if onstreet(at_):
                    break
                cand = []
                for _, j in wgrid.near(at_, 16):
                    if j not in seen and free(j, k):
                        far = max((ways[j][0], ways[j][-1]), key=lambda q: math.dist(q, at_))
                        cand.append((math.dist(far, other), j, far))
                if not cand:
                    break
                _, j, at_ = max(cand, key=lambda c: (c[0], c[1]))
                key[j] = k; seen.add(j)
        # the shortest chain of pieces to a station's door
        front, prev = [i], {i: None}
        for _ in range(4):
            nxt, goal = [], None
            for a in front:
                for j in sorted(touching[a]):
                    if j not in prev and free(j, k) and W['len'][j] <= 200:
                        prev[j] = a; nxt.append(j)
                        if goal is None and any(math.dist(q, t) < 60 for q in (ways[j][0], ways[j][-1]) for t in sxy):
                            goal = j
            if goal is not None:
                while goal != i:
                    key[goal] = k; goal = prev[goal]
                break
            front = nxt

    U = UF(n)
    for i in range(n):
        for j in touching[i]:
            if key[i] == key[j]:
                U.u(i, j)
    for i in range(n):
        if key[i].startswith(('n:', 's:')):
            for q in dense[i]:
                for _, j in wgrid.near(q, 60):
                    if key[j] == key[i]:
                        U.u(i, j)
    comp = defaultdict(list)
    for i in range(n):
        comp[U.f(i)].append(i)
    for r, mem in list(comp.items()):   # a short unnamed scrap joins the park or name it touches
        if key[mem[0]] == '' and sum(W['len'][i] for i in mem) < 80:
            touch = Counter(U.f(j) for i in mem for j in sorted(touching[i]) if key[j])
            if touch:
                comp[touch.most_common(1)[0][0]] += mem; del comp[r]

    # ---------- canopy ----------
    canopy = os.path.join(ROOT, 'raw', 'canopy.geojson')
    out_path = os.path.join(ROOT, 'data', 'paths.json')
    tree, old = None, {}
    if os.path.exists(canopy):
        import shapely
        from shapely import STRtree
        with open(canopy, encoding='utf-8') as f:
            feats = json.load(f)['features']
        geoms = shapely.from_geojson([json.dumps(ft['geometry']) for ft in feats if ft['geometry']])
        geoms = shapely.make_valid(shapely.transform(geoms, lambda c: np.c_[(c[:, 0] - LON0) * KX, (c[:, 1] - LAT0) * KY]))
        tree = STRtree(geoms[~shapely.is_empty(geoms)])
    elif os.path.exists(out_path):
        with open(out_path, encoding='utf-8') as f:
            old = {tuple(p['w']): p.get('shade') for p in json.load(f)['paths']}

    def shade_of(mem):
        if tree is None:
            return old.get(tuple(mem))
        import shapely
        P, nrm = [], []
        for i in mem:
            p = densify(ways[i], 2)
            d = np.gradient(p, axis=0); d /= np.maximum(np.hypot(*d.T), 1e-9)[:, None]
            P.append(p); nrm.append(np.c_[-d[:, 1], d[:, 0]])
        P = np.vstack(P); nrm = np.vstack(nrm)
        hit = np.zeros(len(P), bool)
        for off in (0, 1.5, -1.5):
            hit[tree.query(shapely.points(P + nrm * off), predicate='within')[0]] = True
        return int(round(100 * hit.mean()))

    # ---------- each way ----------
    res = []
    for r, mem in sorted(comp.items(), key=lambda kv: min(kv[1])):
        mem = sorted(mem)
        length = float(sum(W['len'][i] for i in mem))
        kinds = defaultdict(float)
        for i in mem:
            kinds[W['k'][i]] += W['len'][i]
        kind = max(kinds, key=lambda k: (kinds[k], k))
        k0 = Counter(key[i] for i in mem).most_common(1)[0][0]
        named = [W['n'][i] for i in mem if W['n'][i]]
        main_ = max(mem, key=lambda i: (W['len'][i], -i))
        structure = sum(W['len'][i] for i in mem if W['k'][i] in BRIDGE + UNDER) >= 0.5 * length
        if length < 80 and not structure and not named:
            continue

        cand = []
        for i in mem:
            p = dense[i]
            pts = [(p[0], 30), (p[-1], 30)]
            if W['k'][i] in (1, 5):
                pts += [(q, 8) for q in p[1:-1]]
            for q, tol in pts:
                m = min(egrid.near(q, tol), default=None)
                if m:
                    cand.append((tol != 30, m[0], float(q[0]), float(q[1]), m[1]))
        cand.sort()
        ent = []
        for _, d, x, y, e in cand:
            if all(math.hypot(x - a[0], y - a[1]) >= 40 for a in ent):
                a, b = E[e]
                nd = int(a) if math.hypot(N[a][0] - x, N[a][1] - y) <= math.hypot(N[b][0] - x, N[b][1] - y) else int(b)
                ent.append((x, y, int(e), nd, math.hypot(N[nd][0] - x, N[nd][1] - y)))
        if not ent:
            continue
        dead = []
        for i in mem:
            for q in (ways[i][0], ways[i][-1]):
                if any(True for _ in egrid.near(q, 30)) or any(j != i for _, j in wgrid.near(q, 16)):
                    continue
                if all(math.hypot(q[0] - a, q[1] - b) >= 40 for a, b in dead):
                    dead.append((float(q[0]), float(q[1])))

        # the way as a graph
        V, vg, G = [], Grid(12), defaultdict(list)
        def vert(p):
            m = min(vg.near(p, 6), default=None)
            if m:
                return m[1]
            V.append((float(p[0]), float(p[1]))); vg.add(p, len(V) - 1)
            return len(V) - 1
        def link(a, b):
            if a != b:
                w = math.dist(V[a], V[b]); G[a].append((b, w)); G[b].append((a, w))
        ends = []
        for i in mem:
            prev = None
            for q in densify(ways[i], 12):
                v = vert(q)
                if prev is not None:
                    link(prev, v)
                prev = v
            ends += [vert(ways[i][0]), vert(ways[i][-1])]
        for v in ends:
            for _, u in list(vg.near(V[v], 16)):
                link(v, u)
        ev = [min(range(len(V)), key=lambda v: math.dist(V[v], (a[0], a[1]))) for a in ent]
        along = [[d.get(u) for u in ev] for d in (dijkstra(G, [(v, 0.0)], 1e9) for v in ev)]
        pairs = [(math.dist(ent[a][:2], ent[b][:2]), a, b) for a in range(len(ent)) for b in range(a + 1, len(ent)) if along[a][b] is not None]
        span = None
        if pairs:
            _, a, b = max(pairs)
            net = dijkstra(adj, [(ent[a][3], ent[a][4])], 8000).get(ent[b][3])
            span = {'a': a, 'b': b, 'way': int(round(along[a][b] + ent[a][4] + ent[b][4])), 'net': None if net is None else int(round(net + ent[b][4]))}
        short = [(ent[a][3], ent[b][3], along[a][b] + ent[a][4] + ent[b][4]) for _, a, b in pairs]

        seeds = [(a[3], a[4]) for a in ent]
        def people(lim):
            return int(round(sum(p for nd, v in dijkstra(adj, seeds, lim).items() for o, p in napop.get(nd, ()) if v + o <= lim)))
        p5, p10, pb = people(400), people(800), people(2500)
        gained, what = {}, Counter()
        for k, b in base.items():
            for nd, v in relax(adj, b, short).items():
                s = b[nd] - v
                if s >= 50 and v <= 1600:
                    for j, (o, p) in enumerate(napop.get(nd, ())):
                        gained[(nd, j)] = (p, max(s, gained.get((nd, j), (0, 0))[1])); what[k] += p
        gsum = sum(p for p, _ in gained.values())

        mids = np.vstack([dense[i] for i in mem])
        some = mids[::3]
        biz = set()
        for q in some:
            biz.update(v for _, v in bgrid.near(q, 30))
        busy = float(np.mean([any(veh[e] >= 16000 for _, e in egrid.near(q, 25)) for q in some]))
        near = {k: int(sum(1 for p in poi(k)[0] if np.min(np.hypot(*(some - p).T)) < 100)) for k in ('school', 'kinder', 'park')}
        dist = dijkstra(adj, seeds, 800)
        st = []
        for j, nm in enumerate(stations[3]):
            nd, of = int(stations[1][j]), float(stations[2][j])
            if nd in dist and dist[nd] + of <= 800:
                st.append([j, int(round(dist[nd] + of))])
        st.sort(key=lambda s: s[1])

        # the streets it passes under or over
        over = {}
        if kind in BRIDGE + UNDER or structure:
            for i in mem:
                if W['k'][i] not in BRIDGE + UNDER:
                    continue
                for a, b in zip(dense[i][:-1], dense[i][1:]):
                    for _, e in egrid.near((a + b) / 2, 30):
                        s = SN[ES[e]]
                        if goodname(s) and veh[e] >= 3000 and crosses(a, b, N[E[e][0]], N[E[e][1]]):
                            over[s] = max(over.get(s, 0), veh[e])
        # a long tunnel runs along the street above it: the busiest street beside it
        if not over and kind in UNDER:
            c = Counter()
            for q in some:
                for s in {SN[ES[e]] for _, e in egrid.near(q, 25) if veh[e] >= 16000 and goodname(SN[ES[e]])}:
                    c[s] += 1
            over = {s: v for s, v in c.items() if v >= 0.4 * len(some)}
        over = sorted(over, key=lambda s: (-over[s], s))[:2]

        wid = [(W['w'][i] / 10, W['len'][i]) for i in mem if W['w'][i]]
        width = round(sum(a * b for a, b in wid) / sum(b for _, b in wid), 1) if wid and sum(b for _, b in wid) >= 0.5 * length else None
        def share(f):   # of the length, the part whose OSM tags satisfy f
            return sum(W['len'][i] * sum(1 for t in wtag[i] if t is not None and f(tags[t])) / len(wtag[i]) for i in mem if wtag[i]) / max(1, length)
        lit = None
        yn = share(lambda t: t['lit'] in ('yes', 'no'))
        if yn >= 0.5:
            lit = int(round(100 * share(lambda t: t['lit'] == 'yes') / yn))
        surf = Counter(tags[t]['surf'] for i in mem for t in wtag[i] if t is not None and tags[t]['surf'])
        surface = surf.most_common(1)[0][0] if surf and share(lambda t: t['surf']) >= 0.5 else None
        steps = int(round(share(lambda t: t['hw'] == 'steps') * length))
        city_bike = sum(W['len'][i] for i in mem if W['k'][i] in RIDES) / max(1, length)
        ride = 1 if city_bike + share(lambda t: t['hw'] == 'cycleway' or t['bike'] in ('yes', 'designated')) >= 0.5 else -1 if share(lambda t: t['bike'] in ('no', 'dismount')) >= 0.5 or steps >= 0.3 * length else 0

        shade = shade_of(mem)
        green = 1.0 if k0.startswith('g:') or near['park'] else 0.0

        def at(k):
            v = [L[k][a[2]] for a in ent if not np.isnan(L[k][a[2]])]
            return float(np.mean(v)) if v else np.nan

        def wm(T, keys=None):
            v = [(T[k][0], T[k][1]) for k in (keys or T) if not np.isnan(T[k][0])]
            return sum(a * b for a, b in v) / sum(b for _, b in v) if v else np.nan

        spacing = length / max(1, len(ent) - 1)
        W_ = {'car': (1.0, 14), 'dest': (at('w_dest'), 24),
              'cross': (0.0 if len(ent) < 2 else float(np.clip((400 - spacing) / 200, 0, 1)), 9.5),
              'shade': (np.nan if shade is None else float(np.clip((shade - 15) / 45, 0, 1)), 9.5),
              'width': (np.nan if width is None else float(np.clip((width - 1.5) / 2, 0, 1)), 9.5)}
        walk = wm(W_)
        walk_own = wm(W_, [k for k in W_ if k != 'dest'])
        front = float(np.clip((len(biz) / max(1, length) * 100 - 6) / 9, 0, 1))
        comf = float(np.mean([v for v in (W_['shade'][0], front, green) if not np.isnan(v)]))
        B, bike = {}, None
        if ride == 1:
            B = {'path': (1.0 if width is not None and width >= 2.5 else 0.7, 60), 'net': (at('b_net'), 15), 'comf': (comf, 25)}
            bike = wm(B)
        elif ride == 0:
            bike = 0.55 + 0.1 * comf
            B = {'street': (bike, 60)}
        T = {'freq': (at('t_freq'), 29), 'acc': (at('t_acc'), 21), 'rapid': (at('t_rapid'), 17)}
        transit = wm(T)
        surr = at('u_surr')
        own = walk_own if bike is None else (0.5 * walk_own + 0.3 * bike) / 0.8
        score = np.nan if np.isnan(surr) else min(own ** (1 / 3) * surr ** (2 / 3), surr + 0.15)
        pc = lambda v: None if v is None or np.isnan(v) else int(round(100 * v))

        cxy = mids.mean(0)
        hs = Counter(hood_of(*q) for q in mids[::max(1, len(mids) // 40)])
        by = sorted({RT['stops']['n'][j].split('/')[0] for j, q in enumerate(stops) if RT['stops']['n'][j].startswith('מתחם ') and np.min(np.hypot(*(some - q).T)) < 150})
        res.append({
            'by': by,
            'w': mem, 'k': int(kind), 'named': Counter(named).most_common(1)[0][0] if named else struct.get(main_, ''),
            'park': k0[2:] if k0.startswith('g:') else '',
            'len': int(round(length)), 'bb': [int(mids[:, 0].min()), int(mids[:, 1].min()), int(mids[:, 0].max()), int(mids[:, 1].max())],
            'c': [int(v) for v in mids[int(np.argmin(np.hypot(*(mids - cxy).T)))]],
            'h': [h for h, _ in hs.most_common(3) if h >= 0],
            'ent': [[int(x), int(y), e] for x, y, e, _, _ in ent], 'dead': [[int(a), int(b)] for a, b in dead], 'span': span,
            'pop5': p5, 'pop10': p10, 'popb': pb, 'gain': int(round(gsum)),
            'gainM': int(round(sum(p * s for p, s in gained.values()) / gsum)) if gsum else 0, 'gainK': [k for k, _ in what.most_common(3)],
            'biz': len(biz), 'busy': int(round(100 * busy)), 'near': near, 'st': st[:3], 'over': over,
            'width': width, 'surf': surface, 'lit': lit, 'steps': steps, 'ride': ride,
            'osm': int(round(100 * sum(W['len'][i] for i in mem if W['osm'][i]) / max(1, length))), 'shade': shade,
            'score': pc(score), 'walk': pc(walk), 'bike': pc(bike), 'transit': pc(transit), 'surr': pc(surr), 'own': pc(own),
            'cw': {k: pc(v) for k, (v, _) in W_.items()}, 'cb': {k: pc(v) for k, (v, _) in B.items()}, 'ct': {k: pc(v) for k, (v, _) in T.items()}})

    # ---------- names: what each end leads to ----------
    def label(p, ent_):
        x, y, e = ent_
        for j, q in enumerate(stations[0]):
            if math.hypot(q[0] - x, q[1] - y) < 130:
                return 'תחנת ' + stations[3][j].split(' · ')[-1].replace('ארלוזרוב', 'ארלוזורוב')
        best = None
        for g in gardens:
            if g.get('a', 0) >= 4000 and g.get('n') and g['n'] != 'סימטת':
                d = math.hypot(g['x'] - x, g['y'] - y) - 0.5 * math.sqrt(g['a'])
                if d < 30:
                    nm = g['n'] if g['n'].startswith(PARKWORD) else ('פארק ' if 'פארק' in g.get('t', '') else 'גן ') + g['n']
                    if nm != p['park'] and (best is None or d < best[0]):
                        best = (d, nm)
        if best:
            return best[1]
        area = min((math.hypot(q[0] - x, q[1] - y), RT['stops']['n'][j].split('/')[0]) for j, q in enumerate(stops) if RT['stops']['n'][j].startswith('מתחם ')) if len(stops) else (1e9, '')
        if area[0] < 200:
            return area[1]
        for _, e2 in [(0, e)] + sorted(egrid.near((x, y), 60)):
            s = SN[ES[e2]]
            if readable(s):
                return short(s)
        return None

    def readable(s):                    # a name people know: not an internal code (ס״א 31, 2040)
        return goodname(s) and not s.startswith('ס״א') and any(c.isalpha() for c in s)

    def short(s):                       # no "רחוב", no house number: the name is enough
        for pre in ('רחוב ', 'שדרות ', 'שד\' ', 'סמטת '):
            if s.startswith(pre) and len(s) > len(pre) + 2:
                return ('שד׳ ' if pre.startswith('שד') else '') + s[len(pre):]
        return s

    def mid_street(p, taken):           # the named street closest to the middle of the path
        x0, y0, x1, y1 = p['bb']
        for _, e2 in sorted(egrid.near(((x0 + x1) / 2, (y0 + y1) / 2), 250)):
            s = SN[ES[e2]]
            if readable(s) and short(s) not in taken:
                return short(s)
        return None

    for p in res:
        ends = [p['ent'][p['span']['a']], p['ent'][p['span']['b']]] if p['span'] else [p['ent'][0]]
        labs = [label(p, q) for q in ends]
        a, b = labs[0], labs[-1]
        p['from'], p['to'] = a, b
        head = {1: 'שביל אופניים', 2: 'גשר', 3: 'גשר', 4: 'מעבר תת-קרקעי', 6: 'מעבר תת-קרקעי'}.get(p['k'], 'שביל')
        p['head'] = head
        if a and b and a != b:
            where = a + ' – ' + b
        elif a or b:
            where = ('לאורך ' if a and a == b else 'ליד ') + (a or b)
        else:
            where = ''
        nm = p.pop('named')
        p['n'] = nm if nm else (('שבילי ' if len(p['w']) > 1 else 'שביל ב') + p['park']) if p['park'] else head + (' ' + where if where else '')
    res.sort(key=lambda p: (-p['len'], p['w'][0]))

    def split(add):                     # the same name twice: add something that tells them apart
        seen = Counter(p['n'] for p in res)
        for p in res:
            if seen[p['n']] > 1:
                t = add(p)
                if t and t not in p['n']:
                    p['n'] += ' · ' + t

    split(lambda p: C['hoods'][p['h'][0]]['name'] if p['h'] else None)
    split(lambda p: (lambda m: 'ליד ' + m if m else None)(mid_street(p, p['n'])))
    groups = defaultdict(list)          # still the same: by where they lie, north to south
    for p in res:
        groups[p['n']].append(p)
    for n_, g in groups.items():
        if len(g) > 1:
            g.sort(key=lambda p: -(p['bb'][1] + p['bb'][3]))
            words = ['צפון', 'דרום'] if len(g) == 2 else ['צפון'] + ['אמצע'] * (len(g) == 3) + ['דרום']
            for j, p in enumerate(g):
                p['n'] += ' · ' + (words[j] if len(words) == len(g) else 'קטע %d מצפון' % (j + 1))
    avg = {}
    for q in ('score', 'walk', 'bike', 'transit'):
        have = [p for p in res if p[q] is not None]
        avg[q] = int(round(sum(p[q] * p['len'] for p in have) / max(1, sum(p['len'] for p in have))))
    with open(out_path, 'w', encoding='utf-8') as f:
        json.dump({'version': 'v62', 'avg': avg, 'paths': res}, f, ensure_ascii=False, separators=(',', ':'))
        f.write('\n')
    print('ways', len(res), 'km', round(sum(p['len'] for p in res) / 1000, 1), 'avg', avg, 'shade', 'measured' if tree is not None else 'kept', file=sys.stderr)


if __name__ == '__main__':
    main()
