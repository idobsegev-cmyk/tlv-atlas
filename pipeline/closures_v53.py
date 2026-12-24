"""Streets that are already closed to cars, all day or by the clock (docs/ARCHITECTURE.md, section 53): writes `closed` into data/conn.json.

Source: layer 659 of the city's GIS ("רחובות מוטי הליכה"), tools/gis/walk-streets-2026-12-24.json: 162 pieces of street, each with the rule on its sign, its hours and the
year it began. The network already knew that these blocks are closed (edge_ped 1 all day, 2 in part); what was missing is when. Every rule of the layer has a sentence of its
own in RULES, written by hand; a rule that is not there stops the script, so that a new one is read before it is shown.

closed = { src, rows: [[title for a street closed in part, sentence, year or 0, works]], ed: int32 pairs (edge, row) }
Run from the root of the repo: python3 pipeline/closures_v53.py
"""
import base64, json, os, re
import numpy as np
from pyproj import Transformer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
dec = lambda s, t: np.frombuffer(base64.b64decode(s), t)
ALL = ('', '')                                            # closed all day, nothing to add
MORN = ('', 'חוץ מפריקה וטעינה בבוקר')
ZONE = ('בשעות היום, בלי מכוניות', 'רכב נכנס רק לפריקה בבוקר, ודיירים עם תו אזורי גם מ-17:00 עד 10:00 למחרת')
# (rule on the sign, hours) -> (title, sentence). An empty title: closed all day
RULES = {
    ('ללא תנועה', '24\\7'): ALL, ('ללא תנועה', ''): ALL, ('ללא תנועה למעט רכב תברואה', '24\\7'): ALL, ('ללא תנועה פרט לרכב תברואה', '24\\7'): ALL,
    ('ללא תנועה, שביל להולכי רגל בלבד', '24\\7'): ALL, ('חניה מותרת לרכב דו גלגלי בלבד בין 06:00 ל-10:00', '24\\7'): ALL,
    ('ללא תנועה למעט רחובות חוצים', '24\\7'): ('', 'והרחובות שחוצים אותו פתוחים'),
    ('ללא תנועה (כל הרחובות החוצים פתוחים לתנועת רכב ממונע)', '24\\7'): ('', 'והרחובות שחוצים אותו פתוחים'),
    ('ללא תנועה למעט רכב תברואה ודיירי הרחוב עם חנייה פרטית', '24\\7'): ('', 'חוץ מדיירים עם חניה פרטית'),
    ('ללא תנועה למעט פריקה וטעינה בין בשעות 07:00-10:00', '24\\7'): MORN,
    ("ללא תנועה למעט פריקה וטעינה בימים א' - ה' בשעות 06:00 - 10:00", '24\\7'): MORN,
    ('ללא תנועה למעט פריקה וטעינה בימים א-ה בשעות 06:00-10:00', '24\\7'): MORN,
    ("ללא תנועה למעט פריקה וטעינה ורכב שירות בלבד בימים א' - ו' משעה 06:00 עד 09:00", '24\\7'): MORN,
    ('ללא תנועה למעט פריקה וטעינה בימים א-ה בשעות 22:00 עד 10:00 בבוקר למחרת', '24\\7'): ('', 'חוץ מפריקה וטעינה בלילה ובבוקר'),
    ("ללא תנועה למעט פריקה וטעינה בימים א' - ו' בשעות 09:00 - 15:00", '17:00 - 20:00'): ('', 'חוץ מפריקה וטעינה בין 9:00 ל-15:00'),
    ('ללא תנועה למעט רכב תברואה בין השעות בימים א-ה בין השעות 10:00 ועד 22:00. בימי ו בין השעות 10:00 ועד 17:00', ''): ('', 'בימים א׳–ה׳ בין 10:00 ל-22:00, ובשישי עד 17:00'),
    ("מותרת כניסה בימים א'- ה' מ-9:00 עד 17:00. בימי ו' וערב חג מ9:00 עד 15:00", '9:00 - 17:00'): ('בערב ובשבת, בלי מכוניות', 'רכב נכנס רק בימים א׳–ה׳ בין 9:00 ל-17:00, ובשישי ובערבי חג עד 15:00'),
    ('ללא תנועה בימים ה-ש למעט דיירי הרחוב עם חנייה פרטית', "ללא תנועה בימים ה' - שבת למעט דייירי הרחוב עם חנייה פרטית"): ('מחמישי עד שבת, בלי מכוניות', 'סגור לרכב מיום חמישי עד שבת, חוץ מדיירים עם חניה פרטית'),
    ('ללא תנועה בשעות 9:00-15:00', '09:00 - 15:00'): ('בין 9:00 ל-15:00, בלי מכוניות', 'סגור לרכב בין 9:00 ל-15:00'),
    ('ללא תנועה פרט לדיירי הרחוב עם חניה פרטית', '24\\7'): ('כמעט בלי מכוניות', 'סגור לרכב כל היום, חוץ מדיירים עם חניה פרטית'),
    ('ללא תנועה למעט דיירי ויטל 1-2 וקורדוביירו', ''): ('כמעט בלי מכוניות', 'סגור לרכב כל היום, חוץ מדיירי המקום'),
    ("כניסה וחניה מותרת לבעלי תו אזורי מס' 4 בלבד מ- 17:00 עד 10:00 למחרת. פריקה וטעינה מותרת מ- 06:00 עד 09:45", "פתוח למעט ימים ג' ו'"): ZONE,
    ("כניסה וחניה מותרת לבעלי תו אזורי מס' 4 בלבד מ-17:00 עד 10:00 למחרת. פריקה וטעינה מותרת מ06:00 עד 09:45", '10:00 - 22:00 עמודים סגורים'): ZONE,
    ("כניסה וחניה מותרת לבעלי תו אזורי מס' 4 בלבד מ-17:00 עד 10:00 למחרת. פריקה וטעינה מותרת מ06:00 עד 09:45", '10:00 - 17:00'): ZONE,
    ('פתוח לתנועה בין השעות 19:00 בערב ועד 11:00 בבוקר', '24\\7'): ('בין 11:00 ל-19:00, בלי מכוניות', 'פתוח לרכב רק מ-19:00 עד 11:00 בבוקר'),
    ('פתוח לתנועה בשעות בין 6:00 ל 10:00', '06:00 - 10:00'): ('מ-10:00 בבוקר, בלי מכוניות', 'פתוח לרכב רק בין 6:00 ל-10:00'),
    # the layer writes these hours in an order that can be read both ways, so the hours are not said
    ('ללא תנועה בין 15:00 - 09:00', 'ללא תנועה בין 15:00 - 09:00'): ('סגור לרכב בחלק מהיום', 'סגור לרכב בחלק משעות היממה'),
    ('פריקה וטעינה בין השעות 06:00 - 09:00, חניה מותרת משעה 15:00 עד 06:00 למחרת', 'פריקה וטעינה בין השעות 06:00 - 09:00, חניה מותרת משעה 15:00 עד 06:00 למחרת'): ('בין 9:00 ל-15:00, בלי מכוניות', 'רכב נכנס לפריקה בין 6:00 ל-9:00, ולחניה מ-15:00 עד 6:00 למחרת'),
    ('ללא תנועה משעה 09:00 עד 01:00', 'ללא תנועה משעה 09:00 עד 01:00'): ('מ-9:00 עד 1:00 בלילה, בלי מכוניות', 'סגור לרכב מ-9:00 עד 1:00 בלילה'),
    ('ללא תנועה משעה 17:00 עד 8:00', 'ערב וסופ"ש'): ('בערב ובסוף השבוע, בלי מכוניות', 'סגור לרכב מ-17:00 עד 8:00 בבוקר, ובסוף השבוע'),
    ("מותרת כניסה בימים א'- ה' מ-07:00 עד 17:00.", 'AHUZAT'): ('בערב ובסוף השבוע, בלי מכוניות', 'סגור לרכב בכל ערב מ-17:00 עד 7:00 בבוקר, ומחמישי ב-17:00 ברצף עד ראשון בבוקר'),
    ('מוטה הליכה בימים א-ה בשעות 17:00 עד 07:00', 'מוטה הליכה בימים א-ה בשעות 17:00 עד 07:00'): ('בערב, בלי מכוניות', 'סגור לרכב בימים א׳–ה׳ מ-17:00 עד 7:00 בבוקר'),
}
WORKS = {'אלנבי', 'ארלוזרוב'}      # closed with no hours on the layer, along the Purple Line that is being built


