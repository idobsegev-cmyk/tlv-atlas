"""How much of Tel Aviv-Yafo's street network carries the OSM tags the index is missing (spec section 19).

Measures, by street length, the share of main roads (trunk/primary/secondary/tertiary) and of all
streets that carry: lanes, maxspeed, sidewalk*, cycleway*, surface; and counts crossing and signal
nodes. Prints one table and writes data-free JSON to stdout with --json.

OSM is a community source (approved by Ido 21.12.2026); any value taken from it is labelled "community".

Run where Overpass is reachable (the cloud session that wrote this could not reach it):
    python3 pipeline/osm_coverage.py                          # table only
    python3 pipeline/osm_coverage.py --out osm/coverage.json  # table + JSON file
    python3 pipeline/osm_coverage.py --json                   # JSON to stdout
Needs: requests.
"""
import json, math, os, sys, time
import requests

URL = 'https://overpass-api.de/api/interpreter'
AREA = ('(area["boundary"="administrative"]["admin_level"="8"]["name:en"="Tel Aviv-Yafo"];'
        'area["boundary"="administrative"]["admin_level"="8"]["name"="תל אביב-יפו"];)->.a;')
HEADERS = {'User-Agent': 'tlv-atlas-coverage/1.0 (personal research script)'}
Q_WAYS = '[out:json][timeout:240];' + AREA + 'way(area.a)["highway"~"^(trunk|primary|secondary|tertiary|trunk_link|primary_link|secondary_link|tertiary_link|residential|unclassified|living_street|pedestrian|service)$"];out tags geom;'
Q_NODES = '[out:json][timeout:120];' + AREA + 'node(area.a)["highway"~"^(crossing|traffic_signals)$"];out tags;'
MAIN = {'trunk', 'primary', 'secondary', 'tertiary', 'trunk_link', 'primary_link', 'secondary_link', 'tertiary_link'}
TAGS = {
    'lanes': lambda t: 'lanes' in t,
    'maxspeed': lambda t: 'maxspeed' in t,
    'sidewalk': lambda t: any(k.startswith('sidewalk') for k in t),
    'cycleway': lambda t: any(k.startswith('cycleway') for k in t),
    'surface': lambda t: 'surface' in t,
    'width': lambda t: 'width' in t,
}


def length_m(geom):
    s = 0.0
    for a, b in zip(geom, geom[1:]):
        dy = (b['lat'] - a['lat']) * 110574.0
        dx = (b['lon'] - a['lon']) * 111320.0 * math.cos(math.radians(a['lat']))
        s += math.hypot(dx, dy)
    return s


def fetch(q):
    r = requests.post(URL, data={'data': q}, headers=HEADERS, timeout=300)
    if r.status_code != 200:
        sys.exit(f'Overpass answered {r.status_code}. Wait a minute and run again.\n{r.text[:300]}')
    j = r.json()
    return j['elements'], j.get('osm3s', {}).get('timestamp_osm_base')


def main():
    ways, base = fetch(Q_WAYS)
    if not ways:
        sys.exit('Overpass returned no streets: the city boundary was not found. Nothing was written.')
    nodes, _ = fetch(Q_NODES)
    out = {}
    for group, pick in (('main', lambda t: t.get('highway') in MAIN), ('all', lambda t: True)):
        tot = 0.0
        hit = {k: 0.0 for k in TAGS}
        for w in ways:
            t = w.get('tags', {})
            if not pick(t) or 'geometry' not in w:
                continue
            L = length_m(w['geometry'])
            tot += L
            for k, f in TAGS.items():
                if f(t):
                    hit[k] += L
        out[group] = {'km': round(tot / 1000, 1), **{k: round(100 * v / tot, 1) if tot else 0 for k, v in hit.items()}}
    cr = [n for n in nodes if n.get('tags', {}).get('highway') == 'crossing']
    out['nodes'] = {
        'crossings': len(cr),
        'crossings_signalled': sum(1 for n in cr if n['tags'].get('crossing') in ('traffic_signals',) or n['tags'].get('crossing:signals') == 'yes'),
        'traffic_signals': sum(1 for n in nodes if n.get('tags', {}).get('highway') == 'traffic_signals'),
    }
    out['meta'] = {'source': 'OpenStreetMap (community)', 'osm_base': base,
                   'run_at': time.strftime('%Y-%m-%dT%H:%M:%S%z'), 'ways': len(ways)}
    if '--out' in sys.argv:
        path = sys.argv[sys.argv.index('--out') + 1]
        os.makedirs(os.path.dirname(path) or '.', exist_ok=True)
        with open(path, 'w', encoding='utf-8') as f:
            json.dump(out, f, ensure_ascii=False, indent=1)
    if '--json' in sys.argv:
        print(json.dumps(out, ensure_ascii=False, indent=1))
        return
    print(f"{'':6s} {'km':>7s} " + ' '.join(f'{k:>9s}' for k in TAGS))
    for g in ('main', 'all'):
        r = out[g]
        print(f"{g:6s} {r['km']:7.1f} " + ' '.join(f"{r[k]:8.1f}%" for k in TAGS))
    print('nodes:', out['nodes'])
    if '--out' in sys.argv:
        print('written:', sys.argv[sys.argv.index('--out') + 1])


if __name__ == '__main__':
    main()
