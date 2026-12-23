"""Section 41: an idea for every street, every corner and every neighbourhood.

Reads only data/*.json (the city's GIS layers, GTFS, counts, crash records, already prepared for the atlas) and writes data/ideas.json.
Nothing here changes a score. What was measured elsewhere, and its limits, is in docs/RESEARCH.md ("פתרונות").

cells    quiet cells: areas closed in by through streets. A through street is a main axis, or 8,000+ vehicles a day, or 8+ buses an hour
         each way. The filters are the fewest streets to close to cars so that no drive leads from one through street to another inside
         the cell (isolating cuts, then every filter that today's one-way signs make needless is dropped).
corners  every junction of three streets or more with cars, and every signal that stands alone at a crosswalk, each with one idea.
lists    streets (runs of neighbouring blocks that pass the same test) for school streets, bus streets, lanes that change their job,
         weekend streets, awnings, bicycle streets, quiet asphalt and play streets.
shade    the last 400 m on foot to each station: how much of the walk of the people who live up to 800 m away is out of the trees' shade.
squares  islands between streets, picked by hand from the aerial photo of August 2022.

usage: python3 pipeline/ideas_v41.py [--out data/ideas.json]
"""
import argparse, base64, json, math, os
from collections import defaultdict, deque
import numpy as np
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import breadth_first_order, dijkstra, maximum_flow
from scipy.spatial import cKDTree
from shapely.geometry import LineString, Point
from shapely.ops import polygonize, unary_union

HERE = os.path.dirname(os.path.abspath(__file__))
R = os.path.join(HERE, '..', 'data') + os.sep
load = lambda n: json.load(open(R + n + '.json', encoding='utf8'))
dec = lambda q, t: np.frombuffer(base64.b64decode(q), dtype=t).copy()
enc = lambda a, t: base64.b64encode(np.asarray(a).astype(t).tobytes()).decode()

CJ, L, MO, V3, X, LB, FU = (load(n) for n in ('core', 'lens', 'more', 'v3', 'extra', 'lbl', 'fut'))
E = dec(CJ['edges'], '<i4').reshape(-1, 2); XY = dec(CJ['nodes'], '<f4').reshape(-1, 2).astype(float); EW = dec(CJ['ew'], '<f4').astype(float)
M, N = len(EW), len(XY); MID = (XY[E[:, 0]] + XY[E[:, 1]]) / 2
ES = dec(CJ['e_street'], '<u2'); SN = CJ['snames']
VEH = dec(L['veh'], '<u2').astype(float) * 100; VSRC = dec(L['veh_src'], 'u1'); DB = dec(L['noise_db'], 'u1').astype(float)
SH = dec(L['shade_walk'], 'u1').astype(float); ACT = np.minimum(dec(L['act100'], '<u2'), 500) / 10
PED = dec(V3['edge_ped'], 'u1'); EDIR = dec(V3['edge_dir'], 'u1'); BUS = dec(MO['gtfs']['edge_peak'], '<u2') / 2; BL = (dec(MO['gtfs']['edge_buslane'], 'u1') > 0).astype(float)
BIKE = (dec(L['edge_bike'], 'u1') > 0).astype(float); PARK = dec(L['park'], 'u1'); CORR = dec(L['corr_m'], 'u1').astype(float); SW = dec(L['sw_dm'], 'u1').astype(float)
CRP = dec(L['cr_ped'], 'u1').astype(float); SIG = dec(V3['signals'], '<i2').reshape(-1, 2).astype(float)
AX = dec(CJ['a_xy'], '<f4').reshape(-1, 2).astype(float); AP = dec(X['a_pop'], '<f4').astype(float); NH = dec(X['node_hood'], 'u1')
MAIN = np.isin(ES, [i for i, n in enumerate(SN) if n in {r['raw'] for r in X['roads']}])
CAR = (PED != 1) & (VSRC != 3)
wm = lambda a, ed: float(np.average(a[ed], weights=EW[ed]))
named = lambda sid: any('א' <= ch <= 'ת' for ch in SN[sid]) and not SN[sid].strip().isdigit()

