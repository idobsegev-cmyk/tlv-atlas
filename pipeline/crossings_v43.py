"""Section 43 (24.12.2026): where exactly a new pedestrian crossing should go, and why there.

Until now a proposal said "somewhere in this block", and the block was estimated from junctions and signals. Here the crossing points are
the ones that exist: the city's signals, the crossings mapped in OSM (tools/osm/crossing-*.txt, community data approved as a source), the zebra
crossings seen in the city's aerial photo (tools/gis/zebra-*.txt), bridges and underpasses. On every busy street (a main axis, or 8,000+ vehicles a day) the longest stretches between them are found, and
on each one the point that would save the most walking: people who live up to 250 m away on one side, and what they need on the other
(a bus stop, a station, a school, a garden, shops).
Every proposal was looked at in the city's aerial photo of August 2022 (pipeline/crossings_seen.json): a crossing that OSM does not have,
a fence, a ramp or a bridge there takes it off the list.

Writes the list "cross" of data/int.json: street, the edges of the stretch, its length, the point and the direction of the road there, the
walk to the nearest crossing on both sides and what is there, and what stands on each side.
usage: python3 pipeline/crossings_v43.py [--all] [--out data/int.json]      --all prints every candidate, seen or not
"""
import argparse, base64, glob, json, os
from collections import defaultdict
import numpy as np
from scipy.spatial import cKDTree
from shapely.geometry import LineString, Point
from shapely.strtree import STRtree

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..')
load = lambda n: json.load(open(os.path.join(ROOT, 'data', n + '.json'), encoding='utf8'))
dec = lambda q, t: np.frombuffer(base64.b64decode(q), dtype=t).copy()
C, L, MO, V3, X, LB, CN, RT = (load(n) for n in ('core', 'lens', 'more', 'v3', 'extra', 'lbl', 'conn', 'routes'))
E = dec(C['edges'], '<i4').reshape(-1, 2); XY = dec(C['nodes'], '<f4').reshape(-1, 2).astype(float); EW = dec(C['ew'], '<f4').astype(float)
M = len(EW); MID = (XY[E[:, 0]] + XY[E[:, 1]]) / 2; ES = dec(C['e_street'], '<u2'); SN = C['snames']
VEH = dec(L['veh'], '<u2').astype(float) * 100; VSRC = dec(L['veh_src'], 'u1'); PED = dec(V3['edge_ped'], 'u1'); CORR = dec(L['corr_m'], 'u1').astype(float)
CRP = dec(L['cr_ped'], 'u1').astype(int); SIG = dec(V3['signals'], '<i2').reshape(-1, 2).astype(float); LANES = dec(L['lanes_xing'], 'u1')
AX = dec(C['a_xy'], '<f4').reshape(-1, 2).astype(float); AP = dec(X['a_pop'], '<f4').astype(float); BZ = dec(X['biz_xy'], '<i2').reshape(-1, 2).astype(float)
MAIN = np.isin(ES, [i for i, n in enumerate(SN) if n in {r['raw'] for r in X['roads']}])
named = lambda s: any('א' <= c <= 'ת' for c in SN[s]) and not any(c.isdigit() for c in SN[s])
P = {k: (dec(v['xy'], '<f4').reshape(-1, 2).astype(float), v['n']) for k, v in C['pois'].items()}
ST = RT['stops']; SXY = dec(ST['xy'], '<i2').reshape(-1, 2).astype(float); SDAY = np.array(ST['day'], float)
GR = [g for g in LB['gardens'] if g['a'] >= 1500]
STD, REACH_P, STEP, FROM, MIN_WALK = 220.0, 250.0, 10.0, 90.0, 105.0
REACH = 12.0      # m from the middle of the street: a crossing farther out is over a side street or a slip lane at its mouth


def polys(o):
    xy = dec(o['xy'], '<i2').reshape(-1, 2).astype(float); i = 0; out = []
    for c in dec(o['cnt'], '<u2'): out.append(xy[i:i + c]); i += c
    return out


