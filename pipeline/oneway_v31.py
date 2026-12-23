"""Section 31 (23.12.2026): which way the traffic runs on a one-way street.

edge_types.py marks an edge as one-way (bit 8 of v3.json edge_type) and drops the direction. This step
puts it back, from the same municipal streets layer: k_kivun 1 = traffic runs along the digitised line,
2 = against it. It writes v3.json `edge_dir`, one byte an edge:

  1  traffic runs from the edge's first node to its second
  2  the other way
  3  one-way for cars, and bicycles may go both ways (OSM oneway:bicycle=no)
  0  two-way, or one-way with a direction that could not be verified

Three sources: the city's layer; OpenStreetMap (lbl.json osm.owdir, one letter an edge: f / b along or
against the edge, capitals = bicycles both ways); and every bus route shape in the MOT GTFS.
  - the city and OSM agree: that direction (203 of the 214 km both of them know)
  - they contradict each other: 0
  - only the city has it: kept, unless more than a quarter of the passing bus shapes (and at least two)
    run against it. Then the layer may be out of date, or buses have a lane against the traffic: 0
  - only OSM has it, on a street the city marks one-way: kept
Where the direction is 0 the page says nothing and blocks nothing.

The page reads it for bicycles only: junction turns and the riding direction in the street view, and the
bike ways in the lists. The scores do not read it.

Run after edge_types.py and stale_v23.py (both rewrite edge_type):
  python3 -I pipeline/oneway_v31.py --streets raw/streets.geojson --shapes gtfs/shapes.txt \
          [--core data/core.json] [--v3 data/v3.json] [--lbl data/lbl.json] [--out data/v3.json]
"""
import argparse, base64, collections, json
import numpy as np
from scipy.spatial import cKDTree

REACH = 6.0      # m between an edge's middle and its feature in the layer (edges were cut from the same lines)
BUS_REACH = 9.0  # m between a bus shape and the edge it runs on
AGAINST = 0.25   # share of bus shapes against the layer that drops a direction
SNAP = 10.0      # m between sample points along a shape


def dec(s, t):
    return np.frombuffer(base64.b64decode(s), dtype=t)


