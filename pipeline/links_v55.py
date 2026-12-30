"""Section 55 (24.12.2026): the missing links in the walking score.

Ido, 24.12 12:25, on the before/after of section 44 (docs/links-before-after.md): "להכניס". The walking times that the cards show
already go over these links (web/src/230-way-to.js adds conn.json `join` and the footbridges to the network). The score did not:
its daily-needs component (w_dest) and the walk to a rail station (t_rapid) were computed on core.json alone. This step adds to the
network the 22 joins near stations (seen in the city's aerial photo of 2022) and the Yehudit footbridge, the only footbridge of the
table that shortens a walk by a whole minute, and moves only what those distances feed:
  dest_min   the mean walk to the 7 daily needs. The original script is not in the repo; this one reproduces it (r = 0.999,
             median error 0.06 min), so the stored value moves by the difference between the two networks, and only down
  w_dest     5 min = 100, 20 min = 0, moved by the same difference
  rail_m     the walk to a rail or LRT station, today and 2031, as lens_v18 measures it (nearer end, network up to 3 km), with the links
  t_rapid    500 m = 100, 1,000 m = 0, from rail_m
  walk, transit, f_transit, score, f_score   moved by what the components above add, with each lens's own weights and rules
Park HaMesila (section 44) keeps its own score. Run after parkline_v44 and before noise_v57 (whose --undo comes first). Keeps what it replaced under v54, and can be run again on its own output.
usage: python3 pipeline/links_v55.py [--lens A --out B] [--undo] [--report docs/links-score-v55.md]
Needs numpy.
"""
import argparse, base64, heapq, json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lens_v18 import ROOT, load, dec, u8, enc_u8, wmean, lin, W_WALK_OLD, W_XING, W_LOT, PED_FLOOR, WEAK_XING, W_TRANSIT, W_TRANSIT_BUSY, BUSY_BPH, RAPID_M
from width_v22 import stretches, R, CAP
from parkline_v44 import LINE

W_SW = 10.0
BRIDGES = ['גשר יהודית']          # name starts with this (conn.json ways): the one footbridge that shortens a walk by a minute
NEEDS = ['food', 'pharmacy', 'clinic', 'kinder', 'school', 'park', 'cafe']
KEYS = ['dest_min', 'w_dest', 'rail_m', 'f_rail_m', 't_rapid', 'f_t_rapid', 'walk', 'transit', 'f_transit', 'score', 'f_score']
enc = lambda a: base64.b64encode(a.tobytes()).decode('ascii')


def links(C, conn, N):
    out = [(int(j[0]), int(j[1]), float(j[2]), 'join') for j in conn['join']]
    W = conn['ways']; cnt = dec(W['cnt'], np.uint16).tolist(); xy = dec(W['xy'], np.int16).reshape(-1, 2).astype(float); i0 = 0
    def near(p):
        d = np.hypot(N[:, 0] - p[0], N[:, 1] - p[1]); i = int(d.argmin()); return float(d[i]), i
    for j, c in enumerate(cnt):
        a = xy[i0:i0 + c]; i0 += c
        if W['k'][j] not in (2, 3) or not any((W['n'][j] or '').startswith(b) for b in BRIDGES): continue
        (da, na), (db, nb) = near(a[0]), near(a[-1])
        if da <= 60 and db <= 60 and na != nb: out.append((int(na), int(nb), float(W['len'][j]) + da + db, W['n'][j]))
    return out


