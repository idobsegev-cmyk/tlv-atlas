"""Section 45 (24.12.2026): the missing bicycle links, looked at in the city's aerial photo of August 2022.

The list "bike" of data/int.json is computed on the street network: a short way between two paths that do not touch in the city's layer. Each
of the 30 was opened in the photo. Two leave the list: DROP. For the short ones (up to 40 m, nearly always a junction) the photo answers what
the card could only ask, whether a crossing for bicycles is already marked there: it is not. They get ph = 1. One lies inside light-rail works
in the photo, so it gets no mark.
usage: python3 pipeline/links_v45.py [--out data/int.json]      can be run again on its own output
"""
import argparse, json, math, os

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
DROP = [((3327, 3338), 'a bridge for pedestrians and bicycles already joins the two paths over Bnei Efraim'), ((-959, 918), 'the road was a building site, and what is there today is not known')]
WORKS = [(-357, -2909)]
near = lambda k, p: math.hypot(k['x'] - p[0], k['y'] - p[1]) < 15


def main():
    f = os.path.join(ROOT, 'data', 'int.json'); ap = argparse.ArgumentParser(); ap.add_argument('--out', default=f); a = ap.parse_args()
    d = json.load(open(f, encoding='utf8')); n = len(d['bike'])
    d['bike'] = [k for k in d['bike'] if not any(near(k, p) for p, _ in DROP)]
    for k in d['bike']:
        if k['len'] <= 40 and not any(near(k, p) for p in WORKS): k['ph'] = 1
    json.dump(d, open(a.out, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':')); print(n, '->', len(d['bike']), 'seen', sum(k.get('ph', 0) for k in d['bike']))


if __name__ == '__main__':
    main()
