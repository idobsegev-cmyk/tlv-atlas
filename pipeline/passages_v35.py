"""Section 35 (23.12.2026): passages between streets that the city plan already has, for "how to get there".

The detailed land-use layer of the city (IView2/837) marks 761 plots as a path for people on foot ("שביל להולכי רגל", "שביל",
"מעבר מקורה להולכי רגל"). Most of them follow a path that the street network has. This step keeps those that open a way the
network does not have: from one street to another, inside the plot, at least 60 m shorter than walking around.

A plan is not a path, so every candidate was looked at in the city's aerial photo of August 2022, and only those where the path itself
is seen are written (passages_seen.json holds the list and the rule; --all writes the candidates). Most of the plan's paths turned
out to exist: they are short cuts the street network does not know, not things to build. The photo does not show a gate, light or who
may walk there, and the page says so. No walking time and no score counts them. A passage is dropped when a building of the city's
building layer stands on its line, and when a footpath, footbridge or underpass of conn.json `ways` already runs in it.

conn.json `pass`: {k: "20"|..., xy, cnt, ea, eb (edges), xa, xb (the points on them), len, net, plan}
  python3 -I pipeline/passages_v35.py --plots footplots.json --buildings buildings.geojson [--data data] [--out data/conn.json] [--report FILE]
"""
import argparse, base64, heapq, json, os
import numpy as np
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import dijkstra
from shapely import STRtree, contains_xy, transform
from shapely.geometry import LineString, Point, Polygon, shape
from shapely.ops import unary_union

CODES = {20, 10860, 158}
CELL = 1.5        # m, the raster in which a line is found inside a plot
MIN_SAVE = 60.0   # m
MAX_LEN = 420.0
dec = lambda s, t: np.frombuffer(base64.b64decode(s), dtype=t)
enc = lambda a: base64.b64encode(np.asarray(a).tobytes()).decode('ascii')
load = lambda p: json.load(open(p, encoding='utf-8'))