def osm_points():
    r = []
    for l in open(sorted(glob.glob(os.path.join(ROOT, 'tools', 'osm', 'crossing-*.txt')))[-1], encoding='utf8'):
        p = l.rstrip('\n').split('|')
        if p[0] == 'C' and p[2] not in ('no', 'unmarked'): r.append((*map(float, p[6].split(',')), 'signal' if p[4] == 'yes' or p[2] == 'traffic_signals' else 'zebra'))
        elif p[0] == 'W' and p[2] not in ('no', 'unmarked'):
            q = [tuple(map(float, a.split(','))) for a in p[5].split()]; c = LineString(q).interpolate(.5, normalized=True) if len(q) > 1 else Point(q[0])
            r.append((c.x, c.y, 'signal' if p[4] == 'yes' or p[2] == 'traffic_signals' else 'zebra'))
    return r


def photo_points():
    """zebra crossings seen in the aerial photo (tools/gis/zebra.py)"""
    f = sorted(glob.glob(os.path.join(ROOT, 'tools', 'gis', 'zebra-*.txt')))
    return [(float(p[1]), float(p[2]), 'zebra', p[0]) for p in (l.rstrip('\n').split('|') for l in open(f[-1], encoding='utf8') if not l.startswith('#'))] if f else []


def crossing_points(): return osm_points() + photo_points() + [(x, y, 'signal') for x, y in SIG]


XP = crossing_points(); XT = cKDTree(np.array([p[:2] for p in XP])); OVER = [(LineString(w), 'bridge' if k < 4 else 'under') for w, k in zip(polys(CN['ways']), CN['ways']['k']) if len(w) > 1 and k in (2, 3, 4, 6)]
# paths that meet the street: the city's only. A path from OSM (paths_osm_v43.py) this close to a wide street is often its own pavement
CITY = [(w, k) for w, k, o in zip(polys(CN['ways']), CN['ways']['k'], CN['ways'].get('osm') or [0] * len(CN['ways']['k'])) if not o]
PATH = [LineString(w) for w in polys(CN['pass']) + [w for w, k in CITY if k in (1, 5)] if len(w) > 1]
aT, bT, sT = cKDTree(AX), cKDTree(BZ), cKDTree(SXY); PT = {k: cKDTree(v[0]) for k, v in P.items()}
gT = cKDTree(np.array([[g['x'], g['y']] for g in GR])); nT = cKDTree(XY); WT = cKDTree(np.concatenate([w for w, k in CITY if k in (1, 5)])); inc = defaultdict(list)
for e in range(M): inc[int(E[e, 0])].append(e); inc[int(E[e, 1])].append(e)


def runs():
    """the busy streets, each in simple pieces from one junction with itself to the next"""
    busy = (PED != 1) & (VSRC != 3) & ((VEH >= 8000) | MAIN); adj = defaultdict(list)
    for e in np.nonzero(busy)[0]:
        if ES[e] == 65535 or not named(ES[e]): continue
        a, b = map(int, E[e]); adj[(ES[e], a)].append((b, e)); adj[(ES[e], b)].append((a, e))
    seen = set()
    for k in sorted(adj, key=lambda k: len(adj[k])):
        for v, e in adj[k]:
            if e in seen: continue
            ch, nodes, cur = [e], [k[1], v], v; seen.add(e)
            while len(adj[(k[0], cur)]) == 2:
                nx = [q for q in adj[(k[0], cur)] if q[1] not in seen]
                if not nx: break
                cur, f = nx[0]; ch.append(f); seen.add(f); nodes.append(cur)
            yield int(k[0]), ch, nodes


def cross_street(x, y, sid):
    """the street that meets this one nearest to a point (up to 45 m)"""
    best = (45, None)
    for i in np.nonzero((abs(MID[:, 0] - x) < 60) & (abs(MID[:, 1] - y) < 60))[0]:
        if ES[i] != sid and ES[i] != 65535 and named(ES[i]):
            for n in E[i]:
                if any(ES[f] == sid for f in inc[int(n)]):
                    d = np.hypot(*(XY[n] - (x, y)))
                    if d < best[0]: best = (d, int(ES[i]))
    return best[1]


