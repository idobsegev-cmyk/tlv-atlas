#!/usr/bin/env python3
"""Downloads the raw files listed in raw/MANIFEST.tsv and checks every one against its sha256. Never replaces a file that is already here.

  python3 raw/fetch_all.py                    what git does not hold: the tree canopy (60 MB) and the GTFS (155 MB, from this repo's release; needs `gh auth login` or GH_TOKEN)
  python3 raw/fetch_all.py --gtfs FILE.zip    take the GTFS from a copy on this computer
  python3 raw/fetch_all.py --new-gtfs         accept the feed the ministry serves today. The results will not equal raw/out/ or data/
  python3 raw/fetch_all.py --verify           check what is here, download nothing
  python3 raw/fetch_all.py --all DIR          download everything afresh into DIR and compare it with the files of December 2026. raw/ is not touched
  python3 raw/fetch_all.py --all DIR --only streets.geojson,crashes/2024.json

Standard library only. The city layers are live: a file that differs from the manifest is usually a layer that was updated, not a fault."""
import argparse, collections, csv, hashlib, json, os, re, shutil, subprocess, sys, tempfile, time, urllib.parse, urllib.request, zipfile
RAW = os.path.dirname(os.path.abspath(__file__)); BASE = os.path.join(os.path.dirname(RAW), 'pipeline', 'base')
PAGE = 2000
NEW_GTFS = 'https://gtfs.mot.gov.il/gtfsfiles/israel-public-transportation.zip'
API = os.environ.get('GITHUB_API_URL', 'https://api.github.com')

def rows():
    with open(os.path.join(RAW, 'MANIFEST.tsv'), encoding='utf-8', newline='') as f: return list(csv.DictReader(f, delimiter='\t', quoting=csv.QUOTE_NONE))

def sha(p):
    h = hashlib.sha256()
    with open(p, 'rb') as f:
        for b in iter(lambda: f.read(1 << 22), b''): h.update(b)
    return h.hexdigest()

def get(url, to=None):
    for k in range(5):
        try:
            with urllib.request.urlopen(url if isinstance(url, urllib.request.Request) else urllib.request.Request(url, headers={'User-Agent': 'tlv-atlas'}), timeout=180) as r:
                if to is None: return r.read()
                with open(to + '.part', 'wb') as f: shutil.copyfileobj(r, f, 1 << 20)
            n = r.headers.get('Content-Length')
            if n and int(n) != os.path.getsize(to + '.part'): raise OSError('the download was cut short')
            return os.replace(to + '.part', to)
        except Exception:
            if k == 4: raise
            time.sleep(3 * (k + 1))

def gis(url, to):
    """a layer of the city's ArcGIS server, page by page, saved the way pipeline/base/fetch.py saved it"""
    feats = []
    while True:
        d = json.loads(get(f'{url}&resultOffset={len(feats)}&resultRecordCount={PAGE}'))
        if 'error' in d: raise OSError(d['error'])
        feats += d['features']
        if len(d['features']) < PAGE: break
    with open(to, 'w', encoding='utf-8') as f: json.dump({'type': 'FeatureCollection', 'features': feats}, f, ensure_ascii=False)

def script(name, path, to):
    """fetch_canopy.py, crashes_fetch.py and openbus_fetch.py write to raw/ of the folder they run in, so they run in a temporary one"""
    with tempfile.TemporaryDirectory(dir=os.path.dirname(to)) as t:
        for d in ('crashes', 'openbus'): os.makedirs(os.path.join(t, 'raw', d))
        env, arg = dict(os.environ), []
        if name == 'openbus_fetch.py':
            arg = [os.path.basename(path)[:10]]
            if '_early' in path: env.update(OB_SUF='_early', OB_H0='3', OB_HRS='1.5')
        for k in range(4):
            r = subprocess.run([sys.executable, os.path.join(BASE, name), *arg], cwd=t, env=env, capture_output=True, text=True)
            if r.returncode == 0: break
            if k == 3: raise OSError(r.stderr.strip().split('\n')[-1])
            time.sleep(20 * (k + 1))
        for d, _, fs in os.walk(os.path.join(t, 'raw')):          # crashes_fetch.py brings all its files at once
            for f in fs:
                q = os.path.join(to[:-len(path)], os.path.relpath(os.path.join(d, f), os.path.join(t, 'raw')))
                if not os.path.exists(q): os.makedirs(os.path.dirname(q), exist_ok=True); os.replace(os.path.join(d, f), q)

def compare(new, old):
    """how many of the records of December are still there, once the import date that the server stamps on every record is left out"""
    try: A, B = (json.load(open(p, encoding='utf-8')) for p in (old, new))
    except (ValueError, OSError): return 'changed', ''
    if not (isinstance(A, dict) and 'features' in A): return ('same data' if A == B else 'changed'), ''
    G = [collections.Counter(json.dumps(f['geometry']) for f in D['features']) for D in (A, B)]
    A, B = (collections.Counter(json.dumps([f['geometry'], {k: v for k, v in f['properties'].items() if k != 'date_import'}], sort_keys=True) for f in D['features']) for D in (A, B))
    n = (A & B).total()
    return ('same data' if A == B else 'changed'), f'{n:,} of {A.total():,} records and {(G[0] & G[1]).total():,} shapes are the same; now {B.total():,}'