off = defaultdict(list)
for e in range(M):
    a, b = int(E[e, 0]), int(E[e, 1]); off[a].append((b, e)); off[b].append((a, e))
deg = np.zeros(N, int); np.add.at(deg, E[CAR].ravel(), 1)
aT = cKDTree(AX)


def residents(ed, r):
    ix = set()
    for l in aT.query_ball_point(MID[ed], r): ix.update(l)
    return float(AP[list(ix)].sum()) if ix else 0.0


# ---------------------------------------------------------------- quiet cells
THR = CAR & (PED == 0) & (MAIN | (VEH >= 8000) | (BUS / 2 >= 8)); INN = CAR & (PED == 0) & ~THR
isT = np.zeros(N, bool); isT[E[THR].ravel()] = True
lab = np.full(N, -1); best = np.zeros(N)
for e in np.nonzero(THR)[0]:
    for n in E[e]:
        if VEH[e] + 1 > best[n]: best[n] = VEH[e] + 1; lab[n] = ES[e]


def cells():
    adj = defaultdict(list)
    for e in np.nonzero(INN)[0]:
        a, b = E[e]; adj[a].append((b, e)); adj[b].append((a, e))
    cid = np.full(N, -1); n_c = 0
    for s in list(adj):
        if cid[s] >= 0 or isT[s]: continue
        q = deque([s]); cid[s] = n_c
        while q:
            for v, e in adj[q.popleft()]:
                if cid[v] < 0 and not isT[v]: cid[v] = n_c; q.append(v)
        n_c += 1
    ec = np.full(M, -1)
    for e in np.nonzero(INN)[0]:
        a, b = E[e]; ec[e] = cid[a] if cid[a] >= 0 else cid[b]
    ci = np.nonzero(CAR)[0]; pop = np.zeros(M); np.add.at(pop, ci[cKDTree(MID[ci]).query(AX)[1]], AP)
    out = []
    for i in range(n_c):
        ed = np.nonzero(ec == i)[0]; l = EW[ed].sum()
        if l < 1000: continue
        cut, sides, way = filters(ed)
        out.append(dict(ed=ed, km=l / 1000, pop=float(pop[ed].sum()), cut=cut, sides=sides, way=way, hood=int(np.bincount(NH[E[ed, 0]]).argmax())))
    return out


