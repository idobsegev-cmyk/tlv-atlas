"""Right-of-way width per street segment (research thread, 23.12.2026; Ido asked for sidewalk width in the index at 10:24).

Source: Tel Aviv-Yafo municipal GIS, IView2 layer 514 "ייעודי קרקע ראשיים", the parcels zoned as road, fetched on 23.12.2026 by
tools/sources/fetch.py into tools/sources/raw/gis-landuse_main_roads.json (GitHub Actions, branch research-data).
A road parcel runs from property line to property line, so its width is carriageway + sidewalks + any median, without the
front gardens that corr_m (building front to building front) takes in.

Per segment: a 120 m line across the segment's middle is cut by the road parcels, and the piece that holds the middle is the
width. Parcels zoned "existing", "approved" or "combined" road come first; a segment that only a proposed road parcel covers
(a widening that may not be built) takes that one, flagged. Then the length-weighted median over the same street within 60 m
(as width_v22.py does for corr_m), so a junction or a side street does not set the width of a block.

Output: data/lbl.json key "row" = {src, read, m: base64 Uint8 metres per edge (255 = no road parcel or a segment under 8 m),
prop: base64 Uint8 (1 = width from a proposed road parcel)}.
Needs shapely (requirements-geo.txt).   python3 tools/gis/merge_row.py
"""
import base64, json, os, sys
import numpy as np
from shapely import STRtree, unary_union
from shapely.geometry import LineString, Point, Polygon
from shapely.validation import make_valid

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
sys.path.insert(0, os.path.join(ROOT, 'pipeline'))
from width_v22 import stretches

RAW = os.path.join(ROOT, 'tools', 'sources', 'raw', 'gis-landuse_main_roads.json')
BUILT = {'דרך קיימת', 'דרך מאושרת', 'דרך משולבת', 'דרך משולבת קיימת', 'שצפ כלול בדרך', 'מפגש דרך-מסילה', 'דרך פרטית'}
R, HALF, MIN_EDGE = 60.0, 60.0, 8.0


def main():
    core = json.load(open(os.path.join(ROOT, 'data', 'core.json'), encoding='utf-8'))
    P = core['proj']; loc = lambda lon, lat: ((lon - P['lon0']) * P['kx'], (lat - P['lat0']) * P['ky'])
    nxy = np.frombuffer(base64.b64decode(core['nodes']), np.float32).reshape(-1, 2).astype(float)
    E = np.frombuffer(base64.b64decode(core['edges']), np.int32).reshape(-1, 2)
    ES = np.frombuffer(base64.b64decode(core['e_street']), np.uint16); ew = np.frombuffer(base64.b64decode(core['ew']), np.float32)
    raw = json.load(open(RAW, encoding='utf-8'))
    G = {'built': [], 'all': []}
    for rings, a in raw['features']:
        try:
            pg = Polygon([loc(*p) for p in rings[0]], [[loc(*p) for p in r] for r in rings[1:]])
            pg = pg if pg.is_valid else make_valid(pg)
        except Exception:
            continue
        G['all'].append(pg)
        if a.get('t_yeud_karka') in BUILT: G['built'].append(pg)
    m = len(ew); raw_w = {}
    for key, polys in G.items():
        tree = STRtree(polys); w = np.full(m, np.nan)
        for e in range(m):
            a, b = nxy[E[e, 0]], nxy[E[e, 1]]; v = b - a; L = float(np.hypot(*v))
            if L < MIN_EDGE: continue
            mx, my = (a + b) / 2; nx, ny = -v[1] / L, v[0] / L
            ln = LineString([(mx - nx * HALF, my - ny * HALF), (mx + nx * HALF, my + ny * HALF)])
            idx = tree.query(ln)
            if not len(idx): continue
            cut = ln.intersection(unary_union([polys[i] for i in idx]))
            mp = Point(mx, my)
            hit = [g for g in getattr(cut, 'geoms', [cut]) if g.length > 0 and g.distance(mp) < 1.0]
            if hit: w[e] = hit[0].length
        raw_w[key] = w
    prop = np.isnan(raw_w['built']) & ~np.isnan(raw_w['all'])
    w = np.where(np.isnan(raw_w['built']), raw_w['all'], raw_w['built'])
    mid = (nxy[E[:, 0]] + nxy[E[:, 1]]) / 2; ST = stretches(ES, mid, R)
    out = np.full(m, 255, np.uint8)
    for e in range(m):
        i = ST[e]; i = i[~np.isnan(w[i])]
        if not len(i) or np.isnan(w[e]): continue
        o = np.argsort(w[i]); c = np.cumsum(ew[i][o]); med = w[i][o][np.searchsorted(c, c[-1] / 2)]
        out[e] = int(min(254, round(med)))
    p = os.path.join(ROOT, 'data', 'lbl.json'); lb = json.load(open(p, encoding='utf-8'))
    lb['row'] = {'src': 'עיריית תל אביב-יפו, GIS, שכבה 514 "ייעודי קרקע ראשיים", מגרשים בייעוד דרך', 'read': raw.get('fetched', '')[:10],
                 'm': base64.b64encode(out.tobytes()).decode('ascii'),
                 'prop': base64.b64encode((prop & (out < 255)).astype(np.uint8).tobytes()).decode('ascii')}
    json.dump(lb, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    ok = out < 255
    print(json.dumps({'segments_with_width': int(ok.sum()), 'km': round(float(ew[ok].sum() / 1000), 1), 'of_km': round(float(ew.sum() / 1000), 1),
                      'from_proposed_parcels_km': round(float(ew[ok & prop].sum() / 1000), 1),
                      'median_m': float(np.median(out[ok]))}))


if __name__ == '__main__':
    main()
