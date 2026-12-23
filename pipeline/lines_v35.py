"""Section 35 (23.12.2026): the whole line behind a light rail station, for the station's card.

conn.json `lines`:
  red     the Red Line from the Ministry of Transport's timetable (GTFS, published 17.12.2026): all its stations from Petah Tikva to
          Bat Yam in riding order, minutes from the first one (one weekday trip of each branch), and the line's own shape
  metro   the three metro lines from the municipal layer IView2/954 ("קווי מטרו"), a plan. The layer has no stations
  order   purple and green: the stations of the municipal layers (764, 766) in the order they lie along their line, by branch.
          Both layers stop near the city's edge, so the lines go on beyond what is drawn

  python3 -I pipeline/lines_v35.py --gtfs <folder> --metro metro_lines.geojson [--data data] [--out data/conn.json]
"""
import argparse, base64, csv, json, os
import numpy as np

RED = {'34447': 'main', '34449': 'north'}       # route_id: Petah Tikva centre to Bat Yam; Kiryat Arye to Elifelet (the northern branch)
ORDER = {
    'סגול': [['תל אביב מרכז', 'איכילוב', 'אבן גבירול', 'דיזנגוף', 'גורדון', 'בוגרשוב', 'אידלסון', 'הכרמל', 'מונטיפיורי', 'אלנבי - לילינבלום', 'העליה', 'לוינסקי', 'נוה שאנן', 'דרך ההגנה',
              'התקווה', 'גבעתי', 'משה דיין', 'כפר שלם', 'המאבק']],
    'ירוק': [['קרית שלום', 'פארק החורשות', 'קיבוץ גלויות', 'שפירא', 'לוינסקי', 'קרליבך', 'קפלן', 'רבין', 'ארלוזורוב', 'יהודה המכבי', 'רידינג', 'זהרה לביטוב', 'לוי אשכול', 'נמיר', 'בורודצקי',
              'אוניברסיטה', 'ברושים', 'הירידים', 'גני יהושע', 'הדר יוסף', 'פנחס רוזן', 'הברזל', 'הנחושת', 'דבורה הנביאה', 'נווה שרת'],
             ['זהרה לביטוב', 'איינשטיין', 'נופי ים', 'פרופס', 'אזורי חן', 'שושנה פרסיץ', 'מרים בן פורת', 'מרים ילן-שטקליס', 'יוניצמן']]}
enc = lambda a: base64.b64encode(np.asarray(a).tobytes()).decode('ascii')


def thin(a, tol):
    keep = np.zeros(len(a), bool); keep[[0, -1]] = True; st = [(0, len(a) - 1)]
    while st:
        i, j = st.pop()
        if j - i < 2:
            continue
        d = a[j] - a[i]; L = np.hypot(*d); v = a[i + 1:j] - a[i]
        h = np.abs(v[:, 0] * d[1] - v[:, 1] * d[0]) / L if L > 1e-6 else np.hypot(*v.T)
        k = int(h.argmax())
        if h[k] > tol:
            keep[i + 1 + k] = True; st += [(i, i + 1 + k), (i + 1 + k, j)]
    return a[keep]


def pack(L):
    return dict(ex=None, xy=enc(np.concatenate(L).round().astype(np.int16).ravel()), cnt=enc(np.array([len(a) for a in L], np.uint16)))


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--gtfs', required=True); ap.add_argument('--metro', required=True); ap.add_argument('--data', default='data'); ap.add_argument('--out', default='data/conn.json')
    o = ap.parse_args(); P = json.load(open(os.path.join(o.data, 'core.json')))['proj']
    m = lambda lon, lat: ((float(lon) - P['lon0']) * P['kx'], (float(lat) - P['lat0']) * P['ky'])
    rd = lambda f: csv.DictReader(open(os.path.join(o.gtfs, f), encoding='utf-8-sig'))
    trips = {}
    for t in rd('trips.txt'):
        if t['route_id'] in RED:
            trips.setdefault(t['route_id'], []).append(t)
    cand = {t['trip_id']: r for r, v in trips.items() for t in v}; shp = {t['shape_id']: r for r, v in trips.items() for t in v}
    ST = {}
    with open(os.path.join(o.gtfs, 'stop_times.txt'), encoding='utf-8-sig') as f:
        H = f.readline().strip().split(','); ti, ai, si, qi = (H.index(k) for k in ('trip_id', 'arrival_time', 'stop_id', 'stop_sequence'))
        for ln in f:
            k = ln[:ln.index(',')] if ti == 0 else ln.split(',')[ti]
            if k in cand:
                q = ln.rstrip('\n').split(','); ST.setdefault(k, []).append((int(q[qi]), q[ai], q[si]))
    stops = {s['stop_id']: s for s in rd('stops.txt')}; sec = lambda t: sum(int(v) * w for v, w in zip(t.split(':'), (3600, 60, 1)))
    out = {}
    for r, name in RED.items():
        L = [sorted(ST[t['trip_id']]) for t in trips[r] if t['trip_id'] in ST]; n = max(map(len, L)); L = [q for q in L if len(q) == n and 9 * 3600 <= sec(q[0][1]) <= 15 * 3600]
        q = sorted(L, key=lambda q: sec(q[-1][1]) - sec(q[0][1]))[len(L) // 2]; t0 = sec(q[0][1])
        out[name] = [dict(n=stops[s]['stop_name'].split('/')[0].strip(), x=round(m(stops[s]['stop_lon'], stops[s]['stop_lat'])[0]), y=round(m(stops[s]['stop_lon'], stops[s]['stop_lat'])[1]), t=round((sec(t) - t0) / 60, 1)) for _, t, s in q]
    S = {}
    for s in rd('shapes.txt'):
        if s['shape_id'] in shp:
            S.setdefault(shp[s['shape_id']], []).append((int(s['shape_pt_sequence']), *m(s['shape_pt_lon'], s['shape_pt_lat'])))
    line = {r: thin(np.array([p[1:] for p in sorted(v)]), 3) for r, v in S.items()}
    M, mn = [], []
    for f in json.load(open(o.metro, encoding='utf-8'))['features']:
        g = f['geometry']
        for c in (g['coordinates'] if g['type'] == 'MultiLineString' else [g['coordinates']]):
            M.append(thin(np.array([m(*p[:2]) for p in c]), 8)); mn.append(f['properties']['line'])
    conn = json.load(open(os.path.join(o.data, 'conn.json'), encoding='utf-8'))
    conn['lines'] = dict(red=dict(main=out['main'], north=out['north'], pl=pack([line[r] for r in RED])), metro=dict(n=mn, **pack(M)), order=ORDER)
    json.dump(conn, open(o.out, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    for k in out:
        print(k, len(out[k]), [(z['n'], z['t'], z['x'], z['y']) for z in out[k]])
    print('metro', list(zip(mn, map(len, M))), 'red shape', [len(v) for v in line.values()])


if __name__ == '__main__':
    main()
