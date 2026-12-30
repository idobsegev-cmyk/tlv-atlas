"""Car traffic for every street edge, learned from real counts (scripts/noise_counts.py) — features from today's data only.
Prints grouped cross-validation (blocks of 600 m, and leave-one-junction-out for the street-interpolation step), writes noise/out/traffic.npz"""
import json, math, base64, collections, subprocess, sys
import numpy as np, pandas as pd
from scipy.spatial import cKDTree
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import dijkstra
from sklearn.ensemble import HistGradientBoostingRegressor, ExtraTreesRegressor
from sklearn.model_selection import GroupKFold
sys.path.insert(0, "scripts")
from noise_phys import lw_line
R = "noise/"
dec = lambda s, t: np.frombuffer(base64.b64decode(s), dtype=t)
C = json.load(open("out_core.json")); X = json.load(open("out_extra.json")); MO = json.load(open("out_more.json")); V3 = json.load(open("raw/noise/live_v3-2026-12-22.json")); LZ = json.load(open("raw/noise/live_lens-2026-12-22.json"))
NXY = dec(C["nodes"], np.float32).reshape(-1, 2).astype(float); E = dec(C["edges"], np.int32).reshape(-1, 2); EW = dec(C["ew"], np.float32).astype(float)
ES = dec(C["e_street"], np.uint16).astype(int); SN = C["snames"]; N, M = len(NXY), len(E); MID = (NXY[E[:, 0]] + NXY[E[:, 1]]) / 2
EPED = dec(V3["edge_ped"], np.uint8); ETYPE = dec(V3["edge_type"], np.uint8); EN = dec(X["edge_noise"], np.uint8)
ROAD = np.zeros(M, bool)
for r in X["roads"]: ROAD[dec(r["sum"]["edges"], np.int32)] = True
BLV = (ETYPE & 1) > 0; FOOT = (ETYPE & 4) > 0; ONEW = (ETYPE & 8) > 0
CORR = dec(LZ["corr_m"], np.uint8).astype(float); CORR[CORR == 0] = np.nan
BUSP = dec(MO["gtfs"]["edge_peak"], np.uint16).astype(float) / 2; BUSD = dec(MO["gtfs"]["edge_day"], np.uint16).astype(float); BLANE = dec(MO["gtfs"]["edge_buslane"], np.uint8)
CRASH = dec(LZ["cr_all"], np.uint8).astype(float)
deg = np.bincount(E.ravel(), minlength=N); CAR = ~((EPED == 1) | FOOT | ((ETYPE & 16) > 0))
# ---- streets as chains: length of the street name, share of it that is main road
slen = np.bincount(ES, weights=EW, minlength=len(SN)); SLEN = slen[ES]
sbus = np.zeros(len(SN)); np.maximum.at(sbus, ES, BUSP); SBUS = sbus[ES]
# ---- demand: residents and active businesses at nodes, plus gates where main roads leave the city and Ayalon interchanges
an = dec(C["a_node"], np.int32); pop = dec(X["a_pop"], np.float32 if len(base64.b64decode(X["a_pop"])) == 4 * len(an) else np.uint16).astype(float)
POPN = np.bincount(an, weights=pop, minlength=N); ACTN = np.zeros(N)
bz = dec(X["biz_xy"], np.int16).reshape(-1, 2).astype(float); tr = cKDTree(NXY); d_, ix = tr.query(bz); np.add.at(ACTN, ix, 1.0)
print("population", round(POPN.sum()), "| businesses", int(ACTN.sum()))
base = json.load(open("out_base.json"))["roads"]; cnt = dec(base["cnt"], np.uint16); rxy = dec(base["xy"], np.int16).reshape(-1, 2).astype(float)
sf = json.load(open("raw/streets.geojson"))["features"]; LON0, LAT0 = 34.7818, 32.0853; KX = 111320 * math.cos(math.radians(LAT0)); KY = 110574
ay = []
for f in sf:
    if f["properties"]["t_sug"] == "כביש" and "אילון" in (f["properties"]["t_rechov"] or ""):
        g = f["geometry"]; ps = g["coordinates"] if g["type"] == "MultiLineString" else [g["coordinates"]]
        for p in ps: ay.append(np.c_[(np.array(p)[:, 0] - LON0) * KX, (np.array(p)[:, 1] - LAT0) * KY])
