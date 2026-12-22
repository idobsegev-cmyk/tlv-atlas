"""Daytime road noise on the sidewalk (L_Aeq 06:00–20:00, dB) for every street edge.
Traffic: scripts/noise_traffic.py (real counts 2015–2026 + a model learned from them). Emission: CNOSSOS-EU 2020 (noise_phys.py).
Propagation: point sources every 10 m on every car street and on Ayalon, spherical spreading over hard ground, screening by the city's
building footprints (2 m raster), facade reflections in the receiver's own street. No rail of any kind (Ido, 20.12.2026).
Writes noise/out/noise.npz (db, db_cv, own, blocked) and prints checks against the municipal 2005–07 map."""
import json, math, base64, subprocess, sys, collections
import numpy as np, cv2, shapely
from shapely.geometry import shape
sys.path.insert(0, "scripts")
from noise_phys import lw_line
R = "/home/claude/noise/"; dec = lambda s, t: np.frombuffer(base64.b64decode(s), dtype=t)
C = json.load(open("out_core.json")); X = json.load(open("out_extra.json")); Z = np.load(R + "out/traffic.npz")
NXY = dec(C["nodes"], np.float32).reshape(-1, 2).astype(float); E = dec(C["edges"], np.int32).reshape(-1, 2); EW = dec(C["ew"], np.float32).astype(float); M = len(E)
A_, B_ = NXY[E[:, 0]], NXY[E[:, 1]]; U = (B_ - A_) / np.maximum(EW, 1e-6)[:, None]; NR = np.c_[-U[:, 1], U[:, 0]]
LON0, LAT0 = 34.7818, 32.0853; KX = 111320 * math.cos(math.radians(LAT0)); KY = 110574
CAR, MAIN, ROAD, BLV, CORR = (Z[k] for k in ("car", "main", "road", "blv", "corr"))
SPD = np.where(ROAD, 40, np.where(BLV, 35, 28)).astype(float)
def emission(vol):
    light = vol * (1 - Z["trk"]); h = 14.0
    q = {"car": light * (1 - Z["mot"]) / h, "moto": light * Z["mot"] / h, "bus": Z["bus"] / h, "truck": vol * Z["trk"] * .8 / h, "heavy": vol * Z["trk"] * .2 / h}
    return np.where(CAR & (vol > 0), lw_line(q, SPD), -99)
# ---- building raster
cell = 2.0; x0, y0 = NXY.min(0) - 700; W, H = (((NXY.max(0) + 700) - (x0, y0)) / cell).astype(int) + 1
mask = np.zeros((H, W), np.uint8)
for f in json.load(open("raw/buildings.geojson"))["features"]:
    g = f.get("geometry")
    if not g: continue
    for p in (g["coordinates"] if g["type"] == "MultiPolygon" else [g["coordinates"]]):
        rs = [np.round(((np.c_[(np.array(r)[:, 0] - LON0) * KX, (np.array(r)[:, 1] - LAT0) * KY]) - (x0, y0)) / cell - .5).astype(np.int32) for r in p]
        cv2.fillPoly(mask, rs, 1)
print("raster", W, H, "built share", round(float(mask.mean()), 3))
# ---- receivers: both sidewalks, every ~30 m, 2.5 m from the building line (car-free streets and paths: the middle)
rx, re = [], []
off = np.where(np.isnan(CORR), np.where(MAIN, 12.0, 6.0), np.clip(CORR / 2 - 2.5, 3.5, 22.0)); off = np.where(CAR, off, 0.0)
for i in range(M):
    n = max(1, int(round(EW[i] / 30)))
    for t in (np.arange(n) + .5) / n:
        p = A_[i] + (B_[i] - A_[i]) * t
        for s in ((1, -1) if off[i] > 0 else (0,)):
            o = off[i]; q = p + NR[i] * s * o
            while o > 2 and mask[int((q[1] - y0) / cell), int((q[0] - x0) / cell)]: o -= 1.5; q = p + NR[i] * s * o
            rx.append(q); re.append(i)
