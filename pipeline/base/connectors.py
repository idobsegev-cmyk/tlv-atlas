"""Gardens that connect streets: public gardens through which a walk between two streets is clearly shorter than around them.

Gardens: municipal layer 551 (שטחים ירוקים וגנים ציבוריים), kinds גן, גינה and חורשה only; green strips (פס ירק), beaches,
playgrounds and temporary groves are left out. Pieces of one name within 8 m are one garden; at least 500 m².
A garden "connects" when two street points on its edge (network nodes within 20 m of it, with a street outside the garden) are
≥ 30 m apart, the straight line between them stays inside the garden, and walking around on the streets (paths inside the garden
removed) is ≥ 60 m longer and ≥ 1.4 times the straight line. The best such pair is kept. Fences and opening hours are not in any
open layer, so a garden that locks at night still counts.
Bike: the same garden counts for bikes when ≥ 30 m of a municipal bike path (layer 577) runs inside it.
Walking-only edges (per edge, for the map): footpath / promenade / lane, stairs or plaza in the municipal streets layer; a fully car-free
street (walk_streets); or an edge with garden on both sides (5 m to the left and right) that is not a main road, carries no bus and is
not marked one-way, or a "street" whose name starts with פארק on the same terms — the streets layer types some park paths as "רחוב" (פארק המסילה), so the garden polygons are the better test.
Output: out_conn.json — gardens: list of {n, t, a, save, d, net, p:[x1,y1,x2,y2], s:[street1, street2], bike, gi, r:[flat rings]};
walkonly: per-edge u8 (1 = walking only)."""
import json, math, base64, collections, sys, time
import numpy as np
from scipy.spatial import cKDTree
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import dijkstra, connected_components
import shapely
from shapely.geometry import shape, Polygon, LineString, Point
from shapely.ops import unary_union

t0 = time.time()
def log(*a): print(f"[{time.time()-t0:5.1f}s]", *a, file=sys.stderr, flush=True)
LON0, LAT0 = 34.7818, 32.0853
KX = 111320.0 * math.cos(math.radians(LAT0)); KY = 110574.0
def PT(c): c = np.asarray(c, float); return np.c_[(c[:, 0] - LON0) * KX, (c[:, 1] - LAT0) * KY]
def L(n): return json.load(open(f"raw/{n}.geojson"))["features"]
dec = lambda s, t: np.frombuffer(base64.b64decode(s), dtype=t)

C = json.load(open("out_core.json")); V3 = json.load(open("out_v3.json")); LB = json.load(open("out_lbl.json"))
NXY = dec(C["nodes"], np.float32).reshape(-1, 2).astype(float)
E = dec(C["edges"], np.int32).reshape(-1, 2); EW = dec(C["ew"], np.float32).astype(float)
ES = dec(C["e_street"], np.uint16); SN = C["snames"]; N, M = len(NXY), len(E)
ETYPE = dec(V3["edge_type"], np.uint8); EPED = dec(V3["edge_ped"], np.uint8)
MID = (NXY[E[:, 0]] + NXY[E[:, 1]]) / 2
X = json.load(open("out_extra.json"))
ROADEDGE = np.zeros(M, bool)
for r in X["roads"]: ROADEDGE[dec(r["sum"]["edges"], np.int32)] = True
EBUSP = dec(json.load(open("out_more.json"))["gtfs"]["edge_peak"], np.uint16)
WALKONLY = ((ETYPE & 4) > 0) | ((ETYPE & 16) > 0) | (EPED == 1)
inc = [[] for _ in range(N)]
for e, (a, b) in enumerate(E): inc[a].append(e); inc[b].append(e)
ntree = cKDTree(NXY)

KINDS = {"1": "גן", "3": "גינה", "4": "חורשה"}
pieces = collections.defaultdict(list)
for f in L("green_areas"):
    p = f["properties"]; g = f.get("geometry")
    if not g or str(p.get("sug_gan")) not in KINDS: continue
    s_ = shape(g); parts = [s_] if s_.geom_type == "Polygon" else list(s_.geoms)
    loc = [Polygon(PT(np.asarray(q.exterior.coords)[:, :2]), [PT(np.asarray(h.coords)[:, :2]) for h in q.interiors]).buffer(0) for q in parts]
    nm = (p.get("shem_gan") or "").strip()
    pieces[nm or f"_{len(pieces)}"].append((unary_union(loc), KINDS[str(p["sug_gan"])]))
