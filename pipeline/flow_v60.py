"""Lane directions (30.12.2026): which way the traffic runs on every street edge, for the arrows of the drawings and the map.

v3.json edge_dir (oneway_v31.py) says the direction of a one-way edge and leaves 0 for both "two-way" and "not verified".
The arrows need the two apart, and the direction of the buses. This step writes two keys into v3.json, one byte an edge:

  edge_flow  the cars: 1 from the edge's first node to its second, 2 the other way, 3 two-way, 4 no cars, 0 not known
  edge_bus   bits: 1 bus routes run first->second, 2 the other way (GTFS shapes, routes.json);
             4 a bus lane first->second, 8 the other way (the city's bus-lane layer 611, field direction_name)

Two-way is said only where nothing contradicts it: the city's streets layer does not mark the street one-way
(edge_type bit 8), and OpenStreetMap (tools/osm/oneway-*.txt) has no one-way road on it, or has one each way
(a divided road: the other carriageway up to 32 m away, under the same name). Where OSM has one direction only, bus routes running both ways settle it; otherwise 0.
A one-way edge keeps edge_dir; 3 there (bicycles both ways) takes the cars' direction from lbl.json osm.owdir.

Reads only what the repo holds. Run after oneway_v31.py (and after buses_v28.py):
  python3 -I pipeline/flow_v60.py
"""
import base64, glob, json, math, os
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REACH = 9.0      # m between an edge's middle and a line that runs on it
COS = 0.9        # and at most ~25 degrees off its direction
FAR = 32.0
LANE_REACH = 14.0  # the bus-lane layer is drawn on the lane, not on the middle of the street
dec = lambda s, t: np.frombuffer(base64.b64decode(s), t)
b64 = lambda a: base64.b64encode(np.asarray(a, np.uint8).tobytes()).decode('ascii')
load = lambda f: json.load(open(os.path.join(ROOT, f), encoding='utf-8'))

C, V, LB, LZ, RT = load('data/core.json'), load('data/v3.json'), load('data/lbl.json'), load('data/lens.json'), load('data/routes.json')
P = C['proj']
N = dec(C['nodes'], np.float32).reshape(-1, 2).astype(float)
E = dec(C['edges'], np.int32).reshape(-1, 2)
M = len(E)
ew = dec(C['ew'], np.float32)
mid = (N[E[:, 0]] + N[E[:, 1]]) / 2
T = N[E[:, 1]] - N[E[:, 0]]
T = T / np.maximum(np.hypot(*T.T), 1e-9)[:, None]
proj = lambda q: ((q[0] - P['lon0']) * P['kx'], (q[1] - P['lat0']) * P['ky'])

