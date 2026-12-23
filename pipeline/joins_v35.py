"""Section 35 (23.12.2026): joins that the city's street layer misses near rail stations, for the ways that the cards show.

joins_seen.json lists them by coordinates, each seen in the city's aerial photo. This step finds their nodes and writes conn.json
`join`: [[node, node, metres, street], ...]. A join longer than 20 m crosses a road (`street` when the photo shows which one), and the
page counts it as a crossing.

  python3 -I pipeline/joins_v35.py [--data data] [--out data/conn.json]
"""
import argparse, base64, json, os
import numpy as np

if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('--data', default='data'); ap.add_argument('--out', default='data/conn.json'); o = ap.parse_args()
    load = lambda p: json.load(open(p, encoding='utf-8'))
    core = load(os.path.join(o.data, 'core.json')); names = core['snames']
    N = np.frombuffer(base64.b64decode(core['nodes']), np.float32).reshape(-1, 2).astype(float)
    conn = load(os.path.join(o.data, 'conn.json')); seen = load(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'joins_seen.json'))['joins']; out = []
    for z in seen:
        at = []
        for p in (z['a'], z['b']):
            d = np.hypot(*(N - p).T); near = [int(i) for i in np.where(d <= d.min() + .11)[0] if int(i) not in at]
            assert near and d[near[0]] < .5, z
            at.append(near[0])
        out.append([*at, round(float(max(.1, np.hypot(*(N[at[0]] - N[at[1]])))), 1), *([names.index(z['cross'])] if 'cross' in z else [])])
    conn['join'] = out
    json.dump(conn, open(o.out, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':')); print('joins', len(out), out)
