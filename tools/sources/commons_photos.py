"""The photos of known places, picked by looking at the candidates (tools/sources/commons-pick): each one shows the place itself,
is free-licensed on Wikimedia Commons and is credited on the card (author, licence, a link to its page). Downloads an 800 px
version into web/ph/<key>.jpg and writes web/ph/credits.json, which the app reads. Runs in GitHub Actions.
  python3 tools/sources/commons_photos.py
"""
import json, os, time, urllib.parse, urllib.request
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, 'web', 'ph')
UA = {'User-Agent': 'tlv-atlas-research/1.0 (open-data audit)'}
API = 'https://commons.wikimedia.org/w/api.php?'
# key: the ART key of a known place (DN/PN/GN), or "art-<n>" for a work of the city's sculptures layer
PICKS = {
    'habima': 'File:113728 beit habima tel aviv-yafo PikiWiki Israel.jpg',
    'rabin': 'File:99593 tel aviv - city hall PikiWiki Israel.jpg',
    'dizengoff': 'File:140130-150340 Tel Aviv Yafo.jpg',
    'azrieli': 'File:Azrieli 001.jpg',
    'clock': 'File:2 שבת טיול ביפו ובטיילת - מגדל השעון.JPG',
    'namal': 'File:133933 tel aviv port pier PikiWiki Israel.jpg',
    'carmel': 'File:0027-2 2015 in Tel Aviv-Yafo.jpg',
    'bialik': 'File:Bialik - Tel Aviv (3) (5362177952).jpg',
    'port': 'File:109682 jaffa sea and jaffa PikiWiki Israel.jpg',
    'muza': 'File:Eretz Israel Museum - Tel Aviv (10) (5364723257).jpg',
    'art-התרוממות': 'File:PikiWiki Israel 12591 uplifting sculpture in tel aviv.jpg',
}


def main():
    os.makedirs(OUT, exist_ok=True); cred = {}
    for key, title in PICKS.items():
        q = {'action': 'query', 'titles': title, 'prop': 'imageinfo', 'iiprop': 'url|extmetadata', 'iiurlwidth': 800, 'format': 'json',
             'iiextmetadatafilter': 'LicenseShortName|Artist'}
        with urllib.request.urlopen(urllib.request.Request(API + urllib.parse.urlencode(q), headers=UA), timeout=40) as r:
            p = next(iter(json.load(r)['query']['pages'].values()))
        ii = p['imageinfo'][0]; em = ii.get('extmetadata', {})
        import re
        artist = re.sub(r'<[^>]+>', '', em.get('Artist', {}).get('value', '')).strip()[:120]
        fn = ('art-uprise' if key == 'art-התרוממות' else key) + '.jpg'
        with urllib.request.urlopen(urllib.request.Request(ii['thumburl'], headers=UA), timeout=60) as r:
            open(os.path.join(OUT, fn), 'wb').write(r.read())
        cred[key] = {'f': 'ph/' + fn, 'by': artist, 'lic': em.get('LicenseShortName', {}).get('value', ''), 'page': ii['descriptionurl']}
        print(key, fn, cred[key]['lic']); time.sleep(0.5)
    json.dump(cred, open(os.path.join(OUT, 'credits.json'), 'w'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