G = 30.0
cells = {}
for e, (x, y) in enumerate(mid):
    cells.setdefault((int(x // G), int(y // G)), []).append(e)


def on_edges(line, reach):
    """{edge: +1 or -1}: the edges whose middle the polyline passes, and whether it runs with the edge or against it."""
    out = {}
    for (x0, y0), (x1, y1) in zip(line, line[1:]):
        dx, dy = x1 - x0, y1 - y0
        L = math.hypot(dx, dy)
        if L < 1e-6:
            continue
        ux, uy = dx / L, dy / L
        near = set()
        for k in range(int(L // (G / 2)) + 2):
            f = min(1.0, k * (G / 2) / L)
            cx, cy = int((x0 + dx * f) // G), int((y0 + dy * f) // G)
            for i in (-1, 0, 1):
                for j in (-1, 0, 1):
                    near.update(cells.get((cx + i, cy + j), ()))
        for e in near:
            mx, my = mid[e]
            c = T[e][0] * ux + T[e][1] * uy
            if abs(c) < COS:
                continue
            t = (mx - x0) * ux + (my - y0) * uy
            if t < 0 or t > L:
                continue
            d = abs((mx - x0) * uy - (my - y0) * ux)
            if d <= reach and (e not in out or d < out[e][0]):
                out[e] = (d, 1 if c > 0 else -1)
    return {e: s for e, (d, s) in out.items()}


# bus routes: every pattern of route_type 3, in the order it is driven
cnt = dec(RT['cnt'], np.uint16)
xy = dec(RT['xy'], np.int16).reshape(-1, 2).astype(float)
start = np.r_[0, np.cumsum(cnt.astype(int))]
kind = [r['t'] for r in RT['routes'] for _ in range(r['np'])]
assert len(kind) == len(cnt)
fwd, bwd = np.zeros(M, int), np.zeros(M, int)
for p in range(len(cnt)):
    if kind[p] != 3:
        continue
    for e, s in on_edges(xy[start[p]:start[p + 1]], REACH).items():
        (fwd if s > 0 else bwd)[e] += 1

# the city's bus lanes: the direction of travel as a compass letter (English or Hebrew); the line's own order says nothing
COMPASS = {'N': (0, 1), 'S': (0, -1), 'E': (1, 0), 'W': (-1, 0), 'NE': (1, 1), 'NW': (-1, 1), 'SE': (1, -1), 'SW': (-1, -1),
           'צפ': (0, 1), 'דר': (0, -1), 'מז': (1, 0), 'מע': (-1, 0)}
lane_bits = np.zeros(M, np.uint8)
BL = load('tools/sources/raw/gis-buslane.json')
names = [f[0] for f in BL['fields']]
for f in BL['features']:
    lines, a = f[0], f[-1]
    d = COMPASS.get(str(a.get('direction_name') or '').strip())
    end = str(a.get('end_of_operation') or '')
    begun = a.get('oper_years')
    if not d or (end.isdigit() and int(end) <= 2026) or (str(begun).isdigit() and int(begun) > 2026):
        continue
    u = np.array(d, float) / math.hypot(*d)
    for line in (lines if isinstance(lines[0][0], list) else [lines]):
        for e, _ in on_edges([proj(q) for q in line], LANE_REACH).items():
            c = float(T[e] @ u)
            if abs(c) > 0.34:  # a letter is coarse: it only has to tell one end of the edge from the other
                lane_bits[e] |= 4 if c > 0 else 8

# OSM one-way roads, per edge: which directions are tagged on it
src = sorted(glob.glob(os.path.join(ROOT, 'tools/osm/oneway-*.txt')))[-1]
osm = np.zeros(M, np.uint8)  # bits: 1 a one-way road runs with the edge, 2 against it
far = np.zeros(M, np.uint8)  # the same within FAR metres and only by the street's own name: the other carriageway of a divided road
ES = dec(C['e_street'], np.uint16)
plain = lambda t: t.replace('׳', "'").replace('״', '"')
for_name = [{plain(x), plain(y)} for x, y in zip(C['snames'], C['snames0'])]
for line in open(src, encoding='utf-8'):
    if line.startswith('#'):
        continue
    nm, wid, d, hw, bike, pts = line.rstrip('\n').split('|')
    if hw in ('service', 'cycleway', 'footway', 'path', 'pedestrian', 'track') or hw.endswith('_link'):
        continue
    L = [tuple(map(float, q.split(','))) for q in pts.split()]
    if int(d) < 0:
        L = L[::-1]
    for e, s in on_edges(L, REACH).items():
        osm[e] |= 1 if s > 0 else 2
    for e, s in on_edges(L, FAR).items():
        if plain(nm) in for_name[ES[e]]:
            far[e] |= 1 if s > 0 else 2

et = dec(V['edge_type'], np.uint8)
edir = dec(V['edge_dir'], np.uint8)
ped = dec(V['edge_ped'], np.uint8)
vsrc = dec(LZ['veh_src'], np.uint8)
owd = LB['osm']['owdir']
oneway = (et & 8) > 0
both_bus = (fwd > 0) & (bwd > 0)
flow = np.zeros(M, np.uint8)
for e in range(M):
    if ped[e] == 1 or vsrc[e] == 3:
        flow[e] = 4
    elif oneway[e]:
        flow[e] = edir[e] if edir[e] in (1, 2) else {'F': 1, 'B': 2}.get(owd[e], 0) if edir[e] == 3 else 0
    else:
        flow[e] = 3 if osm[e] in (0, 3) or both_bus[e] or far[e] == 3 else 0
bus = ((fwd > 0) * 1 + (bwd > 0) * 2).astype(np.uint8)
# one route pattern against a one-way street is as likely a shape that was drawn loosely: contraflow takes two, or the city's lane
for e in np.nonzero((flow == 1) | (flow == 2))[0]:
    against = bwd[e] if flow[e] == 1 else fwd[e]
    if against < 2:
        bus[e] &= ~np.uint8(2 if flow[e] == 1 else 1)
bus |= lane_bits
bus[flow == 4] &= 15

V['edge_flow'] = b64(flow)
V['edge_bus'] = b64(bus)
json.dump(V, open(os.path.join(ROOT, 'data/v3.json'), 'w', encoding='utf-8'), separators=(',', ':'), ensure_ascii=False)

km = lambda m: round(float(ew[m].sum()) / 1000, 1)
cars = flow != 4
print('streets with cars', km(cars), 'km | two-way', km(flow == 3), '| one-way, direction known', km((flow == 1) | (flow == 2)), '| not known', km(flow == 0))
chk = ((flow == 1) | (flow == 2)) & (fwd + bwd >= 3)
with_ = np.where(flow == 1, fwd, bwd)
against = np.where(flow == 1, bwd, fwd)
print('check, one-way edges with 3+ bus patterns:', km(chk), 'km | most run with the layer', km(chk & (with_ > against)), '| most against', km(chk & (against > with_)))
print('bus lane with a direction', km(lane_bits > 0), 'km | against one-way cars: lane', km(((flow == 1) & (lane_bits == 8)) | ((flow == 2) & (lane_bits == 4))),
      '| buses against one-way cars', km(((flow == 1) & (bus & 2 > 0)) | ((flow == 2) & (bus & 1 > 0))))
