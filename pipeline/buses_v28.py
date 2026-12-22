#!/usr/bin/env python3
"""Section 28 (22.12.2026): bus lines on the seafront.

The timetable matching had put part of the Herbert Samuel bus lines on the promenade next to it (הטיילת ע"ש שלמה להט), a path with no
cars and no buses, 1-13 m away. Counts, bus lanes and measured speeds move to the nearest Herbert Samuel edge; the promenade gets none.
Then the two components that depend on them (bus lane, bus speed) and the transit lens are recomputed on those two streets only.

Run before noise_v27.py, which rebuilds the combined score and the neighbourhood averages from the transit lens. Idempotent.
"""
import base64, json, os, sys
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W = {'t_freq': 35, 't_acc': 25, 't_speed': 25, 't_pri': 15, 't_rapid': 20}      # lens_v18.W_TRANSIT
W_BUSY = {**W, 't_freq': 20, 't_speed': 40}                                      # lens_v18.W_TRANSIT_BUSY, 30+ buses an hour
NEAR = 45.0


def dec(s, t): return np.frombuffer(base64.b64decode(s), dtype=t).copy()
def enc(a): return base64.b64encode(a.tobytes()).decode()
def u8(s): v = dec(s, np.uint8).astype(float); v[v == 255] = np.nan; return v / 100.0
def e8(v): return enc(np.where(np.isnan(v), 255, np.round(np.nan_to_num(v) * 100)).astype(np.uint8))


def wmean(Z, peak, freq='t_freq', acc='t_acc', rapid='t_rapid'):
    s = w = 0; busy = peak / 2 >= 30
    for k, c in ((freq, 't_freq'), (acc, 't_acc'), ('t_speed', 't_speed'), ('t_pri', 't_pri'), (rapid, 't_rapid')):
        wt = np.where(busy, W_BUSY[c], W[c]).astype(float); v = u8(Z[k]); ok = ~np.isnan(v); s = s + np.where(ok, np.nan_to_num(v) * wt, 0); w = w + ok * wt
    return np.where(w > 0, s / np.maximum(w, 1), np.nan)


def main():
    p = lambda f: os.path.join(ROOT, 'data', f + '.json')
    load = lambda f: json.load(open(p(f), encoding='utf-8'))
    C, MO, Z, OB = load('core'), load('more'), load('lens'), load('obus'); G = MO['gtfs']
    E = dec(C['edges'], np.uint32).reshape(-1, 2).astype(int); N = dec(C['nodes'], np.float32).reshape(-1, 2).astype(float)
    mid = (N[E[:, 0]] + N[E[:, 1]]) / 2; S = dec(C['e_street'], np.uint16)
    norm = lambda t: t.replace('"', '').replace('״', '')
    find = lambda t: np.where(S == next(i for i, x in enumerate(C['snames']) if norm(x) == t))[0]
    prom, road = find('הטיילת עש שלמה להט'), find('הרברט סמואל')
    for k, f in (('transit', 't_'), ('f_transit', 'f_')):                       # the stored lens must be reproducible from its parts
        chk = wmean(Z, dec(G['edge_peak'], np.uint16), *(() if f == 't_' else ('f_t_freq', 'f_t_acc', 'f_t_rapid'))); err = np.nanmax(np.abs(np.round(chk, 2) - u8(Z[k])))
        if err > 0.0101: sys.exit(f'{k} does not reproduce from its components ({err:.3f}); stop')
    A = {k: dec(G[k], t) for k, t in (('edge_peak', np.uint16), ('edge_day', np.uint16), ('edge_buslane', np.uint8))}
    O = {k: dec(OB[k], t) for k, t in (('v', np.uint8), ('c', np.uint8), ('n', np.uint16), ('v0', np.uint8), ('n0', np.uint16))}
    sp = u8(Z['t_speed']); pri = u8(Z['t_pri']); moved = 0
    if A['edge_peak'][prom].max() > 0:
        for q in road:
            d = np.hypot(*(mid[prom] - mid[q]).T); n = prom[(d <= NEAR) & (A['edge_peak'][prom] > 0)]
            if not len(n): continue
            n = n[np.argmin(np.hypot(*(mid[n] - mid[q]).T))]
            if A['edge_peak'][n] <= A['edge_peak'][q]: continue
            for k in A: A[k][q] = max(A[k][q], A[k][n])
            if np.isnan(sp[q]): sp[q] = sp[n]
            for a, b in ((('v', 'c', 'n'), 'n'), (('v0', 'n0'), 'n0')):             # Open Bus: measured speed and number of pairs
                if O[b][n] > O[b][q]:
                    for k in a: O[k][q] = O[k][n]
            moved += 1
        for k in A: A[k][prom] = 0; G[k] = enc(A[k])
        for k in O: O[k][prom] = 0; OB[k] = enc(O[k])
        sp[prom] = np.nan; pri[prom] = np.nan
        need = A['edge_peak'][road] / 2 >= 6
        pri[road] = np.where(need, np.where(A['edge_buslane'][road] > 0, 1.0, 0.0), np.nan)
        Z['t_speed'] = e8(sp); Z['t_pri'] = e8(pri)
        ix = np.r_[prom, road]
        for k, a in (('transit', ()), ('f_transit', ('f_t_freq', 'f_t_acc', 'f_t_rapid'))):
            v = u8(Z[k]); nv = wmean(Z, A['edge_peak'], *a); print(k, 'promenade', round(np.nanmean(v[prom]), 3), '->', round(np.nanmean(nv[prom]), 3), '| Herbert Samuel', round(np.nanmean(v[road]), 3), '->', round(np.nanmean(nv[road]), 3)); v[ix] = nv[ix]; Z[k] = e8(v)
        for f, o in (('more', MO), ('lens', Z), ('obus', OB)):
            with open(p(f), 'w', encoding='utf-8') as fh: json.dump(o, fh, ensure_ascii=False, separators=(',', ':'))
    print(json.dumps({'edges_filled': moved, 'road_edges_without_buses': int((A['edge_peak'][road] == 0).sum())}))


if __name__ == '__main__':
    main()
