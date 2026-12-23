"""What OpenStreetMap says about crossing a street in Tel Aviv-Yafo, from an osmium geojsonseq export, in the atlas's own
metres (CORE.proj). (c) OpenStreetMap contributors, ODbL. Community data: approved by Ido as a source on 21.12.2026.

Rows, one feature a line, '|' separated:
  B|way id|barrier|fence_type or wall type|x0,y0 x1,y1 ...          barriers along or between carriageways (fence, guard rail, railing, wall, jersey barrier, kerb with height)
  C|node id|crossing|island|signals|markings|x,y                      pedestrian crossings (highway=crossing nodes)
  W|way id|crossing|island|signals|x0,y0 x1,y1 ...                    crossing ways (footway=crossing)
  D|way id|name|highway|dual|lanes|divider|oneway|x0,y0 x1,y1 ...     roads with dual_carriageway / divider / lanes tags
  T|node id|traffic_calming|x,y                                       raised tables, humps, chicanes
"""
import json, sys

def proj(lon, lat):
    return (lon - 34.7818) * 94316.786, (lat - 32.0853) * 110574

BAR = {'fence', 'guard_rail', 'railing', 'wall', 'jersey_barrier', 'handrail', 'hedge', 'bollard_row', 'concrete_block'}
ROAD = {'motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'unclassified', 'residential', 'living_street',
        'motorway_link', 'trunk_link', 'primary_link', 'secondary_link', 'tertiary_link', 'service'}
src, out = sys.argv[1], sys.argv[2]
n = {}
c = lambda v: str(v or '').replace('|', ' ')
with open(src, encoding='utf-8') as f, open(out, 'w', encoding='utf-8') as o:
    o.write('# OSM crossing data for Tel Aviv-Yafo, Geofabrik israel-and-palestine extract, (c) OpenStreetMap contributors, ODbL\n')
    for line in f:
        line = line.strip().lstrip('\x1e')
        if not line:
            continue
        ft = json.loads(line)
        g, p = ft.get('geometry') or {}, ft.get('properties') or {}
        t, oid = g.get('type'), p.get('@id', '')
        if t == 'LineString':
            pts = ' '.join('%.1f,%.1f' % proj(*q) for q in g['coordinates'])
            b = p.get('barrier')
            if b in BAR:
                o.write('B|%s|%s|%s|%s\n' % (oid, b, c(p.get('fence_type') or p.get('wall') or p.get('material')), pts)); n['B'] = n.get('B', 0) + 1
            if p.get('footway') == 'crossing' or p.get('highway') == 'crossing':
                o.write('W|%s|%s|%s|%s|%s\n' % (oid, c(p.get('crossing')), c(p.get('crossing:island')), c(p.get('crossing:signals')), pts)); n['W'] = n.get('W', 0) + 1
            if p.get('highway') in ROAD and any(p.get(k) for k in ('dual_carriageway', 'divider', 'lanes')):
                nm = c(p.get('name:he') or p.get('name'))
                o.write('D|%s|%s|%s|%s|%s|%s|%s|%s\n' % (oid, nm, p.get('highway'), c(p.get('dual_carriageway')), c(p.get('lanes')), c(p.get('divider')), c(p.get('oneway')), pts)); n['D'] = n.get('D', 0) + 1
        elif t == 'Point':
            x, y = proj(*g['coordinates'])
            if p.get('highway') == 'crossing' or p.get('crossing'):
                o.write('C|%s|%s|%s|%s|%s|%.1f,%.1f\n' % (oid, c(p.get('crossing')), c(p.get('crossing:island')), c(p.get('crossing:signals') or ('yes' if p.get('crossing') == 'traffic_signals' else '')), c(p.get('crossing:markings')), x, y)); n['C'] = n.get('C', 0) + 1
            if p.get('traffic_calming'):
                o.write('T|%s|%s|%.1f,%.1f\n' % (oid, c(p.get('traffic_calming')), x, y)); n['T'] = n.get('T', 0) + 1
print('rows', n)
