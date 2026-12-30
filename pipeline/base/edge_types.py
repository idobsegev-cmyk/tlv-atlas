"""Per-edge street type from the municipal streets layer (t_sug): boulevard (שדרות), square (כיכר), footpath (שביל, טיילת, משעול) and
stairs or plaza (מדרגות, רחבה: walking only, kept apart from footpath so the lens scores do not change);
and one-way traffic (k_kivun 1 or 2: checked against the city's one-way arrow layer, 636, which marks 99% of that length).
Edges were cut from the same layer, so each edge midpoint lies on one feature line; take the nearest feature with the same name."""
import json, base64, numpy as np, math
from scipy.spatial import cKDTree
C = json.load(open("out_core.json")); P = C["proj"]
d = lambda s, t: np.frombuffer(base64.b64decode(s), dtype=t)
NXY = d(C["nodes"], np.float32).reshape(-1, 2); E = d(C["edges"], np.int32).reshape(-1, 2); ES = d(C["e_street"], np.uint16); SN = C["snames"]
MID = (NXY[E[:, 0]] + NXY[E[:, 1]]) / 2
pts, typ, nm, kv = [], [], [], []
for f in json.load(open("raw/streets.geojson"))["features"]:
    g = f["geometry"]; p = f["properties"]
    if not g: continue
    lines = g["coordinates"] if g["type"] == "MultiLineString" else [g["coordinates"]]
    for ln in lines:
        a = np.array([[(x - P["lon0"]) * P["kx"], (y - P["lat0"]) * P["ky"]] for x, y, *_ in ln])
        for i in range(len(a) - 1):
            L = np.hypot(*(a[i + 1] - a[i])); n = max(1, int(L // 4))
            for t in np.linspace(0, 1, n + 1):
                pts.append(a[i] + t * (a[i + 1] - a[i])); typ.append(p["t_sug"]); nm.append((p["t_rechov"] or "").strip()); kv.append(p.get("k_kivun"))
pts = np.array(pts); tree = cKDTree(pts)
dd, ii = tree.query(MID, k=6)
blvd = np.zeros(len(E), np.uint8); sq = np.zeros(len(E), np.uint8); fp = np.zeros(len(E), np.uint8); ow = np.zeros(len(E), np.uint8); st = np.zeros(len(E), np.uint8); miss = 0
for e in range(len(E)):
    hit = None
    for dist, j in zip(dd[e], ii[e]):
        if dist > 6: break
        if nm[j] == SN[ES[e]]: hit = j; break
    if hit is None: hit = ii[e][0] if dd[e][0] <= 3 else None
    if hit is None: miss += 1; continue
    if kv[hit] in (1, 2): ow[e] = 1
    if typ[hit] == "שדרות": blvd[e] = 1
    elif typ[hit] == "כיכר": sq[e] = 1
    elif typ[hit] in ("שביל", "טיילת", "משעול"): fp[e] = 1
    elif typ[hit] in ("מדרגות", "רחבה"): st[e] = 1
V = json.load(open("out_v3.json"))
b64 = lambda a: base64.b64encode(a.tobytes()).decode()
V["edge_type"] = b64((blvd | (sq << 1) | (fp << 2) | (ow << 3) | (st << 4)).astype(np.uint8))  # bit 1 boulevard, 2 square, 4 footpath, 8 one-way, 16 stairs/plaza
json.dump(V, open("out_v3.json", "w"), separators=(",", ":"), ensure_ascii=False)
print("edges", len(E), "boulevard", int(blvd.sum()), "square", int(sq.sum()), "footpath", int(fp.sum()), "stairs/plaza", int(st.sum()), "one-way", int(ow.sum()), "unmatched", miss)
for s in ("רוטשילד", "המדינה", "בן גוריון", "דיזנגוף"):
    ids = [i for i, n in enumerate(SN) if n == s]
    if ids: m = ES == ids[0]; print(s, int(m.sum()), "blvd", int(blvd[m].sum()), "sq", int(sq[m].sum()))
