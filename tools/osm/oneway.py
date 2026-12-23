"""One-way highways from an osmium geojsonseq export, in the atlas's own metres (CORE.proj).
Each output row: name|way id|dir|highway|bike|x0,y0 x1,y1 ...  bike 1 = riders may go both ways (oneway:bicycle=no or a cycleway=opposite*)  dir 1 = traffic runs along the listed points, -1 = against them.
oneway=yes/true/1 -> 1, oneway=-1/reverse -> -1, junction=roundabout without oneway=no -> 1. Other values are skipped."""
import json, sys

def proj(lon, lat):
    return (lon - 34.7818) * 94316.786, (lat - 32.0853) * 110574

src, out = sys.argv[1], sys.argv[2]
rows = 0
with open(src, encoding='utf-8') as f, open(out, 'w', encoding='utf-8') as o:
    o.write('# OSM one-way highways, Geofabrik israel-and-palestine extract, (c) OpenStreetMap contributors, ODbL\n')
    for line in f:
        line = line.strip().lstrip('\x1e')
        if not line:
            continue
        ft = json.loads(line)
        g, p = ft.get('geometry') or {}, ft.get('properties') or {}
        if g.get('type') != 'LineString':
            continue
        ow = str(p.get('oneway', '')).lower()
        d = 1 if ow in ('yes', 'true', '1') else -1 if ow in ('-1', 'reverse') else 0
        if not d and p.get('junction') == 'roundabout' and ow != 'no':
            d = 1
        if not d:
            continue
        pts = ' '.join('%.1f,%.1f' % proj(*c) for c in g['coordinates'])
        nm = (p.get('name:he') or p.get('name') or '').replace('|', ' ')
        bk = 1 if str(p.get('oneway:bicycle', '')).lower() == 'no' or any(str(p.get(k, '')).startswith('opposite') for k in ('cycleway', 'cycleway:left', 'cycleway:right', 'cycleway:both')) else 0
        o.write('%s|%s|%d|%s|%d|%s\n' % (nm, p.get('@id', ''), d, p.get('highway', ''), bk, pts))
        rows += 1
print('rows', rows)
