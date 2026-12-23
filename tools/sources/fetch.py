"""Fetch open layers for the data audit (research thread, 23.12.2026; Ido chose GitHub Actions at 10:27).
Runs in GitHub Actions on branch research-data, which can reach the municipal GIS and Wikimedia Commons; the build
containers cannot. Output: tools/sources/raw/*.json (compact) + fetch-log.txt. Nothing here touches data/ or web/.

Sources
- Tel Aviv-Yafo municipal GIS (gisn.tel-aviv.gov.il, ArcGIS REST: IView2 MapServer and the OpenData folder).
- Wikimedia Commons geosearch + imageinfo (licence, author and page kept for every file; only free licences are used).
"""
import json, os, sys, time, urllib.parse, urllib.request

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'raw')
os.makedirs(OUT, exist_ok=True)
UA = {'User-Agent': 'tlv-atlas-research/1.0 (open-data audit)'}
LOG = []
GIS = 'https://gisn.tel-aviv.gov.il/arcgis/rest/services/'


def get(url, tries=2):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=40) as r:
                return json.loads(r.read().decode('utf-8'))
        except Exception as ex:
            LOG.append(f'retry {i} {url[:160]} {ex}')
            print(LOG[-1], flush=True)
            time.sleep(3)
    raise RuntimeError('failed ' + url[:160])


r6 = lambda v: round(v, 6)

# (service/layer, file name, kind, where, outFields)
LAYERS = [
    ('IView2/MapServer/387', 'speed', 'line', '1=1', 'speed,t_rechov,t_sug_tezu'),
    ('IView2/MapServer/611', 'buslane', 'line', '1=1', '*'),
    ('IView2/MapServer/659', 'pedclose', 'line', '1=1', '*'),
    ('IView2/MapServer/577', 'bike', 'line', '1=1', '*'),
    ('IView2/MapServer/636', 'traffic_dir', 'point', '1=1', '*'),
    ('IView2/MapServer/547', 'signals', 'point', '1=1', '*'),
    ('IView2/MapServer/956', 'busstops_mot', 'point', '1=1', '*'),
    ('IView2/MapServer/994', 'water', 'point', '1=1', '*'),
    ('IView2/MapServer/662', 'toilets', 'point', '1=1', '*'),
    ('IView2/MapServer/865', 'special_trees', 'point', '1=1', '*'),
    ('IView2/MapServer/606', 'sculptures', 'point', '1=1', '*'),
    ('IView2/MapServer/550', 'bridges', 'line', '1=1', '*'),
    ('IView2/MapServer/543', 'lightpoles', 'point', '1=1', 'OBJECTID'),
    ('IView2/MapServer/449', 'loading_signs', 'point', '1=1', 'OBJECTID'),
    ('IView2/MapServer/860', 'micro_parking', 'point', '1=1', 'OBJECTID'),
]


