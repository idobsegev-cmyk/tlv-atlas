"""Acceptance report for the lens index (spec Doc §18): per-street length-weighted lens values and the distribution of the
combined score in 10-point bands, for one or two out_lens files.
usage: python3 scripts/lens_report.py out_lens_before.json [out_lens.json]"""
import json, sys, base64
import numpy as np

C = json.load(open("out_core.json"))
EW = np.frombuffer(base64.b64decode(C["ew"]), np.float32).astype(float)
ES = np.frombuffer(base64.b64decode(C["e_street"]), np.uint16)
SN = C["snames"]
STREETS = [("לוי אשכול", "אשכול לוי"), ("נמיר", "נמיר מרדכי"), ("בגין", "בגין מנחם"), ("אבן גבירול", "אבן גבירול"),
           ("רוטשילד", "רוטשילד"), ("דיזנגוף", "דיזנגוף")]
KEYS = [("score", "משולב"), ("walk", "הליכה"), ("bike", "אופניים"), ("transit", "תחב״צ"), ("f_score", "משולב 2031"), ("f_transit", "תחב״צ 2031")]


def load(fn):
    Z = json.load(open(fn))
    out = {}
    for k, _ in KEYS + [("w_xing", ""), ("t_rapid", ""), ("w_lot", "")]:
        if k in Z:
            a = np.frombuffer(base64.b64decode(Z[k]), np.uint8).astype(float)
            out[k] = np.where(a == 255, np.nan, a)
    return out


def wmean(v, m):
    ok = m & ~np.isnan(v)
    return float((v[ok] * EW[ok]).sum() / EW[ok].sum()) if ok.any() else float("nan")


def bands(v):
    ok = ~np.isnan(v); tot = EW[ok].sum()
    return [float(EW[ok & (v >= lo) & ((v < lo + 10) if lo < 90 else (v <= 100))].sum() / tot * 100) for lo in range(0, 100, 10)]


files = sys.argv[1:]
data = [load(f) for f in files]
print("street".ljust(12), " | ".join(f"{lab:>10}" for _, lab in KEYS), "| <40 combined (% length)")
for nm, sn in STREETS:
    m = ES == SN.index(sn)
    for fi, d in enumerate(data):
        vals = [wmean(d[k], m) if k in d else float("nan") for k, _ in KEYS]
        low = float(EW[m & (d["score"] < 40)].sum() / EW[m].sum() * 100)
        extra = ""
        if "w_xing" in d: extra = f" | crossing {wmean(d['w_xing'], m):.0f}, rapid {wmean(d['t_rapid'], m):.0f}, lot {wmean(d['w_lot'], m):.0f}"
        print((nm if fi == 0 else "").ljust(12), " | ".join(f"{v:10.1f}" for v in vals), f"| {low:5.1f}%", f"[{files[fi]}]", extra)
print("\ncombined score, share of street length per 10-point band (today | 2031):")
print("band     " + "".join(f"{f[:22]:>26}" for f in files))
B = [(bands(d["score"]), bands(d["f_score"])) for d in data]
for i in range(10):
    lo = i * 10
    print(f"{lo:>3}–{lo + 10:<4} " + "".join(f"{b[0][i]:12.1f}% | {b[1][i]:7.1f}%  " for b in B))
for f, d in zip(files, data):
    print(f, "below 40: today", round(sum(bands(d['score'])[:4]), 1), "% · 2031", round(sum(bands(d['f_score'])[:4]), 1), "% · city mean", round(wmean(d['score'], np.ones(len(EW), bool)), 1))
