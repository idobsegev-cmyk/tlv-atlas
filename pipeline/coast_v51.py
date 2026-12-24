"""The sea on the map (docs/ARCHITECTURE.md, section 51): writes `sea` of data/ctx.json.

Until 24.12.2026 the blue began at the municipal boundary, which runs in the water some 400 m off the beach, so the map showed a strip of land where there
is sea. The coast is now the municipality's own line: tools/gis/coast-2026-12-24.txt, layer 627 of the city's GIS ("חוק החופים", the line "קו החוף"),
checked against the city's aerial photograph of 2023 at Jaffa, the marina, Tel Baruch and the Tzuk beach. North of the city's coast and south of it the old
coarse line stays: those shores belong to Herzliya and Bat Yam, and only their outline is drawn. Beyond the outlines, 13 km away and more, the line goes on
straight in the direction of the shore to the limits of the format (int16), so that a map zoomed out never shows an edge of the sea. Nothing is said about
those places.

Run from the root of the repo: python3 pipeline/coast_v51.py
"""
import base64, json, os
import numpy as np
from pyproj import Transformer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FAR = [(-32000, 32000), (7750, 32000), (2910, 13818), (2551, 12727), (2390, 12352), (2356, 12335), (2202, 12382), (2143, 12260), (1471, 9521), (1448, 9499)]   # north, to Herzliya
SOUTH = [(-4123, -7018), (-4094, -7089), (-4262, -7805), (-4232, -7817), (-4223, -7844), (-4316, -8191), (-4348, -8211), (-4462, -8599), (-4444, -8638),
         (-5450, -11763), (-5802, -12636), (-5968, -13188), (-13870, -32000), (-32000, -32000)]                                                                        # Bat Yam and on


def simplify(p, tol):
    """Douglas-Peucker, iterative"""
    keep = np.zeros(len(p), bool); keep[[0, -1]] = True; todo = [(0, len(p) - 1)]
    while todo:
        a, b = todo.pop()
        if b - a < 2: continue
        d = p[b] - p[a]; L = np.hypot(*d) or 1.0; q = p[a + 1:b] - p[a]
        h = np.abs(q[:, 0] * d[1] - q[:, 1] * d[0]) / L; k = int(h.argmax())
        if h[k] > tol: keep[a + 1 + k] = True; todo += [(a, a + 1 + k), (a + 1 + k, b)]
    return p[keep]


def main():
    pr = json.load(open(os.path.join(ROOT, 'data', 'core.json'), encoding='utf-8'))['proj']
    itm = np.array([[float(v) for v in l.split(',')] for l in open(os.path.join(ROOT, 'tools', 'gis', 'coast-2026-12-24.txt'), encoding='utf-8') if l[0] != '#'])
    lon, lat = Transformer.from_crs(2039, 4326, always_xy=True).transform(itm[:, 0], itm[:, 1])
    xy = np.c_[(lon - pr['lon0']) * pr['kx'], (lat - pr['lat0']) * pr['ky']]
    if xy[0, 1] < xy[-1, 1]: xy = xy[::-1]
    coast = simplify(xy, 1.5)
    P = np.vstack([FAR, coast, SOUTH]).round().astype('<i2')
    path = os.path.join(ROOT, 'data', 'ctx.json'); c = json.load(open(path, encoding='utf-8'))
    c['sea'] = {'cnt': base64.b64encode(np.array([len(P)], '<u2').tobytes()).decode(), 'xy': base64.b64encode(P.tobytes()).decode(), 'ex': None, 'n': 1}
    c['sea_src'] = 'GIS עיריית תל אביב-יפו, שכבה 627 (חוק החופים): קו החוף, נקרא 24.12.2026'
    json.dump(c, open(path, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print('coast', len(itm), 'points, kept', len(coast), '; polygon', len(P))


if __name__ == '__main__':
    main()
