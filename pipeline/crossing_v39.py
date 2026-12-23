"""Section 39 (proposal, 23.12.2026, Ido: lane separation, car speed and fences bear on crossing a street): two changes to the
crossing component (walking, weight 15), from tools/osm/match_crossing.py (pipeline/data/xing39.json).

1. A refuge in the middle. Where OSM maps the road as two carriageways running opposite ways (a divided road) and the space
   between them is at least 1.8 m (FHWA, Safe Transportation for Every Pedestrian guide, 2018: a refuge island of 6 ft), the street
   is crossed in two halves, as section 18 already does for walkable boulevards and the street-level LRT: the width term counts
   the lanes of one direction (or half the width where lanes are not tagged). Median = the distance between the two carriageway
   centrelines minus one carriageway (lanes of one direction x 3.25 m; 2 lanes where untagged).
2. Crossing without a crosswalk. Where cars are slow, few lanes are crossed in one go and traffic is light, people cross anywhere,
   so the distance between crosswalks matters less. "Anywhere" is the weakest of three:
     posted speed (city layer 387): 30 km/h = 1, 60 = 0 (50 = 0.33). The chance a pedestrian hit at 50 dies is several times
       the chance at 30 (Tefft, AAA Foundation 2011; Rosen & Sander 2009);
     lanes crossed in one go: 1 = 1, 4 = 0 (or the width that is crossed, 15 m = 1, 35 m = 0, where lanes are not tagged);
     traffic: 3,000 vehicles a day = 1, 15,000 = 0;
   and 0 where OSM maps a fence or railing along the median or the kerb (you cannot cross there). The spacing term of crossing
   becomes the larger of the spacing score and "anywhere".
Everything else in crossing is as it was. Walking takes the new crossing through its weight, the combined score through the
weak-link rule. Starts from the values it kept under v38_*, so it can be rerun on its own output:
  python3 pipeline/crossing_v39.py --lens data/lens.json --out /tmp/l39.json && cmp data/lens.json /tmp/l39.json
"""
import argparse, base64, json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lens_v18 import ROOT, load, dec, u8, enc_u8, wmean, W_WALK_OLD, W_XING, W_LOT, PED_FLOOR, WEAK_XING, XING_WID
from width_v22 import stretches, R, CAP