rx = np.array(rx); re = np.array(re)
canyon = np.where(np.isnan(CORR), 1.0, np.where(CORR <= 40, 3.0, 2.0))[re]
def sources(lw, ay=True, loss=0.0):
    S = []; 
    for i in np.nonzero(lw > 0)[0]:
        n = max(1, int(round(EW[i] / 10))); t = (np.arange(n) + .5) / n
        S.append(np.c_[A_[i] + (B_[i] - A_[i]) * t[:, None], np.full(n, lw[i] + 10 * math.log10(max(EW[i], 1) / n)), np.full(n, 350.0 if lw[i] > 78 else 180.0), np.zeros(n)])
    if ay:
        import pandas as pd, zipfile, io
        from pyproj import Transformer
        z = zipfile.ZipFile(R + "dl/ay21.zip"); d = pd.read_csv(io.BytesIO(z.read("AyalonCounts2021.csv")), encoding_errors="replace", low_memory=False); l = pd.read_csv(io.BytesIO(z.read("AyalonCounts2021_locations.csv")), encoding_errors="replace")
        d["h"] = d.time.astype(str).str.split(":").str[0].astype(int); d = d[(d.counttype == "Section") & (d.h >= 6) & (d.h < 20) & d.daytype.isin([1, 2, 3, 4, 5])]
        v = d.groupby(["direction", d.locID.astype(str), "date"]).volume.sum().groupby(level=[0, 1]).mean(); tr = Transformer.from_crs(2039, 4326, always_xy=True); ly = {}
        l["num"] = l.num.astype(str)
        for dr in "NS":
            q = l[(l.dir == dr) & l.num.isin(v[dr].index)]; lon, lat = tr.transform(q.Xcoord.values, q.Ycoord.values); o = np.argsort(lat); ly[dr] = ((lat[o] - LAT0) * KY, v[dr].reindex(q.num.values).values[o])
        for dl in np.load(R + "out/ayalon.npy", allow_pickle=True):
            dl = np.asarray(dl, float)
            for a, b in zip(dl[:-1], dl[1:]):
                ln = np.linalg.norm(b - a); n = max(1, int(round(ln / 15))); t = (np.arange(n) + .5) / n; p = a + (b - a) * t[:, None]
                # the layer draws each carriageway on its own line: half of the two directions' total on each
                vol = (np.interp(p[:, 1], *ly["N"]) + np.interp(p[:, 1], *ly["S"])) / 2
                lwa = lw_line({"car": vol * .87 / 14, "moto": vol * .08 / 14, "bus": vol * .02 / 14, "truck": vol * .02 / 14, "heavy": vol * .01 / 14}, np.full(n, 80))
                S.append(np.c_[p, lwa + 10 * np.log10(ln / n), np.full(n, 650.0), np.full(n, loss)])
    return np.vstack(S)
def run(S, A0=12.0, A1=.35, AM=22.0, rcv=None):
    r = rx if rcv is None else rcv; c = canyon if rcv is None else np.zeros(len(r))
    with open("/tmp/prop.in", "wb") as f:
        np.array([W, H, len(r), len(S)], np.int32).tofile(f); np.array([x0, y0, cell, A0, A1, AM], float).tofile(f); mask.tofile(f)
        for v in (r[:, 0], r[:, 1], c, S[:, 0], S[:, 1], S[:, 2], S[:, 3], S[:, 4]): np.ascontiguousarray(v, dtype=float).tofile(f)
    subprocess.run([R + "prop", "/tmp/prop.in", "/tmp/prop.out"], check=True); return np.fromfile("/tmp/prop.out", float)
def per_edge(en, floor=45.0):
    """average of the receivers' levels (dB) along the edge; city background 45 dB added"""
    l = 10 * np.log10(en + 10 ** (floor / 10)); return np.bincount(re, weights=l, minlength=M) / np.bincount(re, minlength=M)
if __name__ == "__main__":
    import time; t0 = time.time()
    lw = emission(Z["vol"]); lwc = emission(Z["vcv"]); print("receivers", len(rx), "| edges with cars", int((lw > 0).sum()))
    EN = dec(X["edge_noise"], np.uint8); old = np.array([np.nan, 52.5, 57.5, 62.5, 67.5, 72.5, 77.5])[EN]
    street = run(sources(lw, ay=False)); print("streets", round(time.time() - t0), "s"); ayS = sources(np.full(M, -99.0), ay=True); ayalon = run(ayS)
    np.savez(R + "out/prop_tmp.npz", street=street, ayalon=ayalon)
    from scipy.stats import spearmanr
    for loss in (0, 5, 8, 12):
        db = per_edge(street + ayalon * 10 ** (-loss / 10)); near = (per_edge(ayalon) > 55); quiet = np.where(CAR, lw, 0) < 74
        ok = ~np.isnan(old) & near & quiet; print("Ayalon loss", loss, "dB: near Ayalon, quiet streets: mean new − old", round(float((db - old)[ok].mean()), 1), "Spearman", round(float(spearmanr(db[ok], old[ok])[0]), 3), int(ok.sum()))
    print(round(time.time() - t0), "s")
