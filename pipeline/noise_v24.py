"""Section 24 of the spec (20.12.2026, Ido): replace the noise model for every street, and if the new one is
not sensible either, cut its weight sharply. Both versions are built here.

Noise source (--noise):
  map    the city's noise map (2005-07 traffic), left out on renovated streets (section 23)
  proxy  noise_proxy.estimate_db: today's network, axes, buses and width, the same rule everywhere
Noise weight (--weight, 1 = as today): scales noise in walking (10 of the section-16 block) and its part of
bike comfort (about a quarter); --xweight scales its part of the crossing component (one of three; default
the same as --weight).

Noise also decides how busy a street is for cycling. With the proxy, a street's class is recomputed
(busy: 20+ buses/h or 70 dB+; medium: 65-70 dB or 6+ buses/h; else quiet; car-free) and the
no-path street points move only where that class changes. The second direction of a one-direction path is
scored from the same class (section 23).

Calm streets (--calm, Ido 20.12.2026: 15): a quiet two-way street or a car-free street without a bike path
gets that many points more, up to --calm-max (80). The no-path ceiling of 65 stays for every other street.

Ido's pick, 20.12.2026: --noise map --weight 0.3 --xweight 1 --calm 15.
Runs after stale_v23.py and starts from the section-22 values it keeps ('v22_*').
  python3 pipeline/noise_v24.py --noise proxy --weight 0.3
"""
import argparse, base64, json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lens_v18 import ROOT, load, dec, u8, enc_u8, wmean, lin, W_WALK_OLD, W_XING, W_LOT, PED_FLOOR, WEAK_XING
from width_v22 import stretches, R, CAP

DIR_SCORE = {'quiet': 0.85, 'carfree': 0.85, 'medium': 0.40, 'busy': 0.0}
PTS = {('quiet', False): 55, ('quiet', True): 40, ('carfree', False): 55, ('carfree', True): 55, ('medium', False): 15, ('medium', True): 15, ('busy', False): 0, ('busy', True): 0}
W_NOISE_COMF = 0.25
COMF_PATH, COMF_NOPATH, NOPATH_MAX, STREET_MAX = 0.25, 0.10, 0.65, 55.0
OUT = ['w_noise', 'walk', 'w_xing', 'score', 'f_score', 'bike', 'f_bike', 'b_path', 'f_b_path', 'b_comf', 'b_street', 'f_b_street']


