"""Section 40 (23.12.2026): marked pedestrian crossings from OSM count as crossing points in the spacing component.

Until now w_cross read the block between crossing points as the atlas estimated them (every junction on a local street, only
signals and full junctions on a main road or boulevard), because no open layer of crosswalks exists. OSM (community, approved
by Ido 21.12.2026) maps 5,367 crossings in Tel Aviv-Yafo. tools/osm/match_crosswalks.py splits each block at the OSM crossings
inside it (pipeline/data/cross40.json); a block only gets shorter. The rule is unchanged: standard 100 m on a local street,
200 m on a main road or boulevard, twice the standard = 0.
Then: the spacing term of crossing (the larger of spacing and section 39's crossing anywhere), walking, the combined score with
the weak-link rule. Starts from the values it kept under v39_*, so it can be rerun on its own output:
  python3 pipeline/crosswalks_v40.py --lens data/lens.json --out /tmp/l40.json && cmp data/lens.json /tmp/l40.json
"""
import argparse, base64, json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lens_v18 import ROOT, load, dec, u8, enc_u8, wmean, W_WALK_OLD, W_XING, W_LOT, PED_FLOOR, WEAK_XING
from width_v22 import stretches, R, CAP

W_SW = 10.0
KEYS = ['walk', 'score', 'f_score', 'w_xing', 'w_cross', 'block_m']


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--lens', default=os.path.join(ROOT, 'data', 'lens.json'))
    ap.add_argument('--out', default=os.path.join(ROOT, 'data', 'lens.json'))
    a = ap.parse_args()
    Z = json.load(open(a.lens, encoding='utf-8')); C = load('core'); V3 = load('v3')
    if 'v39_walk' not in Z:
        for k in KEYS: Z['v39_' + k] = Z[k]
    base = {k: Z['v39_' + k] for k in KEYS}
    X = json.load(open(os.path.join(ROOT, 'pipeline', 'data', 'cross40.json')))
    blk0 = dec(base['block_m'], np.uint16).astype(float); blk1 = np.minimum(blk0, dec(X['blk'], np.uint16).astype(float))
    wc0 = u8(base['w_cross'])
    et = dec(V3['edge_type'], np.uint8); free = (dec(V3['edge_ped'], np.uint8) > 0) | ((et & 4) > 0)
    # the standard of each edge, read back from the stored component where it can be (w = (2 std - block) / std), else by class
    with np.errstate(all='ignore'):
        std_read = np.round(blk0 / (2 - wc0), -2)
    main_ = ((et & 1) > 0) | (dec(Z['edge_wblvd'], np.uint8) == 1)
    std = np.where((wc0 > 0.02) & (wc0 < 0.98) & np.isin(std_read, (100, 200)), std_read, np.where(main_, 200.0, 100.0))
    wc1 = np.where(np.isnan(wc0) | (blk1 >= blk0), wc0, np.clip((2 * std - blk1) / std, 0, 1))
    wc1 = np.where(np.isnan(wc0), wc0, np.fmax(wc0, wc1))

    # crossing: only its spacing term moves; the term is the larger of spacing and "anywhere" (section 39)
    corr = dec(Z['corr_m'], np.uint8).astype(float); corr[(corr == 0) | (corr == 255)] = np.nan
    nmeas = np.maximum(1, (~np.isnan(corr)).astype(int) + (~np.isnan(u8(Z['v22_w_noise']))).astype(int) + (~np.isnan(wc0)).astype(int))
    anyw = u8(Z['x_any']) if 'x_any' in Z else np.full(len(wc0), np.nan)
    g0 = np.where(np.isnan(anyw), wc0, np.fmax(wc0, anyw)); g1 = np.where(np.isnan(anyw), wc1, np.fmax(wc1, anyw))
    xing0 = u8(base['w_xing'])
    xing = np.where(np.isnan(xing0) | free, xing0, np.clip(xing0 + np.nan_to_num(g1 - g0) / nmeas, 0, 1))

    W = {k: float(v) for k, v in W_WALK_OLD.items() if k != 'noise'}; W.update(xing=float(W_XING), lot=float(W_LOT), sw=W_SW)
    c = {k: u8(Z['w_' + k]) for k in W}; c['xing'] = xing0; c['cross'] = wc0
    def lens(cr, xg):
        cc = dict(c, cross=cr, xing=xg); parts = [(cc[k], W[k]) for k in W]
        al = wmean(parts)[0]; no = wmean([(cc[k], W[k]) for k in W if k != 'front'])[0]
        v = np.where(((et & 1) > 0) | (al >= no), al, no)
        return np.where(free, np.maximum(v, PED_FLOOR), v)
    walk0 = u8(base['walk'])
    walk = np.where(np.isnan(walk0), np.nan, np.clip(walk0 + np.nan_to_num(lens(wc1, xing) - lens(wc0, xing0)), 0, 1))
    E = dec(C['edges'], np.int32).reshape(-1, 2); nxy = dec(C['nodes'], np.float32).reshape(-1, 2); ew = dec(C['ew'], np.float32)
    ES = dec(C['e_street'], np.uint16); m = len(ew); mid = (nxy[E[:, 0]] + nxy[E[:, 1]]) / 2; ST = stretches(ES, mid, R)
    def avg(v, i):
        ok = ~np.isnan(v[i]); return (v[i][ok] * ew[i][ok]).sum() / ew[i][ok].sum() if ok.any() else np.nan
    xs = np.array([avg(xing, ST[i]) for i in range(m)])
    def combined(w, b, t):
        s = (w + b + t) / 3.0; return np.where(xs < WEAK_XING, np.minimum(s, xs + CAP), s)
    out = {'w_cross': wc1, 'w_xing': xing, 'walk': walk, 'score': combined(walk, u8(Z['bike']), u8(Z['transit'])),
           'f_score': combined(walk, u8(Z['f_bike']), u8(Z['f_transit']))}
    still = np.abs(np.nan_to_num(wc1) - np.nan_to_num(wc0)) < 0.005
    for k, v in out.items(): out[k] = np.where(still, u8(base[k]), v)
    Z.update({k: enc_u8(v) for k, v in out.items()})
    Z['block_m'] = base64.b64encode(blk1.astype(np.uint16).tobytes()).decode('ascii')   # the length itself is always the new one: the texts quote it
    Z['x_osmx'] = X['n']
    Z['v40'] = {'src': X['src'], 'reach_m': 12, 'end_m': 25}
    with open(a.out, 'w', encoding='utf-8') as f: json.dump(Z, f, ensure_ascii=False, separators=(',', ':'))
    km = lambda k: round(float(ew[k].sum() / 1000), 1)
    dw = (u8(Z['walk']) - walk0)[~still]
    print(json.dumps({'cross_changed_km': km(~still), 'walk_delta_p10_p50_p90': [round(float(x) * 100, 1) for x in np.percentile(dw, [10, 50, 90])] if len(dw) else []}))


if __name__ == '__main__':
    main()
