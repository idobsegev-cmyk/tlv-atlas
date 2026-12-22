"""Walking neighbourhood connections (int.json: nwalk and its part of ncov) after an index change, section-20 method.

streets_v20.py ranks them from the lens it is given, but it also rewrites that lens from its own section-19 baseline,
so it cannot be run on data/lens.json directly. This wrapper runs it on a temporary copy of the repo's data where the
baselines are the current values and the street class is the one the index uses now, and takes only the walking
proposals. The cycling ones stay as they were: a street the new class calls quiet and wide enough counts there as
already rideable both ways, so a rerun would drop 16 contraflow openings that still need a sign on the street.

  python3 pipeline/proposals_v27.py [--out data/int.json]"""
import argparse, json, os, shutil, subprocess, sys, tempfile
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from lens_v18 import ROOT, dec, u8, enc_u8


def classes(Z, V3, MO):
    """quiet two-way 1.0, car-free 0.83, quiet one-way 0.33, medium 0.5, busy 0 (the codes streets_v20 reads)."""
    c = dec(Z['bclass'], np.uint8); ow = (dec(V3['edge_type'], np.uint8) & 8) > 0
    return np.select([c == 3, c == 2, c == 1, ow], [0.83, 0.0, 0.5, 0.33], 1.0)


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--out', default=os.path.join(ROOT, 'data', 'int.json')); a = ap.parse_args()
    t = tempfile.mkdtemp(); shutil.copytree(os.path.join(ROOT, 'pipeline'), os.path.join(t, 'pipeline')); shutil.copytree(os.path.join(ROOT, 'data'), os.path.join(t, 'data'))
    L = lambda k: json.load(open(os.path.join(t, 'data', k + '.json'), encoding='utf-8'))
    Z = L('lens'); cl = classes(Z, L('v3'), L('more'))
    for k in ('bike', 'f_bike', 'b_street', 'f_b_street', 'score', 'f_score'): Z['v19_' + k] = Z[k]
    Z['v18_b_street'] = enc_u8(cl)
    json.dump(Z, open(os.path.join(t, 'data', 'lens.json'), 'w', encoding='utf-8'))
    r = subprocess.run([sys.executable, os.path.join(t, 'pipeline', 'streets_v20.py')], capture_output=True, text=True, check=True)
    I = json.load(open(os.path.join(ROOT, 'data', 'int.json'), encoding='utf-8')); N = L('int')
    I['nwalk'] = N['nwalk']; I['ncov'].update({k: v for k, v in N['ncov'].items() if k.startswith('walk')})
    json.dump(I, open(a.out, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    rep = json.loads(r.stdout); print(json.dumps({k: rep[k] for k in ('walk_runs', 'ncov', 'nwalk_top10')}, ensure_ascii=False, indent=0))
    shutil.rmtree(t)


if __name__ == '__main__': main()