REFUGE_M, LANE_M, LANES_DEF = 1.8, 3.25, 2.0
XING_LANES = (2.0, 6.0)
ANY_SPEED, ANY_LANES, ANY_WIDTH, ANY_VEH = (30.0, 60.0), (1.0, 4.0), (15.0, 35.0), (3000.0, 15000.0)
W_SW = 10.0
KEYS = ['walk', 'score', 'f_score', 'w_xing']
lin = lambda v, a, b: np.clip((b - v) / (b - a), 0, 1)        # a = 1, b = 0


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--lens', default=os.path.join(ROOT, 'data', 'lens.json'))
    ap.add_argument('--out', default=os.path.join(ROOT, 'data', 'lens.json'))
    a = ap.parse_args()
    Z = json.load(open(a.lens, encoding='utf-8')); C = load('core'); V3 = load('v3'); NET = load('net')
    if 'v38_walk' not in Z:
        for k in KEYS: Z['v38_' + k] = Z[k]
    base = {k: Z['v38_' + k] for k in KEYS}
    X = json.load(open(os.path.join(ROOT, 'pipeline', 'data', 'xing39.json')))
    g8 = lambda k: dec(X[k], np.uint8)
    sep = g8('sep_dm').astype(float); sep = np.where(sep == 255, np.nan, sep / 4.0)
    spd = g8('speed').astype(float); spd[spd == 255] = np.nan
    fence = (g8('fmed') > 0) | (g8('krail') > 0)

    E = dec(C['edges'], np.int32).reshape(-1, 2); nxy = dec(C['nodes'], np.float32).reshape(-1, 2); ew = dec(C['ew'], np.float32)
    ES = dec(C['e_street'], np.uint16); m = len(ew)
    et = dec(V3['edge_type'], np.uint8); ow = (et & 8) > 0
    free = (dec(V3['edge_ped'], np.uint8) > 0) | ((et & 4) > 0)
    split = (dec(Z['edge_wblvd'], np.uint8) == 1) | (dec(NET['red'], np.uint8) == 1)
    corr = dec(Z['corr_m'], np.uint8).astype(float); corr[(corr == 0) | (corr == 255)] = np.nan
    lx = dec(Z['lanes_xing'], np.uint8).astype(float) / 10.0; lx[lx == 0] = np.nan     # lanes crossed in one go (section 30a)
    veh = dec(Z['veh'], np.uint16).astype(float) * 100; vsrc = dec(Z['veh_src'], np.uint8)
    xing0, gap = u8(base['w_xing']), u8(Z['w_cross'])
    nmeas = np.maximum(1, (~np.isnan(corr)).astype(int) + (~np.isnan(u8(Z['v22_w_noise']))).astype(int) + (~np.isnan(gap)).astype(int))

    # ---- 1. refuge: crossed in two halves
    lpd = np.where(np.isnan(lx), LANES_DEF, np.where(split | ow, lx, lx / 2.0))
    median = sep - lpd * LANE_M
    refuge = (median >= REFUGE_M) & ~split & ~ow & ~free
    t_old = np.where(~np.isnan(lx), lin(lx, *XING_LANES), lin(corr, *XING_WID))
    t_new = np.where(~np.isnan(lx), lin(lx / 2.0, *XING_LANES), lin(corr / 2.0, *XING_WID))
    d1 = np.where(refuge, np.nan_to_num(t_new - t_old), 0.0)

    # ---- 2. crossing anywhere
    once = np.where(refuge, lx / 2.0, lx); wid = np.where(refuge | split, corr / 2.0, corr)
    s_l = np.where(~np.isnan(once), lin(once, *ANY_LANES), lin(wid, *ANY_WIDTH))
    s_v = np.where(vsrc == 3, 1.0, lin(veh, *ANY_VEH))
    anyw = np.fmin(np.fmin(lin(spd, *ANY_SPEED), s_l), s_v)
    anyw = np.where(np.isnan(spd) | np.isnan(s_l), np.nan, np.where(fence, 0.0, anyw))
    gap1 = np.where(np.isnan(gap) | np.isnan(anyw), gap, np.fmax(gap, anyw))
    d2 = np.nan_to_num(gap1 - gap)
    xing = np.where(np.isnan(xing0) | free, xing0, np.clip(xing0 + (d1 + d2) / nmeas, 0, 1))

    # ---- walking and the combined score, as section 38 builds them
    W = {k: float(v) for k, v in W_WALK_OLD.items() if k != 'noise'}; W.update(xing=float(W_XING), lot=float(W_LOT), sw=W_SW)
    c = {k: u8(Z['w_' + k]) for k in W}
    def lens(xg):
        cc = dict(c, xing=xg); parts = [(cc[k], W[k]) for k in W]
        al = wmean(parts)[0]; no = wmean([(cc[k], W[k]) for k in W if k != 'front'])[0]
        v = np.where(((et & 1) > 0) | (al >= no), al, no)
        return np.where(free, np.maximum(v, PED_FLOOR), v)
    walk0 = u8(base['walk'])
    walk = np.where(np.isnan(walk0), np.nan, np.clip(walk0 + np.nan_to_num(lens(xing) - lens(xing0)), 0, 1))
    mid = (nxy[E[:, 0]] + nxy[E[:, 1]]) / 2; ST = stretches(ES, mid, R)
    def avg(v, i):
        ok = ~np.isnan(v[i]); return (v[i][ok] * ew[i][ok]).sum() / ew[i][ok].sum() if ok.any() else np.nan
    xs = np.array([avg(xing, ST[i]) for i in range(m)])
    def combined(w, b, t):
        s = (w + b + t) / 3.0; return np.where(xs < WEAK_XING, np.minimum(s, xs + CAP), s)
    out = {'w_xing': xing, 'walk': walk, 'score': combined(walk, u8(Z['bike']), u8(Z['transit'])),
           'f_score': combined(walk, u8(Z['f_bike']), u8(Z['f_transit']))}
    still = np.abs(np.nan_to_num(xing) - np.nan_to_num(xing0)) < 0.005
    for k, v in out.items(): out[k] = np.where(still, u8(base[k]), v)
    Z.update({k: enc_u8(v) for k, v in out.items()})
    Z['x_any'] = enc_u8(anyw)
    Z['x_med'] = base64.b64encode(np.where(refuge, np.clip(np.round(median * 4), 0, 254), np.where(np.isnan(sep), 255, 0)).astype(np.uint8).tobytes()).decode('ascii')
    Z['x_bar'] = base64.b64encode((g8('fmed') + 2 * g8('krail')).astype(np.uint8).tobytes()).decode('ascii')
    Z['x_spd'] = X['speed']
    Z['v39'] = {'refuge_m': REFUGE_M, 'lane_m': LANE_M, 'any_speed': ANY_SPEED, 'any_lanes': ANY_LANES, 'any_width': ANY_WIDTH,
                'any_veh': ANY_VEH, 'src': X['src']}
    with open(a.out, 'w', encoding='utf-8') as f: json.dump(Z, f, ensure_ascii=False, separators=(',', ':'))
    km = lambda k: round(float(ew[k].sum() / 1000), 1)
    dw = (u8(Z['walk']) - walk0)[~still]
    print(json.dumps({'refuge_km': km(refuge), 'anywhere_known_km': km(~np.isnan(anyw)), 'anywhere_ge_0.67_km': km(anyw >= 0.67),
                      'fence_km': km(fence), 'xing_changed_km': km(~still),
                      'walk_delta_p10_p50_p90': [round(float(x) * 100, 1) for x in np.percentile(dw, [10, 50, 90])] if len(dw) else []}))


if __name__ == '__main__':
    main()