def fetch_layer(path, name, kind, where, fields):
    meta = get(GIS + path + '?f=json')
    cnt = get(GIS + path + '/query?' + urllib.parse.urlencode({'where': where, 'returnCountOnly': 'true', 'f': 'json'})).get('count', 0)
    oid = next((f['name'] for f in meta.get('fields', []) if f.get('type') == 'esriFieldTypeOID'), 'OBJECTID')
    step = min(meta.get('maxRecordCount') or 1000, 2000)
    feats, off = [], 0
    while off < cnt:
        q = {'where': where, 'outFields': fields, 'outSR': 4326, 'f': 'json', 'resultOffset': off,
             'resultRecordCount': step, 'orderByFields': oid, 'returnGeometry': 'true', 'geometryPrecision': 6}
        fs = get(GIS + path + '/query?' + urllib.parse.urlencode(q)).get('features', [])
        if not fs:
            break
        for f in fs:
            g, a = f.get('geometry') or {}, f.get('attributes', {})
            if kind == 'point' and 'x' in g:
                feats.append([r6(g['x']), r6(g['y']), a])
            elif kind == 'line' and g.get('paths'):
                feats.append([[[[r6(x), r6(y)] for x, y in p] for p in g['paths']], a])
            elif kind == 'poly' and g.get('rings'):
                feats.append([[[[r6(x), r6(y)] for x, y in r] for r in g['rings']], a])
        off += len(fs)
        time.sleep(0.3)
    json.dump({'service': GIS + path, 'name': meta.get('name'), 'kind': kind, 'where': where, 'count': cnt,
               'fields': [[f['name'], f.get('alias')] for f in meta.get('fields', [])],
               'fetched': time.strftime('%Y-%m-%d %H:%M UTC', time.gmtime()), 'features': feats},
              open(os.path.join(OUT, f'gis-{name}.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
    LOG.append(f'{path} {name}: {len(feats)} of {cnt}'); print(LOG[-1], flush=True)


def landuse_roads():
    """road parcels (right of way) from the land-use layers: the field that holds the use is found from the metadata"""
    for lid, name in ((514, 'landuse_main'), (837, 'landuse_detail')):
        path = f'IView2/MapServer/{lid}'
        meta = get(GIS + path + '?f=json')
        LOG.append(f'{path} fields: ' + ', '.join(f"{f['name']}={f.get('alias')}" for f in meta.get('fields', [])))
        for f in meta.get('fields', []):
            if f.get('type') != 'esriFieldTypeString':
                continue
            try:
                d = get(GIS + path + '/query?' + urllib.parse.urlencode({'where': '1=1', 'returnDistinctValues': 'true',
                        'returnGeometry': 'false', 'outFields': f['name'], 'f': 'json'}))
            except Exception:
                continue
            vals = [x['attributes'].get(f['name']) for x in d.get('features', [])]
            road = [v for v in vals if isinstance(v, str) and ('דרך' in v or 'דרכים' in v)]
            if road:
                LOG.append(f'{path} use field {f["name"]}: road values {road[:12]}')
                where = ' OR '.join(f"{f['name']}='" + v.replace("'", "''") + "'" for v in road[:12])
                fetch_layer(path, name + '_roads', 'poly', where, '*')
                break


def opendata_speeds():
    d = get(GIS + 'OpenData?f=json')
    names = [s['name'] for s in d.get('services', []) if 'segs_kph_monthly' in s['name']]
    LOG.append('actual-speed services: ' + ', '.join(names))
    for svc in [n for n in names if n.endswith(('Oct2026_wm', 'Apr2026_wm', 'Jul2026_wm'))]:
        m = get(GIS + svc + '/MapServer?f=json')
        for ly in m.get('layers', []):
            fetch_layer(f"{svc}/MapServer/{ly['id']}", 'kph-' + svc.split('_')[-2] + '-' + str(ly['id']), 'line', '1=1', '*')


COMMONS = 'https://commons.wikimedia.org/w/api.php?'
FREE = ('CC0', 'CC BY', 'CC-BY', 'Public domain', 'PD', 'CC BY-SA', 'CC-BY-SA')


def commons():
    seen, lat = {}, 32.020
    while lat <= 32.150:
        lon = 34.740
        while lon <= 34.850:
            q = {'action': 'query', 'list': 'geosearch', 'gscoord': f'{lat:.4f}|{lon:.4f}', 'gsradius': 500,
                 'gsnamespace': 6, 'gslimit': 500, 'format': 'json'}
            try:
                for g in get(COMMONS + urllib.parse.urlencode(q)).get('query', {}).get('geosearch', []):
                    seen[g['pageid']] = [g['title'], r6(g['lat']), r6(g['lon'])]
            except Exception as ex:
                LOG.append(f'commons grid {lat:.4f},{lon:.4f} {ex}')
            lon += 0.0074
            time.sleep(0.2)
        lat += 0.0063
    ids, out = list(seen), []
    for i in range(0, len(ids), 50):
        q = {'action': 'query', 'pageids': '|'.join(map(str, ids[i:i + 50])), 'prop': 'imageinfo',
             'iiprop': 'url|extmetadata|size', 'iiurlwidth': 640, 'format': 'json',
             'iiextmetadatafilter': 'LicenseShortName|Artist|DateTimeOriginal|ImageDescription|Categories'}
        try:
            d = get(COMMONS + urllib.parse.urlencode(q))
        except Exception as ex:
            LOG.append(f'commons info {i} {ex}'); continue
        for pid, p in d.get('query', {}).get('pages', {}).items():
            ii = (p.get('imageinfo') or [{}])[0]; em = ii.get('extmetadata', {})
            lic = em.get('LicenseShortName', {}).get('value', '')
            t, la, lo = seen[int(pid)]
            out.append({'t': t, 'lat': la, 'lon': lo, 'lic': lic, 'free': any(lic.startswith(f) for f in FREE),
                        'artist': em.get('Artist', {}).get('value', '')[:200], 'date': em.get('DateTimeOriginal', {}).get('value', '')[:40],
                        'desc': em.get('ImageDescription', {}).get('value', '')[:300], 'cats': em.get('Categories', {}).get('value', '')[:300],
                        'page': ii.get('descriptionurl', ''), 'thumb': ii.get('thumburl', ''), 'w': ii.get('width'), 'h': ii.get('height')})
        time.sleep(0.3)
    json.dump({'source': 'Wikimedia Commons API, geosearch 500 m grid', 'fetched': time.strftime('%Y-%m-%d'), 'files': out},
              open(os.path.join(OUT, 'commons.json'), 'w'), ensure_ascii=False, separators=(',', ':'))
    LOG.append(f'commons: {len(seen)} geotagged files, {sum(o["free"] for o in out)} free-licensed')


def safe(fn, *a):
    try:
        fn(*a)
    except Exception as ex:
        LOG.append(f'FAILED {getattr(fn, "__name__", fn)} {a[:2]}: {ex}')


if __name__ == '__main__':
    which = sys.argv[1:] or ['gis', 'landuse', 'kph', 'commons']
    if 'gis' in which:
        for L in LAYERS:
            safe(fetch_layer, *L)
    if 'landuse' in which:
        safe(landuse_roads)
    if 'kph' in which:
        safe(opendata_speeds)
    if 'commons' in which:
        safe(commons)
    open(os.path.join(OUT, 'fetch-log.txt'), 'w').write('\n'.join(LOG) + '\n')
    print('\n'.join(LOG))
