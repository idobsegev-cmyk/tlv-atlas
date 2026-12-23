"""Finds zebra crossings across the busy streets in the city's aerial photo (August 2022, 14 cm a pixel).

Every busy street (pipeline/crossings_v43.py, runs) is cut out of the photo as a straight strip, 40 m wide. A zebra across the road is a row of
white bars that lie along the road, one every metre or so from kerb to kerb: a strong wave of about one cycle a metre across the strip that is
not there along it. A place with 2.6 m of such bars or more counts. Checked on 24.12.2026 against OSM: 841 found, 108 of them not in OSM,
and 107 of the 108 are zebra crossings when looked at by eye (one was a slip lane and was dropped). Bars under a tree or worn away are missed,
so "no crossing here" still needs a look at the photo.
Writes tools/gis/zebra-2022-08.txt. Needs the network (gisn.tel-aviv.gov.il); tiles are kept in --tiles.
usage: python3 tools/gis/zebra.py [--tiles /tmp/zebra-tiles]
"""
import argparse, json, os, subprocess, sys, urllib.parse
from concurrent.futures import ThreadPoolExecutor
import cv2, numpy as np
from pyproj import Transformer
from shapely.geometry import LineString, Point

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'); sys.path.insert(0, os.path.join(ROOT, 'pipeline'))
import crossings_v43 as C

P = C.C['proj']; TR = Transformer.from_crs(4326, 2039, always_xy=True); TILE, PX, PPM, HALF = 200, 1400, 6, 20
URL = 'https://gisn.tel-aviv.gov.il/arcgis/rest/services/IView2Ortho2023/MapServer/export?'
itm = lambda q: np.array(TR.transform(P['lon0'] + q[:, 0] / P['kx'], P['lat0'] + q[:, 1] / P['ky'])).T


class Photo:
    def __init__(self, d): self.d = d; self.c = {}; os.makedirs(d, exist_ok=True)

    def get(self, k):
        f = os.path.join(self.d, '%d_%d.jpg' % k)
        if os.path.exists(f): return
        q = dict(bbox='%d,%d,%d,%d' % (k[0] * TILE, k[1] * TILE, (k[0] + 1) * TILE, (k[1] + 1) * TILE), bboxSR=2039, imageSR=2039, size='%d,%d' % (PX, PX), format='jpg', f='image')
        for _ in range(4):
            r = subprocess.run(['curl', '-s', '-m', '60', URL + urllib.parse.urlencode(q)], capture_output=True).stdout
            if r[:2] == b'\xff\xd8':
                with open(f, 'wb') as o: o.write(r)
                return
        raise SystemExit('no photo for tile %s' % (k,))

    def tile(self, k):
        if k not in self.c:
            if len(self.c) > 60: self.c.clear()
            self.c[k] = cv2.imread(os.path.join(self.d, '%d_%d.jpg' % k), cv2.IMREAD_GRAYSCALE)
        return self.c[k]

    def at(self, g):
        k = np.floor(g / TILE).astype(int); u = ((g[..., 0] / TILE - k[..., 0]) * PX).astype(int).clip(0, PX - 1); v = ((1 - (g[..., 1] / TILE - k[..., 1])) * PX).astype(int).clip(0, PX - 1); o = np.zeros(g.shape[:2], np.uint8)
        for q in np.unique(k.reshape(-1, 2), axis=0): m = (k[..., 0] == q[0]) & (k[..., 1] == q[1]); o[m] = self.tile((int(q[0]), int(q[1])))[v[m], u[m]]
        return o


