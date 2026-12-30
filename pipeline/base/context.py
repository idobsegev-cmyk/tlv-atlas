"""Map context around the city: the sea and the outlines of the neighbouring municipalities -> out_ctx.json.
Neighbours: github.com/idoivri/israel-municipalities-polygons (GeoJSON, last commit 2016-07-06) — an outline only, clipped so it never
overlaps the city's own boundary (raw/boundary.geojson). Sea: what lies west of the land, i.e. the part of the frame that is neither
Tel Aviv-Yafo nor a neighbour and touches the frame's western edge. Beaches sit inside the city boundary, so the sea starts where it ends."""
import json, math, os, base64, numpy as np, shapely
from shapely.geometry import shape, box
R = "raw/municipalities"
LON0, LAT0 = 34.7818, 32.0853
KX = 111320.0 * math.cos(math.radians(LAT0)); KY = 110574.0
T = lambda g: shapely.transform(g, lambda c: np.c_[(c[:, 0] - LON0) * KX, (c[:, 1] - LAT0) * KY])
b64 = lambda a: base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
def load(p):
    d = json.load(open(p)); fs = d["features"] if "features" in d else [d]
    return shapely.union_all([shapely.make_valid(shape(f["geometry"])) for f in fs if f.get("geometry")])
city = T(load("raw/boundary.geojson"))
x0, y0, x1, y1 = city.bounds; FR = box(x0 - 9000, y0 - 7000, x1 + 7000, y1 + 7000)
NAMES = {"ramat_gan": "רמת גן", "givatayim": "גבעתיים", "bnei_brak": "בני ברק", "holon": "חולון", "bat_yam": "בת ים", "hertseliya": "הרצליה",
         "ramat_hasharon": "רמת השרון", "azor": "אזור", "kiryat_ono": "קריית אונו", "or_yehuda": "אור יהודה", "petah_tikva": "פתח תקווה",
         "givaat_shmuel": "גבעת שמואל", "rishon_lezion": "ראשון לציון"}
neigh = []; land = [city]
for d in sorted(os.listdir(R)):
    p = os.path.join(R, d, d + ".geojson")
    if not os.path.exists(p) or d == "tel_aviv_yafo": continue
    g = T(load(p))
    if not g.intersects(FR): continue
    land.append(g.intersection(FR))
    if d in NAMES:
        o = g.difference(city.buffer(15)).intersection(FR)
        if o.area > 2e5: neigh.append((NAMES[d], o))
land = shapely.union_all(land)
rest = FR.difference(land.buffer(30).buffer(-30))
parts = list(rest.geoms) if hasattr(rest, "geoms") else [rest]
west = FR.bounds[0]
sea = shapely.union_all([q for q in parts if q.bounds[0] <= west + 1]).difference(city)
def pack(geoms, tol):
    cnt, xy = [], []
    for g in geoms:
        for p in (g.geoms if hasattr(g, "geoms") else [g]):
            if p.is_empty or p.geom_type != "Polygon" or p.area < 5e4: continue
            c = np.round(np.asarray(p.simplify(tol).exterior.coords)[:-1]).astype(np.int16)
            if len(c) >= 3: cnt.append(len(c)); xy.append(c.ravel())
    return {"cnt": b64(np.array(cnt, np.uint16)), "xy": b64(np.concatenate(xy)), "ex": None, "n": len(cnt)}
labels = []
for n, g in neigh:
    q = g.intersection(box(x0 - 2500, y0 - 2500, x1 + 2500, y1 + 2500))
    if q.is_empty: continue
    pt = shapely.point_on_surface(max(q.geoms, key=lambda a: a.area) if hasattr(q, "geoms") else q)
    labels.append({"n": n, "x": round(pt.x), "y": round(pt.y)})
out = {"sea": pack([sea], 10), "neigh": pack([g for _, g in neigh], 12), "labels": labels,
       "src": "github.com/idoivri/israel-municipalities-polygons (2016)"}
json.dump(out, open("out_ctx.json", "w"), separators=(",", ":"), ensure_ascii=False)
print("sea km2", round(sea.area / 1e6, 1), "| neighbours", [(n, round(g.area / 1e6, 1)) for n, g in neigh], "| labels", labels)