def filters(ed):
    """the fewest streets to close, the through streets around the cell, and today's shortest drive across it"""
    loc = defaultdict(list)
    for e in ed:
        a, b = int(E[e, 0]), int(E[e, 1]); loc[a].append((b, int(e))); loc[b].append((a, int(e)))
    key = [n for n in loc if isT[n] or len(loc[n]) != 2]; ks = set(key); links = []; used = set()
    for s in key:
        for v, e in loc[s]:
            if e in used: continue
            ch = [(s, v, e)]; used.add(e); c = v
            while c not in ks:
                nx = [(w, f) for w, f in loc[c] if f not in used]
                if not nx: break
                w, f = nx[0]; used.add(f); ch.append((c, w, f)); c = w
            links.append((s, c, ch))
    # may a car drive the link from its first node to its last, and back
    can = lambda ch, rev: all(EDIR[f] in (0, 3) or (EDIR[f] == 1) == ((int(E[f, 0]) == u) != rev) for u, w, f in ch)
    dirs = [(can(ch, False), can(ch, True)) for a, b, ch in links]
    ids = {n: i for i, n in enumerate(key)}; labs = sorted({int(lab[n]) for n in key if isT[n]}); K = len(key)
    if len(labs) < 2: return [], labs, None

    def through(cs):
        """is there still a legal drive from one through street to another"""
        g = defaultdict(list)
        for i, (a, b, ch) in enumerate(links):
            if i in cs or b not in ids: continue
            if dirs[i][0]: g[a].append(b)
            if dirs[i][1]: g[b].append(a)
        for t in labs:
            q = deque(n for n in key if isT[n] and lab[n] == t); seen = set(q)
            while q:
                u = q.popleft()
                if isT[u] and lab[u] != t: return True
                for v in g[u]:
                    if v not in seen and not (isT[v] and lab[v] == t): seen.add(v); q.append(v)
        return False

    cuts = []
    for t in labs:
        r, c, w = [], [], []
        for a, b, ch in links:
            if a == b or b not in ids: continue
            r += [ids[a], ids[b]]; c += [ids[b], ids[a]]; w += [1, 1]
        for n in key:
            if isT[n]:
                if lab[n] == t: r.append(K); c.append(ids[n]); w.append(1000)
                else: r.append(ids[n]); c.append(K + 1); w.append(1000)
        G = csr_matrix((np.array(w, dtype=np.int32), (r, c)), shape=(K + 2, K + 2)); G.sum_duplicates()
        res = G - maximum_flow(G, K, K + 1).flow; res.data[res.data < 0] = 0; res.eliminate_zeros()
        reach = set(breadth_first_order(res, K, return_predecessors=False).tolist())
        cuts.append((sum(1 for a, b, ch in links if b in ids and (ids[a] in reach) != (ids[b] in reach)), t, {i for i, (a, b, ch) in enumerate(links) if b in ids and (ids[a] in reach) != (ids[b] in reach)}))
    cuts.sort(key=lambda q: (q[0], q[1])); allc = set()
    for _, _, c in cuts[:-1]: allc |= c
    way = drive(links, dirs, ids, key)
    if not through(set()): return [], labs, None
    for i in sorted(allc, key=lambda i: -sum(EW[f] for _, _, f in links[i][2])):
        if not through(allc - {i}): allc = allc - {i}
    pts = []
    for i in sorted(allc):
        ch = links[i][2]; half = sum(EW[f] for _, _, f in ch) / 2; s = 0
        for u, w, f in ch:
            s += EW[f]
            if s >= half: break
        d = XY[w] - XY[u]; pts.append((int(f), float(MID[f][0]), float(MID[f][1]), math.degrees(math.atan2(d[1], d[0])) % 180))
    return pts, labs, way


def drive(links, dirs, ids, key):
    """the drive across the cell that saves most against staying on the through streets. The saving only ranks the drives: it is not shown,
    because the one-way data of the through streets is not complete enough for it"""
    r, c, w = [], [], []
    for i, (a, b, ch) in enumerate(links):
        if b not in ids or a == b: continue
        l = sum(EW[f] for _, _, f in ch)
        if dirs[i][0]: r.append(ids[a]); c.append(ids[b]); w.append(l)
        if dirs[i][1]: r.append(ids[b]); c.append(ids[a]); w.append(l)
    if not r: return None
    K = len(key); Gm = {}
    for a, b, l in zip(r, c, w): Gm[(a, b)] = min(l, Gm.get((a, b), 1e9))
    G = csr_matrix((list(Gm.values()), tuple(np.array(list(Gm)).T)), shape=(K, K)); best_ = None
    T = [n for n in key if isT[n]]
    for s in T:
        d, pr = dijkstra(G, indices=ids[s], return_predecessors=True, limit=1500); o = OUT_T[s]
        for t in T:
            di, do = d[ids[t]], o.get(t, np.inf)
            if t == s or lab[t] == lab[s] or not np.isfinite(di) or di < 150 or not np.isfinite(do): continue
            # inside the cell all the way: no other through street in the middle
            p = ids[t]; ok = True; q = []
            while p != ids[s]:
                q.append(p); p = pr[p]
                if p < 0: ok = False; break
                if p != ids[s] and isT[key[p]]: ok = False; break
            if ok and do - di > (best_[0] if best_ else 60): best_ = (do - di, di, do, s, t, q[::-1])
    if not best_: return None
    _, di, do, s, t, q = best_; ed = []; u = s
    lk = defaultdict(list)
    for i, (a, b, ch) in enumerate(links):
        if b not in ids: continue
        l = sum(EW[f] for _, _, f in ch)
        if dirs[i][0]: lk[(a, b)].append((l, [f for _, _, f in ch]))
        if dirs[i][1]: lk[(b, a)].append((l, [f for _, _, f in ch][::-1]))
    for p in q:
        v = key[p]; ed += min(lk[(u, v)])[1]; u = v
    return dict(din=float(di), dout=float(do), a=int(lab[s]), b=int(lab[t]), ed=[int(f) for f in ed])


