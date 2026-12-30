"""Section 61 (30.12.2026): the daily needs without what is not one.

core.json counted among the health-fund clinics (קופת חולים) the urgent-care centres (מוקד), a dental clinic and a head office, wrote
the fund's name twice on a few, and counted one pharmacy outside the city. This step takes them out of core.json and keeps them in
pipeline/data/pois_removed.json, from which links_v55.py moves the daily-needs component (w_dest) by the difference. Idempotent.

  python3 pipeline/pois_v61.py                 then pipeline/rebuild_lens.py
"""
import base64, json, os, re
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CORE, KEPT = os.path.join(ROOT, 'data', 'core.json'), os.path.join(ROOT, 'pipeline', 'data', 'pois_removed.json')
BIN = {'xy': (np.float32, 2), 'node': (np.int32, 1), 'off': (np.float32, 1)}
NOT = {'clinic': lambda n, a: bool(re.search('מוקד|שיניים|הנהלה', n)), 'pharmacy': lambda n, a: 'חולון' in n + ' ' + a}


def main():
    with open(CORE, encoding='utf-8') as f: C = json.load(f)
    kept = {}
    if os.path.exists(KEPT):
        with open(KEPT, encoding='utf-8') as f: kept = json.load(f)
    for kind, out in NOT.items():
        q = C['pois'][kind]; n = len(q['n'])
        drop = [i for i in range(n) if out(q['n'][i], q['a'][i] or '')]
        have = kept.setdefault(kind, [])
        arr = {k: np.frombuffer(base64.b64decode(q[k]), t).reshape(n, w) for k, (t, w) in BIN.items()}
        have += [{'n': q['n'][i], 'a': q['a'][i], 'xy': arr['xy'][i].tolist(), 'node': int(arr['node'][i, 0]), 'off': float(arr['off'][i, 0])} for i in drop]
        stay = [i for i in range(n) if i not in set(drop)]
        for k in BIN: q[k] = base64.b64encode(np.ascontiguousarray(arr[k][stay]).tobytes()).decode('ascii')
        for k in ('n', 'a', 'l', 'g'): q[k] = [q[k][i] for i in stay]
        print(kind, 'removed', len(drop), 'left', len(stay))
    q = C['pois']['clinic']; q['n'] = [re.sub(r'^(\S+) \1(?= )', r'\1', x) for x in q['n']]
    with open(CORE, 'w', encoding='utf-8') as f: json.dump(C, f, ensure_ascii=False, separators=(',', ':'))
    with open(KEPT, 'w', encoding='utf-8') as f: json.dump(kept, f, ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
