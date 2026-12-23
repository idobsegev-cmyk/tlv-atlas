"""Free-licensed Wikimedia Commons photos near the atlas's named places and gardens (research catalogue, not on the page).
A photo is listed for a place when its camera position is inside the place's radius (gardens: the circle of their area + 40 m;
other places: 150 m), its licence is free (CC0, CC BY, CC BY-SA, public domain) and its Commons categories name Tel Aviv or Jaffa.
Camera position is not the subject: the list is a shortlist to look at, not a match. Attribution (artist, licence, page) is kept.
  python3 tools/sources/commons_places.py   ->  tools/sources/commons-places.json
"""
import json, math, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
C = json.load(open(os.path.join(ROOT, 'data', 'core.json'))); L = json.load(open(os.path.join(ROOT, 'data', 'lbl.json')))
P = C['proj']; loc = lambda lon, lat: ((lon - P['lon0']) * P['kx'], (lat - P['lat0']) * P['ky'])
F = [f for f in json.load(open(os.path.join(ROOT, 'tools', 'sources', 'raw', 'commons.json')))['files']
     if f['free'] and re.search(r'Tel Aviv|Jaffa|Yafo|תל אביב|יפו', f['cats'] + f['t'])]
for f in F: f['x'], f['y'] = loc(f['lon'], f['lat'])
strip = lambda s: re.sub(r'<[^>]+>', '', s or '').strip()
out = []
items = [(p['n'], p['c'], p['x'], p['y'], 150.0) for p in L['places']] + \
        [(g['n'], g.get('t', 'גן'), g['x'], g['y'], math.sqrt(g['a'] / math.pi) + 40) for g in L['gardens'] if g.get('a', 0) >= 5000]
for n, kind, x, y, r in items:
    near = sorted(((math.hypot(f["x"] - x, f["y"] - y), f) for f in F if abs(f["x"] - x) < r and abs(f["y"] - y) < r and math.hypot(f["x"] - x, f["y"] - y) <= r), key=lambda t: t[0])
    if not near: continue
    out.append({'name': n, 'kind': kind, 'n': len(near), 'photos': [{'title': f['t'][5:], 'licence': f['lic'], 'artist': strip(f['artist'])[:120],
               'page': f['page'], 'thumb': f['thumb'], 'm': round(d)} for d, f in near[:5]]})
out.sort(key=lambda o: -o['n'])
json.dump({'source': 'Wikimedia Commons (free licences only), fetched 2026-12-23', 'places': out}, open(os.path.join(ROOT, 'tools', 'sources', 'commons-places.json'), 'w'), ensure_ascii=False, indent=0)
print(len(F), 'free Tel Aviv files;', len(out), 'places with photos of', len(items))
for o in out[:12]: print(o['name'], o['n'], '|', o['photos'][0]['title'][:60], o['photos'][0]['licence'])
