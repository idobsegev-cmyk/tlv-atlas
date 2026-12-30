"""Strong networks (bike mode and walk mode) and the bike-path lines for the lane view.
Bike routes: continuous chains of street edges with a good two-way path; graded by the ECF benchmark of stops per km.
Walk routes: continuous chains of car-reduced, pleasant edges (shade, quiet, green, interest).
Each route is one object: ordered edges, a 100 m profile with a score per piece, signals, main-road crossings with their crash
history, gaps, and the key destinations within reach. Writes out_net.json.
Inputs: out_core, out_extra, out_more, out_v3, out_lens, raw/{bike,signals,green_areas,beaches}.geojson, raw/crashes/*.json."""
import json, math, base64, collections, glob, sys, time
import numpy as np
from scipy.spatial import cKDTree
from shapely.geometry import shape
from pyproj import Transformer
t0 = time.time()
def log(*a): print(f"[{time.time()-t0:5.1f}s]", *a, file=sys.stderr, flush=True)
LON0, LAT0 = 34.7818, 32.0853
KX = 111320.0 * math.cos(math.radians(LAT0)); KY = 110574.0
def PT(c): c = np.asarray(c, float); return np.c_[(c[:, 0] - LON0) * KX, (c[:, 1] - LAT0) * KY]
def L(n): return json.load(open(f"raw/{n}.geojson"))["features"]
b64 = lambda a: base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
dec = lambda s, t: np.frombuffer(base64.b64decode(s), dtype=t)

C = json.load(open("out_core.json")); X = json.load(open("out_extra.json")); MO = json.load(open("out_more.json"))
V3 = json.load(open("out_v3.json")); LZ = json.load(open("out_lens.json"))
NXY = dec(C["nodes"], np.float32).reshape(-1, 2).astype(float)
E = dec(C["edges"], np.int32).reshape(-1, 2); EW = dec(C["ew"], np.float32).astype(float)
ES = dec(C["e_street"], np.uint16); SN = C["snames"]; N, M = len(NXY), len(E)
EPED = dec(V3["edge_ped"], np.uint8); ETYPE = dec(V3["edge_type"], np.uint8)
ROADEDGE = np.zeros(M, bool)
for r in X["roads"]: ROADEDGE[dec(r["sum"]["edges"], np.int32)] = True
MAINE = ROADEDGE | ((ETYPE & 1) > 0)
u8 = lambda k: dec(LZ[k], np.uint8).astype(float)
def sc(k):  # lens / component score 0–100, NaN where missing (255)
    a = u8(k); return np.where(a == 255, np.nan, a)
WBLVD = u8("edge_wblvd") > 0
ACT100 = dec(LZ["act100"], np.uint16) / 10.0
SHW = u8("shade_walk")
lens = {"bike": sc("bike"), "walk": sc("walk"), "f_bike": sc("f_bike")}
W_SHADE, W_NOISE, W_FRONT, B_GREEN = sc("w_shade"), sc("w_noise"), sc("w_front"), sc("b_green")
A_, B_ = NXY[E[:, 0]], NXY[E[:, 1]]; MID = (A_ + B_) / 2
inc = collections.defaultdict(list)
for e, (a, b) in enumerate(E): inc[a].append(e); inc[b].append(e)
deg = np.bincount(E.ravel(), minlength=N)
name = lambda e: SN[ES[e]] if ES[e] < len(SN) else ""

# ---------- signals (municipal layer), one per junction; signalised nodes within 25 m ----------
sig = [(PT([f["geometry"]["coordinates"][:2]])[0], (f["properties"].get("shem_tzomet_win") or "").strip())
       for f in L("signals") if f.get("geometry") and f["geometry"]["type"] == "Point" and f["properties"].get("sw_pail", 1)]
SXY = np.array([p for p, _ in sig]); SNM = [n for _, n in sig]
stree = cKDTree(SXY); ntree = cKDTree(NXY)
SIGN = np.full(N, -1)
for i, p in enumerate(SXY):
    for n in ntree.query_ball_point(p, 25): SIGN[n] = i
log("signals", len(SXY), "signalised nodes", int((SIGN >= 0).sum()))

# ---------- crashes with casualties at junctions (CBS PUF, SUG_DEREH 1 = urban, at a junction) ----------
itm = Transformer.from_crs(2039, 4326, always_xy=True)
cr = []; years = []
for fn in sorted(glob.glob("raw/crashes/20*.json")):
    years.append(int(fn[-9:-5]))
    for r in json.load(open(fn)):
        if not r.get("X") or not r.get("Y") or int(r.get("SUG_DEREH") or 0) != 1: continue
        lon, lat = itm.transform(float(r["X"]), float(r["Y"]))
        cr.append((*PT([[lon, lat]])[0], 1 if int(r.get("HUMRAT_TEUNA") or 3) <= 2 else 0, 1 if int(r.get("SUG_TEUNA") or 0) == 1 else 0))
CR = np.array(cr); crtree = cKDTree(CR[:, :2])
log("junction crashes with casualties", len(CR), years)

# ---------- destinations ----------
DEST = [(d["n"], np.array([d["x"], d["y"]], float)) for d in MO["dest"]]
CU = X["layers"]["culture"]; CUXY = dec(CU["xy"], np.int16).reshape(-1, 2).astype(float) if isinstance(CU["xy"], str) else np.array(CU["xy"], float).reshape(-1, 2)
CUN = CU["n"]
RN = C["pois"]["rail_now"]; RNXY = dec(RN["xy"], np.float32).reshape(-1, 2).astype(float) if isinstance(RN["xy"], str) else np.array(RN["xy"], float).reshape(-1, 2)
parks = collections.defaultdict(list)   # big green areas (≥ 1 ha), by name; pieces of one park are stored apart → grouped by name
for f in L("green_areas"):
    p = f["properties"]; g = f.get("geometry")
    if not g: continue
    nm = (p.get("shem_gan") or "").strip()
    if not nm: continue
    s = shape(g); parks[nm].append((s.area * 0 + (p.get("ms_area") or 0), s))
