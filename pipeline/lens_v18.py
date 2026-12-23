"""Section 18 of the spec (approved 20.12.2026): three new components, a heavier bus-speed weight on
busy streets, renormalised weights and the weak-link rule. Post-processing on data/lens.json.

Why post-processing: the original pipeline (scripts/lenses.py and raw/) is not in this repo. Every
existing component is already stored per edge in lens.json, so this script keeps them untouched and
only (a) adds the new components from data already in data/, (b) re-weights the walking and transit
lenses and (c) recomputes the combined score, today and in 2031.

Weak link (Ido, 20.12.2026, after the acceptance test failed with walk + 0): where crossing < 30,
the combined score is capped at crossing + 15.

Run:  python3 pipeline/lens_v18.py [--cap 15] [--in data/lens.json] [--out data/lens.json] [--report path.json]
Needs: numpy.  Reads lens, core, v3, more, extra.  Writes lens.json (new keys listed in KEYS_OUT).
Idempotent: the inputs it reads from lens.json are the original keys, kept under 'v17_*' after the
first run so a second run starts from the same baseline.
"""
import argparse, base64, heapq, json, math, os, sys
import numpy as np

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')

# ---- thresholds and weights (spec section 18; existing weights from section 13/16 and COMP in app.js)
W_WALK_OLD = {'dest': 25, 'cross': 10, 'front': 15, 'shade': 10, 'noise': 10, 'wid': 10}
W_XING, W_LOT = 15, 10                       # new walking components
W_TRANSIT = {'freq': 35, 'acc': 25, 'speed': 25, 'pri': 15, 'rapid': 20}
W_TRANSIT_BUSY = {**W_TRANSIT, 'freq': 20, 'speed': 40}   # 30+ buses/h at peak: speed up, frequency down
BUSY_BPH = 30
XING_WID = (25, 60)          # m between building fronts: 25 = 100, 60 = 0
XING_DB = (60, 70)           # dB: 60 and below = 100, 70 and above = 0
RAPID_M = (500, 1000)        # walk on the network to a rail or LRT station
LOT_BUF, LOT_SHARE0 = 20.0, 0.30   # share of the block within 20 m of an open lot: 0% = 100, 30% = 0
LOT_MIN_AREA = 500           # m², public open lots (section 16)
WEAK_XING = 0.30             # weak link: crossing below 30 ...
LRT_STOP_REACH = 100.0       # m: half the 200 m spacing standard for a main road or boulevard
PED_FLOOR = 0.80             # car-free street keeps its floor of 80 in the walking lens


def load(name, now=False):
    """a file of data/. Every step before section 44 gets edge_ped as it was before it (now=True: as it is), so the chain can be run again"""
    with open(os.path.join(ROOT, 'data', name + '.json'), encoding='utf-8') as f:
        d = json.load(f)
    if name == 'v3' and not now and 'v43_edge_ped' in d: d['edge_ped'] = d['v43_edge_ped']
    return d

def dec(s, dt):
    return np.frombuffer(base64.b64decode(s), dt)

def u8(s):
    a = dec(s, np.uint8).astype(np.float64)
    a[a == 255] = np.nan
    return a / 100.0

def enc_u8(a):
    b = np.where(np.isnan(a), 255, np.clip(np.round(a * 100), 0, 100)).astype(np.uint8)
    return base64.b64encode(b.tobytes()).decode('ascii')

def lin(v, good, bad):
    """good -> 1, bad -> 0, linear in between, clipped. Works for good < bad or good > bad."""
    return np.clip((bad - v) / (bad - good), 0.0, 1.0)

def wmean(parts):
    num = np.zeros_like(parts[0][0]); den = np.zeros_like(parts[0][0])
    for x, w in parts:
        w = np.broadcast_to(w, x.shape)
        ok = ~np.isnan(x)
        num += np.where(ok, x, 0) * w; den += ok * w
    with np.errstate(invalid='ignore', divide='ignore'):
        return np.where(den > 0, num / den, np.nan), den


