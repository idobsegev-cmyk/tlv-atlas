"""Section 23 of the spec (20.12.2026): old data on renovated streets, and the
second direction of a one-direction bike path.

Found at King George by Gan Meir (renovated, reopened 2026), then applied city-wide:

1. One-way flag. The flag comes from the city's traffic-direction layer (GIS layer 636, open data item 106,
   re-imported 01.12.2026): 914 of its 918 named streets match the flag here. King George is not in that
   layer, though the street became one-way in the renovation. A short list of renovations confirmed by
   the city's own bike-path layer (the path's year and section) sets the flag on those edges (RENOVATED).
2. Noise on renovated streets. The noise map is a model of 2005-07 traffic (republished 2020, updated 2023).
   On a street renovated after it (RENOVATED), the noise reading is treated as missing, not as a number:
   it drops out of walking, crossing and bike comfort, and the other parts carry its weight. No new dB
   figure is invented.
3. Green is unchanged. Tested: counting parks (3,000 m2 and up) within 40-60 m with no building in the way
   adds 120-160 km, mostly arterial verges (Namir, Rokach, Yerushalayim), and only 1 of 10 edges at Gan Meir,
   where the city's green layer stops 58-89 m from the centre line and buildings stand between on 6 edges.
4. One-direction bike path. It counted 60% of the path's quality, as if the other direction could not be
   ridden. Now the other direction rides with traffic and is scored by the street: quiet or car-free 85,
   medium 40, busy 0 (as in the section-22 audit); b_path = mean of the two directions.

Comfort changes only on renovated edges: noise is about a quarter of b_comf (fitted on the stored data: 0.235).
Bike = 0.6 path + 0.15 network + 0.25 comfort on a path; 0.10 comfort without one (ceiling 65, section 19).
Walk and the combined score are recomputed as in width_v22.py, with the cap over the 120 m stretch.

Run after width_v22.py:  python3 pipeline/stale_v23.py
Idempotent: section-22 values are kept as 'v22_*' (lens) and 'v22_edge_type' (v3) on the first run.
"""
import argparse, json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lens_v18 import ROOT, load, dec, u8, enc_u8, wmean, lin, W_WALK_OLD, W_XING, W_LOT, XING_WID, PED_FLOOR, WEAK_XING
from width_v22 import stretches, R, CAP

# renovations confirmed by the city's bike-path layer: (street, path section text as in the layer, year)
RENOVATED = [("המלך ג'ורג'", "קינג גורג' בעלי מלאכה עד בוגרשוב", 2026)]
GREEN_R = 40.0
DIR_SCORE = {'quiet': 0.85, 'carfree': 0.85, 'medium': 0.40, 'busy': 0.0}
W_NOISE_COMF = 0.25            # share of noise in b_comf (fitted: 0.235)
COMF_PATH, COMF_NOPATH, NOPATH_MAX = 0.25, 0.10, 0.65
KEYS = ['w_noise', 'walk', 'w_xing', 'score', 'f_score', 'bike', 'f_bike', 'b_path', 'f_b_path', 'b_comf']


def geo(name, key):
    G = load(name)[key]
    cnt = dec(G['cnt'], np.uint16).astype(int); xy = dec(G['xy'], np.int16).reshape(-1, 2).astype(float)
    out, o = [], 0
    for c in cnt:
        out.append(xy[o:o + c]); o += c
    return out


