"""The layers the street view needs beyond fetch.py (30 Dec 2026): pavement and promenade zoning, palms, licensed businesses with names.
Writes tools/sources/raw/gis-{walkzones,seaside,palms,businesses}.json in the same shape as fetch.py. Needs the network (gisn.tel-aviv.gov.il).
    python3 tools/sources/fetch_walk.py
"""
import json, os, sys, time, urllib.parse, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from fetch import GIS, OUT, UA, r6

SEA = '34.740,32.030,34.776,32.110'
LAYERS = [
    ('IView2/MapServer/514', 'walkzones', 'poly', "t_yeud_karka IN ('מדרכה','טיילת','כיכר','רחבה','שביל','שביל להולכי רגל')", 't_yeud_karka'),
    # public open space along the seafront only: the strip between the road and the sand
    ('IView2/MapServer/514', 'seaside', 'poly', "t_yeud_karka IN ('שטח ציבורי פתוח','מרכזים לשרותי חוף','מדרכה','טיילת')", 't_yeud_karka'),
    ('IView2/MapServer/628', 'palms', 'point', "tree_name LIKE '%תמר%' OR tree_name LIKE '%דקל%' OR tree_name LIKE '%וושינגטוני%' OR tree_name LIKE '%ושינגטוני%'", 'tree_name'),
    ('IView2/MapServer/964', 'businesses', 'point', '1=1', 't_shem_esek,t_hesber_mahut_esek,ms_koma'),
]


def get(url):
    for i in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120) as r:
                return json.loads(r.read().decode('utf-8'))
        except Exception as ex:
            print('retry', i, ex, flush=True); time.sleep(3)
    raise SystemExit('failed ' + url[:200])


for path, name, kind, where, fields in LAYERS:
    env = {'geometry': SEA, 'geometryType': 'esriGeometryEnvelope', 'inSR': 4326, 'spatialRel': 'esriSpatialRelIntersects'} if name == 'seaside' else {}
    cnt = get(GIS + path + '/query?' + urllib.parse.urlencode({'where': where, 'returnCountOnly': 'true', 'f': 'json', **env}))['count']
    meta = get(GIS + path + '?f=json')
    oid = next(f['name'] for f in meta['fields'] if f['type'] == 'esriFieldTypeOID')
    feats, off = [], 0
    while off < cnt:
        q = {'where': where, 'outFields': fields, 'outSR': 4326, 'f': 'json', 'resultOffset': off, 'resultRecordCount': 1000, 'orderByFields': oid, 'geometryPrecision': 6}
        if name == 'seaside':
            q.update(geometry=SEA, geometryType='esriGeometryEnvelope', inSR=4326, spatialRel='esriSpatialRelIntersects')
        fs = get(GIS + path + '/query?' + urllib.parse.urlencode(q)).get('features', [])
        if not fs:
            break
        for f in fs:
            g, a = f.get('geometry') or {}, f.get('attributes', {})
            if kind == 'point' and isinstance(g.get('x'), (int, float)):
                feats.append([r6(g['x']), r6(g['y']), a])
            elif kind == 'poly' and g.get('rings'):
                feats.append([[[[r6(x), r6(y)] for x, y in ring] for ring in g['rings']], a])
        off += len(fs); time.sleep(0.2)
    json.dump({'service': GIS + path, 'name': meta.get('name'), 'kind': kind, 'where': where, 'count': cnt,
               'fetched': time.strftime('%Y-%m-%d %H:%M UTC', time.gmtime()), 'features': feats},
              open(os.path.join(OUT, f'gis-{name}.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
    print(name, len(feats), 'of', cnt)