GA = []
for nm, ps in pieces.items():
    merged = unary_union([q.buffer(8) for q, _ in ps]); groups = [merged] if merged.geom_type == "Polygon" else list(merged.geoms)
    for grp in groups:
        mem = [(q, t) for q, t in ps if q.intersects(grp)]
        poly = unary_union([q for q, _ in mem]).buffer(0)
        if poly.area < 500: continue
        kinds = collections.Counter(t for _, t in mem)
        GA.append({"n": "" if nm.startswith("_") else nm, "t": kinds.most_common(1)[0][0], "g": poly})
log("gardens (גן / גינה / חורשה, grouped by name) ≥ 500 m²:", len(GA))
# extra parks (out_parks_extra.json, built in the session of 20 Dec 2026): land-use parcels typed public open space / park
# (layer 514) that layer 551 does not cover, kept only where ≥ 60% of the parcel is park green on Google Maps at zoom 17
# (Google used to check, never for geometry). A piece touching a 551 garden joins it; the rest are gardens of their own.
import os
if os.path.exists("out_parks_extra.json"):
    EXTRA = json.load(open("out_parks_extra.json")); joined = new = 0
    for o in EXTRA:
        q = shape(o["geom"]).buffer(0)
        hit = [k for k, G_ in enumerate(GA) if G_["g"].distance(q) < 2]
        if hit:
            k = max(hit, key=lambda k: GA[k]["g"].area); GA[k]["g"] = unary_union([GA[k]["g"], q]).buffer(0); joined += 1
        else:
            GA.append({"n": o["nat"], "t": "פארק" if (o["t"] == "פארק" or o["nat"].startswith("פארק")) else "שטח ציבורי פתוח", "g": q, "x": 1}); new += 1
    log("extra parks (land use + Google check):", len(EXTRA), "| joined to a 551 garden:", joined, "| new gardens:", new)
# green on both sides: points 5 m to the left and right of the edge middle both fall in a garden (a path inside a park, or a path
# between two strips of one park like פארק המסילה); a street that only runs along a garden has green on one side
gtr = shapely.STRtree([q["g"].buffer(1) for q in GA])
dv = NXY[E[:, 1]] - NXY[E[:, 0]]; nv = np.c_[-dv[:, 1], dv[:, 0]] / np.maximum(np.hypot(dv[:, 0], dv[:, 1]), 1e-6)[:, None]
def ingarden(pts):
    out_ = np.zeros(len(pts), bool); ii = gtr.query(shapely.points(pts), predicate="within"); out_[ii[0]] = True; return out_
INGARDEN = ingarden(MID + 5 * nv) & ingarden(MID - 5 * nv)
busy = ROADEDGE | ((ETYPE & 8) > 0) | (EBUSP > 0)
PARKNAME = np.array([SN[i].startswith("פארק ") for i in range(len(SN))])[ES]   # a "street" named after a park (פארק המסילה)
PARKPATH = (INGARDEN | PARKNAME) & ~busy & ~WALKONLY
log("walking-only edges: streets layer / car-free", round(EW[WALKONLY].sum() / 1000, 1), "km + paths inside gardens", round(EW[PARKPATH].sum() / 1000, 1), "km")
WALKONLY = WALKONLY | PARKPATH

bikelines = []
for f in L("bike"):
    g = f.get("geometry")
    if not g: continue
    for ln in ([g["coordinates"]] if g["type"] == "LineString" else g["coordinates"]):
        if len(ln) >= 2: bikelines.append(LineString(PT(np.asarray(ln)[:, :2])))
btree = shapely.STRtree(bikelines)

def street_at(n, inside):
    """name of the longest named street edge at a node, outside the garden; walking-only edges last; numeric codes are not names"""
    best = None
    for e in inc[n]:
        nm = SN[ES[e]].strip()
        if inside[e] or not nm or nm.replace(" ", "").isdigit(): continue
        k = (0 if WALKONLY[e] else 1, EW[e])
        if best is None or k > best[0]: best = (k, nm)
    return best[1] if best else ""

