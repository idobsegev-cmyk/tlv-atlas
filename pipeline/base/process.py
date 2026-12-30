"""Build walking network + POIs + stats for the Tel Aviv 15-minute piece.
All source data: Tel Aviv-Yafo municipality GIS (IView2 MapServer)."""
import json, math, base64, collections, sys
import numpy as np
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import dijkstra, connected_components
from scipy.spatial import cKDTree
import shapely
from shapely.geometry import shape, Polygon, MultiPolygon, LineString
from shapely.ops import unary_union

LON0, LAT0 = 34.7818, 32.0853
KX = 111320.0 * math.cos(math.radians(LAT0))
KY = 110574.0
def proj(lon, lat):
    return (lon - LON0) * KX, (lat - LAT0) * KY

def L(n):
    return json.load(open(f"raw/{n}.geojson"))["features"]

WALK = 80.0  # m/min = 4.8 km/h
MAXSEG = 20.0

# ---------------- street network ----------------
streets = L("streets")
key2id = {}
xs, ys = [], []
edges = {}
estr = {}
snames = []
sidx_map = {}
def nid(x, y):
    k = (round(x * 2), round(y * 2))
    i = key2id.get(k)
    if i is None:
        i = len(xs); key2id[k] = i; xs.append(x); ys.append(y)
    return i
excluded = 0
for f in streets:
    p = f["properties"]; nm = p["t_rechov"] or ""
    if p["t_sug"] == "כביש" or (p["t_sug"] == "גשר" and ("אילון" in nm or "איילון" in nm)):
        excluded += 1; continue
    pts = [proj(*c[:2]) for c in f["geometry"]["coordinates"]]
    sname = nm.strip()
    if sname not in sidx_map: sidx_map[sname] = len(snames); snames.append(sname)
    sid = sidx_map[sname]
    prev = nid(*pts[0])
    for (x0, y0), (x1, y1) in zip(pts, pts[1:]):
        d = math.hypot(x1 - x0, y1 - y0)
        n = max(1, math.ceil(d / MAXSEG))
        for k in range(1, n + 1):
            t = k / n
            cur = nid(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t)
            if cur != prev:
                a, b = min(prev, cur), max(prev, cur)
                el = math.hypot(xs[a] - xs[b], ys[a] - ys[b])
                edges[(a, b)] = el
                estr[(a, b)] = sid
            prev = cur
xs = np.array(xs); ys = np.array(ys)
N = len(xs)
ea = np.array([k[0] for k in edges]); eb = np.array([k[1] for k in edges]); ew = np.array(list(edges.values())); es_ = np.array([estr[k] for k in edges])
G = csr_matrix((np.r_[ew, ew], (np.r_[ea, eb], np.r_[eb, ea])), shape=(N, N))
ncomp, labels = connected_components(G, directed=False)
big = np.bincount(labels).argmax()
keep = labels == big
print(f"nodes {N}, edges {len(ew)}, excluded segs {excluded}, comps {ncomp}, main comp {keep.sum()} ({keep.mean():.1%})", file=sys.stderr)
# reindex to main component
newid = -np.ones(N, int); newid[keep] = np.arange(keep.sum())
m = keep[ea] & keep[eb]
ea, eb, ew, es_ = newid[ea[m]], newid[eb[m]], ew[m], es_[m]
xs, ys = xs[keep], ys[keep]; N = len(xs)
G = csr_matrix((np.r_[ew, ew], (np.r_[ea, eb], np.r_[eb, ea])), shape=(N, N))
tree = cKDTree(np.c_[xs, ys])
print(f"network km: {ew.sum()/1000:.0f}", file=sys.stderr)

def snap(pts):
    pts = np.asarray(pts)
    d, i = tree.query(pts)
    return i, d

