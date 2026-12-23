"""Posted speed per street from the municipal GIS (research thread, 23.12.2026).

Source: Tel Aviv-Yafo municipal GIS, IView2 MapServer layer 387 "מהירות מותרת בכבישי העיר" (loaded into the GIS on 6.12.2026),
read on 23.12.2026 through its ArcGIS REST query (outStatistics: metres of segment per street name and posted speed). The table in
speed-2026-12-23.txt lists every street with segments posted 50 km/h or more. The layer has ~6,500 segments (~670 km): 437 km at 30,
210 km at 50, 17 km at 60-80. A street that is not in the table is posted 30 km/h (checked on the 20 longest streets that the
catalogue would have slowed to 30: 19 are in the layer at 30 km/h along their whole length; "מרכז הירידים" is not in the layer).

Output: data/lbl.json key "spd" = {src, read, st: {sid: [m50, m60, m70, m80]}} keyed by the atlas street id (core.snames).
A name that matches two ids (the register's duplicates) is written to both: the UI merges those ids into one.
Ramps of the Ayalon (rows that start with "י." / "כ.") and numeric names outside the atlas network are dropped.

  python3 tools/gis/merge_speed.py && git diff --stat data/lbl.json
"""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
TXT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'speed-2026-12-23.txt')
COL = {50: 0, 60: 1, 70: 2, 80: 3}
norm = lambda s: re.sub(r'\s+', ' ', s.replace('״', '"').replace('׳', "'").replace('`', "'").strip())


def main():
    core = json.load(open(os.path.join(ROOT, 'data/core.json')))
    names = {}
    for key in ('snames0', 'snames'):
        for i, n in enumerate(core[key]):
            names.setdefault(norm(n), set()).add(i)
    st, miss = {}, []
    for line in open(TXT, encoding='utf-8'):
        if line.startswith('#') or not line.strip():
            continue
        n, sp, m = line.rstrip('\n').split('|')
        ids = names.get(norm(n))
        if not ids:
            miss.append(n); continue
        for i in sorted(ids):
            row = st.setdefault(str(i), [0, 0, 0, 0])
            row[COL[int(sp)]] += int(m)
    p = os.path.join(ROOT, 'data/lbl.json')
    lb = json.load(open(p, encoding='utf-8'))
    lb['spd'] = {'src': 'עיריית תל אביב-יפו, GIS, שכבה 387 "מהירות מותרת בכבישי העיר" (נטען 6.12.2026)', 'read': '2026-12-23',
                 'st': dict(sorted(st.items(), key=lambda kv: int(kv[0])))}
    json.dump(lb, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    print(f'{len(st)} street ids with segments at 50+ km/h; {len(miss)} names not in the atlas network: {", ".join(miss)}')


if __name__ == '__main__':
    main()
