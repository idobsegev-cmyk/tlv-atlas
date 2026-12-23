"""Section 30 (approved by Ido, 23.12.2026): a business belongs to the street of its registered address.

What was wrong. act100 (open businesses per 100 m of block) gave every business to the nearest street segment. The point of a
business is the point of its address, which on a corner or a deep plot is often closer to the side street. On Levinsky market
or on Etzel in HaTikva most shops were counted on the lanes that cross it, and the main street looked dead.

What this does. 99% of the points in the municipal business register sit on a point of the municipal address layer (under 1.5 m), so
the street of the address is known. The business is counted on the nearest segment of that street, up to 60 m away. A business
whose address street is not in the network keeps its segment. The rest of the component is as it was: per 100 m of block, 6 = 0,
15 = 100, and on a local street it counts only when it helps.

Then: walking (the frontage part of the mean), cycling comfort (a third of it), the combined score with the weak-link rule, 2031,
and the neighbourhood averages. The values it replaced are kept in pipeline/data/front30.json, outside the site. It runs after
noise_v27.py, which starts from them:

  python3 pipeline/noise_v27.py --out /tmp/a.json
  python3 pipeline/frontage_v30.py --lens /tmp/a.json --out data/lens.json
"""
import argparse, base64, json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lens_v18 import ROOT, load, dec, u8, enc_u8, wmean, W_WALK_OLD, W_XING, W_LOT, PED_FLOOR, WEAK_XING
from width_v22 import stretches, R, CAP
from noise_v24 import COMF_PATH, COMF_NOPATH, NOPATH_MAX
from noise_v27 import DB_X, DB_P

ON_ADDRESS, REACH, ZERO, FULL = 1.5, 60.0, 6.0, 15.0
CELL = 80.0
ONE_MIN, ONE_SHARE = 15, 0.5
BASE = os.path.join(ROOT, 'pipeline', 'data', 'front30.json')


