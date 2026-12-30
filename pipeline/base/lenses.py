"""Three lenses (walk, bike, transit) scored per street edge against fixed standards (spec Doc §13, approved 19.12.2026).
Each component: 'good' = 100, 'poor' = 0, linear in between, clipped. Missing data → component left out (255) and its
weight is spread over the others. Writes out_lens.json and prints a validation report.
Inputs: out_core, out_extra, out_more, out_v3, out_routes, out_obus, raw/{bike,streets,signals,green_areas}.geojson,
raw/crashes/*.json (CBS PUF, scripts/crashes_fetch.py)."""
import json, math, base64, collections, sys, time, glob
import numpy as np, shapely
from shapely.geometry import shape
from scipy.spatial import cKDTree
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import dijkstra
from shapely import STRtree
t0 = time.time()
def log(*a): print(f"[{time.time()-t0:5.1f}s]", *a, file=sys.stderr, flush=True)
LON0, LAT0 = 34.7818, 32.0853
KX = 111320.0 * math.cos(math.radians(LAT0)); KY = 110574.0
def PT(c): c = np.asarray(c, float); return np.c_[(c[:, 0] - LON0) * KX, (c[:, 1] - LAT0) * KY]
def L(n): return json.load(open(f"raw/{n}.geojson"))["features"]
b64 = lambda a: base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
dec = lambda s, t: np.frombuffer(base64.b64decode(s), dtype=t)
lin = lambda x, poor, good: np.clip((np.asarray(x, float) - poor) / (good - poor), 0, 1) * 100
NA = 255

# ---------- network ----------
C = json.load(open("out_core.json")); X = json.load(open("out_extra.json")); MO = json.load(open("out_more.json"))
V3 = json.load(open("out_v3.json")); RT = json.load(open("out_routes.json")); OB = json.load(open("out_obus.json"))
NXY = dec(C["nodes"], np.float32).reshape(-1, 2).astype(float)
E = dec(C["edges"], np.int32).reshape(-1, 2); EW = dec(C["ew"], np.float32).astype(float)
ES = dec(C["e_street"], np.uint16); SN = C["snames"]; N, M = len(NXY), len(E)
A_, B_ = NXY[E[:, 0]], NXY[E[:, 1]]; MID = (A_ + B_) / 2
U = (B_ - A_) / np.maximum(EW, 1e-9)[:, None]
G = csr_matrix((np.r_[EW, EW], (np.r_[E[:, 0], E[:, 1]], np.r_[E[:, 1], E[:, 0]])), shape=(N, N))
deg = np.bincount(E.ravel(), minlength=N)
EPED = dec(V3["edge_ped"], np.uint8); ETYPE = dec(V3["edge_type"], np.uint8)
SH = dec(json.load(open("out_shade.json"))["edge"], np.uint8).astype(float)
ENOISE = dec(X["edge_noise"], np.uint8)
GT = MO["gtfs"]; EBUSP = dec(GT["edge_peak"], np.uint16).astype(float); EBL = dec(GT["edge_buslane"], np.uint8)
OBV = dec(OB["v"], np.uint8).astype(float); OBN = dec(OB["n"], np.uint16); OBMIN = OB.get("min", 12)
ROADEDGE = np.zeros(M, bool)
for r in X["roads"]:
    ROADEDGE[dec(r["sum"]["edges"], np.int32)] = True
emid_tree = cKDTree(MID)

def seg_dist(p, e):
    w = p - A_[e]; s = np.clip(w @ U[e], 0, EW[e]); return np.linalg.norm(w - U[e] * s)

def nearest_edge(p, maxd):
    best, bd = -1, maxd
    for e in emid_tree.query_ball_point(p, maxd + 150):
        d = seg_dist(p, e)
        if d < bd: bd, best = d, e
    return best, bd

def multi_source(nodes, offs=None, limit=np.inf, track=False):
    """shortest network distance from the nearest of `nodes` (with optional start offsets)."""
    nodes = np.asarray(nodes, int)
    if offs is None: offs = np.zeros(len(nodes))
    S = N
    rows = np.r_[G.nonzero()[0], np.full(len(nodes), S)]; cols = np.r_[G.nonzero()[1], nodes]
    data = np.r_[np.asarray(G[G.nonzero()]).ravel(), np.asarray(offs, float) + 1e-3]
    H = csr_matrix((data, (rows, cols)), shape=(N + 1, N + 1))
    if track:
        d, pred = dijkstra(H, directed=True, indices=S, limit=limit, return_predecessors=True)
        return d[:N], pred[:N]
    return dijkstra(H, directed=True, indices=S, limit=limit)[:N]

edge_of_nodes = lambda d: (d[E[:, 0]] + d[E[:, 1]]) / 2

# ---------- 1. bike paths: the city layer, now also matched when the path runs apart from the road (≤60 m, parallel) ----------
# each path line's attributes (municipal layer 577): direction (דו סטרי / חד סטרי), level (miflas: כביש = at road level, separated from the
# sidewalk; מדרכה = on the sidewalk), width, year built. Quality: A = road level and wide enough (≥2 m two-way, ≥1.5 m one-way);
# B = on the sidewalk, or level not recorded but built 2016 or later; C = level not recorded and built before 2016 or year unknown —
# the older paths painted on the sidewalk (estimate: the layer does not say so outright).
blines = []; bdir = []; bq = []
def path_quality(pr):
    lvl = pr.get("miflas"); yr = pr.get("bitzua") or 0; w = pr.get("width"); two = pr.get("direction") == "דו סטרי"
    if lvl == "כביש": return 1.0 if (w is None or w >= (2.0 if two else 1.5)) else 0.7
    if lvl in ("מדרכה", "גינה", "ביניים"): return 0.7
    return 0.7 if yr >= 2016 else 0.4
for f in L("bike"):
    g = f.get("geometry")
    if not g: continue
    pr = f["properties"]; d_ = 2 if pr.get("direction") == "דו סטרי" else (1 if pr.get("direction") == "חד סטרי" else 0)
    g = shape(g); parts = list(g.geoms) if g.geom_type == "MultiLineString" else [g]
    for ln in parts:
        c = np.asarray(ln.coords)[:, :2]
        if len(c) >= 2: blines.append(PT(c)); bdir.append(d_); bq.append(path_quality(pr))
