"""Works of art in public space from the city's sculptures layer (IView2 layer 606, imported 12.2.2026; read 23.12.2026):
name, artist, year, technique, where it stands and the city's own page about it. Written to data/lbl.json key "art":
  {src, read, list: [{x, y, n, a, yr, tk, m, u}]}  in the atlas's metres (core.proj).
  python3 tools/gis/merge_art.py
"""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
C = json.load(open(os.path.join(ROOT, 'data', 'core.json'))); P = C['proj']
S = json.load(open(os.path.join(ROOT, 'tools', 'sources', 'raw', 'gis-sculptures.json')))
clean = lambda s: re.sub(r'\s+', ' ', str(s or '')).strip()
out = []
for lon, lat, a in S['features']:
    n = clean(a.get('shem_pesel'))
    if not n: continue
    u = clean(a.get('Page_Link'))
    out.append({'x': round((lon - P['lon0']) * P['kx'], 1), 'y': round((lat - P['lat0']) * P['ky'], 1), 'n': n,
                'a': clean(a.get('shem_oman')),          # as the city writes it (mostly surname first)
                'yr': clean(a.get('shana')), 'tk': clean(a.get('technika')), 'm': clean(a.get('mikum_pesel')) or clean(a.get('shem_rechov')),
                'u': u if u.startswith('https://www.tel-aviv.gov.il/') else ''})
p = os.path.join(ROOT, 'data', 'lbl.json'); L = json.load(open(p, encoding='utf-8'))
L['art'] = {'src': 'GIS עיריית תל אביב-יפו, שכבת הפסלים (606), נטענה 12.2.2026', 'read': '2026-12-23', 'list': out}
json.dump(L, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(out), 'works;', sum(1 for o in out if o['u']), 'with a city page')
