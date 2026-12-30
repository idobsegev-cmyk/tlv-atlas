"""Water and missing parks for the basemap, added to conn.json (session of 20 Dec 2026).

Water: the municipal streams layer (504) without the sea feature (the sea is drawn from ctx.json): הירקון (east), הירקון ואילון
(the Yarkon west of the Ayalon mouth and the Ayalon channel south of it) and האגם (the Yarkon park lake). Rings with their holes,
for an even-odd fill. Checked against Google Maps at zoom 17 (share of the polygon that Google draws as water): the Yarkon in the
city 0.83, the lake 0.93, the eastern pieces 0.07–0.69 and the Ayalon channel 0.27 — the course matches, Google draws the
eastern Yarkon and the Ayalon as a thinner line than the municipal channel. Not in any municipal layer: the lake of פארק דרום
(בגין), so it is not drawn.

Parks: out_parks_extra.json (scripts/connectors.py reads it too) — land-use parcels (514) typed שטח ציבורי פתוח / פארק / שטחים
פתוחים / שטח לשימור משאבי טבע ונוף, minus what the green layer (551), beaches and streams already cover, at least 1,500 m², and
kept only where ≥ 60% of the parcel (holes excluded) is park green on Google Maps at zoom 17: 148 parcels, 80.1 ha. Google is used
to check, never for geometry. Plus בוסתן מוז״א: the museum parcel (514, migrash 2752 gush 6648) minus the convex hull of the
museum's buildings east of x = 1250 (layer 513) buffered 10 m — the western garden between דרך נמיר and the pavilions,
2.09 ha, 87% park green on Google. Tel Qasile and the tennis centre (parcel 2501, typed עתיקות) are left out: not verified open.
"""
import json, math, base64
import numpy as np
from shapely.geometry import shape, Polygon

LON0, LAT0 = 34.7818, 32.0853
KX = 111320.0 * math.cos(math.radians(LAT0)); KY = 110574.0
def loc(c): c = np.asarray(c, float)[:, :2]; return np.c_[(c[:, 0] - LON0) * KX, (c[:, 1] - LAT0) * KY]
b64 = lambda a: base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()

def pack(rings):
    cnt = [len(r) for r in rings]
    return {"cnt": b64(np.array(cnt, np.uint16)), "xy": b64(np.concatenate([np.asarray(r).ravel() for r in rings]).astype(np.int16)), "ex": None, "n": len(cnt)}

def ring(coords):
    c = np.round(np.asarray(coords)[:-1]).astype(np.int16)
    return c if len(c) >= 3 else None

# ---- water
W = []
for f in json.load(open("raw/streams.geojson"))["features"]:
    if f["properties"]["ms_mayim"] == 10: continue          # הים התיכון: drawn from ctx.json
    g = shape(f["geometry"]); parts = [g] if g.geom_type == "Polygon" else list(g.geoms)
    for p in parts:
        q = Polygon(loc(p.exterior.coords), [loc(h.coords) for h in p.interiors]).buffer(0).simplify(1.0)
        for qq in ([q] if q.geom_type == "Polygon" else list(q.geoms)):
            for rr in [qq.exterior, *qq.interiors]:
                r = ring(rr.coords)
                if r is not None: W.append(r)
# ---- parks
P = []; area = 0
for o in json.load(open("out_parks_extra.json")):
    g = shape(o["geom"]).buffer(0).simplify(1.5); area += g.area
    for p in ([g] if g.geom_type == "Polygon" else list(g.geoms)):
        if p.area < 30: continue
        r = ring(p.exterior.coords)
        if r is not None: P.append(r)
M = shape(json.load(open("raw/hand/bustan_local.json"))).buffer(0).simplify(1.0)
P.append(ring(M.exterior.coords)); pt = M.representative_point()
muza = {"x": round(pt.x), "y": round(pt.y), "n": "בוסתן מוז״א", "t": "גן", "a": round(M.area), "acc": 0, "muza": 1, "hrs": "פתוח \u20668:00–18:00\u2069",
        "tiles": [[f"{round(M.area):,}", "מ״ר", "החלק המערבי של מגרש מוזיאון ארץ ישראל, בין דרך נמיר לביתני המוזיאון: המגרש לפי שכבת ייעודי הקרקע, בניכוי מבני המוזיאון. הבוסתן כולו מתוכנן ל-90 דונם; תל קסילה ומרכז הטניס שמדרום לא סומנו, כי לא וידאתי שהם פתוחים."],
                  ["18:00", "שעת סגירה", "פתוח מ-8:00 עד 18:00, לפי כלכליסט וטיים אאוט (2023). כניסה חופשית, בלי כרטיס למוזיאון, דרך חמישה שערים בדרך נמיר, בשדרות רוקח וברחוב חיים לבנון. מיקום השערים לא ידוע לי, ולכן הבוסתן לא נספר כקיצור הליכה."]],
        "src": "מקורות: שכבת ייעודי הקרקע ושכבת המבנים, עיריית תל אביב-יפו; שעות וכניסה: כלכליסט וטיים אאוט (2023); תושבים: אומדן לפי אזורים סטטיסטיים 2022."}

C = json.load(open("out_conn.json"))
C["version"] = "conn-2"; C["water"] = pack(W); C["parks"] = pack(P); C["muza"] = muza
C["rule"]["extra_parks"] = {"n": 148, "ha": round(area / 10000, 1), "google_min": 0.6}
json.dump(C, open("out_conn.json", "w"), separators=(",", ":"), ensure_ascii=False)
print("water rings", len(W), "| park rings", len(P), "| parks ha", round(area / 10000, 1), "| bustan m²", round(M.area))
