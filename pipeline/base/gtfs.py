"""Official MOT GTFS (feed of 17.12.2026) -> scheduled buses per street segment, per stop, per rail/LRT station.
Service day analysed: Tuesday 22.12.2026."""
import json, math, base64, sys, time, collections
import numpy as np, pandas as pd, shapely
from scipy.spatial import cKDTree
from shapely.geometry import shape, LineString
t0 = time.time()
def log(*a): print(f"[{time.time()-t0:5.1f}s]", *a, file=sys.stderr, flush=True)
DAY, DOW = 20261222, "tuesday"
LON0, LAT0 = 34.7818, 32.0853
KX = 111320.0 * math.cos(math.radians(LAT0)); KY = 110574.0
G = "gtfs/"
b64 = lambda a: base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
dec = lambda s, t: np.frombuffer(base64.b64decode(s), dtype=t)
core = json.load(open("out_core.json"))
NXY = dec(core["nodes"], np.float32).reshape(-1, 2).astype(float)
E = dec(core["edges"], np.int32).reshape(-1, 2); M = len(E)
A, B = NXY[E[:, 0]], NXY[E[:, 1]]; MID = (A + B) / 2
EDIR = (B - A) / np.maximum(np.linalg.norm(B - A, axis=1), 1e-6)[:, None]
etree = cKDTree(MID)
x0, y0 = NXY.min(0) - 300; x1, y1 = NXY.max(0) + 300

cal = pd.read_csv(G + "calendar.txt", encoding="utf-8-sig")
active = set(cal[(cal[DOW] == 1) & (cal.start_date <= DAY) & (cal.end_date >= DAY)].service_id)
routes = pd.read_csv(G + "routes.txt", encoding="utf-8-sig", usecols=["route_id", "agency_id", "route_short_name", "route_long_name", "route_type"])
agency = pd.read_csv(G + "agency.txt", encoding="utf-8-sig", usecols=["agency_id", "agency_name"])
routes = routes.merge(agency, on="agency_id", how="left")
trips = pd.read_csv(G + "trips.txt", encoding="utf-8-sig", usecols=["route_id", "service_id", "trip_id", "shape_id"])
trips = trips[trips.service_id.isin(active)].merge(routes, on="route_id")
log("active services", len(active), "trips on day", len(trips))

stops = pd.read_csv(G + "stops.txt", encoding="utf-8-sig", usecols=["stop_id", "stop_code", "stop_name", "stop_lat", "stop_lon", "location_type"])
stops["x"] = (stops.stop_lon - LON0) * KX; stops["y"] = (stops.stop_lat - LAT0) * KY
st_in = stops[(stops.x > x0) & (stops.x < x1) & (stops.y > y0) & (stops.y < y1)].copy()
log("stops in bbox", len(st_in))

# stop_times restricted to bbox stops and active trips
keep_trips = set(trips.trip_id); keep_stops = set(st_in.stop_id)
parts = []
for ch in pd.read_csv(G + "stop_times.txt", encoding="utf-8-sig", usecols=["trip_id", "arrival_time", "stop_id"], chunksize=4_000_000, dtype={"trip_id": str, "arrival_time": str}):
    ch = ch[ch.stop_id.isin(keep_stops)]
    ch = ch[ch.trip_id.isin(keep_trips)]
    parts.append(ch)
stt = pd.concat(parts); log("stop_times rows in bbox", len(stt))
stt["h"] = stt.arrival_time.str.slice(0, 2).astype(int)
stt = stt.merge(trips[["trip_id", "route_id", "route_short_name", "route_type", "agency_name", "shape_id"]], on="trip_id")
PEAK = (stt.h >= 7) & (stt.h < 9)

# ---------- per stop (bus) ----------
bus = stt[stt.route_type == 3]
g = bus.groupby("stop_id")
per_stop = pd.DataFrame({"day": g.trip_id.nunique(), "peak": bus[PEAK.loc[bus.index]].groupby("stop_id").trip_id.nunique(),
                         "routes": g.route_short_name.apply(lambda s: sorted(set(map(str, s)), key=lambda v: (len(v), v)))}).fillna({"peak": 0})
st_in = st_in.merge(per_stop, left_on="stop_id", right_index=True, how="left")
st_in["day"] = st_in.day.fillna(0).astype(int); st_in["peak"] = st_in.peak.fillna(0).astype(int)
log("bus stops with service", int((st_in.day > 0).sum()))

# ---------- rail / LRT stations ----------
rail = stt[stt.route_type.isin([0, 2])]
gr = rail.groupby("stop_id")
rail_stops = st_in[st_in.stop_id.isin(rail.stop_id.unique())].copy()
rail_stops["day"] = rail_stops.stop_id.map(gr.trip_id.nunique()).fillna(0).astype(int)
rail_stops["peak"] = rail_stops.stop_id.map(rail[PEAK.loc[rail.index]].groupby("stop_id").trip_id.nunique()).fillna(0).astype(int)
rail_stops["kind"] = rail_stops.stop_id.map(gr.route_type.first())
log("rail/LRT stops in bbox", len(rail_stops))

# ---------- buses per street segment via shapes ----------
bus_trips = trips[trips.route_type == 3]
# trips that actually stop inside the bbox
bt_in = set(bus.trip_id.unique())
bus_trips = bus_trips[bus_trips.trip_id.isin(bt_in)]
peak_trips = set(bus[PEAK.loc[bus.index]].trip_id.unique())
shp_day = bus_trips.groupby("shape_id").trip_id.nunique()
shp_peak = bus_trips[bus_trips.trip_id.isin(peak_trips)].groupby("shape_id").trip_id.nunique()
shp_routes = bus_trips.groupby("shape_id").route_short_name.first()
need = set(shp_day.index)
sp = []
for ch in pd.read_csv(G + "shapes.txt", encoding="utf-8-sig", chunksize=5_000_000):
    sp.append(ch[ch.shape_id.isin(need)])