def inside(poly, a, b):
    """The shortest line from a to b inside a plot (8 neighbours, kept a little off its sides), or None."""
    x0, y0, x1, y1 = poly.bounds; nx, ny = int((x1 - x0) / CELL) + 3, int((y1 - y0) / CELL) + 3
    gx = x0 - CELL + CELL * np.arange(nx); gy = y0 - CELL + CELL * np.arange(ny); X, Y = np.meshgrid(gx, gy, indexing='ij')
    ok = contains_xy(poly, X, Y); deep = contains_xy(poly.buffer(-CELL), X, Y)
    cell = np.argwhere(ok)
    if not len(cell):
        return None
    P = np.c_[gx[cell[:, 0]], gy[cell[:, 1]]]
    s, t = (tuple(cell[np.hypot(*(P - q).T).argmin()]) for q in (a, b))
    D = {s: 0.0}; prev = {}; H = [(0.0, s)]
    while H:
        d, u = heapq.heappop(H)
        if u == t:
            break
        if d > D[u]:
            continue
        for dx in (-1, 0, 1):
            for dy in (-1, 0, 1):
                v = (u[0] + dx, u[1] + dy)
                if (dx or dy) and 0 <= v[0] < nx and 0 <= v[1] < ny and ok[v]:
                    nd = d + CELL * (dx * dx + dy * dy) ** .5 * (1 if deep[v] else 1.35)
                    if nd < D.get(v, 1e9):
                        D[v] = nd; prev[v] = u; heapq.heappush(H, (nd, v))
    if t not in D:
        return None
    c = [t]
    while c[-1] in prev:
        c.append(prev[c[-1]])
    return LineString([(gx[i], gy[j]) for i, j in c[::-1]]) if len(c) > 1 else None


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--plots', required=True); ap.add_argument('--buildings', required=True); ap.add_argument('--data', default='data'); ap.add_argument('--out', default='data/conn.json'); ap.add_argument('--report'); ap.add_argument('--all', action='store_true')
    o = ap.parse_args()
    C, L, conn = (load(os.path.join(o.data, f)) for f in ('core.json', 'lens.json', 'conn.json'))
    P = C['proj']; N = dec(C['nodes'], np.float32).reshape(-1, 2).astype(float); E = dec(C['edges'], np.int32).reshape(-1, 2)
    ew = dec(C['ew'], np.float32).astype(float); width = dec(L['corr_m'], np.uint8).astype(float); es = dec(C['e_street'], np.uint16)
    m = lambda c: ((c[0] - P['lon0']) * P['kx'], (c[1] - P['lat0']) * P['ky'])
    plots, meta = [], []
    for f in load(o.plots):
        if f['attributes']['k_yeud_karka'] not in CODES or not f.get('geometry'):
            continue
        g = unary_union([Polygon([m(c) for c in r]).buffer(0) for r in f['geometry']['rings'] if len(r) > 3])
        if not g.is_empty:
            plots.append(g); meta.append((f['attributes'].get('st_taba_kavaa_yeud') or f['attributes'].get('st_taba') or '').strip())
    U = unary_union([g.buffer(1.2) for g in plots]); comp = list(U.geoms) if hasattr(U, 'geoms') else [U]
    pt = STRtree(plots); lines = [LineString([N[a], N[b]]) for a, b in E]; lt = STRtree(lines)
    bld = [shape(f['geometry']) for f in load(o.buildings)['features'] if f.get('geometry')]
    bld = [transform(g, lambda c: (c - [P['lon0'], P['lat0']]) * [P['kx'], P['ky']]).buffer(0) for g in bld]; bt = STRtree(bld)
    G = csr_matrix((np.r_[ew, ew], (np.r_[E[:, 0], E[:, 1]], np.r_[E[:, 1], E[:, 0]])), shape=(len(N), len(N)))
    known = way_lines(conn['ways'])
    kt = STRtree(known)
    out, drop = [], dict(blocked=0, known=0, short=0, one=0)
    for g in comp:
        near = [int(e) for e in lt.query(g.buffer(28)) if g.distance(lines[e]) <= max(6, width[e] / 2 + 5)]
        # a mouth: where the plot meets a street. A street that runs along the plot for more than 45 m is beside it, not at its end
        M = []
        for e in near:
            touch = g.intersection(lines[e].buffer(max(6, width[e] / 2 + 5)))
            if touch.is_empty:
                continue
            bx = touch.bounds
            c = touch.centroid; q = lines[e].interpolate(lines[e].project(c)); M.append((e, np.array([c.x, c.y]), np.array([q.x, q.y]), max(bx[2] - bx[0], bx[3] - bx[1])))
        keep = []
        for k in sorted(M, key=lambda z: np.hypot(*(z[1] - z[2]))):
            if all(np.hypot(*(k[1] - z[1])) > 18 for z in keep):
                keep.append(k)
        if len(keep) < 2:
            drop['one'] += 1; continue
        nodes = sorted({int(v) for k in keep for v in E[k[0]]}); D = dijkstra(G, indices=nodes, limit=4000); at = {v: i for i, v in enumerate(nodes)}
        pairs = []
        for i, a in enumerate(keep):
            for b in keep[i + 1:]:
                net = min(np.hypot(*(a[2] - N[u])) + D[at[int(u)], int(v)] + np.hypot(*(b[2] - N[v])) for u in E[a[0]] for v in E[b[0]])
                if a[0] == b[0]:
                    net = min(net, np.hypot(*(a[2] - b[2])))
                air = np.hypot(*(a[2] - b[2]))
                if net - air < MIN_SAVE:
                    continue
                pairs.append((net - air, net, a, b))
        if not pairs:
            drop['short'] += 1; continue
        used = []
        for _, net, a, b in sorted(pairs, key=lambda z: -z[0]):
            if any({a[0], b[0]} == set(u[:2]) or sum(np.hypot(*(p - q)) < 30 for p in (a[1], b[1]) for q in u[2:]) >= 2 for u in used) or len(used) >= 3:
                continue
            ln = inside(g, a[1], b[1])
            if ln is None:
                continue
            ln = LineString([tuple(a[2]), *ln.simplify(1.2).coords, tuple(b[2])]).simplify(.8); save = min(net, 4000) - ln.length
            if ln.length > MAX_LEN or save < MIN_SAVE or net < ln.length * 1.3:
                continue
            hit = sum(ln.intersection(bld[int(i)]).length for i in bt.query(ln))
            if hit > 2.5:
                drop['blocked'] += 1; continue
            run = sum(ln.intersection(known[int(i)].buffer(6)).length for i in kt.query(ln.buffer(8)))
            if run > .5 * ln.length:
                drop['known'] += 1; continue
            plan = sorted({meta[int(i)] for i in pt.query(ln) if plots[int(i)].intersects(ln) and meta[int(i)]})
            used.append((a[0], b[0], a[1], b[1])); out.append(dict(xy=np.array(ln.coords), ea=a[0], eb=b[0], len=ln.length, net=min(net, 4000), plan=' '.join(plan[:3])))
    out.sort(key=lambda z: z['len'] - z['net'])
    if not o.all:
        seen = np.array(load(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'passages_seen.json'))['seen'], float); n0 = len(out)
        ends = lambda z: np.r_[z['xy'][0], z['xy'][-1]]
        out = [z for z in out if np.abs(seen - ends(z)).max(1).min() <= 2]; drop['not seen'] = n0 - len(out)
    conn['pass'] = dict(ex=None, xy=enc(np.concatenate([z['xy'] for z in out]).round().astype(np.int16).ravel()), cnt=enc(np.array([len(z['xy']) for z in out], np.uint16)), ea=enc(np.array([z['ea'] for z in out], np.int32)),
                        eb=enc(np.array([z['eb'] for z in out], np.int32)), len=enc(np.array([z['len'] for z in out], np.float32)), net=enc(np.array([z['net'] for z in out], np.float32)), plan=[z['plan'] for z in out])
    json.dump(conn, open(o.out, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('plots', len(plots), 'joined', len(comp), 'passages', len(out), drop)
    if o.report:
        names = C['snames']
        with open(o.report, 'w', encoding='utf-8') as f:
            for z in out:
                nm = [names[es[e]] for e in (z['ea'], z['eb'])]
                f.write(f"{nm[0]} | {nm[1]} | {z['len']:.0f} m instead of {z['net']:.0f} | plan {z['plan']} | {z['xy'].mean(0).round(0)}\n")


def way_lines(W):
    """The ways of section 32 as lines."""
    cnt = dec(W['cnt'], np.uint16); xy = dec(W['xy'], np.int16).reshape(-1, 2).astype(float); out = []; i = 0
    for c in cnt:
        if c > 1:
            out.append(LineString(xy[i:i + c]))
        i += c
    return out


if __name__ == '__main__':
    main()
