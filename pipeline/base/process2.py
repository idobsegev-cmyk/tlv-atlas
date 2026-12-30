"""Extra layers for the atlas: per-node/edge indicators, population, POIs for filters, main-road profiles."""
import json, math, base64, collections, sys, time
import numpy as np, shapely
from shapely.geometry import shape, Polygon, MultiPolygon, LineString, Point
from shapely import STRtree
from scipy.spatial import cKDTree
t0 = time.time()
LON0, LAT0 = 34.7818, 32.0853
KX = 111320.0 * math.cos(math.radians(LAT0)); KY = 110574.0
def proj(lon, lat): return ((lon - LON0) * KX, (lat - LAT0) * KY)
def PT(c): return np.c_[(c[:, 0] - LON0) * KX, (c[:, 1] - LAT0) * KY]
def L(n): return json.load(open(f"raw/{n}.geojson"))["features"]
def b64(a): return base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
dec = lambda s, t: np.frombuffer(base64.b64decode(s), dtype=t)
core = json.load(open("out_core.json"))
NXY = dec(core["nodes"], np.float32).reshape(-1, 2).astype(np.float64)
E = dec(core["edges"], np.int32).reshape(-1, 2); EW = dec(core["ew"], np.float32).astype(np.float64)
ES = dec(core["e_street"], np.uint16); SN = core["snames"]
N, M = len(NXY), len(E)
MID = (NXY[E[:, 0]] + NXY[E[:, 1]]) / 2
ntree = cKDTree(NXY)
def log(*a): print(f"[{time.time()-t0:5.1f}s]", *a, file=sys.stderr, flush=True)

def pts_of(feats, filt=lambda p: True):
    out = []
    for f in feats:
        g = f.get("geometry")
        if not g: continue
        c = g.get("coordinates") or []
        if g["type"] == "MultiPoint" and c: c = c[0]
        if g["type"] != "Point" and g["type"] != "MultiPoint": continue
        if len(c) >= 2 and c[0] is not None and 33 < c[0] < 36 and filt(f["properties"]):
            out.append((proj(c[0], c[1]), f["properties"]))
    return out

# ---------- neighborhoods ----------
hoods = []
for f in L("neighborhoods"):
    g = shapely.transform(shape(f["geometry"]), lambda c: PT(c))
    shapely.prepare(g)
    hoods.append({"name": f["properties"]["shem_shchuna"].strip(), "g": g})
def hood_of(xy):
    xy = np.asarray(xy, float).reshape(-1, 2)
    h = np.full(len(xy), 255, np.uint8)
    for i, hh in enumerate(hoods):
        m = shapely.contains_xy(hh["g"], xy[:, 0], xy[:, 1]) & (h == 255)
        h[m] = i
    return h
node_hood = hood_of(NXY)
edge_hood = node_hood[E[:, 0]]
log("hoods", len(hoods), "nodes w/o hood", int((node_hood == 255).sum()))

# ---------- businesses ----------
FOOD = {"חנות מכולת", "סופר מרקט", "מסחר במזון", "מסחר בפירות וירקות", "מסחר בדברי מאפה", "חנויות דגים ואיטליזים", "מסחר במשקאות"}
CAFE = {"בתי קפה ומסעדות", "מזנונים", "קיוסקים", "גלידריה", "הכנה וממכר מיצים"}
SERV = {"מספרה", "מכוני יופי", "מכבסה", "שרותים כללי", "סניף בנק", "בית מרקחת", "סוכנויות נסיעות", "צילום ופיתוח תמונות", "תיקון מכשירים שונים", "תיקון אופניים", "שעונים וצורפים", "דוכני מפעל הפיס", "מכוני כושר ואולמות ספורט", "\"שרותי מט\"ח\""}
LEIS = {"מקומות לבילוי ופנאי", "מועדוני לילה", "בתי קולנוע", "תיאטרון", "אולמות למופעי תרבות", "מועדוני ריקודים", "אולם ארועים", "מוזיאון ציבורי", "מוזאון פרטי"}
def group(s):
    if s in FOOD: return 1
    if s in CAFE: return 2
    if s in SERV: return 4
    if s in LEIS: return 5
    if s.startswith("מסחר") and s not in ("מסחר סיטונאי וקימעונאי", "מסחר בצרכי בניין וציוד טכני", "מסחר בכלי תחבורה"): return 3
    if s.startswith("משרד") or s in ("בתי תוכנה", "חברות ובתי השקעות", "סוכני ביטוח"): return 6
    return 0
