"""Projects, parking, destinations, GTFS merge -> out_more.json"""
import json, math, re, base64, collections, sys
import numpy as np, shapely
from shapely.geometry import shape, Polygon, MultiPolygon, LineString
from scipy.spatial import cKDTree
LON0, LAT0 = 34.7818, 32.0853
KX = 111320.0 * math.cos(math.radians(LAT0)); KY = 110574.0
PT = lambda c: np.c_[(c[:, 0] - LON0) * KX, (c[:, 1] - LAT0) * KY]
proj = lambda lo, la: ((lo - LON0) * KX, (la - LAT0) * KY)
L = lambda n: json.load(open(f"raw/{n}.geojson"))["features"]
b64 = lambda a: base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
dec = lambda s, t: np.frombuffer(base64.b64decode(s), dtype=t)
core = json.load(open("out_core.json"))
hoods = []
for f in L("neighborhoods"):
    g = shapely.transform(shape(f["geometry"]), PT); shapely.prepare(g); hoods.append(g)
def hood_of(xy):
    xy = np.asarray(xy, float).reshape(-1, 2); h = np.full(len(xy), 255, np.uint8)
    for i, g in enumerate(hoods):
        m = shapely.contains_xy(g, xy[:, 0], xy[:, 1]) & (h == 255); h[m] = i
    return h
def ms2ym(ms):
    if not ms: return ""
    import datetime
    try: d = datetime.datetime.utcfromtimestamp(ms / 1000); return f"{d.month:02d}/{d.year}"
    except Exception: return ""
def rings_of(geom, tol):
    g = shapely.transform(shape(geom), PT).simplify(tol)
    polys = list(g.geoms) if isinstance(g, MultiPolygon) else [g]
    return [np.round(np.asarray(p.exterior.coords)[:-1]).astype(int).ravel().tolist() for p in polys if not p.is_empty and len(p.exterior.coords) > 3]
def num(rx, s):
    m = re.search(rx, s or ""); return int(m.group(1)) if m else None
out = {}
# ---------- construction sites ----------
cs = []
for f in L("constr"):
    if not f["geometry"]: continue
    p = f["properties"]; g = shapely.transform(shape(f["geometry"]), PT); c = g.representative_point()
    t = p.get("tochen_bakasha") or ""
    cs.append({"x": round(c.x), "y": round(c.y), "r": rings_of(f["geometry"], 1.0), "st": (p.get("matzav_bniya") or "").strip(), "sv": (p.get("sivug") or "").strip(),
               "use": (p.get("shimush") or "").strip(" ,"), "start": ms2ym(p.get("tr_tchilat_avoda")), "units": num(r'כמות יח"ד מבוקשות:\s*(\d+)', t),
               "fl": num(r'כמות קומות מגורים:\s*(\d+)', t), "park": num(r'כמות מקומות חניה:\s*(\d+)', t), "tik": p.get("tik_tipul") or "", "typ": (p.get("sug_bakasha") or "").split(",")[0].strip()[:90]})
h = hood_of([(c["x"], c["y"]) for c in cs])
for c, hh in zip(cs, h): c["h"] = int(hh)
out["constr"] = cs
# ---------- permits pipeline ----------
STG = ["בתהליך היתר", "קיים היתר", "בבניה", "קיימת לפחות תעודת גמר אחת", "קיים אכלוס"]
pm = []
for f in L("permits"):
    if not f["geometry"]: continue
    p = f["properties"]; g = shapely.transform(shape(f["geometry"]), PT); c = g.representative_point()
    st = (p.get("building_stage") or "").strip()
    if st not in STG: continue
    u = p.get("url_hadmaya") or ""
    m = re.search(r"owstikid=(\d+)&owsdoctikbakashanummekuvenet=(\d+)", u)
    pm.append([round(c.x), round(c.y), STG.index(st), int(p.get("yechidot_diyur") or 0), (p.get("sug_bakasha") or "").strip()[:80], (p.get("koteret") or "").strip(),
               ms2ym(p.get("open_request")), ms2ym(p.get("permission_date")), 1 if (p.get("sw_tama_38") or "") == "כן" else 0, [m.group(1), m.group(2)] if m else (u or "")])