def fetch(r, to):
    os.makedirs(os.path.dirname(to), exist_ok=True); kind = r['kind']
    if kind == 'gis': gis(r['source'], to)
    elif kind == 'file': get(r['source'], to)
    elif kind == 'url':
        b = get(r['source'])
        if r['path'] == 'places.json':
            with open(to, 'w', encoding='utf-8') as f: json.dump([x['attributes'] for x in json.loads(b)['features']], f, ensure_ascii=False)
        else:
            with open(to, 'wb') as f: f.write(b)
    elif kind.startswith('script:'): script(kind[7:], r['path'], to)

def unzip(z, R):
    d = os.path.dirname(z)
    with zipfile.ZipFile(z) as f:
        for n in f.namelist():
            if n == os.path.basename(n) and n.endswith('.txt') and not os.path.exists(os.path.join(d, n)): f.extract(n, d)
    bad = [r['path'] for r in R if r['kind'].startswith('unzip:') and (not os.path.exists(os.path.join(RAW, r['path'])) or sha(os.path.join(RAW, r['path'])) != r['sha256'])]
    print('gtfs: unpacked,', 'all the files as in the manifest' if not bad else 'these differ from the manifest: ' + ', '.join(bad))

def token():
    """the repo is private, so its releases need a login: GH_TOKEN or GITHUB_TOKEN, or the one that `gh auth login` keeps"""
    t = os.environ.get('GH_TOKEN') or os.environ.get('GITHUB_TOKEN')
    if t or not shutil.which('gh'): return t
    return subprocess.run(['gh', 'auth', 'token'], capture_output=True, text=True).stdout.strip()

def asset(url, to):
    """a file of a GitHub release, by its download address"""
    m = re.fullmatch(r'https://github\.com/([^/]+/[^/]+)/releases/download/([^/]+)/([^/]+)', url); t = token()
    if not t: raise OSError('a GitHub login is needed: run `gh auth login`, or set GH_TOKEN')
    def ask(u, accept):
        q = urllib.request.Request(u, headers={'User-Agent': 'tlv-atlas', 'Accept': accept})
        q.add_unredirected_header('Authorization', 'Bearer ' + t)          # not passed on to the storage server that GitHub sends to
        return q
    with urllib.request.urlopen(ask(f'{API}/repos/{m[1]}/releases/tags/{m[2]}', 'application/vnd.github+json'), timeout=60) as r: rel = json.load(r)
    u = next((x['url'] for x in rel['assets'] if x['name'] == m[3]), None)
    if not u: raise OSError(f'the release {m[2]} has no file {m[3]}')
    get(ask(u, 'application/octet-stream'), to)

def gtfs(R, local, new):
    r = next(x for x in R if x['kind'] == 'gtfs'); z = os.path.join(RAW, r['path']); os.makedirs(os.path.dirname(z), exist_ok=True)
    if not os.path.exists(z):
        try:
            if new and not local: get(NEW_GTFS, z)
            elif local: shutil.copyfile(local, z)
            else: print('downloading', r['path'], flush=True); asset(r['source'], z)
        except OSError as e:
            sys.exit(f'gtfs: NOT downloaded ({e}). Give a copy of the feed of 18.12.2026 with --gtfs, or take the one served today with --new-gtfs. '
                     'Without it run_all.py uses the saved out_gtfs.json and out_routes.json.')
        if sha(z) != r['sha256'] and not new:
            os.remove(z); sys.exit('gtfs: the file is not the feed of 18.12.2026 (its sha256 differs), so it was not kept. --new-gtfs accepts another feed')
    print('gtfs:', 'the feed of 18.12.2026' if sha(z) == r['sha256'] else 'another feed, not the one the atlas was built on'); unzip(z, R)

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('--gtfs'); ap.add_argument('--new-gtfs', action='store_true'); ap.add_argument('--verify', action='store_true'); ap.add_argument('--all', metavar='DIR'); ap.add_argument('--only')
    a = ap.parse_args(); R = rows(); only = set(a.only.split(',')) if a.only else None; bad = 0
    if a.verify:
        for r in R:
            p = os.path.join(RAW, r['path']); s = 'missing' if not os.path.exists(p) else 'ok' if sha(p) == r['sha256'] else 'DIFFERENT'
            if s != 'ok': print(f'{s:10}{r["path"]}')
            bad += s == 'DIFFERENT' or (s == 'missing' and r['in_git'] == 'yes')
        print(len(R), 'files in the manifest,', bad, 'with a problem'); return sys.exit(1 if bad else 0)
    if a.all:
        D = os.path.abspath(a.all)
        if D == RAW: sys.exit('choose a folder other than raw/')
        for r in R:
            if r['kind'] in ('none', 'gtfs') or r['kind'].startswith('unzip:') or (only and r['path'] not in only): continue
            to = os.path.join(D, r['path'])
            try: os.path.exists(to) or fetch(r, to)             # so a run that was cut off goes on from where it stopped
            except Exception as e: print(f'{"FAILED":12}{r["path"]}  {str(e)[:120]}', flush=True); bad += 1; continue
            w, n = ('identical', '') if sha(to) == r['sha256'] else compare(to, os.path.join(RAW, r['path']))
            print(f'{w:12}{r["path"]}  {n}', flush=True)
        return sys.exit(1 if bad else 0)
    for r in R:
        p = os.path.join(RAW, r['path'])
        if r['in_git'] == 'yes' or r['kind'] == 'gtfs' or r['kind'].startswith('unzip:') or os.path.exists(p): continue
        print('downloading', r['path'], flush=True); fetch(r, p); print(r['path'], 'as in the manifest' if sha(p) == r['sha256'] else 'DIFFERENT from the manifest: the source has changed')
    gtfs(R, a.gtfs, a.new_gtfs)

if __name__ == '__main__': main()
