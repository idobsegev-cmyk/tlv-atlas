"""Section 57 (24.12.2026, Ido): less noise on streets of one lane, above all where the speed limit is 30.

The levels come from pipeline/data/noise57.json (pipeline/noise_model/noise_lanes57.py says what was put right and why): on streets of one lane a
direction the model used 28 km/h everywhere, articulated trucks, walls without gaps, and no row of parked cars between the wheels and the pavement;
on main streets where the sign says 30 it used 40.
Traffic volumes are not touched, so crossing and the busy/quiet class of cycling stay as they were. What moves is the noise points alone:
  walking   + the difference in points (section 27: 50 dB and below +10, 55 to 60 dB 0, 75 dB -30)
  cycling   + 0.75 of it, under the same ceilings for a street without a path (65, or 80 when it is calm)
  combined  the mean of the three lenses, with the weak-link rule
and the neighbourhood averages. No street gets louder by this step. Runs last, after links_v55. Keeps what it replaced under v57, so it can be run again on its own output:
  python3 pipeline/noise_v57.py [--lens A --out B]        --undo puts back what it replaced (before any earlier step is run again)
"""
import argparse, base64, json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lens_v18 import ROOT, load, dec, u8, enc_u8, WEAK_XING
from width_v22 import stretches, R, CAP
from noise_v24 import NOPATH_MAX
from noise_v27 import points, BAR, CALM_MAX

BIKE = .75
KEYS = ['walk', 'bike', 'f_bike', 'score', 'f_score', 'w_noise', 'noise_db', 'hoods']


def main():
    f = os.path.join(ROOT, 'data', 'lens.json'); ap = argparse.ArgumentParser(); ap.add_argument('--lens', default=f); ap.add_argument('--out', default=f); ap.add_argument('--undo', action='store_true'); a = ap.parse_args()
    with open(a.lens, encoding='utf-8') as q: Z = json.load(q)
    if 'v57' not in Z: Z['v57'] = {k: Z[k] for k in KEYS}
    for k in KEYS: Z[k] = json.loads(json.dumps(Z['v57'][k]))

    def write():
        with open(a.out, 'w', encoding='utf-8') as q: json.dump(Z, q, ensure_ascii=False, separators=(',', ':'))
    if a.undo: Z.pop('v57'); write(); print('undone'); return
    with open(os.path.join(ROOT, 'pipeline', 'data', 'noise57.json'), encoding='utf-8') as q: NZ = json.load(q)
    C, X = load('core'), load('extra'); ew = dec(C['ew'], np.float32).astype(float); ES = dec(C['e_street'], np.uint16); m = len(ew)
    E = dec(C['edges'], np.int32).reshape(-1, 2); N = dec(C['nodes'], np.float32).reshape(-1, 2); mid = (N[E[:, 0]] + N[E[:, 1]]) / 2
    db0 = dec(Z['noise_db'], np.uint8); one = (dec(NZ['one'], np.uint8) > 0) & (dec(Z['veh_src'], np.uint8) != 3)
    db1 = np.where(one, np.minimum(db0, dec(NZ['db'], np.uint8)), db0).astype(np.uint8); ch = db1 < db0
    dp = (points(db1.astype(float)) - points(db0.astype(float))) / 100
    u = {k: u8(Z[k]) for k in ('walk', 'bike', 'f_bike', 'score', 'f_score')}; t = {'': u8(Z['transit']), 'f_': u8(Z['f_transit'])}
    walk = np.clip(u['walk'] + dp, 0, 1); new = {'walk': walk}
    for p in ('', 'f_'):
        onp = ~np.isnan(u8(Z[p + 'b_path'])); st = u8(Z[p + 'b_street']); b0 = u[p + 'bike']
        top = np.where(onp, 1.0, np.where(np.isclose(st, 1), CALM_MAX, NOPATH_MAX))
        new[p + 'bike'] = np.minimum(b0 + BIKE * dp, np.fmax(b0, top))
    xing = u8(Z['w_xing']); ST = stretches(ES, mid, R)
    def avg(v, i):
        ok = ~np.isnan(v[i]); return (v[i][ok] * ew[i][ok]).sum() / ew[i][ok].sum() if ok.any() else np.nan
    xs = np.array([avg(xing, ST[i]) if ch[i] else np.nan for i in range(m)])
    def combined(w, b, tr):
        s = (w + b + tr) / 3.0; return np.where(xs < WEAK_XING, np.minimum(s, xs + CAP), s)
    for p in ('', 'f_'): new[p + 'score'] = np.clip(u[p + 'score'] + combined(walk, new[p + 'bike'], t[p]) - combined(u['walk'], u[p + 'bike'], t[p]), 0, 1)
    enc = lambda x: base64.b64encode(np.asarray(x, np.uint8).tobytes()).decode('ascii')
    for k, v in new.items(): Z[k] = enc(np.where(ch, dec(enc_u8(v), np.uint8), dec(Z[k], np.uint8)))
    Z['noise_db'] = enc(db1); Z['w_noise'] = enc(np.where(ch, dec(enc_u8(np.clip((BAR[1] - db1.astype(float)) / (BAR[1] - BAR[0]), 0, 1)), np.uint8), dec(Z['w_noise'], np.uint8)))

    eh = dec(X['node_hood'], np.uint8)[E[:, 0]]
    for h, o in enumerate(Z['hoods']):
        if not o: continue
        i = np.nonzero(eh == h)[0]
        for k, v in (('walk', 'walk'), ('bike', 'bike'), ('score', 'score'), ('score_f', 'f_score')):
            q = avg(u8(Z[v]), i)
            if q == q and ch[i].any(): o[k] = round(float(q) * 100, 1)
    write()
    km = lambda k: round(float(ew[k].sum()) / 1000, 1); av = lambda x, k: round(float(np.nansum(x[k] * ew[k]) / ew[k][~np.isnan(x[k])].sum()) * 100, 1); al = np.ones(m, bool)
    print(json.dumps({'one_lane_km': km(one), 'quieter_km': km(ch), 'dB_less_on_them': round(float(np.average(db0[ch].astype(float) - db1[ch], weights=ew[ch])), 1),
                      'up_to_60dB_km': [km((db0 <= 60) & (db0 > 0)), km((db1 <= 60) & (db1 > 0))],
                      'city': {k: [av(u[k], al), av(u8(Z[k]), al)] for k in ('score', 'walk', 'bike')},
                      'one_lane_streets': {k: [av(u[k], one), av(u8(Z[k]), one)] for k in ('score', 'walk', 'bike')},
                      'score_up_3_km': km(u8(Z['score']) - u['score'] >= .03)}, ensure_ascii=False))


if __name__ == '__main__':
    main()