h = hood_of([(r[0], r[1]) for r in pm])
for r, hh in zip(pm, h): r.append(int(hh))
out["permits"] = {"stages": STG, "rows": pm, "url": "https://archive-binyan.tel-aviv.gov.il/pages/results.aspx?owstikid={0}&owsdoctikbakashanummekuvenet={1}&owsdocumenttype=%d7%94%d7%93%d7%9e%d7%99%d7%95%d7%aa"}
# ---------- plans in process (TABA) ----------
tb = []
for f in L("taba"):
    p = f["properties"]
    if (p.get("t_status_klali") or "") != "בתכנון" or not f["geometry"]: continue
    if (p.get("t_hekef") or "") == "כלל עירונית": continue
    g = shapely.transform(shape(f["geometry"]), PT); c = g.representative_point()
    tb.append({"x": round(c.x), "y": round(c.y), "r": rings_of(f["geometry"], 3.0), "n": (p.get("shem_taba") or "").strip(), "id": (p.get("taba") or "").strip(),
               "st": (p.get("t_status") or "").strip(), "dep": ms2ym(p.get("tr_hafkada")), "chg": ms2ym(p.get("tr_shinuy_status")), "area": round(p.get("ms_shetach_graphi") or 0),
               "aff": int(p.get("total_y_diyur_bar_hasaga") or 0), "url": p.get("url_documents") or "", "renew": int(p.get("sw_hitchadshut_ironit") or 0)})
h = hood_of([(t["x"], t["y"]) for t in tb])
for t, hh in zip(tb, h): t["h"] = int(hh)
out["taba"] = tb
# ---------- affordable housing ----------
af = []
for f in L("affordable"):
    g = f["geometry"]
    if not g or g["type"] != "Point": continue
    p = f["properties"]; x, y = proj(*g["coordinates"][:2])
    af.append({"x": round(x), "y": round(y), "n": (p.get("Project_Name") or "").strip(), "st": (p.get("Status") or "").strip(), "u": int(p.get("Number_of_Affordable_Units") or 0), "a": (p.get("Address") or "").strip(), "taba": str(p.get("Taba_Link") or "")})
out["afford"] = af
# ---------- road works ----------
rw = []
for f in L("roadworks"):
    if not f["geometry"]: continue
    p = f["properties"]; g = shapely.transform(shape(f["geometry"]), PT)
    lines = list(g.geoms) if g.geom_type == "MultiLineString" else [g]
    rw.append({"l": [np.round(np.asarray(ln.coords)[:, :2]).astype(int).ravel().tolist() for ln in lines], "a": (p.get("t_ktovet") or "").strip(), "w": (p.get("mahut_avoda") or "").strip(),
               "c": (p.get("tzimtzum_netivim") or "").strip(), "d0": p.get("date_start") or "", "d1": p.get("date_end") or "", "t": ((p.get("time_start") or "") + "–" + (p.get("time_end") or "")).strip("–"), "k": (p.get("kablan_name") or "").strip()})
out["roadworks"] = rw
# ---------- parking ----------
def pts(feats):
    for f in feats:
        g = f.get("geometry")
        if g and g["type"] == "Point" and g["coordinates"] and g["coordinates"][0]: yield proj(*g["coordinates"][:2]), f["properties"]
ah = [{"x": round(x), "y": round(y), "n": (p.get("shem") or "").strip(), "a": (p.get("ktovet") or "").strip(), "v": int(p.get("num_vehicles") or 0), "t": (p.get("sug_chenyon") or "").split(" - ")[0].strip()} for (x, y), p in pts(L("nightparking"))]
out["park_ahuzot"] = ah
pub = []
for (x, y), p in pts(L("publots")):
    d = p.get("description") or ""
    k = 1 if "תת קרקעי" in d or "מקורה" in d else (0 if "שטח פתוח" in d else 2)
    pub.append([round(x), round(y), k, int(p.get("num_vehicles") or 0), int(p.get("lot_area") or 0), (p.get("name") or "").strip()])
out["park_public"] = {"kinds": ["פתוח", "מקורה או תת-קרקעי", "בתשלום / אחר"], "rows": pub}
pv = []
for (x, y), p in pts(L("privparking")):
    pv.append([round(x), round(y), int(p.get("ms_koma") or 0), int(p.get("num_cley_rechev") or 0), ((p.get("shem_rechov") or "").strip() + " " + str(p.get("ms_bait") or "")).strip()])
