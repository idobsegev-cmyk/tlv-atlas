"""Section 29 of the spec (22.12.2026): continuous walking and cycling chains, and the gateways
between them ("רצפים" and "מעברים", Ido's words).

A chain (רצף) is a stretch where you can keep going without rubbing against a worse part of the city:
  walk  env   the 30 walking environments of section 16 (net.json wnet), unchanged;
        free  car-free stretches of 800 m and more that no environment covers: the beach promenade,
              park paths, pedestrian streets. Park paths are not in the walking network, so the
              municipal bike-path lines that run off the network (75 km, mostly in parks and on the
              promenade) are added as path edges. Walking-only park paths with no bike line are missing
              (no open layer; OSM would add them once pipeline/osm_coverage.py has run).
  bike  net   the cycling networks of section 16 (net.json bnet), unchanged;
        free  car-free bike paths of 1.5 km and more off those networks (Yarkon Park, the promenade).
A gateway (מעבר) is the best way from one chain to another of the same mode, within 700 m on foot or
1,000 m by bike; a long shared frontage gets several, at least 300 m apart. Where two chains touch at a
road crossing, that crossing is the gateway.

Each gateway is described by what it makes you do: cross a busy road (with or without a signal),
climb, get off the bike, ride without a path next to traffic, walk a weak stretch, detour. Climbs come
from Copernicus GLO-30 (ESA / Airbus, 30 m surface model, vertical accuracy < 4 m LE90) and are kept
only where AWS Terrain Tiles (SRTM-based) agree; short or small grades are not reliable at 30 m and
are not reported.

Score 0-100, against fixed thresholds, not relative to the city:
  walk  100 - busy road crossed without a signal 35, with a signal 8 (the wait; no timing data),
        medium road without a signal 8
        - climb over 4 m: 1.5 a metre (at most 20); grade over 8.33 % (accessible-ramp limit, ADA 405.2)
        for 60 m: 10 - weak stretch (walk score < 45): 30 x its share of the gateway - detour over 1.5: 10
  bike  100 - busy road crossed without a signal 35, with a signal 12 (a stop), medium road without a
        signal 8
        - climb over 3 m: 3 a metre (at most 45); grade over AASHTO 2012 (table 5-2) for its length:
        5 % beyond 240 m, 8 % beyond 90 m, 11 % beyond 15 m: 15 - walking-only piece over 15 m
        (get off the bike): 30 - no path along a busy road: 50 x share, along a medium road 25 x share
        - detour over 1.5: 10.
There is no open data on signal timings, stairs or pedestrian crowding on shared paths; those stay out.

Fixes go into the shared fix list (FIXES in web/app.js, one record format with the fix catalogue).

Run:  python3 -I pipeline/flows_v29.py [--out data/gate.json] [--report path]
Downloads the two elevation models into pipeline/cache/ (gitignored) on the first run.
"""
import argparse, base64, collections, heapq, json, math, os, subprocess, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lens_v18 import ROOT, load, dec

CACHE = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cache')
COP_URL = ('https://copernicus-dem-30m.s3.amazonaws.com/Copernicus_DSM_COG_10_N32_00_E034_00_DEM/'
           'Copernicus_DSM_COG_10_N32_00_E034_00_DEM.tif')
TERR_URL = 'https://elevation-tiles-prod.s3.amazonaws.com/terrarium/{z}/{x}/{y}.png'
TERR_Z = 14

SNAP = 15.0          # m: a bike-line vertex this close to a network edge is on the network
JOIN = 35.0          # m: an off-network run joins the nearest network node this close to its ends
DENS = 20.0          # m: off-network lines are cut into pieces this long
LINK = 40.0          # m: longest assumed crossing from a car-free path to the road junction beside it
FREE_WALK_MIN = 800.0
FREE_BIKE_MIN = 1500.0
REACH = {'walk': 700.0, 'bike': 1000.0}
APART = 300.0        # m between two gateways of the same pair
PER_PAIR = 5
SIG_R = 30.0         # m: a signal this close to a crossing node controls it
BUSY, MEDIUM, QUIET, CARFREE = 2, 1, 0, 3   # lens.json bclass


def b64(a, dt):
    return base64.b64encode(np.ascontiguousarray(np.asarray(a, dt)).tobytes()).decode('ascii')


# ---------------------------------------------------------------- elevation
def fetch(url, path):
    if not os.path.exists(path):
        os.makedirs(os.path.dirname(path), exist_ok=True)
        subprocess.run(['curl', '-sf', '-m', '300', '-o', path, url], check=True)
    return path