def grid(xy):
    g = {}
    for i, (x, y) in enumerate(xy): g.setdefault((int(x // CELL), int(y // CELL)), []).append(i)
    return {k: np.array(v) for k, v in g.items()}


def around(g, p):
    cx, cy = int(p[0] // CELL), int(p[1] // CELL)
    a = [g[(i, j)] for i in range(cx - 1, cx + 2) for j in range(cy - 1, cy + 2) if (i, j) in g]
    return np.concatenate(a) if a else np.empty(0, int)


def seg_dist(p, a, b):
    d = b - a; l2 = (d ** 2).sum(1); l2[l2 == 0] = 1
    t = np.clip(((p - a) * d).sum(1) / l2, 0, 1)
    return np.hypot(*(a + d * t[:, None] - p).T)


def blocks(E, m):
    """segments joined through nodes where exactly two of them meet: the block that act100 is counted on"""
    p = np.arange(m)
    def f(a):
        while p[a] != a: p[a] = p[p[a]]; a = p[a]
        return a
    at = {}
    for e in range(m):
        for n in E[e]: at.setdefault(int(n), []).append(e)
    for l in at.values():
        if len(l) == 2: p[f(l[0])] = f(l[1])
    return np.array([f(e) for e in range(m)])


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--lens', required=True, help='the output of noise_v27.py'); ap.add_argument('--out', default='/tmp/lens_v30.json'); a = ap.parse_args()
    C, X, V3 = load('core'), load('extra'), load('v3')
    with open(a.lens, encoding='utf-8') as f: Z = json.load(f)
    if 'v30' in Z: sys.exit('section 30 is already in this file: run noise_v27.py first and give its output')
    if not os.path.exists(BASE):
        with open(BASE, 'w', encoding='utf-8') as f: json.dump({k: Z[k] for k in ('act100', 'w_front')}, f, separators=(',', ':'))
    with open(BASE, encoding='utf-8') as f: Z.update(json.load(f))
    N = dec(C['nodes'], np.float32).reshape(-1, 2).astype(float); E = dec(C['edges'], np.int32).reshape(-1, 2)
    ew = dec(C['ew'], np.float32).astype(float); ES = dec(C['e_street'], np.uint16); m = len(ew)
    mid = (N[E[:, 0]] + N[E[:, 1]]) / 2; P0, P1 = N[E[:, 0]], N[E[:, 1]]
    grp = dec(X['biz_g'], np.uint8); B = dec(X['biz_xy'], np.int16).reshape(-1, 2).astype(float)[(grp >= 1) & (grp <= 5)]
    AX = dec(C['a_xy'], np.float32).reshape(-1, 2).astype(float); AS = dec(C['a_street'], np.uint16)
    ids = {}
    for sid, pair in enumerate(zip(C['snames'], C['snames0'])):
        for n in pair: ids.setdefault(n, set()).add(sid)
    ge, ga = grid(mid), grid(AX)
    near = np.full(len(B), -1); own = np.full(len(B), -1); on = moved = 0
    for k, b in enumerate(B):
        c = around(ge, b)
        if len(c):
            q = seg_dist(b, P0[c], P1[c]); j = int(np.argmin(q))
            if q[j] <= 40: near[k] = own[k] = c[j]
        w = around(ga, b)
        if not len(w): continue
        d = np.hypot(*(AX[w] - b).T); i = int(np.argmin(d))
        if d[i] >= ON_ADDRESS: continue
        on += 1; sids = ids.get(C['anames'][AS[w[i]]], set())
        if not sids or (near[k] >= 0 and ES[near[k]] in sids) or not len(c): continue
        c = c[np.isin(ES[c], list(sids))]
        if not len(c): continue
        q = seg_dist(b, P0[c], P1[c]); j = int(np.argmin(q))
        if q[j] <= REACH: own[k] = c[j]; moved += 1

    # streets where one address holds at least half of the trade, on the whole street or on its part in that neighbourhood (a mall,
    # an office tower, a bus station): for the words, not for the index
    nh = dec(X['node_hood'], np.uint8); eh = nh[E[:, 0]]
    at, inh = {}, {}
    for k in np.nonzero(own >= 0)[0]:
        s, h, q = int(ES[own[k]]), int(eh[own[k]]), (int(B[k][0]), int(B[k][1]))
        c = at.setdefault(s, {}); c[q] = c.get(q, 0) + 1
        c = inh.setdefault((s, h), {}); c[q] = c.get(q, 0) + 1
    one = []
    for (s, h), c in sorted(inh.items()):
        q = max(c, key=lambda p: (c[p], p)); n, th, t = c[q], sum(c.values()), sum(at[s].values())
        if n >= ONE_MIN and n >= ONE_SHARE * th: one.append([s, h, n, th, t, q[0], q[1]])

    g = blocks(E, m); L = np.bincount(g, ew, minlength=m)[g]
    cnt = lambda s: np.bincount(g, np.bincount(s[s >= 0], minlength=m), minlength=m)[g] / np.maximum(L, 1) * 100
    act0 = dec(Z['act100'], np.uint16) / 10.0
    same = float(np.mean(np.abs(cnt(near) - act0) <= 0.11))            # the stored measure is this count on nearly every segment
    act1 = np.clip(act0 + cnt(own) - cnt(near), 0, None)
    lin = lambda v: np.clip((v - ZERO) / (FULL - ZERO), 0, 1)
    f0, f1 = u8(Z['w_front']), lin(act1)
    assert np.nanmax(np.abs(np.round(lin(act0), 2) - f0)) <= 0.011, 'w_front no longer follows act100'

    # ---- walking: only the frontage part of the weighted mean moves, before the noise points
    et = dec(V3['edge_type'], np.uint8); free = (dec(V3['edge_ped'], np.uint8) > 0) | ((et & 4) > 0)
    W = {k: float(v) for k, v in W_WALK_OLD.items() if k != 'noise'}; W.update(xing=float(W_XING), lot=float(W_LOT))
    def lens(front):
        c = {k: (front if k == 'front' else u8(Z['w_' + k])) for k in W}
        al = wmean([(c[k], W[k]) for k in W])[0]; no = wmean([(c[k], W[k]) for k in W if k != 'front'])[0]
        v = np.where(((et & 1) > 0) | (al >= no), al, no)
        return np.where(free, np.maximum(v, PED_FLOOR), v)
    walk0 = u8(Z['walk']); pts = np.interp(dec(Z['noise_db'], np.uint8).astype(float), DB_X, DB_P) / 100.0
    follows = float(np.nanmean(np.abs(np.clip(lens(f0) + pts, 0, 1) - walk0) <= 0.03))
    walk = np.where(np.isnan(walk0), np.nan, np.clip(walk0 + np.nan_to_num(lens(f1) - lens(f0)), 0, 1))

    # ---- cycling comfort: the mean of shade, frontage and green beside the street
    comf0 = u8(Z['b_comf']); comf = np.where(np.isnan(comf0), np.nan, np.clip(comf0 + (f1 - f0) / 3, 0, 1))
    out = {'w_front': f1, 'walk': walk, 'b_comf': comf}
    for pre in ('', 'f_'):
        b0 = u8(Z[pre + 'bike']); onp = ~np.isnan(u8(Z[pre + 'b_path']))
        b = np.clip(b0 + np.where(onp, COMF_PATH, COMF_NOPATH) * np.nan_to_num(comf - comf0), 0, 1)
        out[pre + 'bike'] = np.where(np.isnan(b0), np.nan, np.where(onp, b, np.minimum(b, np.maximum(b0, NOPATH_MAX))))

    xing = u8(Z['w_xing']); ST = stretches(ES, mid, R)
    def avg(v, i):
        ok = ~np.isnan(v[i]); return (v[i][ok] * ew[i][ok]).sum() / ew[i][ok].sum() if ok.any() else np.nan
    xs = np.array([avg(xing, ST[i]) for i in range(m)])
    def combined(w, b, t):
        s = (w + b + t) / 3.0; return np.where(xs < WEAK_XING, np.minimum(s, xs + CAP), s)
    out['score'] = combined(walk, out['bike'], u8(Z['transit'])); out['f_score'] = combined(walk, out['f_bike'], u8(Z['f_transit']))
    # segments where nothing moved keep their stored bytes
    still = np.abs(act1 - act0) < 0.05
    for k, v in out.items():
        s0 = u8(Z[k]); out[k] = np.where(still, s0, v)
    Z.update({k: enc_u8(v) for k, v in out.items()})
    Z['act100'] = base64.b64encode(np.round(np.minimum(act1, 6500) * 10).astype(np.uint16).tobytes()).decode('ascii')
    # neighbourhood averages, by the rule of noise_v27.py
    for h, o in enumerate(Z['hoods']):
        if not o: continue
        i = np.nonzero(eh == h)[0]
        for k, v in (('walk', 'walk'), ('bike', 'bike'), ('score', 'score'), ('score_f', 'f_score')):
            q = avg(u8(Z[v]), i)
            if q == q: o[k] = round(float(q) * 100, 1)
    Z['v30'] = {'on_address': ON_ADDRESS, 'reach_m': REACH, 'one': one}    # street id, neighbourhood, businesses at that address, on the street in the neighbourhood, on the whole street, x, y
    with open(a.out, 'w', encoding='utf-8') as f: json.dump(Z, f, ensure_ascii=False, separators=(',', ':'))
    print(json.dumps({'businesses': int(len(B)), 'on_an_address_point': round(on / len(B), 4), 'moved_to_their_street': moved,
                      'stored_measure_reproduced': round(same, 4), 'walking_lens_reproduced': round(follows, 4), 'segments_changed_km': round(float(ew[~still].sum() / 1000), 1)}))


if __name__ == '__main__':
    main()