def main():
    core = json.load(open(os.path.join(ROOT, 'data', 'core.json'), encoding='utf-8')); pr = core['proj']
    E = dec(core['edges'], '<i4').reshape(-1, 2); N = dec(core['nodes'], '<f4').reshape(-1, 2)
    ped = dec(json.load(open(os.path.join(ROOT, 'data', 'v3.json'), encoding='utf-8'))['edge_ped'], 'u1')
    ew = dec(core['ew'], '<f4'); A, B = N[E[:, 0]], N[E[:, 1]]; mid = (A + B) / 2
    tr = Transformer.from_crs(2039, 4326, always_xy=True)
    raw = json.load(open(os.path.join(ROOT, 'tools', 'gis', 'walk-streets-2026-12-24.json'), encoding='utf-8'))['rows']
    sp = lambda s: re.sub(r'\s+', ' ', s.replace('\xa0', ' ')).strip()
    rows, key, best = [], {}, {}
    for r in raw:
        h = sp(r['hours']); k = (sp(r['rule']), 'AHUZAT' if h.startswith('בימים ראשון-רביעי') else h)
        if k not in RULES: raise SystemExit('a rule nobody has read yet: %r' % (k,))
        t, w = RULES[k]; y = int(r['year']) if r['year'].isdigit() else 0
        row = (t, w, y, int(r['street'] in WORKS and k == ('ללא תנועה', '')))
        if row not in key: key[row] = len(rows); rows.append(list(row))
        for path in r['paths']:
            a = np.array(path, float); lon, lat = tr.transform(a[:, 0], a[:, 1]); q = np.c_[(lon - pr['lon0']) * pr['kx'], (lat - pr['lat0']) * pr['ky']]
            for s, u in zip(q[:-1], q[1:]):
                d = u - s; L = float(np.hypot(*d))
                if L < 4: continue
                for e in np.where((ped > 0) & (np.abs(mid - (s + u) / 2) < L / 2 + 60).all(1))[0]:
                    f = min(1.0, max(0.0, float(((mid[e] - s) * d).sum()) / (L * L))); g = float(np.hypot(*(mid[e] - s - f * d))); v = B[e] - A[e]
                    if g < 9 and abs(float((v * d).sum())) > .93 * L * float(np.hypot(*v) or 1) and g < best.get(e, (99,))[0]: best[e] = (g, key[row])
    pairs = np.array([(e, best[e][1]) for e in sorted(best)], '<i4')
    p = os.path.join(ROOT, 'data', 'conn.json'); c = json.load(open(p, encoding='utf-8'))
    c['closed'] = {'src': 'GIS עיריית תל אביב-יפו, שכבה 659 (רחובות מוטי הליכה), נקראה 24.12.2026', 'rows': rows, 'ed': base64.b64encode(pairs.tobytes()).decode()}
    json.dump(c, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    of = ped[pairs[:, 0]]; print(len(raw), 'pieces,', len(rows), 'rules;', 'closed all day %d m, in part %d m; closed blocks without a rule %d m' % (
        ew[pairs[of == 1, 0]].sum(), ew[pairs[of == 2, 0]].sum(), ew[(ped > 0) & ~np.isin(np.arange(len(ped)), pairs[:, 0])].sum()))


if __name__ == '__main__':
    main()