class Dem:
    """Copernicus GLO-30 (primary) and AWS Terrain Tiles (check), bilinear, metres above sea level."""
    def __init__(self, lon_rng, lat_rng):
        import tifffile
        from PIL import Image
        self.cop = tifffile.imread(fetch(COP_URL, os.path.join(CACHE, 'cop30_N32E034.tif')))
        n = 2 ** TERR_Z
        tx = lambda lon: (lon + 180) / 360 * n
        ty = lambda lat: (1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n
        self.X0, X1 = int(tx(lon_rng[0])), int(tx(lon_rng[1]))
        self.Y0, Y1 = int(ty(lat_rng[1])), int(ty(lat_rng[0]))
        H = np.zeros(((Y1 - self.Y0 + 1) * 256, (X1 - self.X0 + 1) * 256), np.float32)
        for x in range(self.X0, X1 + 1):
            for y in range(self.Y0, Y1 + 1):
                p = fetch(TERR_URL.format(z=TERR_Z, x=x, y=y), os.path.join(CACHE, 'terr', f'{TERR_Z}_{x}_{y}.png'))
                a = np.asarray(Image.open(p).convert('RGB')).astype(np.float32)
                H[(y - self.Y0) * 256:(y - self.Y0 + 1) * 256, (x - self.X0) * 256:(x - self.X0 + 1) * 256] = \
                    a[..., 0] * 256 + a[..., 1] + a[..., 2] / 256 - 32768
        self.terr = H

    @staticmethod
    def _bil(A, r, c):
        r0 = np.floor(r).astype(int); c0 = np.floor(c).astype(int); fr = r - r0; fc = c - c0
        return (A[r0, c0] * (1 - fc) * (1 - fr) + A[r0, c0 + 1] * fc * (1 - fr)
                + A[r0 + 1, c0] * (1 - fc) * fr + A[r0 + 1, c0 + 1] * fc * fr)

    def z(self, lon, lat):
        lon = np.asarray(lon, float); lat = np.asarray(lat, float)
        a = self._bil(self.cop, (33 - lat) * 3600, (lon - 34) * 3600)       # tie point = pixel centre
        n = 2 ** TERR_Z
        x = (lon + 180) / 360 * n; y = (1 - np.arcsinh(np.tan(np.radians(lat))) / np.pi) / 2 * n
        b = self._bil(self.terr, (y - self.Y0) * 256 - 0.5, (x - self.X0) * 256 - 0.5)
        return a, b


def climb(z, step, win=3):
    """Ascent and descent along a profile sampled every `step` m, smoothed over `win` samples, with
    1 m hysteresis so noise does not add up."""
    if len(z) < 2:
        return 0.0, 0.0
    k = min(win, len(z))
    s = np.convolve(np.pad(z, (k // 2, k - 1 - k // 2), mode='edge'), np.ones(k) / k, mode='valid')
    up = dn = 0.0; ref = s[0]
    for v in s[1:]:
        if v - ref >= 1.0: up += v - ref; ref = v
        elif ref - v >= 1.0: dn += ref - v; ref = v
    return up, dn


def max_grade(z, step, length):
    """Steepest grade over any window of `length` m (in %), both directions."""
    n = max(1, int(round(length / step)))
    if len(z) <= n:
        return 0.0 if len(z) < 2 else abs(z[-1] - z[0]) / max(step * (len(z) - 1), 1) * 100
    d = np.abs(z[n:] - z[:-n]) / (n * step) * 100
    return float(d.max())


# ---------------------------------------------------------------- graph
class G:
    def __init__(self):
        C = load('core'); self.C = C
        self.LZ = load('lens'); self.NET = load('net'); self.V3 = load('v3'); self.CONN = load('conn')
        self.nxy = dec(C['nodes'], np.float32).reshape(-1, 2).astype(np.float64)
        self.E = dec(C['edges'], np.int32).reshape(-1, 2); self.M = len(self.E)
        self.ew = dec(C['ew'], np.float32).astype(np.float64)
        self.es = dec(C['e_street'], np.uint16); self.sn = C['snames']
        u = lambda k: dec(self.LZ[k], np.uint8)
        self.walk = u('walk').astype(float); self.bike = u('bike').astype(float)
        self.bclass = u('bclass'); self.ebike = u('edge_bike'); self.crped = u('cr_ped'); self.crall = u('cr_all')
        self.veh = dec(self.LZ['veh'], np.uint16)
        self.ped = dec(self.V3['edge_ped'], np.uint8); self.wonly = dec(self.CONN['walkonly'], np.uint8)
        self.sig = dec(self.V3['signals'], np.int16).reshape(-1, 2).astype(np.float64)
        self.proj = C['proj']
        self.n0 = len(self.nxy)
        # attributes of path edges (appended after the network edges)
        self.pe = []          # (a, b, length)
        self.pq = []          # bike-line quality code
        self.adj = None

    def ll(self, x, y):
        p = self.proj
        return p['lon0'] + np.asarray(x) / p['kx'], p['lat0'] + np.asarray(y) / p['ky']

    def grid(self):
        g = collections.defaultdict(list)
        for e in range(self.M):
            a, b = self.nxy[self.E[e, 0]], self.nxy[self.E[e, 1]]
            for t in np.linspace(0, 1, max(2, int(self.ew[e] // 10) + 2)):
                p = a + (b - a) * t; g[(int(p[0] // 25), int(p[1] // 25))].append(e)
        self._g = g
        ng = collections.defaultdict(list)
        for i, (x, y) in enumerate(self.nxy):
            ng[(int(x // 25), int(y // 25))].append(i)
        self._ng = ng

    def near_edge(self, x, y):
        best = (1e9, -1); gx, gy = int(x // 25), int(y // 25)
        for i in range(gx - 1, gx + 2):
            for j in range(gy - 1, gy + 2):
                for e in self._g.get((i, j), ()):
                    a, b = self.nxy[self.E[e, 0]], self.nxy[self.E[e, 1]]; d = b - a; L2 = (d * d).sum()
                    t = 0 if L2 == 0 else max(0, min(1, ((x - a[0]) * d[0] + (y - a[1]) * d[1]) / L2))
                    dd = math.hypot(x - a[0] - t * d[0], y - a[1] - t * d[1])
                    if dd < best[0]: best = (dd, e)
        return best

    def near_node(self, x, y, R=2, limit=None):
        best = (1e9, -1); gx, gy = int(x // 25), int(y // 25)
        for i in range(gx - R, gx + R + 1):
            for j in range(gy - R, gy + R + 1):
                for n in self._ng.get((i, j), ()):
                    if n >= self.n0 and limit is not None and n in limit: continue
                    q = self._nodes[n]; d = math.hypot(q[0] - x, q[1] - y)
                    if d < best[0]: best = (d, n)
        return best

    def add_paths(self):
        """Municipal bike-path lines that run off the walking network become path edges."""
        bl = self.NET['bike_lines']; cnt = dec(bl['cnt'], np.uint16).astype(int)
        xy = dec(bl['xy'], np.int32).astype(np.float64).reshape(-1, 2) / 2
        st = np.concatenate([[0], np.cumsum(cnt)])
        self.grid()
        nodes = [tuple(p) for p in self.nxy]; self._nodes = nodes
        runs = 0
        for i in range(len(cnt)):
            P = xy[st[i]:st[i + 1]]
            if len(P) < 2: continue
            # densify
            pts = [P[0]]
            for a, b in zip(P[:-1], P[1:]):
                L = math.hypot(*(b - a)); k = max(1, int(math.ceil(L / DENS)))
                for t in range(1, k + 1): pts.append(a + (b - a) * t / k)
            pts = np.array(pts)
            off = np.array([self.near_edge(x, y)[0] > SNAP for x, y in pts])
            # off-network runs
            j = 0
            while j < len(pts):
                if not off[j]: j += 1; continue
                k = j
                while k + 1 < len(pts) and off[k + 1]: k += 1
                lo, hi = max(0, j - 1), min(len(pts) - 1, k + 1)
                run = pts[lo:hi + 1]
                if len(run) >= 2 and np.hypot(*np.diff(run, axis=0).T).sum() >= 30:
                    ids = []
                    for p in run:
                        d, n = self.near_node(p[0], p[1], R=1)
                        if n >= self.n0 and d < 4: ids.append(n); continue      # meets another path
                        nodes.append(tuple(p)); ids.append(len(nodes) - 1)
                        self._ng[(int(p[0] // 25), int(p[1] // 25))].append(len(nodes) - 1)
                    for a, b in zip(ids[:-1], ids[1:]):
                        if a != b:
                            L = math.hypot(nodes[a][0] - nodes[b][0], nodes[a][1] - nodes[b][1])
                            self.pe.append((a, b, L)); self.pq.append(bl['q'][i])
                    for end in (ids[0], ids[-1]):     # join to the street network
                        ex, ey = nodes[end]; best = (1e9, -1)
                        gx, gy = int(ex // 25), int(ey // 25)
                        for ii in range(gx - 2, gx + 3):
                            for jj in range(gy - 2, gy + 3):
                                for n in self._ng.get((ii, jj), ()):
                                    if n < self.n0:
                                        d = math.hypot(self.nxy[n, 0] - ex, self.nxy[n, 1] - ey)
                                        if d < best[0]: best = (d, n)
                        if best[0] <= JOIN:
                            self.pe.append((end, best[1], max(best[0], 1.0))); self.pq.append(bl['q'][i])
                    runs += 1
                j = k + 1
        self.nxy = np.array(nodes)
        self.N = len(self.nxy)
        self.add_links()
        self.add_gardens()
        pe = np.array(self.pe, dtype=float).reshape(-1, 3)
        self.PE = pe[:, :2].astype(int); self.pw = pe[:, 2]
        self.MP = self.M + len(self.PE)
        self.EA = np.vstack([self.E, self.PE]); self.WA = np.concatenate([self.ew, self.pw])
        adj = [[] for _ in range(self.N)]
        for e, (a, b) in enumerate(self.EA):
            adj[a].append((b, e)); adj[b].append((a, e))
        self.adj = adj
        return runs, self.pw.sum()

    def add_links(self):
        """The walking network leaves out the short crossings from a car-free path to the road beside
        it: along the 1.9 km of the central promenade it meets Herbert Samuel at four points only, while
        every street end has a crossing. A car-free node gets a link to a road junction LINK m away or
        less when the network has no way between them under 3x the straight line."""
        tmp = [[] for _ in range(self.N)]
        for e, (a, b) in enumerate(self.E): tmp[a].append((b, self.ew[e])); tmp[b].append((a, self.ew[e]))
        for (a, b, L) in self.pe: tmp[a].append((b, L)); tmp[b].append((a, L))
        cf_nodes = set()
        for e in range(self.M):
            if self.bclass[e] == CARFREE or self.ped[e] == 1: cf_nodes.update(self.E[e].tolist())
        for (a, b, L) in self.pe: cf_nodes.update((a, b))
        road_j = set()
        for n in range(self.n0):
            es = [e for e in range(0)]  # placeholder
        deg = collections.Counter(self.E.ravel().tolist())
        roadn = collections.defaultdict(int)
        for e in range(self.M):
            if self.bclass[e] in (BUSY, MEDIUM):
                roadn[self.E[e, 0]] += 1; roadn[self.E[e, 1]] += 1
        road_j = {n for n, k in roadn.items() if k >= 2 and deg[n] >= 3 and n not in cf_nodes}
        rg = collections.defaultdict(list)
        for n in road_j: rg[(int(self.nxy[n, 0] // 50), int(self.nxy[n, 1] // 50))].append(n)
        added = 0; self.link_from = len(self.pe)
        for a in cf_nodes:
            ax, ay = self.nxy[a]; cand = []
            for i in range(int(ax // 50) - 1, int(ax // 50) + 2):
                for j in range(int(ay // 50) - 1, int(ay // 50) + 2):
                    for b in rg.get((i, j), ()):
                        d = math.hypot(self.nxy[b, 0] - ax, self.nxy[b, 1] - ay)
                        if d <= LINK: cand.append((d, b))
            for d, b in sorted(cand)[:1]:
                # network distance a -> b, bounded
                dist = {a: 0.0}; pq = [(0.0, a)]; lim = 3 * d + 20; found = False
                while pq:
                    du, u = heapq.heappop(pq)
                    if u == b: found = True; break
                    if du > dist[u] or du > lim: continue
                    for v, w in tmp[u]:
                        nd = du + w
                        if nd <= lim and nd < dist.get(v, 1e18): dist[v] = nd; heapq.heappush(pq, (nd, v))
                if not found:
                    self.pe.append((a, b, max(d, 1.0))); self.pq.append('link')
                    tmp[a].append((b, d)); tmp[b].append((a, d)); added += 1
        self.links = added

    def add_gardens(self):
        """The walking shortcuts through gardens (conn.json, section 21) as path edges: Gan London is the
        one that takes you from the promenade up to Herbert Samuel. A garden not open to bikes is
        walking-only, so a bike gateway through it means getting off the bike."""
        ng = collections.defaultdict(list)
        for i, (x, y) in enumerate(self.nxy): ng[(int(x // 25), int(y // 25))].append(i)
        def near(x, y):
            best = (1e9, -1)
            for i in range(int(x // 25) - 1, int(x // 25) + 2):
                for j in range(int(y // 25) - 1, int(y // 25) + 2):
                    for n in ng.get((i, j), ()):
                        d = math.hypot(self.nxy[n, 0] - x, self.nxy[n, 1] - y)
                        if d < best[0]: best = (d, n)
            return best
        self.garden_wo = set(); self.garden_name = {}; added = 0
        for gd in self.CONN['gardens']:
            p = gd.get('p')
            if not p or len(p) < 4: continue
            (d0, a), (d1, b) = near(p[0], p[1]), near(p[2], p[3])
            if a < 0 or b < 0 or a == b or d0 > 30 or d1 > 30: continue
            L = max(float(gd.get('d') or math.hypot(p[2] - p[0], p[3] - p[1])), 1.0)
            if not gd.get('bike'): self.garden_wo.add(len(self.pe))
            self.garden_name[len(self.pe)] = garden_label(gd) if gd.get('n') else None
            self.pe.append((a, b, L)); self.pq.append('garden'); added += 1
        self.gardens = added

    # per-edge, network or path
    def is_path(self, e): return e >= self.M
    def carfree(self, e): return e >= self.M or self.bclass[e] == CARFREE or self.ped[e] == 1
    def street(self, e):
        if e >= self.M: return 'שביל'
        n = self.sn[self.es[e]]
        return 'כביש בלי שם' if not n or n.strip().isdigit() else n
    def wq(self, e): return 80.0 if e >= self.M else self.walk[e]        # park/promenade path: see doc
    def bq(self, e): return 80.0 if e >= self.M else self.bike[e]
    def has_bike_path(self, e): return (e >= self.M and (e - self.M) not in self.garden_wo) or (e < self.M and self.ebike[e] > 0)
    def walk_only(self, e):
        if e >= self.M: return (e - self.M) in self.garden_wo
        return (self.wonly[e] > 0 or self.ped[e] == 1) and self.ebike[e] == 0


# ---------------------------------------------------------------- chains
def components(g, mask):
    par = list(range(g.N))
    def f(x):
        while par[x] != x: par[x] = par[par[x]]; x = par[x]
        return x
    for e in np.where(mask)[0]:
        a, b = f(g.EA[e, 0]), f(g.EA[e, 1])
        if a != b: par[a] = b
    comp = collections.defaultdict(list)
    for e in np.where(mask)[0]: comp[f(g.EA[e, 0])].append(e)
    return list(comp.values())


def name_of(g, edges):
    c = collections.Counter()
    for e in edges:
        if e < g.M and not g.sn[g.es[e]].isdigit(): c[g.sn[g.es[e]]] += g.WA[e]
    return [n for n, _ in c.most_common(3)]


def park_name(g, edges, gardens):
    """Name of the biggest garden the path edges run through (conn.json gardens), if any."""
    pts = np.array([(g.nxy[g.EA[e, 0]] + g.nxy[g.EA[e, 1]]) / 2 for e in edges if e >= g.M])
    if not len(pts): return None
    best = None
    for gd in gardens:
        if 'x' not in gd: continue
        d = np.hypot(pts[:, 0] - gd['x'], pts[:, 1] - gd['y']).min()
        if d < 250 and (best is None or gd.get('a', 0) > best.get('a', 0)): best = gd
    return best and best.get('n')


GOOD = {'walk': 65.0, 'bike': 40.0}   # bike 40 = a quiet one-way street (section 19b)
SPINE_MIN = 1500.0     # m: a car-free chain this long is a spine; its entries into the city are gateways too
LIFT = 6.0             # m: the part of a car-free chain this far above its level is a climb, not the chain


def hood_of(g, x, y):
    for h in g.C['hoods']:
        for r in h['rings']:
            r = np.asarray(r, float).reshape(-1, 2); n = len(r); ins = False; j = n - 1
            for i in range(n):
                xi, yi = r[i]; xj, yj = r[j]
                if ((yi > y) != (yj > y)) and (x < (xj - xi) * (y - yi) / (yj - yi + 1e-9) + xi): ins = not ins
                j = i
            if ins: return h['name'].strip()
    return None


def free_name(g, ed):
    P = (g.nxy[g.EA[ed, 0]] + g.nxy[g.EA[ed, 1]]) / 2
    st = name_of(g, ed)
    if st and any('טיילת' in n for n in st): return ['הטיילת']
    path = np.mean(np.asarray(ed) >= g.M)
    if path < 0.5 and st: return st[:2]
    hs = collections.Counter(hood_of(g, x, y) for x, y in P[::max(1, len(P) // 25)])
    h = hs.most_common(1)[0][0] if hs else None
    if h and 'פארק' in h: return [h]
    best = None
    for gd in load('lbl')['gardens']:
        if gd.get('a', 0) < 5000: continue
        dd = np.hypot(P[:, 0] - gd['x'], P[:, 1] - gd['y']).min()
        if dd < 120 and (best is None or gd['a'] > best['a']): best = gd
    if best: return [garden_label(best)]
    return st[:2] if st else ['שביל ' + (h or '').split(' - ')[0].split(',')[0]]


def trim_lift(g, ed, nz, minlen):
    """Drop the dead-end climbs of a car-free chain: a ramp that leaves the promenade or the park and
    ends up the slope is the way out of the chain, not part of it. Only spurs are cut (an edge whose
    far end is a dead end in the chain and lies LIFT m or more above the chain's level), so a chain
    that itself runs uphill stays whole."""
    ed = list(np.asarray(ed)); lev = np.percentile(np.minimum(nz[g.EA[ed, 0]], nz[g.EA[ed, 1]]), 25)
    while True:
        deg = collections.Counter(g.EA[ed].ravel().tolist())
        drop = [e for e in ed if any(deg[n] == 1 and nz[n] >= lev + LIFT for n in g.EA[e])]
        if not drop: break
        ds = set(drop); ed = [e for e in ed if e not in ds]
        if not ed: return []
    ed = np.array(ed)
    return [ed] if g.WA[ed].sum() >= minlen else []


def build_chains(g, nz):
    out = {'walk': [], 'bike': []}
    W = np.zeros(g.MP, bool); B = np.zeros(g.MP, bool)
    for r in g.NET['wnet']:
        ed = dec(r['edges'], np.int32); W[ed] = True
        out['walk'].append({'kind': 'env', 'name': r['name'], 'ed': ed.tolist(), 'len': float(g.WA[ed].sum())})
    for r in g.NET['bnet']:
        ed = dec(r['edges'], np.int32); B[ed] = True
        out['bike'].append({'kind': 'net', 'name': r['name'], 'ed': ed.tolist(), 'len': float(g.WA[ed].sum())})
    free = np.array([g.carfree(e) for e in range(g.MP)])
    for ed0 in components(g, free):
        for ed in trim_lift(g, ed0, nz, FREE_WALK_MIN):
            L = g.WA[ed].sum()
            if L < FREE_WALK_MIN: continue
            if g.WA[ed][W[ed]].sum() > 0.5 * L: continue                       # an environment already
            out['walk'].append({'kind': 'free', 'name': free_name(g, ed), 'ed': ed.tolist(), 'len': float(L)})
    fb = np.array([g.carfree(e) and g.has_bike_path(e) for e in range(g.MP)])
    for ed0 in components(g, fb):
        for ed in trim_lift(g, ed0, nz, FREE_BIKE_MIN):
            L = g.WA[ed].sum()
            if L < FREE_BIKE_MIN: continue
            kind = 'spine' if g.WA[ed][B[ed]].sum() > 0.5 * L else 'free'   # inside a network: entries only
            out['bike'].append({'kind': kind, 'name': free_name(g, ed), 'ed': ed.tolist(), 'len': float(L)})
    return out


# ---------------------------------------------------------------- gateways
def friction(g, mode):
    f = np.ones(g.MP)
    for e in range(g.MP):
        q = g.wq(e) if mode == 'walk' else g.bq(e)
        f[e] = 1 + (1.5 if mode == 'walk' else 2.0) * (1 - q / 100)
        if mode == 'bike' and g.walk_only(e): f[e] += 2.0
    return f


XPEN = {'nosig': 150.0, 'sig': 40.0}   # m of walking a crossing is worth when choosing the way


def node_pen(g):
    """What arriving at a node costs when the way crosses a busy road there (not walking along it):
    people walk on to a signal rather than cross a busy road without one."""
    if getattr(g, '_npen', None) is not None: return g._npen
    pen = np.zeros(g.N)
    busy = collections.defaultdict(int)
    for e in range(g.M):
        if g.bclass[e] == BUSY: busy[g.E[e, 0]] += 1; busy[g.E[e, 1]] += 1
    for n, k in busy.items():
        x, y = g.nxy[n]
        sig = bool(len(g.sig) and np.hypot(g.sig[:, 0] - x, g.sig[:, 1] - y).min() <= SIG_R)
        pen[n] = XPEN['sig'] if sig else XPEN['nosig']
    g._npen = pen
    return pen


def dijkstra(g, src, cost, limit, block):
    d = {s: 0.0 for s in src}; dl = {s: 0.0 for s in src}; pr = {}
    pen = node_pen(g)
    pq = [(0.0, s) for s in src]; heapq.heapify(pq)
    while pq:
        du, u = heapq.heappop(pq)
        if du > d[u]: continue
        for v, e in g.adj[u]:
            if block[e]: continue
            nd = du + g.WA[e] * cost[e] + (pen[v] if (e >= g.M or g.bclass[e] != BUSY) else 0.0); nl = dl[u] + g.WA[e]
            if nl <= limit and nd < d.get(v, 1e18):
                d[v] = nd; dl[v] = nl; pr[v] = (u, e); heapq.heappush(pq, (nd, v))
    return d, dl, pr


def gateways(g, chains, mode):
    cost = friction(g, mode); res = []
    nodes = []; member = np.full(g.MP, -1)
    for ci, c in enumerate(chains):
        ed = np.array(c['ed'])
        if c['kind'] == 'spine': nodes.append(set()); continue
        member[ed] = ci
        nodes.append(set(g.EA[ed].ravel().tolist()))
    node_ch = collections.defaultdict(set)
    for ci, ns in enumerate(nodes):
        for n in ns: node_ch[n].add(ci)
    # touching chains: the shared nodes are the gateway
    for ci in range(len(chains)):
        for cj in range(ci + 1, len(chains)):
            shared = nodes[ci] & nodes[cj]
            if not shared: continue
            picked = []
            for n in sorted(shared, key=lambda n: (g.nxy[n, 0], g.nxy[n, 1])):
                if all(math.hypot(*(g.nxy[n] - g.nxy[m])) > APART for m in picked): picked.append(n)
            for n in picked[:PER_PAIR]:
                res.append({'a': ci, 'b': cj, 'nodes': [n], 'edges': []})
    for ci, c in enumerate(chains):
        block = member == ci          # the search starts on the chain's edge and leaves it at once
        d, dl, pr = dijkstra(g, nodes[ci], cost, REACH[mode], np.zeros(g.MP, bool))
        reach = collections.defaultdict(list)
        for n, v in d.items():
            if n in nodes[ci]: continue
            for cj in node_ch.get(n, ()):
                if cj > ci and not (nodes[ci] & nodes[cj]): reach[cj].append((v, n))
                elif cj > ci and (nodes[ci] & nodes[cj]): pass
        for cj, lst in sorted(reach.items()):
            lst.sort(); picked = []; best = lst[0][0]
            for v, n in lst:
                if len(picked) >= PER_PAIR or v > max(1.6 * best, best + 250): break
                if any(math.hypot(*(g.nxy[n] - g.nxy[q[1]])) < APART for q in picked): continue
                # walk back to the chain
                path_n = [n]; path_e = []; u = n
                while u in pr:
                    u, e = pr[u]; path_e.append(e); path_n.append(u)
                # trim: drop the part that runs inside either chain
                while path_e and member[path_e[0]] == cj: path_e.pop(0); path_n.pop(0)
                while path_e and member[path_e[-1]] == ci: path_e.pop(); path_n.pop()
                if not path_e: continue
                if any(len(set(path_e) & set(q[2])) > 0.4 * len(path_e) for q in picked): continue
                picked.append((v, n, path_e, path_n))
            for v, n, pe, pn in picked:
                res.append({'a': ci, 'b': cj, 'nodes': pn[::-1], 'edges': pe[::-1]})
    return res


def entries(g, chains, mode, start_idx=0):
    """From each long car-free spine (the promenade, park paths) into the city: the best way to the
    nearest good street that keeps going (score >= GOOD, 300 m of good streets joined), one every
    300 m or more along the spine."""
    q = np.array([g.wq(e) if mode == 'walk' else g.bq(e) for e in range(g.MP)])
    member = np.full(g.MP, -1)
    for ci, c in enumerate(chains): member[np.array(c['ed'])] = ci
    good = (q >= GOOD[mode]) & (member < 0) & np.array([e < g.M and g.bclass[e] != BUSY for e in range(g.MP)])
    comp_len = np.zeros(g.N); node_ok = np.zeros(g.N, bool)
    for c in components(g, good):
        c = np.array(c); L = g.WA[c].sum()
        if L >= 300: node_ok[g.EA[c].ravel()] = True
    cost = friction(g, mode); res = []
    chain_nodes = [set(g.EA[np.array(c['ed'])].ravel().tolist()) for c in chains]
    any_chain = set().union(*chain_nodes)
    for ci, c in enumerate(chains):
        if c['kind'] not in ('free', 'spine') or c['len'] < SPINE_MIN: continue
        src = chain_nodes[ci]
        d, dl, pr = dijkstra(g, src, cost, 500.0, np.zeros(g.MP, bool))
        tg = sorted((v, n) for n, v in d.items() if node_ok[n] and n not in any_chain)
        picked = []; cap = max(2, int(c['len'] // 250))
        for v, n in tg:
            if len(picked) >= cap: break
            if any(math.hypot(*(g.nxy[n] - g.nxy[q[1]])) < APART for q in picked): continue
            path_n = [n]; path_e = []; u = n
            while u in pr:
                u, e = pr[u]; path_e.append(e); path_n.append(u)
            if not path_e: continue
            if g.WA[path_e].sum() < 40 and v < 60: continue      # the spine runs straight into a good street
            st = path_n[-1]
            if any(math.hypot(*(g.nxy[st] - g.nxy[m[3]])) < APART * 0.6 for m in picked): continue
            picked.append((v, n, path_e, st, path_n))
        for v, n, pe, st, pn in picked:
            # the street the entry arrives at
            here = [e for _, e in g.adj[n] if good[e]]
            bn = g.street(max(here, key=lambda e: g.WA[e])) if here else g.street(pe[0])
            if bn in ('שביל', 'כביש בלי שם'):
                named = [g.street(e) for e in pe if g.street(e) not in ('שביל', 'כביש בלי שם')]
                bn = named[0] if named else 'העיר'
            res.append({'a': ci, 'b': -1, 'bn': bn, 'nodes': pn[::-1], 'edges': pe[::-1]})
        # every garden shortcut that starts on this spine is an entry of its own (Gan London from the
        # promenade): the shortest search above can skip it for a flatter street 200 m away, and the
        # garden is the way people actually take
        used = {e for r in res if r['a'] == ci for e in r['edges']}
        block = np.zeros(g.MP, bool); block[np.array(c['ed'])] = True
        for k in range(g.MP - g.M):
            e = g.M + k
            if g.pq[k] != 'garden' or e in used or not g.garden_name.get(k): continue
            a, b = int(g.EA[e, 0]), int(g.EA[e, 1])
            best = None
            for s0, t0 in ((a, b), (b, a)):
                if s0 not in src: continue
                bl = block.copy(); bl[e] = True
                d2, _, pr2 = dijkstra(g, {t0}, cost, 600.0, bl)
                tg2 = [(v, n) for n, v in d2.items() if node_ok[n] and n not in any_chain]
                if not tg2 and t0 not in any_chain and node_ok[t0]: tg2 = [(0.0, t0)]
                if not tg2: continue
                v, n = min(tg2)
                pn = [n]; pe = []; u = n
                while u in pr2:
                    u, e2 = pr2[u]; pe.append(e2); pn.append(u)
                pn = pn[::-1]; pe = pe[::-1]
                if best is None or v < best[0]: best = (v, [s0] + pn, [e] + pe, n)
            if not best: continue
            v, pn, pe, n = best
            here = [e2 for _, e2 in g.adj[n] if good[e2]]
            bn = g.street(max(here, key=lambda e2: g.WA[e2])) if here else 'העיר'
            if bn in ('שביל', 'כביש בלי שם'):
                named = [g.street(e2) for e2 in pe if g.street(e2) not in ('שביל', 'כביש בלי שם')]
                bn = named[0] if named else 'העיר'
            res = [r for r in res if not (r['a'] == ci and math.hypot(*(g.nxy[r['nodes'][-1]] - g.nxy[n])) < 60)]
            res.append({'a': ci, 'b': -1, 'bn': bn, 'nodes': pn, 'edges': pe, 'garden': g.garden_name[k]})
    return res


# Three promenade entries Ido named (22.12.2026): Kikar HaOpera, which he calls the better one though it
# still crosses Herbert Samuel and Hayarkon, and Gan London and Kikar Atarim, which he calls a nightmare by
# bike. Each is measured the same way, from the promenade to Ben Yehuda at its cross street, so the three
# can be compared, and each replaces any automatic entry that starts within 200 m of it.
NAMED = [('כיכר האופרה', (-1544, -1284), None, 'אלנבי'),
         ('גן לונדון', None, 'גן לונדון', 'פרישמן'),
         ('כיכר אתרים', (-1141, 44), None, 'בן גוריון')]


def named_entries(g, chains, mode):
    cost = friction(g, mode); out = []
    ci = next((i for i, c in enumerate(chains) if c['kind'] != 'net' and any('הטיילת' in n for n in c['name'])), None)
    if ci is None: return out
    P = set(g.EA[np.array(chains[ci]['ed'])].ravel().tolist())
    by = np.zeros(g.N, bool); by[g.EA[[e for e in range(g.M) if g.street(e) == 'בן יהודה']].ravel()] = True
    for place, xy, garden, cross in NAMED:
        cs = np.zeros(g.N, bool); cs[g.EA[[e for e in range(g.M) if g.street(e) == cross]].ravel()] = True
        head_n, head_e = [], []
        if garden:
            k = next((k for k, v in g.garden_name.items() if v == garden), None)
            if k is None: continue
            e = g.M + k; a, b = int(g.EA[e, 0]), int(g.EA[e, 1])
            s, t0 = (b, a) if b in P and a not in P else (a, b)
            head_n, head_e, start = [s], [e], t0
        else:
            cand = np.array(sorted(P)); start = int(cand[np.hypot(*(g.nxy[cand] - np.array(xy)).T).argmin()])
        tg = np.where(by & cs)[0]
        if not len(tg): continue
        t = int(tg[np.hypot(*(g.nxy[tg] - g.nxy[start]).T).argmin()])
        block = np.zeros(g.MP, bool)
        if head_e: block[head_e[0]] = True
        d, _, pr = dijkstra(g, {start}, cost, 1500.0, block)
        if t not in pr: continue
        pn = [t]; pe = []; u = t
        while u in pr:
            u, e2 = pr[u]; pe.append(e2); pn.append(u)
        out.append({'a': ci, 'b': -1, 'bn': 'בן יהודה', 'nodes': head_n + pn[::-1], 'edges': head_e + pe[::-1],
                    'garden': place, 'named': True})
    return out


def picked_paths(picked):
    return [(p[0], p[1], p[2]) for p in picked if len(p) > 2]


# ---------------------------------------------------------------- describing a gateway
def crossings(g, gw, mode, ref=None):
    """Busy and medium roads the gateway crosses, at its nodes (ends included)."""
    pe = set(gw['edges']); out = []; seen = set()
    for k, n in enumerate(gw['nodes']):
        here = [e for v, e in g.adj[n]]
        own = {g.street(e) for e in here if e in pe}
        if k == 0 or k == len(gw['nodes']) - 1 or not pe:
            own |= {g.street(e) for e in here if e not in pe and g.carfree(e)}
        for e in here:
            if e in pe or e >= g.M: continue
            cls = g.bclass[e]
            if cls not in (BUSY, MEDIUM): continue
            st = g.street(e)
            if st in own and pe: continue                      # walking along it, not across
            key = (st, int(g.nxy[n, 0] // 60), int(g.nxy[n, 1] // 60))
            if key in seen: continue
            seen.add(key)
            x, y = g.nxy[n]
            sig = bool(len(g.sig) and np.hypot(g.sig[:, 0] - x, g.sig[:, 1] - y).min() <= SIG_R)
            ce = [ee for v, ee in g.adj[n] if ee < g.M and g.street(ee) == st]
            out.append({'st': st, 'cls': int(cls), 'sig': sig, 'veh': int(max(g.veh[ee] for ee in ce)) * 100,
                        'crped': int(sum(g.crped[ee] for ee in ce)), 'x': float(x), 'y': float(y)})
    # a busy road the route walks along and then leaves: if the route starts on one side of it and ends
    # on the other (the promenade below Herbert Samuel, the city above), it was crossed somewhere on that
    # stretch. Count it at the stretch's end that has a signal, since that is where people cross, or at
    # the end where the route leaves the road.
    nodes, edges = gw['nodes'], gw['edges']
    if len(edges) > 1:
        A0, B0 = g.nxy[nodes[0]], g.nxy[nodes[-1]]
        k = 0
        while k < len(edges):
            e = edges[k]
            if e >= g.M or g.bclass[e] not in (BUSY, MEDIUM) or g.carfree(e) or 'רגלי' in g.street(e): k += 1; continue
            st = g.street(e); j = k
            while j + 1 < len(edges) and edges[j + 1] < g.M and g.street(edges[j + 1]) == st: j += 1
            p0, p1 = g.nxy[nodes[k]], g.nxy[nodes[j + 1]]
            dvec = p1 - p0
            if np.hypot(*dvec) < 5: dvec = g.nxy[g.EA[e, 1]] - g.nxy[g.EA[e, 0]]
            side = lambda q: dvec[0] * (q[1] - p0[1]) - dvec[1] * (q[0] - p0[0])
            a0 = side(A0)
            if abs(a0) < 1e-6 * max(1.0, np.hypot(*dvec)) ** 2 * 50 and ref is not None: a0 = side(ref)
            if a0 * side(B0) < 0 and not any(c['st'] == st for c in out):
                ends_ = [nodes[k], nodes[j + 1]]
                sigs = [bool(len(g.sig) and np.hypot(g.sig[:, 0] - g.nxy[n, 0], g.sig[:, 1] - g.nxy[n, 1]).min() <= SIG_R) for n in ends_]
                n = ends_[0] if sigs[0] and not sigs[1] else ends_[1]
                ce = edges[k:j + 1]
                out.append({'st': st, 'cls': int(max(g.bclass[ee] for ee in ce)), 'sig': any(sigs),
                            'veh': int(max(g.veh[ee] for ee in ce)) * 100, 'crped': int(sum(g.crped[ee] for ee in ce)),
                            'x': float(g.nxy[n, 0]), 'y': float(g.nxy[n, 1])})
            k = j + 1
    # one entry per street
    by = {}
    for c in out:
        if c['st'] not in by or (not c['sig'] and by[c['st']]['sig']): by[c['st']] = c
    return list(by.values())


def profile(g, dem, gw, step=10.0):
    ns = gw['nodes']
    if len(ns) < 2: return np.zeros(1), np.zeros(1), np.zeros(1), 0.0
    P = g.nxy[ns]; seg = np.hypot(*np.diff(P, axis=0).T); L = seg.sum()
    s = np.concatenate([[0], np.cumsum(seg)]); t = np.arange(0, L + 1e-6, step)
    if t[-1] < L: t = np.append(t, L)
    x = np.interp(t, s, P[:, 0]); y = np.interp(t, s, P[:, 1])
    a, b = dem.z(*g.ll(x, y))
    return t, a, b, L


def describe(g, dem, gw, mode, chains):
    ed = gw['edges']; L = float(g.WA[ed].sum()) if ed else 0.0
    t, za, zb, _ = profile(g, dem, gw)
    step = float(t[1] - t[0]) if len(t) > 1 else 10.0
    ua, da = climb(za, step); ub, db = climb(zb, step)
    up, dn = (ua, da)
    ok = lambda p, q: abs(p - q) <= max(3.0, 0.4 * max(p, q))
    confirmed = ok(ua, ub) and ok(da, db)
    if not confirmed:                         # report what both models support
        up, dn = min(ua, ub), min(da, db)
    big = max(up, dn)
    g60 = min(max_grade(za, step, 60), max_grade(zb, step, 60)) if big >= 3 else 0.0
    g15 = min(max_grade(za, step, 20), max_grade(zb, step, 20)) if big >= 3 else 0.0
    g90 = min(max_grade(za, step, 90), max_grade(zb, step, 90)) if big >= 3 else 0.0
    g240 = min(max_grade(za, step, 240), max_grade(zb, step, 240)) if big >= 3 else 0.0
    P = g.nxy[gw['nodes']]
    straight = float(np.hypot(*(P[-1] - P[0]))) if len(P) > 1 else 0.0
    detour = L / straight if straight > 50 else 1.0
    ref = None
    if gw['b'] < 0 and 0 <= gw['a'] < len(chains):        # an entry: the spine's own side of the road
        cn = np.unique(g.EA[np.array(chains[gw['a']]['ed'])].ravel())
        P = g.nxy[cn]; s0 = g.nxy[gw['nodes'][0]]
        near = P[np.hypot(*(P - s0).T) < 200]
        if len(near): ref = near.mean(axis=0)
    cx = crossings(g, gw, mode, ref)
    q = np.array([g.wq(e) if mode == 'walk' else g.bq(e) for e in ed]) if ed else np.zeros(0)
    w = g.WA[ed] if ed else np.zeros(0)
    weak = []
    if ed:
        bad = q < 45
        by = collections.defaultdict(float); sc = collections.defaultdict(list)
        for e, b_ in zip(ed, bad):
            if b_: by[g.street(e)] += g.WA[e]; sc[g.street(e)].append(q[ed.index(e)])
        weak = sorted([[s, round(v), int(min(sc[s]))] for s, v in by.items() if v >= 30], key=lambda r: -r[1])
    weak_share = sum(r[1] for r in weak) / L if L else 0.0
    dismount = sum(g.WA[e] for e in ed if g.walk_only(e)) if mode == 'bike' else 0.0
    nopath_busy = sum(g.WA[e] for e in ed if e < g.M and not g.has_bike_path(e) and g.bclass[e] == BUSY)
    nopath_med = sum(g.WA[e] for e in ed if e < g.M and not g.has_bike_path(e) and g.bclass[e] == MEDIUM)
    # score
    s = 100.0; why = []
    for c in cx:
        if c['cls'] == BUSY:
            pen = (8 if mode == 'walk' else 12) if c['sig'] else 35
        else:
            pen = 0 if c['sig'] else 8
        s -= pen; why.append(('cross', pen, c))
    if mode == 'walk':
        pen = min(20, max(0, big - 4) * 1.5) + (10 if g60 > 8.33 else 0)
    else:
        aash = (g240 > 5 and L >= 240) or (g90 > 8 and L >= 90) or g15 > 11
        pen = min(45, max(0, big - 3) * 3) + (15 if aash else 0)
    s -= pen; why.append(('climb', pen, None))
    pen = 30 * weak_share; s -= pen; why.append(('weak', pen, None))
    if mode == 'bike':
        p1 = 30 if dismount > 15 else 0; s -= p1; why.append(('dismount', p1, None))
        p2 = (50 * nopath_busy + 25 * nopath_med) / L if L else 0; s -= p2; why.append(('nopath', p2, None))
    p3 = 10 if detour > 1.5 else 0; s -= p3; why.append(('detour', p3, None))
    s = int(round(max(0, min(100, s))))
    prof = []
    if len(t) > 1:
        k = max(1, int(round(len(t) / 60)))
        prof = [[int(round(t[i])), round(float(za[i]), 1), round(float(zb[i]), 1)] for i in range(0, len(t), k)]
        if prof[-1][0] != int(round(t[-1])): prof.append([int(round(t[-1])), round(float(za[-1]), 1), round(float(zb[-1]), 1)])
    return {'len': round(L), 'straight': round(straight), 'detour': round(detour, 2), 'up': round(up, 1), 'dn': round(dn, 1),
            'g60': round(g60, 1), 'g90': round(g90, 1), 'g240': round(g240, 1), 'confirmed': bool(confirmed),
            'cross': cx, 'weak': weak, 'dismount': round(dismount), 'nopath_busy': round(nopath_busy),
            'nopath_med': round(nopath_med), 'score': s, 'why': why, 'prof': prof}


# ---------------------------------------------------------------- words
def he_m(v):
    v = int(round(v))
    if v >= 1000: return f'{v / 1000:.1f} ק״מ'.replace('.0 ', ' ')
    return f'{int(round(v / 10) * 10) if v >= 100 else v} מ׳'


def chain_label(c):
    n = c['name'][:1]
    if not n: return 'שביל בפארק'
    return n[0]


def ends(g, gw, chains):
    a = chains[gw['a']]
    if gw['b'] < 0: return chain_label(a), gw['bn']
    return chain_label(a), chain_label(chains[gw['b']])


def to(B):
    """' ללונדון' / ' לעיר' (not 'להעיר')."""
    return ' לעיר' if B == 'העיר' else f' ל{B}'


def between(A, B):
    return f'בין שני חלקי {A}' if A == B else f'בין {A}{to(B)}'


def garden_label(gd):
    """'גן לונדון', but 'פארק ראול ולנברג' and not 'גן פארק ראול ולנברג'."""
    t, n = (gd.get('t') or 'גן').strip(), gd['n'].strip()
    return n if n.split()[0] in ('גן', 'גינת', 'פארק', 'שדרות', 'כיכר', 'חורשת', 'רחבת', 'מתחם') else f'{t} {n}'


def landmark(g, gw):
    """A named garden on the gateway (within 120 m), so the story names the spot people know."""
    if gw.get('garden'): return gw['garden']
    for e in gw['edges']:                                  # a garden the path itself goes through
        if e >= g.M and g.garden_name.get(e - g.M): return g.garden_name[e - g.M]
    P = g.nxy[gw['nodes']]
    best = None
    for gd in load('lbl')['gardens']:
        if gd.get('a', 0) < 1500: continue
        dd = np.hypot(P[:, 0] - gd['x'], P[:, 1] - gd['y']).min()
        if dd < 120 and (best is None or gd['a'] > best[0]): best = (gd['a'], garden_label(gd))
    return best and best[1]


def phrases(d, mode):
    """The obstacles in the order of how much they cost the gateway, each as a short clause."""
    out = []
    def heavier(w):            # equal cost: the road with more traffic first (Herbert Samuel before Idelson)
        return (-w[1], -(w[2].get('veh', 0) if w[0] == 'cross' and isinstance(w[2], dict) else 0))
    for kind, pen, c in sorted(d['why'], key=heavier):
        if pen <= 0: continue
        if kind == 'cross':
            out.append(f'חוצים את {c["st"]} ' + ('ברמזור' if c['sig'] else 'בלי רמזור')
                       + (f', כ-{c["veh"]:,} כלי רכב ביום' if not c['sig'] and c['veh'] else ''))
        elif kind == 'climb':
            big = max(d['up'], d['dn'])
            if big < 4: continue
            dirn = 'עולים' if d['up'] >= d['dn'] else 'יורדים'
            out.append(f'{dirn} {int(round(big))} מ׳' + (f' בשיפוע של עד {int(round(d["g60"]))}%' if d['g60'] >= 4 else ''))
        elif kind == 'dismount':
            out.append(f'יורדים מהאופניים ל-{he_m(d["dismount"])} של שביל להולכי רגל')
        elif kind == 'nopath':
            out.append(f'רוכבים {he_m(d["nopath_busy"] + d["nopath_med"])} בלי שביל, לצד התנועה')
        elif kind == 'weak' and d['weak']:
            w = d['weak'][0]
            if mode == 'walk': out.append(f'הולכים {he_m(w[1])} ב{w[0]}, שבה ההליכה קשה (ציון {w[2]})')
            elif not (d['nopath_busy'] + d['nopath_med']): out.append(f'רוכבים {he_m(w[1])} ב{w[0]}, שבה הרכיבה קשה (ציון {w[2]})')
        elif kind == 'detour':
            out.append(f'מקיפים: {he_m(d["len"])} בדרך, {he_m(d["straight"])} בקו ישר')
    return out


def story(g, gw, d, mode, chains):
    """One or two sentences about this place: where it is, what it makes you do, worst first."""
    A, B = ends(g, gw, chains)
    lm = landmark(g, gw)
    thru = bool(gw.get('garden')) or any(e >= g.M and g.garden_name.get(e - g.M) for e in gw['edges'])
    where = (f'בין שני חלקי {A}' if A == B else f'מ{A}{to(B)}') + (f', {"דרך" if thru else "ליד"} {lm}' if lm and lm not in (A, B) else '')
    ps = phrases(d, mode)
    how = 'ברגל' if mode == 'walk' else 'באופניים'
    if not ps:
        return f'{where}: {he_m(d["len"])} {how}, בלי כביש סואן לחצות ובלי עלייה של ממש.'
    s1 = f'{where}: ' + (' ו'.join(ps[:2]) if len(ps) <= 2 else ps[0] + ', ' + ps[1]) + '.'
    if len(ps) > 2:
        s1 += ' וגם: ' + '; '.join(ps[2:4]) + '.'
    return s1


# ---------------------------------------------------------------- fixes
def fixes_for(g, gw, d, mode, chains, idx):
    """Fix records in the shared format (see the spec, section 29). One per obstacle that a fix removes."""
    out = []; A, B = ends(g, gw, chains)
    ca = chains[gw['a']]; cb = chains[gw['b']] if gw['b'] >= 0 else {'ed': [], 'len': 0.0}
    lights = sorted(set(e for e in ca['ed'] + cb['ed'] + gw['edges'] if e < g.M))
    edges = [e for e in gw['edges'] if e < g.M]
    joined = (ca['len'] + cb['len']) / 1000
    base = {'lens': [mode], 'lights': b64(lights, np.int32), 'conf': 'estimate',
            'gate': idx}
    def rec(n, **kw):
        r = dict(base); r.update(kw); r['id'] = f'gw-{mode[0]}{idx}-{n}'; out.append(r)
    after = d['score']
    for c in d['cross']:
        if c['cls'] == BUSY and not c['sig']:
            gain = 35 - (8 if mode == 'walk' else 12)
            rec(len(out), type='crossing', scale=2, x=c['x'], y=c['y'], edges=b64(edges, np.int32),
                title=f'מעבר מרומזר על {c["st"]}, {between(A, B)}',
                story=f'היום חוצים את {c["st"]} כאן בלי רמזור, ' + (f'מול כ-{c["veh"]:,} כלי רכב ביום. ' if c['veh'] else '')
                      + f'מעבר מרומזר ישיר, על קו ' + ('ההליכה' if mode == 'walk' else 'הרכיבה, עם חצייה לאופניים,')
                      + f' {between(A, B)}, הופך את שני הצדדים לדרך אחת.',
                effect=[['ציון המעבר', d['score'], min(100, d['score'] + gain)]],
                gain={'v': round(joined, 1), 'unit': 'ק״מ', 'label': 'רצף שמתחבר'},
                basis='חצייה של כביש סואן בלי רמזור על המעבר (שכבת הרמזורים העירונית, ספירות התנועה)',
                src='רמזורים: עיריית תל אביב-יפו; תנועה: ספירות משרד התחבורה 2015–2026 ומודל (סעיף 27)',
                visual='path', rank=0)
            after = min(100, after + gain)
    big = max(d['up'], d['dn'])
    steep = (mode == 'bike' and big >= 6) or (mode == 'walk' and d['g60'] > 8.33 and big >= 5)
    if steep:
        lim = 5.0 if mode == 'bike' else 8.33
        need = big / (lim / 100)
        cpen = [w for w in d['why'] if w[0] == 'climb'][0][1]
        rec(len(out), type='ramp', scale=2 if need <= 300 else 3,
            x=float(g.nxy[gw['nodes'][len(gw['nodes']) // 2], 0]), y=float(g.nxy[gw['nodes'][len(gw['nodes']) // 2], 1]),
            edges=b64(edges, np.int32),
            title=('רמפה לאופניים' if mode == 'bike' else 'רמפה נגישה') + f' {between(A, B)}',
            story=(f'{between(A, B)} עולים כ-{int(round(big))} מ׳' + (f' בשיפוע של עד {int(round(d["g60"]))}%' if d['g60'] >= 4 else '')
                   + f'. רמפה ב-{lim:g}% שמתפתלת במדרון צריכה כ-{he_m(need)} של שביל, '
                   + ('והיא מאפשרת לרכוב את העלייה בלי לרדת מהאופניים.' if mode == 'bike' else 'והיא פותחת את המעבר לכיסא גלגלים ולעגלות.')
                   + ' לאטלס אין נתון על מדרגות ורמפות קיימות, אז כדאי לבדוק בשטח מה יש שם היום.'),
            effect=[['ציון המעבר', d['score'], min(100, d['score'] + int(round(cpen)))],
                    ['שיפוע מרבי (%)', round(d['g60'], 1), lim]],
            gain={'v': int(round(need)), 'unit': 'מ׳', 'label': 'רמפה ב-' + f'{lim:g}%'},
            basis=('עלייה מעל המומלץ לאופניים לאורך כזה (AASHTO 2012, טבלה 5-2)' if mode == 'bike'
                   else 'שיפוע מעל 1:12, המרבי לרמפה נגישה (ADA 405.2)'),
            src='גובה: Copernicus GLO-30 (ESA), נבדק מול AWS Terrain Tiles; מדרגות ורמפות קיימות לא ממופות',
            conf='estimate', visual='profile', rank=0)
    if d['detour'] > 1.6 and d['straight'] >= 60:
        save = d['len'] - d['straight']
        mid = g.nxy[gw['nodes'][0]] * 0.5 + g.nxy[gw['nodes'][-1]] * 0.5
        rec(len(out), type='passage', scale=1 if d['straight'] <= 120 else 2, x=float(mid[0]), y=float(mid[1]),
            edges=b64(edges, np.int32),
            title=f'מעבר ישיר {between(A, B)}',
            story=f'בקו ישר {he_m(d["straight"])}, אבל הדרך ברשת היא {he_m(d["len"])}. מעבר ישיר '
                  + ('להולכי רגל' if mode == 'walk' else 'לאופניים')
                  + ' (פתיחת גדר, שביל בין מגרשים או מעבר חצייה במקום הנכון) חוסך כ-' + he_m(save)
                  + '. האטלס לא יודע מה חוסם היום את הקו הישר, אז כדאי לבדוק בשטח.',
            effect=[['אורך המעבר (מ׳)', d['len'], d['straight']]],
            gain={'v': int(round(save)), 'unit': 'מ׳', 'label': 'קיצור'},
            basis='עקיפה של פי 1.6 ומעלה מהקו הישר בין שני הרצפים (רשת הרחובות והשבילים)',
            src='עיריית תל אביב-יפו: רשת הרחובות, שבילי האופניים; גדרות ומעברים פרטיים לא ממופים', visual='path', rank=0)
    if mode == 'bike' and d['dismount'] > 15:
        rec(len(out), type='path_upgrade', scale=1, x=float(g.nxy[gw['nodes'][0], 0]), y=float(g.nxy[gw['nodes'][0], 1]),
            edges=b64([e for e in gw['edges'] if e < g.M and g.walk_only(e)], np.int32),
            title=f'לפתוח לרכיבה את המקטע {between(A, B)}',
            story=f'{he_m(d["dismount"])} בדרך {between(A, B)} הם שביל או רחוב להולכי רגל בלבד, ושם צריך לרדת מהאופניים. '
                  'נתיב רכיבה מסומן ומופרד מההולכים שומר על הרצף.',
            effect=[['ציון המעבר', d['score'], min(100, d['score'] + 30)]],
            gain={'v': d['dismount'], 'unit': 'מ׳', 'label': 'בלי לרדת מהאופניים'},
            basis='שביל להולכי רגל בלבד או רחוב הולכי רגל על המעבר (שכבות העירייה)',
            src='עיריית תל אביב-יפו: רחובות הולכי רגל, שבילים בגנים, שבילי אופניים', visual='path', rank=0)
    if mode == 'bike' and d['nopath_busy'] >= 30:
        st = collections.Counter(g.street(e) for e in gw['edges'] if e < g.M and not g.has_bike_path(e) and g.bclass[e] == BUSY).most_common(1)[0][0]
        rec(len(out), type='bike_link', scale=2, x=float(g.nxy[gw['nodes'][0], 0]), y=float(g.nxy[gw['nodes'][0], 1]),
            edges=b64([e for e in gw['edges'] if e < g.M and not g.has_bike_path(e) and g.bclass[e] == BUSY], np.int32),
            title=f'שביל מוגן ב{st} {between(A, B)}',
            story=f'{between(A, B)} רוכבים {he_m(d["nopath_busy"])} ב{st} בלי שביל, לצד תנועה כבדה. '
                  f'שביל מוגן במקטע הזה מחבר {joined:.1f} ק״מ של רכיבה רציפה.',
            effect=[['ציון המעבר', d['score'], min(100, d['score'] + int(round(50 * d['nopath_busy'] / max(d['len'], 1))))]],
            gain={'v': round(joined, 1), 'unit': 'ק״מ', 'label': 'רצף שמתחבר'},
            basis='כביש סואן בלי שביל על המעבר (שכבת השבילים העירונית, ספירות התנועה)',
            src='עיריית תל אביב-יפו; משרד התחבורה', visual='xsec',
            ops=[{'op': 'convert', 'strip': 'lane', 'side': 1, 'to': 'bike', 'w': 2.0}], rank=0)
    return out


PAIR = ('הרברט סמואל', 'הירקון')


def corridor_fix(g, cs, gates, mode):
    """Herbert Samuel and Hayarkon as one barrier along the promenade: most ways into the city cross
    both, one right after the other. One fix for the pair: crossings timed so that a green on Herbert
    Samuel carries on across Hayarkon, and 30 km/h on both where they run beside the promenade."""
    ent = [(i, gt) for i, gt in enumerate(gates)
           if gt['mode'] == mode and gt['kind'] == 'entry' and 'הטיילת' in gt['an']]
    both = [(i, gt) for i, gt in ent if set(PAIR) <= {c[0] for c in gt['cross']}]
    if len(both) < 2: return None
    ci = next((k for k, c in enumerate(cs) if c['kind'] != 'net' and any('הטיילת' in n for n in c['name'])), None)
    if ci is None: return None
    pn = np.unique(g.EA[np.array([e for e in cs[ci]['ed'] if e < g.M] or [0])].ravel()); P = g.nxy[pn]
    tree = {}
    for k, (x, y) in enumerate(P): tree.setdefault((int(x // 100), int(y // 100)), []).append(k)
    def near_prom(x, y, r=150):
        for a in range(int(x // 100) - 2, int(x // 100) + 3):
            for b in range(int(y // 100) - 2, int(y // 100) + 3):
                for k in tree.get((a, b), ()):
                    if math.hypot(P[k, 0] - x, P[k, 1] - y) < r: return True
        return False
    edges = []; veh = {st: 0 for st in PAIR}
    for e in range(g.M):
        st = g.street(e)
        if st not in PAIR: continue
        mx, my = (g.nxy[g.E[e, 0]] + g.nxy[g.E[e, 1]]) / 2
        if near_prom(mx, my, 150 if st == PAIR[0] else 250):
            edges.append(e); veh[st] = max(veh[st], int(g.veh[e]) * 100)
    pen_sig, pen_no = (8, 35) if mode == 'walk' else (12, 35)
    bef, aft = [], []
    for i, gt in both:
        lost = sum(pen_sig if c[1] else pen_no for c in gt['cross'] if c[0] in PAIR)
        bef.append(gt['score']); aft.append(min(100, gt['score'] + lost - pen_sig))
    nosig = sum(1 for _, gt in both for c in gt['cross'] if c[0] in PAIR and not c[1])
    lights = sorted(set(e for _, gt in both for e in dec(gt['ed'], np.int32).tolist()) | set(e for e in cs[ci]['ed'] if e < g.M))
    xs = [gt['x'] for _, gt in both]; ys = [gt['y'] for _, gt in both]
    who = 'ההולכים' if mode == 'walk' else 'הרוכבים'
    rec = {
        'id': f'gw-pair-{mode}', 'type': 'crossing', 'scale': 3, 'lens': [mode], 'gate': both[0][0],
        'x': float(np.mean(xs)), 'y': float(np.mean(ys)),
        'edges': b64(edges, np.int32), 'lights': b64(lights, np.int32), 'conf': 'estimate', 'visual': 'path',
        'title': 'לחצות את הרברט סמואל והירקון בבת אחת',
        'story': (f'{len(both)} מתוך {len(ent)} הכניסות מהטיילת לעיר ' + ('ברגל' if mode == 'walk' else 'באופניים')
                  + f' עוברות בשני כבישים סואנים, אחד מיד אחרי השני: הרברט סמואל (עד כ-{veh[PAIR[0]]:,} כלי רכב ביום)'
                  + f' והירקון (עד כ-{veh[PAIR[1]]:,}). '
                  + (f'ב-{nosig} מהחציות האלה אין רמזור. ' if nosig else '')
                  + f'שני רמזורים נפרדים יכולים לעצור את {who} פעמיים, במרחק של כמה עשרות מטרים זה מזה. '
                  + 'ההצעה: רמזורים מתואמים בשני הכבישים, כך שמי שקיבל ירוק בהרברט סמואל ממשיך בירוק גם בירקון, '
                  + 'מעבר מרומזר בכל כניסה שאין בה, ו-30 קמ״ש בשני הכבישים בקטע שמול הטיילת. בלי להוריד נתיב ובלי בנייה.'),
        'effect': [['ציון ממוצע של הכניסות האלה', round(float(np.mean(bef))), round(float(np.mean(aft)))],
                   ['חציות בלי רמזור', nosig, 0]],
        'gain': {'v': len(both), 'unit': 'כניסות', 'label': 'כניסות מהטיילת שמשתפרות'},
        'basis': 'כניסות מהטיילת שחוצות את שני הכבישים (סעיף 29); הרמזורים העירוניים; ספירות התנועה',
        'src': 'רמזורים: עיריית תל אביב-יפו; תנועה: ספירות משרד התחבורה 2015–2026 ומודל (סעיף 27)',
        'rank': 95.0}
    return rec, [i for i, _ in both]


# ---------------------------------------------------------------- main
def enc_polyline(g, node_lists):
    cnt = []; xy = []
    for ns in node_lists:
        cnt.append(len(ns)); xy.extend(np.round(g.nxy[ns]).astype(int).ravel().tolist())
    return {'cnt': b64(cnt, np.uint16), 'xy': b64(xy, np.int16)}


def chain_lines(g, c):
    """Path edges of a chain as 2-point lines (network edges are drawn from core.json)."""
    return [[int(g.EA[e, 0]), int(g.EA[e, 1])] for e in c['ed'] if e >= g.M]


def residents_near(g, pts, r=400.0):
    C = g.C; axy = dec(C['a_xy'], np.float32).reshape(-1, 2); pop = dec(load('extra')['a_pop'], np.float32)
    if not len(pts): return 0.0
    m = np.zeros(len(axy), bool)
    for x, y in pts: m |= (axy[:, 0] - x) ** 2 + (axy[:, 1] - y) ** 2 <= r * r
    return float(pop[m].sum())


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--out', default=os.path.join(ROOT, 'data', 'gate.json'))
    ap.add_argument('--report', default=None)
    a = ap.parse_args()
    g = G()
    runs, km = g.add_paths()
    lon, lat = g.ll(g.nxy[:, 0], g.nxy[:, 1])
    dem = Dem((lon.min() - 0.01, lon.max() + 0.01), (lat.min() - 0.01, lat.max() + 0.01))
    za, zb = dem.z(lon, lat); nz = (za + zb) / 2
    chains = build_chains(g, nz)
    out = {'version': 'v29', 'rules': {'free_walk_min': FREE_WALK_MIN, 'free_bike_min': FREE_BIKE_MIN,
           'reach': REACH, 'apart': APART, 'path_km': round(km / 1000, 1), 'path_runs': runs},
           'dem': {'primary': 'Copernicus GLO-30 (ESA / Airbus), DSM 30 m', 'check': 'AWS Terrain Tiles (SRTM-based)'},
           'chains': {}, 'gates': [], 'fixes': []}
    report = []
    for mode in ('walk', 'bike'):
        cs = chains[mode]
        nm = named_entries(g, cs, mode)
        auto = entries(g, cs, mode)
        auto = [w for w in auto if not any(math.hypot(*(g.nxy[w['nodes'][0]] - g.nxy[n['nodes'][0]])) < 200 for n in nm)]
        gws = gateways(g, cs, mode) + auto + nm
        recs = []
        for gw in gws:
            d = describe(g, dem, gw, mode, cs)
            if not gw['edges'] and not any(c['cls'] == BUSY for c in d['cross']): continue   # touching, open
            recs.append((gw, d))
        # need: residents within 400 m of the gateway's ends
        for i, (gw, d) in enumerate(recs):
            P = g.nxy[gw['nodes']]
            d['res'] = int(residents_near(g, [P[0], P[-1]]))
            d['rank'] = round((100 - d['score']) * (0.5 + 0.5 * min(1.0, d['res'] / 4000.0)), 1)
        recs.sort(key=lambda r: -r[1]['rank'])
        out['chains'][mode] = [{'kind': c['kind'], 'name': c['name'], 'len': round(c['len']),
                                'ed': b64([e for e in c['ed'] if e < g.M], np.int32),
                                'pl': enc_polyline(g, chain_lines(g, c))} for c in cs]
        for gi, (gw, d) in enumerate(recs):
            idx = len(out['gates'])
            fx = fixes_for(g, gw, d, mode, cs, idx)
            for f in fx: f['rank'] = round(min(100.0, d['rank'] * 1.2), 1)
            out['fixes'].extend(fx)
            A, B = ends(g, gw, cs)
            mid = g.nxy[gw['nodes'][len(gw['nodes']) // 2]]
            out['gates'].append({
                'mode': mode, 'a': gw['a'], 'b': gw['b'], 'an': A, 'bn': B, 'kind': 'entry' if gw['b'] < 0 else 'pair',
                'x': round(float(mid[0])), 'y': round(float(mid[1])),
                'ed': b64([e for e in gw['edges'] if e < g.M], np.int32),
                'pl': enc_polyline(g, [gw['nodes']]) if len(gw['nodes']) > 1 else None,
                'score': d['score'], 'rank': d['rank'], 'res': d['res'], 'len': d['len'], 'detour': d['detour'],
                'up': d['up'], 'dn': d['dn'], 'g60': d['g60'], 'confirmed': d['confirmed'],
                'cross': [[c['st'], int(c['sig']), c['veh'], c['crped'], round(c['x']), round(c['y']), c['cls']] for c in d['cross']],
                'weak': d['weak'][:3], 'dismount': d['dismount'], 'nopath': d['nopath_busy'],
                'lm': landmark(g, gw), 'named': 1 if gw.get('named') else 0, 'prof': d['prof'], 'story': story(g, gw, d, mode, cs), 'fix': [f['id'] for f in fx]})
            report.append(f"{mode} {d['score']:3d} r{d['rank']:5.1f} {A} -> {B} len {d['len']} up {d['up']} dn {d['dn']} g60 {d['g60']} conf {d['confirmed']} cross {[ (c['st'], c['sig']) for c in d['cross']]} | {out['gates'][-1]['story']}")
    for mode in ('walk', 'bike'):
        r = corridor_fix(g, chains[mode], out['gates'], mode)
        if r:
            rec, idxs = r; out['fixes'].append(rec)
            for i in idxs: out['gates'][i]['fix'].insert(0, rec['id'])
            print('pair', mode, rec['story'], rec['effect'])
    with open(a.out, 'w', encoding='utf-8') as f:
        json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
    if a.report:
        with open(a.report, 'w', encoding='utf-8') as f: f.write('\n'.join(report))
    print('path edges', len(g.PE), 'km', round(km / 1000, 1), 'links', g.links, 'gardens', g.gardens, '| chains', {k: len(v) for k, v in chains.items()},
          '| gates', collections.Counter(x['mode'] for x in out['gates']), '| fixes', len(out['fixes']),
          '| bytes', os.path.getsize(a.out))


if __name__ == '__main__':
    main()
