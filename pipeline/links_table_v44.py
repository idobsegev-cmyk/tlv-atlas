"""Before/after for the open question of 23.12 (build chat, turns 166 and 169): what the walking times of the atlas would gain from the
links the street network lacks, before any score changes. Nothing in data/ is written.

Links added to the network: the 22 joins near stations (conn.json `join`, seen in the city's aerial photo of 2022) and the footbridges
of section 32 that the network has not (conn.json `ways` k 2 / 3; both ends within 60 m of a node; Yehudit and Bavli among them).
For every address of core.json, the walk in minutes (80 m/min, as core.walk) to the nearest of each daily need and to a rail station,
on the network as it is and with the links. Reported per need, per neighbourhood, per link (the minutes it alone saves), as markdown.

  python3 -I pipeline/links_table_v44.py [--data data] [--out docs/links-before-after.md]
Needs numpy and scipy.
"""
import argparse, base64, json, os
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import dijkstra
from scipy.spatial import cKDTree

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
NEED_HE = {'food': 'מכולת', 'pharmacy': 'בית מרקחת', 'clinic': 'מרפאה', 'kinder': 'גן ילדים', 'school': 'בית ספר', 'park': 'גינה',
           'cafe': 'בית קפה', 'rail': 'תחנת רכבת או רק״ל (2031)'}