mtree = cKDTree(MID); LIM = 2000.0; NEAR = 20.0   # a street centreline runs up to ~20 m from the garden edge (half the road and the sidewalk)
out = []
for gi, G in enumerate(GA):
    # an extra parcel standing alone (not touching a 551 garden) is drawn green but makes no shortcut unless it is a named
    # park: a public-open-space parcel can be a roadside strip or a slope with no path (checked: one along דרך נמיר)
    if G.get("x") and not G["n"].startswith("פארק"): continue
    poly = G["g"]; minx, miny, maxx, maxy = poly.bounds
    cx, cy = (minx + maxx) / 2, (miny + maxy) / 2; R = math.hypot(maxx - minx, maxy - miny) / 2 + 15
    inside_e = [e for e in mtree.query_ball_point([cx, cy], R) if poly.contains(Point(MID[e]))]
    inside = np.zeros(M, bool); inside[inside_e] = True
    cand = []
    for n in ntree.query_ball_point([cx, cy], R):
        if poly.distance(Point(NXY[n])) > NEAR: continue
        if not any(not inside[e] for e in inc[n]): continue
        cand.append(n)
    if len(cand) < 2: continue
    # thin to one point every 30 m around the edge, at most 30
    keep = []
    for n in sorted(cand, key=lambda n: (NXY[n][0], NXY[n][1])):
        if all(math.hypot(*(NXY[n] - NXY[k])) >= 30 for k in keep): keep.append(n)
    keep = keep[:30]
    if len(keep) < 2: continue
    # the street network without the garden's own paths; a touch point must stay on its main part (not the end of a garden path)
    ok = ~inside
    G_ = csr_matrix((np.r_[EW[ok], EW[ok]], (np.r_[E[ok, 0], E[ok, 1]], np.r_[E[ok, 1], E[ok, 0]])), shape=(N, N))
    _, lab_ = connected_components(G_, directed=False); main = np.bincount(lab_).argmax()
    keep = [n for n in keep if lab_[n] == main]
    if len(keep) < 2: continue
    D = dijkstra(G_, directed=True, indices=keep, limit=LIM)
    area = poly.buffer(NEAR + 2); best = None; names = {n: street_at(n, inside) for n in keep}
    for i in range(len(keep)):
        for j in range(i + 1, len(keep)):
            a, b = keep[i], keep[j]; st = math.hypot(*(NXY[a] - NXY[b])); net = D[i, b]
            if st < 30: continue
            if not np.isfinite(net): net = LIM   # the way around is longer than the limit: count it as the limit
            save = net - st
            if save < 60 or net < 1.4 * st: continue
            if not area.covers(LineString([NXY[a], NXY[b]])): continue
            k = (names[a] != names[b] and names[a] != "" and names[b] != "", save)   # a pair of two different named streets first
            if best is None or k > best[0]: best = (k, a, b, st, net)
    if not best: continue
    (_, save), a, b, st, net = best
    s1, s2 = names[a], names[b]
    inb = sum(poly.intersection(bikelines[k]).length for k in btree.query(poly))
    simp = poly.simplify(0.8)
    rings = []
    for q in ([simp] if simp.geom_type == "Polygon" else list(simp.geoms)):
        rings.append([round(float(v), 1) for xy in np.asarray(q.exterior.coords) for v in xy])
    # the label point of the same garden in the labels file (same name, inside or within 30 m)
    lab = -1
    for k, o in enumerate(LB["gardens"]):
        if G["n"] and o["n"] == G["n"] and poly.distance(Point(o["x"], o["y"])) <= 30: lab = k; break
    out.append({"n": G["n"], "t": G["t"], "a": round(poly.area), "save": round(save), "d": round(st), "net": round(net),
                "p": [round(float(v), 1) for v in (*NXY[a], *NXY[b])], "s": [s1, s2], "bike": int(inb >= 30), "gi": lab, "r": rings})
out.sort(key=lambda o: -o["save"])
log("connecting gardens:", len(out), "| for bikes too:", sum(o["bike"] for o in out), "| area", round(sum(o["a"] for o in out) / 10000, 1), "ha")
for o in out[:15]: log(f"  {o['n'] or '(ללא שם)'}: {o['s'][0]} ↔ {o['s'][1]}, through {o['d']} m vs around {o['net']} m (saves {o['save']} m){' · bike' if o['bike'] else ''}")
json.dump({"version": "conn-1", "gardens": out, "walkonly": base64.b64encode(WALKONLY.astype(np.uint8).tobytes()).decode(),
           "rule": {"min_area": 500, "near": NEAR, "min_through": 30, "min_save": 60, "min_ratio": 1.4, "bike_inside": 30, "kinds": list(KINDS.values())}},
          open("out_conn.json", "w"), separators=(",", ":"), ensure_ascii=False)
log("wrote out_conn.json")
