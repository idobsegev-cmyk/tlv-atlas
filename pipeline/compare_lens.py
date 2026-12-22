"""Before/after table for an index change: length-weighted means per street, and combined-score deciles.
Usage: python3 pipeline/compare_lens.py BEFORE.json AFTER.json"""
import base64, json, os, sys
import numpy as np
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
STREETS = [('לוי אשכול', 'לוי אשכול'), ('נמיר', 'דרך נמיר'), ('בגין', 'דרך בגין'), ('אבן גבירול', 'אבן גבירול'),
           ('רוטשילד', 'שדרות רוטשילד'), ('דיזנגוף', 'דיזנגוף')]
def u8(s):
    a = np.frombuffer(base64.b64decode(s), np.uint8).astype(float); a[a == 255] = np.nan; return a
C = json.load(open(os.path.join(ROOT, 'data/core.json'), encoding='utf-8'))
ew = np.frombuffer(base64.b64decode(C['ew']), np.float32).astype(float)
es = np.frombuffer(base64.b64decode(C['e_street']), np.uint16)
names = C['snames']
B, A = (json.load(open(p, encoding='utf-8')) for p in sys.argv[1:3])
def mean(Z, k, sel):
    if k not in Z: return None
    v = u8(Z[k])[sel]; w = ew[sel]; ok = ~np.isnan(v)
    return float((v[ok] * w[ok]).sum() / w[ok].sum()) if ok.any() else None
f = lambda x: '—' if x is None else f'{x:.0f}'
rows = []
for label, nm in STREETS:
    sel = es == names.index(nm)
    r = {'street': label, 'km': round(float(ew[sel].sum()) / 1000, 1)}
    for k in ['score', 'walk', 'transit', 'f_transit', 'f_score']:
        r[k] = (mean(B, k, sel), mean(A, k, sel))
    for k in ['w_xing', 'w_lot', 't_rapid']: r[k] = mean(A, k, sel)
    xing = u8(A['w_xing'])[sel] if 'w_xing' in A else None
    r['weak_share'] = float(ew[sel][xing < 30].sum() / ew[sel].sum()) if xing is not None else None
    rows.append(r)
print('| רחוב | ק״מ | משולב לפני → אחרי | הליכה | תחב״צ | תחב״צ 2031 | חציית הרחוב | חצייה מתחת ל-30 |')
print('|---|---|---|---|---|---|---|---|')
for r in rows:
    t = lambda k: f(r[k][0]) + ' → ' + f(r[k][1])
    print(f"| {r['street']} | {r['km']} | {t('score')} | {t('walk')} | {t('transit')} | {t('f_transit')} | {f(r['w_xing'])} | {r['weak_share']*100:.0f}% |")
def dec_(Z, k='score'):
    v = u8(Z[k]); ok = ~np.isnan(v); vv, ww = v[ok], ew[ok]; o = np.argsort(vv); cw = np.cumsum(ww[o]) / ww.sum()
    return [float(vv[o][np.searchsorted(cw, q)]) for q in np.arange(0.1, 1.0, 0.1)]
def below(Z, t, k='score'):
    v = u8(Z[k]); ok = ~np.isnan(v); return float(ew[ok][v[ok] < t].sum() / ew[ok].sum() * 100)
print('\nעשירוני המשולב (לפי אורך), לפני:', ' '.join(f'{x:.0f}' for x in dec_(B)))
print('עשירוני המשולב (לפי אורך), אחרי:', ' '.join(f'{x:.0f}' for x in dec_(A)))
print(f'מתחת ל-40: {below(B,40):.1f}% → {below(A,40):.1f}%   ממוצע עיר: {mean(B,"score",slice(None)):.1f} → {mean(A,"score",slice(None)):.1f}')
print(f'הליכה ממוצע: {mean(B,"walk",slice(None)):.1f} → {mean(A,"walk",slice(None)):.1f}   תחב״צ: {mean(B,"transit",slice(None)):.1f} → {mean(A,"transit",slice(None)):.1f}   תחב״צ 2031: {mean(B,"f_transit",slice(None)):.1f} → {mean(A,"f_transit",slice(None)):.1f}')
json.dump(rows, open('/tmp/compare_rows.json', 'w'), ensure_ascii=False)
