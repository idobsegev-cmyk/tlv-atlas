"""Section 48 (24.12.2026): what the city has already announced.

A proposal is worth little if the city is already working on it, and a street's card should say what is about to change there. Only what was
published is written, with who said it and when; what was not published (a stretch, a direction, an approval) is said to be missing.
Nothing here changes a score: these are announcements, not layers.

Sources, read on 24.12.2026:
  bus lanes of 2027, Kaplan, King Saul, Shlomo Road   the municipality, in Tel Aviv Online 15.11 and 17.11.2026, Channel 13 16.11.2026, Globes and Maariv 16.11.2026
  the promenade                                       the municipality, in Maariv 8.12.2026 and N12 9.12.2026

Writes data/fut.json: city. The stretch between two cross streets is cut from the street's own edges.
usage: python3 pipeline/plans_v48.py [--out data/fut.json]
"""
import argparse, base64, json, os
import numpy as np

R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'data') + os.sep
load = lambda n: json.load(open(R + n + '.json', encoding='utf8'))
dec = lambda q, t: np.frombuffer(base64.b64decode(q), dtype=t).copy()
CJ = load('core'); E = dec(CJ['edges'], '<i4').reshape(-1, 2); XY = dec(CJ['nodes'], '<f4').reshape(-1, 2).astype(float); ES = dec(CJ['e_street'], '<u2'); EW = dec(CJ['ew'], '<f4')
MID = (XY[E[:, 0]] + XY[E[:, 1]]) / 2; SN = CJ['snames']

LANES = [['תל אביב אונליין, 17.11.2026', 'https://tlvonline.co.il/%D7%9E%D7%91%D7%95%D7%9C-%D7%A9%D7%9C-%D7%A0%D7%AA%D7%A6%D7%99%D7%9D-%D7%97%D7%93%D7%A9%D7%99%D7%9D/'],
         ['חדשות 13, 16.11.2026', 'https://13tv.co.il/item/news/domestic/internal/yjbfz-905464221/']]
SEA = [['מעריב, 8.12.2026', 'https://www.maariv.co.il/news/israel/article-1396748'], ['N12, 9.12.2026', 'https://www.mako.co.il/news-israel/2026_q4/Article-ac48ed6243852a1032.htm']]
PLANS = [
    dict(k='lane', st='דיזנגוף', a='ירמיהו הנביא', b='בן גוריון', at='לכיוון דרום, מירמיהו עד בן גוריון', y=2027, src=LANES),
    dict(k='lane', st='שדרות רוטשילד', a='בצלאל יפה', b='הרצל', at='לכיוון מערב, מבצלאל יפה עד הרצל', y=2027, src=LANES),
    dict(k='lane', st='יצחק שדה', a='יגאל אלון', b='המסגר', at='לכיוון מערב, מיגאל אלון עד המסגר', y=2027, src=LANES),
    dict(k='lane', st='הירקון', a='נחמיה', b='טרומפלדור', at='מנחמיה עד טרומפלדור', y=2027, src=LANES),
    dict(k='lane', st='שדרות רוקח', at='בשני הכיוונים', y=2027, src=LANES, miss='הקטע המדויק לא פורסם'),
    dict(k='lane', st='פנחס רוזן', at='', y=2027, src=LANES, miss='הקטע והכיוון לא פורסמו'),
    dict(k='lane', st='על פרשת דרכים', at='ביציאה ממסוף סבידור אל דרך בגין', y=2027, src=LANES),
    dict(k='swap', st='דרך שלמה', at='', y=0, src=LANES[:1]),
    dict(k='gate', st='קפלן', a='דובנוב', b='אבן גבירול', at='בין דובנוב לאבן גבירול', y=0, src=LANES),
    dict(k='fast', st='שאול המלך', at='', y=0, src=LANES[:1]),
    dict(k='sea', st='הרברט סמואל', at='מהכרמלית עד של״ג', y=2028, src=SEA)]


def ids(n):   # the register writes one street twice, once with the surname first
    r = [i for i, s in enumerate(SN) if s == n or s == ' '.join(reversed(n.split()))]
    if not r: raise SystemExit('no street: ' + n)
    return r


def meet(S, C):   # where two streets meet: the nearest pair of their nodes
    p = XY[np.unique(E[np.isin(ES, S)])]; q = XY[np.unique(E[np.isin(ES, C)])]
    d = np.hypot(p[:, None, 0] - q[None, :, 0], p[:, None, 1] - q[None, :, 1]); i, j = np.unravel_index(d.argmin(), d.shape)
    if d[i, j] > 60: raise SystemExit('the streets do not meet: %.0f m' % d[i, j])
    return p[i]


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--out', default=R + 'fut.json'); a = ap.parse_args(); out = []
    for p in PLANS:
        S = ids(p['st']); ed = np.nonzero(np.isin(ES, S))[0]
        if 'a' in p:
            A, B = meet(S, ids(p['a'])), meet(S, ids(p['b'])); v = B - A; n = float(v @ v); r = MID[ed] - A; t = (r @ v) / n; off = np.abs(r[:, 0] * v[1] - r[:, 1] * v[0]) / n ** .5
            ed = ed[(t >= 0) & (t <= 1) & (off <= 160)]
        out.append({**{k: v for k, v in p.items() if k not in ('a', 'b')}, 'ed': base64.b64encode(ed.astype('<i4').tobytes()).decode()})
        print(p['k'], p['st'], p['at'], len(ed), '%.0f m of edges' % EW[ed].sum())
    F = load('fut'); F['city'] = out
    json.dump(F, open(a.out, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))


if __name__ == '__main__': main()