def layer_direction(streets, P, N, E, ES, names, oneway):
    pts, tan, nm, kv = [], [], [], []
    for f in json.load(open(streets, encoding='utf-8'))['features']:
        g, p = f['geometry'], f['properties']
        if not g or p.get('k_kivun') not in (1, 2):
            continue
        for ln in (g['coordinates'] if g['type'] == 'MultiLineString' else [g['coordinates']]):
            a = np.array([[(q[0] - P['lon0']) * P['kx'], (q[1] - P['lat0']) * P['ky']] for q in ln])
            for i in range(len(a) - 1):
                v = a[i + 1] - a[i]
                L = np.hypot(*v)
                if L < 1e-6:
                    continue
                for t in np.linspace(0, 1, max(1, int(L // 4)) + 1):
                    pts.append(a[i] + t * v); tan.append(v / L); nm.append((p['t_rechov'] or '').strip()); kv.append(p['k_kivun'])
    pts, tan = np.array(pts), np.array(tan)
    mid = (N[E[:, 0]] + N[E[:, 1]]) / 2
    T = N[E[:, 1]] - N[E[:, 0]]
    T = T / np.maximum(np.hypot(*T.T), 1e-9)[:, None]
    dd, ii = cKDTree(pts).query(mid, k=8)
    out = np.zeros(len(E), np.uint8)
    for e in np.nonzero(oneway)[0]:
        for dist, j in zip(dd[e], ii[e]):
            if dist > REACH:
                break
            along = float(tan[j] @ T[e])
            if nm[j] in names[ES[e]] and abs(along) > 0.7:
                out[e] = 1 if (along > 0) == (kv[j] == 1) else 2
                break
    return out, mid, T


def bus_votes(shapes, P, mid, T, direction):
    """For each edge with a direction: how many bus shapes run with it, and how many against it."""
    tree = cKDTree(mid)
    lo, hi = mid.min(0) - 50, mid.max(0) + 50
    lat0, lat1 = lo[1] / P['ky'] + P['lat0'], hi[1] / P['ky'] + P['lat0']
    lon0, lon1 = lo[0] / P['kx'] + P['lon0'], hi[0] / P['kx'] + P['lon0']
    yes, no = np.zeros(len(mid), int), np.zeros(len(mid), int)

    def lay(seg):
        if len(seg) < 2:
            return
        seg.sort()
        a = np.array([[(q[2] - P['lon0']) * P['kx'], (q[1] - P['lat0']) * P['ky']] for q in seg])
        v = np.diff(a, axis=0)
        L = np.hypot(*v.T)
        M, D = [], []
        for k in np.nonzero((L > 8) & (L < 400))[0]:
            n = max(1, int(L[k] // SNAP))
            for t in (np.arange(n) + .5) / n:
                M.append(a[k] + t * v[k]); D.append(v[k] / L[k])
        if not M:
            return
        q, j = tree.query(np.array(M), distance_upper_bound=BUS_REACH)
        seen = {}
        for m in np.nonzero(np.isfinite(q))[0]:
            e = j[m]
            if direction[e]:
                c = float(D[m] @ T[e])
                if abs(c) > 0.9:
                    seen[e] = c
        for e, c in seen.items():
            if (c > 0) == (direction[e] == 1):
                yes[e] += 1
            else:
                no[e] += 1

    last, seg = None, []
    with open(shapes, encoding='utf-8-sig') as f:
        next(f)
        for line in f:
            q = line.rstrip().split(',')
            if q[0] != last:
                lay(seg); seg = []; last = q[0]
            la, lo_ = float(q[1]), float(q[2])
            if lat0 < la < lat1 and lon0 < lo_ < lon1:
                seg.append((int(q[3]), la, lo_))
    lay(seg)
    return yes, no


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--streets', required=True); ap.add_argument('--shapes', required=True)
    ap.add_argument('--core', default='data/core.json'); ap.add_argument('--v3', default='data/v3.json'); ap.add_argument('--lbl', default='data/lbl.json'); ap.add_argument('--out', default='data/v3.json')
    a = ap.parse_args()
    C, V = json.load(open(a.core, encoding='utf-8')), json.load(open(a.v3, encoding='utf-8'))
    P = C['proj']; N = dec(C['nodes'], np.float32).reshape(-1, 2).astype(float); E = dec(C['edges'], np.int32).reshape(-1, 2)
    ES = dec(C['e_street'], np.uint16); ew = dec(C['ew'], np.float32); names = [{x, y} for x, y in zip(C['snames'], C['snames0'])]
    oneway = (dec(V['edge_type'], np.uint8) & 8) > 0
    d, mid, T = layer_direction(a.streets, P, N, E, ES, names, oneway)
    yes, no = bus_votes(a.shapes, P, mid, T, d)
    city, known = d.copy(), d > 0
    letters = np.array(list(json.load(open(a.lbl, encoding='utf-8'))['osm']['owdir']))
    osm = np.where(np.isin(letters, ['f', 'F']), 1, np.where(np.isin(letters, ['b', 'B']), 2, 0)).astype(np.uint8) * oneway
    buses = (no >= 2) & (no > AGAINST * (yes + no))
    clash = known & (osm > 0) & (osm != city)
    d[clash | (buses & (osm == 0))] = 0
    d = np.where((d == 0) & ~known, osm, d).astype(np.uint8)
    d[(osm > 0) & np.isin(letters, ['F', 'B'])] = 3
    V['edge_dir'] = base64.b64encode(d.tobytes()).decode('ascii')
    json.dump(V, open(a.out, 'w', encoding='utf-8'), separators=(',', ':'), ensure_ascii=False)
    km = lambda m: round(float(ew[m].sum()) / 1000, 1)
    one_way_bus = known & (yes + no >= 3) & ((yes == 0) | (no == 0))
    print('one-way km', km(oneway), '| direction known', km(d > 0), '| of these: city and OSM agree', km(known & (osm == city)),
          '| city alone', km((d > 0) & (osm == 0)), '| OSM alone', km((osm > 0) & ~known))
    print('unknown km', km(oneway & (d == 0)), '| city and OSM contradict', km(clash), '| city alone, against the buses', km(buses & known & (osm == 0)))
    print('where buses run one way only: km', km(one_way_bus), 'agree with the layer', km(one_way_bus & (yes > 0)))
    sm = collections.Counter()
    for e in np.nonzero(oneway & (d == 0))[0]:
        sm[C['snames'][ES[e]]] += float(ew[e])
    print('not verified, m by street:', [(k, round(v)) for k, v in sm.most_common(30)])


if __name__ == '__main__':
    main()
