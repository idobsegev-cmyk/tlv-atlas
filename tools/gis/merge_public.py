"""data/pub.json: what the street view and the block from above need to draw the ground as it is (30 Dec 2026). Read by the page only
when somebody goes down to a street; no score reads it.

pub    public ground: the road parcels of the city's land-use plan (layer 514, as in merge_row.py, built and approved ones), the pavement,
       path and promenade parcels, and along the sea the public open space between the road and the sand. Outlines with their holes.
line   the edge of that public ground: the property line, where private lots and other land begin. rail: the parts of it that face the sand.
palms  palm trees of the city's tree survey (layer 628)
zebra  zebra crossings found in the city's aerial photo of August 2022 (tools/gis/zebra-2022-08.txt)
shops  licensed businesses at street level, with their names (layer 964)
Coordinates: metres of the atlas times 2, Int16. Needs shapely.   python3 tools/gis/merge_public.py
"""
import base64, json, os, re
import numpy as np
from shapely import STRtree, unary_union
from shapely.geometry import LineString, MultiLineString, Point, Polygon
from shapely.ops import linemerge
from shapely.validation import make_valid

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
RAW = os.path.join(ROOT, 'tools', 'sources', 'raw')
BUILT = {'דרך קיימת', 'דרך מאושרת', 'דרך משולבת', 'דרך משולבת קיימת', 'שצפ כלול בדרך', 'מפגש דרך-מסילה'}
S = 2  # units a metre


def main():
    core = json.load(open(os.path.join(ROOT, 'data', 'core.json'), encoding='utf-8')); P = core['proj']
    base = json.load(open(os.path.join(ROOT, 'data', 'base.json'), encoding='utf-8'))
    loc = lambda lon, lat: ((lon - P['lon0']) * P['kx'], (lat - P['lat0']) * P['ky'])
    raw = lambda n: json.load(open(os.path.join(RAW, f'gis-{n}.json'), encoding='utf-8'))

    def polys(feats, keep=lambda a: True):
        out = []
        for rings, a in feats:
            if not keep(a):
                continue
            rr = [[loc(*p) for p in r] for r in rings if len(r) >= 4]
            if not rr:
                continue
            # the service gives outer rings clockwise and holes the other way
            def area(r): return sum(x0 * y1 - x1 * y0 for (x0, y0), (x1, y1) in zip(r, r[1:] + r[:1]))
            outer = [r for r in rr if area(r) < 0]; holes = [r for r in rr if area(r) >= 0]
            for o in outer:
                op = Polygon(o); hs = [h for h in holes if op.contains(Point(h[0]))]
                g = Polygon(o, hs)
                g = g if g.is_valid else make_valid(g)
                out += [p for p in getattr(g, 'geoms', [g]) if p.geom_type == 'Polygon' and p.area > 4]
        return out

    B = base['beach']
    cnt = np.frombuffer(base64.b64decode(B['cnt']), np.uint16); xy = np.frombuffer(base64.b64decode(B['xy']), np.int16).reshape(-1, 2)
    st = np.r_[0, np.cumsum(cnt)]
    beach = unary_union([Polygon(xy[st[i]:st[i + 1]]).buffer(0) for i in range(len(cnt))])

    road = polys(raw('landuse_main_roads')['features'], lambda a: a.get('t_yeud_karka') in BUILT)
    walk = polys(raw('walkzones')['features'])
    roadu = unary_union(road)
    # the seaside strip: public open space that lies between a road and the sand
    near_road, near_sand = roadu.buffer(6), beach.buffer(25)
    sea = [p for p in polys(raw('seaside')['features']) if p.intersects(near_sand) and p.intersects(near_road) and p.distance(beach) < 25]
    every = road + walk + sea
    U = unary_union([p.buffer(0.3, join_style=2) for p in every]).buffer(-0.3, join_style=2).simplify(0.5)
    geoms = [g for g in getattr(U, 'geoms', [U]) if g.area > 20]

    q = lambda a: np.clip(np.rint(np.asarray(a, float) * S), -32000, 32000).astype(np.int16)
    b64 = lambda a: base64.b64encode(a.tobytes()).decode('ascii')

    def pack(rings, flag=None):
        o = {'cnt': b64(np.array([len(r) for r in rings], np.uint16)), 'xy': b64(q(np.concatenate(rings)) if rings else np.zeros((0, 2), np.int16)), 'n': len(rings)}
        if flag is not None:
            o['hole'] = b64(np.array(flag, np.uint8))
        return o

    # the fill: the parcels themselves, simplified (a union with thousands of holes is slow to triangulate in a browser)
    rings, hole = [], []
    for p in every:
        p = p.simplify(0.5)
        if p.is_empty or p.geom_type != 'Polygon':
            continue
        rings.append(np.array(p.exterior.coords)[:-1]); hole.append(0)
        for h in p.interiors:
            rings.append(np.array(h.coords)[:-1]); hole.append(1)

    lines = [np.array(r.coords) for g in geoms for r in [g.exterior, *g.interiors] if r.length > 6]
    facing = beach.buffer(14)
    edge, rail = [], []
    for c in lines:
        run, mode = [c[0]], None
        for a, b in zip(c[:-1], c[1:]):
            mid = Point((a + b) / 2); m = 2 if beach.contains(mid) else 1 if facing.contains(mid) else 0
            if mode is None:
                mode = m
            if m != mode:
                if mode < 2 and len(run) > 1:
                    (rail if mode else edge).append(np.array(run))
                run, mode = [a], m
            run.append(b)
        if mode is not None and mode < 2 and len(run) > 1:
            (rail if mode else edge).append(np.array(run))

    palms = np.array([loc(x, y) for x, y, a in raw('palms')['features']])
    zebra = np.array([[float(f[1]), float(f[2])] for f in (l.split('|') for l in open(os.path.join(ROOT, 'tools', 'gis', 'zebra-2022-08.txt'), encoding='utf-8') if not l.startswith('#')) if len(f) >= 3])
    seen, sx, sn = set(), [], []
    for x, y, a in raw('businesses')['features']:
        name = re.sub(r'\s+', ' ', (a.get('t_shem_esek') or '')).strip()
        if a.get('ms_koma') not in (0, None) or len(name) < 2 or len(name) > 28 or not re.search(r'[א-תA-Za-z]', name):
            continue
        # a company's registration name is not what is written over the door
        if re.search(r'בע["״\']?מ|בע״מ|\bLTD\b', name, re.I):
            continue
        px, py = loc(x, y); k = (round(px / 6), round(py / 6), name)
        if k in seen:
            continue
        seen.add(k); sx.append((px, py)); sn.append(name)

    out = {'scale': S, 'read': raw('walkzones')['fetched'][:10], 'pub': pack(rings, hole), 'line': pack(edge), 'rail': pack(rail),
           'palms': b64(q(palms)), 'zebra': b64(q(zebra)), 'shops': {'xy': b64(q(np.array(sx))), 'n': sn}}
    path = os.path.join(ROOT, 'data', 'pub.json')
    json.dump(out, open(path, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(json.dumps({'parcels': len(every), 'seaside': len(sea), 'rings': len(rings), 'edges': len(edge), 'rails': len(rail),
                      'rail_km': round(float(sum(LineString(r).length for r in rail)) / 1000, 1), 'palms': len(palms), 'zebra': len(zebra), 'shops': len(sn), 'bytes': os.path.getsize(path)}))


if __name__ == '__main__':
    main()
