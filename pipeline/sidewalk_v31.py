"""Section 38 of the spec (research thread, 23.12.2026; Ido at 10:24: sidewalk width matters a great deal to walking, put it in
the index, the score, the fixes and the drawing).

What was missing. The walking lens had "street width" (corr_m, building front to building front: wider = harder to cross) but
nothing about the sidewalk. The city publishes no sidewalk layer. It does publish its land-use plan, and a road parcel runs from
property line to property line (tools/gis/merge_row.py -> lbl.json 'row'). The street model in web/app.js (SEC.model, the one
that draws the section, the 3D street and the fixes) now splits that width: carriageway by the drawing's rule (lanes, parking,
bike lane, median), the rest to the two sidewalks. tools/gis/sidewalk_export.mjs writes the narrower sidewalk of every block to
pipeline/data/sidewalk31.json, so the index and the drawing read the same number.

Accuracy. Against the 315 points of pipeline/data/ortho2023_sample.csv where the carriageway was measured on the 2023
orthophoto, the model's sidewalk is 0.7 m wider at the median (mean absolute error 1.0 m): the drawing's rule takes quiet streets
to be narrower than they are. It is an estimate from an official width and an estimated carriageway, and the card says so.

The component. Sidewalk (the narrower side, metres): 1.5 m = 0, 3.5 m = 100, linear between (1.5 m: two people cannot pass a
pram; 3.5 m: room to walk two abreast beside trees and furniture). A car-free street is 100. Weight 10 in the walking mean, beside
street width (10), shade (10) and the others; the weights already there are unchanged. It enters the mean before the noise points
and the car-free floor, as frontage does in frontage_v30.py. Cycling does not read it: riding on the sidewalk is not a cycling
facility, and the bike lens already scores the path itself.

Runs after frontage_v30.py and starts from the values it wrote, kept under v30_*:
  python3 pipeline/noise_v27.py --out /tmp/l27.json && python3 pipeline/frontage_v30.py --lens /tmp/l27.json --out /tmp/l30.json \
    && python3 pipeline/sidewalk_v31.py --lens /tmp/l30.json --out /tmp/l31.json && cmp data/lens.json /tmp/l31.json
"""
import argparse, base64, json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lens_v18 import ROOT, load, dec, u8, enc_u8, wmean, W_WALK_OLD, W_XING, W_LOT, PED_FLOOR, WEAK_XING
from width_v22 import stretches, R, CAP

SW_ZERO, SW_FULL, W_SW = 1.5, 3.5, 10.0
KEYS = ['walk', 'score', 'f_score']


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--lens', default=os.path.join(ROOT, 'data', 'lens.json'))
    ap.add_argument('--out', default=os.path.join(ROOT, 'data', 'lens.json'))
    a = ap.parse_args()
    Z = json.load(open(a.lens, encoding='utf-8')); C = load('core'); V3 = load('v3')
    if 'v30_walk' not in Z:
        for k in KEYS: Z['v30_' + k] = Z[k]
    base = {k: Z['v30_' + k] for k in KEYS}
    S = json.load(open(os.path.join(ROOT, 'pipeline', 'data', 'sidewalk31.json')))
    swd = dec(S['sw'], np.uint8).astype(float)
    E = dec(C['edges'], np.int32).reshape(-1, 2); nxy = dec(C['nodes'], np.float32).reshape(-1, 2); ew = dec(C['ew'], np.float32)
    ES = dec(C['e_street'], np.uint16); m = len(ew)
    et = dec(V3['edge_type'], np.uint8); free = (dec(V3['edge_ped'], np.uint8) > 0) | ((et & 4) > 0)
    sw = np.where(swd == 255, np.nan, np.where(swd == 254, np.inf, swd / 10.0))
    comp = np.where(np.isnan(sw), np.nan, np.where(free | np.isinf(sw), 1.0, np.clip((sw - SW_ZERO) / (SW_FULL - SW_ZERO), 0, 1)))

    W = {k: float(v) for k, v in W_WALK_OLD.items() if k != 'noise'}; W.update(xing=float(W_XING), lot=float(W_LOT))
    c = {k: u8(Z['w_' + k]) for k in W}
    def lens(with_sw):
        parts = [(c[k], W[k]) for k in W] + ([(comp, W_SW)] if with_sw else [])
        al = wmean(parts)[0]; no = wmean([p for p, k in zip(parts, list(W) + ['sw']) if k != 'front'])[0]
        v = np.where(((et & 1) > 0) | (al >= no), al, no)
        return np.where(free, np.maximum(v, PED_FLOOR), v)
    walk0 = u8(base['walk'])
    walk = np.where(np.isnan(walk0), np.nan, np.clip(walk0 + np.nan_to_num(lens(True) - lens(False)), 0, 1))

    mid = (nxy[E[:, 0]] + nxy[E[:, 1]]) / 2; ST = stretches(ES, mid, R); xing = u8(Z['w_xing'])
    def avg(v, i):
        ok = ~np.isnan(v[i]); return (v[i][ok] * ew[i][ok]).sum() / ew[i][ok].sum() if ok.any() else np.nan
    xs = np.array([avg(xing, ST[i]) for i in range(m)])
    def combined(w, b, t):
        s = (w + b + t) / 3.0; return np.where(xs < WEAK_XING, np.minimum(s, xs + CAP), s)
    out = {'walk': walk, 'score': combined(walk, u8(Z['bike']), u8(Z['transit'])), 'f_score': combined(walk, u8(Z['f_bike']), u8(Z['f_transit']))}
    still = np.isnan(comp) | (np.abs(np.nan_to_num(walk) - np.nan_to_num(walk0)) < 0.005)
    for k, v in out.items():
        out[k] = np.where(still, u8(base[k]), v)
    Z.update({k: enc_u8(v) for k, v in out.items()})
    Z['w_sw'] = enc_u8(comp)
    Z['sw_dm'] = base64.b64encode(swd.astype(np.uint8).tobytes()).decode('ascii')
    Z['v31'] = {'sw_zero_m': SW_ZERO, 'sw_full_m': SW_FULL, 'weight': W_SW}
    with open(a.out, 'w', encoding='utf-8') as f: json.dump(Z, f, ensure_ascii=False, separators=(',', ':'))
    d = (u8(Z['walk']) - walk0)[~still]
    print(json.dumps({'with_sidewalk_km': round(float(ew[~np.isnan(comp)].sum() / 1000), 1), 'walk_changed_km': round(float(ew[~still].sum() / 1000), 1),
                      'walk_delta_p10_p50_p90': [round(float(x) * 100, 1) for x in np.percentile(d, [10, 50, 90])] if len(d) else []}))


if __name__ == '__main__':
    main()