LS = [LineString(XY[E[e]]) for e in range(M)]; LT = STRtree(LS)


def across_side_street(p, sid, d):
    """a crossing on the line of another street, at its mouth, is a way across that street and not across this one"""
    return d >= 3 and any(ES[e] != sid and LS[e].distance(p) <= min(4, d - 3) for e in LT.query(p.buffer(4)))


def points_on(ln, ch):
    """every place to cross on a stretch of street: (metres along it, what kind)"""
    near = set(); pos = []
    for i in range(0, int(ln.length) + 1, 15): q = ln.interpolate(i); near.update(XT.query_ball_point([q.x, q.y], 34))
    for j in near:
        p = Point(XP[j][:2]); d = ln.distance(p); junction = j >= len(XP) - len(SIG)      # the city's layer has one point for a whole junction
        if d <= (30 if junction else REACH) and (junction or XP[j][3:] == (SN[ES[ch[0]]],) or not across_side_street(p, int(ES[ch[0]]), d)): pos.append((ln.project(p), XP[j][2]))
    for w, k in OVER:
        if w.distance(ln) < .5:
            q = w.intersection(ln); pos += [(ln.project(g.centroid), k) for g in getattr(q, 'geoms', [q]) if not g.is_empty]
    return sorted(pos)


def cumulative(nodes): return np.concatenate([[0], np.cumsum([np.hypot(*(XY[b] - XY[a])) for a, b in zip(nodes, nodes[1:])])])


def edge_gaps():
    """for every edge of a busy street, the distance between the two places to cross on its two sides (NaN elsewhere). Used by the
    spacing component (tools/osm/match_crosswalks.py): a block there is never longer than this"""
    out = np.full(M, np.nan)
    for sid, ch, nodes in runs():
        ln = LineString(XY[nodes])
        if ln.length < 60: continue
        pos = np.array([0.0] + [p for p, k in points_on(ln, ch)] + [ln.length]); cum = cumulative(nodes)
        for i, e in enumerate(ch): j = int(np.clip(np.searchsorted(pos, (cum[i] + cum[i + 1]) / 2), 1, len(pos) - 1)); out[e] = max(EW[e], pos[j] - pos[j - 1])
    return out


def gaps():
    out = []
    for sid, ch, nodes in runs():
        ln = LineString(XY[nodes])
        if ln.length < 250: continue
        seq = [(0.0, 'end')] + points_on(ln, ch) + [(ln.length, 'end')]; cum = cumulative(nodes)
        for (a, ka), (b, kb) in zip(seq, seq[1:]):
            if b - a < STD: continue
            ed = [e for i, e in enumerate(ch) if cum[i + 1] > a + 1 and cum[i] < b - 1]
            out.append(dict(sid=sid, a=a, b=b, ka=ka, kb=kb, ln=ln, ed=ed, veh=float(np.average(VEH[ed], weights=EW[ed]))))
    return out


def beyond(ln, at, kind):
    """a stretch can end where the street changes its name: the walk goes on to the nearest crossing"""
    if kind != 'end': return 0.0, kind
    q = ln.interpolate(at); d, j = XT.query([q.x, q.y]); return float(d), XP[j][2]


def look(g, s):
    """what is on each side of the street at a point of the stretch"""
    ln = g['ln']; q = np.array(ln.interpolate(s).coords[0]); u = np.array(ln.interpolate(min(ln.length, s + 12)).coords[0]) - np.array(ln.interpolate(max(0, s - 12)).coords[0]); u /= np.hypot(*u) or 1
    side = lambda p: 1 if u[0] * (p[1] - q[1]) - u[1] * (p[0] - q[0]) > 0 else 0
    sd = [dict(pop=0.0, stops=[], biz=0, att=[], at={}) for _ in (0, 1)]
    for i in aT.query_ball_point(q, REACH_P): sd[side(AX[i])]['pop'] += AP[i]
    for i in bT.query_ball_point(q, 150): sd[side(BZ[i])]['biz'] += 1
    for i in sT.query_ball_point(q, 75):
        if ln.distance(Point(SXY[i])) < 32: sd[side(SXY[i])]['stops'].append((float(np.hypot(*(SXY[i] - q))), ST['n'][i], int(SDAY[i]), tuple(SXY[i])))
    for k, r in (('school', 220), ('kinder', 150), ('food', 150), ('clinic', 220), ('rail_future', 380)):
        for i in PT[k].query_ball_point(q, r): z = sd[side(P[k][0][i])]; o = (float(np.hypot(*(P[k][0][i] - q))), k, P[k][1][i]); z['att'].append(o); z['at'][o] = P[k][0][i]
    for i in gT.query_ball_point(q, 220): z = sd[side((GR[i]['x'], GR[i]['y']))]; o = (float(np.hypot(GR[i]['x'] - q[0], GR[i]['y'] - q[1])), 'garden', GR[i]['n']); z['att'].append(o); z['at'][o] = (GR[i]['x'], GR[i]['y'])
    for z in sd: z['stops'].sort(); z['att'].sort()
    return q, u, sd