np.save(R + "out/ayalon.npy", np.array(ay, dtype=object), allow_pickle=True)
def dens(p, step=20):
    o = []
    for a, b in zip(p[:-1], p[1:]):
        l = np.linalg.norm(b - a); o.append(a + (b - a) * (np.arange(max(1, int(l // step))) / max(1, int(l // step)))[:, None])
    return np.vstack(o)
ayp = np.vstack([dens(p) for p in ay]); dAy = cKDTree(ayp).query(MID)[0]
from shapely.geometry import shape, Point; import shapely
from shapely.ops import unary_union
B = unary_union([shape(f["geometry"]).buffer(0) for f in json.load(open("raw/boundary.geojson"))["features"] if f.get("geometry")])
B = shapely.transform(B, lambda a: np.c_[(a[:, 0] - LON0) * KX, (a[:, 1] - LAT0) * KY])
ndB = shapely.distance(B.boundary, shapely.points(NXY)); mainN = np.zeros(N, bool); MAIN = ROAD | BLV
mainN[E[(ROAD)].ravel()] = True
sea = NXY[:, 0] < np.interp(NXY[:, 1], [-6000, -2000, 2000, 6500], [-3300, -1900, -700, 900])
gate = mainN & (((ndB < 60) & ~sea) | (cKDTree(ayp).query(NXY)[0] < 120))
# thin gates to one per 250 m
gs = []; left = list(np.nonzero(gate)[0])
while left:
    g = left.pop(0); gs.append(g); left = [q for q in left if np.linalg.norm(NXY[q] - NXY[g]) > 250]
gs = np.array(gs); print("gates", len(gs))
sp = np.where(ROAD, 34, np.where(BLV, 28, np.where(BUSP > 0, 24, 18))) / 3.6
cost = np.where(CAR, EW / sp + 2.0 + 2.0 * (deg[E].max(1) >= 3), -1.0)
def flow(on, O, D, tau):
    with open("/tmp/flow.in", "wb") as f:
        np.array([N, M, len(on)], np.int32).tofile(f); E.astype(np.int32).tofile(f); cost.astype(float).tofile(f); np.asarray(O, float).tofile(f); np.asarray(on, np.int32).tofile(f); np.asarray(D, float).tofile(f); np.array([tau], float).tofile(f)
    subprocess.run(["./" + R + "flow", "/tmp/flow.in", "/tmp/flow.out"], check=True); return np.fromfile("/tmp/flow.out", float)
rng = np.random.default_rng(5)
pr = POPN / POPN.sum(); on = rng.choice(N, 1200, p=pr); Dloc = POPN * 0.3 + ACTN * 12
gW = np.zeros(N); gW[gs] = 1.0
F1 = flow(on, np.ones(len(on)) / len(on), Dloc, 420); F2 = flow(gs, np.ones(len(gs)) / len(gs), Dloc, 600); F3 = flow(gs, np.ones(len(gs)) / len(gs), gW, 900); F4 = flow(on, np.ones(len(on)) / len(on), Dloc, 150)
lg = lambda v: np.log10(v + 1e-7)
# ---- local context: density of residents/businesses, distance to main road and to signals
tN = cKDTree(NXY); em = cKDTree(MID)
def around(w, r): idx = tN.query_ball_point(MID, r); return np.array([w[i].sum() for i in idx])
P300 = around(POPN, 300); A300 = around(ACTN, 300)
dMain = cKDTree(MID[ROAD]).query(MID)[0]; sig = dec(V3["signals"], np.int16).reshape(-1, 2).astype(float); dSig = cKDTree(sig).query(MID)[0]
FE = {"f_loc": lg(F1), "f_in": lg(F2), "f_thru": lg(F3), "f_near": lg(F4), "road": ROAD, "blv": BLV, "onew": ONEW, "corr": CORR, "busp": np.log1p(BUSP), "busd": np.log1p(BUSD), "sbus": np.log1p(SBUS), "blane": BLANE > 0,
      "slen": np.log10(SLEN + 1), "crash": np.log1p(CRASH), "dmain": dMain, "dsig": dSig, "day": np.minimum(dAy, 3000), "pop": P300, "act": A300, "deg": deg[E].max(1), "ped": EPED, "northing": MID[:, 1], "easting": MID[:, 0]}
XF = np.column_stack([np.asarray(v, float) for v in FE.values()]); names = list(FE)
FO = np.column_stack([XF, EN])                                            # + the old municipal map class (2005–07 traffic)
# ---- targets
A = pd.read_pickle(R + "out/arms.pkl"); A = A[A.same & (A.tot > 100) & (A.tot < 90000) & (A.yr >= 2015)].copy()
m = ~A.hasmoto; A.loc[m, "moto"] = A.car[m] * .095; A.loc[m, "car"] = A.car[m] * .905
A["light"] = A.car + A.moto; A["w"] = np.exp(-(2026 - A.yr) / 6.0)
g = A.groupby("edge"); T = pd.DataFrame({"y": g.apply(lambda d: np.average(np.log10(d.light + d.truck + d.heavy + 1), weights=d.w), include_groups=False), "w": g.w.max(), "yr": g.yr.max(),
     "bus": g.apply(lambda d: np.average(d.bus, weights=d.w), include_groups=False), "lx": g.lx.first(), "ly": g.ly.first()}).reset_index()
T["trk"] = g.apply(lambda d: np.average((d.truck + d.heavy) / (d.light + d.truck + d.heavy), weights=d.w), include_groups=False).values
T["mot"] = g.apply(lambda d: np.average(d.moto / d.light.clip(lower=1), weights=d.w), include_groups=False).values
T["jx"] = T.lx.round(0).astype(str) + "_" + T.ly.round(0).astype(str)
print("training edges", len(T), "| junctions", T.jx.nunique(), "| local streets (not main road)", int((~MAIN[T.edge]).sum()))
e = T.edge.values; y = T.y.values; w = T.w.values
blk = (np.floor(MID[e, 0] / 600).astype(int) * 1000 + np.floor(MID[e, 1] / 600)).astype(int)
def models(): return [HistGradientBoostingRegressor(max_iter=350, learning_rate=.04, max_leaf_nodes=15, min_samples_leaf=12, l2_regularization=3, random_state=s) for s in (1, 2, 3)] + [ExtraTreesRegressor(400, min_samples_leaf=3, max_features=.5, n_jobs=2, random_state=1)]
med = np.nanmedian(FO, 0)
def fitpred(F, tr_, te_):
    p = []
    for mdl in models():
        Fi = np.where(np.isnan(F), med[:F.shape[1]], F) if isinstance(mdl, ExtraTreesRegressor) else F
        mdl.fit(Fi[e[tr_]], y[tr_], sample_weight=w[tr_]); p.append(mdl.predict(Fi[te_]))
    return 0.5 * np.mean(p[:3], 0) + 0.5 * p[3]
def rep(nm, p, sel=None):
    s = np.ones(len(y), bool) if sel is None else sel; d = 10 * (p - y)[s]; Y = 10 * y[s]
    print(f"  {nm:44s} n={s.sum():4d}  MAE {np.abs(d).mean():.2f} dB  RMSE {np.sqrt((d**2).mean()):.2f}  within 3 dB {np.mean(np.abs(d)<=3)*100:.0f}%  within 5 dB {np.mean(np.abs(d)<=5)*100:.0f}%  R² {1-(d**2).sum()/((Y-Y.mean())**2).sum():.3f}")
def cv(F, groups):
    o = np.zeros(len(y))
    for a, b in GroupKFold(10).split(e, y, groups): o[b] = fitpred(F, a, e[b])
    return o
print("cross-validation, traffic volume in dB (10·log10):")
cvA = cv(XF, blk); rep("today's data, 600 m blocks held out", cvA); cvB = cv(FO, blk); rep("+ old map class", cvB)
gm = [np.average(y[MAIN[e] == k], weights=w[MAIN[e] == k]) for k in (False, True)]; rep("baseline: main / not main average", np.array([gm[int(k)] for k in MAIN[e]]))
od = np.array([0, 52.5, 57.5, 62.5, 67.5, 72.5, 77.5])[EN[e]]; c_ = np.polyfit(od, y, 1, w=np.sqrt(w)); rep("baseline: old municipal map alone", np.polyval(c_, od))
# ---- counts on the same street correct the model near them: residual of the model, weight exp(-distance/300 m), shrunk
def street_fix(res_e, res, rw, at, skip_j=None, jid=None, H=300.0, lam=0.6):
    by = collections.defaultdict(list)
    for k, q in enumerate(res_e): by[ES[q]].append(k)
    o = np.zeros(len(at)); W_ = np.zeros(len(at))
    for i_, q in enumerate(at):
        ks = by.get(ES[q])
        if not ks or SN[ES[q]] in ("", "0"): continue
        ks = np.array(ks)
        if skip_j is not None: ks = ks[jid[ks] != skip_j[i_]]
        if not len(ks): continue
        dd = np.linalg.norm(MID[res_e[ks]] - MID[q], axis=1); ww = rw[ks] * np.exp(-dd / H); W_[i_] = ww.sum(); o[i_] = (ww * res[ks]).sum() / (ww.sum() + lam)
    return o, W_
jid = T.jx.values; res = y - cvA
fx, fw = street_fix(e, res, w, e, skip_j=jid, jid=jid); cvF = cvA + fx
rep("today's data + counts along the street", cvF); rep("   only where a count is on the street", cvF, fw > .15); rep("   local streets", cvF, ~MAIN[e]); rep("   counts of 2022-26", cvF, (T.yr >= 2022).values)
# ---- final: fit on everything, correct with the counts, use the count itself on a counted edge
full = fitpred(XF, np.arange(len(e)), np.arange(M)); fxa, _ = street_fix(e, res, w, np.arange(M)); VOL = full + fxa
# a counted edge keeps its count (weight by recency against the model, count error about 0.5 dB, model error about 3 dB)
kc = w / (w + 0.05); VOL[e] = kc * y + (1 - kc) * VOL[e]
src_ = np.zeros(M, np.uint8); _, wa = street_fix(e, res, w, np.arange(M)); src_[wa > .15] = 1; src_[e] = 2
VCV = VOL.copy(); VCV[e] = cvF                                          # the same map without the edge's own count: for testing
VOL = np.where(CAR, 10 ** VOL, 0); VCV = np.where(CAR, 10 ** VCV, 0)
# ---- ten versions of the whole city, each without the counts of a tenth of the blocks: for an honest test of the noise map
FOLD = np.zeros((10, M), np.float32); fid = np.zeros(len(e), int)
for k_, (a_, b_) in enumerate(GroupKFold(10).split(e, y, blk)):
    fid[b_] = k_; v_ = fitpred(XF, a_, np.arange(M)); f_, _ = street_fix(e[a_], (y - cvA)[a_], w[a_], np.arange(M)); v_ = v_ + f_; v_[e[a_]] = kc[a_] * y[a_] + (1 - kc[a_]) * v_[e[a_]]
    FOLD[k_] = np.where(CAR, 10 ** v_, 0)
np.savez(R + "out/folds.npz", F=FOLD, fid=fid)
mm = MAIN[e]; TRK = np.where(MAIN, np.average(T.trk[mm], weights=w[mm]), np.average(T.trk[~mm], weights=w[~mm])); MOT = np.where(MAIN, np.average(T.mot[mm], weights=w[mm]), np.average(T.mot[~mm], weights=w[~mm]))
bs = (T.bus.values > 20) & (BUSD[e] > 0); rb = np.median(T.bus.values[bs] / BUSD[e][bs]); print("buses counted per bus in the day's timetable:", round(float(rb), 2), "| r", round(float(np.corrcoef(T.bus.values[bs], BUSD[e][bs])[0, 1]), 2))
print("truck share main/local", TRK[MAIN][0].round(3), TRK[~MAIN][0].round(3), "| motorcycles", MOT[MAIN][0].round(3), MOT[~MAIN][0].round(3))
print("length with a count on the edge / on the street / model only, km:", [round(float(EW[CAR & (src_ == k)].sum() / 1000)) for k in (2, 1, 0)])
np.savez(R + "out/traffic.npz", vol=VOL, vcv=VCV, bus=BUSD * rb * CAR, trk=TRK, mot=MOT, src=src_, car=CAR, main=MAIN, road=ROAD, blv=BLV, onew=ONEW, corr=CORR, cvF=cvF, cvA=cvA, y=y, e=e, w=w, yr=T.yr.values, busc=T.bus.values)
T.to_pickle(R + "out/targets.pkl")
