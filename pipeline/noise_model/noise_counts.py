"""Traffic volumes per street edge from real counts (Ministry of Transport, "נתוני ספירות תנועה מזדמנות", data.gov.il, updated 5.5.2026).
Each junction count gives volumes between arms by vehicle type; an arm's two-way volume = everything entering + leaving by it.
Arms are matched to network edges by position (≤45 m from the junction), azimuth (≤35°) and street name. 14-hour day, 06:00–20:00.
Writes noise/out/arms.pkl"""
import json, math, base64, re, collections
import numpy as np, pandas as pd
from scipy.spatial import cKDTree
R = "/home/claude/noise/"
dec = lambda s, t: np.frombuffer(base64.b64decode(s), dtype=t)
C = json.load(open("out_core.json"))
NXY = dec(C["nodes"], np.float32).reshape(-1, 2).astype(float); E = dec(C["edges"], np.int32).reshape(-1, 2); EW = dec(C["ew"], np.float32).astype(float)
ES = dec(C["e_street"], np.uint16); SN = C["snames"]; N, M = len(NXY), len(E)
V3 = json.load(open("out_v3.json")); EPED = dec(V3["edge_ped"], np.uint8); ETYPE = dec(V3["edge_type"], np.uint8)
inc = collections.defaultdict(list)
for e, (a, b) in enumerate(E): inc[a].append(e); inc[b].append(e)
tree = cKDTree(NXY)
cnt = pd.read_pickle(R + "tlv_counts.pkl"); dat = pd.read_pickle(R + "tlv_data.pkl")
cnt["dt"] = pd.to_datetime(cnt.date, dayfirst=True, errors="coerce"); cnt["yr"] = cnt.dt.dt.year; cnt["dow"] = cnt.dt.dt.dayofweek
dat = dat.copy(); dat["volume"] = pd.to_numeric(dat.volume, errors="coerce").fillna(0)
VT = pd.read_csv(R + "counts/vehicletypes.csv", encoding="utf-8-sig")
def cat(n):
    if n in ("אופניים", "רקל", "הולכי רגל", "קורקינט", "קורקינט חשמלי", "אופניים רגילים", "אופניים חשמלים"): return None
    if "אופנוע" in n or "דו גלגלי" in n or n == "טרקטורון": return "moto"
    if "אוטובוס" in n or n in ("הסעות", "מטרונית"): return "bus"
    if n in ("משאית כבדה", "משאית מעל 12 טון", "פול טריילר", "סמי טריילר", "רכב כבד", "מיכלית"): return "heavy"
    if "משאית" in n or n == "טרקטור": return "truck"
    return "car"
dat["cat"] = dat.vehtype.map({v: cat(str(v)) for v in dat.vehtype.unique()}); dat = dat[dat.cat.notna()]
dat["h"] = dat.periodstrt.astype(str).str.split(":").str[0].astype(int)
key = ["vol", "countid"]
hrs = dat.groupby(key).h.agg(["min", "max"])
# hourly profile from counts that cover 06–20
full = hrs[(hrs["min"] <= 6) & (hrs["max"] >= 19)].index
prof = dat.set_index(key).loc[lambda d: d.index.isin(full)].groupby("h").volume.sum(); prof = prof[(prof.index >= 6) & (prof.index < 20)]; prof = prof / prof.sum()
print("hourly profile", prof.round(3).to_dict())
dat = dat[(dat.h >= 6) & (dat.h < 20)]
def norm(s):
    s = re.sub(r"[\"'׳״`.\-–]", " ", str(s)); s = re.sub(r"\b(רח|רחוב|שד|שדרות|שדרת|דרך|כביש|ככר|כיכר)\b", " ", s); return set(w for w in s.split() if len(w) > 1)
rows = []; miss = collections.Counter()
G = dat.groupby(key); Ci = cnt.set_index(key)
for k, d in G:
    c = Ci.loc[k]
    if isinstance(c, pd.DataFrame): c = c.iloc[0]
    if c.dow in (4, 5): miss["weekend"] += 1; continue            # Friday, Saturday
    cov = prof[prof.index.isin(d.h.unique())].sum()
    if cov < 0.85: miss["short"] += 1; continue
    p = np.array([c.lx, c.ly]); near = tree.query_ball_point(p, 45)
    if not near: miss["no node"] += 1; continue
    cl = set(near); d2 = d.groupby(["fr", "to", "cat"]).volume.sum() / cov
    hasmoto = "moto" in set(d.cat)
    for i in range(1, 7):
        az = c.get(f"az{i}"); st = c.get(f"st{i}")
        if pd.isna(az): continue
        v = collections.Counter()
        for (f, t, ct), q in d2.items():
            if f == i: v[ct] += q
            if t == i: v[ct] += q
        tot = sum(v.values())
        # candidate edges: leave the cluster of nodes near the count, direction judged 25+ m out
        best = None; dirv = np.array([math.sin(math.radians(az)), math.cos(math.radians(az))]); nm = norm(st)
        for n in near:
            for e in inc[n]:
                o = E[e, 1] if E[e, 0] == n else E[e, 0]
                q = NXY[o] - p; r = np.linalg.norm(q)
                if r < 12 or np.linalg.norm(NXY[n] - p) > r: continue
                w = q / r; w2 = (NXY[o] - NXY[n]) / max(EW[e], 1e-6); ang = math.degrees(math.acos(np.clip(0.5 * (w @ dirv) + 0.5 * (w2 @ dirv), -1, 1)))
                if ang > 35: continue
                same = len(nm & norm(SN[ES[e]])) > 0
                sc = ang + (0 if same else 25) + np.linalg.norm(NXY[n] - p) * 0.4 - min(EW[e], 40) * 0.1
                if best is None or sc < best[0]: best = (sc, e, same, ang)
        if best is None: miss["arm unmatched"] += 1; continue
        rows.append(dict(vol=k[0], countid=k[1], type=c.type, yr=c.yr, arm=i, st=st, edge=best[1], same=best[2], ang=best[3], tot=tot, hasmoto=hasmoto, lx=c.lx, ly=c.ly, desc=c.desc, **{x: v.get(x, 0) for x in ("car", "moto", "bus", "truck", "heavy")}))
A = pd.DataFrame(rows); A["net"] = [SN[ES[e]] for e in A.edge]
print("arms", len(A), "| name match", round(A.same.mean(), 3), "| edges", A.edge.nunique(), "| junctions/sections", A.groupby(["vol", "countid"]).ngroups, "| skipped", dict(miss))
print("moto share where counted:", round(A[A.hasmoto].moto.sum() / A[A.hasmoto].tot.sum(), 3), "| bus", round(A.bus.sum() / A.tot.sum(), 3), "| truck", round((A.truck + A.heavy).sum() / A.tot.sum(), 3))
print(A.groupby(pd.cut(A.yr, [1990, 2009, 2014, 2017, 2019, 2022, 2026])).size())
print(A.tot.describe(percentiles=[.05, .1, .25, .5, .75, .9, .95]).round())
A.to_pickle(R + "out/arms.pkl")
print(A[A.yr >= 2024].sample(14, random_state=1)[["desc", "st", "net", "ang", "tot", "bus", "moto", "yr"]].to_string())