W_ATT = dict(school=1.0, kinder=.4, food=.6, clinic=.5, rail_future=2.0, garden=.7)


def draw(z):
    """how much there is to come for on one side, 0 to about 4"""
    ks = {k for _, k, _ in z['att']}; return min(1.5, sum(o[2] for o in z['stops']) / 250) + sum(W_ATT[k] for k in ks) + min(1.0, z['biz'] / 20)


def reached(g, q, u):
    """there is a way to the kerb on both sides: a house door, a bus stop, another street or a path within 70 m"""
    ok = [False, False]; side = lambda p: 1 if u[0] * (p[1] - q[1]) - u[1] * (p[0] - q[0]) > 0 else 0; ln = g['ln']
    for T, A in ((aT, AX), (sT, SXY), (nT, XY), (WT, WT.data)):
        for i in T.query_ball_point(q, 70):
            if 7 < ln.distance(Point(A[i])) < 60: ok[side(A[i])] = True
    return all(ok)


def paths_at(g):
    """where a footpath or a cycle path comes to the kerb: (metres along the street, on how many sides)"""
    ln = g['ln']; r = []; box = ln.buffer(30)
    for w in PATH:
        if not w.intersects(box) or w.length < 25: continue
        if w.crosses(ln):
            q = w.intersection(ln)
            for z in getattr(q, 'geoms', [q]): r.append((ln.project(z.centroid), 2))
        else:
            for e in (w.coords[0], w.coords[-1]):
                if ln.distance(Point(e)) < 26: r.append((ln.project(Point(e)), 1))
    return r


def best(g):
    ln = g['ln']; pt = paths_at(g); ea, ka = beyond(ln, g['a'], g['ka']); eb, kb = beyond(ln, g['b'], g['kb']); top = None
    lo, hi = g['a'] + max(0, FROM - ea), g['b'] - max(0, FROM - eb); cr = [(ln.project(Point(MID[e])), CRP[e]) for e in g['ed'] if CRP[e]]
    s = lo
    while s <= hi:
        q, u, sd = look(g, s); da, db = s - g['a'] + ea, g['b'] - s + eb; near = min(da, db)
        need = sd[0]['pop'] * draw(sd[1]) + sd[1]['pop'] * draw(sd[0]); hurt = sum(n for p, n in cr if abs(p - s) <= 60)
        stop = min([o[0] for z in sd for o in z['stops']] or [99])
        v = need * min(near, 500) / 80 * (1.25 if stop <= 25 else 1.1 if stop <= 45 else 1) * (1 + .25 * hurt)
        way = max([k for z, k in pt if abs(z - s) <= 8] or [0]); v *= (1, 1.2, 1.6)[way]
        if v > 0 and near >= MIN_WALK and (top is None or v > top[0]) and reached(g, q, u): top = (v, s, q, u, sd, da, db, hurt, way)
        s += STEP
    if not top: return None
    v, s, q, u, sd, da, db, hurt, way = top
    return dict(way=way, v=v, s=s, q=q, u=u, sd=sd, da=da, db=db, hurt=int(hurt), ka=ka, kb=kb)