h = hood_of([(r[0], r[1]) for r in pv])
out["park_private"] = {"xy": b64(np.array([[r[0], r[1]] for r in pv], np.int16).ravel()), "fl": b64(np.clip([r[2] for r in pv], -9, 9).astype(np.int8)), "v": b64(np.minimum([r[3] for r in pv], 65535).astype(np.uint16)), "h": b64(h), "a": [r[4] for r in pv]}
# ---------- destinations ----------
places = {p["shem"]: p for p in json.load(open("raw/places.json"))}
DEST = [("נמל יפו", "נמל יפו"), ("יפו העתיקה", "יפו העתיקה"), ("מגדל השעון - יפו", "מגדל השעון ביפו"), ("שוק הפשפשים", "שוק הפשפשים"), ("שוק הכרמל", "שוק הכרמל"),
        ("מדרחוב נחלת בנימין", "מדרחוב נחלת בנימין"), ("נווה צדק, ומרכז סוזן דלל", "נווה צדק ומרכז סוזן דלל"), ("מתחם התחנה", "מתחם התחנה"), ("שרונה", "שרונה"),
        ("נמל תל אביב", "נמל תל אביב"), ("כיכר רבין", "כיכר רבין"), ("כיכר דיזנגוף ופסל אגם", "כיכר דיזנגוף"), ("דיזנגוף סנטר", "דיזנגוף סנטר"), ("היכל התרבות", "היכל התרבות וכיכר הבימה"),
        ("מוזיאון תל אביב לאומנות", "מוזיאון תל אביב לאמנות"), ("מוזאון ארץ ישראל", "מוזיאון ארץ ישראל"), ("אנו – מוזיאון העם היהודי", "אנו – מוזיאון העם היהודי"),
        ("בית דיזנגוף היכל העצמאות", "היכל העצמאות"), ("כיכר ביאליק", "כיכר ביאליק"), ("פארק הירקון-גני יהושע", "פארק הירקון – גני יהושע"), ("חוף גורדון", "חוף גורדון"),
        ("חוף פרישמן", "חוף פרישמן"), ("מרכז עזריאלי-מגדלי השלום", "מרכז עזריאלי"), ("מרכז הירידים-גני התערוכה", "גני התערוכה"), ("אוניברסיטת תל אביב", "אוניברסיטת תל אביב"),
        ("שוק התקווה", "שוק התקווה"), ("פארק דרום-מנחם בגין", "פארק דרום"), ("גן מאיר", "גן מאיר"), ("אצטדיון בלומפילד", "אצטדיון בלומפילד"), ("היכל הספורט מנורה מבטחים יד אליהו", "היכל מנורה מבטחים")]
de = []
for src, disp in DEST:
    p = places.get(src)
    if not p or not p.get("lon"): print("missing", src, file=sys.stderr); continue
    x, y = proj(p["lon"], p["lat"]); de.append({"n": disp, "src": src, "x": round(x), "y": round(y), "lat": p["lat"], "lon": p["lon"]})
out["dest"] = de
# ---------- gtfs ----------
out["gtfs"] = json.load(open("out_gtfs.json"))
# ---------- bike path attributes per base bike line (same order as basemap pack_lines) ----------
bk = []
for f in L("bike"):
    g = f["geometry"]
    if not g: continue
    p = f["properties"]; gs = shape(g); parts = list(gs.geoms) if gs.geom_type == "MultiLineString" else [gs]
    for ln in parts:
        c = np.asarray(ln.coords)
        if len(c) < 2: continue
        bk.append([p.get("width"), (p.get("direction") or "").strip(), p.get("bitzua"), (p.get("shem_mikta") or "").strip(), (p.get("BIKE_FACILITY_CATEGORY") or "").strip(), round(p.get("ms_orech") or 0)])
out["bike_attr"] = bk
json.dump(out, open("out_more.json", "w"), ensure_ascii=False, separators=(",", ":"))
import os
print("constr", len(cs), "permits", len(pm), "taba", len(tb), "afford", len(af), "roadworks", len(rw), "ahuzot", len(ah), sum(a["v"] for a in ah), "public", len(pub), "private", len(pv), "dest", len(de), "bike", len(bk), "bytes", os.path.getsize("out_more.json"))
print(collections.Counter(c["st"] for c in cs).most_common(), collections.Counter(r[2] for r in pm))
