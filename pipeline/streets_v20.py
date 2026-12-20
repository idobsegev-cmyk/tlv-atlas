"""Section 20 of the spec (20.12.2026): street parking, contraflow cycling on one-way streets, and
neighbourhood connections (bike and walking) ranked by the residents they connect.

Post-processing on data/lens.json (after lens_v18.py and bike_v19.py) and data/int.json.

1. Parking, per street edge, as street space taken (spec 9). There is no open curb-parking layer, so:
   - derived from municipal layers: no parking on car-free streets, bus lanes, at-grade light rail,
     and one side less where a bike lane is at road level;
   - measured: segments read on the municipal 2023 orthophoto (pipeline/data/ortho2023_sample.csv),
     applied to the whole block (junction to junction, same street);
   - everything else: parking assumed present, number of sides unknown (estimate).
2. Contraflow on a quiet one-way street without a bike path, from the free width left between parked
   cars (Belgian circular of 30.10.1998 on "sens unique limité": 3.0 m is enough, 2.60 m the exceptional
   minimum): free >= 3.0 m = yes, 2.6-3.0 = marginal, < 2.6 = no. Only measured blocks get a class; the
   rest stay "unknown". Bike points for such a street: yes 55 (as a quiet two-way street), marginal 45,
   no 30, unknown 40 (unchanged from section 19b). Combined score recomputed with the weak-link rule.
3. Neighbourhood connections. Residents (municipal population estimate per address) are scored by
   coverage: network distance to the connected bike network (components of 2 km and more), weighted
   by how rideable each street is, 250 m = 1, 500 m = 0 (CROW, as the coverage component). A candidate
   is a stretch of one street (up to ~600 m) that is a quiet one-way street without contraflow or a
   medium street without a path. Its value is the coverage gained by residents if it became rideable
   both ways (contraflow lane, or a lane), chosen greedily so each pick counts after the earlier ones.
   Walking does the same towards the walking environments of section 16 (400 m = 1, 800 m = 0), with
   streets weighted by the walking lens, and a candidate is a stretch of a non-main street scoring under 60.

Run:  python3 pipeline/streets_v20.py [--lens data/lens.json] [--int data/int.json] [--report path]
Idempotent: section-19 values are kept under 'v19_*' on the first run, and every run starts from them.
"""
import argparse, base64, csv, heapq, json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lens_v18 import ROOT, load, dec, u8, enc_u8, WEAK_XING

CF_YES, CF_MIN = 3.0, 2.6                   # m free width (Belgian circular 1998)
PTS = {1: 55, 2: 45, 3: 30, 4: 40}           # contraflow class -> bike street points (no path)
STREET_MAX, COMF, CAP = 55.0, 0.10, 0.15     # as section 19b
JUNCTION_CLEAR = 12.0                        # m without parking at each junction end (estimate)
BIKE_COV = (250.0, 500.0)
WALK_COV = (400.0, 800.0)
NOISE_SRC_M = 60.0          # m; a busy road this close is the source of a quiet street's noise (21.12)
WALK_BUS_MAX = 50.0         # buses a weekday; a walking candidate with more is a bus route (21.12)
MIN_GAIN = 50.0             # residents; a run that connects fewer is not a candidate
SPACE_M = 6.0               # m of curb per parallel parking space (estimate)
PARK_W = 2.0                # m a parked row takes
LANE_BUS = 5.25             # m clear for a bus lane 3.5 + contraflow lane 1.75 (VwV-StVO bus rule + lane)
LANE_MED = 4.75             # m clear for a 3.25 traffic lane + 1.5 contraflow lane
WALK_JOIN = 0.80            # a quiet street under this walk score is not environment grade
RUN_MAX = 600.0
OW_SPLIT = 100.0            # m: a one-way/two-way change this long cuts a bike run
TOP = int(os.environ.get("V20TOP", 40))   # V20TOP only for inspecting the full ranking
KEYS = ['bike', 'f_bike', 'b_street', 'f_b_street', 'score', 'f_score']
CLS = {1.0: 'quiet2', 0.83: 'carfree', 0.33: 'quiet1', 0.5: 'medium', 0.0: 'busy'}