def dec(s, t):
    return np.frombuffer(base64.b64decode(s), dtype=t)


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--data', default=os.path.join(ROOT, 'data')); ap.add_argument('--out', default=os.path.join(ROOT, 'docs/links-before-after.md'))
    o = ap.parse_args()
    J = lambda f: json.load(open(os.path.join(o.data, f), encoding='utf-8'))
    C, conn = J('core.json'), J('conn.json')
    N = dec(C['nodes'], np.float32).reshape(-1, 2).astype(float); E = dec(C['edges'], np.int32).reshape(-1, 2); ew = dec(C['ew'], np.float32).astype(float)
    n = len(N); speed = float(C['walk'])
    hoods = C['hoods']; ahood = dec(C['a_hood'], np.uint8); anode = dec(C['a_node'], np.int32); aoff = dec(C['a_off'], np.float32).astype(float)
    hname = lambda i: hoods[i]['name'] if i < len(hoods) else 'מחוץ לשכונות'

    links = []   # (name, a, b, metres)
    names = C['snames']
    st_xy = np.concatenate([dec(C['pois'][k]['xy'], np.float32).reshape(-1, 2) for k in ('rail_now', 'rail_future')]).astype(float)
    st_n = sum([list(C['pois'][k]['n']) for k in ('rail_now', 'rail_future')], [])
    ST = cKDTree(st_xy)
    for jn in conn['join']:
        a, b, L = jn[:3]
        _, si = ST.query((N[int(a)] + N[int(b)]) / 2)
        links.append(('חיבור ליד תחנת ' + st_n[si].split(' · ')[-1] + (' (חוצה את ' + names[jn[3]] + ')' if len(jn) > 3 else ''), int(a), int(b), float(L)))
    W = conn['ways']; cnt = dec(W['cnt'], np.uint16).tolist(); xy = dec(W['xy'], np.int16).reshape(-1, 2).astype(float)
    T = cKDTree(N); i0 = 0; skipped = []
    for j, c in enumerate(cnt):
        a = xy[i0:i0 + c]; i0 += c
        if W['k'][j] not in (2, 3) or (W.get('osm') or [0] * len(cnt))[j]:
            continue
        (da, na), (db, nb) = T.query(a[0]), T.query(a[-1])
        if da > 60 or db > 60 or na == nb:
            if W['n'][j]:
                skipped.append('%s (%s)' % (W['n'][j], 'שני הקצוות באותה פינה' if na == nb else 'הקצוות %.0f ו-%.0f מ׳ מהרשת' % (da, db)))
            continue
        links.append((W['n'][j] or 'גשר להולכי רגל', int(na), int(nb), float(W['len'][j]) + da + db))

    def graph(extra):
        r = np.r_[E[:, 0], E[:, 1], [l[1] for l in extra], [l[2] for l in extra]].astype(int)
        c = np.r_[E[:, 1], E[:, 0], [l[2] for l in extra], [l[1] for l in extra]].astype(int)
        w = np.r_[ew, ew, [l[3] for l in extra], [l[3] for l in extra]]
        return coo_matrix((w, (r, c)), shape=(n, n)).tocsr()

    def reach(G, need):
        if need == 'rail':
            P = [C['pois']['rail_now'], C['pois']['rail_future']]
        else:
            P = [C['pois'][need]]
        nodes = np.concatenate([dec(p['node'], np.int32) for p in P]); off = np.concatenate([dec(p['off'], np.float32) for p in P]).astype(float)
        # a virtual source per need: a node n with edges to every place, its offset as the length
        G2 = coo_matrix((np.r_[G.tocoo().data, off + 1e-3], (np.r_[G.tocoo().row, np.full(len(nodes), n)], np.r_[G.tocoo().col, nodes])), shape=(n + 1, n + 1)).tocsr()
        d = dijkstra(G2, directed=True, indices=n, limit=6000)
        return d[:n]

    G0, G1 = graph([]), graph(links)
    rows, per_hood, total = [], {}, {}
    gain_any = np.zeros(len(anode), bool); best_gain = np.zeros(len(anode))
    for need in ['food', 'pharmacy', 'clinic', 'kinder', 'school', 'park', 'cafe', 'rail']:
        d0, d1 = reach(G0, need), reach(G1, need)
        t0 = (d0[anode] + aoff) / speed; t1 = (d1[anode] + aoff) / speed
        g = np.where(np.isfinite(t0) & np.isfinite(t1), t0 - t1, np.where(np.isfinite(t1) & ~np.isfinite(t0), 30, 0))
        hit = g >= 1
        gain_any |= hit; best_gain = np.maximum(best_gain, g)
        rows.append((NEED_HE[need], int(hit.sum()), float(np.median(g[hit])) if hit.any() else 0, float(g.max())))
        for h in np.unique(ahood[hit]):
            per_hood.setdefault(int(h), {})[NEED_HE[need]] = int((hit & (ahood == h)).sum())
    # each link alone: addresses that gain a minute or more on the walk to a rail station or to any of the first three needs
    alone = []
    base = {need: reach(G0, need) for need in ['food', 'clinic', 'rail']}
    for L in links:
        G = graph([L]); c = 0; mx = 0
        hitL = np.zeros(len(anode), bool)
        for need in base:
            d1 = reach(G, need); g = (base[need][anode] - d1[anode]) / speed; g = np.nan_to_num(g, nan=0, posinf=30)
            hitL |= g >= 1; mx = max(mx, float(g.max()))
        alone.append((L[0], int(hitL.sum()), mx, L[3]))
    alone.sort(key=lambda x: -x[1])
    out = ['# לפני ואחרי: מה היו מרוויחים זמני ההליכה מהחיבורים שחסרים ברשת', '',
           'הכנה לשאלה הפתוחה מ-23.12 (שיחת הבנייה, תורות 166 ו-169). **שום ציון לא השתנה.** הטבלה מראה רק את זמני ההליכה של האטלס (80 מ׳ לדקה, '
           'ברשת הרחובות של core.json) מכל כתובת אל הצורך הקרוב, לפני ואחרי שמוסיפים לרשת %d חיבורים: %d החיבורים ליד תחנות שנראים בתצלום האוויר '
           '(conn.json join) ו-%d גשרים להולכי רגל שאין ברשת (conn.json ways), ביניהם גשר יהודית וגשר בבלי.' % (len(links), len(conn['join']), len(links) - len(conn['join'])),
           '', 'כתובות: %d. מרוויחות דקה ומעלה לפחות לצורך אחד: **%d** (%.1f%%).' % (len(anode), int(gain_any.sum()), 100 * gain_any.mean()), '',
           '| צורך | כתובות שמרוויחות דקה ומעלה | חציון הרווח (דק׳) | הרווח הגדול (דק׳) |', '|---|---|---|---|']
    out += ['| %s | %d | %.1f | %.0f |' % r for r in rows]
    out += ['', '## לפי שכונה (כתובות שמרוויחות דקה ומעלה)', '', '| שכונה | ' + ' | '.join(NEED_HE.values()) + ' |', '|---|' + '---|' * len(NEED_HE)]
    for h, v in sorted(per_hood.items(), key=lambda x: -sum(x[1].values()))[:20]:
        out.append('| %s | ' % hname(h) + ' | '.join(str(v.get(nm, '')) for nm in NEED_HE.values()) + ' |')
    out += ['', '## כל חיבור לבדו (מכולת, מרפאה, תחנה)', '', '| חיבור | אורך (מ׳) | כתובות שמרוויחות דקה ומעלה | הרווח הגדול (דק׳) |', '|---|---|---|---|']
    out += ['| %s | %.0f | %d | %.0f |' % (a, L, b, m) for a, b, m, L in alone if b]
    out += ['', 'חיבורים שלא מקצרים לאף כתובת דקה שלמה: %d.' % sum(1 for x in alone if not x[1]), '',
            'גשרים עם שם שלא חוברו לרשת בחישוב הזה (קצה רחוק מרחוב, כי הגשר נוחת בפארק או על שביל שאין ברשת, או ששני הקצוות באותה פינה): ' + ('; '.join(skipped) or 'אין') + '.', '',
            'מה הטבלה לא אומרת: איך ישתנו הציונים. רכיב "יעדים יומיים" בציון ההליכה (25 מתוך 100) נגזר מזמני ההליכה האלה, אבל הנוסחה המקורית שלו לא בריפו, '
            'ולכן לא חישבתי ציון חדש. גשר שעובר מעל כביש מהיר נספר כאן כאילו כל אחד יכול לעלות עליו; מדרגות ומעליות לא נבדקו.']
    open(o.out, 'w', encoding='utf-8').write('\n'.join(out) + '\n')
    print('\n'.join(out[:20]))


if __name__ == '__main__':
    main()
