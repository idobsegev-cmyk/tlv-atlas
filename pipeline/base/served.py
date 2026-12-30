#!/usr/bin/env python3
"""From out_*.json to the files of data/ as they were first served with one name per street (commit c1d3baa, 22.12.2026), then compares with data/ of today.

  python3 pipeline/base/served.py          after run_all.py; writes only to build/served/

Three steps: networks.py again, on the scores with the noise of traffic counts (lens.json of c1d3baa); pipeline/buses_v28.py (buses that the feed draws on the Herbert Samuel promenade go back to the road; changes more and obus) and names_unify.py
(one name and one set of quote marks in 13 files). buses_v28 checks itself against the lens.json it was written on, so that one is read from git (175313d).
net.json cannot come out byte for byte: networks.py goes over a Python set of street names (line 771), so weak links of equal length come out in another order on
every run, and the list is cut at a fixed length. "ties" in the table means: equal once links of equal length are allowed to change places."""
import hashlib, json, os, shutil, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE)); B = os.path.join(ROOT, 'build', 'base'); W = os.path.join(ROOT, 'build', 'served')
FILES = 'core int net conn extra lbl more routes v3 obus fut base ctx shade'.split()
sha = lambda b: hashlib.sha256(b).hexdigest()
git = lambda ref: subprocess.run(['git', 'show', ref], cwd=ROOT, capture_output=True, check=True).stdout
rd = lambda p: open(p, 'rb').read()

def ties(a, b):
    """the same content, except for which of the weak links of equal length were listed, and in what order"""
    if type(a) is not type(b): return False
    if isinstance(a, dict):
        return a.keys() == b.keys() and all([r[1] for r in a[k]] == [r[1] for r in b[k]] and {str(r) for r in a[k] if r[1] > a[k][-1][1]} == {str(r) for r in b[k] if r[1] > b[k][-1][1]}
                                            if k == 'weak' and isinstance(a[k], list) and a[k] and b[k] else ties(a[k], b[k]) for k in a)
    if isinstance(a, list): return len(a) == len(b) and all(map(ties, a, b))
    return a == b

def main():
    shutil.rmtree(W, ignore_errors=True)
    for d in ('data', 'pipeline', 'scripts'): os.makedirs(os.path.join(W, d))
    for k in FILES: shutil.copy(os.path.join(B, f'out_{k}.json'), os.path.join(W, 'data', f'{k}.json'))
    for k in ('names', 'core'): shutil.copy(os.path.join(B, f'out_{k}.json'), W)
    open(os.path.join(W, 'data', 'lens.json'), 'wb').write(git('175313d:data/lens.json'))
    os.symlink(os.path.join(ROOT, 'raw'), os.path.join(W, 'raw'))
    for f in ('buses_v28.py', 'lens_v18.py'): shutil.copy(os.path.join(ROOT, 'pipeline', f), os.path.join(W, 'pipeline'))
    for f in ('names_unify.py', 'street_names.py'): shutil.copy(os.path.join(HERE, f), os.path.join(W, 'scripts'))
    for f in sorted(os.listdir(B)):
        if f.startswith('out_') and f.endswith('.json'): shutil.copy(os.path.join(B, f), W)
    open(os.path.join(W, 'out_lens.json'), 'wb').write(git('c1d3baa:data/lens.json')); shutil.copy(os.path.join(HERE, 'networks.py'), os.path.join(W, 'scripts'))
    for c in ([sys.executable, 'scripts/networks.py'], [sys.executable, 'pipeline/buses_v28.py'], [sys.executable, '-c', "import sys; sys.path.insert(0, 'scripts'); from names_unify import run; run('data')"]):
        r = subprocess.run(c, cwd=W, capture_output=True, text=True)
        if r.returncode: sys.exit(r.stdout[-500:] + r.stderr[-1500:])
        if 'networks' in c[1]: shutil.copy(os.path.join(W, 'out_net.json'), os.path.join(W, 'data', 'net.json'))
    print(f'{"file":10}{"= c1d3baa":>12}{"= data/ today":>16}')
    for k in FILES:
        h = rd(os.path.join(W, 'data', f'{k}.json'))
        say = lambda o: 'yes' if h == o else 'ties' if k == 'net' and ties(json.loads(h), json.loads(o)) else 'no'
        print(f'{k:10}{say(git(f"c1d3baa:data/{k}.json")):>12}{say(rd(os.path.join(ROOT, "data", f"{k}.json"))):>16}')

if __name__ == '__main__': main()