def b64(a, dt):
    return base64.b64encode(np.asarray(a, dt).tobytes()).decode('ascii')


class Graph:
    def __init__(self, n, edges, ew):
        self.n = n; self.E = edges.reshape(-1, 2); self.ew = ew
        self.adj = [[] for _ in range(n)]
        for e, (a, b) in enumerate(self.E):
            self.adj[a].append((b, e)); self.adj[b].append((a, e))

    def dist(self, sources, mult, limit):
        d = np.full(self.n, np.inf); pq = []
        for s in sources:
            if d[s] > 0: d[s] = 0.0; pq.append((0.0, int(s)))
        heapq.heapify(pq)
        while pq:
            du, u = heapq.heappop(pq)
            if du > d[u]: continue
            for v, e in self.adj[u]:
                nd = du + self.ew[e] * mult[e]
                if nd < d[v] and nd <= limit:
                    d[v] = nd; heapq.heappush(pq, (nd, v))
        return d

    def seed(self, d0, nodes, mult, limit):
        """Distances after nodes become sources (distance 0); only nodes that improve are returned (dict)."""
        nd = {}; pq = []
        get = lambda u: nd.get(u, d0[u])
        for u in nodes:
            u = int(u)
            if d0[u] > 0: nd[u] = 0.0
            pq.append((0.0, u))
        heapq.heapify(pq)
        while pq:
            du, u = heapq.heappop(pq)
            if du > get(u): continue
            for v, e in self.adj[u]:
                c = du + self.ew[e] * mult[e]
                if c < get(v) - 1e-9 and c <= limit:
                    nd[v] = c; heapq.heappush(pq, (c, v))
        return nd

    def improve(self, d0, cand_edges, mult, newmult, limit):
        """Distances after cand_edges get newmult; only nodes that improve are returned (dict)."""
        cs = set(int(e) for e in cand_edges)
        nd = {}; pq = []
        get = lambda u: nd.get(u, d0[u])
        for e in cs:
            for u in self.E[e]:
                u = int(u)
                if get(u) < np.inf: pq.append((get(u), u))
        heapq.heapify(pq)
        while pq:
            du, u = heapq.heappop(pq)
            if du > get(u): continue
            for v, e in self.adj[u]:
                m = newmult if e in cs else mult[e]
                c = du + self.ew[e] * m
                if c < get(v) - 1e-9 and c <= limit:
                    nd[v] = c; heapq.heappush(pq, (c, v))
        return nd