def compass(v):
    a = (np.degrees(np.arctan2(v[0], v[1])) + 360) % 360; return ['צפון', 'מזרח', 'דרום', 'מערב'][int(((a + 45) % 360) // 90)]


def things(z):
    """what stands on one side, the nearest of each kind, with its place: [kind, name, metres, x, y]. Shops and kindergartens go without a name"""
    out = []; seen = set()
    for m, k, nm in sorted(z['att'], key=lambda a: (a[1] == 'food' and a[2] != 'סופרמרקט', a[0])):
        if k in seen and k not in ('school', 'garden', 'rail_future') or sum(o[0] == k for o in out) > 1: continue
        seen.add(k); p = z['at'][(m, k, nm)]; kind = k
        if k == 'rail_future': kind = 'rail' if PT['rail_now'].query(p)[0] < 60 else 'rail_new'
        if kind == 'food' and nm != 'סופרמרקט': kind = 'grocery'
        out.append([kind, nm if k in ('school', 'garden', 'rail_future', 'clinic') else '', int(round(m)), int(round(p[0])), int(round(p[1]))])
    return sorted(out, key=lambda o: o[2])


def record(g, t):
    ln = g['ln']; n = np.array([-t['u'][1], t['u'][0]]); pa, pb = ln.interpolate(g['a']), ln.interpolate(g['b'])
    def side(z, d): return dict(at=compass(d), pop=int(round(z['pop'], -1)), stops=[[nm, day, int(round(m)), int(p[0]), int(p[1])] for m, nm, day, p in z['stops'][:3]], biz=z['biz'], att=things(z))
    ends = []
    for p, k, d, w in ((pa, t['ka'], t['da'], -t['u']), (pb, t['kb'], t['db'], t['u'])):
        c = cross_street(p.x, p.y, g['sid']); ends.append(dict(k=k, m=int(round(d)), at=compass(w), sid=c if c is not None else -1, x=int(round(p.x)), y=int(round(p.y))))
    ed = np.array(g['ed'], int); f = ed[np.argmin(np.hypot(*(MID[ed] - t['q']).T))]
    return dict(n=SN[g['sid']], sid=g['sid'], edges=base64.b64encode(ed.astype('<i4').tobytes()).decode(), len=int(round(g['b'] - g['a'])), std=200, x=int(round(t['q'][0])), y=int(round(t['q'][1])), e=int(f),
                ang=round(float(np.degrees(np.arctan2(t['u'][1], t['u'][0]))), 1), ends=ends, sides=[side(t['sd'][1], n), side(t['sd'][0], -n)], hurt=t['hurt'], way=t['way'], veh=int(round(VEH[f], -2)), lanes=int(LANES[f]) if LANES[f] < 20 else 0,
                res=int(round(t['sd'][0]['pop'] + t['sd'][1]['pop'], -1)), side=int(round(min(t['sd'][0]['pop'], t['sd'][1]['pop']), -1)), score=int(t['v']))


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('--out', default=os.path.join(ROOT, 'data', 'int.json')); ap.add_argument('--all', action='store_true'); a = ap.parse_args()
    R = []
    for g in gaps():
        if g['veh'] < 8000: continue
        t = best(g)
        if t: R.append(record(g, t))
    R.sort(key=lambda r: -r['score'])
    if a.all:
        print(json.dumps(R, ensure_ascii=False)); return
    seen = json.load(open(os.path.join(HERE, 'crossings_seen.json'), encoding='utf8'))
    ok = []
    for r in R:
        s = next((q for q in seen['ok'] if q['n'] == r['n'] and np.hypot(q['x'] - r['x'], q['y'] - r['y']) <= 40), None)
        if s: ok.append(r)
    I = load('int'); I['cross'] = ok; json.dump(I, open(a.out, 'w', encoding='utf8'), ensure_ascii=False, separators=(',', ':'))
    print('candidates', len(R), 'kept', len(ok), 'missing from the list', [q['n'] for q in seen['ok'] if not any(q['n'] == r['n'] and np.hypot(q['x'] - r['x'], q['y'] - r['y']) <= 40 for r in ok)])


if __name__ == '__main__':
    main()