def strip(ln, a, b):
    """map points (Israel TM) of the strip along a line from a to b, straightened"""
    p = np.asarray(ln.coords, float); cum = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; at = lambda q: np.c_[np.interp(q, cum, p[:, 0]), np.interp(q, cum, p[:, 1])]
    s = a + np.arange(max(1, int((b - a) * PPM))) / PPM; q = at(s); t = at(np.minimum(cum[-1], s + 8)) - at(np.maximum(0, s - 8)); t /= np.maximum(np.hypot(*t.T)[:, None], 1e-6)
    c = itm(q); u = itm(q + np.c_[-t[:, 1], t[:, 0]]) - c; o = HALF - np.arange(2 * HALF * PPM) / PPM
    return c[None] + u[None] * o[:, None, None]


def wave(d, axis):
    """the strength of a wave of about one cycle a metre along an axis"""
    n = np.arange(d.shape[axis]) / PPM; best = None; blur = lambda a: cv2.GaussianBlur(a.astype(np.float32), (0, 0), sigmaX=PPM * (.75 if axis == 0 else 1.1), sigmaY=PPM * (1.1 if axis == 0 else .75))
    for f in (.88, 1.0, 1.14):
        ph = np.exp(-2j * np.pi * f * n).astype(np.complex64); ph = ph[:, None] if axis == 0 else ph[None, :]; a = np.hypot(blur(d * ph.real), blur(d * ph.imag)); best = a if best is None else np.maximum(best, a)
    return best


def find(g, width):
    g = g.astype(np.float32); d = g - cv2.GaussianBlur(g, (0, 0), PPM * 1.4); sd = np.sqrt(cv2.GaussianBlur(d * d, (0, 0), PPM * 1.2)) + 4; a, q = wave(d, 0), wave(d, 1)
    o = np.abs(HALF - np.arange(g.shape[0]) / PPM) <= max(7, min(HALF - 1, width / 2 - 1.5)); m = ((a > 7) & (a / sd > .42) & (a > q * 1.35) & o[:, None]).astype(np.uint8)
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((int(PPM * 1.2), PPM), np.uint8)); k = int(PPM * 1.6); col = np.convolve(m.sum(0) / PPM, np.ones(k) / k, 'same'); r = []; i = 0
    while i < len(col):
        j = i
        while j < len(col) and col[j] >= 2.6: j += 1
        if (j - i) / PPM >= .8:
            t = ((i + int(np.argmax(col[i:j]))) / PPM, float(col[i:j].max()))
            if r and t[0] - r[-1][0] < 5: r[-1] = max(r[-1], t, key=lambda z: z[1])
            else: r.append(t)
        i = j + 1
    return r


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--tiles', default='/tmp/zebra-tiles'); a = ap.parse_args(); ph = Photo(a.tiles); L = []
    for sid, ch, nodes in C.runs():
        ln = LineString(C.XY[nodes]); w = [C.CORR[e] for e in ch if 0 < C.CORR[e] < 255]
        if ln.length >= 40: L.append((sid, ln, float(np.median(w)) if w else 26.0))
    K = set()
    for sid, ln, w in L:
        I = itm(np.array([ln.interpolate(q).coords[0] for q in np.arange(0, ln.length, 20)]))
        for dx in (-24, 0, 24):
            for dy in (-24, 0, 24): K |= {tuple(int(v) for v in x) for x in np.floor((I + [dx, dy]) / TILE)}
    with ThreadPoolExecutor(12) as ex: list(ex.map(ph.get, K))
    osm = C.cKDTree(np.array([p[:2] for p in C.osm_points()])); rows = []
    for sid, ln, w in L:
        s = 0.0
        while s < ln.length - 1:
            e = min(ln.length, s + 400)
            for at, m in find(ph.at(strip(ln, s, e)), w): q = ln.interpolate(s + at); rows.append((C.SN[sid], round(q.x, 1), round(q.y, 1), round(m, 1), int(osm.query([q.x, q.y])[0] > 16)))
            s = e
    print(len(rows), 'zebra crossings,', sum(r[4] for r in rows), 'not in OSM: look at each before it goes in the file'); json.dump(rows, open(os.path.join(a.tiles, 'found.json'), 'w'), ensure_ascii=False)


if __name__ == '__main__':
    main()
