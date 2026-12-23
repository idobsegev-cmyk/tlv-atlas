"""Section 44 (24.12.2026): a park that is drawn as a street.

Park HaMesila is a street in the city's street layer, so the atlas gave it cars, a missing crossing and a public-transport lens, and called it a
quiet residential street. It is a linear park: no cars, a path along all of it (Ido's note, 23.12: "not a residential street but leisure;
the score is too low"). For the edges of the streets in LINE:
  no cars        edge_ped = 1, traffic 0; crossing and the width between buildings have nothing to measure; the pavement is the whole width
  noise          only what reaches it from the streets around: the level on file less the traffic it was given by mistake. A street with
                 2,200 vehicles a day and nothing loud near it has 54.5 dB in this model (the lowest 5% of 6,853 such edges)
  green          the street is itself a park, so the green part of the cycling comfort is full
  score          the mean of walking and cycling. Nobody waits for a bus inside a park, so public transport is shown and not counted
Run last. Keeps what it replaced under v43_*, and can be run again on its own output.
usage: python3 pipeline/parkline_v44.py            writes data/v3.json (edge_ped) and data/lens.json, prints before and after
       python3 pipeline/parkline_v44.py --undo     puts back what it replaced; run it before any earlier step is run again
       --lens A --out B                            the same on another lens.json, without touching data/v3.json (for the check in CI)
"""
import argparse, base64, json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lens_v18 import ROOT, load, dec, u8, enc_u8, wmean, W_WALK_OLD, W_LOT, PED_FLOOR
from noise_v27 import points

LINE = ['פארק המסילה']
W_SW, W_NOISE_BIKE = 10.0, .75
KEYS = ['walk', 'bike', 'score', 'f_bike', 'f_score', 'w_xing', 'w_cross', 'w_wid', 'w_sw', 'w_noise', 'b_comf', 'noise_db', 'veh', 'veh_src']


def main():
    f = os.path.join(ROOT, 'data', 'lens.json'); ap = argparse.ArgumentParser(); ap.add_argument('--lens', default=f); ap.add_argument('--out', default=f); ap.add_argument('--undo', action='store_true'); a = ap.parse_args()
    C, V3 = load('core'), load('v3', now=True)
    with open(a.lens, encoding='utf-8') as q: Z = json.load(q)

    def write():
        for p, d in ((a.out, Z),) + (((os.path.join(ROOT, 'data', 'v3.json'), V3),) if a.lens == a.out == f else ()):
            with open(p, 'w', encoding='utf-8') as q: json.dump(d, q, ensure_ascii=False, separators=(',', ':'))

    if 'v43' not in Z: Z['v43'] = {k: Z[k] for k in KEYS}
    V3.setdefault('v43_edge_ped', V3['edge_ped'])
    for k in KEYS: Z[k] = Z['v43'][k]
    if a.undo: V3['edge_ped'] = V3.pop('v43_edge_ped'); Z.pop('v43'); Z.pop('v44', None); write(); print('undone'); return
    ped = dec(V3['v43_edge_ped'], np.uint8).copy(); ES = dec(C['e_street'], np.uint16); ew = dec(C['ew'], np.float32).astype(float)
    ix = np.nonzero(np.isin(ES, [i for i, n in enumerate(C['snames']) if n in LINE]))[0]
    db0 = dec(Z['noise_db'], np.uint8).astype(float); db = db0.copy(); own = 54.5 + 10 * np.log10(np.maximum(dec(Z['veh'], np.uint16)[ix] * 100.0, 1) / 2200)
    db[ix] = 10 * np.log10(np.maximum(10 ** (db0[ix] / 10) - 10 ** (own / 10), 10 ** 4.5))
    u = {k: u8(Z[k]).copy() for k in ('walk', 'bike', 'score', 'f_bike', 'f_score', 'w_xing', 'w_cross', 'w_wid', 'w_sw', 'b_comf', 'w_noise')}; before = {k: v[ix].copy() for k, v in u.items()}; pw = points(db)
    g = lambda k: u8(Z[k])[ix]
    for k in ('w_xing', 'w_cross', 'w_wid'): u[k][ix] = np.nan
    u['w_sw'][ix] = 1.0; u['w_noise'][ix] = np.clip((70 - db[ix]) / 17.0, 0, 1)
    w = wmean([(g('w_dest'), W_WALK_OLD['dest']), (g('w_shade'), W_WALK_OLD['shade']), (g('w_lot'), W_LOT), (np.ones(len(ix)), W_SW)])[0]
    u['walk'][ix] = np.clip(np.maximum(w, PED_FLOOR) + pw[ix] / 100, 0, 1)
    u['b_comf'][ix] = (np.nan_to_num(g('w_shade')) + np.nan_to_num(g('w_front')) + 1) / 3
    for pre in ('', 'f_'): u[pre + 'bike'][ix] = np.clip(.6 * g(pre + 'b_path') + .15 * g(pre + 'b_net') + .25 * u['b_comf'][ix] + W_NOISE_BIKE * pw[ix] / 100, 0, 1)
    u['score'][ix] = (u['walk'][ix] + u['bike'][ix]) / 2; u['f_score'][ix] = (u['walk'][ix] + u['f_bike'][ix]) / 2
    for k, v in u.items(): a0 = dec(Z[k], np.uint8).copy(); a0[ix] = dec(enc_u8(v[ix]), np.uint8); Z[k] = base64.b64encode(a0.tobytes()).decode('ascii')
    v = dec(Z['veh'], np.uint16).copy(); s = dec(Z['veh_src'], np.uint8).copy(); q = dec(Z['noise_db'], np.uint8).copy(); v[ix] = 0; s[ix] = 3; q[ix] = np.round(db[ix]); ped[ix] = 1
    enc = lambda a: base64.b64encode(a.tobytes()).decode('ascii'); Z['veh'], Z['veh_src'], Z['noise_db'], V3['edge_ped'] = enc(v), enc(s), enc(q), enc(ped)
    Z['v44'] = {'line': LINE}
    write()
    av = lambda x: round(float(np.nansum(x * ew[ix]) / ew[ix][~np.isnan(x)].sum()) * 100) if (~np.isnan(x)).any() else None
    print('edges', len(ix), 'm', round(ew[ix].sum()), 'dB', round(float(np.average(db0[ix], weights=ew[ix]))), '->', round(float(np.average(db[ix], weights=ew[ix]))))
    for k in ('score', 'walk', 'bike'): print(k, av(before[k]), '->', av(u[k][ix]))


if __name__ == '__main__':
    main()
