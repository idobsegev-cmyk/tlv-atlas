"""Section 40: marked pedestrian crossings from OSM split the blocks that the spacing component (w_cross) measures.

The stored block length (lens.json block_m) is the distance between crossing points as the atlas estimated them: every junction on
a local street, only signals and full junctions on a main road or boulevard. A crossing mapped in OSM (highway=crossing node,
community data, ODbL) inside such a block, more than 25 m from its ends and within 12 m of the street, is a crossing point too.
The block becomes the longest piece between its ends and those crossings. Crossings are only added: a block never grows.
A block is the run of edges of one street, joined end to end, that carry the same block_m.
Writes pipeline/data/cross40.json: blk (uint16 metres, the new block per edge) and n (crossings added per edge's block).
  python3 tools/osm/match_crosswalks.py
"""
import base64, glob, json, os
import numpy as np
from collections import defaultdict
from shapely.geometry import LineString, Point
from shapely.strtree import STRtree

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
dec = lambda s, t: np.frombuffer(base64.b64decode(s), t)
REACH, END = 12.0, 25.0


def main():
    C = json.load(open(os.path.join(ROOT, 'data', 'core.json'))); Z = json.load(open(os.path.join(ROOT, 'data', 'lens.json')))
    N = dec(C['nodes'], np.float32).reshape(-1, 2).astype(float); E = dec(C['edges'], np.int32).reshape(-1, 2)
    ES = dec(C['e_street'], np.uint16); ew = dec(C['ew'], np.float32).astype(float); m = len(E)
    blk = dec(Z['block_m'], np.uint16).astype(int)
    src = sorted(glob.glob(os.path.join(ROOT, 'tools', 'osm', 'crossing-*.txt')))[-1]
    xs = [tuple(map(float, l.rstrip('\n').split('|')[6].split(','))) for l in open(src, encoding='utf-8') if l.startswith('C|')]
    T = STRtree([Point(p) for p in xs])
    # blocks: union of edges of the same street and the same block_m that share a node
    par = list(range(m))
    def find(a):
        while par[a] != a: par[a] = par[par[a]]; a = par[a]
        return a
    at = defaultdict(list)
    for i, (a, b) in enumerate(E):
        at[(a, ES[i], blk[i])].append(i); at[(b, ES[i], blk[i])].append(i)
    for lst in at.values():
        for j in lst[1:]: par[find(j)] = find(lst[0])
    groups = defaultdict(list)
    for i in range(m): groups[find(i)].append(i)
    new = blk.copy(); added = np.zeros(m, np.uint8)
    for g in groups.values():
        if blk[g[0]] <= 0: continue
        deg = defaultdict(int)
        for i in g: deg[E[i][0]] += 1; deg[E[i][1]] += 1
        ends = [n for n, k in deg.items() if k == 1]
        if len(ends) != 2 or len(deg) != len(g) + 1: continue          # only simple runs
        order, cur, left = [], ends[0], set(g)
        while left:
            nxt = next((i for i in left if cur in (E[i][0], E[i][1])), None)
            if nxt is None: break
            order.append(nxt); left.discard(nxt); cur = E[nxt][1] if E[nxt][0] == cur else E[nxt][0]
        if left: continue
        pts = [N[ends[0]]]; cur = ends[0]
        for i in order:
            cur = E[i][1] if E[i][0] == cur else E[i][0]; pts.append(N[cur])
        line = LineString(pts); L = line.length
        cuts = sorted({round(line.project(Point(xs[k])), 0) for k in T.query(line.buffer(REACH))
                       if line.distance(Point(xs[k])) <= REACH and END < line.project(Point(xs[k])) < L - END})
        if not cuts: continue
        q = [0.0] + cuts + [L]; longest = max(b - a for a, b in zip(q, q[1:]))
        nb = int(round(blk[g[0]] * longest / L)) if L > 0 else blk[g[0]]
        for i in g: new[i] = min(new[i], nb); added[i] = min(254, len(cuts))
    out = {'blk': base64.b64encode(new.astype(np.uint16).tobytes()).decode('ascii'), 'n': base64.b64encode(added.tobytes()).decode('ascii'),
           'src': os.path.basename(src)}
    json.dump(out, open(os.path.join(ROOT, 'pipeline', 'data', 'cross40.json'), 'w'), separators=(',', ':'))
    ch = new < blk
    print(json.dumps({'edges_shorter_block': int(ch.sum()), 'km': round(float(ew[ch].sum() / 1000), 1), 'crossings_used': int(added[ch].sum())}))


if __name__ == '__main__':
    main()