biz = pts_of(L("business"))
BXY = np.array([xy for xy, _ in biz]); BG = np.array([group(p["shimush"] or "") for _, p in biz], np.uint8)
ACT = np.isin(BG, [1, 2, 3, 4, 5])
btree_all = cKDTree(BXY); btree_act = cKDTree(BXY[ACT])
node_biz = np.array(btree_all.query_ball_point(NXY, 100, return_length=True), np.int32)
node_act = np.array(btree_act.query_ball_point(NXY, 100, return_length=True), np.int32)
edge_act40 = np.array(btree_act.query_ball_point(MID, 40, return_length=True), np.int32)
biz_hood = hood_of(BXY)
log("businesses", len(BXY), "active", int(ACT.sum()), "node_act p50/p90", np.percentile(node_act, [50, 90]))

# ---------- bike ----------
import sys as _s; _s.path.insert(0,"scripts"); from linematch import match_lines_to_edges
bpts = []; blines = []
for f in L("bike"):
    g = shape(f["geometry"]); parts = list(g.geoms) if g.geom_type == "MultiLineString" else [g]
    for ln in parts:
        if ln.is_empty or len(ln.coords) < 2: continue
        c = PT(np.asarray(ln.coords)[:, :2]); l2 = LineString(c)
        if l2.length <= 0: continue
        blines.append(c)
        n = max(2, int(l2.length // 5) + 1)
        qs = shapely.line_interpolate_point(l2, np.linspace(0, 1, n), normalized=True)
        bpts.extend(shapely.get_coordinates(qs).tolist())
bpts = np.array(bpts); bt = cKDTree(bpts)
node_bike = np.minimum(bt.query(NXY)[0], 3000).astype(np.uint16)
hitb, npb, nmb = match_lines_to_edges(blines, NXY[E[:, 0]], NXY[E[:, 1]], perp=16.0)
edge_bike = hitb.astype(np.uint8)
log("bike lines", len(blines), "points matched %", round(nmb/npb*100,1), "edge bike share", round(float((EW * edge_bike).sum() / EW.sum() * 100), 1))

# ---------- intersections ----------
deg = np.bincount(E.ravel(), minlength=N)
inter = NXY[deg >= 3]
node_int = np.minimum(cKDTree(inter).query_ball_point(NXY, 250, return_length=True), 255).astype(np.uint8)
log("intersections", len(inter))

# ---------- noise ----------
ng, nc = [], []
for f in L("noise"):
    if not f["geometry"]: continue
    g = shapely.transform(shape(f["geometry"]), lambda c: PT(c)); ng.append(g); nc.append(f["properties"]["isov3"] or 0)
ng = np.array(ng, dtype=object); nc = np.array(nc)
ntr = STRtree(ng)
hit = ntr.query(shapely.points(MID), predicate="within")
edge_noise = np.zeros(M, np.uint8)
for e, gi in zip(hit[0], hit[1]):
    edge_noise[e] = max(edge_noise[e], nc[gi])
log("noise coverage", round(float((edge_noise > 0).mean() * 100), 1), collections.Counter(edge_noise.tolist()).most_common())

# ---------- trees (municipal inventory) ----------
trees = pts_of(L("trees"))
TXY = np.array([xy for xy, _ in trees])
tsp = [(p.get("tree_name") or "").strip() for _, p in trees]
spc = collections.Counter(tsp); splist = [s for s, _ in spc.most_common(254)]
spi = {s: i for i, s in enumerate(splist)}
TSP = np.array([spi.get(s, 255) for s in tsp], np.uint8)
ttree = cKDTree(TXY)
edge_trees = np.array(ttree.query_ball_point(MID, 15, return_length=True), np.int32)
tree_hood = hood_of(TXY)
log("trees", len(TXY))

# ---------- coverage grid per hood: canopy & green ----------
cano = json.load(open("raw/canopy.geojson"))["features"]
cg = shapely.from_geojson([json.dumps(f["geometry"]) for f in cano if f["geometry"]])
cg = shapely.transform(cg, lambda c: PT(c)); cg = shapely.make_valid(cg[~shapely.is_empty(cg)])
ctr = STRtree(cg)
gfe = [shapely.make_valid(shapely.transform(shape(f["geometry"]), lambda c: PT(c))) for f in L("green_areas") if f["geometry"]]
gtr = STRtree(gfe)
allg = shapely.union_all([h["g"] for h in hoods]); x0, y0, x1, y1 = allg.bounds
gx, gy = np.meshgrid(np.arange(x0, x1, 10), np.arange(y0, y1, 10)); GP = np.c_[gx.ravel(), gy.ravel()]
ghood = hood_of(GP); keep = ghood < 255; GP, ghood = GP[keep], ghood[keep]
gpts = shapely.points(GP)
in_can = np.zeros(len(GP), bool); in_can[np.unique(ctr.query(gpts, predicate="within")[0])] = True
in_grn = np.zeros(len(GP), bool); in_grn[np.unique(gtr.query(gpts, predicate="within")[0])] = True
log("grid", len(GP))

# ---------- population: stat areas -> addresses weighted by floor area ----------
AXY = dec(core["a_xy"], np.float32).reshape(-1, 2).astype(np.float64); NA = len(AXY)
AH = dec(core["a_hood"], np.uint8)
sa = []
for f in L("statareas"):
    p = f["properties"]; g = shapely.transform(shape(f["geometry"]), lambda c: PT(c)); shapely.prepare(g)
    ages = [p.get(k) or 0 for k in ("g0to9", "g10to19", "g20to29", "g30to39", "g40to49", "g50to59", "g60to69", "g70to79", "g80up")]
    sa.append({"id": p["ms_ezor"], "pop": p.get("sum_pop_all") or 0, "ages": ages, "g": g})
a_stat = np.full(NA, 255, np.uint8)
for i, s in enumerate(sa):
    m = shapely.contains_xy(s["g"], AXY[:, 0], AXY[:, 1]) & (a_stat == 255); a_stat[m] = i
# unassigned -> nearest stat area
un = np.where(a_stat == 255)[0]
if len(un):
    sa_tree = STRtree([s["g"] for s in sa]); nn = sa_tree.query_nearest(shapely.points(AXY[un]), return_distance=False)
    a_stat[un[nn[0]]] = nn[1]
bld = [f for f in L("buildings") if f["geometry"] and (f["properties"].get("t_sug_mivne") or "") in ("מבנה רגיל", "None", "")]
bg = [shapely.transform(shape(f["geometry"]), lambda c: PT(c)) for f in bld]
bfl = np.array([max(1, (f["properties"].get("ms_komot") or 1)) for f in bld], float)
barea = shapely.area(np.array(bg, dtype=object)) * bfl
btr = STRtree(bg)
nb = btr.query_nearest(shapely.points(AXY), max_distance=25, return_distance=False)
a_b = np.full(NA, -1); a_b[nb[0]] = nb[1]
cnt_in_b = collections.Counter(a_b[a_b >= 0].tolist())
w = np.array([barea[b] / cnt_in_b[b] if b >= 0 else np.nan for b in a_b])
w[np.isnan(w)] = np.nanmedian(w)
a_pop = np.zeros(NA)
for i, s in enumerate(sa):
    m = a_stat == i
    if m.sum(): a_pop[m] = s["pop"] * w[m] / w[m].sum()
log("pop total assigned", round(a_pop.sum()), "of", sum(s["pop"] for s in sa))

# ---------- POIs: extra routing categories + filter layers ----------
def snap(xy):
    d, i = ntree.query(np.asarray(xy)); return i.astype(np.int32), d.astype(np.float32)
def poi_pack(lst, name_fn, extra=None, route=False):
    xy = np.array([q for q, _ in lst], float)
    o = {"xy": b64(np.round(xy).astype(np.int16).ravel()), "n": [name_fn(p) for _, p in lst], "h": b64(hood_of(xy))}
    if route:
        ni, nd = snap(xy); o["node"] = b64(ni); o["off"] = b64(nd)
    if extra: o.update(extra(lst))
    return o
bus = pts_of(L("bus"))
bigp = []
for f in L("green_areas"):
    p = f["properties"]
    if (p.get("ms_area") or 0) < 10000 or (p.get("shem_gan_tazuga") or "").strip() == "פס ירק": continue
    g = shapely.transform(shape(f["geometry"]), lambda c: PT(c))
    for poly in (g.geoms if isinstance(g, MultiPolygon) else [g]):
        ring = poly.exterior; n = max(4, int(ring.length // 30))
        for q in shapely.get_coordinates(shapely.line_interpolate_point(ring, np.arange(n) / n, normalized=True)):
            bigp.append(((q[0], q[1]), {"n": (p.get("shem_gan") or "").strip(), "a": p.get("ms_area")}))
extra_route = {
    "bus": poi_pack(bus, lambda p: (p.get("stop_name") or "").strip(), route=True),
    "bigpark": poi_pack(bigp, lambda p: p["n"], route=True),
}
S = lambda k: (lambda p: (p.get(k) or "").strip())
layers = {
    "fountain": poi_pack(pts_of(L("fountains")), lambda p: ("ברזייה · " + (p.get("ADRS") or "")).strip(" ·")),
    "fitness": poi_pack(pts_of(L("fitness")), lambda p: ("מתקני כושר · " + (p.get("shem") or "")).strip(" ·")),
    "dogpark": poi_pack(pts_of(L("dogparks")), lambda p: ("גינת כלבים · " + (p.get("shem_gina") or "")).strip(" ·")),
    "culture": poi_pack(pts_of(L("culture")), lambda p: ((p.get("NAME") or "") + " · " + (p.get("SUG") or "")).strip(" ·")),
    "community": poi_pack(pts_of(L("community")), lambda p: ((p.get("shem") or "") + " · " + (p.get("t_sug_rashi") or "")).strip(" ·")),
    "courts": poi_pack(pts_of(L("courts")), lambda p: ((p.get("facility_name") or "") + " · " + (p.get("facility_sport") or "")).strip(" ·")),
    "comgarden": poi_pack(pts_of(L("comgardens")), lambda p: "גינה קהילתית · " + ((p.get("StreetName") or "") + " " + str(p.get("HouseNum") or "")).strip()),
    "telofan": poi_pack(pts_of(L("telofan")), lambda p: "תל-אופן · " + (p.get("Shem_tachana") or "").strip()),
    "school_all": poi_pack(pts_of(L("schools")), lambda p: ((p.get("shem_mosad") or "") + " · " + (p.get("t_shlav_chinuch") or "")).strip(" ·")),
    "playground": poi_pack(pts_of(L("playgrounds"), lambda p: p.get("shem_sug_atar") not in ("בית ספר", "אי תנועה")), lambda p: ((p.get("shem_atar") or "גן משחקים") + " · " + str(p.get("num_mitkanim") or "") + " מתקנים").strip(" ·")),
}
layers["trees"] = {"xy": b64(np.round(TXY).astype(np.int16).ravel()), "sp": b64(TSP), "splist": splist, "h": b64(tree_hood)}
log("pois done")

# ---------- per-hood aggregates ----------
grp_names = ["אחר", "מזון", "קפה ומסעדות", "קמעונאות", "שירותים", "בילוי ותרבות", "משרדים"]
H = []
for i, h in enumerate(hoods):
    gm = ghood == i
    em = edge_hood == i
    am = AH == i
    area = h["g"].area
    rec = {"name": h["name"], "area_km2": round(area / 1e6, 3), "pop": int(round(a_pop[am].sum())), "addr": int(am.sum()),
           "street_km": round(float(EW[em].sum() / 1000), 2),
           "canopy": round(float(in_can[gm].mean() * 100), 1) if gm.sum() else 0,
           "green": round(float(in_grn[gm].mean() * 100), 1) if gm.sum() else 0,
           "bike_share": round(float((EW[em] * edge_bike[em]).sum() / max(EW[em].sum(), 1) * 100), 1),
           "noisy_share": round(float((EW[em] * (edge_noise[em] >= 4)).sum() / max(EW[em].sum(), 1) * 100), 1),
           "trees": int((tree_hood == i).sum()),
           "biz": [int(((biz_hood == i) & (BG == g)).sum()) for g in range(7)],
           "inter_km2": round(float(((deg >= 3) & (node_hood == i)).sum() / max(area / 1e6, 1e-6)), 1)}
    # ages from stat areas weighted by address pop inside hood
    ages = np.zeros(9)
    for si in np.unique(a_stat[am]):
        s = sa[si]; frac = a_pop[am & (a_stat == si)].sum() / max(s["pop"], 1)
        ages += np.array(s["ages"]) * frac
    rec["ages"] = [int(round(x)) for x in ages]
    H.append(rec)
log("hood aggregates")

# ---------- main roads profiles ----------
MAIN = [("אבן גבירול", "אבן גבירול"), ("דיזנגוף", "דיזנגוף"), ("אלנבי", "אלנבי"), ("בן יהודה", "בן יהודה"), ("רוטשילד", "שדרות רוטשילד"),
        ("ירושלים", "שדרות ירושלים"), ("יפת", "יפת"), ("הרצל", "הרצל"), ("ארלוזורוב", "ארלוזורוב"), ("נמיר מרדכי", "דרך נמיר"),
        ("בגין מנחם", "דרך בגין"), ("הירקון", "הירקון"), ("יהודה הלוי", "יהודה הלוי"), ("אלון יגאל", "יגאל אלון"), ("השלום", "דרך השלום"),
        ("לבנון חיים", "חיים לבנון"), ("אינשטיין", "איינשטיין"), ("קבוץ גלויות", "קיבוץ גלויות"), ("שלמה", "דרך שלמה"), ("בן צבי", "דרך בן צבי"),
        ("לוינסקי", "לוינסקי"), ("הרברט סמואל", "הרברט סמואל"), ("נחלת בנימין", "נחלת בנימין"), ("אחד העם", "אחד העם"), ("שינקין מנחם", "שינקין"),
        ("המלך ג'ורג'", "המלך ג'ורג'"), ("ויצמן", "ויצמן"), ("ז'בוטינסקי", "ז'בוטינסקי"), ("פנקס דוד צבי", "פנקס"), ("יהודה המכבי", "יהודה המכבי"),
        ("שאול המלך", "שאול המלך"), ("קפלן אליעזר", "קפלן"), ("החשמונאים", "החשמונאים"), ("המסגר", "המסגר"), ("לה גוארדיה", "לה גוארדיה"),
        ("ההגנה", "דרך ההגנה"), ("דיין משה", "משה דיין"), ("רוקח ישראל", "שדרות רוקח"), ("פרישמן", "פרישמן"), ("גורדון יהודה ליב", "גורדון"),
        ("אשכול לוי", "לוי אשכול"), ("ברודצקי", "ברודצקי"), ("ידין יגאל", "יגאל ידין"), ("ולנברג ראול", "ראול ולנברג"), ("הטייסים", "הטייסים")]
sid_of = {n: i for i, n in enumerate(SN)}
slen = collections.defaultdict(float)
for s, wv in zip(ES, EW): slen[int(s)] += wv
shade_e = np.frombuffer(base64.b64decode(json.load(open("out_shade.json"))["edge"]), np.uint8).astype(float)
STA = []
for k, ln in (("red", "אדום"), ("purple", "סגול"), ("green", "ירוק")):
    for xy, p in pts_of(L(k)): STA.append((xy, p["station_name_HEB"].strip(), ln))
for n, lo, la in [("השלום", 34.793152, 32.073421), ("האוניברסיטה", 34.804554, 32.103624), ("סבידור מרכז", 34.798051, 32.083854), ("ההגנה", 34.784765, 32.054103), ("צומת חולון", 34.759712, 32.03541)]:
    STA.append((proj(lo, la), n, "rail"))
STXY = np.array([s[0] for s in STA])
bus_xy = np.array([q for q, _ in bus])
roads = []
for raw, disp in MAIN:
    if raw not in sid_of: continue
    sid = sid_of[raw]; em = np.where(ES == sid)[0]
    if len(em) < 5: continue
    # spatial clusters of this street name; keep the largest, then re-attach every fragment that continues it
    # (gap <= 350 m, e.g. where a square or a junction carries another name) so the axis covers the whole street
    P = MID[em]
    from scipy.sparse.csgraph import connected_components, dijkstra as cs_dijkstra, minimum_spanning_tree
    from scipy.sparse import coo_matrix, csr_matrix
    pairs = cKDTree(P).query_pairs(60, output_type="ndarray")
    g = coo_matrix((np.ones(len(pairs)), (pairs[:, 0], pairs[:, 1])), shape=(len(P), len(P)))
    nc_, lab = connected_components(g, directed=False)
    Lc = np.bincount(lab, weights=EW[em]); keep = {int(Lc.argmax())}
    changed = True
    while changed:
        changed = False
        kp = P[np.isin(lab, list(keep))]; kt = cKDTree(kp)
        for c in np.argsort(-Lc):
            c = int(c)
            if c in keep or Lc[c] < 60: continue
            if kt.query(P[lab == c])[0].min() <= 350: keep.add(c); changed = True; break
    em = em[np.isin(lab, list(keep))]; P = MID[em]
    # chainage along the street: shortest-path distance on the street's own edges, gaps bridged by straight links
    rn = np.unique(E[em].ravel()); loc = {int(n): i for i, n in enumerate(rn)}; nn_ = len(rn)
    W_ = {}; BR_ = []
    def _add(i, j, w):
        k = (min(i, j), max(i, j))
        if i != j and (k not in W_ or w < W_[k]): W_[k] = w
    for e in em: _add(loc[int(E[e, 0])], loc[int(E[e, 1])], float(EW[e]))
    def _graph():
        ks = list(W_.keys()); ii = [k[0] for k in ks]; jj = [k[1] for k in ks]; ww = [W_[k] for k in ks]
        return csr_matrix((ww + ww, (ii + jj, jj + ii)), shape=(nn_, nn_))
    gg = _graph(); ncc, cl2 = connected_components(gg, directed=False)
    if ncc > 1:
        RXY_ = NXY[rn]; cand = []
        for c1 in range(ncc):
            i1 = np.where(cl2 == c1)[0]; t1 = cKDTree(RXY_[i1])
            for c2 in range(c1 + 1, ncc):
                i2 = np.where(cl2 == c2)[0]; d_, j_ = t1.query(RXY_[i2]); k_ = int(np.argmin(d_))
                cand.append((float(d_[k_]), c1, c2, int(i1[j_[k_]]), int(i2[k_])))
        cm = coo_matrix(([c[0] + 1e-3 for c in cand], ([c[1] for c in cand], [c[2] for c in cand])), shape=(ncc, ncc))
        mst = minimum_spanning_tree(cm).tocoo(); best = {(c[1], c[2]): c for c in cand}
        for a1, a2 in zip(mst.row, mst.col):
            c = best[(int(min(a1, a2)), int(max(a1, a2)))]; _add(c[3], c[4], c[0]); BR_.append([int(rn[c[3]]), int(rn[c[4]])])
        gg = _graph()
    d0 = cs_dijkstra(gg, directed=False, indices=0); a_i = int(np.argmax(np.where(np.isfinite(d0), d0, -1)))
    da = cs_dijkstra(gg, directed=False, indices=a_i); b_i = int(np.argmax(np.where(np.isfinite(da), da, -1)))
    a = NXY[rn[a_i]]; b = NXY[rn[b_i]]
    # orient south->north (or west->east if mostly horizontal)
    if (abs(b[1] - a[1]) >= abs(b[0] - a[0]) and b[1] < a[1]) or (abs(b[1] - a[1]) < abs(b[0] - a[0]) and b[0] < a[0]):
        a, b = b, a; a_i, b_i = b_i, a_i; da = cs_dijkstra(gg, directed=False, indices=a_i)
    u = (b - a) / np.linalg.norm(b - a)
    node_pos = {int(n): float(da[i]) for i, n in enumerate(rn)}
    pos = np.array([(node_pos[int(E[e, 0])] + node_pos[int(E[e, 1])]) / 2 for e in em])
    Lr = float(pos.max()); BIN = 50.0; nb_ = int(math.ceil(Lr / BIN)) + 1
    bi = np.clip((pos // BIN).astype(int), 0, nb_ - 1)
    bins = []
    for k in range(nb_):
        m = bi == k
        if not m.any(): bins.append(None); continue
        ee = em[m]; wl = EW[ee]
        c = MID[ee].mean(0)
        node = int(ntree.query(c)[1])
        nbus = int(len(cKDTree(bus_xy).query_ball_point(c, 40))) if len(bus_xy) else 0
        bins.append([round(float(k * BIN)), node, round(float((shade_e[ee] * wl).sum() / wl.sum())), int(edge_act40[ee].max()),
                     int(edge_trees[ee].sum()), int(edge_bike[ee].max()), int(edge_noise[ee].max()), nbus])
    # cross streets
    nodes = np.unique(E[em].ravel()); xs = []
    inc = collections.defaultdict(set)
    for e in np.where(np.isin(E[:, 0], nodes) | np.isin(E[:, 1], nodes))[0]:
        s2 = int(ES[e])
        if s2 != sid and slen[s2] > 450 and not SN[s2].isdigit() and SN[s2] != "0":
            for nd in E[e]:
                if nd in set(nodes.tolist()): inc[s2].add(int(nd))
    for s2, nds in inc.items():
        q = np.mean([node_pos[int(n)] for n in nds])
        xs.append([round(float(q)), SN[s2], round(slen[s2])])
    xs.sort(key=lambda r: -r[2]); chosen = []
    for r in xs:
        if all(abs(r[0] - c[0]) > 260 for c in chosen): chosen.append(r)
    chosen.sort(key=lambda r: r[0])
    # stations within 180 m of the road
    dmin = np.array([np.min(np.linalg.norm(P - s, axis=1)) for s in STXY])
    st = [[round(float(pos[int(np.argmin(np.linalg.norm(P - STXY[i], axis=1)))])), STA[i][1], STA[i][2]] for i in np.where(dmin < 180)[0]]
    st.sort(key=lambda r: r[0])
    hoods_on = collections.Counter(edge_hood[em].tolist())
    roads.append({"name": disp, "raw": raw, "sid": sid, "len": round(Lr), "ax": [round(float(a[0]),1), round(float(a[1]),1), round(float(u[0]),5), round(float(u[1]),5)], "dir": "ns" if abs(u[1]) >= abs(u[0]) else "we",
                  "bins": bins, "xs": [[c[0], c[1]] for c in chosen], "st": st, "pos": b64(np.round(pos).astype(np.uint16)), "br": BR_,
                  "hoods": [hoods[h]["name"] for h, _ in hoods_on.most_common(4) if h != 255],
                  "sum": {"shade": round(float((shade_e[em] * EW[em]).sum() / EW[em].sum()), 1),
                          "act100": round(float(len(set(sum([btree_act.query_ball_point(p, 30) for p in MID[em]], []))) / max(Lr, 1) * 100), 1),
                          "bike": round(float((EW[em] * edge_bike[em]).sum() / EW[em].sum() * 100)),
                          "trees100": round(float(len(set(sum([ttree.query_ball_point(p, 15) for p in MID[em]], []))) / max(Lr, 1) * 100), 1),
                          "noise": round(float((EW[em] * edge_noise[em]).sum() / EW[em].sum()), 2),
                          "bus": int(len(set(sum([cKDTree(bus_xy).query_ball_point(p, 30) for p in MID[em][::3]], [])))),
                          "edges": b64(em.astype(np.int32))}})
log("roads", len(roads))

out = {"node_hood": b64(node_hood), "node_biz": b64(np.minimum(node_biz, 65535).astype(np.uint16)), "node_act": b64(np.minimum(node_act, 65535).astype(np.uint16)),
       "node_bike": b64(node_bike), "node_int": b64(node_int), "edge_noise": b64(edge_noise), "edge_bike": b64(edge_bike),
       "edge_act40": b64(np.minimum(edge_act40, 255).astype(np.uint8)), "edge_trees": b64(np.minimum(edge_trees, 255).astype(np.uint8)),
       "a_pop": b64(a_pop.astype(np.float32)), "a_stat": b64(a_stat),
       "sa": [{"pop": s["pop"], "ages": s["ages"]} for s in sa],
       "route": extra_route, "layers": layers, "hoods": H, "grp": grp_names, "roads": roads,
       "biz_xy": b64(np.round(BXY).astype(np.int16).ravel()), "biz_g": b64(BG)}
json.dump(out, open("out_extra.json", "w"), ensure_ascii=False, separators=(",", ":"))
import os
log("extra bytes", os.path.getsize("out_extra.json"))
# quick prints
for h in sorted(H, key=lambda r: -r["pop"])[:6]: print(h["name"], h["pop"], h["area_km2"], h["canopy"], h["green"], h["bike_share"], h["noisy_share"], h["inter_km2"])
for r in roads[:6]: print(r["name"], r["len"], r["sum"]["shade"], r["sum"]["act100"], r["sum"]["bike"], r["sum"]["trees100"], len(r["xs"]), len(r["st"]))
