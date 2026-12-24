"""Ways for people on foot and on bikes that are not streets, from an osmium geojsonseq export, in the atlas's own metres
(CORE.proj). The city has no open layer of park and promenade footpaths (spec section 32), so this is the community source
Ido approved on 21.12 (OSM), asked for on 23.12 ("שבילים ... שמיועדים להליכה ולרכיבה", turn 161; branch osm-paths, turn 171).

Kept: highway = footway, path, pedestrian, steps, cycleway, track, bridleway. Left out: footway=sidewalk and footway=crossing
(they run along or across a street the atlas already has), access=private/no, and anything under construction.
Each output row: name|way id|highway|bridge|tunnel|foot|bicycle|surface|lit|x0,y0 x1,y1 ...
bridge/tunnel 1 or 0; foot and bicycle as tagged (yes, designated, no, permissive or empty); surface and lit as tagged."""
import json, sys

KEEP = {'footway', 'path', 'pedestrian', 'steps', 'cycleway', 'track', 'bridleway'}

def proj(lon, lat):
    return (lon - 34.7818) * 94316.786, (lat - 32.0853) * 110574

def clean(v):
    return str(v or '').replace('|', ' ').strip()

src, out = sys.argv[1], sys.argv[2]
rows = 0
with open(src, encoding='utf-8') as f, open(out, 'w', encoding='utf-8') as o:
    o.write('# OSM foot and bike ways that are not streets, Geofabrik israel-and-palestine extract, (c) OpenStreetMap contributors, ODbL\n')
    o.write('# name|way id|highway|bridge|tunnel|foot|bicycle|surface|lit|points\n')
    for line in f:
        line = line.strip().lstrip('\x1e')
        if not line:
            continue
        ft = json.loads(line)
        g, p = ft.get('geometry') or {}, ft.get('properties') or {}
        if g.get('type') != 'LineString':
            continue
        hw = p.get('highway', '')
        if hw not in KEEP:
            continue
        if p.get('footway') in ('sidewalk', 'crossing') or p.get('path') in ('sidewalk', 'crossing'):
            continue
        if str(p.get('access', '')).lower() in ('private', 'no') and str(p.get('foot', '')).lower() not in ('yes', 'designated', 'permissive'):
            continue
        br = 0 if str(p.get('bridge', 'no')).lower() in ('', 'no') else 1
        tn = 0 if str(p.get('tunnel', 'no')).lower() in ('', 'no') else 1
        pts = ' '.join('%.1f,%.1f' % proj(*c) for c in g['coordinates'])
        nm = clean(p.get('name:he') or p.get('name'))
        o.write('%s|%s|%s|%d|%d|%s|%s|%s|%s|%s\n' % (nm, p.get('@id', ''), hw, br, tn, clean(p.get('foot')), clean(p.get('bicycle')),
                                                      clean(p.get('surface')), clean(p.get('lit')), pts))
        rows += 1
print('rows', rows)