def main():
    f = os.path.join(ROOT, 'data', 'lens.json'); ap = argparse.ArgumentParser()
    ap.add_argument('--lens', default=f); ap.add_argument('--out', default=f); ap.add_argument('--undo', action='store_true'); ap.add_argument('--report')
    a = ap.parse_args()
    Z = json.load(open(a.lens, encoding='utf-8')); C, V3, MO = load('core'), load('v3', now=True), load('more')
    conn = json.load(open(os.path.join(ROOT, 'data', 'conn.json'), encoding='utf-8'))
    if 'v54' not in Z: Z['v54'] = {k: Z[k] for k in KEYS}
    for k in KEYS: Z[k] = Z['v54'][k]
    if a.undo:
        Z.pop('v54'); Z.pop('v55', None)
        json.dump(Z, open(a.out, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':')); print('undone'); return

    N = dec(C['nodes'], np.float32).reshape(-1, 2).astype(float); E = dec(C['edges'], np.int32).reshape(-1, 2); ew = dec(C['ew'], np.float32).astype(float)
    n, m, speed = len(N), len(ew), float(C['walk'])
    L = links(C, conn, N)

    def adjacency(extra):
        adj = [[] for _ in range(n)]
        for (u, v), w in zip(E.tolist(), ew.tolist()): adj[u].append((v, w)); adj[v].append((u, w))
        for u, v, w, _ in extra: adj[u].append((v, w)); adj[v].append((u, w))
        return adj
    ADJ = {}
    def reach(extra, src, off, lim):
        adj = ADJ.setdefault(len(extra), adjacency(extra)); dist = np.full(n, np.inf); pq = []
        for s_, o in zip(src.tolist(), off.tolist()):
            if 0 <= s_ < n and o + 1e-3 < dist[s_]: dist[s_] = o + 1e-3; pq.append((o + 1e-3, s_))
        heapq.heapify(pq)
        while pq:
            d, u = heapq.heappop(pq)
            if d > dist[u]: continue
            for v, w in adj[u]:
                nd = d + w
                if nd < dist[v] and nd <= lim: dist[v] = nd; heapq.heappush(pq, (nd, v))
        return np.minimum(dist[E[:, 0]], dist[E[:, 1]])

    # ---- daily needs: the mean of the 7 walks, minutes, on both networks
    with open(os.path.join(ROOT, 'pipeline', 'data', 'pois_removed.json'), encoding='utf-8') as q_: gone = json.load(q_)   # section 61

    def needs(extra, more={}):
        t = []
        for k in NEEDS:
            src = dec(C['pois'][k]['node'], np.int32); off = dec(C['pois'][k]['off'], np.float32).astype(float)
            x = more.get(k, [])
            src = np.concatenate([src, np.array([o['node'] for o in x], np.int32)]); off = np.concatenate([off, [o['off'] for o in x]])
            t.append(reach(extra, src, off, 8000) / speed)
        return np.mean(t, axis=0)
    m0, m1 = needs([]), needs(L)
    gain = np.where(np.isfinite(m0) & np.isfinite(m1), np.minimum(0, m1 - m0), 0)
    # section 61: the stored mean was measured with places that are not daily needs; taking them out can only lengthen the walk
    was = needs([], gone); lost = np.where(np.isfinite(m0) & np.isfinite(was), np.maximum(0, m0 - was), 0)
    stored = dec(Z['dest_min'], np.uint16).astype(float) / 10
    dm0 = stored; dm1 = np.maximum(0, dm0 + lost + gain)
    wd0 = u8(Z['w_dest']); wd1 = np.where(np.isnan(wd0), wd0, np.clip(wd0 + lin(dm1, 5, 20) - lin(dm0, 5, 20), 0, 1))

    # ---- rail: as lens_v18 (no offsets, nearer end, up to 3 km)
    def rail(key, extra):
        src = dec(C['pois'][key]['node'], np.int32); return reach(extra, src, np.zeros(len(src)), 3000)
    def rm(x): return np.minimum(np.nan_to_num(x, nan=65000, posinf=65000), 65000).astype(np.uint16)
    r0, f0 = dec(Z['rail_m'], np.uint16), dec(Z['f_rail_m'], np.uint16)
    def moved_rail(key, stored):
        b, w = rm(rail(key, [])).astype(float), rm(rail(key, L)).astype(float)
        d = np.where((b < 65000) & (w < b), w - b, 0); d = np.where((b >= 65000) & (w < 65000) & (stored >= 65000), w - 65000, d)   # newly within 3 km
        print(key, 'base reproduces the stored value on %.1f%% of edges' % (100 * np.mean(b == stored)))
        return np.clip(stored + d, 0, 65000).astype(np.uint16)
    r1, f1 = moved_rail('rail_now', r0), moved_rail('rail_future', f0)
    rap0, rap1 = u8(Z['t_rapid']), lin(np.where(r1 >= 65000, np.inf, r1.astype(float)), *RAPID_M)
    frap0, frap1 = u8(Z['f_t_rapid']), lin(np.where(f1 >= 65000, np.inf, f1.astype(float)), *RAPID_M)
    rap1 = np.where(r1 == r0, rap0, rap1); frap1 = np.where(f1 == f0, frap0, frap1)

    # ---- walking lens, as section 40 combines it
    et = dec(V3['edge_type'], np.uint8); free = (dec(V3['edge_ped'], np.uint8) > 0) | ((et & 4) > 0)
    W = {k: float(v) for k, v in W_WALK_OLD.items() if k != 'noise'}; W.update(xing=float(W_XING), lot=float(W_LOT), sw=W_SW)
    c = {k: u8(Z['w_' + k]) for k in W}
    def lens(dest):
        cc = dict(c, dest=dest); al = wmean([(cc[k], W[k]) for k in W])[0]; no = wmean([(cc[k], W[k]) for k in W if k != 'front'])[0]
        v = np.where(((et & 1) > 0) | (al >= no), al, no); return np.where(free, np.maximum(v, PED_FLOOR), v)
    walk0 = u8(Z['walk']); walk1 = np.where(np.isnan(walk0), walk0, np.clip(walk0 + np.nan_to_num(lens(wd1) - lens(wd0)), 0, 1))

    # ---- transit lens, as lens_v18
    busy = dec(MO['gtfs']['edge_peak'], np.uint16) / 2.0 >= BUSY_BPH; g = lambda k: u8(Z[k])
    def transit(pre, rap):
        parts = {'freq': g(pre + 't_freq'), 'acc': g(pre + 't_acc'), 'speed': g('t_speed'), 'pri': g('t_pri'), 'rapid': rap}
        return wmean([(parts[k], np.where(busy, W_TRANSIT_BUSY[k], W_TRANSIT[k]).astype(float)) for k in parts])[0]
    tr0, ftr0 = u8(Z['transit']), u8(Z['f_transit'])
    tr1 = np.where(np.isnan(tr0), tr0, np.clip(tr0 + np.nan_to_num(transit('', rap1) - transit('', rap0)), 0, 1))
    ftr1 = np.where(np.isnan(ftr0), ftr0, np.clip(ftr0 + np.nan_to_num(transit('f_', frap1) - transit('f_', frap0)), 0, 1))

    # ---- combined, with the weak-link rule of section 40
    ES = dec(C['e_street'], np.uint16); mid = (N[E[:, 0]] + N[E[:, 1]]) / 2; ST = stretches(ES, mid, R); xing = u8(Z['w_xing'])
    def avg(v, i):
        ok = ~np.isnan(v[i]); return (v[i][ok] * ew[i][ok]).sum() / ew[i][ok].sum() if ok.any() else np.nan
    park = np.isin(ES, [i for i, nm in enumerate(C['snames']) if nm in LINE])
    moved = ~park & ((np.abs(np.nan_to_num(walk1 - walk0)) >= .005) | (np.abs(np.nan_to_num(tr1 - tr0)) >= .005) | (np.abs(np.nan_to_num(ftr1 - ftr0)) >= .005))
    xs = np.full(m, np.nan); xs[moved] = [avg(xing, ST[i]) for i in np.nonzero(moved)[0]]
    def comb(w, b, t):
        s = (w + b + t) / 3.0; return np.where(xs < WEAK_XING, np.minimum(s, xs + CAP), s)
    bike, fbike = u8(Z['bike']), u8(Z['f_bike'])
    sc0, fsc0 = u8(Z['score']), u8(Z['f_score'])
    sc1 = np.clip(sc0 + np.nan_to_num(comb(walk1, bike, tr1) - comb(walk0, bike, tr0)), 0, 1)
    fsc1 = np.clip(fsc0 + np.nan_to_num(comb(walk1, fbike, ftr1) - comb(walk0, fbike, ftr0)), 0, 1)

    keep = lambda new, old: np.where(moved, new, old)
    changed = (gain < 0) | (lost > 0)
    Z['dest_min'] = enc(np.where(changed, np.round(dm1 * 10), np.round(dm0 * 10)).astype(np.uint16))
    Z['w_dest'] = enc_u8(np.where(changed, wd1, wd0))
    Z['rail_m'], Z['f_rail_m'] = enc(r1), enc(f1)
    Z['t_rapid'], Z['f_t_rapid'] = enc_u8(rap1), enc_u8(frap1)
    for k, new, old in (('walk', walk1, walk0), ('transit', tr1, tr0), ('f_transit', ftr1, ftr0), ('score', sc1, sc0), ('f_score', fsc1, fsc0)):
        o = dec(Z[k], np.uint8).copy(); nw = dec(enc_u8(new), np.uint8); o[moved] = nw[moved]; Z[k] = enc(o)
    Z['v55'] = {'joins': len(conn['join']), 'bridges': [l[3] for l in L if l[3] != 'join']}
    json.dump(Z, open(a.out, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

    # ---- before and after
    after = {k: u8(Z[k]) for k in ('walk', 'transit', 'score', 'f_score')}; before = {'walk': walk0, 'transit': tr0, 'score': sc0, 'f_score': fsc0}
    def mean(v, ix=None):
        ix = np.ones(m, bool) if ix is None else ix; ok = ix & ~np.isnan(v); return float((v[ok] * ew[ok]).sum() / ew[ok].sum()) * 100
    print(json.dumps({'links': len(L), 'edges_moved': int(moved.sum()), 'km_moved': round(float(ew[moved].sum()) / 1000, 1),
                      'city': {k: [round(mean(before[k]), 2), round(mean(after[k]), 2)] for k in before}}, ensure_ascii=False))
    if a.report:
        rep(a.report, C, ES, ew, moved, before, after, mean, dm0, dm1, r0, r1, L, conn)


def rep(path, C, ES, ew, moved, before, after, mean, dm0, dm1, r0, r1, L, conn):
    names = C['snames']; E = dec(C['edges'], np.int32).reshape(-1, 2); ahood = None
    nh = dec(load('extra')['node_hood'], np.uint8) if 'node_hood' in load('extra') else None
    hoods = C['hoods']; out = []
    out += ['# לפני ואחרי: החיבורים החסרים בציון ההליכה (סעיף 55)', '',
            'עידו, 24.12 12:25: "להכניס". לרשת של הציון נוספו %d החיבורים ליד תחנות שנראים בתצלום האוויר וגשר יהודית. '
            'זמני ההליכה בכרטיסים כבר עברו בהם; עכשיו גם הציון. זזים רק רכיב "יעדים יומיים" (ההליכה ל-7 הצרכים) והמרחק לתחנת רכבת או רק״ל.' % len(conn['join']), '',
            '| | לפני | אחרי |', '|---|---|---|']
    lbl = {'score': 'ציון משולב היום', 'f_score': 'ציון משולב 2031', 'walk': 'הליכה', 'transit': 'תחבורה ציבורית'}
    for k in ('score', 'f_score', 'walk', 'transit'): out.append('| העיר: %s | %.2f | %.2f |' % (lbl[k], mean(before[k]), mean(after[k])))
    out += ['', 'קטעי רחוב שזזו: %d (%.1f ק״מ מתוך %.0f).' % (moved.sum(), ew[moved].sum() / 1000, ew.sum() / 1000), '']
    # per street (named), length-weighted, only streets that moved by half a point or more on any lens
    eh = nh[E[:, 0]] if nh is not None else None
    hn = lambda h: hoods[h]['name'] if h < len(hoods) else 'מחוץ לשכונות'
    def sname(s, ix):
        nm = names[s] if s < len(names) else ''
        if nm and not nm.isdigit(): return nm
        return 'רחוב בלי שם' + (', ' + hn(int(np.bincount(eh[ix]).argmax())) if eh is not None else '')
    rows = []
    for s in np.unique(ES[moved]):
        ix = ES == s
        if ew[ix].sum() < 100: continue
        d = {k: (mean(before[k], ix), mean(after[k], ix)) for k in before}
        if max(abs(v[1] - v[0]) for v in d.values()) < .5: continue
        rows.append((sname(s, ix), ew[ix].sum(), d, float(np.average(dm0[ix], weights=ew[ix])), float(np.average(dm1[ix], weights=ew[ix]))))
    rows.sort(key=lambda r: -(r[2]['score'][1] - r[2]['score'][0]))
    out += ['## רחובות שזזו בחצי נקודה ומעלה', '', '| רחוב | אורך (מ׳) | משולב | הליכה | תח״צ | דקות ל-7 הצרכים |', '|---|---|---|---|---|---|']
    f = lambda v: '%.0f → %.0f' % v if round(v[0]) != round(v[1]) else '%.0f' % v[0]
    for nm, ln, d, a0, a1 in rows:
        out.append('| %s | %.0f | %s | %s | %s | %.1f → %.1f |' % (nm, ln, f(d['score']), f(d['walk']), f(d['transit']), a0, a1))
    if nh is not None:
        hr = []
        for h in np.unique(eh[moved]):
            ix = eh == h
            d = {k: (mean(before[k], ix), mean(after[k], ix)) for k in before}
            if max(abs(v[1] - v[0]) for v in d.values()) >= .05: hr.append((hn(h), d))
        hr.sort(key=lambda r: -(r[1]['score'][1] - r[1]['score'][0]))
        out += ['', '## שכונות', '', '| שכונה | משולב | הליכה | תח״צ |', '|---|---|---|---|']
        g = lambda v: '%.1f → %.1f' % v
        for nm, d in hr: out.append('| %s | %s | %s | %s |' % (nm, g(d['score']), g(d['walk']), g(d['transit'])))
    out += ['', 'מה לא זז: רכיבי הציון האחרים, האופניים, והדירוג של חיבורי השכונות להליכה (int.json nwalk), שנבנה על ציון ההליכה הקודם. '
            'פארק המסילה שומר על הציון של סעיף 44. גשר נספר כאילו כל אחד יכול לעלות עליו; מדרגות ומעליות לא נבדקו.']
    open(path, 'w', encoding='utf-8').write('\n'.join(out) + '\n')


if __name__ == '__main__':
    main()
