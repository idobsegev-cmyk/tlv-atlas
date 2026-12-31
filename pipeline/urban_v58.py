"""Section 58 (24-25.12.2026, Ido): the urban index. A street is worth what it is and what it brings you to.

The combined score was the mean of the walking, cycling and transit lenses, so a quiet, shaded street in a neighbourhood with nothing to walk to
could score as high as a street in the middle of the city. Ido's notes (Nofei Yam, Tochnit Lamed, Shtreichman: "a quiet street is good only if the
streets around it meet people's needs") and his decisions of 24.12 set the model:

  score = street^(1/3) x surroundings^(2/3), and never more than surroundings + 15

  street        what it is like to be on the street itself: the walking lens without its daily-needs part (0.5), cycling (0.3; on a street without
                a path, a quiet street counts fully only if it joins the network: x (0.75 + 0.25 x network)), and the bus on the street, speed and
                bus lane, where it was measured (0.2). A boulevard gets +10 on walking for its shaded middle walk.
  surroundings  what you reach on foot, along the walking network (not in a straight line). Anything past a road that is hard to cross (crossing
                score under 30, crossed from a side street to a side street) counts half:
                  shops and services in 400 m (food, cafes and restaurants, retail, services, culture; offices half)   20   log, 20 = 0, 250 = 100
                  public places in 400 m (community, culture, schools, sports courts, playgrounds, fitness)           10   log, 1 = 0, 13 = 100
                  variety: how many of the five kinds have 5 or more                                                  10
                  the 7 daily needs (w_dest, as before)                                                               15
                  junctions in 400 m (a connected network)                                                            15   10 = 0, 45 = 100
                  transit: frequency 0.4, rail or LRT 0.4, bike-share stations in 400 m 0.2                            15
                  residents in 800 m                                                                                   5   5,000 = 0, 25,000 = 100
                  the sea, the promenade, a park of 3 ha or more, or a linear park                                     10   400 m = 100, 1,500 m = 0
  A linear park (section 44) is a place in itself and keeps at least its street score (Ido: Park HaMesila 90 and up).
  Where the weak-link rule held the old score down, the new score is no higher than the old one.

The same for 2031, with the future transit and cycling. The lenses themselves (walk, bike, transit) are not touched. New keys: u_street, u_surr and
its parts u_shop, u_pub, u_mix, u_net, u_tr, u_pop, u_sea (0-100 each, for the cards), f_u_surr, and the neighbourhood means. Runs last, after
noise_v57. Keeps what it replaced under v58, so it can be run again on its own output:
  python3 pipeline/urban_v58.py [--lens A --out B]        --undo puts back what it replaced
"""
import argparse, base64, heapq, json, os, sys
from collections import defaultdict
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lens_v18 import ROOT, load, dec, u8, enc_u8

KEYS = ['score', 'f_score', 'hoods']
NEW = ['u_street', 'u_surr', 'f_u_surr', 'u_shop', 'u_pub', 'u_mix', 'u_net', 'u_tr', 'u_pop', 'u_sea']
HARD = 0.30
PUBLIC = [('culture', 0), ('community', 0), ('school_all', 0), ('playground', 30), ('courts', 60), ('fitness', 30)]


def lin(v, lo, hi):
    return np.clip((v - lo) / (hi - lo), 0, 1)


def lg(v, lo, hi):
    return np.clip(np.log(np.maximum(v, 1e-9) / lo) / np.log(hi / lo), 0, 1)


