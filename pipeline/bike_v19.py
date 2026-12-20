"""Section 19ב of the spec (Ido, 20.12.2026): a quiet street with no bike path is rideable.
The middle rule: a quiet two-way street 55, a street without cars 55, a quiet one-way street 40
(with the direction of traffic only), a medium street 15 and a busy road 0, plus up to 10 for comfort.
The ceiling without a path is 65, so a high bike score (80+) still needs a path.

Post-processing on data/lens.json, after lens_v18.py. It touches only edges with no bike path
(today: b_path missing; 2031: f_b_path missing), rescales b_street / f_b_street to the new ceiling
of the street part (55 = 100) and recomputes the bike lens and the combined score, today and in 2031,
with the same weak-link rule as section 18.

Run:  python3 pipeline/bike_v19.py [--out data/lens.json]
Idempotent: the section-18 values are kept under 'v18_*' on the first run, and every run starts from them.
"""
import argparse, json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lens_v18 import ROOT, load, u8, enc_u8, WEAK_XING

OLD = {1.0: 30, 0.83: 25, 0.5: 15, 0.33: 10, 0.0: 0}          # section 16 classes, in points (b_street = pts / 30)
NEW = {1.0: 55, 0.83: 55, 0.5: 15, 0.33: 40, 0.0: 0}          # middle rule
STREET_MAX = 55.0
COMF = 0.10
CAP = 0.15
KEYS = ['bike', 'f_bike', 'b_street', 'f_b_street', 'score', 'f_score']


def street_pts(bs):
    x = np.round(bs, 2)
    pts = np.full(bs.shape, np.nan)
    for k, v in NEW.items():
        pts[np.isclose(x, k)] = v
    return pts


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', default=os.path.join(ROOT, 'data', 'lens.json'))
    a = ap.parse_args()
    Z = load('lens')
    if 'v18_bike' not in Z:
        for k in KEYS:
            Z['v18_' + k] = Z[k]
    g = lambda k: u8(Z['v18_' + k])
    comf = np.nan_to_num(u8(Z['b_comf']))
    walk, transit, f_transit, xing = u8(Z['walk']), u8(Z['transit']), u8(Z['f_transit']), u8(Z['w_xing'])

    def redo(bike, bs, path):
        nop = np.isnan(path) & ~np.isnan(bs)
        # the stored lens must match the section-16 model on these edges before it is changed
        old = np.vectorize(lambda v: OLD.get(round(float(v), 2), np.nan))(bs[nop]) / 100.0 + COMF * comf[nop]
        err = np.nanmax(np.abs(np.round(old, 2) - bike[nop]))
        if err > 0.0101:
            sys.exit(f'bike baseline does not reproduce (max error {err:.3f}); stop')
        pts = street_pts(bs)
        nb, ns = bike.copy(), bs.copy()
        nb[nop] = pts[nop] / 100.0 + COMF * comf[nop]
        ns[nop] = pts[nop] / STREET_MAX
        return nb, ns, nop

    bike, b_street, nop = redo(g('bike'), g('b_street'), u8(Z['b_path']))
    f_bike, f_b_street, f_nop = redo(g('f_bike'), g('f_b_street'), u8(Z['f_b_path']))

    def combined(w, b, t):
        s = (w + b + t) / 3.0
        return np.where(xing < WEAK_XING, np.minimum(s, xing + CAP), s)
    score, f_score = combined(walk, bike, transit), combined(walk, f_bike, f_transit)

    Z.update({'bike': enc_u8(bike), 'f_bike': enc_u8(f_bike), 'b_street': enc_u8(b_street), 'f_b_street': enc_u8(f_b_street),
              'score': enc_u8(score), 'f_score': enc_u8(f_score),
              'v19': {'rule': 'middle', 'points': {'quiet_two_way': 55, 'car_free': 55, 'quiet_one_way': 40, 'medium': 15, 'busy': 0}, 'comf_max': 10}})
    with open(a.out, 'w', encoding='utf-8') as f:
        json.dump(Z, f, ensure_ascii=False, separators=(',', ':'))
    print(json.dumps({'edges_changed_today': int(nop.sum()), 'edges_changed_2031': int(f_nop.sum())}))

if __name__ == '__main__':
    main()
