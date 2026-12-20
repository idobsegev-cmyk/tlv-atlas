"""Section 22 of the spec (20.12.2026): street width measured along the street, and the weak-link cap
read over a stretch, not a single short edge.

Found on King George by Gan Meir: corr_m (the distance between building fronts) is measured per edge, so on
a short edge at a junction, a park opening or a gap between buildings it measures the cross street, the park
or the gap (50-84 m on 4 of 10 edges by Gan Meir, against 21-31 m on the rest). That edge then scores 0 on
street width, its crossing component drops under 30, and the weak-link cap pulls the combined score of that
17 m edge down to 24-34. A pedestrian does not cross the street at the width of the side street.

1. Width: the length-weighted median of corr_m over the same street within 60 m of the edge (a 120 m stretch).
   Used for the walking component "street width" (25 m = 100, 70 m = 0) and for the width part of crossing
   (25 m = 100, 60 m = 0; half on a walkable median or at-grade LRT, as in section 18).
2. Weak link: the cap (combined <= crossing + 15 where crossing < 30) reads the length-weighted mean of
   crossing over the same 120 m stretch, so one short edge cannot cap itself.
Everything else is unchanged. Walk is recomputed by swapping the width terms inside the stored lens; the
combined score is recomputed for every edge from walk, bike and transit (it reproduces the stored score
within 1 point before the change).

Run after lens_v18.py, bike_v19.py and streets_v20.py:  python3 pipeline/width_v22.py [--out data/lens.json]
Idempotent: the section-20 values are kept under 'v20_*' on the first run, and every run starts from them.
"""
import argparse, json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lens_v18 import ROOT, load, dec, u8, enc_u8, wmean, lin, W_WALK_OLD, W_XING, W_LOT, XING_WID, PED_FLOOR, WEAK_XING

R = 60.0                       # m either side along the same street
WID = (25.0, 70.0)             # walking component, as in section 16
CAP = 0.15
KEYS = ['walk', 'w_wid', 'w_xing', 'score', 'f_score']


def stretches(ES, mid, R):
    out = [None] * len(ES)
    for s in np.unique(ES):
        ii = np.where(ES == s)[0]; P = mid[ii]
        for k, i in enumerate(ii):
            out[i] = ii[np.hypot(*(P - P[k]).T) <= R]
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', default=os.path.join(ROOT, 'data', 'lens.json'))
    a = ap.parse_args()
    Z = load('lens'); C = load('core'); V3 = load('v3'); NET = load('net')
    if 'v20_walk' not in Z:
        for k in KEYS:
            Z['v20_' + k] = Z[k]
    g = lambda k: u8(Z['v20_' + k]) if k in KEYS else u8(Z[k])
    E = dec(C['edges'], np.int32).reshape(-1, 2); N = dec(C['nodes'], np.float32).reshape(-1, 2)
    ew = dec(C['ew'], np.float32).astype(float); ES = dec(C['e_street'], np.uint16)
    mid = (N[E[:, 0]] + N[E[:, 1]]) / 2
    et = dec(V3['edge_type'], np.uint8); ped = dec(V3['edge_ped'], np.uint8) > 0
    median = (dec(Z['edge_wblvd'], np.uint8) == 1) | (dec(NET['red'], np.uint8) == 1)
    corr = dec(Z['corr_m'], np.uint8).astype(float); corr[(corr == 0) | (corr == 255)] = np.nan
    ST = stretches(ES, mid, R)

    def wmed(v, idx):
        vv, ww = v[idx], ew[idx]; ok = ~np.isnan(vv)
        if not ok.any(): return np.nan
        vv, ww = vv[ok], ww[ok]; o = np.argsort(vv); c = np.cumsum(ww[o])
        return vv[o][np.searchsorted(c, c[-1] / 2)]

    def wavg(v, idx):
        vv, ww = v[idx], ew[idx]; ok = ~np.isnan(vv)
        return (vv[ok] * ww[ok]).sum() / ww[ok].sum() if ok.any() else np.nan

    cm = np.array([wmed(corr, ST[i]) for i in range(len(ew))])

    # walking lens: swap the width component inside the section-16 block, and the width part of crossing
    comps = {k: g('w_' + k) for k in W_WALK_OLD}
    def old_block(c):
        p_all, d_all = wmean([(c[k], W_WALK_OLD[k]) for k in W_WALK_OLD])
        p_nof, d_nof = wmean([(c[k], W_WALK_OLD[k]) for k in W_WALK_OLD if k != 'front'])
        use = ((et & 1) > 0) | (p_all >= p_nof)
        return np.where(use, p_all, p_nof), np.where(use, d_all, d_nof)
    b_old, den_old = old_block(comps)
    wid_new = np.where(np.isnan(comps['wid']), np.nan, lin(cm, *WID))
    b_new, _ = old_block({**comps, 'wid': wid_new})
    v17 = u8(Z['v17_walk']) + (b_new - b_old)

    xing = g('w_xing')
    xw_old = lin(np.where(median, corr / 2, corr), *XING_WID)
    xw_new = lin(np.where(median, cm / 2, cm), *XING_WID)
    nmeas = sum((~np.isnan(v)).astype(int) for v in (xw_old, u8(Z.get('v22_w_noise', Z['w_noise'])), u8(Z['w_cross'])))
    dx = np.where(np.isnan(xw_old) | np.isnan(xw_new), 0.0, (xw_new - xw_old) / np.maximum(nmeas, 1))
    xing_new = np.where(np.isnan(xing), np.nan, np.clip(xing + dx, 0, 1))

    walk, _ = wmean([(v17, den_old), (xing_new, float(W_XING)), (u8(Z['w_lot']), float(W_LOT))])
    walk = np.where(ped, np.maximum(walk, PED_FLOOR), walk)

    # combined, with the weak-link cap read over the stretch
    xs = np.array([wavg(xing_new, ST[i]) for i in range(len(ew))])
    def combined(w, b, t):
        s = (w + b + t) / 3.0
        return np.where(xs < WEAK_XING, np.minimum(s, xs + CAP), s)
    # check: the old rule reproduces the stored score
    old = (g('walk') + u8(Z['bike']) + u8(Z['transit'])) / 3.0
    old = np.where(xing < WEAK_XING, np.minimum(old, xing + CAP), old)
    err = np.nanmean(np.abs(np.round(old, 2) - g('score')) > 0.0101)
    if err > 0.005:
        sys.exit(f'combined score does not reproduce ({err:.3%} of edges off by more than 1); stop')
    score = combined(walk, u8(Z['bike']), u8(Z['transit']))
    f_score = combined(walk, u8(Z['f_bike']), u8(Z['f_transit']))

    Z.update({'walk': enc_u8(walk), 'w_wid': enc_u8(wid_new), 'w_xing': enc_u8(xing_new),
              'score': enc_u8(score), 'f_score': enc_u8(f_score),
              'v22': {'stretch_m': 2 * R, 'width': 'length-weighted median of corr_m on the same street', 'cap': 'mean crossing over the stretch'}})
    with open(a.out, 'w', encoding='utf-8') as f:
        json.dump(Z, f, ensure_ascii=False, separators=(',', ':'))
    print(json.dumps({'edges': int(len(ew)), 'width_changed_share': float(np.nanmean(np.abs(wid_new - comps['wid']) > 0.0101))}))

if __name__ == '__main__':
    main()