edge_lines = collections.defaultdict(dict)   # edge → {line: [side sum, points]}
hit_near = np.zeros(M, bool); hit_far = np.zeros(M, bool); far_pts = 0; tot_pts = 0
for li, c in enumerate(blines):
    seg = np.diff(c, axis=0); sl = np.linalg.norm(seg, axis=1)
    for i in range(len(seg)):
        if sl[i] == 0: continue
        u = seg[i] / sl[i]; n = max(1, int(sl[i] // 5))
        for t in (np.arange(n) + 0.5) / n:
            p = c[i] + seg[i] * t; tot_pts += 1; near = False; cand = emid_tree.query_ball_point(p, 75 + 12)
            best, bd = -1, 61.0
            for e in cand:
                if abs(U[e] @ u) < 0.8: continue
                d = seg_dist(p, e)
                if d <= 16:
                    hit_near[e] = True; near = True; q = p - A_[e]; cr = q[0] * U[e, 1] - q[1] * U[e, 0]
                    r_ = edge_lines[e].setdefault(li, [0.0, 0]); r_[0] += 0 if abs(cr) < 2.5 else np.sign(cr); r_[1] += 1
                elif d < bd: bd, best = d, e
            if not near and best >= 0:
                hit_far[best] = True; far_pts += 1; q = p - A_[best]; cr = q[0] * U[best, 1] - q[1] * U[best, 0]
                r_ = edge_lines[best].setdefault(li, [0.0, 0]); r_[0] += np.sign(cr); r_[1] += 1
# the city's path lines, connected where they come within 10 m of each other: matching to street edges leaves artificial
# gaps at junctions, so connectivity is judged on the lines themselves
dpts = []; dlid = []
for li, c in enumerate(blines):
    for i in range(len(c) - 1):
        v = c[i + 1] - c[i]; l = np.linalg.norm(v)
        for t in np.linspace(0, 1, max(2, int(l // 5) + 1)): dpts.append(c[i] + v * t); dlid.append(li)
dpts = np.array(dpts); dlid = np.array(dlid)
from scipy.cluster.hierarchy import DisjointSet
RAWC = DisjointSet(range(len(blines)))
for i, j in cKDTree(dpts).query_pairs(10, output_type="ndarray"):
    if dlid[i] != dlid[j]: RAWC.merge(int(dlid[i]), int(dlid[j]))
rawtree = cKDTree(dpts)
EBIKE_OLD = dec(X["edge_bike"], np.uint8).astype(bool)
EBIKE = hit_near | hit_far
log("bike: share of street length with a path", round(EW[EBIKE_OLD].sum() / EW.sum() * 100, 1), "→", round(EW[EBIKE].sum() / EW.sum() * 100, 1),
    "| far-matched points", far_pts, "of", tot_pts)

# ---------- 2. walkable boulevards: municipal type שדרות AND a mapped walking path (שביל / טיילת) along it ----------
paths = []
for f in L("streets"):
    p = f["properties"]
    if p.get("t_sug") not in ("שביל", "טיילת", "משעול"): continue
    g = shape(f["geometry"]); parts = list(g.geoms) if g.geom_type == "MultiLineString" else [g]
    for ln in parts:
        c = PT(np.asarray(ln.coords)[:, :2])
        for i in range(len(c) - 1):
            v = c[i + 1] - c[i]; l = np.linalg.norm(v)
            if l == 0: continue
            for t in np.linspace(0, 1, max(2, int(l // 5) + 1)): paths.append((*(c[i] + v * t), v[0] / l, v[1] / l))
paths = np.array(paths) if paths else np.zeros((0, 4)); ptree = cKDTree(paths[:, :2]) if len(paths) else None
WBLVD = np.zeros(M, bool)
for e in np.nonzero(ETYPE & 1)[0]:
    if ptree is None: break
    for j in ptree.query_ball_point(MID[e], 15):
        if abs(paths[j, 2:] @ U[e]) > 0.8: WBLVD[e] = True; break

# a bike path mapped along the boulevard's centre line (≤4 m) marks a promenade in the median (estimate, e.g. Rothschild);
# a planted median with no path along it (e.g. KKL) stays a road with greenery
if blines:
    bp = np.vstack([np.c_[c[:-1] + np.diff(c, axis=0) * 0.5, np.diff(c, axis=0) / np.maximum(np.linalg.norm(np.diff(c, axis=0), axis=1), 1e-9)[:, None]] for c in blines if len(c) >= 2])
    dense = []
    for c in blines:
        for i in range(len(c) - 1):
            v = c[i + 1] - c[i]; l = np.linalg.norm(v)
            if l == 0: continue
            for t in np.linspace(0, 1, max(2, int(l // 4) + 1)): dense.append((*(c[i] + v * t), v[0] / l, v[1] / l))
    dense = np.array(dense); btree = cKDTree(dense[:, :2])
    for e in np.nonzero(ETYPE & 1)[0]:
        if WBLVD[e]: continue
        for j in btree.query_ball_point(MID[e], 6):
            q = dense[j, :2] - A_[e]; perp = abs(q[0] * U[e, 1] - q[1] * U[e, 0])
            if perp <= 4 and abs(dense[j, 2:] @ U[e]) > 0.8: WBLVD[e] = True; break
# decide per street, not per edge: a boulevard whose median path covers at least half its length is walkable along all of it
_bl = collections.defaultdict(lambda: [0.0, 0.0])
for e in np.nonzero(ETYPE & 1)[0]: _bl[ES[e]][1] += EW[e]; _bl[ES[e]][0] += EW[e] * WBLVD[e]
WB_STREET = {sid: v[0] / v[1] for sid, v in _bl.items()}
WBLVD = np.array([bool(ETYPE[e] & 1) and WB_STREET.get(ES[e], 0) >= 0.5 for e in range(M)])
print("boulevards, share of length with a median path:", sorted([(SN[k], round(v * 100), round(_bl[k][1])) for k, v in WB_STREET.items() if _bl[k][1] >= 300], key=lambda t: -t[1]))
log("walkable boulevards: municipal type שדרות", round(EW[(ETYPE & 1) > 0].sum()), "m; with a path along the median", round(EW[WBLVD].sum()), "m")

# ---------- 3. crashes (CBS PUF 2020–2024, Tel Aviv-Yafo) → nearest edge within 25 m ----------
from pyproj import Transformer
itm = Transformer.from_crs(2039, 4326, always_xy=True)
CR_ALL = np.zeros(M, np.uint16); CR_PED = np.zeros(M, np.uint16); CR_PED_SEV = np.zeros(M, np.uint16); cr_n = cr_geo = 0; years = []
for fn in sorted(glob.glob("raw/crashes/20*.json")):
    years.append(int(fn[-9:-5]))
    for r in json.load(open(fn)):
        cr_n += 1
        if not r.get("X") or not r.get("Y"): continue
        lon, lat = itm.transform(float(r["X"]), float(r["Y"])); p = PT([[lon, lat]])[0]
        e, d = nearest_edge(p, 25)
        if e < 0: continue
        cr_geo += 1; CR_ALL[e] += 1
        if int(r.get("SUG_TEUNA") or 0) == 1:
            CR_PED[e] += 1
            if int(r.get("HUMRAT_TEUNA") or 3) <= 2: CR_PED_SEV[e] += 1
log("crashes", cr_n, "located on the network", cr_geo, "pedestrian", int(CR_PED.sum()), "severe/fatal pedestrian", int(CR_PED_SEV.sum()))

# ---------- 4. WALK ----------
# destinations: mean walking minutes over the 7 daily needs (5 min → 100, 20 min → 0)
mins = []
for k in C["daily"]:
    p = C["pois"][k]; nd = dec(p["node"], np.int32); of = dec(p["off"], np.float32)
    best = {}
    for a, o in zip(nd, of): best[a] = min(best.get(a, 1e9), o)
    d = multi_source(list(best.keys()), list(best.values()), limit=4000)
    mins.append(np.minimum(edge_of_nodes(d), 4000) / 80)
DEST_MIN = np.mean(mins, axis=0)
W_DEST = lin(DEST_MIN, 20, 5)
# blocks: chains of edges between crossing points (junctions of 3+ edges, or a signal); length vs. the standard for the street type
SIGN = np.zeros(N, bool)
sig_pts = PT([f["geometry"]["coordinates"][:2] for f in L("signals") if f.get("geometry") and f["geometry"]["type"] == "Point"])
ntree = cKDTree(NXY)
for p in sig_pts:
    d, i = ntree.query(p)
    if d <= 25: SIGN[i] = True
cross_pt = (deg >= 3) | SIGN | (deg == 1)
par = np.arange(M)
def find(a):
    while par[a] != a: par[a] = par[par[a]]; a = par[a]
    return a
inc = collections.defaultdict(list)
for e, (a, b) in enumerate(E): inc[a].append(e); inc[b].append(e)
MAINE = ROADEDGE | ((ETYPE & 1) > 0)
for n in range(N):
    if not cross_pt[n] and len(inc[n]) == 2:
        x, y = find(inc[n][0]), find(inc[n][1])
        if x != y: par[x] = y
    elif deg[n] >= 3 and not SIGN[n]:
        # on a main road a side street joining is not a crossing: without a signal the block continues
        grp = collections.defaultdict(list)
        for e in inc[n]:
            if MAINE[e]: grp[ES[e]].append(e)
        for es, ee in grp.items():
            # a side street from one side only (T-junction) is not a crossing on a main road; a four-way junction is
            if len(ee) == 2 and abs(U[ee[0]] @ U[ee[1]]) > 0.7 and len(inc[n]) - 2 < 2 and (ROADEDGE[ee[0]] or not (WBLVD[ee[0]] or WBLVD[ee[1]])):
                x, y = find(ee[0]), find(ee[1])
                if x != y: par[x] = y
root = np.array([find(e) for e in range(M)])
blen = np.bincount(root, weights=EW, minlength=M); BLOCK = blen[root]
STD = np.where(MAINE, 200.0, 100.0)
W_CROSS = np.where(EPED == 1, 100, lin(BLOCK, 2 * STD, STD))
# active frontage: active businesses (food, cafés & restaurants, retail, services, leisure) within 40 m, per 100 m of block
BZ = dec(X["biz_xy"], np.int16).reshape(-1, 2).astype(float); BG = dec(X["biz_g"], np.uint8)
act_on_edge = np.zeros(M)
for p, g in zip(BZ, BG):
    if not 1 <= g <= 5: continue
    e, d = nearest_edge(p, 40)
    if e >= 0: act_on_edge[e] += 1
ACT100 = np.bincount(root, weights=act_on_edge, minlength=M)[root] / np.maximum(BLOCK, 1) * 100
W_FRONT = lin(ACT100, 6, 15)
# corridor width between building fronts: an estimate of how much of the street is given to the road (no open layer of lanes, carriageway
# or sidewalk width). Gehl's social field of vision: across ≤25 m faces can still be read (100), at ~70 m the other side is scenery (0).
# Rays every 15 m, both sides, to the first building within 60 m; one open side (park, sea) mirrors the other; none → not measured.
bgeo = [shape(f["geometry"]) for f in L("buildings") if f.get("geometry")]
bgeo = [shapely.transform(g, lambda c: PT(c)) for g in bgeo]
bt = STRtree(bgeo)
RMAX = 60.0; seg_e = []; seg_p = []
for e in range(M):
    n = max(1, int(EW[e] // 15))
    for t in (np.arange(n) + 0.5) / n: seg_e.append(e); seg_p.append(A_[e] + (B_[e] - A_[e]) * t)
seg_e = np.array(seg_e); seg_p = np.array(seg_p); nrm = np.c_[-U[seg_e, 1], U[seg_e, 0]]
side = []
for sgn in (1, -1):
    a0 = seg_p + nrm * sgn * 1.0; a1 = seg_p + nrm * sgn * RMAX
    rays = shapely.linestrings(np.stack([a0, a1], axis=1))
    ri, bj = bt.query(rays, predicate="intersects")
    d = np.full(len(seg_p), RMAX); dd = shapely.distance(shapely.points(seg_p[ri]), np.asarray(bgeo, dtype=object)[bj])
    np.minimum.at(d, ri, np.maximum(dd, 1.0)); side.append(d)
l_, r_ = side; both = (l_ < RMAX) & (r_ < RMAX); one = (l_ < RMAX) ^ (r_ < RMAX)
wid = np.where(both, l_ + r_, np.where(one, 2 * np.minimum(l_, r_), np.nan))
CORR = np.full(M, np.nan)
order = np.argsort(seg_e, kind="stable"); se = seg_e[order]; wv = wid[order]; cut = np.r_[0, np.nonzero(np.diff(se))[0] + 1, len(se)]
for i in range(len(cut) - 1):
    v = wv[cut[i]:cut[i + 1]]; v = v[~np.isnan(v)]
    if len(v) * 2 >= cut[i + 1] - cut[i]: CORR[se[cut[i]]] = np.median(v)
FOOT = (ETYPE & 4) > 0
# green beside the street: share of sample points within 20 m of a park, garden or grove (municipal types 1 and 4; road verges left out)
_gf = [shapely.make_valid(shapely.transform(shape(f["geometry"]), lambda c: PT(c))) for f in L("green_areas") if f.get("geometry") and str(f["properties"].get("sug_gan")) in ("1", "4")]
_gt = STRtree(_gf); _hit = np.zeros(len(seg_p), bool)
_ri, _ = _gt.query(shapely.points(seg_p), predicate="dwithin", distance=20); _hit[np.unique(_ri)] = True
W_GREEN = lin(np.bincount(seg_e, weights=_hit, minlength=M) / np.maximum(np.bincount(seg_e, minlength=M), 1), 0, 0.5)
W_WID = np.where((EPED == 1) | FOOT, np.nan, lin(CORR, 70, 25))
log("corridor width measured on", round(float(EW[~np.isnan(CORR)].sum() / EW.sum() * 100), 1), "% of street length")
# shade where people walk: canopy 3 m and 6 m in front of the first building on each side (≥4 m from the centre line; ±6 m where a side
# has no building). The centre line counts only where people walk in it: walkable boulevards, car-free streets, footpaths. So a planted
# median nobody can walk in (KKL) no longer counts. Tree canopy survey 2024; shade from buildings/arcades has no open data.
cg = shapely.from_geojson([json.dumps(f["geometry"]) for f in L("canopy") if f.get("geometry")])
cg = shapely.transform(cg, lambda c: PT(c)); cg = cg[~shapely.is_empty(cg)]; ct = STRtree(cg)
def in_canopy(Q):
    hit = ct.query(shapely.points(Q), predicate="within"); out = np.zeros(len(Q), bool); out[np.unique(hit[0])] = True; return out
walk_mid = (WBLVD | (EPED == 1) | FOOT)[seg_e]
sh_pt = np.zeros(len(seg_p), bool)
for sgn, dside in ((1, l_), (-1, r_)):
    for back in (3.0, 6.0):
        off = np.where(dside < RMAX, np.maximum(dside - back, 4.0), 6.0)
        sh_pt |= in_canopy(seg_p + nrm * sgn * off[:, None])
sh_pt |= walk_mid & in_canopy(seg_p)
SHW = np.bincount(seg_e, weights=sh_pt, minlength=M) / np.maximum(np.bincount(seg_e, minlength=M), 1) * 100
log("shade where people walk:", round(float((SHW * EW).sum() / EW.sum()), 1), "% of street length (centre-line method:", round(float((SH * EW).sum() / EW.sum()), 1), "%)")
W_SHADE = lin(SHW, 15, 60)
DB = np.array([np.nan, 52.5, 57.5, 62.5, 67.5, 72.5, 77.5])[ENOISE]
W_NOISE = lin(DB, 70, 53)
def combine(parts):
    num = np.zeros(M); den = np.zeros(M)
    for v, w in parts:
        ok = ~np.isnan(v); num[ok] += v[ok] * w; den[ok] += w
    return np.where(den > 0, num / np.maximum(den, 1e-9), np.nan)
# ---------- 4b. spec Doc §18 (approved 20.12.2026): crossing the street, car-park frontage ----------
# Crossing the street = mean of three parts (a part with no data is left out):
#  width — corridor between building fronts, 25 m → 100, 60 m → 0;
#  noise — traffic noise, 60 dB → 100, 70 dB → 0;
#  signal spacing — on a main road that is not a walkable boulevard, the stretch of the same street between two signalised crossings
#    (municipal signal layer; every point sits on a junction or a mid-block pedestrian signal), against the 200 m standard; 400 m → 0.
#    A walkable boulevard is crossed at every junction (the crossing-point chains above); a local street is crossed anywhere → 100.
# Car-free streets and footpaths → 100.
sig_par = np.arange(M)
def sfind(a):
    while sig_par[a] != a: sig_par[a] = sig_par[sig_par[a]]; a = sig_par[a]
    return a
ROADLIKE = MAINE & ~WBLVD
for n in range(N):
    if SIGN[n]: continue
    grp = collections.defaultdict(list)
    for e in inc[n]:
        if ROADLIKE[e]: grp[ES[e]].append(e)
    for ee in grp.values():
        for e2 in ee[1:]:
            x, y = sfind(ee[0]), sfind(e2)
            if x != y: sig_par[x] = y
sroot = np.array([sfind(e) for e in range(M)])
SIGSPAN = np.bincount(sroot, weights=EW * ROADLIKE, minlength=M)[sroot]
X_WID = lin(CORR, 60, 25)
X_NOISE = lin(DB, 70, 60)
X_SIG = np.where(ROADLIKE, lin(SIGSPAN, 400, 200), np.where(WBLVD, lin(BLOCK, 400, 200), 100.0))
W_XING = np.where((EPED == 1) | FOOT, 100.0, np.nanmean(np.c_[X_WID, X_NOISE, X_SIG], axis=1))
log("crossing the street: length below 30", round(float(EW[W_XING < 30].sum() / 1000), 1), "km of", round(float(EW.sum() / 1000)),
    "| main-road signal spacing, length-weighted median", round(float(np.median(np.repeat(SIGSPAN[ROADLIKE], np.maximum(1, (EW[ROADLIKE] // 10).astype(int)))))), "m")
# Car-park frontage: share of the block (crossing-point chain) that runs within 20 m of an open licensed car park (municipal layer 556,
# not covered = kind 0; a point and an area, so the footprint is taken as a circle of that area). 0% → 100, 30% or more → 0.
_lots = [(o["x"], o["y"], math.sqrt(max(o.get("a") or 0, 1) / math.pi)) for o in V3["lots"] if o.get("k") == 0]
_lxy = np.array([[x, y] for x, y, _ in _lots], float); _lr = np.array([r for _, _, r in _lots]); _lt = cKDTree(_lxy)
_lhit = np.zeros(len(seg_p), bool)
for i, cand in enumerate(_lt.query_ball_point(seg_p, float(_lr.max()) + 20)):
    for j in cand:
        if np.hypot(*(seg_p[i] - _lxy[j])) <= _lr[j] + 20: _lhit[i] = True; break
lot_e = np.bincount(seg_e, weights=_lhit, minlength=M) / np.maximum(np.bincount(seg_e, minlength=M), 1)
LOTSH = np.bincount(root, weights=lot_e * EW, minlength=M)[root] / np.maximum(BLOCK, 1)
W_LOT = lin(LOTSH, 0.30, 0.0)
log("car-park frontage: open lots", len(_lots), "| street length on blocks with any frontage", round(float(EW[LOTSH > 0].sum() / 1000), 1), "km, with 30%+",
    round(float(EW[LOTSH >= 0.3].sum() / 1000), 1), "km")
# weights (§18): crossing 15 and car-park frontage 10 join; the six earlier parts keep their proportions in the remaining 75
# (×75/80, rounded to whole numbers by largest remainder: 23.4 → 24, 14.1 → 14, 9.4 → 9 / 10)
W_PARTS = [(W_DEST, 24), (W_CROSS, 9), (W_SHADE, 10), (W_NOISE, 9), (W_WID, 9), (W_XING, 15), (W_LOT, 10)]
WALK_F = combine(W_PARTS + [(W_FRONT, 14)]); WALK_0 = combine(W_PARTS)
# a blank frontage hurts on a through street (main road, boulevard); on a local street shops only add
WALK = np.where(MAINE, WALK_F, np.fmax(WALK_F, WALK_0))
WALK = np.where(EPED == 1, np.maximum(WALK, 80), WALK)        # car-free street: floor of 80
WALK = np.where(EBIKE, np.minimum(WALK + 5, 100), WALK)       # separated bike path keeps two-wheelers off the sidewalk

# ---------- 5. BIKE ----------
# A street scores high only with a path. With a path: 60 path (quality × directions) + 15 network + 25 comfort.
# Without one: at most 40 — the street's own stress (quiet two-way 30, moderate 15, one-way 10, busy 0) + up to 10 comfort.
# Not measurable here (no open data): on-street parking, sidewalk width, car volumes (traffic noise stands in for them).
heavy = ROADEDGE | (EBUSP / 2 >= 20)
ONEWAY = (ETYPE & 8) > 0
BDIRS = np.zeros(M, np.uint8); BQ = np.full(M, np.nan)
for e, lines in edge_lines.items():
    if not EBIKE[e]: continue
    two = [li for li in lines if bdir[li] == 2]; one = [li for li in lines if bdir[li] != 2]
    sides = {int(np.sign(lines[li][0])) for li in one if lines[li][1] >= 2}
    if two: BDIRS[e] = 2; q_ = max(bq[li] for li in two)
    elif 1 in sides and -1 in sides: BDIRS[e] = 2; q_ = min(max(bq[li] for li in one if np.sign(lines[li][0]) == sd) for sd in (1, -1))
    else: BDIRS[e] = 1; q_ = max(bq[li] for li in one)
    BQ[e] = q_
for e in np.nonzero(EBIKE & (BDIRS == 0))[0]: BDIRS[e] = 1; BQ[e] = 0.4   # matched by the old layer only: treat as one direction, poor
B_PATH = np.where(EBIKE, 100 * np.nan_to_num(BQ, nan=0.4) * np.where(BDIRS == 2, 1.0, 0.6), np.nan)
B_STREET = np.where(EBIKE, np.nan,
              np.where((EPED == 1) | FOOT, 25.0, np.where(heavy | (ENOISE >= 5), 0.0, np.where(ONEWAY, 10.0, np.where((ENOISE == 4) | (EBUSP / 2 >= 6), 15.0, 30.0)))))
# network: connected components of the path network
bpar = np.arange(N)
def bfind(a):
    while bpar[a] != a: bpar[a] = bpar[bpar[a]]; a = bpar[a]
    return a
for e in np.nonzero(EBIKE)[0]:
    x, y = bfind(E[e, 0]), bfind(E[e, 1])
    if x != y: bpar[x] = y
# join street-edge pieces that belong to the same connected path lines
rep = {}
for e in np.nonzero(EBIKE)[0]:
    d_, j_ = rawtree.query(MID[e])
    if d_ > 65: continue
    rc = RAWC[int(dlid[j_])]
    if rc in rep:
        x, y = bfind(E[e, 0]), bfind(rep[rc])
        if x != y: bpar[x] = y
    else: rep[rc] = E[e, 0]
broot_n = np.array([bfind(n) for n in range(N)])
clen = collections.Counter()
for e in np.nonzero(EBIKE)[0]: clen[broot_n[E[e, 0]]] += EW[e]
LMAIN = max(clen.values()); compscore = {r: float(np.clip(math.log(max(l, 1) / 500) / math.log(LMAIN / 500), 0, 1) * 100) for r, l in clen.items()}
bnodes = np.unique(E[EBIKE].ravel())
dB, predB = multi_source(bnodes, limit=600, track=True)
# which path node each street node reaches first → that component's score
src = np.full(N, -1)
for n in bnodes: src[n] = n
order = np.argsort(dB)
for n in order:
    if not np.isfinite(dB[n]) or src[n] >= 0: continue
    p = predB[n]
    if p >= 0 and p < N: src[n] = src[p]
node_net = np.array([compscore.get(broot_n[s], 0.0) if s >= 0 else 0.0 for s in src])
B_NET = np.where(EBIKE, np.array([compscore.get(broot_n[a], 0.0) for a in E[:, 0]]), np.where(edge_of_nodes(dB) <= 250, (node_net[E[:, 0]] + node_net[E[:, 1]]) / 2, 0.0))
B_COV = lin(np.minimum(edge_of_nodes(dB), 2000), 500, 250)
# comfort: what also makes walking pleasant — shade, shops, green beside the street, quiet
gp = shapely.union_all([g for g, k, a in green if k in ("park", "grove")]) if False else None
B_GREEN = W_GREEN
B_COMF = np.nanmean(np.c_[W_SHADE, W_FRONT, B_GREEN, W_NOISE], axis=1)
BIKE = np.where(EBIKE, 0.60 * B_PATH + 0.15 * B_NET + 0.25 * B_COMF, np.minimum(40.0, B_STREET + 0.10 * B_COMF))
log("bike: path length by directions served / quality:", {k: round(float(EW[EBIKE & (BDIRS == k)].sum() / 1000), 1) for k in (1, 2)},
    {q: round(float(EW[EBIKE & (BQ == q)].sum() / 1000), 1) for q in (1.0, 0.7, 0.4)}, "| one-way street length", round(float(EW[ONEWAY].sum() / 1000)), "km")

# ---------- 6. TRANSIT ----------
RS = RT["stops"]; SXY = dec(RS["xy"], np.int16).reshape(-1, 2).astype(float); PPH = np.asarray(RS["peak"], float) / 2
snode = np.array([ntree.query(p)[1] for p in SXY]); sd = np.array([ntree.query(p)[0] for p in SXY])
rail = C["pois"]["rail_now"]; rnode = dec(rail["node"], np.int32); roff = dec(rail["off"], np.float32)
# frequency: best combined headway at one stop within 400 m (every 5 min → 100, every 30 min → 0; approved 19.12, was 10 min).
# Rail and light-rail platforms enter with their own GTFS peak departures, like bus stops.
RR = MO["gtfs"]["rail"]; RXY = np.array([[r["x"], r["y"]] for r in RR], float); RPPH = np.array([r["peak"] for r in RR], float) / 2
rnd = np.array([ntree.query(p)[1] for p in RXY]); rsd = np.array([ntree.query(p)[0] for p in RXY])
allnode = np.r_[snode, rnd]; alloff = np.r_[sd, rsd]; allpph = np.r_[PPH, RPPH]
T_FREQ = np.zeros(M)
for hmax in (5, 7.5, 10, 12, 15, 20, 30):
    m = allpph >= 60 / hmax
    if not m.any(): continue
    d = edge_of_nodes(multi_source(allnode[m], alloff[m], limit=400))
    T_FREQ = np.where(d <= 400, np.maximum(T_FREQ, float(lin(hmax, 30, 5))), T_FREQ)
# access to a major stop: rail/LRT station, or a stop with ≥10 buses per peak hour (400 m → 100, 800 m → 0)
maj = PPH >= 10
dM = edge_of_nodes(multi_source(list(snode[maj]) + list(rnode), list(sd[maj]) + list(roff), limit=1200))
T_ACC = lin(np.minimum(dM, 2000), 800, 400)
okob = (OBN >= OBMIN) & (OBV > 0) & (EBUSP > 0)
T_SPEED = np.where(okob, lin(OBV, 8, 20), np.nan)
needlane = EBUSP / 2 >= 6
T_PRI = np.where(needlane, np.where(EBL > 0, 100.0, 0.0), np.nan)
# §18: access to rapid transit — walking distance along the network to a rail or light-rail platform in the GTFS (Israel Railways and
# the Red Line, including stations just outside the city), 500 m → 100, 1,000 m → 0 (ITDP TOD Standard)
dRAP = edge_of_nodes(multi_source(rnd, rsd, limit=3000))
T_RAPID = lin(np.minimum(dRAP, 3000), 1000, 500)
# weights (§18): rapid-transit access 20; the four earlier parts ×0.8 (35/25/25/15 → 28/20/20/12). On a street with 30+ buses in the
# peak hour the frequency is saturated (a bus every 2 minutes), so 15 points move from frequency to the measured bus speed.
HEAVYBUS = EBUSP / 2 >= 30
TW = {"freq": 28, "acc": 20, "speed": 20, "pri": 12, "rapid": 20}; TW_HEAVY = {**TW, "freq": 13, "speed": 35}
def transit(freq, acc, rapid):
    base = combine([(freq, TW["freq"]), (acc, TW["acc"]), (T_SPEED, TW["speed"]), (T_PRI, TW["pri"]), (rapid, TW["rapid"])])
    hv = combine([(freq, TW_HEAVY["freq"]), (acc, TW_HEAVY["acc"]), (T_SPEED, TW_HEAVY["speed"]), (T_PRI, TW_HEAVY["pri"]), (rapid, TW_HEAVY["rapid"])])
    return np.where(HEAVYBUS, hv, base)
TRANSIT = transit(T_FREQ, T_ACC, T_RAPID)
# §18 weak link: where crossing the street scores under 30, the combined score is capped at the walk score + WEAK_CAP (also in 2031)
import os
WEAK_XING, WEAK_CAP = 30.0, float(os.environ.get("WEAK_CAP", 15))
WEAK = (W_XING < WEAK_XING) & ~np.isnan(WALK)
def combined(walk, bike, tr):
    raw = np.nanmean(np.c_[walk, bike, tr], axis=1)
    return np.where(WEAK, np.minimum(raw, walk + WEAK_CAP), raw)
SCORE = combined(WALK, BIKE, TRANSIT)
log("weak link: crossing under", WEAK_XING, "on", round(float(EW[WEAK].sum() / 1000), 1), "km; cap = walk +", WEAK_CAP,
    "| heavy-bus streets (30+/h)", round(float(EW[HEAVYBUS].sum() / 1000), 1), "km")

# ---------- 6b. 2031: what is approved or under construction, five years ahead ----------
# Light rail: the Purple Line (opening planned for June 2028, peak every 4 minutes — NTA, as reported Nov 2026) and the Green Line
# (south part 2028, whole line 2030 — NTA / Ministry of Transport). Their stations enter as stops with a train every 4 minutes each way;
# for the Green Line the 4 minutes is an assumption (no published figure). Bus network changes that will come with the lines are not
# known and not modelled. Walking and cycling stay as today: no open layer of planned bike paths, bus lanes or pedestrian streets.
RF = C["pois"]["rail_future"]; fl = np.array(RF["l"]); fnode = dec(RF["node"], np.int32); foff = dec(RF["off"], np.float32)
newst = np.isin(fl, ["סגול", "ירוק"]); FPPH = 15.0
allnode_f = np.r_[allnode, fnode[newst]]; alloff_f = np.r_[alloff, foff[newst]]; allpph_f = np.r_[allpph, np.full(newst.sum(), FPPH)]
T_FREQ_F = np.zeros(M)
for hmax in (5, 7.5, 10, 12, 15, 20, 30):
    m = allpph_f >= 60 / hmax
    d = edge_of_nodes(multi_source(allnode_f[m], alloff_f[m], limit=400))
    T_FREQ_F = np.where(d <= 400, np.maximum(T_FREQ_F, float(lin(hmax, 30, 5))), T_FREQ_F)
dMF = edge_of_nodes(multi_source(list(snode[maj]) + list(rnode) + list(fnode[newst]), list(sd[maj]) + list(roff) + list(foff[newst]), limit=1200))
T_ACC_F = lin(np.minimum(dMF, 2000), 800, 400)
# rapid-transit access in 2031: the Purple Line (June 2028) and the whole Green Line (south of Levinsky 2028, the rest 2030) are open
# by then (§16), so every one of their stations counts
dRAPF = edge_of_nodes(multi_source(np.r_[rnd, fnode[newst]], np.r_[rsd, foff[newst]], limit=3000))
T_RAPID_F = lin(np.minimum(dRAPF, 3000), 1000, 500)
TRANSIT_F = transit(T_FREQ_F, T_ACC_F, T_RAPID_F)
# Bike paths: the city's long-term bike programme (layer 408). Committed = under construction (בביצוע), or with a year in the municipal
# work plan or an execution year (2026–2027). Undated plans (עתידי / בתכנון without a year) are shown apart and do not enter the score.
# A new separated path is assumed built to standard (quality A); "traffic calming, shared street" makes the street quiet (no path).
BP = L("bike_program"); FUT_LINES = []; PLAN_LINES = []
def bp_year(pr):
    for v in ((pr.get("tochnit_avoda") or "").strip(), pr.get("bitzua")):
        try:
            y = int(str(v).strip())
            if 2026 <= y <= 2031: return y
        except Exception: pass
    return 0
for f in BP:
    g = f.get("geometry"); pr = f["properties"]
    if not g: continue
    mk = (pr.get("make") or "").strip(); prg = (pr.get("programa") or "").strip(); yr = bp_year(pr)
    if mk.startswith("קיים") and not mk.startswith("קיים; בתכנון"): continue
    committed = mk == "בביצוע" or (yr and mk in ("בתכנון", "עתידי", "קיים; בתכנון שדרוג"))
    kind = 2 if "דו סטרית" in prg else (1 if "חד סטרית" in prg else (3 if "משולבת" in prg else 0))
    gg = shape(g); parts = list(gg.geoms) if gg.geom_type == "MultiLineString" else [gg]
    for ln in parts:
        c = PT(np.asarray(ln.coords)[:, :2])
        if len(c) < 2: continue
        rec = (c, kind, yr if yr else (1 if mk == "בביצוע" else 0), mk, (pr.get("type") or "").strip(), prg)
        (FUT_LINES if committed else PLAN_LINES).append(rec)
def match_lines(lines, maxd=16):
    hit = {}
    for li, (c, kind, yr, mk, tp, prg) in enumerate(lines):
        for i in range(len(c) - 1):
            v = c[i + 1] - c[i]; l = np.linalg.norm(v)
            if l == 0: continue
            u = v / l
            for t in (np.arange(max(1, int(l // 5))) + 0.5) / max(1, int(l // 5)):
                p_ = c[i] + v * t; best, bd = -1, maxd
                for e in emid_tree.query_ball_point(p_, maxd + 80):
                    if abs(U[e] @ u) < 0.8: continue
                    d = seg_dist(p_, e)
                    if d < bd: bd, best = d, e
                if best >= 0: hit.setdefault(best, li)
    return hit
fhit = match_lines(FUT_LINES)
EBIKE_F = EBIKE.copy(); BDIRS_F = BDIRS.copy(); BQ_F = BQ.copy(); CALM_F = np.zeros(M, bool); FYEAR = np.zeros(M, np.uint16)
for e, li in fhit.items():
    c, kind, yr, mk, tp, prg = FUT_LINES[li]
    if kind == 3: CALM_F[e] = True; FYEAR[e] = yr or 1; continue
    if kind == 0: continue
    if not EBIKE[e] or (BQ[e] < 1.0 or BDIRS[e] < (2 if kind == 2 else 1)):
        EBIKE_F[e] = True; BDIRS_F[e] = max(BDIRS[e], 2 if kind == 2 else 1); BQ_F[e] = 1.0; FYEAR[e] = yr or 1
B_PATH_F = np.where(EBIKE_F, 100 * np.nan_to_num(BQ_F, nan=0.4) * np.where(BDIRS_F == 2, 1.0, 0.6), np.nan)
B_STREET_F = np.where(EBIKE_F, np.nan, np.where(CALM_F & ~heavy, 30.0, np.where(EBIKE, np.nan, B_STREET)))
B_STREET_F = np.where(np.isnan(B_STREET_F) & ~EBIKE_F, B_STREET, B_STREET_F)
# network in 2031: path components by shared nodes (plus today's joins along the same city path lines)
fp = np.arange(N)
def ffind(a):
    while fp[a] != a: fp[a] = fp[fp[a]]; a = fp[a]
    return a
for e in np.nonzero(EBIKE_F)[0]:
    x, y = ffind(E[e, 0]), ffind(E[e, 1])
    if x != y: fp[x] = y
for e in np.nonzero(EBIKE)[0]:
    x, y = ffind(E[e, 0]), ffind(broot_n[E[e, 0]])
    if x != y: fp[x] = y
froot = np.array([ffind(n) for n in range(N)]); fclen = collections.Counter()
for e in np.nonzero(EBIKE_F)[0]: fclen[froot[E[e, 0]]] += EW[e]
FLMAIN = max(fclen.values())
fcs = {r: float(np.clip(math.log(max(l, 1) / 500) / math.log(LMAIN / 500), 0, 1) * 100) for r, l in fclen.items()}
fbn = np.unique(E[EBIKE_F].ravel()); dBF, predBF = multi_source(fbn, limit=600, track=True)
fsrc = np.full(N, -1); fsrc[fbn] = fbn
for n in np.argsort(dBF):
    if not np.isfinite(dBF[n]) or fsrc[n] >= 0: continue
    pr_ = predBF[n]
    if 0 <= pr_ < N: fsrc[n] = fsrc[pr_]
fnn = np.array([fcs.get(froot[x], 0.0) if x >= 0 else 0.0 for x in fsrc])
B_NET_F = np.where(EBIKE_F, np.array([fcs.get(froot[a], 0.0) for a in E[:, 0]]), np.where(edge_of_nodes(dBF) <= 250, (fnn[E[:, 0]] + fnn[E[:, 1]]) / 2, 0.0))
BIKE_F = np.where(EBIKE_F, 0.60 * B_PATH_F + 0.15 * B_NET_F + 0.25 * B_COMF, np.minimum(40.0, B_STREET_F + 0.10 * B_COMF))
SCORE_F = combined(WALK, BIKE_F, TRANSIT_F)
log("2031 bike: committed programme lines", len(FUT_LINES), "matched to", round(float(EW[EBIKE_F & ~EBIKE].sum() / 1000), 1), "km of street without a path today, upgrades",
    round(float(EW[EBIKE & (FYEAR > 0)].sum() / 1000), 1), "km | main network", round(LMAIN / 1000, 1), "→", round(FLMAIN / 1000, 1), "km | undated plans", len(PLAN_LINES))
DELTA = SCORE_F - SCORE
for lim in (500, 1000):
    log(f"street length within {lim} m walk of a rail/LRT platform: today", round(float(EW[dRAP <= lim].sum() / EW.sum() * 100)), "% → 2031", round(float(EW[dRAPF <= lim].sum() / EW.sum() * 100)), "%")
log("2031: new LRT stations", int(newst.sum()), "| street length improving ≥3 points", round(float(EW[DELTA >= 3].sum() / 1000)), "km of", round(float(EW.sum() / 1000)),
    "| transit mean", round(float(np.nansum(TRANSIT * EW) / EW.sum()), 1), "→", round(float(np.nansum(TRANSIT_F * EW) / EW.sum()), 1))

# ---------- 7. neighbourhoods ----------
NHOOD = dec(X["node_hood"], np.uint8); EH = NHOOD[E[:, 0]]
APOP = dec(X["a_pop"], np.float32).astype(float); AXY = dec(C["a_xy"], np.float32).reshape(-1, 2).astype(float); AHOOD = dec(C["a_hood"], np.uint8)
green = []
for f in L("green_areas"):
    g = f.get("geometry")
    if not g: continue
    pr = f["properties"]; kind = {"1": "park", "4": "grove", "5": "verge", "8": "beach"}.get(str(pr.get("sug_gan")), "other")
    gg = shapely.make_valid(shapely.transform(shape(g), lambda c: PT(c)))
    green.append((gg, kind, gg.area))
# public green = municipal type 1 (named parks and gardens: Yarkon Park, Gan Meir…). Type 5 = road verges (Namir, Rokach) left out by
# the "decorative road greenery" rule; types 3/4/10/13/14 have no published code list → left out, reported as sensitivity
def merged(kinds):  # adjacent polygons of one garden are stored separately → dissolve (5 m tolerance) before the 0.5 ha test
    u = shapely.union_all([g.buffer(5) for g, k, a in green if k in kinds])
    return [p.buffer(-5) for p in (u.geoms if hasattr(u, "geoms") else [u]) if p.area >= 5000]
big = merged(("park",)); big4 = merged(("park", "grove"))
from shapely import STRtree
gt = STRtree(big)
near300 = np.zeros(len(AXY), bool); near300b = np.zeros(len(AXY), bool); gt4 = STRtree(big4)
for i, p in enumerate(AXY):
    if gt.query(shapely.Point(p), predicate="dwithin", distance=300).size: near300[i] = True
    if gt4.query(shapely.Point(p), predicate="dwithin", distance=300).size: near300b[i] = True
log("residents within 300 m of a park ≥0.5 ha:", round(APOP[near300].sum() / APOP.sum() * 100, 1), "% | adding municipal type 4:", round(APOP[near300b].sum() / APOP.sum() * 100, 1), "%")
PM = MO["permits"]["rows"]; HH = 2.2   # persons per household, Tel Aviv-Yafo 2024 (municipal yearbook 2025)
units_h = collections.Counter(); units_xy = []
for r in PM:
    if r[2] in (1, 2) and r[3] > 0:
        units_h[int(r[-1])] += r[3]; units_xy.append((r[0], r[1], r[3]))
log("2031 housing: approved or under construction", sum(units_h.values()), "units in", len(units_xy), "permits")
hoods = []
for h, hd in enumerate(C["hoods"]):
    em = (EH == h) & ~np.isnan(SCORE); am = AHOOD == h
    if em.sum() == 0: hoods.append(None); continue
    w = EW[em]
    def wm(v): vv = v[em]; ok = ~np.isnan(vv); return round(float((vv[ok] * w[ok]).sum() / max(w[ok].sum(), 1)), 1)
    poly = shapely.union_all([shapely.make_valid(shapely.Polygon(np.asarray(r, float).reshape(-1, 2))) for r in hd["rings"] if len(r) >= 8]) if hd.get("rings") else None
    garea = 0.0
    if poly is not None and not poly.is_empty:
        for g, k, a in green:
            if k != "park": continue
            if g.intersects(poly): garea += g.intersection(poly).area
    # streets in this neighbourhood: length-weighted walk score, ≥150 m within the hood
    st = collections.defaultdict(lambda: [0.0, 0.0])
    for e in np.nonzero(em)[0]:
        if np.isnan(WALK[e]): continue
        st[ES[e]][0] += WALK[e] * EW[e]; st[ES[e]][1] += EW[e]
    rows = sorted([(v[0] / v[1], SN[s]) for s, v in st.items() if v[1] >= 150 and SN[s] and not SN[s].isdigit()])
    pop = APOP[am].sum()
    nu = int(units_h.get(h, 0)); fpop = pop + nu * HH
    hoods.append({"walk": wm(WALK), "bike": wm(BIKE), "transit": wm(TRANSIT), "score": wm(SCORE), "transit_f": wm(TRANSIT_F), "score_f": wm(SCORE_F),
                  "units": nu, "pop": round(float(pop)), "pop_f": round(float(fpop)), "green_m2_per_res_f": round(garea / fpop, 1) if fpop else None,
                  "best": [[n, round(v)] for v, n in rows[::-1][:5]], "worst": [[n, round(v)] for v, n in rows[:5]],
                  "green_pct_area": round(garea / poly.area * 100, 1) if poly is not None and poly.area else None,
                  "green_m2_per_res": round(garea / pop, 1) if pop else None,
                  "res_green300_pct": round(float(APOP[am & near300].sum() / pop * 100), 1) if pop else None})

# ---------- 8. write ----------
u8 = lambda v: np.where(np.isnan(v), NA, np.clip(np.round(v), 0, 100)).astype(np.uint8)
out = {"version": "lens-2", "years_crashes": [min(years), max(years)], "lmain_bike_m": round(LMAIN),
       "edge_bike": b64(EBIKE.astype(np.uint8)), "edge_wblvd": b64(WBLVD.astype(np.uint8)),
       "score": b64(u8(SCORE)), "walk": b64(u8(WALK)), "bike": b64(u8(BIKE)), "transit": b64(u8(TRANSIT)),
       "w_dest": b64(u8(W_DEST)), "w_wid": b64(u8(W_WID)), "shade_walk": b64(np.round(SHW).astype(np.uint8)), "corr_m": b64(np.where(np.isnan(CORR), 0, np.minimum(CORR, 250)).astype(np.uint8)), "w_cross": b64(u8(W_CROSS)), "w_front": b64(u8(W_FRONT)), "w_shade": b64(u8(W_SHADE)), "w_noise": b64(u8(W_NOISE)),
       "b_path": b64(u8(B_PATH)), "b_street": b64(u8(B_STREET / 0.3)), "b_net": b64(u8(B_NET)), "b_cov": b64(u8(B_COV)), "b_comf": b64(u8(B_COMF)), "b_green": b64(u8(B_GREEN)), "bdirs": b64(BDIRS), "bq": b64(np.where(np.isnan(BQ), 0, np.round(BQ * 10)).astype(np.uint8)),
       "t_freq": b64(u8(T_FREQ)), "f_score": b64(u8(SCORE_F)), "f_transit": b64(u8(TRANSIT_F)), "f_bike": b64(u8(BIKE_F)), "f_b_path": b64(u8(B_PATH_F)), "f_b_street": b64(u8(B_STREET_F / 0.3)), "f_b_net": b64(u8(B_NET_F)), "f_edge_bike": b64(EBIKE_F.astype(np.uint8)), "f_bdirs": b64(BDIRS_F), "f_bq": b64(np.where(np.isnan(BQ_F), 0, np.round(BQ_F * 10)).astype(np.uint8)), "f_year": b64(FYEAR), "f_t_freq": b64(u8(T_FREQ_F)), "f_t_acc": b64(u8(T_ACC_F)), "f_major_m": b64(np.minimum(dMF, 65000).astype(np.uint16)), "f_units": int(sum(units_h.values())), "f_hh": HH, "t_acc": b64(u8(T_ACC)), "t_speed": b64(u8(T_SPEED)), "t_pri": b64(u8(T_PRI)),
       "w_xing": b64(u8(W_XING)), "w_lot": b64(u8(W_LOT)), "t_rapid": b64(u8(T_RAPID)), "f_t_rapid": b64(u8(T_RAPID_F)),
       "xing_sig_m": b64(np.where(ROADLIKE, np.minimum(SIGSPAN, 65000), 0).astype(np.uint16)), "lot_pct": b64(np.round(np.minimum(LOTSH, 1) * 100).astype(np.uint8)),
       "rapid_m": b64(np.minimum(dRAP, 65000).astype(np.uint16)), "f_rapid_m": b64(np.minimum(dRAPF, 65000).astype(np.uint16)),
       "rules": {"weak_xing": WEAK_XING, "weak_cap": WEAK_CAP, "heavy_bus": 30, "tw": TW, "tw_heavy": TW_HEAVY},
       "dest_min": b64(np.round(np.minimum(DEST_MIN, 50) * 10).astype(np.uint16)), "block_m": b64(np.minimum(BLOCK, 65000).astype(np.uint16)),
       "act100": b64(np.round(np.minimum(ACT100, 600) * 10).astype(np.uint16)), "major_m": b64(np.minimum(dM, 65000).astype(np.uint16)),
       "bike_m": b64(np.minimum(edge_of_nodes(dB), 65000).astype(np.uint16)),
       "cr_all": b64(np.minimum(CR_ALL, 255).astype(np.uint8)), "cr_ped": b64(np.minimum(CR_PED, 255).astype(np.uint8)), "cr_ped_sev": b64(np.minimum(CR_PED_SEV, 255).astype(np.uint8)),
       "hoods": hoods}
json.dump(out, open("out_lens.json", "w"), separators=(",", ":"), ensure_ascii=False)
log("wrote out_lens.json")


# ---------- 10. interventions: where one new link adds the most connected network ----------
eidx = {}
for e, (a, b) in enumerate(E): eidx[(a, b)] = e; eidx[(b, a)] = e
apt = cKDTree(AXY)
def residents_near(ee, r=300):
    idx = set()
    for e in ee: idx.update(apt.query_ball_point(MID[e], r))
    return float(APOP[list(idx)].sum()) if idx else 0.0
# bike: components of the path network; for each, the shortest street link (≤800 m) to another component
csize = {r: l for r, l in clen.items()}; MAINC = max(csize, key=csize.get)
ECOMP = np.full(M, 255, np.uint8)
for e in np.nonzero(EBIKE)[0]:
    L_ = csize[broot_n[E[e, 0]]]; ECOMP[e] = 0 if broot_n[E[e, 0]] == MAINC else (1 if L_ >= 2000 else 2)
comp_nodes = collections.defaultdict(set)
for e in np.nonzero(EBIKE)[0]: comp_nodes[broot_n[E[e, 0]]].update((int(E[e, 0]), int(E[e, 1])))
is_bn = np.zeros(N, bool); is_bn[bnodes] = True
links = {}
for c, nodes in comp_nodes.items():
    if csize[c] < 100: continue
    nl = np.array(sorted(nodes)); d, pred, srcs = dijkstra(G, directed=False, indices=nl, limit=800, min_only=True, return_predecessors=True)
    tgt = np.nonzero(is_bn & (broot_n != c) & np.isfinite(d))[0]
    if not len(tgt): continue
    t = tgt[np.argmin(d[tgt])]; path = [t]
    while pred[path[-1]] >= 0: path.append(pred[path[-1]])
    ee = tuple(sorted(eidx[(path[i], path[i + 1])] for i in range(len(path) - 1)))
    if ee and ee not in links: links[ee] = (float(d[t]), c, broot_n[t])
ds = DisjointSet(list(csize.keys())); size = dict(csize); picked = []
while len(picked) < 30:
    best = None
    for ee, (L_, a, b) in links.items():
        ra, rb = ds[a], ds[b]
        if ra == rb: continue
        gain = min(size[ra], size[rb]) + L_
        if gain < 400: continue
        eff = gain / max(L_, 5.0)
        if best is None or eff > best[0]: best = (eff, ee, L_, ra, rb, gain)
    if best is None: break
    eff, ee, L_, ra, rb, gain = best
    joins_main = ds[MAINC] in (ra, rb)
    tot = size[ra] + size[rb] + L_; ds.merge(ra, rb); size[ds[ra]] = tot
    ea = np.array(ee); kind_main = float(EW[ea][(heavy[ea])].sum()); kind_ped = float(EW[ea][(EPED[ea] == 1) | FOOT[ea]].sum())
    nm = collections.Counter(); [nm.update({SN[ES[e]]: EW[e]}) for e in ea]
    names = [n for n, _ in nm.most_common(3) if n and not n.isdigit()]
    picked.append({"n": " · ".join(names[:2]) or "מקטע ללא שם", "edges": b64(ea.astype(np.int32)), "len": round(L_), "gain": round(gain), "eff": round(eff, 1),
                   "main": bool(joins_main), "heavy": round(kind_main / max(L_, 1) * 100), "ped": round(kind_ped / max(L_, 1) * 100),
                   "res": round(residents_near(ea) / 100) * 100, "x": round(float(MID[ea][:, 0].mean())), "y": round(float(MID[ea][:, 1].mean()))})
log("bike links: components", len(comp_nodes), "| main network", round(csize[MAINC] / 1000, 1), "km of", round(sum(csize.values()) / 1000, 1),
    "| top:", [(o["n"], o["len"], o["gain"]) for o in picked[:8]])
# bus lanes: how much continuous lane each candidate stretch creates (existing lanes it touches + itself)
LE = np.nonzero(EBL)[0]; lpar = DisjointSet(LE.tolist()); linc = collections.defaultdict(list)
for e in LE: linc[int(E[e, 0])].append(e); linc[int(E[e, 1])].append(e)
for n_, ee in linc.items():
    for i in range(len(ee)):
        for j in range(i + 1, len(ee)):
            if abs(U[ee[i]] @ U[ee[j]]) > 0.8: lpar.merge(ee[i], ee[j])
lsize = collections.Counter()
for e in LE: lsize[lpar[e]] += EW[e]
busnet = []
for i, cnd in enumerate(OB.get("cand", [])):
    ea = dec(cnd["edges"], np.int32); roots = set()
    for e in ea:
        for n_ in E[e]:
            for le in linc.get(int(n_), []):
                if abs(U[le] @ U[e]) > 0.8: roots.add(lpar[le])
    run = sum(lsize[r] for r in roots) + float(EW[ea].sum()); gain = run - max([lsize[r] for r in roots] or [0])
    busnet.append({"i": i, "run": round(run), "gain": round(gain), "touch": len(roots)})
log("bus-lane candidates by continuous run:", sorted([(OB["cand"][o["i"]]["n"], o["run"]) for o in busnet], key=lambda t: -t[1])[:8])
# crossings: long blocks on main roads and boulevards; benefit = residents within 300 m × how far over the standard the block runs
cross = []
for r_ in np.unique(root[MAINE & (EPED != 1)]):
    ee = np.nonzero(root == r_)[0]; Lb = float(EW[ee].sum()); std = float(STD[ee[0]])
    if Lb < 1.5 * std: continue
    cum = np.cumsum(EW[ee]); emid = ee[np.searchsorted(cum, Lb / 2)] if len(ee) > 1 else ee[0]
    # people who need to cross: residents within 300 m on each side of the road; demand = the smaller side
    side = [0.0, 0.0]; seen = set()
    for e in ee:
        for j in apt.query_ball_point(MID[e], 300):
            if j in seen: continue
            seen.add(j); q = AXY[j] - A_[e]; side[int(q[0] * U[e, 1] - q[1] * U[e, 0] > 0)] += APOP[j]
    nm = SN[ES[emid]]
    if not nm or nm.isdigit() or min(side) < 300: continue
    cross.append({"n": nm, "edges": b64(ee.astype(np.int32)), "len": round(Lb), "std": round(std), "res": round(sum(side) / 100) * 100, "side": round(min(side) / 100) * 100,
                  "x": round(float(MID[emid, 0])), "y": round(float(MID[emid, 1])), "score": round(min(side) * (Lb - std) / std)})
cross = sorted(cross, key=lambda o: -o["score"])[:30]
log("crossings:", len(cross), [(o["n"], o["len"], o["side"]) for o in cross[:10]])
def pack_lines(recs):
    cnt, xy, meta = [], [], []
    for c, kind, yr, mk, tp, prg in recs:
        q = np.round(c).astype(np.int16); cnt.append(len(q)); xy.append(q.ravel()); meta.append([kind, yr, mk, tp, prg, round(float(np.linalg.norm(np.diff(c, axis=0), axis=1).sum()))])
    return {"cnt": b64(np.array(cnt, np.uint16)), "xy": b64(np.concatenate(xy) if xy else np.zeros(0, np.int16)), "meta": meta, "n": len(cnt)}
RFn = RF["n"]; levy = [i for i, n in enumerate(RFn) if "לוינסקי" in n]
LEV_Y = float(dec(RF["xy"], np.float32).reshape(-1, 2)[levy[0], 1]) if levy else -1e9
FXY = dec(RF["xy"], np.float32).reshape(-1, 2)
st_dates = []
for i, l in enumerate(RF["l"]):
    if l == "סגול": st_dates.append([i, "יוני 2028", "נת״ע: פתיחת הקו הסגול מתוכננת ליוני 2028, תדירות שיא כל 4 דקות"])
    elif l == "ירוק": st_dates.append([i, "2028" if FXY[i, 1] <= LEV_Y + 1 else "2030", "נת״ע ומשרד התחבורה: החלק הדרומי של הקו הירוק, מראשון לציון עד לוינסקי, ב-2028; הקו כולו ב-2030"])
# light-rail works areas (municipal layers): which stretches run on the street and which in a tunnel, for the street illustration in 2031
RPOLY = []
for nm_, fn_ in (("סגול", "purple_line"), ("ירוק", "green_line")):
    for f in L(fn_):
        g = f.get("geometry"); mt = (f["properties"].get("mikta_teor") or "").strip()
        if not g or "תפעול" in mt or "חניון" in mt: continue
        surf = not any(w in mt for w in ("מנהור", "מנהרה", 'תת"ק', "מתחת"))
        gg = shapely.make_valid(shapely.transform(shape(g), lambda c: PT(c)))
        for q in (gg.geoms if hasattr(gg, "geoms") else [gg]):
            if q.geom_type != "Polygon" or q.area < 50: continue
            RPOLY.append([nm_, int(surf), mt, np.round(np.asarray(q.simplify(2).exterior.coords)[:-1]).astype(int).ravel().tolist()])
json.dump({"bike_committed": pack_lines(FUT_LINES), "bike_planned": pack_lines(PLAN_LINES), "stations": st_dates, "rail": RPOLY, "units": int(sum(units_h.values())), "hh": HH,
           "main_km": [round(LMAIN / 1000, 1), round(FLMAIN / 1000, 1)]}, open("out_fut.json", "w"), separators=(",", ":"), ensure_ascii=False)
json.dump({"bike": picked, "bus": busnet, "cross": cross, "edge_bcomp": b64(ECOMP), "bike_main_km": round(csize[MAINC] / 1000, 1),
           "bike_total_km": round(sum(csize.values()) / 1000, 1), "bike_comps": len([c for c in csize.values() if c >= 100])},
          open("out_int.json", "w"), separators=(",", ":"), ensure_ascii=False)

# ---------- 9. validation report ----------
def street(name):
    ids = [i for i, n in enumerate(SN) if n == name]
    if not ids: return None
    m = np.isin(ES, ids); w = EW[m]
    f = lambda v: round(float(np.nansum(v[m] * w) / np.sum(w[~np.isnan(v[m])])), 0) if np.any(~np.isnan(v[m])) else None
    return dict(len=int(w.sum()), score=f(SCORE), walk=f(WALK), bike=f(BIKE), transit=f(TRANSIT), dest=f(W_DEST), cross=f(W_CROSS), front=f(W_FRONT),
                shade=f(W_SHADE), shw=f(SHW), noise=f(W_NOISE), wid=f(W_WID), corr=f(CORR), bikepath=round(float(w[EBIKE[m]].sum() / w.sum() * 100)), wblvd=round(float(w[WBLVD[m]].sum() / w.sum() * 100)),
                blvd=round(float(w[(ETYPE[m] & 1) > 0].sum() / w.sum() * 100)), ped_crash=int(CR_PED[m].sum()))
print("\nstreet report (length-weighted, 0–100):")
for nm in ["קרן קיימת לישראל", "דיזנגוף", "רוטשילד", "אבן גבירול", "נמיר מרדכי", "שיטרית בכור", "נחלת בנימין", "הרברט סמואל", "בן יהודה", "לבנון חיים", "בן גוריון", "שאול המלך", "נורדאו", "חן", "ירושלים", "רוקח ישראל", "ההשכלה"]:
    r = street(nm); print(f"  {nm:18s}", r)
def dist(v, nm):
    ok = ~np.isnan(v); w = EW[ok]; vv = v[ok]; q = lambda p: float(np.interp(p, np.cumsum(w[np.argsort(vv)]) / w.sum(), np.sort(vv)))
    print(f"  {nm:8s} p10 {q(.1):5.1f}  p50 {q(.5):5.1f}  p90 {q(.9):5.1f}  ≥70: {w[vv >= 70].sum() / w.sum() * 100:4.1f}%  <40: {w[vv < 40].sum() / w.sum() * 100:4.1f}%")
print("\ncity distribution (by street length):")
for v, nm in ((SCORE, "score"), (WALK, "walk"), (W_WID, "wid"), (T_FREQ, "freq"), (BIKE, "bike"), (TRANSIT, "transit"), (W_DEST, "dest"), (W_CROSS, "cross"), (W_FRONT, "front"), (W_SHADE, "shade"), (W_NOISE, "noise"), (W_XING, "xing"), (W_LOT, "lot"), (T_RAPID, "rapid"), (T_RAPID_F, "rapid_f")): dist(v, nm)
print("\nneighbourhoods (top/bottom by combined):")
hh = sorted([(h["score"], C["hoods"][i]["name"], h) for i, h in enumerate(hoods) if h], reverse=True)
for s, n, h in hh[:5] + [("...", "", {})] + hh[-5:]:
    if not h: print("  ..."); continue
    print(f"  {n:22s} {s:5}  walk {h['walk']}  bike {h['bike']}  transit {h['transit']}  green300 {h['res_green300_pct']}%  green area {h['green_pct_area']}%")

print("\nbest / worst walk, streets ≥300 m:")
st = collections.defaultdict(lambda: [0.0, 0.0])
for e in range(M):
    if np.isnan(WALK[e]) or not SN[ES[e]] or SN[ES[e]].isdigit(): continue
    st[ES[e]][0] += WALK[e] * EW[e]; st[ES[e]][1] += EW[e]
rows = sorted([(v[0] / v[1], SN[s], round(v[1])) for s, v in st.items() if v[1] >= 300])
print("  best ", [(n, round(v)) for v, n, l in rows[::-1][:14]]); print("  worst", [(n, round(v)) for v, n, l in rows[:14]])