sp = pd.concat(sp).sort_values(["shape_id", "shape_pt_sequence"]); log("shape points", len(sp))
edge_day = np.zeros(M, np.int32); edge_peak = np.zeros(M, np.int32)
edge_routes = collections.defaultdict(set)
for sid, df in sp.groupby("shape_id", sort=False):
    P = np.c_[(df.shape_pt_lon.values - LON0) * KX, (df.shape_pt_lat.values - LAT0) * KY]
    inb = (P[:, 0] > x0) & (P[:, 0] < x1) & (P[:, 1] > y0) & (P[:, 1] < y1)
    if inb.sum() < 2: continue
    # densify every 8 m
    seg = np.diff(P, axis=0); L = np.linalg.norm(seg, axis=1)
    pts, dirs = [], []
    for i in range(len(seg)):
        if not (inb[i] or inb[i + 1]) or L[i] == 0: continue
        n = max(1, int(L[i] // 8))
        tt = (np.arange(n) + 0.5) / n
        pts.append(P[i] + seg[i] * tt[:, None]); dirs.append(np.repeat((seg[i] / L[i])[None, :], n, axis=0))
    if not pts: continue
    pts = np.vstack(pts); dirs = np.vstack(dirs)
    d, idx = etree.query(pts, distance_upper_bound=14)
    ok = np.isfinite(d)
    ok[ok] &= np.abs((EDIR[idx[ok]] * dirs[ok]).sum(1)) > 0.75
    es = np.unique(idx[ok])
    edge_day[es] += int(shp_day[sid]); edge_peak[es] += int(shp_peak.get(sid, 0))
    for e in es: edge_routes[e].add(str(shp_routes[sid]))
log("edges with buses", int((edge_day > 0).sum()))

# ---------- bus lanes (municipal layer 611) ----------
import urllib.request, urllib.parse
q = urllib.parse.urlencode({"where": "1=1", "outFields": "*", "outSR": "4326", "f": "geojson"})
import os
if os.path.exists("raw/buslanes.geojson"): bl = json.load(open("raw/buslanes.geojson"))["features"]   # the saved copy: a rerun must not take a newer layer in silence
else:
    bl = json.load(urllib.request.urlopen("https://gisn.tel-aviv.gov.il/arcgis/rest/services/IView2/MapServer/611/query?" + q, timeout=120))["features"]
    json.dump({"type": "FeatureCollection", "features": bl}, open("raw/buslanes.geojson", "w"), ensure_ascii=False)
import sys as _s; _s.path.insert(0,"scripts"); from linematch import match_lines_to_edges
lines=[]
for f in bl:
    gg = shape(f["geometry"]); p = f["properties"]
    if (p.get("status") or "") not in ("פעיל", "קיים", ""): continue
    for ln in (gg.geoms if gg.geom_type == "MultiLineString" else [gg]):
        c = np.asarray(ln.coords)[:, :2]; lines.append(np.c_[(c[:, 0] - LON0) * KX, (c[:, 1] - LAT0) * KY])
hit, npts, nm = match_lines_to_edges(lines, A, B, perp=18.0)
edge_buslane = hit.astype(np.uint8)
log("bus lane features", len(bl), "lines", len(lines), "points matched", round(nm/npts*100,1), "% edges", int(edge_buslane.sum()), "km", round(float((np.linalg.norm(B - A, axis=1) * edge_buslane).sum() / 1000), 1))

# ---------- export ----------
sel = st_in[(st_in.day > 0) & (st_in.location_type == 0)]
stops_out = {"xy": b64(np.round(sel[["x", "y"]].values).astype(np.int16).ravel()), "n": sel.stop_name.str.strip().tolist(), "code": sel.stop_code.astype(int).tolist(),
             "day": sel.day.tolist(), "peak": sel.peak.tolist(), "routes": [",".join(r) if isinstance(r, list) else "" for r in sel.routes]}
rs = rail_stops
rail_out = [{"x": round(float(r.x)), "y": round(float(r.y)), "n": r.stop_name.strip(), "day": int(r.day), "peak": int(r.peak), "kind": int(r.kind)} for r in rs.itertuples()]
EW = np.linalg.norm(B - A, axis=1)
out = {"day": DAY, "feed": "2026-12-17", "edge_day": b64(np.minimum(edge_day, 65535).astype(np.uint16)), "edge_peak": b64(np.minimum(edge_peak, 65535).astype(np.uint16)),
       "edge_buslane": b64(edge_buslane), "stops": stops_out, "rail": rail_out,
       "summary": {"bus_stops": int(len(sel)), "edges_bus": int((edge_day > 0).sum()), "buslane_km": round(float((EW * edge_buslane).sum() / 1000), 1),
                   "busy_no_lane_km": round(float((EW * ((edge_peak >= 60) & (edge_buslane == 0))).sum() / 1000), 1)}}
json.dump(out, open("out_gtfs.json", "w"), ensure_ascii=False, separators=(",", ":"))
log("out", out["summary"])
print(sorted(set((r["n"], r["day"], r["kind"]) for r in rail_out))[:80])
print("peak per hour percentiles (edges w/ buses):", np.percentile(edge_peak[edge_day > 0] / 2, [50, 90, 99]))