# ---------------- POIs ----------------
def pts_of(feats, filt=lambda p: True):
    out = []
    for f in feats:
        if not f["geometry"]: continue
        p = f["properties"]
        if not filt(p): continue
        g = f["geometry"]
        c = g.get("coordinates") or []
        if g["type"] == "MultiPoint" and c: c = c[0]
        if len(c) >= 2 and c[0] is not None and 33 < c[0] < 36:
            out.append((proj(c[0], c[1]), p))
    return out

FOOD = {"חנות מכולת", "סופר מרקט", "מסחר במזון", "מסחר בפירות וירקות"}
biz = L("business")
cats = collections.OrderedDict()
def addr(p, s="shem_rechov", n="ms_bayit"):
    a = (p.get(s) or "").strip(); b = p.get(n)
    return f"{a} {b}".strip() if b not in (None, 0, "0") else a

cats["food"] = [(xy, {"n": p["shimush"].replace("סופר מרקט", "סופרמרקט"), "a": addr(p)}) for xy, p in pts_of(biz, lambda p: p["shimush"] in FOOD)]
cats["pharmacy"] = [(xy, {"n": (p.get("shem") or "בית מרקחת").strip(), "a": addr(p)}) for xy, p in pts_of(L("pharmacies"))]
cats["clinic"] = [(xy, {"n": f"{(p.get('t_kupa') or '').strip()} {(p.get('shem') or '').strip()}".strip(), "a": addr(p)}) for xy, p in pts_of(L("clinics"))]
cats["kinder"] = [(xy, {"n": (p.get("shem_mosad") or "גן ילדים").strip(), "a": addr(p, "shem_rechov", "ms_bait")}) for xy, p in pts_of(L("kindergartens"))]
cats["school"] = [(xy, {"n": (p.get("shem_mosad") or "").strip(), "a": addr(p, "shem_rechov", "ms_bait")}) for xy, p in pts_of(L("schools"), lambda p: p["t_shlav_chinuch"] == "יסודי")]
# parks: playgrounds (excluding school yards / traffic islands / dog runs) + green areas >= 2,000 m2, sampled along their edge
pk = [(xy, {"n": (p.get("shem_atar") or "גן משחקים").strip(), "a": (p.get("shem_sug_atar") or "").strip()}) for xy, p in pts_of(L("playgrounds"), lambda p: p["shem_sug_atar"] not in ("בית ספר", "אי תנועה", "פינת כלבים"))]
park_polys = []
for f in L("green_areas"):
    p = f["properties"]; t = (p.get("shem_gan_tazuga") or "").strip()
    if t in ("פס ירק",) or (p.get("ms_area") or 0) < 2000: continue
    g = shape(f["geometry"])
    polys = list(g.geoms) if isinstance(g, MultiPolygon) else [g]
    nm = (p.get("shem_gan") or t).strip()
    for poly in polys:
        ring = LineString([proj(x, y) for x, y in poly.exterior.coords])
        n = max(4, int(ring.length // 30))
        for k in range(n):
            q = ring.interpolate(k / n, normalized=True)
            pk.append(((q.x, q.y), {"n": nm, "a": t, "g": 1}))
cats["park"] = pk
cats["cafe"] = [(xy, {"n": "בית קפה / מסעדה", "a": addr(p)}) for xy, p in pts_of(biz, lambda p: p["shimush"] == "בתי קפה ומסעדות")]
HEAVY = [("רכבת ישראל · השלום", 34.793152, 32.073421), ("רכבת ישראל · האוניברסיטה", 34.804554, 32.103624),
         ("רכבת ישראל · סבידור מרכז", 34.798051, 32.083854), ("רכבת ישראל · ההגנה", 34.784765, 32.054103),
         ("רכבת ישראל · צומת חולון", 34.759712, 32.03541)]
heavy = [(proj(lo, la), {"n": n, "a": "רכבת כבדה", "l": "rail"}) for n, lo, la in HEAVY]
def stations(layer, line):
    return [(xy, {"n": p["station_name_HEB"].strip(), "a": f"קו {line}", "l": line}) for xy, p in pts_of(L(layer))]
red, purple, green = stations("red", "אדום"), stations("purple", "סגול"), stations("green", "ירוק")
cats["rail_now"] = heavy + red
cats["rail_future"] = heavy + red + purple + green
cats["shelter"] = [(xy, {"n": (p.get("t_sug") or "מקלט").strip(), "a": (p.get("Full_Address") or p.get("shem") or "").strip()}) for xy, p in pts_of(L("shelters"))]
for k, v in cats.items():
    print(k, len(v), file=sys.stderr)

# multi-source dijkstra with per-source offset (super source)
def multi(points):
    pts = np.array([xy for xy, _ in points])
    ni, nd = snap(pts)
    S = N
    best = {}
    for i, d in zip(ni, nd):
        if i not in best or d < best[i]: best[i] = d
    rows = np.r_[ea, eb, np.full(len(best), S)]
    cols = np.r_[eb, ea, np.array(list(best.keys()))]
    w = np.r_[ew, ew, np.array(list(best.values())) + 1e-6]
    G2 = csr_matrix((w, (rows, cols)), shape=(N + 1, N + 1))
    return dijkstra(G2, directed=True, indices=S)[:N], ni, nd

dist = {}
snaps = {}
for k, v in cats.items():
    dist[k], ni, nd = multi(v)
    snaps[k] = (ni, nd)

# ---------------- addresses + neighborhoods ----------------
hoods = []
for f in L("neighborhoods"):
    g = shape(f["geometry"])
    gp = shapely.transform(g, lambda c: np.c_[(c[:, 0] - LON0) * KX, (c[:, 1] - LAT0) * KY])
    hoods.append({"id": f["properties"]["ms_shchuna"], "name": f["properties"]["shem_shchuna"].strip(), "geom": gp})
A = L("addresses")
ax = np.array([proj(f["properties"]["lon"], f["properties"]["lat"]) for f in A])
ahood = np.full(len(A), 255, np.uint8)
for hi, h in enumerate(hoods):
    shapely.prepare(h["geom"])
    inside = shapely.contains_xy(h["geom"], ax[:, 0], ax[:, 1])
    ahood[inside & (ahood == 255)] = hi
a_node, a_off = snap(ax)
print("addresses", len(A), "no hood", int((ahood == 255).sum()), "snap>60m", int((a_off > 60).sum()), "median snap", float(np.median(a_off)), file=sys.stderr)

DAILY = ["food", "pharmacy", "clinic", "kinder", "school", "park", "cafe"]
amin = {k: (dist[k][a_node] + a_off) / WALK for k in cats}
basket = np.max(np.vstack([amin[k] for k in DAILY]), axis=0)
bottleneck = np.argmax(np.vstack([amin[k] for k in DAILY]), axis=0)

stats = {"n_addr": len(A), "network_km": round(float(ew.sum() / 1000), 1), "counts": {k: len(v) for k, v in cats.items()}}
def pct(mask): return round(float(mask.mean() * 100), 1)
stats["basket_median"] = round(float(np.median(basket)), 1)
stats["basket_le15"] = pct(basket <= 15); stats["basket_le10"] = pct(basket <= 10); stats["basket_le5"] = pct(basket <= 5)
stats["cat_le5"] = {k: pct(amin[k] <= 5) for k in cats}
stats["cat_le10"] = {k: pct(amin[k] <= 10) for k in cats}
stats["cat_median"] = {k: round(float(np.median(amin[k])), 1) for k in cats}
bn = collections.Counter(DAILY[i] for i in bottleneck)
stats["bottleneck"] = {k: round(v / len(A) * 100, 1) for k, v in bn.most_common()}
stats["rail_now_le10"] = pct(amin["rail_now"] <= 10); stats["rail_future_le10"] = pct(amin["rail_future"] <= 10)
stats["rail_now_le5"] = pct(amin["rail_now"] <= 5); stats["rail_future_le5"] = pct(amin["rail_future"] <= 5)
stats["shelter_le2"] = pct(amin["shelter"] <= 2); stats["shelter_le5"] = pct(amin["shelter"] <= 5)
hs = []
for hi, h in enumerate(hoods):
    m_ = ahood == hi
    if m_.sum() < 30: continue
    hs.append({"i": hi, "name": h["name"], "n": int(m_.sum()),
               "basket_med": round(float(np.median(basket[m_])), 1),
               "le15": pct(basket[m_] <= 15),
               "rail_now": pct(amin["rail_now"][m_] <= 10), "rail_future": pct(amin["rail_future"][m_] <= 10),
               "worst": collections.Counter(DAILY[i] for i in bottleneck[m_]).most_common(1)[0][0]})
hs.sort(key=lambda r: r["basket_med"])
stats["hoods"] = hs
json.dump(stats, open("out_stats.json", "w"), ensure_ascii=False, indent=1)
print(json.dumps({k: v for k, v in stats.items() if k != "hoods"}, ensure_ascii=False, indent=1))
print("BEST", [(h["name"], h["basket_med"], h["n"]) for h in hs[:6]])
print("WORST", [(h["name"], h["basket_med"], h["n"]) for h in hs[-8:]])
print("RAIL GAIN", sorted([(round(h["rail_future"] - h["rail_now"], 1), h["name"], h["rail_now"], h["rail_future"]) for h in hs], reverse=True)[:10])

# ---------------- export for the page ----------------
def b64(a): return base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
out = {"proj": {"lon0": LON0, "lat0": LAT0, "kx": KX, "ky": KY}, "walk": WALK, "daily": DAILY}
out["nodes"] = b64(np.c_[xs, ys].astype(np.float32).ravel())
out["edges"] = b64(np.c_[ea, eb].astype(np.int32).ravel())
out["ew"] = b64(ew.astype(np.float32))
out["e_street"] = b64(es_.astype(np.uint16)); out["snames"] = snames
# POIs: per category x,y (float32), snapped node, offset, names
pois = {}
for k, v in cats.items():
    ni, nd = snaps[k]
    pois[k] = {"xy": b64(np.array([xy for xy, _ in v], np.float32).ravel()), "node": b64(ni.astype(np.int32)), "off": b64(nd.astype(np.float32)),
               "n": [p["n"] for _, p in v], "a": [p["a"] for _, p in v], "l": [p.get("l", "") for _, p in v], "g": [p.get("g", 0) for _, p in v]}
out["pois"] = pois
# addresses
streets_names = sorted(set(f["properties"]["t_rechov"].strip() for f in A))
sidx = {s: i for i, s in enumerate(streets_names)}
out["anames"] = streets_names
out["a_street"] = b64(np.array([sidx[f["properties"]["t_rechov"].strip()] for f in A], np.uint16))
out["a_num"] = b64(np.array([f["properties"]["ms_bayit"] or 0 for f in A], np.uint16))
out["a_ent"] = "".join(((f["properties"]["knisa"] or " ").strip() or " ")[0] for f in A)
out["a_xy"] = b64(ax.astype(np.float32).ravel())
out["a_node"] = b64(a_node.astype(np.int32)); out["a_off"] = b64(a_off.astype(np.float32)); out["a_hood"] = b64(ahood)
# neighborhoods geometry (simplified)
def ring_list(g, tol):
    g = g.simplify(tol)
    polys = list(g.geoms) if isinstance(g, MultiPolygon) else [g]
    return [np.round(np.array(p.exterior.coords), 1).ravel().tolist() for p in polys if not p.is_empty]
out["hoods"] = [{"name": h["name"], "rings": ring_list(h["geom"], 4)} for h in hoods]
json.dump(out, open("out_core.json", "w"), ensure_ascii=False, separators=(",", ":"))
print("core bytes", len(json.dumps(out, ensure_ascii=False, separators=(",", ":"))), file=sys.stderr)