def cov(d, good, bad):
    return np.clip((bad - d) / (bad - good), 0.0, 1.0)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--lens', default=os.path.join(ROOT, 'data', 'lens.json'))
    ap.add_argument('--int', dest='intf', default=os.path.join(ROOT, 'data', 'int.json'))
    ap.add_argument('--report', default='')
    a = ap.parse_args()
    C, Z, V, X, MO, N, I = (load(k) for k in ('core', 'lens', 'v3', 'extra', 'more', 'net', 'int'))
    nxy = dec(C['nodes'], np.float32).astype(np.float64).reshape(-1, 2)
    edges = dec(C['edges'], np.int32).astype(np.int64); E2 = edges.reshape(-1, 2)
    ew = dec(C['ew'], np.float32).astype(np.float64); m = len(ew); n = len(nxy)
    est = dec(C['e_street'], np.uint16); names = C['snames']
    etype = dec(V['edge_type'], np.uint8); eped = dec(V['edge_ped'], np.uint8)
    oneway = (etype & 8) > 0
    if 'v19_bike' not in Z:
        for k in KEYS: Z['v19_' + k] = Z[k]
    g = lambda k: u8(Z['v19_' + k])
    cls = np.round(u8(Z['v18_b_street']), 2)
    bpath = u8(Z['b_path']); has_path = ~np.isnan(bpath)
    bq = u8(Z['bq']); road_level = has_path & np.isclose(np.nan_to_num(bq), 0.10)
    buslane = dec(MO['gtfs']['edge_buslane'], np.uint8) > 0
    bus_day = dec(MO['gtfs']['edge_day'], np.uint16).astype(np.float64)   # scheduled buses per weekday on the edge
    lrt = dec(N['red'], np.uint8) == 1
    ecomp = dec(I['edge_bcomp'], np.uint8)
    deg = np.bincount(edges, minlength=n)

    # ---- blocks: edges of one street between junctions
    par = np.arange(m)
    def find(i):
        while par[i] != i: par[i] = par[par[i]]; i = par[i]
        return i
    inc = [[] for _ in range(n)]
    for e, (p, q) in enumerate(E2): inc[p].append(e); inc[q].append(e)
    for v in range(n):
        if deg[v] == 2 and len(inc[v]) == 2:
            e1, e2 = inc[v]
            if est[e1] == est[e2]: par[find(e1)] = find(e2)
    block = np.array([find(e) for e in range(m)])
    blen = np.bincount(block, weights=ew, minlength=m)

    # ---- 1. parking: 0 none, 1 one side, 2 both sides, 3 present (sides unknown), 255 not estimated
    park = np.full(m, 3, np.uint8); src = np.full(m, 3, np.uint8)    # src: 1 municipal-derived, 2 orthophoto, 3 estimate
    busy = np.isclose(cls, 0.0)
    park[busy] = 255; src[busy] = 0
    park[road_level] = 1; src[road_level] = 1
    for mask in (eped == 1, buslane, lrt):
        park[mask] = 0; src[mask] = 1
    meas = {}; div_blocks = set()
    with open(os.path.join(ROOT, 'pipeline', 'data', 'ortho2023_sample.csv'), encoding='utf-8') as f:
        for r in csv.DictReader(f):
            # 'divided': the photo shows two carriageways with a median, though the data maps one one-way line
            if r['oneway'] == 'divided': div_blocks.add(block[int(r['edge'])])
            if r['parked_sides'] == 'NA': continue
            meas[block[int(r['edge'])]] = (int(r['parked_sides']), float(r['free_m']), float(r['carriageway_m']))
    divided = np.isin(block, list(div_blocks))
    oneway = oneway & ~divided
    free = np.full(m, np.nan)
    for e in range(m):
        k = meas.get(block[e])
        if k: park[e] = k[0]; src[e] = 2; free[e] = k[1]
    # net curb length per block side (12 m clear at each junction end), estimate
    ends = np.zeros(m)
    for e, (p, q) in enumerate(E2): ends[block[e]] += (deg[p] >= 3) + (deg[q] >= 3)
    net_share = np.clip((blen - JUNCTION_CLEAR * ends) / np.maximum(blen, 1), 0, 1)[block]

    # ---- 2. contraflow class on quiet one-way streets without a path
    cf = np.zeros(m, np.uint8)
    q1 = np.isclose(cls, 0.33) & ~has_path & ~divided
    cf[q1] = 4
    side_free = q1 & (park == 0)
    cf[side_free] = 1
    mm = q1 & (src == 2)
    cf[mm & (free >= CF_YES)] = 1
    cf[mm & (free >= CF_MIN) & (free < CF_YES)] = 2
    cf[mm & (free < CF_MIN)] = 3

    comf = np.nan_to_num(u8(Z['b_comf']))
    walk, transit, f_transit, xing = u8(Z['walk']), u8(Z['transit']), u8(Z['f_transit']), u8(Z['w_xing'])
    def redo(bike, bs, path_key):
        nop = q1 & np.isnan(u8(Z[path_key])) & (cf != 4)
        nb, ns = bike.copy(), bs.copy()
        pts = np.array([PTS.get(int(c), np.nan) for c in cf[nop]])
        nb[nop] = pts / 100.0 + COMF * comf[nop]
        ns[nop] = pts / STREET_MAX
        return nb, ns, nop
    bike, b_street, ch = redo(g('bike'), g('b_street'), 'b_path')
    f_bike, f_b_street, f_ch = redo(g('f_bike'), g('f_b_street'), 'f_b_path')
    def combined(w, b, t):
        s = (w + b + t) / 3.0
        return np.where(xing < WEAK_XING, np.minimum(s, xing + CAP), s)
    # recompute only where the bike score moved: the stored score comes from unrounded components,
    # so recomputing everywhere would shift ~1,400 edges by one point through rounding alone
    score = np.where(ch, combined(walk, bike, transit), g('score'))
    f_score = np.where(f_ch, combined(walk, f_bike, f_transit), g('f_score'))

    # ---- 3. neighbourhood connections
    G = Graph(n, edges, ew)
    pop = np.zeros(n)
    np.add.at(pop, dec(C['a_node'], np.int32), dec(X['a_pop'], np.float32).astype(np.float64))
    mid = (nxy[E2[:, 0]] + nxy[E2[:, 1]]) / 2
    nhood = dec(X['node_hood'], np.uint8); ehood = nhood[E2[:, 0]]

    bmult = np.full(m, 2.0)
    bmult[np.isclose(cls, 1.0) | np.isclose(cls, 0.83)] = 1.0
    bmult[np.isclose(cls, 0.5)] = 3.0; bmult[busy] = 8.0
    bmult[q1] = np.select([cf[q1] == 1, cf[q1] == 2, cf[q1] == 3], [1.0, 1.3, 2.0], 1.6)
    bmult[has_path] = 1.0
    bsrc = np.unique(E2[(ecomp == 0) | (ecomp == 1)].ravel())

    wsc = walk.copy()
    wmult = np.where(np.isnan(wsc), 1.5, np.where(wsc >= 0.6, 1.0, 1.0 + np.clip((0.6 - wsc) / 0.3, 0, 2)))
    wmult[eped == 1] = 1.0
    env = np.zeros(m, bool)
    for o in N['wnet']: env[dec(o['edges'], np.int32)] = True
    wsrc = np.unique(E2[env].ravel())

    def runs(mask, split_ow=False):
        """Stretches of one street over edges in mask, cut at about RUN_MAX metres. Short edges of the same
        street outside the mask (a junction, a crossing path, under 40 m) bridge two stretches, so a street is
        not cut into pieces at every corner; the bridge edges themselves are not part of the run. With split_ow,
        a run is cut where the street changes between one-way and two-way for OW_SPLIT metres or more (Frishman
        is one-way west of Dizengoff only); a shorter stretch stays inside the run."""
        keep = mask
        mask = mask | (ew < 40)
        p2 = np.arange(m)
        def f2(i):
            while p2[i] != i: p2[i] = p2[p2[i]]; i = p2[i]
            return i
        for v in range(n):
            first = {}
            for e in inc[v]:
                if not mask[e]: continue
                k = est[e]
                if k in first: p2[f2(e)] = f2(first[k])
                else: first[k] = e
        comp = {}
        for e in np.where(keep)[0]: comp.setdefault(f2(e), []).append(int(e))
        pieces = []
        for es in comp.values():
            if not split_ow or len(set(bool(oneway[e]) for e in es)) == 1:
                pieces.append(es); continue
            pts = mid[es]; c = pts - pts.mean(0)
            axis = np.linalg.svd(c, full_matrices=False)[2][0]
            order = [es[k] for k in np.argsort(c @ axis)]
            segs = []                                   # [one-way flag, edges, metres] along the street
            for e in order:
                f = bool(oneway[e])
                if segs and segs[-1][0] == f: segs[-1][1].append(e); segs[-1][2] += ew[e]
                else: segs.append([f, [e], float(ew[e])])
            while len(segs) > 1:      # fold the shortest stretch under OW_SPLIT into a neighbour, middle ones first
                k = min(range(len(segs)), key=lambda i: (i in (0, len(segs) - 1), segs[i][2]))
                if segs[k][2] >= OW_SPLIT: break
                j = k - 1 if k > 0 and (k == len(segs) - 1 or segs[k - 1][2] >= segs[k + 1][2]) else k + 1
                segs[j][1] += segs[k][1]; segs[j][2] += segs[k][2]; del segs[k]
                i = 0
                while i < len(segs) - 1:
                    if segs[i][0] == segs[i + 1][0]:
                        segs[i][1] += segs[i + 1][1]; segs[i][2] += segs[i + 1][2]; del segs[i + 1]
                    else: i += 1
            pieces += [sg[1] for sg in segs]
        out = []
        for es in pieces:
            if sum(ew[e] for e in es) <= RUN_MAX * 1.2:
                out.append(es); continue
            # cut along the street's main direction into pieces of about RUN_MAX
            pts = mid[es]; c = pts - pts.mean(0)
            axis = np.linalg.svd(c, full_matrices=False)[2][0]
            order = [es[k] for k in np.argsort(c @ axis)]
            chunk, L = [], 0.0
            for e in order:
                chunk.append(e); L += ew[e]
                if L >= RUN_MAX: out.append(chunk); chunk, L = [], 0.0
            if chunk:
                if L < RUN_MAX / 3 and out: out[-1] += chunk
                else: out.append(chunk)
        return [r for r in out if sum(ew[e] for e in r) >= 40]

    def run_ends(r):
        """The two nodes where a run meets the rest of the street network (degree counted outside the run)."""
        cnt = {}
        for e in r:
            for u in E2[e]: cnt[int(u)] = cnt.get(int(u), 0) + 1
        ends = [u for u, c in cnt.items() if c == 1] or list(cnt)
        if len(ends) < 2: return ends
        P = nxy[ends]; c = P - P.mean(0)
        if not np.any(c): return ends[:2]
        t = c @ np.linalg.svd(c, full_matrices=False)[2][0]
        return [ends[int(np.argmin(t))], ends[int(np.argmax(t))]]   # the two far ends of the run
    def net_value(r, d0, mult):
        """Network value 0-1: half for touching the network at both ends (a quarter for one end), half for
        the shortcut: how much longer the comfortable route between the run's ends is today than the run
        itself (3x or more = full). Measures links like Frishman between the beach and Ibn Gvirol, which
        connect few new residents but join parts of the network."""
        ends = run_ends(r)
        if len(ends) < 2: return 0.0
        a, b = ends[0], ends[-1]
        on = int(d0[a] == 0) + int(d0[b] == 0)
        L = float(sum(ew[e] for e in r))
        da = G.dist([a], mult, 4 * L + 400)
        ratio = (da[b] / L) if np.isfinite(da[b]) else 4.0
        return 0.25 * on + 0.5 * float(np.clip((ratio - 1.0) / 2.0, 0, 1))

    def rank(srcn, mult, covr, cand_runs, axes, extend=False, need_gain=False):
        """Score every run on three axes (space, ease, need; 0-100 each, equal weights) and keep the
        best TOP; the overall score is (space + ease + 2 x need) / 4. need uses the residents a run connects on its own (coverage gain); the coverage
        'after' total applies the kept runs one after another, so overlaps are not counted twice."""
        d0 = G.dist(srcn, mult, covr[1])
        c0 = cov(d0, *covr)
        base = float((pop * c0).sum())
        mult = mult.copy()
        def gain(r):
            if extend:   # the street joins a walking environment it touches: its nodes become sources
                nodes = np.unique(E2[r].ravel())
                if not np.any(d0[nodes] == 0): return 0.0, {}
                nd = G.seed(d0, nodes, mult, covr[1])
            else:
                nd = G.improve(d0, r, mult, 1.0, covr[1])
            if not nd: return 0.0, nd
            idx = np.fromiter(nd.keys(), int); dv = np.fromiter(nd.values(), float)
            return float((pop[idx] * (cov(dv, *covr) - c0[idx])).sum()), nd
        gains = [gain(r)[0] for r in cand_runs]
        pos = [gv for gv in gains if gv >= MIN_GAIN]
        g95 = float(np.percentile(pos, 95)) if pos else 1.0
        scored = []
        for i, r in enumerate(cand_runs):
            gv = gains[i]
            link = net_value(r, d0, mult)
            if gv < MIN_GAIN and (need_gain or link < 0.5): continue   # walking: residents only (no network bonus)
            o = axes(r, min(1.0, gv / g95), link)
            o['sc'] = int(round((o['sp'] + o['ea'] + 2 * o['ne']) / 4))   # need counts double (Ido, 20.12)
            scored.append((o['sc'], gv, i, o))
        scored.sort(key=lambda t: (-t[0], -t[1]))
        out = []
        for sc, gv, i, o in scored[:TOP]:
            _, nd = gain(cand_runs[i])
            for u, dv in nd.items():
                d0[u] = dv; c0[u] = cov(dv, *covr)
            for e in cand_runs[i]: mult[e] = 1.0
            r = cand_runs[i]; L = float(sum(ew[e] for e in r)); j = r[len(r) // 2]
            o.update({'gain': int(round(gv)), 'len': int(round(L)), 'x': round(float(mid[j, 0]), 1), 'y': round(float(mid[j, 1]), 1),
                      'n': (names[est[j]] if not str(names[est[j]]).strip().isdigit() else 'רחוב בלי שם'),
                      'hood': int(ehood[j]), 'edges': b64(sorted(r), np.int32)})
            out.append(o)
        after = float((pop * c0).sum())
        return out, base, after

    # ---- 3a. bike candidates: what kind of change, and how it scores on space, ease and need
    # Rules (section 20, scoring): space = is there physical room, from the 2023 orthophoto where measured,
    # 50 where not measured. ease = signs 100, paint 80, a marked lane on a main road 70, a protected lane on a
    # main road 25, and anything that removes a parking side: 90 - 1.5 x spaces lost (floor 20).
    # need = 50% residents connected (share of the 95th percentile), 30% network value (touching the network
    # at both ends, and the shortcut against today's comfortable route, see net_value), 20% danger today
    # (100 - current bike score).
    def spaces_lost(r, need=None):
        """Parallel spaces on one side of the run: net curb length / 6 m. Estimate. With need (metres clear),
        blocks measured wide enough keep their parking; unmeasured blocks are counted, to stay on the safe side."""
        L = float(sum(ew[e] * net_share[e] for e in r if need is None or not (free[e] >= need)))
        return int(round(L / SPACE_M))
    def park_ease(lost): return max(20.0, 90.0 - 1.5 * lost)
    bscore = np.nan_to_num(g('bike'), nan=0.0)
    def bike_axes(r, gshare, link):
        rr = np.asarray(r)
        q = (np.isclose(cls[rr], 0.33) & ~divided[rr]).mean() > 0.5
        qd = divided[rr].mean() > 0.5
        med = np.isclose(cls[rr], 0.5).mean() > 0.5
        ow = oneway[rr].mean() > 0.5
        mmask = (src[rr] == 2) & (oneway[rr] == ow)   # a reading counts only on a block of the run's own kind
        fr = float(np.nanmin(free[rr][mmask])) if mmask.any() else np.nan
        pk = int(park[rr][mmask].max()) if mmask.any() else -1
        lost, est_lost = 0, False
        if q:                                   # quiet one-way: signs, or one parking side off
            if fr == fr and (fr >= CF_YES or pk == 0): kind, sp, ea = 'contraflow', 100, 100
            elif fr == fr and fr >= CF_MIN: kind, sp, ea = 'contraflow', 60, 95
            elif fr == fr:
                kind, sp = 'contraflow_park', 80; lost = spaces_lost(r, CF_MIN); ea = park_ease(lost)
            else:
                kind, sp, ea = 'contraflow_check', 50, 75; lost = spaces_lost(r); est_lost = True
        elif ow:                                # medium or main one-way street: a marked lane against traffic
            need_w = LANE_BUS if not med else LANE_MED
            if fr == fr and fr >= need_w: kind, sp, ea = 'contraflow_lane', 100, (80 if med else 70)
            elif fr == fr and fr + PARK_W >= need_w:
                kind, sp = 'contraflow_lane_park', 75; lost = spaces_lost(r, need_w); ea = min(70.0, park_ease(lost))
            elif fr == fr: kind, sp, ea = 'contraflow_lane', 30, 50
            else: kind, sp, ea = 'contraflow_lane', 50, (65 if med else 55)
        elif med or qd: kind, sp, ea = 'lane', 50, 80   # two-way medium street or quiet divided road: paint
        else: kind, sp, ea = 'protected', 40, 25  # two-way main road: a protected lane takes a lane or parking
        danger = 1.0 - float(np.clip(np.nanmean(bscore[rr]), 0, 1))
        ne = 100.0 * (0.5 * gshare + 0.3 * link + 0.2 * danger)
        return {'kind': kind, 'sp': int(round(sp)), 'ea': int(round(ea)), 'ne': int(round(ne)),
                'lost': int(lost), 'lost_est': bool(est_lost or (lost > 0)), 'meas': bool(mmask.any())}
    bike_runs = runs(~has_path & ((q1 & (cf != 1)) | np.isclose(cls, 0.5) | busy | divided) & (eped != 1),
                     split_ow=True)
    nbike, b0, b1 = rank(bsrc, bmult, BIKE_COV, bike_runs, bike_axes)

    # ---- 3b. walking: quiet streets inside neighbourhoods that touch a walking environment
    # what a street fix can change; active frontage is left out on purpose (not a street works item)
    comp = {'wid': u8(Z['w_wid']), 'shade': u8(Z['w_shade']), 'noise': u8(Z['w_noise']), 'xing': xing, 'lot': u8(Z['w_lot'])}
    W_SPACE = {'noise': 80, 'xing': 80, 'shade': 70, 'wid': 40, 'lot': 30, 'noise_src': 40}   # room for the fix in the street as it is
    W_EASE = {'noise': 75, 'xing': 70, 'shade': 70, 'wid': 35, 'lot': 15, 'noise_src': 30}    # calming and crossings are cheap; widening takes parking; work on a main road is hard
    # Noise on a quiet street comes from a busy road next to it, not from its own traffic: calming the street
    # itself does not lower it (21.12). Where a busy road lies within NOISE_SRC_M of the run, noise is left out
    # of the street fixes and the source road is named; the fix is the next-weakest component, or, when every
    # other component is already good (>= 0.8), the fix is at the source road ('noise_src').
    busy_idx = np.where(busy)[0]
    def noise_source(r):
        rr = np.asarray(r)
        d = np.sqrt(((mid[busy_idx][None, :, :] - mid[rr][:, None, :]) ** 2).sum(-1)).min(0)
        near = busy_idx[d < NOISE_SRC_M]
        if not len(near): return None
        own = {int(est[e]) for e in rr}
        order = near[np.argsort(d[d < NOISE_SRC_M])]
        other = [int(est[e]) for e in order if int(est[e]) not in own]
        sid = other[0] if other else int(est[order[0]])
        nm = str(names[sid])
        return nm if not nm.strip().isdigit() else 'כביש ראשי סמוך'
    def walk_axes(r, gshare, link):
        vals = {k: np.nanmean(v[r]) if np.any(~np.isnan(v[r])) else np.nan for k, v in comp.items()}
        k = min((v, k) for k, v in vals.items() if v == v)[1] if any(v == v for v in vals.values()) else 'wid'
        nsrc = None
        if k == 'noise':
            nsrc = noise_source(r)
            if nsrc is not None:
                rest = [(v, kk) for kk, v in vals.items() if kk != 'noise' and v == v]
                k = min(rest)[1] if rest and min(rest)[0] < 0.8 else 'noise_src'
        wv = float(np.nanmean(walk[r]))
        ne = 100.0 * (0.7 * gshare + 0.3 * (1.0 - wv))
        o = {'fix': k, 'walk': int(round(wv * 100)), 'sp': W_SPACE[k], 'ea': W_EASE[k], 'ne': int(round(ne))}
        if nsrc is not None: o['nsrc'] = nsrc
        return o
    # Collectors (Pinkas, Moshe Dayan, Ben Zvi) are left out: their fix is traffic on the whole axis.
    # Main-road crossings stay in XCAND. The model: a fixed street joins the environment it touches.
    quiet = np.isclose(cls, 1.0) | np.isclose(cls, 0.33) | np.isclose(cls, 0.83)
    # A street with a scheduled bus line every ~20 minutes or more (50+ a weekday) is a bus route, not a
    # quiet neighbourhood street: its walking fix belongs to the bus corridor (HaKeshet, Sokolov, Melchett, 21.12).
    walk_runs = [r for r in runs((walk < WALK_JOIN) & ~env & (eped != 1) & quiet) if np.median(bus_day[r]) < WALK_BUS_MAX]
    nwalk, w0, w1 = rank(wsrc, wmult, WALK_COV, walk_runs, walk_axes, extend=True, need_gain=True)

    # ---- write
    Z.update({'bike': enc_u8(bike), 'f_bike': enc_u8(f_bike), 'b_street': enc_u8(b_street), 'f_b_street': enc_u8(f_b_street),
              'score': enc_u8(score), 'f_score': enc_u8(f_score),
              'park': b64(park, np.uint8), 'park_src': b64(src, np.uint8), 'park_net': enc_u8(net_share),
              'cf': b64(cf, np.uint8), 'cf_free': b64(np.where(np.isnan(free), 255, np.clip(np.round(free * 10), 0, 254)), np.uint8),
              'v20': {'cf_yes_m': CF_YES, 'cf_min_m': CF_MIN, 'points': {'yes': 55, 'marginal': 45, 'no': 30, 'unknown': 40},
                      'junction_clear_m': JUNCTION_CLEAR, 'measured_blocks': len(meas)}})
    with open(a.lens, 'w', encoding='utf-8') as f:
        json.dump(Z, f, ensure_ascii=False, separators=(',', ':'))
    I.update({'nbike': nbike, 'nwalk': nwalk,
              'ncov': {'bike_before': round(b0), 'bike_after': round(b1), 'walk_before': round(w0), 'walk_after': round(w1),
                       'pop': round(float(pop.sum())), 'bike_cov': BIKE_COV, 'walk_cov': WALK_COV, 'top': TOP}})
    with open(a.intf, 'w', encoding='utf-8') as f:
        json.dump(I, f, ensure_ascii=False, separators=(',', ':'))
    dw = G.dist(wsrc, wmult, 1e9)
    walk_far = {k: int(round(float(pop[(dw > lo) & (dw <= hi)].sum()))) for k, lo, hi in (('le400', -1, 400), ('400_800', 400, 800), ('800_1500', 800, 1500), ('gt1500', 1500, 1e18))}
    rep = {'edges_changed': int(ch.sum()), 'edges_changed_2031': int(f_ch.sum()),
           'cf_km': {k: round(float(ew[cf == v].sum() / 1000), 1) for k, v in (('yes', 1), ('marginal', 2), ('no', 3), ('unknown', 4))},
           'park_km': {k: round(float(ew[park == v].sum() / 1000), 1) for k, v in (('none', 0), ('one', 1), ('both', 2), ('unknown_sides', 3), ('not_estimated', 255))},
           'park_src_km': {k: round(float(ew[src == v].sum() / 1000), 1) for k, v in (('municipal', 1), ('ortho', 2), ('estimate', 3))},
           'bike_runs': len(bike_runs), 'walk_runs': len(walk_runs), 'ncov': I['ncov'], 'walk_far': walk_far,
           'nbike_top10': [(o['n'], o['len'], o['gain'], o['kind'], o['sp'], o['ea'], o['ne'], o['sc'], o['lost'], C['hoods'][o['hood']]['name'] if o['hood'] < len(C['hoods']) else '') for o in nbike[:10]],
           'nwalk_top10': [(o['n'], o['len'], o['gain'], o['fix'], o['walk'], o['sp'], o['ea'], o['ne'], o['sc'], C['hoods'][o['hood']]['name'] if o['hood'] < len(C['hoods']) else '') for o in nwalk[:10]]}
    print(json.dumps(rep, ensure_ascii=False, indent=1))
    if a.report:
        with open(a.report, 'w', encoding='utf-8') as f: json.dump(rep, f, ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