class Out(dict):
    """walks of a car on the through streets only, from one of their nodes"""
    def __init__(s):
        r, c, w = [], [], []
        for e in np.nonzero(THR)[0]:
            a, b = E[e]
            if EDIR[e] in (0, 1, 3): r.append(a); c.append(b); w.append(EW[e])
            if EDIR[e] in (0, 2, 3): r.append(b); c.append(a); w.append(EW[e])
        s.G = csr_matrix((w, (r, c)), shape=(N, N))
    def __missing__(s, n):
        d = dijkstra(s.G, indices=n, limit=4000); ix = np.nonzero(np.isfinite(d))[0]; s[n] = {int(i): float(d[i]) for i in ix}; return s[n]


OUT_T = Out()


def outline(ed):
    g = unary_union([LineString([XY[a], XY[b]]) for a, b in E[ed]]).buffer(38, quad_segs=3).buffer(-22, quad_segs=3)
    if g.geom_type != 'Polygon': g = max(g.geoms, key=lambda q: q.area)
    return [int(round(v)) for p in list(g.exterior.simplify(5).coords)[:-1] for v in p]


# ---------------------------------------------------------------- corners
def corners():
    J = np.nonzero(deg >= 3)[0].tolist(); Js = set(J); par = {n: n for n in J}

    def fd(x):
        while par[x] != x: par[x] = par[par[x]]; x = par[x]
        return x
    for s in J:   # nodes up to 26 m apart are one junction: two carriageways, staggered corners
        st = [(s, 0.0)]; seen = {s: 0.0}
        while st:
            u, d = st.pop()
            for v, e in off[u]:
                nd = d + EW[e]
                if not CAR[e] or nd > 26 or seen.get(v, 1e9) <= nd: continue
                seen[v] = nd; st.append((v, nd))
                if v in Js: par[fd(v)] = fd(s)
    cl = defaultdict(list)
    for n in J: cl[fd(n)].append(n)
    sg = cKDTree(SIG); sx = np.array(sch_xy()); sT = cKDTree(sx); C = []
    for ns in cl.values():
        c = XY[ns].mean(0); lg = legs(ns, c)
        if len(lg) < 3: continue
        r = np.hypot(*(XY[ns] - c).T).max(); d, i = sg.query(c); sig = d - r <= 22
        near = np.nonzero(np.hypot(*(MID - c).T) <= 30)[0]; cr = CRP[near].sum(); school = sT.query(c)[0] <= 120
        # a junction is where two named streets meet: a driveway, a turning lane or a nameless link does not make a corner
        if len({g['sid'] for g in lg if named(g['sid'])}) < 2: continue
        lg.sort(key=lambda g: -g['veh']); big, small = lg[0], lg[-1]; loc = [g for g in lg if not g['main'] and g['veh'] < 4500 and named(g['sid']) and g['len'] >= 20]
        busy = sum(1 for g in lg if g['act'] >= 8); sh = float(np.mean([g['sh'] for g in lg]))
        if sig: t = 2 if busy >= 2 and max(g['bus'] for g in lg) < 60 else 3 if sh < 25 and big['veh'] >= 9000 else 4
        elif loc and (big['main'] or big['veh'] >= max(4500, 1.8 * small['veh'])): t = 5
        elif big['veh'] > 6000: continue   # two busy roads that merge without a signal: nothing here was checked
        elif school or cr > 0 or len(lg) >= 4: t = 6
        else: t = 7
        C.append((c, t, cr, big['veh'], small['veh'], len(lg), max(g['act'] for g in lg), sh, 1 if school else 0))
    # signals that stand at a crosswalk with no street beside it. 30 signals lie farther than 45 m from any junction of the layer; in the
    # aerial photo of August 2022 only these two are a crosswalk alone, the others serve driveways and side roads the layer does not have
    eT = cKDTree(MID)
    for x, y in SEEN_ALONE:
        i = int(sg.query([x, y])[1]); e = eT.query(SIG[i])[1]
        near = np.nonzero(np.hypot(*(MID - SIG[i]).T) <= 30)[0]
        C.append((SIG[i], 1, CRP[near].sum(), VEH[e], 0, 2, ACT[e], SH[e], 1 if sT.query(SIG[i])[0] <= 120 else 0))
    return C


