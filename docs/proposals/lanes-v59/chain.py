"""python3 chain.py <repo copy> <lanes.json> <out lens.json>: noise_v27 (with lanes) ... urban_v58, on the copy"""
import json, os, subprocess, sys, shutil
repo, lf, out = map(os.path.abspath, sys.argv[1:4])
w = out + '.work'; os.makedirs(w, exist_ok=True)
shutil.copy(repo + '/data/v3.json', w + '/v3.orig')
def run(script, *a):
    subprocess.run([sys.executable, repo + '/pipeline/' + script, *a], check=True, stdout=subprocess.DEVNULL, env=dict(os.environ, LANES_FILE=lf))
def drop(p, keys):
    Z = json.load(open(p))
    if 'v38_walk' in keys:   # crossing_v39 ran before the crosswalks of section 40: give it the spacing it saw
        Z['w_cross'], Z['block_m'] = Z['v39_w_cross'], Z['v39_block_m']
    if 'v39_walk' in keys:   # crosswalks_v40 captures again; its own spacing is still the one before it
        keys = ['v39_walk', 'v39_score', 'v39_f_score', 'v39_w_xing', 'v39_w_cross', 'v39_block_m']
    [Z.pop(k, None) for k in keys]; json.dump(Z, open(p, 'w'), ensure_ascii=False, separators=(',', ':'))
# undo the later steps first (as CI does), so each re-captures what it replaces
if os.path.exists(repo + '/data/lens.stored.json'): shutil.copy(repo + '/data/lens.stored.json', repo + '/data/lens.json')
shutil.copy(repo + '/data/lens.json', repo + '/data/lens.stored.json')
src = repo + '/data/lens.json'
for script in ('urban_v58.py', 'noise_v57.py', 'links_v55.py', 'parkline_v44.py'):
    run(script, '--undo', '--lens', src, '--out', w + '/undo.json'); src = w + '/undo.json'
shutil.copy(src, repo + '/data/lens.json')
prev = w + '/27.json'; run('noise_v27.py', '--out', prev)
for script, keys in (('frontage_v30.py', []), ('sidewalk_v31.py', ['v30_walk', 'v30_score', 'v30_f_score']),
                     ('crossing_v39.py', ['v38_walk', 'v38_score', 'v38_f_score', 'v38_w_xing']),
                     ('crosswalks_v40.py', ['v39_walk', 'v39_score', 'v39_f_score', 'v39_w_xing']),
                     ('parkline_v44.py', []), ('links_v55.py', []), ('noise_v57.py', []), ('urban_v58.py', [])):
    drop(prev, keys); nxt = w + '/' + script.split('.')[0] + '.json'; run(script, '--lens', prev, '--out', nxt); prev = nxt
shutil.copy(prev, out)
shutil.copy(repo + '/data/lens.stored.json', repo + '/data/lens.json')
