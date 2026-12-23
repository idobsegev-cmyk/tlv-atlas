"""Match OSM one-way directions (tools/osm/oneway-*.txt) to the atlas's one-way edges.
Input: the OSM rows and a dump of the atlas edges flagged one-way ([e, name, x0, y0, x1, y1], from the page).
Output: {e: 'f' | 'b' | 'F' | 'B'}: f = traffic runs from the edge's first node to its second, b = the other way;
capitals: riders may also go the other way (oneway:bicycle=no or a contraflow cycleway).
An edge takes the nearest OSM segment within 9 m of its midpoint, at most ~30 degrees off its line; a same-name
segment wins within 4 m of the nearest."""
import json, math, sys
from collections import defaultdict

osm_path, edges_path, out_path = sys.argv[1:4]
G = 25.0
grid = defaultdict(list)
segs = []
for line in open(osm_path, encoding='utf-8'):
    if line.startswith('#'):
        continue
    nm, wid, d, hw, bk, pts = line.rstrip('\n').split('|')
    P = [tuple(map(float, p.split(','))) for p in pts.split()]
    for (x0, y0), (x1, y1) in zip(P, P[1:]):
        i = len(segs)
        segs.append((nm, int(d), x0, y0, x1, y1, int(bk)))
        for gx in range(int(math.floor(min(x0, x1) / G)) - 1, int(math.floor(max(x0, x1) / G)) + 2):
            for gy in range(int(math.floor(min(y0, y1) / G)) - 1, int(math.floor(max(y0, y1) / G)) + 2):
                grid[(gx, gy)].append(i)

def dist(px, py, s):
    x0, y0, x1, y1 = s[2:6]
    dx, dy = x1 - x0, y1 - y0
    L = dx * dx + dy * dy or 1e-9
    t = max(0.0, min(1.0, ((px - x0) * dx + (py - y0) * dy) / L))
    return math.hypot(px - x0 - t * dx, py - y0 - t * dy)

E = json.load(open(edges_path))['rows']
res, stats = {}, defaultdict(int)
for e, nm, ax, ay, bx, by in E:
    mx, my = (ax + bx) / 2, (ay + by) / 2
    ex, ey = bx - ax, by - ay
    el = math.hypot(ex, ey) or 1e-9
    best = None
    for i in set(grid[(int(math.floor(mx / G)), int(math.floor(my / G)))]):
        s = segs[i]
        sx, sy = s[4] - s[2], s[5] - s[3]
        sl = math.hypot(sx, sy) or 1e-9
        c = (ex * sx + ey * sy) / el / sl
        if abs(c) < 0.85:
            continue
        d = dist(mx, my, s)
        if d > 9:
            continue
        score = d - (4 if nm and s[0] == nm else 0)
        if best is None or score < best[0]:
            dd = s[1] * (1 if c > 0 else -1)
            best = (score, ('f' if dd > 0 else 'b').upper() if s[6] else ('f' if dd > 0 else 'b'), s[0] == nm)
    if best is None:
        stats['none'] += 1
        continue
    res[e] = best[1]
    stats['same name' if best[2] else 'other name'] += 1
json.dump(res, open(out_path, 'w'))
print('one-way edges', len(E), dict(stats), 'matched', len(res), '%.1f%%' % (100 * len(res) / max(1, len(E))))
