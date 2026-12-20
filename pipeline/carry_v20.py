"""Carry a new section-20 run into the current chain (sections 22-24) without rerunning 22-23.
Usage: python3 pipeline/carry_v20.py OLD_V20_LENS NEW_V20_LENS NEW_V20_INT REPO
- v22/v23 do not touch bike on edges without a path that are not renovated, so the new section-20 bike values
  for edges whose value changed are written into the v22_* baselines that section 24 starts from.
- curb keys (cf, cf_free, park, park_src, park_net, v20) are replaced; int.json gets nbike/nwalk/ncov only."""
import sys, json, base64, numpy as np
old, new, newint, repo = sys.argv[1:5]
O = json.load(open(old)); N = json.load(open(new)); Z = json.load(open(repo + '/data/lens.json'))
d = lambda s: np.frombuffer(base64.b64decode(s), np.uint8)
stale = d(Z['stale']) > 0
changed = {}
for k in ('bike', 'f_bike', 'b_street', 'f_b_street'):
    a, b = d(O[k]), d(N[k]); m = (a != b)
    assert not (m & stale).any(), k
    base = d(Z['v22_' + k]).copy()
    # the v22 baseline must equal the old section-20 value on every edge we touch
    assert (base[m] == a[m]).all(), (k, int((base[m] != a[m]).sum()))
    base[m] = b[m]; Z['v22_' + k] = base64.b64encode(base.tobytes()).decode('ascii'); changed[k] = int(m.sum())
for k in ('cf', 'cf_free', 'park', 'park_src', 'park_net', 'v20'):
    Z[k] = N[k]
json.dump(Z, open(repo + '/data/lens.json', 'w'), ensure_ascii=False, separators=(',', ':'))
I = json.load(open(repo + '/data/int.json')); NI = json.load(open(newint))
for k in ('nbike', 'nwalk', 'ncov'): I[k] = NI[k]
json.dump(I, open(repo + '/data/int.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print(json.dumps(changed))
