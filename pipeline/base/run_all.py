#!/usr/bin/env python3
"""Runs the first scripts in order, from raw/ to out_*.json, and compares every result.

  python3 pipeline/base/run_all.py                 the whole base run, then the comparison
  python3 pipeline/base/run_all.py --only shade    one step (or several, separated by commas)
  python3 pipeline/base/run_all.py --compare       only compare what is already in build/base

It works in build/base/ (not in git) and never writes to data/ or to raw/out/. The scripts expect raw/, gtfs/ and scripts/ in the folder they run in, so
links to them are made there. raw/canopy.geojson and the GTFS are not in git: `python3 raw/fetch_all.py` first. Without the GTFS of 18.12.2026 the two steps
that read it are skipped and their saved results are taken from raw/out/."""
import argparse, hashlib, os, shutil, subprocess, sys, time
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE)); W = os.path.join(ROOT, 'build', 'base')
STEPS = [  # step, what it writes
    ('process', ['core', 'stats']), ('shade', ['shade']), ('process2', []), ('hand_patches extra', ['extra']), ('gtfs', ['gtfs']), ('process3', ['more']), ('process4', []), ('hand_patches v3', []), ('edge_types', ['v3']),
    ('gtfs2', ['routes']), ('labels_prep', ['lbl']), ('openbus_proc', []), ('hand_patches obus', ['obus']), ('basemap', ['base']), ('context', ['ctx']), ('lenses', ['lens', 'fut', 'int']),
    ('networks', ['net']), ('connectors', []), ('water_parks', ['conn']), ('street_names', ['names'])]
GTFS = {'gtfs', 'gtfs2'}
ENV = {**os.environ, 'PYTHONHASHSEED': '0', 'WEAK_CAP': os.environ.get('WEAK_CAP', '0')}      # out_lens.json was saved with the cap off; WEAK_CAP=15 gives out_lens_cap15.json.
                                        # networks.py lists weak links of equal length in the order of a Python set; the fixed seed makes one run equal to the next
sha = lambda p: hashlib.sha256(open(p, 'rb').read()).hexdigest() if os.path.exists(p) else None

def link(src, name):
    p = os.path.join(W, name)
    if os.path.islink(p): os.unlink(p)
    os.symlink(src, p)

def prepare():
    os.makedirs(W, exist_ok=True)
    link(os.path.join(ROOT, 'raw'), 'raw'); link(HERE, 'scripts')
    g = os.path.join(ROOT, 'raw', 'gtfs'); have = os.path.exists(os.path.join(g, 'stop_times.txt'))
    if have: link(g, 'gtfs')
    shutil.copy(os.path.join(ROOT, 'raw', 'out', 'out_parks_extra.json'), W)      # chosen by hand on 20.12.2026: an input, no script writes it
    return have

def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--only'); ap.add_argument('--compare', action='store_true'); a = ap.parse_args()
    have = prepare(); only = set(a.only.split(',')) if a.only else None
    if not a.compare:
        if not os.path.exists(os.path.join(ROOT, 'raw', 'canopy.geojson')): sys.exit('raw/canopy.geojson is missing: python3 raw/fetch_all.py')
        for s, outs in STEPS:
            if only and s not in only: continue
            if s in GTFS and not have:
                for o in outs: shutil.copy(os.path.join(ROOT, 'raw', 'out', f'out_{o}.json'), W)
                print(f'{s:19} skipped, no GTFS here: its saved result is used', flush=True); continue
            t = time.time(); f, *arg = s.split(); r = subprocess.run([sys.executable, f'scripts/{f}.py', *arg], cwd=W, capture_output=True, text=True, env=ENV)
            open(os.path.join(W, s.replace(' ', '_') + '.log'), 'w').write(r.stdout + r.stderr)
            print(f'{s:19} {"ok" if r.returncode == 0 else "FAILED"} {time.time() - t:6.0f} s', flush=True)
            if r.returncode: sys.exit(r.stderr[-1500:])
    print(f'\n{"file":12}{"= raw/out":>12}{"= data/":>12}')
    for o in [o for _, outs in STEPS for o in outs]:
        h = sha(os.path.join(W, f'out_{o}.json')); d = sha(os.path.join(ROOT, 'data', f'{o}.json'))
        print(f'{o:12}{"yes" if h and h == sha(os.path.join(ROOT, "raw", "out", f"out_{o}.json")) else "no":>12}{"-" if d is None else "yes" if h == d else "no":>12}')

if __name__ == '__main__': main()