PARKS = []
for nm, parts in parks.items():
    area = sum(a for a, _ in parts)
    if area < 10000: continue
    pts = np.vstack([PT(np.asarray(s.exterior.coords)[:, :2] if s.geom_type == "Polygon" else np.vstack([np.asarray(q.exterior.coords)[:, :2] for q in s.geoms])) for _, s in parts])
    PARKS.append((nm, pts[::max(1, len(pts) // 400)], area))
BEACH = []
for f in L("beaches"):
    s = shape(f["geometry"]); polys = [s] if s.geom_type == "Polygon" else list(s.geoms)
    BEACH.append((f["properties"]["beach_name"].strip(), np.vstack([PT(np.asarray(q.exterior.coords)[:, :2]) for q in polys])))
log("dest", len(DEST), "culture", len(CUN), "parks ≥1 ha", len(PARKS), "beaches", len(BEACH), "rail", len(RN["n"]))

# green or sea within 25 m of an edge (for walking): big parks, groves, beaches, and the walkable boulevard medians
gpts = np.vstack([p for _, p, _ in PARKS] + [p for _, p in BEACH]); gtree = cKDTree(gpts)
NEAR_GREEN = np.array([len(gtree.query_ball_point(MID[e], 25)) > 0 for e in range(M)]) | WBLVD

# ---------- bike-path lines for the lane view: direction, quality, year (municipal layer 577) ----------
def path_quality(pr):  # same rule as lenses.py §1
    lvl = pr.get("miflas"); yr = pr.get("bitzua") or 0; w = pr.get("width"); two = pr.get("direction") == "דו סטרי"
    if lvl == "כביש": return 1.0 if (w is None or w >= (2.0 if two else 1.5)) else 0.7
    if lvl in ("מדרכה", "גינה", "ביניים"): return 0.7
    return 0.7 if yr >= 2016 else 0.4
bl_cnt, bl_xy, bl_d, bl_q, bl_y = [], [], [], [], []
for f in L("bike"):
    g = f.get("geometry")
    if not g: continue
    pr = f["properties"]; d_ = 2 if pr.get("direction") == "דו סטרי" else (1 if pr.get("direction") == "חד סטרי" else 0)
    s = shape(g)
    for ln in (list(s.geoms) if s.geom_type == "MultiLineString" else [s]):
        c = PT(np.asarray(ln.coords)[:, :2])
        if len(c) < 2: continue
        keep = [0] + [i for i in range(1, len(c) - 1) if np.linalg.norm(c[i] - c[0]) > 0.4] + [len(c) - 1]
        q = np.round(c[sorted(set(keep))] * 2).astype(np.int32)  # half-metre units
        bl_cnt.append(len(q)); bl_xy.append(q.ravel()); bl_d.append(d_); bl_q.append(int(round(path_quality(pr) * 10))); bl_y.append(int(pr.get("bitzua") or 0))
log("bike lines", len(bl_cnt), "two-way", sum(1 for d in bl_d if d == 2), "one-way", sum(1 for d in bl_d if d == 1), "unknown", sum(1 for d in bl_d if d == 0))

# ---------- strokes: chains of eligible edges, continued straight through junctions ----------
def strokes(ok, bridge_max=40, turn_cos=0.6, weak=None, max_weak=200):
    """ok: bool per edge. Short edges (≤ bridge_max m) that join eligible edges at both ends count as gaps.
    At a node with two chain edges the chain always continues; with more, edges pair up by the straightest continuation
    (deflection under ~53°)."""
    okn = np.zeros(N, int)
    for e in np.nonzero(ok)[0]: okn[E[e, 0]] += 1; okn[E[e, 1]] += 1
    gap = (~ok) & (EW <= bridge_max) & (okn[E[:, 0]] > 0) & (okn[E[:, 1]] > 0)
    if weak is not None: gap |= weak & ~ok
    ch = ok | gap
    chn = collections.defaultdict(list)
    for e in np.nonzero(ch)[0]: chn[E[e, 0]].append(e); chn[E[e, 1]].append(e)
    def out(e, n):
        o = E[e, 1] if E[e, 0] == n else E[e, 0]; v = NXY[o] - NXY[n]; return v / max(np.linalg.norm(v), 1e-9)
    pair = {}
    for n, ee in chn.items():
        if len(ee) == 2: pair[(n, ee[0])] = ee[1]; pair[(n, ee[1])] = ee[0]; continue
        cand = sorted(((out(a, n) @ out(b, n), a, b) for i, a in enumerate(ee) for b in ee[i + 1:]), key=lambda t: t[0])
        used = set()
        for d, a, b in cand:
            if d > -turn_cos or a in used or b in used: continue
            used |= {a, b}; pair[(n, a)] = b; pair[(n, b)] = a
        # what is left turns here: pair the remaining edges by the smallest turn (under ~100°), good edges first
        left = [e for e in ee if e not in used]
        cand2 = sorted(((-(int(ok[a]) + int(ok[b])), float(out(a, n) @ out(b, n)), a, b) for i, a in enumerate(left) for b in left[i + 1:]))
        for _, d, a, b in cand2:
            if d > 0.17 or a in used or b in used: continue
            used |= {a, b}; pair[(n, a)] = b; pair[(n, b)] = a
    seen = np.zeros(M, bool); res = []
    for e0 in np.nonzero(ch)[0]:
        if seen[e0]: continue
        seen[e0] = True; seq = collections.deque([e0]); ends = [E[e0, 0], E[e0, 1]]
        for side in (0, 1):
            n, e = ends[side], e0
            while True:
                nx = pair.get((n, e))
                if nx is None or seen[nx]: break
                seen[nx] = True
                if side == 0: seq.appendleft(nx)
                else: seq.append(nx)
                n = E[nx, 1] if E[nx, 0] == n else E[nx, 0]; e = nx
        seq = list(seq)
        # split where a run of weak edges is longer than max_weak, then trim weak edges at the ends
        parts, cur, run = [], [], []
        for e in seq:
            if gap[e]: run.append(e); continue
            if run:
                if EW[run].sum() > max_weak:
                    if cur: parts.append(cur)
                    cur = []
                else: cur += run
                run = []
            cur.append(e)
        if cur: parts.append(cur)
        res += parts
    return res, gap

def links(ok, weak, max_link):
    """weak edges (a weaker path, or no path for ≤ 40 m) that join good edges in runs of at most max_link metres"""
    okn = np.zeros(N, bool); okn[E[ok, 0]] = True; okn[E[ok, 1]] = True
    W = weak & ~ok; idx = np.nonzero(W)[0]
    par = {}
    def f(a):
        while par.setdefault(a, a) != a: par[a] = par[par[a]]; a = par[a]
        return a
    for e in idx:   # weak runs grow only along one street (so they do not spread over the grid)
        a, b = f((ES[e], E[e, 0])), f((ES[e], E[e, 1]))
        if a != b: par[a] = b
    tot = collections.Counter(); touch = collections.defaultdict(set)
    for e in idx:
        r = f((ES[e], E[e, 0])); tot[r] += EW[e]
        for n in E[e]:
            if okn[n]: touch[r].add(n)
    keep = np.zeros(M, bool)
    for e in idx:
        r = f((ES[e], E[e, 0]))
        if tot[r] <= max_link and len(touch[r]) >= 2: keep[e] = True
    # a short edge across a junction that joins good edges at both ends
    keep |= (~ok) & (EW <= 40) & okn[E[:, 0]] & okn[E[:, 1]]
    return keep

def turny_path(cedges, u, v):
    """the path from u to v that a person would follow: shortest, with a penalty for each turn (line-graph Dijkstra)"""
    from scipy.sparse import csr_matrix
    from scipy.sparse.csgraph import dijkstra
    K = len(cedges); H = 2 * K + 1; S = 2 * K
    frm = np.r_[E[cedges, 0], E[cedges, 1]]; to = np.r_[E[cedges, 1], E[cedges, 0]]; ed = np.r_[cedges, cedges]
    dirv = NXY[to] - NXY[frm]; dirv /= np.maximum(np.linalg.norm(dirv, axis=1), 1e-9)[:, None]
    outof = collections.defaultdict(list)
    for h in range(2 * K): outof[frm[h]].append(h)
    r, c_, w = [], [], []
    for h in range(2 * K):
        for h2 in outof[to[h]]:
            if ed[h2] == ed[h]: continue
            dt = float(dirv[h] @ dirv[h2]); pen = 0 if dt > 0.87 else 60 if dt > 0.5 else 250 if dt > -0.17 else 1000
            r.append(h); c_.append(h2); w.append(EW[ed[h2]] + pen + 1e-3)
    for h in outof[u]: r.append(S); c_.append(h); w.append(EW[ed[h]] + 1e-3)
    G = csr_matrix((w, (r, c_)), shape=(H, H))
    d, pred = dijkstra(G, indices=S, return_predecessors=True)
    ends = [h for h in range(2 * K) if to[h] == v and np.isfinite(d[h])]
    h = min(ends, key=lambda h: d[h]); seq = []
    while h != S and h >= 0: seq.append(int(ed[h])); h = pred[h]
    return seq[::-1]

DETOUR = 1.4
def split_detour(seq, lim=None):
    lim = lim or DETOUR
    """a route is one road only while it runs fairly straight: where the path is more than 40% longer than the straight line between
    its ends, it is cut at the point farthest from that line, and each part is checked again"""
    nodes = order_nodes(seq); P = NXY[nodes]; L_ = float(EW[seq].sum()); D = float(np.linalg.norm(P[-1] - P[0]))
    if len(seq) < 4 or L_ <= lim * max(D, 1): return [seq]
    a, b = P[0], P[-1]; ab = b - a; n_ = np.linalg.norm(ab)
    if n_ < 1: k = int(np.argmax(np.linalg.norm(P - a, axis=1)))
    else: k = int(np.argmax(np.abs((P[:, 0] - a[0]) * ab[1] - (P[:, 1] - a[1]) * ab[0]) / n_))
    k = min(max(k, 1), len(seq) - 1)
    return split_detour(seq[:k], lim) + split_detour(seq[k:], lim)

def diameters(ch, min_len, detour=None):
    """routes = the longest shortest paths through the chain network, taken one after another until what is left is short"""
    from scipy.sparse import csr_matrix
    from scipy.sparse.csgraph import dijkstra, connected_components
    rem = ch.copy(); res = []
    for _ in range(400):
        idx = np.nonzero(rem)[0]
        if not len(idx): break
        G = csr_matrix((np.r_[EW[idx], EW[idx]], (np.r_[E[idx, 0], E[idx, 1]], np.r_[E[idx, 1], E[idx, 0]])), shape=(N, N))
        nc, lab = connected_components(G, directed=False)
        clen = collections.Counter()
        for e in idx: clen[lab[E[e, 0]]] += EW[e]
        big = [c for c, l in clen.most_common() if l >= min_len]
        if not big: break
        c = big[0]; n0 = E[idx[lab[E[idx, 0]] == c][0], 0]
        d = dijkstra(G, indices=n0); u = int(np.argmax(np.where(np.isfinite(d), d, -1)))
        d, pred = dijkstra(G, indices=u, return_predecessors=True); v = int(np.argmax(np.where(np.isfinite(d), d, -1)))
        cedges = idx[lab[E[idx, 0]] == c]
        if d[v] < min_len:   # the component is bushy, not long: drop it
            for e in cedges: rem[e] = False
            continue
        seq = turny_path(cedges, u, v)
        for e in seq: rem[e] = False
        res += [q for q in split_detour(seq, detour) if EW[q].sum() >= min_len]
    return res

def order_nodes(seq):
    if len(seq) == 1: return [E[seq[0], 0], E[seq[0], 1]]
    a, b = E[seq[0]]; n = b if b in E[seq[1]] else a
    nodes = [a if n == b else b, n]
    for e in seq[1:]:
        n = E[e, 1] if E[e, 0] == n else E[e, 0]; nodes.append(n)
    return nodes

def route_name(seq):
    runs = []
    for e in seq:
        nm = name(e) or ("טיילת" if ETYPE[e] & 4 else "")
        if nm.isdigit(): nm = ""
        if runs and runs[-1][0] == nm: runs[-1][1] += EW[e]
        else: runs.append([nm, EW[e]])
    tot = sum(l for _, l in runs); keep = []
    for nm, l in runs:
        if nm and l >= max(200, tot * 0.08) and nm not in keep: keep.append(nm)
    if not keep:
        mid = MID[seq].mean(axis=0); best = min(((np.min(np.linalg.norm(p - mid, axis=1)), nm) for nm, p, _ in PARKS), default=(1e9, ""))
        keep = [max(runs, key=lambda r: r[1])[0] or ("שביל ב" + best[1] if best[0] <= 400 else "שביל ללא שם")]
    return keep[:3], [[nm, round(l)] for nm, l in runs if nm]

def sample(nodes, step=10):
    pts = []
    for a, b in zip(nodes[:-1], nodes[1:]):
        p, q = NXY[a], NXY[b]; n = max(1, int(np.linalg.norm(q - p) // step))
        for t in np.linspace(0, 1, n, endpoint=False): pts.append(p + (q - p) * t)
    pts.append(NXY[nodes[-1]]); return np.array(pts)

def near_names(pts, xy_list, r):
    t = cKDTree(pts); out = []
    for nm, xy in xy_list:
        xy = np.atleast_2d(xy)
        d = min(t.query(xy)[0]) if len(xy) else 1e9
        if d <= r: out.append((nm, round(float(d))))
    return out

def build_route(seq, gap, kind, fut=False, ok=None, has=None):
    nodes = order_nodes(seq); pts = sample(nodes)
    L_ = float(EW[seq].sum())
    has = has if has is not None else np.ones(M, bool); ok = ok if ok is not None else ~gap
    gm = float(EW[[e for e in seq if not has[e]]].sum()); wm = float(EW[[e for e in seq if has[e] and not ok[e]]].sum())
    on = set(seq); ses = set(ES[e] for e in seq)
    # 100 m profile: score per piece (bike lens or walk lens) and the components behind it
    cum = np.r_[0, np.cumsum(EW[seq])]; nb = max(1, int(round(L_ / 100))); edges_bins = [[] for _ in range(nb)]
    for k, e in enumerate(seq):
        mid = (cum[k] + cum[k + 1]) / 2; edges_bins[min(nb - 1, int(mid / L_ * nb))].append(e)
    lk = ("f_bike" if fut else "bike") if kind == "bike" else "walk"
    def wmean(ee, arr):
        w = EW[ee]; v = arr[ee]; m = ~np.isnan(v)
        return float((v[m] * w[m]).sum() / w[m].sum()) if m.any() else None
    bins = []
    for ee in edges_bins:
        if not ee: bins.append(None); continue
        mx, my = MID[ee].mean(axis=0); s = collections.Counter({ES[e]: EW[e] for e in ee}).most_common(1)[0][0]
        b = {"x": round(float(mx)), "y": round(float(my)), "s": int(s), "v": wmean(ee, lens[lk]), "gap": round(float(EW[[e for e in ee if not has[e]]].sum())), "wk": round(float(EW[[e for e in ee if has[e] and not ok[e]]].sum()))}
        if kind == "bike":
            q = BQ_F if fut else BQ
            b["q"] = int(max(q[e] for e in ee)); b["sh"] = round(float(np.average(SHW[ee], weights=EW[ee])))
        else:
            for k_, arr in PCOMP.items(): b[k_] = round(float(np.average(arr[ee], weights=EW[ee])))
            b["p"] = round(float(np.average(PLEAS[ee], weights=EW[ee])))
        if b["v"] is not None: b["v"] = round(b["v"])
        bins.append(b)
    # signals and crossings along the route (internal nodes and the two ends)
    sigs = {}; cross = []
    for i, n in enumerate(nodes):
        if SIGN[n] >= 0: sigs[SIGN[n]] = i
        if 0 < i < len(nodes) - 1:
            other = [e for e in inc[n] if e not in on]
            mains = [e for e in other if MAINE[e] and ES[e] not in ses]
            if mains:
                st = collections.Counter(ES[e] for e in mains).most_common(1)[0][0]
                if any(c[2] == st for c in cross[-1:]) and np.linalg.norm(NXY[n] - np.array(cross[-1][:2])) < 40: continue
                ids = crtree.query_ball_point(NXY[n], 30)
                cross.append([round(float(NXY[n, 0])), round(float(NXY[n, 1])), int(st), 1 if SIGN[n] >= 0 or len(stree.query_ball_point(NXY[n], 30)) else 0,
                              len(ids), int(CR[ids, 2].sum()) if ids else 0, round(float(cum[min(i, len(cum) - 1)])), int(CR[ids, 3].sum()) if ids else 0])
    # signals as distinct junctions within 20 m of the route line
    sg = sorted(sigs.keys())
    sig_list = [[round(float(SXY[j, 0])), round(float(SXY[j, 1])), SNM[j]] for j in sg]
    # destinations
    rd = 300 if kind == "bike" else 200
    dest = {"major": [n for n, _ in near_names(pts, DEST, rd)],
            "culture": [n for n, _ in near_names(pts, list(zip(CUN, CUXY)), 150 if kind == "bike" else 100)],
            "park": [n for n, _ in sorted(near_names(pts, [(nm, p) for nm, p, _ in PARKS], 100), key=lambda t: t[1])],
            "beach": [n for n, _ in near_names(pts, BEACH, 150)],
            "rail": [n for n, _ in near_names(pts, list(zip(RN["n"], RNXY)), 300 if kind == "bike" else 250)]}
    comm = collections.Counter()
    for n in nodes:
        for e in inc[n]:
            if e not in on and ACT100[e] >= 15 and ES[e] not in ses: comm[ES[e]] += 1
    on_comm = float(EW[[e for e in seq if ACT100[e] >= 15]].sum())
    dest["comm"] = [SN[s] for s, _ in comm.most_common(8)]
    nm, runs = route_name(seq)
    st = {"len": round(L_), "gap": round(gm), "weak": round(wm), "sig": len(sig_list),
          "x_un": sum(1 for c in cross if not c[3]), "x_cr": sum(1 for c in cross if c[4] >= 5 or c[5] >= 1),
          "score": round(float(np.nansum(lens[lk][seq] * EW[seq]) / max(EW[seq][~np.isnan(lens[lk][seq])].sum(), 1))),
          "shade": round(float(np.average(SHW[seq], weights=EW[seq]))), "comm_m": round(on_comm)}
    stops = st["sig"] + st["x_un"]; st["stops_km"] = round(stops / (L_ / 1000), 2)
    if kind == "bike":
        q = BQ_F if fut else BQ; yr = FYEAR if fut else np.zeros(M)
        st["qa"] = round(float(EW[[e for e in seq if q[e] >= 10]].sum() / L_ * 100)); st["new"] = round(float(EW[[e for e in seq if yr[e] > 0 and not EB[e]]].sum()))
        st["tier"] = 0 if st["stops_km"] <= 0.4 else 1 if st["stops_km"] <= 1 else 2 if st["stops_km"] <= 1.5 else 3
    else:
        for k_, arr in (("quiet", W_NOISE), ("front", W_FRONT)):
            v = arr[seq]; m = ~np.isnan(v); st[k_] = round(float(EW[seq][m][v[m] >= 70].sum() / max(EW[seq][m].sum(), 1) * 100))
        st["green"] = round(float(np.average(NEAR_GREEN[seq], weights=EW[seq]) * 100))
        st["carfree"] = round(float(EW[[e for e in seq if CARRED[e] >= 100]].sum() / L_ * 100))
    nd = sum(len(v) for k, v in dest.items() if k != "comm")
    return {"name": nm, "runs": runs, "edges": b64(np.array(seq, np.int32)), "bins": bins, "sig": sig_list, "cross": cross, "dest": dest, "st": st, "nd": nd,
            "bb": [round(float(pts[:, 0].min())), round(float(pts[:, 1].min())), round(float(pts[:, 0].max())), round(float(pts[:, 1].max()))]}

# ---------- BIKE ----------
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import connected_components, dijkstra
EB = u8("edge_bike") > 0; BQ = dec(LZ["bq"], np.uint8); BD = dec(LZ["bdirs"], np.uint8)
EBF = u8("f_edge_bike") > 0; BQ_F = dec(LZ["f_bq"], np.uint8); BD_F = dec(LZ["f_bdirs"], np.uint8); FYEAR = dec(LZ["f_year"], np.uint16)
CARRED = np.where((EPED == 1) | ((ETYPE & 4) > 0) | WBLVD, 100, np.where(EPED == 2, 75, np.where(MAINE, 0, 50))).astype(float)
for lab, ok in (("A two-way", EB & (BQ >= 10) & (BD == 2)), ("A/B two-way", EB & (BQ >= 7) & (BD == 2)), ("A/B any", EB & (BQ >= 7))):
    log("bike eligible", lab, round(float(EW[ok].sum() / 1000), 1), "km")
BIKE_MIN = 1500
# ---- editorial decision (Ido, 19.12.2026): the promenade from Gordon beach to Sderot Yerushalayim is one continuous bike route.
# In the municipal layer it is three lines: Herbert Samuel from the Gordon pool to Goldman (two-way, 2 m, built 2000, level not recorded
# → class C in the score), the Goldman completion at Charles Clore (two-way, road level, 2023) and the Jaffa promenade (two-way, 3 m,
# 2000, level not recorded). Their match to the street network breaks around Charles Clore park, so the route is traced along the lines
# themselves: the street path from Gordon beach to the north end of Sderot Yerushalayim, preferring edges within 40 m of the lines.
PROM_NAMES = ("הרברט סמואל מבריכת גורדון עד גולדמן", "נחום גולדמן השלמת רצף צ'ארלס קלור", "טיילת יפו")
prom_lines = []; prom_facts = []
for f in L("bike"):
    pr = f["properties"]
    if pr.get("shem_mikta") not in PROM_NAMES or not f.get("geometry"): continue
    s_ = shape(f["geometry"])
    for ln in ([s_] if s_.geom_type == "LineString" else list(s_.geoms)):
        if len(ln.coords) >= 2: prom_lines.append(PT(np.asarray(ln.coords)[:, :2]))
    prom_facts.append([pr["shem_mikta"], pr.get("direction"), pr.get("miflas"), pr.get("bitzua"), pr.get("width")])
# order the lines north → south and join them into one line
segs = []
for c in prom_lines:
    c = c if c[0, 1] >= c[-1, 1] else c[::-1]; segs.append(c)
segs.sort(key=lambda c: -c[0, 1]); PL = segs[0]
for c in segs[1:]:
    PL = np.vstack([PL, c])
# from the end of the Jaffa promenade to the north end of Sderot Yerushalayim along the streets (marked where there is no path)
Gall_ = csr_matrix((np.r_[EW, EW], (np.r_[E[:, 0], E[:, 1]], np.r_[E[:, 1], E[:, 0]])), shape=(N, N))
jer_e = [e for e in range(M) if ES[e] < len(SN) and SN[ES[e]] == "ירושלים"]; jtop = max(jer_e, key=lambda e: MID[e, 1])
jend = int(E[jtop, 0] if NXY[E[jtop, 0], 1] > NXY[E[jtop, 1], 1] else E[jtop, 1])
lnode = int(cKDTree(NXY).query(PL[-1])[1])
dP, predP = dijkstra(Gall_, indices=lnode, return_predecessors=True)
pn = [jend]
while pn[-1] != lnode: pn.append(int(predP[pn[-1]]))
pn = pn[::-1]
eidx_ = {}
for e, (a_, b_) in enumerate(E): eidx_.setdefault((int(a_), int(b_)), e); eidx_.setdefault((int(b_), int(a_)), e)
PTAIL = [eidx_[(a_, b_)] for a_, b_ in zip(pn[:-1], pn[1:])]
PLF = np.vstack([PL, NXY[pn]])
seglen = np.linalg.norm(np.diff(PLF, axis=0), axis=1); PCUM = np.r_[0, np.cumsum(seglen)]; PLEN = float(PCUM[-1]); NLINE = len(PL)
def along(t):
    k = int(np.clip(np.searchsorted(PCUM, t) - 1, 0, len(seglen) - 1)); f_ = (t - PCUM[k]) / max(seglen[k], 1e-9); return PLF[k] + (PLF[k + 1] - PLF[k]) * f_
psamp = np.array([along(t) for t in np.arange(0, PLEN, 10)])
ptree = cKDTree(psamp)
near_line = ptree.query(MID)[0] <= 20
PROMM = near_line.copy(); PROMM[PTAIL] = True
line_q = {}
for f in L("bike"):
    pr = f["properties"]
    if pr.get("shem_mikta") in PROM_NAMES: line_q[pr["shem_mikta"]] = int(round(path_quality(pr) * 10))
log("promenade line", round(PLEN), "m (path lines", round(float(PCUM[NLINE - 1])), "m + street link", round(PLEN - float(PCUM[NLINE - 1])), "m)")
def promenade_route(fut):
    """the promenade measured along its own line"""
    lk = "f_bike" if fut else "bike"; eb = EBF if fut else EB
    etree = cKDTree(MID); qt = []
    seg_q = []   # quality of each 10 m sample: from the line it lies on
    lt = [cKDTree(np.vstack([c[i] + (c[i + 1] - c[i]) * t for i in range(len(c) - 1) for t in np.linspace(0, 1, max(2, int(np.linalg.norm(c[i + 1] - c[i]) // 8)))])) for c in prom_lines]
    names_by_line = [fct[0] for fct in prom_facts]
    nb = max(1, int(round(PLEN / 100))); bins = []
    for k in range(nb):
        t0, t1 = k * PLEN / nb, (k + 1) * PLEN / nb; mid = along((t0 + t1) / 2)
        on_line = t1 <= PCUM[NLINE - 1] + 1
        ds = [tr.query(mid)[0] for tr in lt]; li = int(np.argmin(ds))
        q = line_q.get(names_by_line[li], 4) if on_line and ds[li] < 30 else 0
        cand = [e for e in etree.query_ball_point(mid, 60) if eb[e]] or etree.query(mid, k=3)[1].tolist()
        e0 = min(cand, key=lambda e: np.linalg.norm(MID[e] - mid))
        v = lens[lk][e0]
        bins.append({"x": round(float(mid[0])), "y": round(float(mid[1])), "s": int(ES[e0]), "v": None if v != v else round(float(v)),
                     "gap": 0 if on_line else 100, "wk": 100 if on_line and q < 7 else 0, "q": q, "sh": int(SHW[e0])})
    # signals on the line (within 15 m), main roads it crosses, crash history at those crossings
    sg = sorted(set(j for lst in stree.query_ball_point(psamp, 15) for j in lst))
    from shapely.geometry import LineString
    LS_ = LineString(PLF); cross = []
    for e in np.nonzero(MAINE & ~near_line)[0]:
        if ptree.query(MID[e])[0] > 80: continue
        seg = LineString([NXY[E[e, 0]], NXY[E[e, 1]]]); x_ = LS_.intersection(seg)
        if x_.is_empty: continue
        pt = np.array(x_.coords[0] if x_.geom_type == "Point" else x_.geoms[0].coords[0])
        if any(np.hypot(pt[0] - c_[0], pt[1] - c_[1]) < 40 for c_ in cross): continue
        ids = crtree.query_ball_point(pt, 30)
        cross.append([round(float(pt[0])), round(float(pt[1])), int(ES[e]), 1 if len(stree.query_ball_point(pt, 30)) else 0, len(ids), int(CR[ids, 2].sum()) if ids else 0, round(float(ptree.query(pt)[1] * 10)), int(CR[ids, 3].sum()) if ids else 0])
    dest = {"major": [n for n, _ in near_names(psamp, DEST, 300)], "culture": [n for n, _ in near_names(psamp, list(zip(CUN, CUXY)), 150)],
            "park": [n for n, _ in sorted(near_names(psamp, [(nm, p_) for nm, p_, _ in PARKS], 100), key=lambda t: t[1])],
            "beach": [n for n, _ in near_names(psamp, BEACH, 150)], "rail": [n for n, _ in near_names(psamp, list(zip(RN["n"], RNXY)), 300)], "comm": []}
    vs = [b["v"] for b in bins if b["v"] is not None]
    line_len = float(PCUM[NLINE - 1])
    qa = sum(100 for b in bins if b["q"] >= 10) / len(bins)
    st = {"len": round(PLEN), "gap": round(PLEN - line_len), "weak": round(sum(1 for b in bins if b["wk"]) * PLEN / nb), "sig": len(sg),
          "x_un": sum(1 for c_ in cross if not c_[3]), "x_cr": sum(1 for c_ in cross if c_[4] >= 5 or c_[5] >= 1), "score": round(float(np.mean(vs))) if vs else 0,
          "shade": round(float(np.mean([b["sh"] for b in bins]))), "comm_m": 0, "qa": round(qa), "new": 0}
    st["stops_km"] = round((st["sig"] + st["x_un"]) / (PLEN / 1000), 2); st["tier"] = 0 if st["stops_km"] <= 0.4 else 1 if st["stops_km"] <= 1 else 2 if st["stops_km"] <= 1.5 else 3
    ed = np.nonzero(near_line)[0].tolist() + PTAIL
    return {"name": ["הטיילת", "מחוף גורדון עד שדרות ירושלים"], "runs": [["הטיילת", round(line_len)]], "edges": b64(np.array(ed, np.int32)), "bins": bins,
            "sig": [[round(float(SXY[j, 0])), round(float(SXY[j, 1])), SNM[j]] for j in sg], "cross": cross, "dest": dest, "st": st, "nd": sum(len(v) for v in dest.values()),
            "bb": [round(float(PLF[:, 0].min())), round(float(PLF[:, 1].min())), round(float(PLF[:, 0].max())), round(float(PLF[:, 1].max()))],
            "line": np.round(PLF).astype(int).ravel().tolist(), "nline": NLINE, "ovr": prom_facts}
def bike_routes(fut):
    eb, bq, bd = (EBF, BQ_F, BD_F) if fut else (EB, BQ, BD)
    ok = (eb & (bq >= 7) & (bd == 2)) | PROMM
    gap = links(ok, eb, 200)                        # a weaker path (one-way, old, on the sidewalk): up to 200 m in a row
    gap |= links(ok | gap, ~eb, 40)                 # no path at all: only across a junction, up to 40 m
    ss = diameters((ok | gap) & ~PROMM, BIKE_MIN)
    out = [promenade_route(fut)]
    for s in ss:
        if EW[s].sum() < BIKE_MIN: continue
        if EW[[e for e in s if ok[e]]].sum() < 0.8 * EW[s].sum(): log("  dropped (good path < 80%):", route_name(s)[0], round(EW[s].sum())); continue
        r = build_route(s, gap, "bike", fut, ok, eb)
        if r["nd"] >= 2: out.append(r)
        else: log("  dropped (fewer than 2 destinations):", r["name"], r["st"]["len"])
    out.sort(key=lambda r: -r["st"]["len"])
    return out
BR = bike_routes(False); BRF = bike_routes(True)
for r in BR: log(f"  bike {' · '.join(r['name']):40s} {r['st']['len']:6d} m  stops/km {r['st']['stops_km']:4.1f} tier {r['st']['tier']}  A {r['st']['qa']}%  sig {r['st']['sig']} unsig-x {r['st']['x_un']} crash-x {r['st']['x_cr']} gap {r['st']['gap']}  dest {r['nd']} score {r['st']['score']}")
log("bike routes today", len(BR), round(sum(r["st"]["len"] for r in BR) / 1000, 1), "km | 2031", len(BRF), round(sum(r["st"]["len"] for r in BRF) / 1000, 1), "km")

# ---------- WALK NETWORKS ----------
# A walking network is an environment, not a single street: a fabric of good streets, paths, parks and squares that offers more than
# one way to the same place. Two kinds of good walking street, each scored 0–100 (components smoothed ±60 m along the same street):
#   lively = mean(walkable, interesting, shade)              — a shopping street with shade (Sheinkin, King George)
#   calm   = mean(walkable, green, shade, quiet, car-reduced) — a boulevard, a park path, a quiet green street
# A street counts by the better of the two. Core ≥ 65; a weaker stretch (≥ 45) of up to 150 m on the same street, or a junction
# crossing up to 40 m, joins core streets; a seed is a cluster with 500 m+ of core. Streets ≥ 55 within 400 m (along the network)
# of a seed join it. A public green area of 0.2 ha+ within 20 m joins the network, and one of 0.5 ha+ that touches two networks
# joins them (you walk through the park). Kept: 1 km+ of streets.
from shapely.geometry import Polygon
from shapely.ops import unary_union
import shapely
# a park is often stored as many small pieces of one name (פארק המסילה: dozens of pieces under 0.1 ha each): pieces of the same name
# within 8 m of each other are one park, and the size test applies to the whole park
pieces = collections.defaultdict(list)
for f in L("green_areas"):
    p = f["properties"]; g = f.get("geometry")
    if not g: continue
    s_ = shape(g); parts = [s_] if s_.geom_type == "Polygon" else list(s_.geoms)
    loc = [Polygon(PT(np.asarray(q.exterior.coords)[:, :2])).buffer(0) for q in parts]
    nm = (p.get("shem_gan") or "").strip()
    pieces[nm or f"_{len(pieces)}"].append((unary_union(loc), float(p.get("ms_area") or 0), (p.get("shem_gan_tazuga") or "").strip()))
GA = []
for nm, ps in pieces.items():
    merged = unary_union([q.buffer(8) for q, _, _ in ps]); groups = [merged] if merged.geom_type == "Polygon" else list(merged.geoms)
    for grp in groups:
        mem = [(q, a, t) for q, a, t in ps if q.intersects(grp)]
        area = sum(a or q.area for q, a, _ in mem)
        if area < 2000: continue
        GA.append({"n": "" if nm.startswith("_") else nm, "t": mem[0][2], "a": area, "g": unary_union([q for q, _, _ in mem]).buffer(0)})
log("green areas (parks grouped by name) ≥ 0.2 ha:", len(GA))
gtr = shapely.STRtree([q["g"] for q in GA]); mpts = shapely.points(MID)
INPARK = np.zeros(M, bool); ii = gtr.query(mpts, predicate="within"); INPARK[ii[0]] = True
NEAR_GA = np.zeros(M, bool); ii = gtr.query(mpts, predicate="dwithin", distance=30); NEAR_GA[ii[0]] = True
bct = cKDTree(np.vstack([p for _, p in BEACH]))
GRN = np.where(NEAR_GA | INPARK | (bct.query(MID)[0] <= 60) | WBLVD | (np.nan_to_num(B_GREEN) >= 100), 100.0, 0.0)
CARW = np.where(INPARK, 100.0, CARRED)
cut = cKDTree(np.vstack([CUXY, np.array([x for _, x in DEST])]))
INTR = np.maximum(np.nan_to_num(W_FRONT), np.where(cut.query(MID)[0] <= 60, 100.0, 0.0))
def smooth(a, r=60):
    out = np.empty(M); nb = cKDTree(MID).query_ball_point(MID, r)
    for e in range(M):
        j = [k for k in nb[e] if ES[k] == ES[e]]; out[e] = np.average(a[j], weights=EW[j])
    return out
PCOMP = {k: smooth(v) for k, v in {"walk": np.nan_to_num(lens["walk"], nan=0), "green": GRN, "shade": np.nan_to_num(W_SHADE, nan=0),
                                   "quiet": np.nan_to_num(W_NOISE, nan=50), "interest": INTR, "car": CARW}.items()}
# road dominance on a lively street: buses per hour at the morning peak (both directions, GTFS). There is no open layer of lanes; bus
# volume is the measured proxy for a wide, busy carriageway (King George north of Ben Zion: 76/h and a bus lane; south of it: 12/h).
MO_ = json.load(open("out_more.json")); BPH = dec(MO_["gtfs"]["edge_peak"], np.uint16).astype(float) / 2
BUSPEN = smooth(np.clip((BPH - 10) / 50, 0, 1) * 30)   # 0 up to 10 buses an hour, 30 points off at 60 and more
LIVE = (PCOMP["walk"] + PCOMP["interest"] + PCOMP["shade"]) / 3 - BUSPEN
# section 27: the walking lens carries the noise points, and a calm street also has quiet as a part of its own. So that noise is not
# counted twice, the calm mean takes the walking score before the noise points.
WALK0 = PCOMP["walk"]
if "v27" in LZ:
    npt = np.interp(dec(LZ["noise_db"], np.uint8).astype(float), LZ["v27"]["db"], LZ["v27"]["points"])
    WALK0 = smooth(np.clip(np.nan_to_num(lens["walk"], nan=0) - npt, 0, 100))
CALM = (WALK0 + PCOMP["green"] + PCOMP["shade"] + PCOMP["quiet"] + PCOMP["car"]) / 5
W2 = np.maximum(LIVE, CALM)
# a street that faces an open surface car park is not a pleasant walk: public open lots over 500 m² (municipal layer, a point and an
# area each; the footprint is taken as a circle of that area) — the street pieces within its radius + 12 m drop to 40
LOTFACE = np.zeros(M, bool)
for o_ in V3["lots"]:
    if o_.get("k") != 0: continue
    r_ = math.sqrt(max(o_.get("a") or 0, 500) / math.pi) + 12
    for e in cKDTree(MID).query_ball_point([o_["x"], o_["y"]], r_ + 60):
        a_, b_ = NXY[E[e, 0]], NXY[E[e, 1]]; v = b_ - a_; w_ = np.array([o_["x"], o_["y"]]) - a_
        t_ = np.clip((w_ @ v) / max(v @ v, 1e-9), 0, 1)
        if np.linalg.norm(w_ - v * t_) <= r_: LOTFACE[e] = True
W2 = np.where(LOTFACE, np.minimum(W2, 40), W2)
log("street pieces facing an open car park:", int(LOTFACE.sum()), round(float(EW[LOTFACE].sum())), "m")
W_CORE, W_MEMBER, W_LINK, W_REACH, W_SEED, W_MIN = 65, 60, 45, 400, 500, 1000
CORE = W2 >= W_CORE
slink = links(CORE, W2 >= W_LINK, 150)
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import connected_components, dijkstra
def comps(mask):
    idx = np.nonzero(mask)[0]
    G = csr_matrix((np.ones(len(idx)), (E[idx, 0], E[idx, 1])), shape=(N, N)); nc, lab = connected_components(G, directed=False)
    return idx, lab
idx, lab = comps(CORE | slink)
clen = collections.Counter(); 
for e in idx:
    if CORE[e]: clen[lab[E[e, 0]]] += EW[e]
seeds = [c for c, l in clen.items() if l >= W_SEED]; sid = {c: k for k, c in enumerate(seeds)}
EN = np.full(M, -1, int)
for e in idx:
    c = lab[E[e, 0]]
    if c in sid: EN[e] = sid[c]
# grow: member streets within 400 m along the network of a seed join the nearest seed
grow = CORE | slink | (W2 >= W_MEMBER)
okn = np.zeros(N, bool); okn[E[grow, 0]] = True; okn[E[grow, 1]] = True
grow |= (EW <= 40) & okn[E[:, 0]] & okn[E[:, 1]]
gi = np.nonzero(grow)[0]
G = csr_matrix((np.r_[EW[gi], EW[gi]], (np.r_[E[gi, 0], E[gi, 1]], np.r_[E[gi, 1], E[gi, 0]])), shape=(N, N))
snodes = sorted(set(int(n) for e in np.nonzero(EN >= 0)[0] for n in E[e]))
nseed = {}
for e in np.nonzero(EN >= 0)[0]:
    for n in E[e]: nseed[int(n)] = EN[e]
d, pred, src = dijkstra(G, indices=snodes, min_only=True, return_predecessors=True, limit=W_REACH)
for e in gi:
    if EN[e] >= 0: continue
    a, b = E[e]
    if np.isfinite(d[a]) and np.isfinite(d[b]) and src[a] >= 0 and src[a] == src[b]: EN[e] = nseed.get(int(src[a]), -1)
# parks join, and big parks merge the networks they touch
par = list(range(len(seeds)))
def fnd(a):
    while par[a] != a: par[a] = par[par[a]]; a = par[a]
    return a
netpts = np.nonzero(EN >= 0)[0]; ii = gtr.query(shapely.points(MID[netpts]), predicate="dwithin", distance=20)
park_nets = collections.defaultdict(set)
for k, gidx in zip(ii[0], ii[1]): park_nets[int(gidx)].add(int(EN[netpts[k]]))
for gidx, ns in park_nets.items():
    if GA[gidx]["a"] >= 5000 and len(ns) > 1:
        ns = list(ns)
        for x in ns[1:]: par[fnd(x)] = fnd(ns[0])
for e in np.nonzero(EN >= 0)[0]: EN[e] = fnd(EN[e])
park_net = {gidx: fnd(next(iter(ns))) for gidx, ns in park_nets.items()}
def loops(ed):
    """blocks the network encloses: nodes within 25 m are merged first, so a roundabout or a split junction is not a loop"""
    nodes = sorted(set(int(n) for e in ed for n in E[e])); dg = collections.Counter(int(n) for e in ed for n in E[e])
    jn = [n for n in nodes if dg[n] >= 3]; pr = {n: n for n in nodes}
    def f(a):
        while pr[a] != a: pr[a] = pr[pr[a]]; a = pr[a]
        return a
    if len(jn) > 1:   # only junction nodes are merged (a split junction or a small roundabout is one place, not a loop)
        t = cKDTree(NXY[jn])
        for i_, j_ in t.query_pairs(20): pr[f(jn[i_])] = f(jn[j_])
    es = set()
    for e in ed:
        a, b = f(int(E[e, 0])), f(int(E[e, 1]))
        if a != b: es.add((min(a, b), max(a, b)))
    vs = set(v for p_ in es for v in p_)
    if not vs: return 0
    vl = sorted(vs); vi = {v: k for k, v in enumerate(vl)}
    Gc = csr_matrix((np.ones(len(es)), ([vi[a] for a, _ in es], [vi[b] for _, b in es])), shape=(len(vl), len(vl)))
    nc_, _ = connected_components(Gc, directed=False)
    return max(0, len(es) - len(vl) + nc_)
def net_cross(ed, on, ped):
    """main-road crossings inside a network: a node of the network where a main road that is not part of it passes"""
    out = []; seen = []
    for n in sorted(set(int(x) for e in ed for x in E[e])):
        mains = [e for e in inc[n] if e not in on and MAINE[e]]
        mine = [e for e in inc[n] if e in on]
        if len(mains) < 2 or len(mine) < 2: continue   # the network continues across a main road that passes through (not a T-junction)
        p_ = NXY[n]
        if any(np.linalg.norm(p_ - q) < 40 for q in seen): continue
        seen.append(p_)
        st_ = collections.Counter(ES[e] for e in mains).most_common(1)[0][0]
        ids = crtree.query_ball_point(p_, 30)
        sg = 1 if SIGN[n] >= 0 or len(stree.query_ball_point(p_, 30)) else 0
        out.append([round(float(p_[0])), round(float(p_[1])), int(st_), sg, len(ids), int(CR[ids, 2].sum()) if ids else 0, int(CR[ids, 3].sum()) if ids else 0])
    return out
def net_dest(ed, r, rc):
    pts = MID[ed]
    return {"major": [n for n, _ in near_names(pts, DEST, r)],
            "culture": [n for n, _ in near_names(pts, list(zip(CUN, CUXY)), rc)],
            "beach": [n for n, _ in near_names(pts, BEACH, 150)],
            "rail": [n for n, _ in near_names(pts, list(zip(RN["n"], RNXY)), r + 50)]}
def nice_name(s): n = SN[s] if s < len(SN) else ""; return "" if (not n or n.isdigit()) else n
def ring_int(poly, tol=2.5):
    g = poly.simplify(tol); gs = [g] if g.geom_type == "Polygon" else list(getattr(g, "geoms", []))
    return [np.round(np.asarray(q.exterior.coords)[:, :2]).astype(int).ravel().tolist() for q in gs if q.geom_type == "Polygon"]
def prune(ed, keep):
    """dead-end branches of weaker streets shorter than 120 m are dropped: a stub is not part of the walk"""
    on = set(ed.tolist()); dg = collections.Counter(int(n) for e in ed for n in E[e]); nb = collections.defaultdict(list)
    for e in ed:
        for n in E[e]: nb[int(n)].append(int(e))
    drop = set()
    for leaf in [n for n, d_ in dg.items() if d_ == 1]:
        chain, n, prev, L_ = [], leaf, -1, 0.0
        while True:
            es = [e for e in nb[n] if e != prev]
            if len(es) != 1 or dg[n] > 2 and n != leaf: break
            e = es[0]; chain.append(e); L_ += EW[e]; prev = e; n = int(E[e, 1]) if int(E[e, 0]) == n else int(E[e, 0])
            if dg[n] != 2 or L_ > 120: break
        if L_ <= 120 and chain and not any(keep[e] for e in chain): drop |= set(chain)
    return np.array(sorted(on - drop), int)
WN = []
for k in sorted(set(int(x) for x in EN[EN >= 0])):
    ed = prune(np.nonzero(EN == k)[0], CORE)
    if EW[ed].sum() < W_MIN: continue
    on = set(ed.tolist())
    kind = np.where(CORE[ed], 2, np.where(W2[ed] >= W_MEMBER, 1, 0)).astype(np.uint8)
    sts = collections.defaultdict(lambda: [0.0, 0.0, 0.0, 0.0, 0.0, None])
    for e in ed:
        nm = nice_name(ES[e]) or ("שביל בגן" if INPARK[e] else "")
        if not nm: continue
        q = sts[nm]; q[0] += EW[e]; q[1] += W2[e] * EW[e]; q[2] += LIVE[e] * EW[e]; q[3] += CALM[e] * EW[e]; q[4] += lens["walk"][e] * EW[e] if lens["walk"][e] == lens["walk"][e] else 0
        if q[5] is None or EW[e] > 0: q[5] = q[5] or [round(float(MID[e, 0])), round(float(MID[e, 1]))]
    streets = sorted([[nm, round(q[0]), round(q[1] / q[0]), "live" if q[2] >= q[3] else "calm", q[5][0], q[5][1]] for nm, q in sts.items() if q[0] >= 40], key=lambda r: -r[1])
    pk = [g for g, n in park_net.items() if n == k]
    parks = sorted([[GA[g]["n"] or GA[g]["t"] or "גן", round(GA[g]["a"] / 1000, 1), round(GA[g]["g"].centroid.x), round(GA[g]["g"].centroid.y), ring_int(GA[g]["g"])] for g in pk], key=lambda r: -r[1])
    # parks of one name are stored in pieces: merge pieces by name for the list
    pm = collections.OrderedDict()
    for p_ in parks:
        if p_[0] in pm: pm[p_[0]][1] = round(pm[p_[0]][1] + p_[1], 1); pm[p_[0]][4] += p_[4]
        else: pm[p_[0]] = list(p_)
    parks = sorted(pm.values(), key=lambda r: -r[1])
    weak = []
    for nm in sorted(set(nice_name(ES[e]) for e in ed if kind[list(ed).index(e)] == 0) - {""}):
        ee = [e for e in ed if nice_name(ES[e]) == nm and W2[e] < W_MEMBER]
        if not ee: continue
        comp_ = {c: float(np.average(PCOMP[c][ee], weights=EW[ee])) for c in PCOMP}
        low = "lot" if LOTFACE[ee].mean() >= 0.5 else min(comp_, key=comp_.get)
        weak.append([nm, round(float(EW[ee].sum())), round(float(np.average(W2[ee], weights=EW[ee]))), low, round(float(MID[ee[0], 0])), round(float(MID[ee[0], 1]))])
    weak.sort(key=lambda r: -r[1])
    cross = net_cross(ed, on, True)
    named = [r_[0] for r_ in streets if r_[0] != "שביל בגן"]
    pk_ok = [p_ for p_ in parks if p_[1] >= 5 and not any(w in p_[0] for n_ in named[:4] for w in n_.split()[:1])]
    nm = named[:2] + ([pk_ok[0][0]] if pk_ok else [])
    cx, cy = np.average(MID[ed], axis=0, weights=EW[ed])
    st = {"len": round(float(EW[ed].sum())), "core": round(float(EW[ed][kind == 2].sum())), "member": round(float(EW[ed][kind == 1].sum())), "link": round(float(EW[ed][kind == 0].sum())),
          "park_du": round(sum(p_[1] for p_ in parks)), "loops": loops(ed), "score": round(float(np.average(W2[ed], weights=EW[ed]))),
          "shade": round(float(np.average(SHW[ed], weights=EW[ed]))), "quiet": round(float(np.average(PCOMP["quiet"][ed], weights=EW[ed]))),
          "green": round(float(np.average(GRN[ed] > 0, weights=EW[ed]) * 100)), "carfree": round(float(EW[ed][CARW[ed] >= 100].sum())),
          "lot": round(float(EW[ed][LOTFACE[ed]].sum())), "live": round(float(EW[ed][LIVE[ed] >= CALM[ed]].sum())), "sig": int(len(set(int(SIGN[n]) for e in ed for n in E[e] if SIGN[n] >= 0)))}
    WN.append({"name": nm or ["רשת הליכה"], "edges": b64(ed.astype(np.int32)), "kind": b64(kind), "w2": b64(np.round(W2[ed]).astype(np.uint8)),
               "streets": streets[:40], "parks": [p_[:4] for p_ in parks[:20]], "rings": [r_ for p_ in parks for r_ in p_[4]], "weak": weak[:12], "cross": cross,
               "dest": net_dest(ed, 150, 100), "st": st, "c": [round(float(cx)), round(float(cy))],
               "bb": [round(float(MID[ed, 0].min())), round(float(MID[ed, 1].min())), round(float(MID[ed, 0].max())), round(float(MID[ed, 1].max()))]})
WN.sort(key=lambda r: -r["st"]["len"])
# connections between environments: the shortest walk (any street, up to 700 m) from one network to the next, when it does not pass
# through a third; listed with where it is weak. They stay separate environments: the connection is the weak point between them.
WEN = np.full(M, -1, int)
for k, r in enumerate(WN): WEN[dec(r["edges"], np.int32)] = k
Gall = csr_matrix((np.r_[EW, EW], (np.r_[E[:, 0], E[:, 1]], np.r_[E[:, 1], E[:, 0]])), shape=(N, N))
eidx = {}
for e, (a, b) in enumerate(E): eidx[(int(a), int(b))] = e; eidx[(int(b), int(a))] = e
NNET = collections.defaultdict(set)
for e in np.nonzero(WEN >= 0)[0]:
    for n in E[e]: NNET[int(n)].add(int(WEN[e]))
for k, r in enumerate(WN):
    ns = sorted(n for n, ks in NNET.items() if k in ks)
    d, pred = dijkstra(Gall, indices=ns, min_only=True, return_predecessors=True, limit=700)[:2]
    best = {}
    for n, ks in NNET.items():
        for j in ks:
            if j != k and np.isfinite(d[n]) and (j not in best or d[n] < d[best[j]]): best[j] = n
    con = []
    for j, t in sorted(best.items(), key=lambda kv: d[kv[1]]):
        path = [t]
        while pred[path[-1]] >= 0: path.append(int(pred[path[-1]]))
        es = [eidx[(a, b)] for a, b in zip(path[:-1], path[1:])]
        if any(WEN[e] >= 0 and WEN[e] not in (k, j) for e in es): continue
        es = [e for e in es if WEN[e] < 0]
        if not es: continue
        L_ = float(EW[es].sum()); runs = collections.Counter()
        for e in es: runs[nice_name(ES[e]) or "מקטע ללא שם"] += EW[e]
        cm = {c: float(np.average(PCOMP[c][es], weights=EW[es])) for c in PCOMP}
        if LOTFACE[es].any(): cm = {"lot": -1}
        wst = int(np.argmin(W2[es]))
        con.append({"to": j, "len": round(L_), "mean": round(float(np.average(W2[es], weights=EW[es]))), "min": round(float(W2[es].min())), "low": min(cm, key=cm.get),
                    "streets": [[n_, round(l_)] for n_, l_ in runs.most_common(3)], "x": round(float(MID[es[wst], 0])), "y": round(float(MID[es[wst], 1])), "edges": b64(np.array(es, np.int32))})
        if len(con) >= 4: break
    r["con"] = con
for r in WN[:40]: log(f"  wnet {' · '.join(r['name']):45s} {r['st']['len']:6d} m core {r['st']['core']:5d} parks {r['st']['park_du']:4d} du loops {r['st']['loops']:3d}  streets {[s_[0] for s_ in r['streets'][:5]]} con {[(' · '.join(WN[c_['to']]['name'][:1]), c_['len'], c_['mean']) for c_ in r['con']]}")
log("walk networks", len(WN), round(sum(r["st"]["len"] for r in WN) / 1000, 1), "km")

# ---------- BIKE NETWORKS ----------
# the connected fabric of good paths (the same good edges and links as the routes); each network lists the routes inside it
def bike_networks(fut, routes):
    eb, bq, bd = (EBF, BQ_F, BD_F) if fut else (EB, BQ, BD)
    ok = (eb & (bq >= 7) & (bd == 2)) | PROMM
    gap = links(ok, eb, 200); gap |= links(ok | gap, ~eb, 40)
    idx, lab = comps(ok | gap); cl = collections.Counter()
    for e in idx: cl[lab[E[e, 0]]] += EW[e]
    rset = [set(dec(r["edges"], np.int32).tolist()) for r in routes]
    out = []
    for c, l in cl.items():
        if l < 3000: continue
        ed = np.array([e for e in idx if lab[E[e, 0]] == c]); on = set(ed.tolist())
        kind = np.where(ok[ed], 2, np.where(eb[ed], 1, 0)).astype(np.uint8)
        rs = [i for i, s_ in enumerate(rset) if len(s_ & on) >= 0.5 * len(s_)]
        nmc = collections.Counter()
        for e in ed:
            n_ = nice_name(ES[e])
            if n_: nmc[n_] += EW[e]
        sig = len(set(int(SIGN[n]) for e in ed for n in E[e] if SIGN[n] >= 0))
        cross = net_cross(ed, on, False)
        lk = "f_bike" if fut else "bike"
        weak = []
        for n_ in set(nice_name(ES[e]) for e in ed if kind[np.searchsorted(ed, e)] < 2) - {""}:
            ee = [e for e in ed if nice_name(ES[e]) == n_ and not ok[e]]
            if ee: weak.append([n_, round(float(EW[ee].sum())), 1 if any(eb[e] for e in ee) else 0, round(float(MID[ee[0], 0])), round(float(MID[ee[0], 1]))])
        weak.sort(key=lambda r: -r[1])
        cx, cy = np.average(MID[ed], axis=0, weights=EW[ed])
        st = {"len": round(float(l)), "good": round(float(EW[ed][kind == 2].sum())), "weak": round(float(EW[ed][kind == 1].sum())), "gap": round(float(EW[ed][kind == 0].sum())),
              "qa": round(float(EW[ed][(kind == 2) & (bq[ed] >= 10)].sum() / l * 100)), "loops": loops(ed), "sig": sig,
              "score": round(float(np.nansum(lens[lk][ed] * EW[ed]) / max(EW[ed][~np.isnan(lens[lk][ed])].sum(), 1))), "shade": round(float(np.average(SHW[ed], weights=EW[ed])))}
        d_ = net_dest(ed, 300, 150); d_["park"] = [GA[g]["n"] for g in sorted(set(int(x) for x in gtr.query(shapely.points(MID[ed]), predicate="dwithin", distance=100)[1])) if GA[g]["a"] >= 10000 and GA[g]["n"]]
        d_["park"] = list(dict.fromkeys(d_["park"]))
        out.append({"name": [n_ for n_, _ in nmc.most_common(2)] or ["רשת שבילים"], "edges": b64(ed.astype(np.int32)), "kind": b64(kind),
                    "sc": b64(np.round(np.nan_to_num(lens[lk][ed], nan=0)).astype(np.uint8)), "routes": rs, "cross": cross, "weak": weak[:12], "dest": d_, "st": st,
                    "c": [round(float(cx)), round(float(cy))], "bb": [round(float(MID[ed, 0].min())), round(float(MID[ed, 1].min())), round(float(MID[ed, 0].max())), round(float(MID[ed, 1].max()))]})
    out.sort(key=lambda r: -r["st"]["len"]); return out
BN = bike_networks(False, BR); BNF = bike_networks(True, BRF)
INTJ = json.load(open("out_int.json"))
for r in BN:
    nodes = set(int(x) for e in dec(r["edges"], np.int32) for x in E[e])
    r["cand"] = [i for i, c in enumerate(INTJ["bike"]) if any(int(x) in nodes for e in dec(c["edges"], np.int32) for x in E[e])][:8]
for r in BNF: r["cand"] = []
for r in BN: log(f"  bnet {' · '.join(r['name']):35s} {r['st']['len']:6d} m good {r['st']['good']:6d} weak {r['st']['weak']:5d} routes {len(r['routes'])} loops {r['st']['loops']} sig {r['st']['sig']}")
log("bike networks today", len(BN), "| 2031", len(BNF))
# ---------- the Red Line today, per street edge: 1 = on the street, 2 = in a tunnel ----------
# the municipal layer of the line is one corridor polygon; its stations carry a type (עילית = surface, תחתית = underground). An edge
# inside the corridor takes the type of the nearest station (the portal between Allenby and Elifelet is placed at that midpoint).
RED = np.zeros(M, np.uint8)
rp = []
for f in L("red_line"):
    s_ = shape(f["geometry"]); parts = [s_] if s_.geom_type == "Polygon" else list(s_.geoms)
    rp += [Polygon(PT(np.asarray(q.exterior.coords)[:, :2])).buffer(4) for q in parts]
rpoly = unary_union(rp)
rst = [(PT([f["geometry"]["coordinates"][:2]])[0], f["properties"].get("type")) for f in L("red") if f.get("geometry")]
rtree = cKDTree(np.array([p_ for p_, _ in rst]))
inside = shapely.contains_xy(rpoly, MID[:, 0], MID[:, 1])
for e in np.nonzero(inside)[0]:
    RED[e] = 1 if rst[rtree.query(MID[e])[1]][1] == "עילית" else 2
log("Red Line edges on the street", round(float(EW[RED == 1].sum())), "m, in a tunnel", round(float(EW[RED == 2].sum())), "m")

out = {"bike_lines": {"cnt": b64(np.array(bl_cnt, np.uint16)), "xy": b64(np.concatenate(bl_xy)), "d": bl_d, "q": bl_q, "y": bl_y},
       "bike": BR, "bike_f": BRF, "bnet": BN, "bnet_f": BNF, "wnet": WN, "years_crashes": [min(years), max(years)],
       "w2": b64(np.clip(np.round(W2), 0, 100).astype(np.uint8)), "red": b64(RED),
       "rules": {"bike_min": BIKE_MIN, "w_core": W_CORE, "w_member": W_MEMBER, "w_link": W_LINK, "w_reach": W_REACH, "w_seed": W_SEED, "w_min": W_MIN}}
json.dump(out, open("out_net.json", "w"), separators=(",", ":"), ensure_ascii=False)
import os; log("wrote out_net.json", os.path.getsize("out_net.json") // 1024, "KB")
