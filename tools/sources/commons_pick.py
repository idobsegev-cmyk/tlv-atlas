"""Candidates for the photo of a known place: free-licensed files from the place's Wikimedia Commons category, with 320 px
thumbnails, so that a person (or Claude, looking at the contact sheet) can pick the one that shows the place itself.
Runs in GitHub Actions (the Commons API is not reachable from the work container). Licence, author and page are kept for the credit.
  python3 tools/sources/commons_pick.py   ->  tools/sources/commons-pick/<key>/*.jpg and tools/sources/commons-pick/list.json
"""
import json, os, re, time, urllib.parse, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, 'tools', 'sources', 'commons-pick')
UA = {'User-Agent': 'tlv-atlas-research/1.0 (open-data audit)'}
API = 'https://commons.wikimedia.org/w/api.php?'
FREE = ('CC0', 'CC BY', 'CC-BY', 'Public domain', 'PD', 'CC BY-SA', 'CC-BY-SA', 'Attribution')
# atlas key -> Commons category (as named on Commons)
CATS = {'habima': 'Habima Square', 'uprise': 'Uprise', 'rabin': 'Rabin Square', 'tumarkin': 'Holocaust and Revival Memorial (Tel Aviv)',
        'dizengoff': 'Dizengoff Square', 'agam': 'Fire and Water Fountain', 'azrieli': 'Azrieli Center', 'clock': 'Jaffa Clock Tower',
        'sarona': 'Sarona (Tel Aviv)', 'namal': 'Tel Aviv Port', 'carmel': 'Carmel Market', 'hatachana': 'HaTachana',
        'bialik': 'Bialik Square', 'indep': 'Independence Hall (Tel Aviv)', 'amir': 'Tel Aviv Museum of Art', 'opera': 'Opera Tower',
        'nahalat': 'Nahalat Binyamin Street', 'flea': 'Jaffa Flea Market', 'port': 'Port of Jaffa', 'muza': 'Eretz Israel Museum'}


def get(q):
    for k in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(API + urllib.parse.urlencode(q), headers=UA), timeout=40) as r:
                return json.load(r)
        except Exception as ex:
            print('retry', k, ex); time.sleep(2)
    return {}


def main():
    os.makedirs(OUT, exist_ok=True); res = {}
    for key, cat in CATS.items():
        d = get({'action': 'query', 'generator': 'categorymembers', 'gcmtitle': 'Category:' + cat, 'gcmtype': 'file', 'gcmlimit': 40,
                 'prop': 'imageinfo', 'iiprop': 'url|extmetadata|size|mime', 'iiurlwidth': 320, 'format': 'json',
                 'iiextmetadatafilter': 'LicenseShortName|Artist|DateTimeOriginal'})
        L = []
        for p in sorted((d.get('query') or {}).get('pages', {}).values(), key=lambda p: p.get('title', '')):
            ii = (p.get('imageinfo') or [{}])[0]; em = ii.get('extmetadata', {}); lic = em.get('LicenseShortName', {}).get('value', '')
            if ii.get('mime') != 'image/jpeg' or not any(lic.startswith(f) for f in FREE) or (ii.get('width') or 0) < 1000: continue
            L.append({'title': p['title'], 'lic': lic, 'artist': re.sub(r'<[^>]+>', '', em.get('Artist', {}).get('value', ''))[:160].strip(),
                      'date': em.get('DateTimeOriginal', {}).get('value', '')[:20], 'page': ii.get('descriptionurl', ''), 'thumb': ii.get('thumburl', ''),
                      'w': ii.get('width'), 'h': ii.get('height')})
        L = L[:16]; os.makedirs(os.path.join(OUT, key), exist_ok=True)
        for j, f in enumerate(L):
            try:
                with urllib.request.urlopen(urllib.request.Request(f['thumb'], headers=UA), timeout=40) as r:
                    open(os.path.join(OUT, key, '%02d.jpg' % j), 'wb').write(r.read())
                f['file'] = '%s/%02d.jpg' % (key, j)
            except Exception as ex:
                print('thumb', key, j, ex)
            time.sleep(0.3)
        res[key] = {'category': cat, 'files': L}; print(key, len(L))
    json.dump(res, open(os.path.join(OUT, 'list.json'), 'w'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