def network_dist(nxy, edges, ew, sources):
    """Multi-source Dijkstra on the walking network, metres. Returns distance per node."""
    n = len(nxy) // 2
    adj = [[] for _ in range(n)]
    for e in range(len(ew)):
        a, b = int(edges[2 * e]), int(edges[2 * e + 1]); w = float(ew[e])
        adj[a].append((b, w)); adj[b].append((a, w))
    dist = np.full(n, np.inf)
    pq = []
    for s in sources:
        s = int(s)
        if 0 <= s < n and dist[s] > 0:
            dist[s] = 0.0; pq.append((0.0, s))
    heapq.heapify(pq)
    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]: continue
        if d > 3000: break
        for v, w in adj[u]:
            nd = d + w
            if nd < dist[v]:
                dist[v] = nd; heapq.heappush(pq, (nd, v))
    return dist


def edge_dist(dist, edges, ew):
    a, b = dist[edges[0::2]], dist[edges[1::2]]
    return np.minimum(a, b) + 0.0 * ew   # the nearer end; a segment is "at" the station if either end is


def lot_component(nxy, edges, ew, lots):
    """Share of each block (chain of edges between junctions) within LOT_BUF of an open lot.
    A lot is a circle of its own area around its point: the municipal layer gives a point and an area."""
    m = len(ew); E = edges.reshape(-1, 2)
    xs, ys = nxy[0::2].astype(np.float64), nxy[1::2].astype(np.float64)
    L = [l for l in lots if l.get('k') == 0 and (l.get('a') or 0) >= LOT_MIN_AREA]   # k=0: not covered (surface)
    adj_len = np.zeros(m)
    if L:
        lx = np.array([l['x'] for l in L], float); ly = np.array([l['y'] for l in L], float)
        lr = np.sqrt(np.array([l['a'] for l in L], float) / math.pi) + LOT_BUF
        for e in range(m):
            a, b = E[e]; x0, y0, x1, y1 = xs[a], ys[a], xs[b], ys[b]
            bx0, bx1 = min(x0, x1), max(x0, x1); by0, by1 = min(y0, y1), max(y0, y1)
            near = np.where((lx + lr >= bx0) & (lx - lr <= bx1) & (ly + lr >= by0) & (ly - lr <= by1))[0]
            if not len(near): continue
            k = max(2, int(math.ceil(ew[e] / 5.0)) + 1)
            t = np.linspace(0, 1, k); px = x0 + (x1 - x0) * t; py = y0 + (y1 - y0) * t
            inside = np.zeros(k, bool)
            for j in near:
                inside |= (px - lx[j]) ** 2 + (py - ly[j]) ** 2 <= lr[j] ** 2
            adj_len[e] = inside.mean() * ew[e]
    # blocks: merge edges through nodes of degree 2
    deg = np.bincount(E.ravel(), minlength=len(xs))
    parent = np.arange(m)
    def find(i):
        while parent[i] != i:
            parent[i] = parent[parent[i]]; i = parent[i]
        return i
    inc = [[] for _ in range(len(xs))]
    for e, (a, b) in enumerate(E):
        inc[a].append(e); inc[b].append(e)
    for v in np.where(deg == 2)[0]:
        e1, e2 = inc[v]
        r1, r2 = find(e1), find(e2)
        if r1 != r2: parent[r1] = r2
    root = np.array([find(i) for i in range(m)])
    blen = np.bincount(root, weights=ew, minlength=m); badj = np.bincount(root, weights=adj_len, minlength=m)
    share = badj[root] / np.maximum(blen[root], 1e-9)
    return lin(share, 0.0, LOT_SHARE0), share, len(L)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--cap', type=float, default=15, help='weak-link cap in points: combined <= (crossing or walk) + cap')
    ap.add_argument('--xing-agg', choices=['mean', 'min'], default='mean',
                    help='how the three crossing measures combine (section 18: mean)')
    ap.add_argument('--cap-base', choices=['walk', 'xing'], default='xing',
                    help='weak-link ceiling: crossing + cap (Ido, 20.12.2026) or walk + cap (the first section 18 draft)')
    ap.add_argument('--out', default=os.path.join(ROOT, 'data', 'lens.json'))
    ap.add_argument('--report', default=None)
    a = ap.parse_args()

    Z = load('lens'); C = load('core'); V3 = load('v3'); MO = load('more')
    if 'v17_walk' not in Z:          # first run: keep the section-17 baseline
        for k in ['score', 'walk', 'transit', 'f_score', 'f_transit']:
            Z['v17_' + k] = Z[k]
    g = lambda k: u8(Z[k])
    base = {k: g('v17_' + k) for k in ['score', 'walk', 'transit', 'f_score', 'f_transit']}
    bike, f_bike = g('bike'), g('f_bike')

    nxy = dec(C['nodes'], np.float32); edges = dec(C['edges'], np.int32); ew = dec(C['ew'], np.float32).astype(np.float64)
    m = len(ew)
    ped = dec(V3['edge_ped'], np.uint8); etype = dec(V3['edge_type'], np.uint8)
    bph = dec(MO['gtfs']['edge_peak'], np.uint16) / 2.0
    corr = dec(Z['corr_m'], np.uint8).astype(np.float64); corr[(corr == 0) | (corr == 255)] = np.nan

    # ---- 1. crossing the street (walking, 15): mean of width, noise and crossing spacing
    # Two-stage crossings (20.12.2026, after checking Sderot Yerushalayim): where the middle of the street
    # is a place a pedestrian can stand (a walkable boulevard median, or an at-grade LRT track with its
    # platforms), the street is crossed in two halves, so the width that counts is half the section.
    # An at-grade LRT stop is a signalised crossing, so segments within half the spacing standard of one
    # meet the spacing standard.
    NET = load('net')
    red = dec(NET['red'], np.uint8)              # 1 = Red Line at street level, 2 = in tunnel
    wblvd = dec(Z['edge_wblvd'], np.uint8)
    median = (wblvd == 1) | (red == 1)
    w_noise = g('w_noise')                       # (70 - dB) / (70 - 53), from the noise map
    db = 70.0 - 17.0 * w_noise
    x_wid = lin(np.where(median, corr / 2.0, corr), *XING_WID)
    x_db = np.where(w_noise >= 0.999, 1.0, lin(db, *XING_DB))   # 53 dB or less
    x_db[np.isnan(w_noise)] = np.nan
    x_gap = g('w_cross').copy()                  # block between crossings vs the standard; 2x = 0
    E2 = edges.reshape(-1, 2); P = nxy.reshape(-1, 2).astype(np.float64)
    mid = (P[E2[:, 0]] + P[E2[:, 1]]) / 2.0
    st = dec(C['pois']['rail_now']['xy'], np.float32).reshape(-1, 2).astype(np.float64)
    surf_mid = mid[red == 1]
    lrt_surf = [q for q in st if len(surf_mid) and np.hypot(*(surf_mid - q).T).min() <= 50]
    for q in lrt_surf:
        near_stop = (red == 1) & (np.hypot(*(mid - q).T) <= LRT_STOP_REACH)
        x_gap[near_stop] = np.fmax(x_gap[near_stop], 1.0)
    if a.xing_agg == 'mean':
        xing, _ = wmean([(x_wid, 1.0), (x_db, 1.0), (x_gap, 1.0)])
    else:
        with np.errstate(all='ignore'):
            xing = np.fmin(np.fmin(x_wid, x_db), x_gap)
    carfree = ped > 0
    xing[carfree] = np.nan                       # not measured on a street without cars

    # ---- 2. parking-lot frontage (walking, 10)
    lot, lot_share, nlots = lot_component(nxy, edges, ew, V3['lots'])

    # ---- 3. access to rapid transit (transit, 20): rail and LRT stations, today and 2031
    def rapid(key):
        src = dec(C['pois'][key]['node'], np.int32)
        d = network_dist(nxy, edges, ew, src)
        return lin(edge_dist(d, edges, ew), *RAPID_M), edge_dist(d, edges, ew)
    t_rapid, rail_m = rapid('rail_now')
    f_rapid, f_rail_m = rapid('rail_future')

    # ---- walking lens: old lens as one block (its own effective weight), plus the two new components.
    # Effective old weight = weights of the components that were measured on that edge; front counts on
    # local streets only when it raised the score (spec 16), approximated by the same test here.
    comps = {k: g('w_' + k) for k in W_WALK_OLD}
    p_all, d_all = wmean([(comps[k], W_WALK_OLD[k]) for k in W_WALK_OLD])
    p_nof, d_nof = wmean([(comps[k], W_WALK_OLD[k]) for k in W_WALK_OLD if k != 'front'])
    main_road = (etype & 1) > 0
    den_old = np.where(main_road | (p_all >= p_nof), d_all, d_nof)
    walk, _ = wmean([(base['walk'], den_old), (xing, float(W_XING)), (lot, float(W_LOT))])
    walk = np.where(carfree, np.maximum(walk, PED_FLOOR), walk)

    # ---- transit lens: recomputed from its components (the stored lens equals their weighted mean)
    busy = bph >= BUSY_BPH
    def transit_of(freq, acc, rap):
        parts = {'freq': freq, 'acc': acc, 'speed': g('t_speed'), 'pri': g('t_pri'), 'rapid': rap}
        return wmean([(parts[k], np.where(busy, W_TRANSIT_BUSY[k], W_TRANSIT[k]).astype(float)) for k in parts])[0]
    transit = transit_of(g('t_freq'), g('t_acc'), t_rapid)
    f_transit = transit_of(g('f_t_freq'), g('f_t_acc'), f_rapid)

    # ---- combined, with the weak-link rule (also in 2031: crossing does not change by 2031)
    cap = a.cap / 100.0
    def combined(w, b, t):
        s = (w + b + t) / 3.0
        weak = xing < WEAK_XING
        ceil = (w if a.cap_base == 'walk' else xing) + cap
        return np.where(weak, np.minimum(s, ceil), s), weak
    score, weak = combined(walk, bike, transit)
    f_score, _ = combined(walk, f_bike, f_transit)

    # sanity: the stored transit lens must be reproducible from its components before re-weighting
    chk = wmean([(g(k), float(w)) for k, w in [('t_freq', 35), ('t_acc', 25), ('t_speed', 25), ('t_pri', 15)]])[0]
    err = np.nanmax(np.abs(np.round(chk, 2) - base['transit']))
    if err > 0.0101:
        sys.exit(f'transit baseline does not reproduce (max error {err:.3f}); stop')

    Z.update({'walk': enc_u8(walk), 'transit': enc_u8(transit), 'score': enc_u8(score),
              'f_transit': enc_u8(f_transit), 'f_score': enc_u8(f_score),
              'w_xing': enc_u8(xing), 'w_lot': enc_u8(lot), 't_rapid': enc_u8(t_rapid), 'f_t_rapid': enc_u8(f_rapid),
              'rail_m': base64.b64encode(np.minimum(np.nan_to_num(rail_m, nan=65000, posinf=65000), 65000).astype(np.uint16).tobytes()).decode(),
              'f_rail_m': base64.b64encode(np.minimum(np.nan_to_num(f_rail_m, nan=65000, posinf=65000), 65000).astype(np.uint16).tobytes()).decode(),
              'lot_pct': base64.b64encode(np.round(np.clip(lot_share, 0, 1) * 100).astype(np.uint8).tobytes()).decode(),
              'v18': {'cap': a.cap, 'xing_agg': a.xing_agg, 'cap_base': a.cap_base, 'weak_xing': WEAK_XING, 'lots_used': nlots}})
    with open(a.out, 'w', encoding='utf-8') as f:
        json.dump(Z, f, ensure_ascii=False, separators=(',', ':'))

    rep = {'lrt_surface_stops': len(lrt_surf), 'median_km': float(ew[median].sum() / 1000), 'cap': a.cap, 'xing_agg': a.xing_agg, 'cap_base': a.cap_base, 'lots_used': nlots, 'edges': int(m),
           'weak_link_km': float(ew[weak].sum() / 1000), 'xing_measured_share': float((~np.isnan(xing)).mean())}
    if a.report:
        with open(a.report, 'w', encoding='utf-8') as f: json.dump(rep, f, ensure_ascii=False, indent=1)
    print(json.dumps(rep, ensure_ascii=False))

if __name__ == '__main__':
    main()