def snapper(N, cell=60, lim=150):
    G = defaultdict(list)
    for i, (x, y) in enumerate(N): G[(int(x // cell), int(y // cell))].append(i)
    def snap(P):
        out = np.full(len(P), -1)
        for k, (x, y) in enumerate(P):
            cx, cy = int(x // cell), int(y // cell); best, bd = -1, lim * lim
            for dx in (-1, 0, 1):
                for dy in (-1, 0, 1):
                    for j in G.get((cx + dx, cy + dy), ()):
                        d = (N[j, 0] - x) ** 2 + (N[j, 1] - y) ** 2
                        if d < bd: bd, best = d, j
            out[k] = best
        return out
    return snap


def dedup(P, r):
    if not r: return P
    keep = []
    for p in P:
        if all((p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 > r * r for q in keep): keep.append(p)
    return np.array(keep).reshape(-1, 2)


def reach(N, E, ew, hard, W, pop, sources=None):
    """for every node: the weighted counts within 400 m and the residents within 800 m, along the network; past a hard road half"""
    n = len(N); deg = np.bincount(E.ravel(), minlength=n); through = (np.bincount(E[hard].ravel(), minlength=n) >= 2).tolist()
    inter = (deg >= 3).astype(float)
    adj = [[] for _ in range(n)]
    for (u, v), L, h in zip(E.tolist(), ew.tolist(), hard.tolist()): adj[u].append((v, L, h)); adj[v].append((u, L, h))
    S = np.zeros((n, W.shape[1])); I = np.zeros(n); P = np.zeros(n)
    for s in (range(n) if sources is None else sources.tolist()):
        best = set(); seen = {}; pq = [(0.0, s, 0, 0)]; acc = np.zeros(W.shape[1]); it = 0.0; pp = 0.0
        while pq:
            d, u, c, h = heapq.heappop(pq)
            if (u, c, h) in best: continue
            best.add((u, c, h)); prev = seen.get(u)
            if prev is None or c < prev:
                wgt = (0.5 if c else 1.0) - (0.5 if prev is not None else 0.0)
                if d <= 400: acc += W[u] * wgt; it += inter[u] * wgt
                pp += pop[u] * wgt; seen[u] = c
            for v, L, eh in adj[u]:
                nd = d + L
                if nd > 800: continue
                nc = 1 if (c or (through[u] and not eh and not h and d > 0)) else 0
                if (v, nc, 1 if eh else 0) not in best: heapq.heappush(pq, (nd, v, nc, 1 if eh else 0))
        S[s] = acc; I[s] = it; P[s] = pp
    return S, I, P


def to_sea(N, E, ew, targets):
    n = len(N); adj = [[] for _ in range(n)]
    for (u, v), L in zip(E.tolist(), ew.tolist()): adj[u].append((v, L)); adj[v].append((u, L))
    dist = np.full(n, np.inf); pq = []
    for i, o in targets:
        if o < dist[i]: dist[i] = o; pq.append((o, i))
    heapq.heapify(pq)
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]: continue
        for v, L in adj[u]:
            nd = d + L
            if nd < dist[v] and nd < 3000: dist[v] = nd; heapq.heappush(pq, (nd, v))
    return dist


ARRAYS = ['score', 'f_score', 'walk', 'bike', 'f_bike', 'transit', 'f_transit', 'w_xing', 'w_dest', 'b_path', 'f_b_path', 'b_net', 'f_b_net',
          'b_street', 'f_b_street', 't_freq', 'f_t_freq', 't_rapid', 'f_t_rapid', 't_speed', 't_pri']


def arrays(Z):
    """the per-edge inputs of the index as 0-1 arrays (NaN where not measured)"""
    A = {k: u8(Z[k]) for k in ARRAYS}
    A['blvd'] = dec(Z['edge_wblvd'], np.uint8) > 0
    return A


def statics(Z):
    """what no proposal on the street itself moves: the network, what stands at each node, the residents, the sea and the big parks"""
    C, X = load('core'), load('extra')
    with open(os.path.join(ROOT, 'data', 'lbl.json'), encoding='utf-8') as q: LB = json.load(q)
    N = dec(C['nodes'], np.float32).reshape(-1, 2).astype(float); E = dec(C['edges'], np.int32).reshape(-1, 2); ew = dec(C['ew'], np.float32).astype(float)
    n, m = len(N), len(ew); ES = dec(C['e_street'], np.uint16); SN = C['snames']; nh = dec(X['node_hood'], np.uint8); eh = nh[E[:, 0]]
    snap = snapper(N)

    # ---- what is at each node: businesses by kind (0..6), public places (7), bike-share stations (8); residents
    W = np.zeros((n, 9))
    B = dec(X['biz_xy'], np.int16).reshape(-1, 2).astype(float); BG = dec(X['biz_g'], np.uint8); bn = snapper(N, lim=120)(B); ok = bn >= 0
    np.add.at(W, (bn[ok], BG[ok]), 1)
    pts = lambda k, r: dedup(dec(X['layers'][k]['xy'], np.int16).reshape(-1, 2).astype(float), r)
    for k, r in PUBLIC:
        s = snap(pts(k, r)); np.add.at(W[:, 7], s[s >= 0], 1)
    s = snap(pts('telofan', 30)); np.add.at(W[:, 8], s[s >= 0], 1)
    an = dec(C['a_node'], np.int32); ap_ = dec(X['a_pop'], np.float32).astype(float); pop = np.zeros(n); okk = (an >= 0) & (an < n); np.add.at(pop, an[okk], ap_[okk])
    # ---- the sea and the big parks: the westmost nodes of each 100 m band, offset by their distance to the coast nearby; park neighbourhoods,
    # gardens of 3 ha and up, linear parks
    band = np.floor(N[:, 1] / 100).astype(int); minx = {}
    for b, x in zip(band, N[:, 0]):
        if b not in minx or x < minx[b]: minx[b] = x
    cx = {b: min(minx[k] for k in minx if abs(k - b) <= 15) for b in minx}
    T = [(i, max(0.0, x - cx[b])) for i, (b, x) in enumerate(zip(band, N[:, 0])) if x <= minx[b] + 150]
    park_h = [i for i, h in enumerate(X['hoods']) if h['name'].startswith('פארק')]
    T += [(int(i), 0.0) for i in np.nonzero(np.isin(nh, park_h))[0]]
    big = [g for g in LB['gardens'] if (g.get('a') or 0) >= 30000]
    gs = snapper(N, lim=200)(np.array([[g['x'], g['y']] for g in big]).reshape(-1, 2)); T += [(int(j), 0.0) for j in gs if j >= 0]
    LINEP = set((Z.get('v44') or {}).get('line') or []); linep = np.array([(SN[s] or '') in LINEP for s in ES])
    T += [(int(j), 0.0) for e in np.nonzero(linep)[0] for j in E[e]]
    sea_n = to_sea(N, E, ew, T); sea = np.minimum(sea_n[E[:, 0]], sea_n[E[:, 1]])

    return dict(N=N, E=E, ew=ew, m=m, ES=ES, SN=SN, eh=eh, X=X, W=W, pop=pop, sea=sea, sea_n=sea_n, linep=linep)


def reached(T, xing):
    """reach along the network, half past a road that is hard to cross"""
    hard = np.nan_to_num(xing, nan=1) < HARD
    return reach(T['N'], T['E'], T['ew'], hard, T['W'], T['pop'])


def urban(A, T, R):
    """combined score of every edge, today and 2031: ({'': (score, surroundings, street, transit part), 'f_': ...}, the surroundings' parts)"""
    E, m, sea, linep = T['E'], T['m'], T['sea'], T['linep']
    S, I, P = R
    # ---- per edge
    e2 = lambda v: (v[E[:, 0]] + v[E[:, 1]]) / 2
    c_shop = lg(e2(S[:, 1:6].sum(1) + 0.5 * S[:, 6]), 20, 250); c_pub = lg(e2(S[:, 7]) + 1, 2, 14); c_mix = e2((S[:, 1:6] >= 5).sum(1) / 5.0)
    c_net = lin(e2(I), 10, 45); c_pop = lin(e2(P), 5000, 25000); c_sea = lin(-np.nan_to_num(sea, nan=1e9, posinf=1e9), -1500, -400)
    c_bs = lin(e2(S[:, 8]), 0, 2); c_dest = np.nan_to_num(A['w_dest'])
    def surr(p):
        tr = 0.4 * np.nan_to_num(A[p + 't_freq']) + 0.4 * np.nan_to_num(A[p + 't_rapid']) + 0.2 * c_bs
        return (20 * c_shop + 10 * c_pub + 10 * c_mix + 15 * c_dest + 15 * c_net + 15 * tr + 5 * c_pop + 10 * c_sea) / 100, tr
    blvd = A['blvd']; sp, pr = A['t_speed'], A['t_pri']; ts = np.where(np.isnan(sp), pr, np.where(np.isnan(pr), sp, (sp + pr) / 2))
    def street(p):
        walk, bike = A['walk'], A[p + 'bike']; wd = np.nan_to_num(A['w_dest'])
        walkS = np.clip((walk - 0.24 * wd) / 0.76, 0, 1); walkS = np.where(blvd, np.clip(walkS + 0.10, 0, 1), walkS)
        bikeS = np.where(np.isnan(A[p + 'b_path']), bike * (0.75 + 0.25 * np.nan_to_num(A[p + 'b_net'])), bike)
        V = np.vstack([walkS, bikeS, ts]); Wt = np.array([.5, .3, .2])[:, None] * np.ones(m); ok = ~np.isnan(V)
        st = (np.where(ok, V, 0) * Wt).sum(0) / np.maximum((Wt * ok).sum(0), 1e-9)
        return st
    out = {}
    for p in ('', 'f_'):
        old = A[p + 'score']; tr_l = A[p + 'transit']; avg3 = (A['walk'] + A[p + 'bike'] + tr_l) / 3
        su, tr = surr(p); st = street(p)
        sc = np.cbrt(st) * np.power(su, 2 / 3); sc = np.minimum(sc, su + 0.15)
        sc = np.where(linep, np.maximum(sc, st), sc)
        sc = np.where(old < avg3 - 0.015, np.minimum(sc, old), sc)          # section 59: scores are stored in steps of 0.01, so rounding alone is not the rule
        sc = np.where(np.isnan(old), np.nan, sc)
        out[p] = (sc, su, st, tr)
    return out, (c_shop, c_pub, c_mix, c_net, c_pop, c_sea)


def main():
    f = os.path.join(ROOT, 'data', 'lens.json'); ap = argparse.ArgumentParser(); ap.add_argument('--lens', default=f); ap.add_argument('--out', default=f); ap.add_argument('--undo', action='store_true'); a = ap.parse_args()
    with open(a.lens, encoding='utf-8') as q: Z = json.load(q)
    if 'v58' not in Z: Z['v58'] = {k: Z[k] for k in KEYS}
    for k in KEYS: Z[k] = json.loads(json.dumps(Z['v58'][k]))
    for k in NEW: Z.pop(k, None)

    def write():
        with open(a.out, 'w', encoding='utf-8') as q: json.dump(Z, q, ensure_ascii=False, separators=(',', ':'))
    if a.undo: Z.pop('v58'); write(); print('undone'); return

    T = statics(Z)
    A = arrays(Z)
    out, comp = urban(A, T, reached(T, A['w_xing']))
    ew, eh, m = T['ew'], T['eh'], T['m']
    c_shop, c_pub, c_mix, c_net, c_pop, c_sea = comp
    Z['score'], Z['f_score'] = enc_u8(out[''][0]), enc_u8(out['f_'][0])
    Z['u_street'], Z['u_surr'], Z['f_u_surr'] = enc_u8(out[''][2]), enc_u8(out[''][1]), enc_u8(out['f_'][1])
    for k, v in (('u_shop', c_shop), ('u_pub', c_pub), ('u_mix', c_mix), ('u_net', c_net), ('u_tr', out[''][3]), ('u_pop', c_pop), ('u_sea', c_sea)): Z[k] = enc_u8(v)

    def avg(v, i):
        ok = ~np.isnan(v[i]); return (v[i][ok] * ew[i][ok]).sum() / ew[i][ok].sum() if ok.any() else np.nan
    for h, o in enumerate(Z['hoods']):
        if not o: continue
        i = np.nonzero(eh == h)[0]
        for k, v in (('score', out[''][0]), ('score_f', out['f_'][0]), ('surr', out[''][1]), ('street', out[''][2])):
            q = avg(v, i)
            if q == q: o[k] = round(float(q) * 100, 1)
    write()
    al = ~np.isnan(out[''][0]); h, _ = np.histogram(out[''][0][al] * 100, bins=[0, 30, 50, 70, 101], weights=ew[al])
    print(json.dumps({'city': round(float(avg(out[''][0], np.arange(m))) * 100, 1), 'km_share_0_30_50_70': [round(x, 1) for x in (h / h.sum() * 100).tolist()]}, ensure_ascii=False))


if __name__ == '__main__':
    main()