def main():
    from shapely.geometry import Point, LineString
    from shapely.strtree import STRtree
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', default=os.path.join(ROOT, 'data', 'lens.json'))
    ap.add_argument('--v3out', default=os.path.join(ROOT, 'data', 'v3.json'))
    a = ap.parse_args()
    Z = load('lens'); C = load('core'); V3 = load('v3'); X = load('extra'); MO = load('more'); NET = load('net')
    if 'v22_walk' not in Z:
        for k in KEYS: Z['v22_' + k] = Z[k]
    if 'v22_edge_type' not in V3:
        V3['v22_edge_type'] = V3['edge_type']
    g = lambda k: u8(Z['v22_' + k])
    E = dec(C['edges'], np.int32).reshape(-1, 2); N = dec(C['nodes'], np.float32).reshape(-1, 2)
    ew = dec(C['ew'], np.float32).astype(float); ES = dec(C['e_street'], np.uint16); SN = C['snames']
    mid = (N[E[:, 0]] + N[E[:, 1]]) / 2; n = len(ew)
    et = dec(V3['v22_edge_type'], np.uint8).copy(); ped = dec(V3['edge_ped'], np.uint8) > 0
    nz = dec(X['edge_noise'], np.uint8); bph = dec(MO['gtfs']['edge_peak'], np.uint16) / 2.0
    has_path = dec(Z['edge_bike'], np.uint8) > 0

    # ---- 1-2. renovated edges: matched to the named path section, on the same street
    lines = [LineString(p) if len(p) > 1 else Point(p[0]) for p in geo('base', 'bike')]
    BT = STRtree(lines); A = MO['bike_attr']
    stale = np.zeros(n, bool)
    for street, section, year in RENOVATED:
        ks = [i for i, r in enumerate(A) if r[3] == section and r[2] == year]
        if not ks: sys.exit(f'renovation not found in the bike-path layer: {street} / {section}')
        ii = np.where(ES == SN.index(street))[0]
        for e in ii:
            p = Point(mid[e])
            if min(lines[k].distance(p) for k in ks) <= 15: stale[e] = True
    et[stale] |= 8
    V3['edge_type'] = __import__('base64').b64encode(et.tobytes()).decode('ascii')

    w_noise = u8(Z['v22_w_noise']).copy(); w_noise[stale] = np.nan

    # ---- comfort: noise dropped on renovated edges
    comf_old = g('b_comf'); comf = comf_old.copy()
    wn0 = np.nan_to_num(u8(Z['v22_w_noise']))
    comf = np.where(stale, (comf - W_NOISE_COMF * wn0) / (1 - W_NOISE_COMF), comf)
    comf = np.where(np.isnan(comf_old), np.nan, np.clip(comf, 0, 1))

    # ---- 4. the second direction of a one-direction path
    def street_class(noise_cls):
        busy = ((et & 1) > 0) | (bph >= 20) | (noise_cls >= 5)
        medium = (noise_cls == 4) | (bph >= 6)
        return np.where(ped, 'carfree', np.where(busy, 'busy', np.where(medium, 'medium', 'quiet')))
    cls = street_class(np.where(stale, 0, nz))
    other = np.vectorize(DIR_SCORE.get)(cls).astype(float)

    def path(prefix):
        bp = g(prefix + 'b_path'); bd = dec(Z[prefix + 'bdirs'], np.uint8); bq = dec(Z[prefix + 'bq'], np.uint8) / 10.0
        one = (bd == 1) & ~np.isnan(bp)
        return np.where(one, (bq + other) / 2.0, bp), bp

    out = {'b_comf': comf}
    for prefix in ('', 'f_'):
        bp_new, bp_old = path(prefix)
        bike = g(prefix + 'bike'); onp = ~np.isnan(bp_old)
        d = np.where(onp, 0.6 * (bp_new - bp_old) + COMF_PATH * (comf - comf_old), COMF_NOPATH * (comf - comf_old))
        nb = np.clip(bike + np.nan_to_num(d), 0, 1)
        nb = np.where(onp, nb, np.minimum(nb, np.maximum(NOPATH_MAX, bike)))
        out[prefix + 'bike'] = np.where(np.isnan(bike), np.nan, nb); out[prefix + 'b_path'] = bp_new

    # ---- walk: noise out on renovated edges, crossing without its noise part there
    comps = {k: u8(Z['v22_w_noise']) if k == 'noise' else u8(Z['w_' + k]) for k in W_WALK_OLD}
    def block(c):
        p_all, d_all = wmean([(c[k], W_WALK_OLD[k]) for k in W_WALK_OLD])
        p_nof, d_nof = wmean([(c[k], W_WALK_OLD[k]) for k in W_WALK_OLD if k != 'front'])
        use = ((et & 1) > 0) | (p_all >= p_nof)
        return np.where(use, p_all, p_nof), np.where(use, d_all, d_nof)
    b_old, _ = block(comps); b_new, den_new = block({**comps, 'noise': w_noise})
    walk22 = g('walk'); xing22 = g('w_xing')
    corr = dec(Z['corr_m'], np.uint8).astype(float); corr[(corr == 0) | (corr == 255)] = np.nan
    median = (dec(Z['edge_wblvd'], np.uint8) == 1) | (dec(NET['red'], np.uint8) == 1)
    ST = stretches(ES, mid, R)
    def wmed(v, idx):
        vv, ww = v[idx], ew[idx]; ok = ~np.isnan(vv)
        if not ok.any(): return np.nan
        vv, ww = vv[ok], ww[ok]; o = np.argsort(vv); c = np.cumsum(ww[o])
        return vv[o][np.searchsorted(c, c[-1] / 2)]
    xing = xing22.copy()
    for e in np.where(stale)[0]:
        cm = wmed(corr, ST[e]); xw = lin(cm / 2 if median[e] else cm, *XING_WID)
        xing[e] = np.nanmean([xw, u8(Z['w_cross'])[e]])
    # the section-17 block inside walk changes by (b_new - b_old); the crossing part is swapped
    v17 = u8(Z['v17_walk'])
    # rebuild walk exactly as width_v22 does, starting from its own pieces
    lot = u8(Z['w_lot'])
    def walk_of(v17x, den, xg):
        w, _ = wmean([(v17x, den), (xg, float(W_XING)), (lot, float(W_LOT))])
        return np.where(ped, np.maximum(w, PED_FLOOR), w)
    _, den_old = block({**comps})
    w_ref = walk_of(v17 + 0, den_old, xing22)          # reproduces walk22 up to the width delta
    walk = walk22 + (walk_of(v17 + (b_new - b_old), den_new, xing) - w_ref)
    walk = np.where(np.isnan(walk22), np.nan, np.clip(walk, 0, 1))

    def wavg(v, idx):
        vv, ww = v[idx], ew[idx]; ok = ~np.isnan(vv)
        return (vv[ok] * ww[ok]).sum() / ww[ok].sum() if ok.any() else np.nan
    xs = np.array([wavg(xing, ST[i]) for i in range(n)])
    def combined(w, b, t):
        s = (w + b + t) / 3.0
        return np.where(xs < WEAK_XING, np.minimum(s, xs + CAP), s)
    score = combined(walk, out['bike'], u8(Z['transit']))
    f_score = combined(walk, out['f_bike'], u8(Z['f_transit']))

    Z.update({k: enc_u8(v) for k, v in out.items()})
    Z['w_noise'] = enc_u8(w_noise)
    Z.update({'walk': enc_u8(walk), 'w_xing': enc_u8(xing), 'score': enc_u8(score), 'f_score': enc_u8(f_score),
              'stale': __import__('base64').b64encode(stale.astype(np.uint8).tobytes()).decode('ascii'),
              'v23': {'renovated': [list(r) for r in RENOVATED], 'dir_score': DIR_SCORE,
                      'oneway_source': 'GIS layer 636 (open data 106), imported 01.12.2026, plus renovations',
                      'noise_source': 'noise model, 2005-07 traffic; open data 56 updated 26.03.2023'}})
    for path_, obj in ((a.out, Z), (a.v3out, V3)):
        with open(path_, 'w', encoding='utf-8') as f:
            json.dump(obj, f, ensure_ascii=False, separators=(',', ':'))
    print(json.dumps({'stale_edges': int(stale.sum()), 'stale_m': float(ew[stale].sum())}))

if __name__ == '__main__':
    main()