def cls_of(db):
    return np.clip(np.floor((db - 50) / 5).astype(int) + 1, 1, 6)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--noise', choices=['map', 'proxy'], default='proxy')
    ap.add_argument('--weight', type=float, default=1.0)
    ap.add_argument('--xweight', type=float, default=None, help='weight of noise inside crossing (default: --weight)')
    ap.add_argument('--calm', type=float, default=0.0, help='points added to a quiet two-way or car-free street without a path (Ido: 15)')
    ap.add_argument('--calm-max', type=float, default=80.0)
    ap.add_argument('--out', default=os.path.join(ROOT, 'data', 'lens.json'))
    a = ap.parse_args()
    Z = load('lens'); C = load('core'); V3 = load('v3'); X = load('extra'); MO = load('more'); NET = load('net')
    if 'v22_walk' not in Z or 'stale' not in Z:
        sys.exit('run stale_v23.py first')
    for k in ('b_street', 'f_b_street'):
        if 'v22_' + k not in Z: Z['v22_' + k] = Z[k]
    g = lambda k: u8(Z['v22_' + k])
    E = dec(C['edges'], np.int32).reshape(-1, 2); N = dec(C['nodes'], np.float32).reshape(-1, 2)
    ew = dec(C['ew'], np.float32).astype(float); ES = dec(C['e_street'], np.uint16)
    mid = (N[E[:, 0]] + N[E[:, 1]]) / 2; n = len(ew)
    et = dec(V3['edge_type'], np.uint8); ped = dec(V3['edge_ped'], np.uint8) > 0; ow = (et & 8) > 0
    stale = dec(Z['stale'], np.uint8) > 0
    bph = dec(MO['gtfs']['edge_peak'], np.uint16) / 2.0
    axis = np.zeros(n, bool)
    for r in X['roads']:
        axis[dec(r['sum']['edges'], np.int32)] = True
        if r.get('link'): axis[dec(r['link'], np.int32)] = True
    corr = dec(Z['corr_m'], np.uint8).astype(float); corr[(corr == 0) | (corr == 255)] = np.nan
    nz_old = dec(X['edge_noise'], np.uint8).astype(int)
    wn_old = g('w_noise')

    if a.noise == 'proxy':
        from noise_proxy import estimate_db   # scipy is needed for the proxy only
        db = estimate_db(E, ew, len(N), ped, axis, bph, ow, dec(Z['major_m'], np.uint16).astype(float), corr)
        wn = np.clip((70.0 - db) / 17.0, 0, 1); cls_new = cls_of(db)
    else:
        wn = wn_old.copy(); wn[stale] = np.nan; cls_new = np.where(stale, 0, nz_old)
        db = np.where(np.isnan(wn), np.nan, 70.0 - 17.0 * wn)
    wt = a.weight; wx = wt if a.xweight is None else a.xweight

    # ---- crossing: x_db swapped and reweighted inside the stored mean of (width, noise, spacing)
    def xdb(w):
        d = 70.0 - 17.0 * w
        return np.where(np.isnan(w), np.nan, np.where(w >= 0.999, 1.0, lin(d, 60, 70)))
    xd0, xd1 = xdb(wn_old), xdb(wn)
    xing0 = g('w_xing')
    ST = stretches(ES, mid, R)
    corr_ok = ~np.isnan(corr)   # the width term was in the mean where the edge's own width was measured
    nmeas = corr_ok.astype(int) + (~np.isnan(xd0)).astype(int) + (~np.isnan(u8(Z['w_cross']))).astype(int)
    rest = xing0 * nmeas - np.nan_to_num(xd0)              # width + spacing parts
    nrest = nmeas - (~np.isnan(xd0)).astype(int)
    num = rest + wx * np.nan_to_num(xd1); den = nrest + wx * (~np.isnan(xd1))
    with np.errstate(invalid='ignore', divide='ignore'):
        xing = np.where(den > 0, num / den, np.nan)
    xing = np.where(np.isnan(xing0), np.nan, np.clip(xing, 0, 1))

    # ---- walking: the section-16 block with the noise term swapped and reweighted
    comps = {k: (wn_old if k == 'noise' else u8(Z['w_' + k])) for k in W_WALK_OLD}
    W1 = {**W_WALK_OLD, 'noise': W_WALK_OLD['noise'] * wt}
    def block(c, W):
        p_all, d_all = wmean([(c[k], W[k]) for k in W])
        p_nof, d_nof = wmean([(c[k], W[k]) for k in W if k != 'front'])
        use = ((et & 1) > 0) | (p_all >= p_nof)
        return np.where(use, p_all, p_nof), np.where(use, d_all, d_nof)
    b0, den0 = block(comps, W_WALK_OLD); b1, den1 = block({**comps, 'noise': wn}, W1)
    lot = u8(Z['w_lot']); v17 = u8(Z['v17_walk'])
    def walk_of(v, den, xg):
        w, _ = wmean([(v, den), (xg, float(W_XING)), (lot, float(W_LOT))])
        return np.where(ped, np.maximum(w, PED_FLOOR), w)
    walk0 = g('walk')
    walk = walk0 + (walk_of(v17 + (b1 - b0), den1, xing) - walk_of(v17, den0, xing0))
    walk = np.where(np.isnan(walk0), np.nan, np.clip(walk, 0, 1))

    # ---- bike comfort: the noise quarter swapped and reweighted
    comf0 = g('b_comf'); s1 = W_NOISE_COMF * wt
    base = np.where(np.isnan(wn_old), comf0, (comf0 - W_NOISE_COMF * np.nan_to_num(wn_old)) / (1 - W_NOISE_COMF))
    comf = np.where(np.isnan(wn), base, base * (1 - s1) + s1 * wn)
    comf = np.where(np.isnan(comf0), np.nan, np.clip(comf, 0, 1))

    # ---- how busy the street is for cycling
    def klass(c):
        busy = (bph >= 20) | (c >= 5)
        medium = (c == 4) | (bph >= 6)
        return np.where(ped, 'carfree', np.where(busy, 'busy', np.where(medium, 'medium', 'quiet')))
    k0 = klass(nz_old); k1 = klass(cls_new)
    other = np.vectorize(DIR_SCORE.get)(k1).astype(float)
    pts_new = np.array([PTS[(k, bool(o))] for k, o in zip(k1, ow)], float)
    moved = k1 != k0

    out = {'w_noise': wn, 'w_xing': xing, 'walk': walk, 'b_comf': comf}
    for pre in ('', 'f_'):
        bp0 = g(pre + 'b_path'); bd = dec(Z[pre + 'bdirs'], np.uint8); bq = dec(Z[pre + 'bq'], np.uint8) / 10.0
        one = (bd == 1) & ~np.isnan(bp0)
        bp = np.where(one, (bq + other) / 2.0, bp0)
        bs0 = u8(Z['v22_' + pre + 'b_street'])
        pts0 = bs0 * STREET_MAX
        pts = np.where(moved & ~np.isnan(bs0), pts_new, pts0)
        bike0 = g(pre + 'bike'); onp = ~np.isnan(bp0)
        d = np.where(onp, 0.6 * (bp - bp0) + COMF_PATH * (comf - comf0),
                     (pts - pts0) / 100.0 + COMF_NOPATH * (comf - comf0))
        nb = np.clip(bike0 + np.nan_to_num(d), 0, 1)
        nb = np.where(onp, nb, np.minimum(nb, np.maximum(NOPATH_MAX, bike0)))
        calm = ~onp & np.isclose(pts, 55) & ~np.isnan(bs0)
        nb = np.where(calm, np.minimum(nb + a.calm / 100.0, max(a.calm_max / 100.0, 0)), nb)
        out[pre + 'bike'] = np.where(np.isnan(bike0), np.nan, nb)
        out[pre + 'b_path'] = bp; out[pre + 'b_street'] = np.where(np.isnan(bs0), np.nan, pts / STREET_MAX)

    def wavg(v, idx):
        vv, ww = v[idx], ew[idx]; ok = ~np.isnan(vv)
        return (vv[ok] * ww[ok]).sum() / ww[ok].sum() if ok.any() else np.nan
    xs = np.array([wavg(xing, ST[i]) for i in range(n)])
    def combined(w, b, t):
        s = (w + b + t) / 3.0
        return np.where(xs < WEAK_XING, np.minimum(s, xs + CAP), s)
    out['score'] = combined(walk, out['bike'], u8(Z['transit']))
    out['f_score'] = combined(walk, out['f_bike'], u8(Z['f_transit']))

    Z.update({k: enc_u8(v) for k, v in out.items()})
    Z['noise_db'] = base64.b64encode(np.where(np.isnan(db), 255, np.clip(np.round(db), 0, 254)).astype(np.uint8).tobytes()).decode('ascii')
    Z['v24'] = {'noise': a.noise, 'weight': wt, 'crossing_weight': wx, 'calm_points': a.calm, 'calm_max': a.calm_max, 'classes': 'busy: 20+ bus/h or 70 dB+; medium: 65-70 dB or 6+ bus/h'}
    with open(a.out, 'w', encoding='utf-8') as f:
        json.dump(Z, f, ensure_ascii=False, separators=(',', ':'))
    print(json.dumps({'noise': a.noise, 'weight': wt, 'class_moved_km': float(ew[moved].sum() / 1000)}))

if __name__ == '__main__':
    main()
