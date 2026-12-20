"""How much of Tel Aviv-Yafo's street network carries the OSM tags the index is missing (spec section 19).

Measures, by street length, the share of main roads (trunk/primary/secondary/tertiary) and of all
streets that carry: lanes, maxspeed, sidewalk*, cycleway*, surface; and counts crossing and signal
nodes. Prints one table and writes data-free JSON to stdout with --json.

Run where Overpass is reachable (the cloud session that wrote this could not reach it):
    python3 pipeline/osm_coverage.py            # table
    python3 pipeline/osm_coverage.py --json     # machine-readable
Needs: requests.
"""
import json, math, sys
import requests

URL = 'https://overpass-api.de/api/interpreter'
AREA = 'area["boundary"="administrative"]["admin_level"="8"]["name:en"="Tel Aviv-Yafo"]->.a;'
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


def main():
    ways = requests.post(URL, data={'data': Q_WAYS}, timeout=300).json()['elements']
    nodes = requests.post(URL, data={'data': Q_NODES}, timeout=300).json()['elements']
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
    if '--json' in sys.argv:
        print(json.dumps(out, ensure_ascii=False, indent=1))
        return
    print(f"{'':6s} {'km':>7s} " + ' '.join(f'{k:>9s}' for k in TAGS))
    for g in ('main', 'all'):
        r = out[g]
        print(f"{g:6s} {r['km']:7.1f} " + ' '.join(f"{r[k]:8.1f}%" for k in TAGS))
    print('nodes:', out['nodes'])


if __name__ == '__main__':
    main()