SEEN_ALONE = [(1368, -4188), (2458, 3830)]


def sch_xy(): return dec(CJ['pois']['school']['xy'], '<f4').reshape(-1, 2).astype(float)


def legs(ns, c):
    S = set(ns); out = []
    for n in ns:
        for v, e in off[n]:
            if not CAR[e] or v in S: continue
            path = [e]; u = v; d = EW[e]
            while d < 34 and deg[u] == 2:
                nx = [(w, f) for w, f in off[u] if CAR[f] and f != path[-1]]
                if not nx: break
                u, f = nx[0]; path.append(f); d += EW[f]
            if u in S: continue
            out.append(dict(sid=int(ES[path[0]]), len=d, veh=wm(VEH, path), act=wm(ACT, path), sh=wm(SH, path), main=bool(MAIN[path].any()), bus=float(BUS[path].max() / 2)))
    return out


# ---------------------------------------------------------------- streets
def blocks():
    kn = np.zeros(N, bool); used = np.zeros(M, bool); out = []
    for n in range(N):
        if deg[n] and (deg[n] != 2 or len({int(ES[e]) for v, e in off[n] if CAR[e]}) > 1): kn[n] = True
    for s in np.nonzero(kn)[0]:
        for v, e in off[s]:
            if not CAR[e] or used[e]: continue
            ch = [e]; used[e] = True; c = v
            while not kn[c]:
                nx = [(w, f) for w, f in off[c] if CAR[f] and not used[f]]
                if not nx: break
                c, f = nx[0]; used[f] = True; ch.append(f)
            ed = np.array(ch)
            out.append(dict(i=len(out), ed=ed, a=int(s), b=int(c), L=float(EW[ed].sum()), sid=int(ES[ed[len(ed) // 2]]), veh=wm(VEH, ed), act=wm(ACT, ed), sh=wm(SH, ed), db=wm(DB, ed), bus=float(BUS[ed].max() / 2),
                            lane=wm(BL, ed), bike=wm(BIKE, ed), main=bool(MAIN[ed].mean() > .5), ped=bool((PED[ed] > 0).mean() > .5), park=int(np.bincount(PARK[ed]).argmax()), corr=float(np.median(CORR[ed])), sw=float(np.median(SW[ed]))))
    return out


BK = blocks(); n2b = defaultdict(list); e2b = {}
for r_ in BK:
    n2b[r_['a']].append(r_['i']); n2b[r_['b']].append(r_['i'])
    for e_ in r_['ed']: e2b[int(e_)] = r_['i']


def runs(ok, min_l):
    S = {r['i'] for r in BK if named(r['sid']) and ok(r)}; out = []
    while S:
        s = S.pop(); q = [s]; g = [s]
        while q:
            u = BK[q.pop()]
            for n in (u['a'], u['b']):
                for j in n2b[n]:
                    if j in S and BK[j]['sid'] == u['sid']: S.discard(j); q.append(j); g.append(j)
        g.sort(); w = [BK[j]['L'] for j in g]
        if sum(w) < min_l: continue
        av = lambda k: float(np.average([BK[j][k] for j in g], weights=w))
        out.append(dict(sid=BK[g[0]]['sid'], ed=np.concatenate([BK[j]['ed'] for j in g]), L=sum(w), bus=max(BK[j]['bus'] for j in g), **{k: av(k) for k in ('veh', 'act', 'sh', 'db', 'lane', 'bike', 'corr', 'sw')}))
    return out


def street_lists():
    O = {}
    O['busgate'] = sorted([r for r in runs(lambda r: r['bus'] >= 20 and r['lane'] < .5 and not r['ped'] and 3000 <= r['veh'] <= 16000 and r['corr'] >= 10, 250)], key=lambda r: -r['bus'] * r['L'])
    O['flex'] = sorted(runs(lambda r: r['act'] >= 6 and 6 <= r['bus'] <= 60 and r['veh'] < 17000 and r['lane'] < .5 and not r['ped'] and 1 <= r['park'] <= 3, 200), key=lambda r: -r['bus'] * r['act'])
    O['weekend'] = sorted(runs(lambda r: r['act'] >= 12 and 2000 <= r['veh'] <= 16500 and not r['ped'], 180), key=lambda r: -r['act'] * r['L'])
    O['canopy'] = sorted(runs(lambda r: r['act'] >= 8 and r['sh'] < 15 and r['veh'] < 14000 and (r['sw'] < 30 or 0 < r['corr'] < 15), 90), key=lambda r: -r['act'] * (20 - r['sh']) * r['L'])
    O['quiet'] = sorted([dict(r, res=residents(r['ed'], 60)) for r in runs(lambda r: r['db'] >= 70 and r['veh'] >= 20000 and r['main'], 400)], key=lambda r: -r['res'])
    # bicycle streets: calm, no path, and both ends within 60 m of one
    bn = np.unique(E[BIKE > 0].ravel()); bT = cKDTree(XY[bn]); O['bikestreet'] = []
    for r in runs(lambda r: 300 <= r['veh'] <= 2500 and not r['main'] and not r['ped'] and r['bike'] < .3 and r['bus'] < 2, 300):
        p = XY[np.unique(E[r['ed']].ravel())]; a = p[np.argmax(np.hypot(*(p - p.mean(0)).T))]; b = p[np.argmax(np.hypot(*(p - a).T))]; span = float(np.hypot(*(a - b)))
        if span < .75 * r['L'] or span < 250 or bT.query(a)[0] > 60 or bT.query(b)[0] > 60: continue
        O['bikestreet'].append(dict(r, res=residents(r['ed'], 150)))
    O['bikestreet'].sort(key=lambda r: -r['res'])
    # play streets: hardly any cars, many homes, and no garden of 600 m² or more within 250 m
    gT = cKDTree(np.array([[g['x'], g['y']] for g in LB['gardens'] if g['a'] >= 600 and g['t'] != 'חוף'])); O['play'] = []
    for b in BK:
        if not named(b['sid']) or b['main'] or b['ped'] or b['veh'] > 1500 or b['bus'] >= 1 or not 50 <= b['L'] <= 170 or b['act'] >= 4: continue
        d = float(gT.query(MID[b['ed']].mean(0))[0]); res = residents(b['ed'], 100)
        if d >= 250 and res >= 500: O['play'].append(dict(b, res=res, gar=d))
    O['play'].sort(key=lambda r: -r['res'])
    # school streets: the calmest block with cars within 75 m of the school's point
    xy = sch_xy(); nm = CJ['pois']['school']['n']; ci = np.nonzero(CAR)[0]; cT = cKDTree(MID[ci]); by = {}; front = []
    for i in range(len(nm)):
        ds, ks = cT.query(xy[i], k=60); cand = {}
        for d, k in zip(ds, ks):
            if d <= 75: cand.setdefault(e2b[int(ci[k])], d)
        near = [BK[e2b[int(ci[k])]] for k in cT.query_ball_point(xy[i], 150)]; mx = max(near, key=lambda r: r['veh']) if near else None
        hard = lambda r: r['main'] or r['veh'] > 5000 or r['bus'] >= 4 or r['ped']
        pick = min(((hard(BK[j]), not named(BK[j]['sid']), d, j) for j, d in cand.items()), default=None)
        if pick and not pick[0]: by.setdefault(pick[3], []).append(i)
        else: front.append((i, mx))
        if mx is not None: near_big[i] = mx
    O['school'] = []
    for j, ix in by.items():
        b = BK[j]; ed = b['ed']
        if b['L'] > 170:   # a long block closes only by the gate
            c = xy[ix].mean(0); o = ed[np.argsort(np.hypot(*(MID[ed] - c).T))]; s = np.cumsum(EW[o]); ed = o[:max(1, int(np.searchsorted(s, 120)) + 1)]
        m = max((near_big[i] for i in ix if i in near_big), key=lambda r: r['veh'], default=None)
        O['school'].append(dict(b, ed=ed, L=float(EW[ed].sum()), names=[nm[i] for i in ix], big=None if m is None else (int(m['sid']), m['veh'])))
    O['school'].sort(key=lambda r: -(r['big'][1] if r['big'] else 0))
    return O, [dict(n=nm[i], x=float(xy[i][0]), y=float(xy[i][1]), big=None if m is None else (int(m['sid']), m['veh'])) for i, m in front]


near_big = {}


# ---------------------------------------------------------------- the last 400 m to a station
def station_shade():
    W = csr_matrix((np.r_[EW, EW], (np.r_[E[:, 0], E[:, 1]], np.r_[E[:, 1], E[:, 0]])), shape=(N, N)); nT = cKDTree(XY)
    npop = np.zeros(N); np.add.at(npop, nT.query(AX)[1], AP); e_of = {}
    for e in range(M): e_of[(int(E[e, 0]), int(E[e, 1]))] = e_of[(int(E[e, 1]), int(E[e, 0]))] = e
    out = []
    for kind in ('rail_now', 'rail_future'):
        o = CJ['pois'][kind]; xy = dec(o['xy'], '<f4').reshape(-1, 2)
        for i, n in enumerate(o['n']):
            if kind == 'rail_future' and o['l'][i] in ('אדום', 'rail'): continue   # running today, in the first list
            s = nT.query(xy[i])[1]; d, pr = dijkstra(W, indices=s, limit=800, return_predecessors=True); ix = np.nonzero(np.isfinite(d))[0]
            fl = np.where(np.isfinite(d), npop, 0.0); hot = tot = 0.0; ed = []
            for u in ix[np.argsort(-d[ix])]:
                q = pr[u]
                if q < 0: continue
                fl[q] += fl[u]; e = e_of[(int(q), int(u))]
                if d[u] <= 400 and fl[u] > 0:
                    tot += fl[u] * EW[e]
                    if SH[e] < 20: hot += fl[u] * EW[e]; ed.append((fl[u], e))
            if not tot: continue
            top = [e for f, e in sorted(ed, key=lambda q: -q[0]) if f >= 0.04 * fl[s]][:60]; by = defaultdict(float)
            for f, e in ed: by[int(ES[e])] += f * EW[e]
            st = sorted(((v, k) for k, v in by.items() if named(k)), reverse=True)[:2]
            out.append(dict(k=0 if kind == 'rail_now' else 1, i=i, n=n, x=float(xy[i][0]), y=float(xy[i][1]), pop=float(fl[s]), sun=hot / tot, ed=top, st=[k for v, k in st]))
    return sorted(out, key=lambda r: -r['pop'] * r['sun'])


# islands between streets, seen one by one in the city's aerial photo of August 2022 (IView2Ortho2023): what stands on them now
SQUARES = [
    dict(n='האי של צקלג', at='בין צקלג, סעדיה גאון והאחים ביילסקי', x=84, y=-2017, a=2680, now='חניון', near='תחנת קרליבך', plan='תוכנית צקלג, 4894, עוד לפני הפקדה'),
    dict(n='האי הצפוני של צקלג', at='בין צקלג, קרליבך ושמחה בלאס', x=112, y=-1936, a=2030, now='חניון', near='תחנת קרליבך', plan='תוכנית צקלג, 4894, עוד לפני הפקדה'),
    dict(n='האי של נרדור', at='בין נרדור, סומקן ויצחק רובינשטין', x=-2210, y=-5517, a=1760, now='חניון', near='', plan=''),
    dict(n='האי של״ג', at='בין של״ג, הירקון והרברט סמואל', x=-1248, y=-316, a=1030, now='דשא', near='הטיילת', plan=''),
    dict(n='האי של דוד זהבי', at='בין דוד זהבי, אבן סינא וההגה', x=-2981, y=-4150, a=950, now='חניון', near='', plan=''),
    dict(n='האי של גורן גולדשטיין', at='בתוך הלולאה של רחוב גורן גולדשטיין', x=-567, y=-4433, a=940, now='חניון', near='', plan=''),
    dict(n='האי של גולדברג', at='בין יהודה הלוי, מזא״ה וגולדברג', x=-290, y=-2147, a=650, now='עצים', near='', plan='')]


def islands():
    """the ground between the streets of each island: the face of the street network around its point"""
    faces = list(polygonize([LineString([XY[a], XY[b]]) for a, b in E[CAR]]))
    for q in SQUARES:
        f = min((f for f in faces if f.buffer(4).contains(Point(q['x'], q['y'])) and f.area > 200), key=lambda f: f.area)
        q['poly'] = [int(round(v)) for p in list(f.simplify(.8).exterior.coords)[:-1] for v in p]
    return SQUARES


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--out', default=R + 'ideas.json'); a = ap.parse_args(); r0 = lambda v: int(round(float(v)))
    CL = sorted(cells(), key=lambda c: -c['pop']); CO = corners(); ST, front = street_lists(); SS = station_shade()
    out = dict(v=41, src='pipeline/ideas_v41.py', built='2026-12-24',
        cells=[dict(h=c['hood'], km=round(c['km'], 2), pop=r0(c['pop']), sides=[int(s) for s in c['sides']], ed=enc(c['ed'], '<i4'), poly=outline(c['ed']),
                    f=[[f, r0(x), r0(y), r0(g)] for f, x, y, g in c['cut']], way=None if not c['way'] else dict(m=r0(c['way']['din']), a=c['way']['a'], b=c['way']['b'], ed=enc(c['way']['ed'], '<i4'))) for c in CL],
        corners=dict(n=len(CO), xy=enc([v for c in CO for v in np.round(c[0])], '<i2'), t=enc([c[1] for c in CO], 'u1'), cr=enc([c[2] for c in CO], 'u1'), big=enc([c[3] / 100 for c in CO], '<u2'), small=enc([c[4] / 100 for c in CO], '<u2'),
                     legs=enc([c[5] for c in CO], 'u1'), act=enc([min(255, c[6] * 5) for c in CO], 'u1'), sh=enc([c[7] for c in CO], 'u1'), school=enc([c[8] for c in CO], 'u1')),
        lists={k: [dict(sid=r['sid'], ed=enc(r['ed'], '<i4'), L=r0(r['L']), veh=r0(r['veh'] / 100) * 100, act=round(r['act'], 1), sh=r0(r['sh']), db=r0(r['db']), bus=r0(r['bus']),
                        **({'res': r0(r['res'])} if 'res' in r else {}), **({'gar': r0(r['gar'])} if 'gar' in r else {}), **({'names': r['names'], 'big': r['big'] and [r['big'][0], r0(r['big'][1])]} if 'names' in r else {})) for r in v] for k, v in ST.items()},
        near=round(float(CRP[cKDTree(np.array([c[0] for c in CO])).query(MID)[0] <= 30].sum() / CRP.sum()), 3),   # of all crashes that hurt people on foot, how many lie up to 30 m from a corner
        front=[dict(n=f['n'], x=r0(f['x']), y=r0(f['y']), big=f['big'] and [f['big'][0], r0(f['big'][1])]) for f in front],
        shade=[dict(k=s['k'], i=s['i'], n=s['n'], x=r0(s['x']), y=r0(s['y']), pop=r0(s['pop']), sun=round(s['sun'], 3), st=s['st'], ed=enc(s['ed'], '<i4')) for s in SS], squares=islands())
    json.dump(out, open(a.out, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
    print('cells', len(CL), 'km %.0f' % sum(c['km'] for c in CL), 'residents %.0f' % sum(c['pop'] for c in CL), 'filters', sum(len(c['cut']) for c in CL), 'already closed', sum(1 for c in CL if not c['cut']), 'with a short cut', sum(1 for c in CL if c['way']))
    print('corners', len(CO), np.bincount([c[1] for c in CO]).tolist(), 'pedestrians hurt at', sum(1 for c in CO if c[2] > 0))
    print({k: (len(v), '%.1f km' % (sum(r['L'] for r in v) / 1000)) for k, v in ST.items()}, 'front', len(front)); print('stations', len(SS), os.path.getsize(a.out))


if __name__ == '__main__': main()
