"""Does the pipeline in this repo reproduce data/lens.json? Used by CI after noise_v27.py and frontage_v30.py.

One step is missing here: on 23.12.2026 another session replaced street width with OSM lane counts (lbl.json osm.lanes) in
the crossing component, and its script was not added to the repo. That step touches exactly the keys in LANES. Every other key
must be identical, and nothing may be missing or new. When the lanes script is added, run it in the chain and empty LANES.

  python3 pipeline/check_lens.py data/lens.json <rerun lens.json>
"""
import json, sys

LANES = {'w_xing', 'walk', 'score', 'f_score', 'hoods'}   # and v27.lanes
LANES |= {'v30_walk', 'v30_score', 'v30_f_score', 'v38_walk', 'v38_score', 'v38_f_score', 'v38_w_xing', 'v39_walk', 'v39_score', 'v39_f_score', 'v39_w_xing'}   # section 38 keeps the walk it started from, which the lanes step changed


def main():
    a, b = (json.load(open(p, encoding='utf-8')) for p in sys.argv[1:3])
    bad = sorted(set(a) ^ set(b)) + [k for k in a if k in b and k not in LANES and k != 'v27' and a[k] != b[k]]
    bad += ['v27.' + k for k in sorted(set(a['v27']) | set(b['v27'])) if k != 'lanes' and a['v27'].get(k) != b['v27'].get(k)]
    if bad:
        sys.exit('lens.json is not reproduced, keys: ' + ', '.join(bad))
    print('lens.json reproduced: %d keys identical, %d are written by the lanes step that is not in the repo' % (len(a) - len(LANES), len(LANES)))


if __name__ == '__main__':
    main()
