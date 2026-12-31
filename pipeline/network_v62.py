"""Section 62: the new network proposals of the scenario: paths and bridges the network does not have, new public gardens, bus priority along
whole lines, bike routes from neighbourhoods to the employment areas, and (for the far-reaching alternative) more car-free streets.

Writes pipeline/data/network_proposals.json, which scenario_v60 scores. It is committed; CI runs only scenario_v60. Run again after any change
of lens.json or of the raw layers.

  python3 pipeline/network_v62.py                                       needs numpy, scipy, shapely, pillow

Land (owner's answer of 31.12): public only. A path or a bridge approach may lie on a road parcel, an existing municipal garden, or open land
that an approved plan designates as public open space, path or road; a new garden only on such open land or a municipal (Ahuzot) surface lot.
Nothing designated private, no public-building or cemetery parcel, no building, no active construction site. There is no owner field in the
city's open layers, so land of the third kind is marked "ownership not verified". Barriers (the Ayalon area of the city's layer 509, the Yarkon,
the railway) are crossed only by a proposed bridge or an existing link of the network. Not checked: slope, utilities, structure, listing.

Choosing: greedy, by the score a candidate adds to the streets x the residents of those streets, streets that score low counted more.
"""
import heapq, json, math, os, sys, time
from multiprocessing import Pool
import numpy as np
from PIL import Image, ImageDraw
from scipy.spatial import cKDTree
from shapely.geometry import shape, Point, LineString, Polygon
from shapely.ops import unary_union, transform
from shapely.strtree import STRtree
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lens_v18 import ROOT, load, dec
import scenario_v60 as S60
import graph_v62 as G

OUT = os.path.join(ROOT, 'pipeline', 'data', 'network_proposals.json')
CELL = 2.0
WALK_M, BIKE_M = 1200, 3750      # 15 minutes
MIN_VALUE = 30.0                 # residents x score points (weighted): below this a candidate is not proposed
BRIDGES_BALANCED = 6
UNVERIFIED = 'הבעלות לא אומתה'
UNKNOWN = ['בעלות בפועל על הקרקע', 'תשתיות תת-קרקעיות', 'שיפועים והפרשי גובה', 'תכניות ושימורים שלא בשכבות שנבדקו']
BAR_HE = {'ayalon': 'נתיבי איילון', 'yarkon': 'הירקון', 'rail': 'מסילת הרכבת'}


def raw(name):
    with open(os.path.join(ROOT, 'raw', name + '.geojson'), encoding='utf-8') as f: return json.load(f)['features']


class Land:
    def __init__(self, city):
        pj = load('core')['proj']
        self.prj = lambda x, y, z=None: ((np.asarray(x) - pj['lon0']) * pj['kx'], (np.asarray(y) - pj['lat0']) * pj['ky'])
        N = city.T['N']
        self.x0, self.y0 = N.min(0) - 300; x1, y1 = N.max(0) + 300
        self.w, self.h = int((x1 - self.x0) / CELL), int((y1 - self.y0) / CELL)
        geo = lambda f: transform(self.prj, shape(f['geometry'])).buffer(0) if f['geometry']['type'].endswith('Polygon') else transform(self.prj, shape(f['geometry']))
        LU = [(f['properties']['t_yeud_rashi'] or '', f['properties']['t_yeud_karka'] or '', geo(f)) for f in raw('landuse') if f['geometry']]
        road, openl, bad, rail, water = [], [], [], [], []
        for main, kind, g in LU:
            if 'מסילה' in kind or 'רכבת' in kind: rail.append(g)
            elif 'אפיק מים' in kind: water.append(g)
            elif kind.startswith('דרך') or kind in ('מדרכה', 'שביל', 'שביל להולכי רגל', 'טיילת', 'מדרחוב', 'שצפ כלול בדרך', 'חניה צבורית'): road.append(g)
            elif kind in ('שטח ציבורי פתוח', 'שצ"פ מוצע', 'פארק'): openl.append(g)
            elif main in ('מגורים', 'מסחר', 'תעסוקה', 'מגורים-תעסוקה מעורב', 'מלונאות/תיירות', 'מבנים ומוסדות ציבור', 'בית קברות', 'ללא סיווג', 'אחר') or 'פרטי' in kind:
                bad.append(g)
        self.LU = LU; self.open_polys = openl
        gardens = [geo(f) for f in raw('green_areas') if f['geometry']] + [geo(f) for f in raw('green503') if f['geometry']]
        self.gardens = gardens
        bld = [geo(f) for f in raw('buildings') if f['geometry']]; self.bld = STRtree(bld); self.bld_g = bld
        constr = [geo(f) for f in raw('constr') if f['geometry']]
        streams = [geo(f) for f in raw('streams') if 'ירקון' in (f['properties'].get('teur') or '')]
        with open(os.path.join(ROOT, 'pipeline', 'data', 'ayalon_area.geojson'), encoding='utf-8') as f: ay = [geo(x) for x in json.load(f)['features']]
        tracks = [transform(self.prj, shape(f['geometry'])).buffer(5) for f in raw('railtrack') if f['geometry']]
        r = self.raster
        self.road = r(road); self.open = r(openl); self.garden = r(gardens)
        building = r(bld, grow=1)
        self.bar = {'ayalon': r(ay), 'yarkon': r(water + streams), 'rail': r(rail + tracks)}
        self.barrier = self.bar['ayalon'] | self.bar['yarkon'] | self.bar['rail']
        self.public = (self.road | self.open | self.garden) & ~r(bad) & ~building & ~r(constr)
        self.walk_ok = self.public & ~self.barrier
        E = city.T['E']
        im = Image.new('1', (self.w, self.h), 0); d = ImageDraw.Draw(im)
        for a, b in E.tolist(): d.line([self.px(N[a]), self.px(N[b])], fill=1, width=3)
        self.streets = np.array(im, bool)

    def px(self, p):
        return ((p[0] - self.x0) / CELL, (p[1] - self.y0) / CELL)

    def raster(self, geoms, grow=0):
        im = Image.new('1', (self.w, self.h), 0); d = ImageDraw.Draw(im)
        for g in geoms:
            for p in getattr(g, 'geoms', [g]):
                if p.geom_type != 'Polygon' or p.is_empty: continue
                d.polygon([self.px(c) for c in p.exterior.coords], fill=1, outline=1 if grow else None)
        return np.array(im, bool)

    def idx(self, P):
        c = ((P[..., 0] - self.x0) / CELL).astype(int); r = ((P[..., 1] - self.y0) / CELL).astype(int)
        return np.clip(r, 0, self.h - 1), np.clip(c, 0, self.w - 1)


def samples(N, pairs, k):
    t = np.linspace(0, 1, k)[None, :, None]
    return N[pairs[:, 0]][:, None, :] * (1 - t) + N[pairs[:, 1]][:, None, :] * t


def net_distance(net, pairs, limit):
    """network distance of each pair, inf past limit"""
    out = np.full(len(pairs), np.inf); by = {}
    for i, (u, v) in enumerate(pairs.tolist()): by.setdefault(u, []).append((i, v))
    for u, L in by.items():
        lim = max(limit[i] for i, _ in L); dist = {u: 0.0}; pq = [(0.0, u)]
        while pq:
            d, a = heapq.heappop(pq)
            if d > dist[a]: continue
            for b, w in net.adj[a]:
                nd = d + w
                if nd <= lim and nd < dist.get(b, 1e18): dist[b] = nd; heapq.heappush(pq, (nd, b))
        for i, v in L: out[i] = dist.get(v, np.inf)
    return out


def route(land, a, b, limit):
    """shortest way from a to b over allowed land, not along or across a street of the network except at its two ends"""
    A, B = np.array(land.px(a)).astype(int), np.array(land.px(b)).astype(int)
    lo = np.maximum(np.minimum(A, B) - 30, 0); hi = np.minimum(np.maximum(A, B) + 31, [land.w, land.h])
    ok = (land.walk_ok[lo[1]:hi[1], lo[0]:hi[0]] & ~land.streets[lo[1]:hi[1], lo[0]:hi[0]])
    yy, xx = np.mgrid[lo[1]:hi[1], lo[0]:hi[0]]
    for p in (A, B):
        ok |= ((xx - p[0]) ** 2 + (yy - p[1]) ** 2 <= 36) & land.public[lo[1]:hi[1], lo[0]:hi[0]]
    s, g = (A[1] - lo[1], A[0] - lo[0]), (B[1] - lo[1], B[0] - lo[0])
    ok[s] = ok[g] = True
    H, W = ok.shape; best = {s: 0.0}; prev = {}; pq = [(0.0, 0.0, s)]; lim = limit / CELL
    while pq:
        _, d, u = heapq.heappop(pq)
        if u == g: break
        if d > best[u]: continue
        for dy, dx, c in ((1, 0, 1), (-1, 0, 1), (0, 1, 1), (0, -1, 1), (1, 1, 1.414), (1, -1, 1.414), (-1, 1, 1.414), (-1, -1, 1.414)):
            v = (u[0] + dy, u[1] + dx)
            if not (0 <= v[0] < H and 0 <= v[1] < W) or not ok[v]: continue
            nd = d + c
            if nd < best.get(v, 1e18):
                h = math.hypot(v[0] - g[0], v[1] - g[1])
                if nd + h > lim: continue
                best[v] = nd; prev[v] = u; heapq.heappush(pq, (nd + h, nd, v))
    if g not in prev: return None
    path = [g]
    while path[-1] != s: path.append(prev[path[-1]])
    path = path[::-1]

    def see(p, q):
        k = int(max(abs(p[0] - q[0]), abs(p[1] - q[1]))) * 2 + 2
        return ok[np.linspace(p[0], q[0], k).round().astype(int), np.linspace(p[1], q[1], k).round().astype(int)].all()
    out = [path[0]]; i = 0
    while i < len(path) - 1:
        j = len(path) - 1
        while j > i + 1 and not see(path[i], path[j]): j -= 1
        out.append(path[j]); i = j
    pts = [[(x + lo[0] + 0.5) * CELL + land.x0, (y + lo[1] + 0.5) * CELL + land.y0] for y, x in out]
    pts[0], pts[-1] = list(a), list(b)
    return pts


def length(pts):
    return float(sum(math.hypot(q[0] - p[0], q[1] - p[1]) for p, q in zip(pts, pts[1:])))


def apart(cands, r):
    """cands best first: keep one of those whose two ends are both near another's"""
    kept = []
    for c in cands:
        a, b = c['pts'][0], c['pts'][-1]
        if not any((math.dist(a, k['pts'][0]) < r and math.dist(b, k['pts'][-1]) < r) or (math.dist(a, k['pts'][-1]) < r and math.dist(b, k['pts'][0]) < r) for k in kept):
            kept.append(c)
    return kept


def walk_candidates(city, land, net):
    N = city.T['N']; P = cKDTree(N).query_pairs(130, output_type='ndarray')
    d = np.hypot(*(N[P[:, 0]] - N[P[:, 1]]).T); P, d = P[d > 25], d[d > 25]
    keep = []
    for i in range(0, len(P), 100000):
        s = samples(N, P[i:i + 100000], 24); r, c = land.idx(s)
        frac = land.walk_ok[r, c].mean(1); own = land.streets[r[:, 4:-4], c[:, 4:-4]].mean(1)
        keep.append(np.nonzero((frac >= 0.8) & (own < 0.15))[0] + i)
    keep = np.concatenate(keep); P, d = P[keep], d[keep]
    lim = np.maximum(3 * d, d + 250)
    nd = net_distance(net, P, lim); k = nd > lim; P, d = P[k], d[k]
    order = np.lexsort((P[:, 1], P[:, 0], np.round(d, 1)))
    raw_c = apart([dict(u=int(P[i, 0]), v=int(P[i, 1]), pts=[N[P[i, 0]].tolist(), N[P[i, 1]].tolist()]) for i in order], 90)
    out = []
    for c in raw_c:
        pts = route(land, N[c['u']], N[c['v']], 1.6 * math.dist(*c['pts']) + 20)
        if pts is None: continue
        out.append(dict(c, pts=pts, len=length(pts), kind='walk', bridge=None))
    return out


def bridge_candidates(city, land, net):
    N = city.T['N']; T = cKDTree(N); P = T.query_pairs(220, output_type='ndarray')
    d = np.hypot(*(N[P[:, 0]] - N[P[:, 1]]).T); P, d = P[d > 30], d[d > 30]
    r, c = land.idx(N); clear = ~land.barrier[r, c]
    k = clear[P[:, 0]] & clear[P[:, 1]]; P, d = P[k], d[k]
    keep, kinds = [], []
    for i in range(0, len(P), 100000):
        s = samples(N, P[i:i + 100000], 80); r, c = land.idx(s); bar = land.barrier[r, c]
        span = bar.sum(1) * d[i:i + 100000] / 80
        off = (~bar & ~land.public[r, c]).sum(1) / 80
        ok = np.nonzero((span >= 8) & (off <= 0.02))[0]
        keep.append(ok + i)
        kinds.extend(max(BAR_HE, key=lambda b: (int(land.bar[b][r[j], c[j]].sum()), b)) for j in ok)
    keep = np.concatenate(keep); P, d = P[keep], d[keep]
    nd = net_distance(net, P, d + 350); k = nd > d + 350; P, d = P[k], d[k]; kinds = [x for x, y in zip(kinds, k) if y]
    order = np.lexsort((P[:, 1], P[:, 0], np.round(d, 1)))
    C = [dict(u=int(P[i, 0]), v=int(P[i, 1]), pts=[N[P[i, 0]].tolist(), N[P[i, 1]].tolist()], len=float(d[i]), kind='bike', bridge=kinds[i]) for i in order]
    return apart(C, 200)


def park_candidates(city, land, net):
    N = city.T['N']; T = cKDTree(N)
    gardens = STRtree(land.gardens); constr = [transform(land.prj, shape(f['geometry'])) for f in raw('constr') if f['geometry']]; ct = STRtree(constr)

    def share(tree, geoms, p):
        near = tree.query(p)
        return unary_union([geoms[i] for i in near]).intersection(p).area / p.area if len(near) else 0.0
    out = []

    def add(p, on, own, name, spaces=0):
        if p.area < 500 or p.area > 60000 or not p.representative_point().within(p): return
        if 4 * math.pi * p.area / p.length ** 2 < 0.2: return                 # a strip is not a garden
        if share(land.bld, land.bld_g, p) > 0.02 or share(ct, constr, p) > 0.05 or share(gardens, land.gardens, p) > 0.2: return
        r, c = land.idx(np.array(p.representative_point().coords[0]))
        if land.barrier[r, c]: return
        ids = T.query_ball_point(p.centroid.coords[0], math.sqrt(p.area) + 80)
        near = sorted((round(Point(N[i]).distance(p), 1), int(i)) for i in ids)
        near = [(d, i) for d, i in near if d <= 40][:6]
        if not near: return
        out.append(dict(geom=p, area_m2=int(round(p.area)), on=on, ownership=own, name=name, parking_spaces=spaces, poi=[[i, d] for d, i in near]))
    # municipal surface lots: the parcel under an Ahuzot point, where an approved plan keeps it public
    public_kinds = ('חניה צבורית', 'שטח ציבורי פתוח', 'שצ"פ מוצע', 'פארק')
    parcels = [(k, g) for _, k, g in land.LU if k in public_kinds or k.startswith('דרך')]; pt = STRtree([g for _, g in parcels])
    lots = []
    spaces = {}
    for f in raw('publots'):
        xy = transform(land.prj, shape(f['geometry'])).coords[0]; spaces[xy] = (f['properties'].get('num_vehicles') or 0, f['properties'].get('description') or '')
    for f in raw('ahuzot'):
        q = Point(transform(land.prj, shape(f['geometry'])).coords[0])
        near = [(math.dist(q.coords[0], xy), v) for xy, v in spaces.items() if math.dist(q.coords[0], xy) < 40]
        v = min(near)[1] if near else (0, '')
        if 'בשטח פתוח' not in v[1]: continue                                  # only a lot the city's own table calls open
        for i in sorted(pt.query(q.buffer(12))):
            g = parcels[i][1]
            if g.distance(q) <= 12:
                add(g, 'lot', 'חניון עילי של אחוזות החוף על קרקע בייעוד ציבורי', f['properties']['shem_chenyon'], v[0] or int(g.area / 28)); lots.append(g); break
    # open land designated public open space that nobody has made a garden
    merged = unary_union([g.buffer(0.5) for g in land.open_polys]).buffer(-0.5)
    free = merged.difference(unary_union(land.gardens + lots).buffer(1))
    for p in sorted(getattr(free, 'geoms', [free]), key=lambda p: (round(p.bounds[0], 1), round(p.bounds[1], 1))):
        add(p.buffer(-2).buffer(2) if p.area > 0 else p, 'open', UNVERIFIED, '')
    res = []
    for o in out:
        parts = getattr(o['geom'], 'geoms', [o['geom']])
        p = max(parts, key=lambda q: q.area)
        if p.area < 500: continue
        o['geom'] = p; o['area_m2'] = int(round(p.area))
        res.append(o)
    return res


NEED_HE = {'food': 'מזון', 'pharmacy': 'בית מרקחת', 'cafe': 'בית קפה'}


def shop_candidates(city, land, net):
    """where a neighbourhood lacks a grocery, a pharmacy or a cafe within 5 minutes (400 m): a ground floor of a municipal community building,
    a kiosk in an existing garden, or a ground floor by the street on a parcel a plan zones for commerce or mixed use; where only homes are
    zoned it needs a change of use, and says so. No new building on empty land, nothing demolished"""
    N = city.T['N']; T = cKDTree(N); pop = city.T['pop']
    far = {k: net.D[k] > 400 for k in ('food', 'pharmacy', 'cafe')}
    zt = STRtree([g for main, k, g in land.LU if main in ('מסחר', 'מגורים-תעסוקה מעורב')])
    ht = STRtree([g for main, k, g in land.LU if main == 'מגורים'])
    civic = [transform(land.prj, shape(f['geometry'])).centroid for f in raw('community') if f['geometry']]; vt = STRtree(civic)
    gt = STRtree([g for g in land.gardens if g.area >= 1500])
    near_pop = np.array([pop[q].sum() for q in T.query_ball_point(N, 400)])
    lack = far['food'] | far['pharmacy'] | far['cafe']
    cand = sorted(np.nonzero(lack & (near_pop >= 800))[0].tolist(), key=lambda i: (-near_pop[i] * sum(far[k][i] for k in far), i))
    out = []; used = []
    for i in cand:
        p = Point(N[i])
        if any(math.dist(N[i], N[j]) < 350 for j in used): continue
        needs = [k for k in ('food', 'pharmacy', 'cafe') if far[k][i]]
        built = len(land.bld.query(p.buffer(30), predicate='intersects'))
        if len(vt.query(p.buffer(40), predicate='intersects')): site = 'civic'
        elif built and len(zt.query(p.buffer(30), predicate='intersects')): site = 'zoned'
        elif far['cafe'][i] and len(gt.query(p.buffer(20), predicate='intersects')): site = 'kiosk'; needs = ['cafe']
        elif built and len(ht.query(p.buffer(30), predicate='intersects')): site = 'homes'
        else: continue
        used.append(i)
        counts = [0, int('food' in needs), int('cafe' in needs), int('pharmacy' in needs), 0, 0, 0]
        if site in ('zoned', 'homes'): counts = [0, counts[1] + 1, counts[2] + 1, counts[3] + 2, 2, 0, 0]
        out.append(dict(node=int(i), needs=needs, counts=counts, site=site))
    return out


def shop_rows(city, land, net):
    chosen = greedy(shop_candidates(city, land, net), 'shops')
    SITE = {'civic': ('קומת קרקע במבנה קהילתי עירוני ליד %s', 'בתוך מבנה ציבורי קיים', 'מבנה קהילתי עירוני קיים', 'curb'),
            'kiosk': ('קיוסק בגינה ליד %s', 'בגינה ציבורית קיימת', 'גינה ציבורית קיימת', 'curb'),
            'zoned': ('מסחר שכונתי ליד %s', 'בקומת קרקע בחזיתות קיימות', 'ייעוד מסחרי או מעורב בתכנית', 'build'),
            'homes': ('מסחר שכונתי ליד %s', 'בקומת קרקע בחזיתות קיימות', 'ייעוד מגורים: דורש שינוי ייעוד', 'build')}
    rows = []; early = 0
    for i, c in enumerate(chosen):
        n = c['node']; h = hood_of(city, n); street = end_name(city, n).replace('ליד ', ''); p = city.T['N'][n]
        r = figures(net.adj, [], [n], 400)[1]['residents']
        site = c['site']; title, where, check, ex = SITE[site]
        early += site != 'homes'
        alts = (['careful'] if site in ('civic', 'kiosk') and early <= 40 else []) + (['balanced'] if site != 'homes' else []) + ['ideal']
        needs = ', '.join(NEED_HE[k] for k in c['needs'])
        cons = ['פתיחה והפעלה תלויות במפעילים ובשוק, לא רק בעירייה', 'יותר פריקה ותנועה ליד הבתים']
        if site == 'homes': cons.append('דורש שינוי ייעוד')
        if site == 'civic': cons.append('מקום במבנה הציבורי על חשבון שימוש אחר')
        rows.append(dict(
            id='nv-shop-%03d' % i, node=n, needs=c['needs'], counts=c['counts'], x=int(round(p[0])), y=int(round(p[1])), len=0, hood=h[0],
            cat='new_shops', exec=ex, alts=alts, site=site, title=title % street,
            what='%d עסקים %s, כולל %s, שחסרים כאן בטווח 5 דקות.' % (sum(c['counts']), where, needs),
            why='חסרים בטווח 400 מ׳: %s. כ-%s תושבים גרים בטווח.' % (needs, thousands(r)),
            net={'joins': 'מוקד יומיומי ב%s, על %s' % (h[1] or 'שכונה', street), 'by': 'walk',
                 'pros': ['%s בטווח 5 דקות הליכה לכ-%s תושבים' % (needs, thousands(r)), 'פחות נסיעות ברכב לקניות קטנות'], 'cons': cons},
            checks={'passed': ['בלי הריסה ובלי בנייה על קרקע פנויה', check], 'unknown': ['אם יש חלל פנוי', 'ביקוש מסחרי', 'היתר לשימוש']},
            ownership='מבנה או קרקע עירוניים' if site in ('civic', 'kiosk') else 'נכס פרטי ככל הנראה: נדרשת הסכמת בעליו', value=round(c['value'])))
    return rows


def centre_rows(city, land, net):
    """a neighbourhood centre where the surroundings are thin (under 50 in the index): shops and services, and on public-building land also a
    clinic and a kindergarten, on a surface parking parcel or an empty parcel zoned for public buildings. A planning proposal: it needs a plan
    and construction"""
    N = city.T['N']; T = cKDTree(N); pop = city.T['pop']; nh = dec(city.T['X']['node_hood'], np.uint8)
    su = dec(city.Z['u_surr'], np.uint8).astype(float); eh = city.T['eh']
    thin = {h for h in range(len(city.T['X']['hoods'])) if ((eh == h) & (su <= 100)).any() and su[(eh == h) & (su <= 100)].mean() < 50}
    schools = [transform(land.prj, shape(f['geometry'])).centroid for f in raw('schools') if f['geometry']]; st = STRtree(schools)
    constr = [transform(land.prj, shape(f['geometry'])) for f in raw('constr') if f['geometry']]; ct = STRtree(constr)
    sites = []
    for main, kind, g in land.LU:
        lot = kind == 'חניה צבורית'
        civic = main == 'מבנים ומוסדות ציבור' and not any(w in kind for w in ('ספר', 'חינוך', 'דת', 'ביטחון'))
        if not (lot or civic) or g.area < 1200 or g.is_empty: continue
        if sum(g.intersection(land.bld_g[i]).area for i in land.bld.query(g)) > 0.02 * g.area: continue
        if len(st.query(g.buffer(15), predicate='intersects')): continue
        if sum(g.intersection(constr[i]).area for i in ct.query(g)) > 0.05 * g.area: continue
        c = g.representative_point(); d, n = T.query(c.coords[0])
        if d > 80 or int(nh[n]) not in thin: continue
        sites.append((-float(pop[T.query_ball_point(N[n], 500)].sum()), int(n), lot, int(g.area)))
    cand = []; used = []
    for minus, n, lot, area in sorted(sites):
        if -minus < 300 or any(math.dist(N[n], N[j]) < 450 for j in used): continue
        used.append(n)
        needs = ['food', 'pharmacy', 'cafe'] + ([] if lot else ['clinic', 'kinder'])
        cand.append(dict(node=n, needs=needs, counts=[0, 4, 5, 8, 8, 1, 0, 2], lot=lot, area=area))
    rows = []
    chosen = greedy(cand, 'centres')
    in_balanced = round(0.6 * len(chosen))      # the order is by value, low-scoring streets counted more: the first 60% are in the balanced alternative
    for i, c in enumerate(chosen):
        n = c['node']; h = hood_of(city, n); street = end_name(city, n).replace('ליד ', ''); p = N[n]
        r = figures(net.adj, [], [n], 400)[1]['residents']
        what = 'מסחר ושירותים (כ-25 עסקים ושני מוקדים ציבוריים)' + ('' if c['lot'] else ', מרפאה וגן ילדים') + (' במקום חניון עילי.' if c['lot'] else ' על מגרש ריק בייעוד ציבורי.')
        rows.append(dict(
            id='nv-centre-%03d' % i, node=n, needs=c['needs'], counts=c['counts'], x=int(round(p[0])), y=int(round(p[1])), len=0, hood=h[0],
            cat='new_centre', exec='build', alts=['balanced', 'ideal'] if c['lot'] or i < in_balanced else ['ideal'], site='lot' if c['lot'] else 'civic_land', area_m2=c['area'],
            title='מרכז שכונתי ליד %s' % street, what=what, why='סביבה דלה ביעדים. כ-%s תושבים במרחק 400 מ׳.' % thousands(r),
            net={'joins': 'מוקד חדש ב%s, על %s' % (h[1] or 'שכונה', street), 'by': 'walk',
                 'pros': ['יעדים יומיים בהליכה לכ-%s תושבים' % thousands(r), 'סיבה ללכת ברחובות שמסביב'],
                 'cons': ['הצעה תכנונית: דורשת תב״ע ובנייה', 'עסקים נפתחים רק אם יש ביקוש'] + (['מקומות חניה נגרעים, אלא אם נבנה חניון תת-קרקעי'] if c['lot'] else ['המגרש שמור לצורכי ציבור: תחרות עם שימושים אחרים'])},
            checks={'passed': ['אין מבנים במגרש', 'ייעוד חניה ציבורית' if c['lot'] else 'ייעוד למבנים ומוסדות ציבור', 'לא בית ספר ולא אתר בנייה'],
                    'unknown': ['בעלות בפועל', 'אם מסחר מותר בייעוד', 'שימוש נוכחי', 'ביקוש']},
            ownership=UNVERIFIED, parking_spaces=int(c['area'] / 28) if c['lot'] else 0, value=round(c['value'])))
    return rows


def area_of_hoods(city, land):
    """north of the Yarkon, the centre, the south and Jaffa: by where a neighbourhood's residents are"""
    N = city.T['N']; pop = city.T['pop']; nh = dec(city.T['X']['node_hood'], np.uint8); pj = load('core')['proj']
    river = np.argwhere(land.raster([transform(land.prj, shape(f['geometry'])) for f in raw('streams') if 'ירקון' in (f['properties'].get('teur') or '')]))
    rx = river[:, 1] * CELL + land.x0; ry = river[:, 0] * CELL + land.y0
    out = []
    for h in range(len(city.T['X']['hoods'])):
        k = nh == h
        if not k.any(): out.append(None); continue
        w = pop[k] + 1e-9; x, y = (N[k] * w[:, None]).sum(0) / w.sum()
        d = np.abs(rx - x); near = d < max(300.0, float(d.min()) + 50)
        lon, lat = x / pj['kx'] + pj['lon0'], y / pj['ky'] + pj['lat0']
        out.append('north' if y > float(np.median(ry[near])) else 'centre' if lat >= 32.062 else 'jaffa' if lon < 34.766 else 'south')
    return out


def job_centres(city):
    """the five nodes with the most business floor area around them, 1.5 km apart at least"""
    N = city.T['N']; jobs = CTX['jobs']; cell = {}
    for i in np.nonzero(jobs)[0]: cell.setdefault((int(N[i, 0] // 250), int(N[i, 1] // 250)), []).append(int(i))
    tot = {c: sum(jobs[i] for d in ((a, b) for a in (-1, 0, 1) for b in (-1, 0, 1)) for i in cell.get((c[0] + d[0], c[1] + d[1]), ())) for c in cell}
    centres = []
    for c in sorted(tot, key=lambda c: (-tot[c], c)):
        node = max(cell[c], key=lambda i: (jobs[i], -i))
        if all(math.dist(N[node], N[k]) > 1500 for k, _ in centres): centres.append((node, tot[c]))
        if len(centres) == 5: break
    return centres


def terrace_rows(city, net, changes):
    """cafe terraces and kiosks on a street closed to cars that already has businesses along it: one place for every 100 m, 2 at least and 6 at
    most. Whether they open depends on the market, so the score is also given without them"""
    T = city.T; N = T['N']; rows = []
    for c in changes:
        if c['type'] != 'pedestrian': continue
        nodes = sorted({int(x) for e in (dec(c['ed'], np.int32) if isinstance(c['ed'], str) else c['ed']) for x in T['E'][e]})
        have = T['W'][nodes, 1:6].sum(1)
        if have.sum() < 5: continue
        ed = dec(c['ed'], np.int32) if isinstance(c['ed'], str) else np.array(c['ed'])
        n = nodes[int(have.argmax())]; h = hood_of(city, n); k = int(min(6, max(2, city.ew[ed].sum() // 100))); p = N[n]
        r = figures(net.adj, [], [n], 400)[1]['residents']
        rows.append(dict(
            id='nv-terrace-%03d' % len(rows), node=n, needs=['cafe'], counts=[0, 0, k, 0, 0, 0, 0], x=int(round(p[0])), y=int(round(p[1])), len=0,
            hood=h[0], cat='new_shops', exec='paint', alts=c['alts'], site='terrace', example='shade', change=c['id'],
            title='בתי קפה ודוכנים ברחוב הסגור ליד %s' % end_name(city, n).replace('ליד ', ''),
            what='במקום שהמכוניות מפנות: כ-%d מקומות ישיבה ודוכנים בחזית עסקים קיימים, עם עצים, סוככים ופרגולות.' % k,
            why='יש כאן כבר עסקים. כ-%s תושבים במרחק 400 מ׳.' % thousands(r),
            net={'joins': 'חלק מהסגירה של הרחוב', 'by': 'walk', 'pros': ['מקום לשבת בצל', 'יותר סיבות לבוא ברגל'],
                 'cons': ['פתיחה תלויה במפעילים ובשוק', 'קולות אנשים בשעות הערב']},
            checks={'passed': ['עסקים קיימים לאורך הקטע'], 'unknown': ['ביקוש', 'היתרים', 'מקום לעצים מעל תשתיות']},
            ownership='רחוב ציבורי', value=0))
    return rows


def station_rows(city, net):
    """bike-share stations where the city's network leaves a gap: NACTO's spacing is one every 300 m or so (examples.nacto). Set cover over
    residents: each time the street corner that serves the most residents still short of a station. The index counts up to 2 within 400 m"""
    N = city.T['N']; T = cKDTree(N); pop = city.T['pop']; have = city.T['W'][:, 8]
    around = T.query_ball_point(N, 300); count = np.array([have[q].sum() for q in around])
    rows = []
    for level, alts, floor in ((0, ['careful', 'balanced', 'ideal'], 1200), (0, ['balanced', 'ideal'], 300), (1, ['ideal'], 600)):
        short = np.where(count <= level, pop, 0.0)
        heap = [(-short[q].sum(), i) for i, q in enumerate(around)]; heapq.heapify(heap)
        while heap:
            g, i = heapq.heappop(heap); q = around[i]; now = pop[q][count[q] <= level].sum()
            if now < floor: continue
            if now < -g - 1e-6: heapq.heappush(heap, (-now, i)); continue       # gains only fall, so the top of the heap is the best
            count[q] += 1
            h = hood_of(city, i); street = end_name(city, i).replace('ליד ', '')
            r = int(round(pop[around[i]].sum(), -2))
            rows.append(dict(
                id='nv-bs-%03d' % len(rows), node=i, needs=[], counts=[0] * 8 + [1], x=int(round(N[i, 0])), y=int(round(N[i, 1])), len=0, hood=h[0],
                cat='bike_share', exec='paint', alts=alts, example='nacto', title='תחנת אופניים שיתופיים ליד %s' % street,
                what='תחנה על המדרכה או בשולי הרחוב, במקום שבו אין מספיק תחנות במרחק 300 מ׳.',
                why='כ-%s תושבים במרחק 300 מ׳.' % thousands(r),
                net={'joins': 'משלימה את רשת התחנות ב%s' % (h[1] or 'עיר'), 'by': 'bike', 'pros': ['אופניים בטווח הליכה קצר, גם אל התחנות והרכבת'],
                     'cons': ['תופסת מעט מדרכה או חניה', 'דורשת תפעול ופיזור אופניים']},
                checks={'passed': ['על רחוב קיים'], 'unknown': ['רוחב המדרכה בנקודה', 'שיקולי המפעיל']}, ownership='רחוב ציבורי', value=0))
    return rows


# ------------------------------------------------------------ choosing
CTX = {}


def value(pick, base, cand):
    """(value, per-edge score difference) of adding cand to the picked links and parks, whose score and reach are base"""
    city, net, pop_e, weight = CTX['city'], CTX['net'], CTX['pop_e'], CTX['weight']
    links = pick['links'] + ([(cand['u'], cand['v'], cand['len'])] if 'u' in cand else [])
    parks = pick['parks'] + ([cand] if 'poi' in cand else [])
    shops = pick['shops'] + ([cand] if 'counts' in cand else [])
    ends = [cand['u'], cand['v']] if 'u' in cand else [cand['node']] if 'counts' in cand else []
    R = net.reach(city.lensZ['w_xing'], links, base[1], near=ends, shops=shops, radius=800 if 'u' in cand else 420) if ends else base[1]
    sc = score_of(links, parks, R, shops)
    d = np.nan_to_num(sc - base[0])
    return float((np.maximum(d, 0) * 100 * pop_e * weight).sum()), sc, R


def score_of(links, parks, R, shops=()):
    city, net = CTX['city'], CTX['net']
    S = city.state(); c = net.change(links, parks, shops)
    S['dest'] = np.clip(S['dest'] + c['dest'], 0, 1); S['rapid'] = np.clip(S['rapid'] + c['rapid'], 0, 1)
    return city.score(S, R, dict(city.T, sea=c['sea']))['score']


def alone(cand):
    return value({'links': [], 'parks': [], 'shops': []}, CTX['base'], cand)[0]


def greedy(cands, label):
    with Pool(os.cpu_count()) as pool: first = pool.map(alone, cands, chunksize=4)
    heap = [(-v, i) for i, v in enumerate(first) if v >= MIN_VALUE]; heapq.heapify(heap)
    pick = {'links': [], 'parks': [], 'shops': []}; base = CTX['base']; chosen = []; t = time.time()
    while heap:
        _, i = heapq.heappop(heap); c = cands[i]
        v, sc, R = value(pick, base, c)
        if v < MIN_VALUE: continue
        if heap and v < -heap[0][0] * 0.999: heapq.heappush(heap, (-v, i)); continue
        chosen.append(dict(c, value=v, alone=first[i])); base = (sc, R)
        if 'u' in c: pick['links'].append((c['u'], c['v'], c['len']))
        if 'poi' in c: pick['parks'].append(c)
        if 'counts' in c: pick['shops'].append(c)
        if len(chosen) % 20 == 0: print(label, len(chosen), 'left', len(heap), round(v), int(time.time() - t), 's', flush=True)
    print(label, 'candidates', len(cands), 'chosen', len(chosen), flush=True)
    return chosen


# ------------------------------------------------------------ what each one connects
def reach_from(adj, start, lim):
    dist = {start: 0.0}; pq = [(0.0, start)]
    while pq:
        d, a = heapq.heappop(pq)
        if d > dist[a]: continue
        for b, w in adj[a]:
            nd = d + w
            if nd <= lim and nd < dist.get(b, 1e18): dist[b] = nd; heapq.heappush(pq, (nd, b))
    return dist


def figures(adj, extra, ends, lim):
    """residents and business floor area in reach from the end that gains most"""
    pop, jobs = CTX['city'].T['pop'], CTX['jobs']; best = None
    A = adj
    B = list(adj) if extra else adj
    for a, b, L in extra:
        B[a] = B[a] + [(b, L)]; B[b] = B[b] + [(a, L)]
    for s in ends:
        q = [reach_from(G_, s, lim) for G_ in (A, B)]
        f = [{'residents': int(round(sum(pop[i] for i in r) / 10) * 10), 'jobs_m2': int(round(sum(jobs[i] for i in r) / 100) * 100)} for r in q]
        g = f[1]['residents'] - f[0]['residents'] + (f[1]['jobs_m2'] - f[0]['jobs_m2']) / 100
        if best is None or g > best[0]: best = (g, f[0], f[1])
    return best[1], best[2]


def names_at(city, nodes):
    SN = city.T['SN']; ES = city.T['ES']
    s = []
    for n in nodes:
        for e in city.inc[n]:
            nm = SN[ES[e]]
            if nm and not nm.isdigit() and nm not in s: s.append(nm)
    return s


def end_name(city, n):
    """the street at a node, or the nearest named one"""
    s = names_at(city, [n])
    if s: return s[0]
    for i in CTX['tree'].query(city.T['N'][n], 30)[1]:
        s = names_at(city, [int(i)])
        if s: return 'ליד ' + s[0]
    return 'סביבה בלי שם רחוב'


def hood_of(city, n):
    X = city.T['X']; h = int(dec(X['node_hood'], np.uint8)[n])
    return (h, X['hoods'][h]['name']) if h < len(X['hoods']) else (None, '')


def thousands(v):
    return format(int(v), ',')


def main():
    t0 = time.time(); again = '--streets-only' in sys.argv       # keeps the links and gardens of the file, redoes the rest
    city = S60.City(os.path.join(ROOT, 'data', 'lens.json')); net = G.Net(city)
    T = city.T; N, E, ew = T['N'], T['E'], T['ew']; n, m = len(N), city.m
    CTX.update(city=city, net=net, tree=cKDTree(N))
    today = city.base[0]
    CTX['base'] = (score_of([], [], city.R0), city.R0)
    assert np.nanmax(np.abs(CTX['base'][0] - today)) < 1e-9, 'no link and no park must give today'
    deg = np.maximum(np.bincount(E.ravel(), minlength=n), 1); share = T['pop'] / deg
    CTX['pop_e'] = share[E[:, 0]] + share[E[:, 1]]
    CTX['weight'] = np.where(np.nan_to_num(today, nan=1) < 0.5, 2.0, np.where(np.nan_to_num(today, nan=1) < 0.7, 1.5, 1.0))
    jobs = np.zeros(n); biz = [f for f in raw('business') if f['geometry'] and f['geometry']['coordinates']]
    B = np.array([shape(f['geometry']).centroid.coords[0] for f in biz])
    land = Land(city); bx, by = land.prj(B[:, 0], B[:, 1])
    area = np.array([min(f['properties'].get('shetach') or 0, 5000) for f in biz], float)
    d, i = CTX['tree'].query(np.c_[bx, by]); np.add.at(jobs, i[d < 150], area[d < 150]); CTX['jobs'] = jobs
    print('land', int(time.time() - t0), 's', flush=True)
    if again:
        with open(OUT, encoding='utf-8') as f: old = json.load(f)
        changes, bike_nets = street_changes(city, land, net)
        old.update(changes=changes, bike_net=bike_nets, shops=centre_rows(city, land, net) + shop_rows(city, land, net) + terrace_rows(city, net, changes) + station_rows(city, net), examples=EXAMPLES,
                   areas=area_of_hoods(city, land), centres=[int(k) for k, _ in job_centres(city)])
        with open(OUT, 'w', encoding='utf-8') as f: json.dump(old, f, ensure_ascii=False, separators=(',', ':'))
        return

    walk = walk_candidates(city, land, net); print('walk candidates', len(walk), int(time.time() - t0), flush=True)
    bridges = bridge_candidates(city, land, net); print('bridge candidates', len(bridges), int(time.time() - t0), flush=True)
    parks = park_candidates(city, land, net); print('park candidates', len(parks), int(time.time() - t0), flush=True)
    private = STRtree([g for main, k, g in land.LU if main in ('מגורים', 'מסחר', 'תעסוקה', 'מגורים-תעסוקה מעורב')])
    private_g = [g for main, k, g in land.LU if main in ('מגורים', 'מסחר', 'תעסוקה', 'מגורים-תעסוקה מעורב')]

    def inside(tree, geoms, q, size):
        return sum(q.intersection(geoms[i]).area if size == 'area' else q.intersection(geoms[i]).length for i in tree.query(q))
    bridges = [c for c in bridges if inside(land.bld, land.bld_g, LineString(c['pts']), 'm') <= 3]
    walk = [c for c in walk if inside(land.bld, land.bld_g, LineString(c['pts']), 'm') <= 3 and inside(private, private_g, LineString(c['pts']), 'm') <= 3]
    parks = [c for c in parks if inside(private, private_g, c['geom'], 'area') <= 0.05 * c['geom'].area]
    bridges = greedy(bridges, 'bridges')
    walk = greedy(walk, 'walk')
    parks = greedy(parks, 'parks')

    # ---------------- links
    links = []
    for i, c in enumerate(bridges + walk):
        br = c['bridge']; u, v = c['u'], c['v']; a, b = end_name(city, u), end_name(city, v)
        hu, hv = hood_of(city, u), hood_of(city, v)
        mode, lim = ('bike', BIKE_M) if br else ('walk', WALK_M)
        before, after = figures(net.adj, [(u, v, c['len'])], [u, v], lim)
        pts = np.array(c['pts']); s = np.concatenate([p + (q - p) * np.linspace(0, 1, 40)[:, None] for p, q in zip(pts, pts[1:])])
        r, cc = land.idx(s)
        unv = not br and float((~(land.road | land.garden))[r, cc].mean()) > 0.1 or bool(br and float((~(land.road | land.garden | land.barrier))[r, cc].mean()) > 0.1)
        nd = float(net_distance(net, np.array([[u, v]]), [6000])[0])
        detour = 'במקום %s מ׳ היום' % thousands(round(nd, -1)) if np.isfinite(nd) else 'אין היום מעבר בטווח של 6 ק״מ'
        where = ' ו'.join(dict.fromkeys(x for x in (hu[1], hv[1]) if x))
        joins = ('מחבר את %s מעל %s' % (where or a, BAR_HE[br])) if br else ('פותח מעבר ישיר ב%s' % (where or a))
        pros = ['%s מ׳ הליכה %s' % (thousands(round(c['len'], -1)), detour)]
        if after['residents'] > before['residents']: pros.append('עוד %s תושבים בטווח של 15 דקות %s' % (thousands(after['residents'] - before['residents']), 'באופניים' if br else 'ברגל'))
        if after['jobs_m2'] > before['jobs_m2']: pros.append('עוד %s מ״ר של שטחי עסקים בטווח' % thousands(after['jobs_m2'] - before['jobs_m2']))
        cons = (['דורש בנייה: גשר חדש, תכנון והיתרים', 'רמפות או מעליות תופסות שטח בשני הצדדים'] if br else
                ['דורש סלילה ותאורה', 'שיפוע, מפלסים וגדרות בשטח לא נבדקו', 'ייתכן שכבר עוברים כאן בפועל בדרך לא סלולה'])
        if unv: cons.append('חלק מהתוואי על קרקע ש%s' % UNVERIFIED)
        links.append(dict(
            id='nv-%s-%03d' % ('br' if br else 'path', i), kind=c['kind'], bridge=br, u=u, v=v, len=round(c['len'], 1),
            pts=[[int(round(x)), int(round(y))] for x, y in c['pts']], x=int(round(np.mean(pts[:, 0]))), y=int(round(np.mean(pts[:, 1]))),
            hood=hu[0], cat='new_bridge' if br else 'new_path', exec='build', example='yehudit' if br else None,
            title=('גשר להולכים ולאופניים מעל %s' % BAR_HE[br]) if br else 'שביל חדש: %s – %s' % (a, b),
            what=('גשר באורך %s מ׳ בין %s לבין %s. דורש בנייה.' % (thousands(round(c['len'], -1)), a, b)) if br else
                 'שביל באורך %s מ׳ על קרקע ציבורית, בין %s לבין %s.' % (thousands(round(c['len'], -1)), a, b),
            connects={'from': a, 'to': b, 'completes': joins},
            net={'joins': joins, 'pros': pros, 'cons': cons, 'by': mode, 'before': before, 'after': after},
            checks={'passed': ['אין מבנים בתוואי', 'קרקע ציבורית בלבד לפי ייעוד התכנית', 'לא חוצה מגרש פרטי, מוסד ציבור או אתר בנייה'] +
                              ([] if br else ['לא חוצה איילון, ירקון, מסילה או רחוב']), 'unknown': UNKNOWN},
            ownership=UNVERIFIED if unv else 'קרקע בייעוד דרך או גינה ציבורית קיימת', value=round(c['value']),
            alts=(['balanced', 'ideal'] if (not br or i < BRIDGES_BALANCED) else ['ideal'])))

    # ---------------- parks
    out_parks = []
    for i, c in enumerate(parks):
        g = c['geom'].simplify(1.5); node = c['poi'][0][0]; h = hood_of(city, node); street = end_name(city, node)
        cen = c['geom'].representative_point()
        r0 = figures(net.adj, [], [node], 400)[1]
        ends = [p[0] for p in c['poi']]
        around = names_at(city, ends)[:4]
        joins = 'גינה בין %s' % ', '.join(around) if len(around) > 1 else 'גינה ליד %s' % street
        lot = c['on'] == 'lot'
        cons = (['%s מקומות חניה נגרעים' % thousands(c['parking_spaces']), 'ייתכן צורך בחניה חלופית'] if lot else ['דורש פיתוח, נטיעה ותחזוקה'])
        if c['ownership'] == UNVERIFIED: cons.append(UNVERIFIED)
        out_parks.append(dict(
            id='nv-park-%03d' % i, polygon=[[int(round(x)), int(round(y))] for x, y in g.exterior.coords], area_m2=c['area_m2'], on=c['on'],
            poi=c['poi'], links=[], x=int(round(cen.x)), y=int(round(cen.y)), len=0, hood=h[0], cat='new_park', exec='curb' if lot else 'build',
            example='box' if lot else None, parking_spaces=int(c['parking_spaces']),
            title=('גינה במקום חניון %s' % c['name'].strip()) if lot else 'גינה חדשה ב%s' % h[1] if 'בלי שם' in street and h[1] else 'גינה חדשה ליד %s' % street.replace('ליד ', ''),
            what='%s של %s מ״ר%s.' % ('פארק' if c['area_m2'] >= 3000 else 'גינת כיס', thousands(round(c['area_m2'], -1)), ' במקום חניון עילי' if lot else ' על שטח ציבורי פנוי'),
            net={'joins': joins, 'by': 'walk', 'pros': ['גינה במרחק הליכה של 400 מ׳ מ-%s תושבים' % thousands(r0['residents']), 'מקום לעצור בו בדרך ליעדים היומיים'], 'cons': cons},
            checks={'passed': ['אין מבנים בשטח', 'ייעוד ציבורי בתכנית', 'אינו גינה קיימת ואינו אתר בנייה'], 'unknown': UNKNOWN + ['שימוש נוכחי בשטח']},
            ownership=c['ownership'], value=round(c['value']),
            alts=['careful', 'balanced', 'ideal'] if c['area_m2'] < 3000 else ['balanced', 'ideal']))

    changes, bike_nets = street_changes(city, land, net)
    shops = centre_rows(city, land, net) + shop_rows(city, land, net) + terrace_rows(city, net, changes) + station_rows(city, net)
    examples = EXAMPLES
    with open(OUT, 'w', encoding='utf-8') as f:
        json.dump({'v': 1, 'links': links, 'parks': out_parks, 'shops': shops, 'areas': area_of_hoods(city, land), 'centres': [int(k) for k, _ in job_centres(city)], 'changes': changes, 'bike_net': bike_nets, 'examples': examples}, f, ensure_ascii=False, separators=(',', ':'))
    print('links', len(links), 'parks', len(out_parks), 'changes', len(changes), int(time.time() - t0), 's')


def pieces(city, eds):
    """connected pieces of a set of edges, longest first"""
    left = set(eds); E = city.T['E']; out = []
    while left:
        e = min(left); left.remove(e); comp = [e]; q = [e]
        while q:
            a = q.pop()
            for node in E[a]:
                for b in city.inc[node]:
                    if b in left: left.remove(b); comp.append(b); q.append(b)
        out.append(sorted(comp))
    return sorted(out, key=lambda c: (-float(city.ew[c].sum()), c[0]))


def change(city, ident, typ, w, ed, title, what, cat, alts, net_, example, ex):
    T = city.T; e = ed[len(ed) // 2]; p = (T['N'][T['E'][e][0]] + T['N'][T['E'][e][1]]) / 2
    name = T['SN'][T['ES'][e]]
    return dict(id=ident, type=typ, w=w, ed=[int(x) for x in ed], ops=[], title=title, what=what, street=name if name and not name.isdigit() else '',
                x=int(round(p[0])), y=int(round(p[1])), cat=cat, alts=alts, exec=ex, net=net_, example=example,
                checks={'passed': ['על רחוב קיים, בלי הפקעה ובלי הריסה'], 'unknown': ['רוחב מדויק ותכנון תנועה', 'השפעה על התנועה ברחובות סמוכים']})


def programmes(city, out, bus_taken):
    """the same small moves as the atlas's own, carried through whole neighbourhoods: one proposal per neighbourhood and kind, so that each
    alternative changes the map as a network and not as dots"""
    T = city.T; E, ew, ES, SN = T['E'], T['ew'], T['ES'], T['SN']; S0 = city.S0; Z = city.Z
    hoods = T['X']['hoods']; nh = dec(T['X']['node_hood'], np.uint8); eh = nh[E[:, 0]]
    lanes = np.nan_to_num(city.lx, nan=2); park = dec(Z['park'], np.uint8); rows = (park > 0) & (park <= 2)
    sw = city.sw.astype(int); open_ = ~S0['ped']; has = ~np.isnan(S0['path']); spd = S0['spd']
    wx = city.lensZ['w_cross']; u_shop = dec(Z['u_shop'], np.uint8)
    named = np.array([bool(SN[s]) and not SN[s].isdigit() for s in ES])
    shops = T['W'][:, 1:6].sum(1)
    ALL, BI, ID = ['careful', 'balanced', 'ideal'], ['balanced', 'ideal'], ['ideal']

    def add(kind, h, typ, w, mask, title, what, cat, alts, by, pros, cons, example, ex):
        ed = np.nonzero(mask & (eh == h))[0].tolist()
        L = float(ew[ed].sum()) if ed else 0.0
        if L < 150: return
        nm = hoods[h]['name']
        joins = 'רשת של %.1f ק״מ בשכונת %s' % (L / 1000, nm)
        c = change(city, 'nv-%s-%d' % (kind, h), typ, w, ed, title % nm, what % thousands(round(L, -2)), cat, alts,
                   {'joins': joins, 'by': by, 'pros': pros, 'cons': cons}, example, ex)
        c['street'] = ''
        out.append(c)
    for h in range(len(hoods)):
        local = open_ & (S0['bclass'] <= 2)
        add('slow', h, 'calm30', {}, local & (spd != 255) & (spd > 30), 'אזור 30 בשכונת %s', '%s מ׳ רחובות ב-30 קמ״ש, עם מעברים מוגבהים ואספלט שקט.',
            'calming', ALL, 'walk', ['רשת רציפה של רחובות שקטים ובטוחים יותר', 'בלי לקחת נתיב או חניה'], ['נסיעה איטית יותר ברכב ובאוטובוס', 'דורש אכיפה'], 'london', 'curb')
        add('cross', h, 'crossing', {}, open_ & ~np.isnan(wx) & (wx < 0.99), 'מעברי חצייה בשכונת %s', 'מעברי חצייה במרווח התקן לאורך %s מ׳.',
            'crossing', ALL, 'walk', ['ההליכה ליעדים בלי עקיפות', 'בלי לקחת חניה'], ['עוד עצירות לתנועה ולאוטובוסים'], None, 'curb')
        add('contra', h, 'contraflow', {}, open_ & city.ow & (S0['bclass'] == 0) & ~has, 'אופניים בשני הכיוונים בשכונת %s', '%s מ׳ רחובות חד-סטריים שקטים פתוחים לאופניים נגד הכיוון.',
            'contraflow', ALL, 'bike', ['הרשת לאופניים נעשית דו-כיוונית', 'סימון בלבד'], ['דורש תשומת לב בצמתים'], None, 'paint')
        add('walk-a', h, 'sidewalk', {}, open_ & named & rows & (sw < 20), 'מדרכות צרות בשכונת %s: הרחבה במקום חניה', 'מדרכות צרות מ-2 מ׳ מתרחבות לאורך %s מ׳.',
            'sidewalk', BI, 'walk', ['אפשר ללכת זה לצד זה ולעבור עם עגלה או כיסא גלגלים'], ['שורת חניה מתבטלת בקטעים האלה'], None, 'curb')
        add('walk-b', h, 'sidewalk', {}, open_ & named & rows & (sw >= 20) & (sw < 35), 'מדרכות רחבות בשכונת %s', 'מדרכות של 2 עד 3 מ׳ מתרחבות לאורך %s מ׳.',
            'sidewalk', ID, 'walk', ['מדרכה נוחה בכל הדרך'], ['שורת חניה מתבטלת בקטעים האלה'], None, 'curb')
        # every arterial and main street: a lane where the road has one to give, else the parking row (unknown parking = 2 rows, as the index)
        art = open_ & ~has & (city.main | ((S0['bclass'] >= 1) & (S0['bclass'] <= 2)))
        row = park != 0
        unsure = ['שורות החניה ברחוב לא ידועות, ההנחה היא שיש'] 
        add('bike-w4', h, 'path_upgrade', {'gw': True}, art & (lanes >= 4), 'שבילי אופניים ברחובות הרחבים של %s', 'שביל מופרד במקום נתיב, ברחובות של ארבעה נתיבים ומעלה, לאורך %s מ׳.',
            'new_bike', ALL, 'bike', ['רשת אופניים רציפה ומופרדת, בלי לקחת חניה'], ['נתיב אחד פחות לרכב', 'השפעה על התנועה לא חושבה'], 'ppw', 'curb')
        add('bike-w', h, 'path_upgrade', {'gw': True}, art & (lanes >= 3) & (lanes < 4), 'שבילי אופניים ברחובות של שלושה נתיבים ב%s', 'שביל מופרד במקום נתיב לאורך %s מ׳.',
            'new_bike', BI, 'bike', ['רשת אופניים רציפה ומופרדת'], ['נתיב אחד פחות לרכב', 'השפעה על התנועה לא חושבה'], 'ppw', 'curb')
        add('bike-n', h, 'path_upgrade', {'gw': True, 'park': True}, art & (lanes < 3) & row, 'שבילי אופניים ברחובות הראשיים של %s', 'שביל מופרד במקום חניה לאורך %s מ׳.',
            'new_bike', BI, 'bike', ['הרשת מגיעה גם לרחובות בלי נתיב פנוי'], ['שורת חניה מתבטלת'] + unsure, 'ppw', 'curb')
        add('bike-q', h, 'path_upgrade', {'gw': True, 'park': True}, open_ & ~has & ~art & (S0['bclass'] == 0) & ~city.ow & row, 'שבילי אופניים גם ברחובות השכונה: %s', 'שביל מופרד במקום חניה לאורך %s מ׳.',
            'new_bike', ID, 'bike', ['רכיבה מופרדת מכל בית'], ['שורת חניה מתבטלת'] + unsure, 'ppw', 'curb')
        # the heart of the neighbourhood: the local streets around its busiest corner
        nodes = np.nonzero(nh == h)[0]
        if len(nodes) and shops[nodes].sum() >= 20:     # closed only around a real focal point: 20 businesses or institutions within 150 m
            P = T['N'][nodes]; tree = cKDTree(P); score = np.array([shops[nodes[q]].sum() for q in tree.query_ball_point(P, 150)])
            mid = P[int(score.argmax())]
            focal = score.max() >= 20
            near = (np.hypot(*((T['N'][E[:, 0]] + T['N'][E[:, 1]]) / 2 - mid).T) <= 120) & focal
            add('core', h, 'pedestrian', {}, near & open_ & (city.bph == 0) & (S0['bclass'] <= 1), 'לב השכונה בלי מכוניות: %s', '%s מ׳ רחובות סביב מוקד העסקים והמוסדות של השכונה נסגרים לתנועה פרטית, עם גישה לדיירים, לפריקה ולחירום.',
                'pedestrian_street', ID, 'walk', ['מקום מפגש וקניות במרכז השכונה', 'כל הדרכים אליו נפגשות בלי רכב'],
                ['חניה במרכז מתבטלת', 'תנועה עוברת לרחובות סמוכים, וההשפעה לא חושבה'], 'levinsky', 'build')
    # ---- the far-reaching alternative: priority for the smaller bus streets too
    pri = S0['pri']
    more = (~np.isnan(pri)) & (np.nan_to_num(pri) < 0.99) & (city.bph >= 3) & (city.bph < 8) & open_
    for h in range(len(hoods)):
        m = more & ~np.isin(np.arange(city.m), list(bus_taken))
        add('bus2', h, 'bus_lane', {'ln': 'one'}, m, 'עדיפות לאוטובוס גם ברחובות הקטנים של %s', 'עדיפות לאוטובוסים לאורך %s מ׳, בשעות השיא.',
            'bus_corridor', ID, 'bus', ['כל קו בשכונה מתקדם בלי פקק'], ['חניה מתבטלת בשעות השיא', 'דורש אכיפה'], 'kaplan', 'paint')


def street_changes(city, land, net):
    T = city.T; E, ew, ES, SN, m = T['E'], T['ew'], T['ES'], T['SN'], city.m
    Z = city.Z; S0 = city.S0
    with open(S60.INVENTORY, encoding='utf-8') as f: inv = json.load(f)
    pri = S0['pri']; bph = city.bph; lanes = np.nan_to_num(city.lx, nan=2)
    nh = dec(T['X']['node_hood'], np.uint8); hoods = T['X']['hoods']
    out = []
    # ---------------- bus priority along whole lines, where the atlas proposes none yet
    taken = {e for o in inv if S60.CATEGORY.get(o['type']) in ('bus_lane', 'bus_gate', 'pedestrian_street') for e in map(int, o['ed'])}
    want = (~np.isnan(pri)) & (np.nan_to_num(pri) < 0.99) & (bph >= 8) & ~S0['ped']
    by = {}
    for e in np.nonzero(want)[0]:
        nm = SN[ES[e]]
        if int(e) not in taken and nm and not nm.isdigit(): by.setdefault(nm, []).append(int(e))
    u_shop = dec(Z['u_shop'], np.uint8)
    pop_tree = cKDTree(T['N'])
    for nm in sorted(by):
        for k, ed in enumerate(pieces(city, by[nm])):
            L = float(ew[ed].sum())
            if L < 300: continue
            one = float(np.median(lanes[ed])) < 3
            nodes = sorted({int(x) for e in ed for x in E[e]})
            near = sorted({i for q in pop_tree.query_ball_point(T['N'][nodes], 400) for i in q})
            res = int(round(T['pop'][near].sum(), -2))
            hs = []
            for h in (int(nh[x]) for x in nodes):
                if h < len(hoods) and hoods[h]['name'] not in hs: hs.append(hoods[h]['name'])
            buses = int(round(float(np.average(bph[ed], weights=ew[ed]))))
            joins = 'ציר אוטובוסים דרך %s' % ', '.join(hs[:4])
            cons = ['%s נלקח ממכוניות' % ('חניה לאורך המדרכה' if one else 'נתיב'), 'דורש אכיפה', 'השפעה על התנועה לא חושבה: אין מודל תנועה']
            net_ = {'joins': joins, 'by': 'bus', 'pros': ['עדיפות לכ-%d אוטובוסים בשעת שיא לכיוון' % buses, 'כ-%s תושבים במרחק עד 400 מ׳' % thousands(res)], 'cons': cons}
            out.append(change(city, 'nv-bus-%d-%d' % (int(ES[ed[0]]), k), 'bus_lane', {'ln': 'one'} if one else {}, ed, 'נתיב תחבורה ציבורית ברחוב %s' % nm,
                              'עדיפות לאוטובוסים לאורך %s מ׳, %s, עם עדיפות ברמזורים ותחנות מותאמות. התשתית מאפשרת להעלות את תדירות הקווים.' % (thousands(round(L, -1)), 'במקום חניה' if one else 'בנתיב קיים'),
                              'bus_corridor', ['balanced', 'ideal'] if one else ['careful', 'balanced', 'ideal'], net_, 'kaplan', 'paint'))
            # ---- far-reaching: the same line with private through traffic out
            if bph[ed].mean() >= 12 and u_shop[ed].mean() >= 70 and L <= 500:
                out.append(change(city, 'nv-gate-%d-%d' % (int(ES[ed[0]]), k), 'busgate', {}, ed, 'רחוב לאוטובוסים, להולכים ולאופניים: %s' % nm,
                                  'תנועת מעבר פרטית יוצאת מהרחוב; נשמרת גישה לבתים, לפריקה ולחירום.', 'bus_gate', ['ideal'],
                                  {'joins': joins, 'by': 'bus', 'pros': ['אוטובוסים בלי פקקי מעבר', 'פחות רכב ברחוב מסחרי'],
                                   'cons': ['תנועת המעבר עוברת לרחובות אחרים, וההשפעה לא חושבה', 'גישה לרכב פרטי רק לבתים ולפריקה']}, 'busway', 'paint'))
    programmes(city, out, taken)
    # ---------------- far-reaching: local shopping streets without cars
    taken2 = {e for o in inv if S60.CATEGORY.get(o['type']) == 'pedestrian_street' for e in map(int, o['ed'])}
    want = (bph == 0) & (S0['bclass'] <= 1) & (u_shop >= 70) & (u_shop <= 100) & ~S0['ped']
    by = {}
    for e in np.nonzero(want)[0]:
        nm = SN[ES[e]]
        if int(e) not in taken2 and nm and not nm.isdigit(): by.setdefault(nm, []).append(int(e))
    for nm in sorted(by):
        for k, ed in enumerate(pieces(city, by[nm])):
            L = float(ew[ed].sum())
            if not 100 <= L <= 500: continue
            nodes = sorted({int(x) for e in ed for x in E[e]})
            if T['W'][nodes, 1:6].sum() < 0.08 * L: continue                  # a shopping street: 8 businesses per 100 m and up
            h = int(nh[E[ed[0]][0]])
            out.append(change(city, 'nv-ped-%d-%d' % (int(ES[ed[0]]), k), 'pedestrian', {}, ed, 'מדרחוב ברחוב %s' % nm,
                              'סגירה לתנועה פרטית לאורך %s מ׳, עם גישה לדיירים, לפריקה בשעות קבועות ולחירום.' % thousands(round(L, -1)), 'pedestrian_street', ['ideal'],
                              {'joins': 'רחוב מסחרי ב%s' % (hoods[h]['name'] if h < len(hoods) else 'עיר'), 'by': 'walk',
                               'pros': ['כל רוחב הרחוב להולכים', 'חיבור נוח בין העסקים והסביבה'],
                               'cons': ['חניה לאורך הרחוב מתבטלת', 'שעות הפריקה מוגבלות', 'תנועה עוברת לרחובות סמוכים, וההשפעה לא חושבה']}, 'levinsky', 'build'))

    # ---------------- bike routes from neighbourhoods to the employment areas
    N = T['N']; jobs = CTX['jobs']
    centres = job_centres(city)
    has = (~np.isnan(S0['path'])) | S0['no_cars']; quiet = (S0['bclass'] == 0)
    cost = np.where(has, 1.0, np.where(quiet, 1.25, np.where(lanes >= 3, 2.0, 2.5))) * ew
    adjc = [[] for _ in range(len(N))]; low = [[] for _ in range(len(N))]
    for e, (a, b) in enumerate(E.tolist()):
        adjc[a].append((b, cost[e], e)); adjc[b].append((a, cost[e], e))
        if has[e] or quiet[e]: low[a].append((b, float(ew[e]))); low[b].append((a, float(ew[e])))
    CTX['low'] = low

    def shortest(s, g):
        dist = {s: 0.0}; prev = {}; pq = [(0.0, s)]
        while pq:
            d, a = heapq.heappop(pq)
            if a == g: break
            if d > dist[a]: continue
            for b, w, e in adjc[a]:
                if d + w < dist.get(b, 1e18): dist[b] = d + w; prev[b] = (a, e); heapq.heappush(pq, (d + w, b))
        if g not in prev: return []
        path = []
        while g != s: g, e = prev[g]; path.append(e)
        return path[::-1]
    routes = []
    pop = T['pop']
    for h, hd in enumerate(hoods):
        idx = np.nonzero((nh == h) & (pop > 0))[0]
        if pop[idx].sum() < 2000: continue
        mid = (N[idx] * pop[idx, None]).sum(0) / pop[idx].sum(); s = int(idx[np.argmin(np.hypot(*(N[idx] - mid).T))])
        for g, _ in centres:
            if not 1200 < math.dist(N[s], N[g]) < 5500: continue
            path = shortest(s, g)
            if not path: continue
            gap = [e for e in path if not has[e] and not quiet[e]]
            L = float(ew[gap].sum())
            if not 150 <= L <= 3000: continue
            routes.append((float(pop[idx].sum()) / (L + 300), h, s, g, path, gap))
    routes.sort(key=lambda r: (-r[0], r[1], r[3]))
    covered = set(); served = set(); n_pick = 0
    for _, h, s, g, path, gap in routes:
        if h in served: continue
        new = [e for e in gap if e not in covered]
        if float(ew[new].sum()) < 150: continue
        served.add(h); covered.update(new); n_pick += 1
        dest = end_name(city, g).replace('ליד ', ''); ghood = hood_of(city, g)[1]
        total = float(ew[path].sum()); newL = float(ew[new].sum())
        before, after = figures(low, [(int(E[e][0]), int(E[e][1]), float(ew[e])) for e in gap], [s], BIKE_M)
        joins = 'ציר אופניים מ%s אל אזור התעסוקה של %s (%s)' % (hoods[h]['name'], dest, ghood)
        pros = ['מסלול של %.1f ק״מ, מתוכם %s מ׳ חדשים' % (total / 1000, thousands(round(newL, -1))),
                'כ-%s תושבים ב%s מקבלים מסלול רציף' % (thousands(round(pop[nh == h].sum(), -2)), hoods[h]['name'])]
        if after['jobs_m2'] > before['jobs_m2']: pros.append('עוד %s מ״ר של שטחי עסקים בטווח 15 דקות ברחובות נוחים לרכיבה' % thousands(after['jobs_m2'] - before['jobs_m2']))
        wide = [e for e in new if lanes[e] >= 3]; narrow = [e for e in new if lanes[e] < 3]
        base_net = {'joins': joins, 'by': 'bike', 'pros': pros, 'before': before, 'after': after}
        title = 'ציר אופניים: %s – %s' % (hoods[h]['name'], dest)
        for tag, eds, park, alts, cons in (
                ('l', wide, False, ['balanced', 'ideal'], ['נתיב נסיעה אחד נלקח ממכוניות', 'דורש הפרדה בטוחה בצמתים']),
                ('p', narrow, True, ['balanced', 'ideal'], ['חניה לאורך המדרכה מתבטלת', 'דורש הפרדה בטוחה בצמתים'])):
            if eds:
                out.append(change(city, 'nv-bike-%d-%s' % (h, tag), 'path_upgrade', {'park': park, 'gw': True}, sorted(eds), title,
                                  'שביל אופניים בקטעים החסרים, %s מ׳, %s.' % (thousands(round(float(ew[eds].sum()), -1)), 'במקום שורת חניה' if park else 'במקום נתיב נסיעה'),
                                  'new_bike', alts, dict(base_net, cons=cons), 'ppw', 'paint'))
    # ---------------- what the atlas's own bike proposals add to the network
    bike_nets = {}
    for o in sorted(inv, key=lambda o: o['id']):
        if S60.CATEGORY.get(o['type']) not in ('bike_path', 'contraflow') or not o['ed']: continue
        ed = [int(e) for e in o['ed']]
        extra = [(int(E[e][0]), int(E[e][1]), float(ew[e])) for e in ed if not (has[e] or quiet[e])]
        if not extra: continue
        before, after = figures(low, extra, [int(E[ed[0]][0]), int(E[ed[-1]][1])], BIKE_M)
        bike_nets[o['id']] = {'before': before, 'after': after}
    print('street changes', len(out), 'bike routes', n_pick)
    return out, bike_nets


EXAMPLES = {
    'shade': {'title': 'מוסד נאמן: מדריך לשימוש במדדים כמותיים להצללה בתכנון עירוני בישראל (2024)',
              'url': 'https://neaman.org.il/wp-content/uploads/2025/01/Report_Guidelines-for-Applying-Quantitative-Shade-Indicators-in-Urban-Planning_V2.pdf',
              'text': 'לפי המדריך, מדרכה מוצלת במידה מספקת כאשר לפחות 50% משטחה בצל.'},
    'waltham': {'title': 'TfL: The impacts of Low Traffic Neighbourhoods in London', 'url': 'https://content.tfl.gov.uk/tfl-impacts-of-low-traffic-neighbourhoods-feb-2024-acc.pdf',
                'text': 'בשכונות ממותנות תנועה בלונדון נרשמו 50% פחות נפגעי דרכים בתוך השכונה, בלי עלייה ברחובות שבגבולה.'},
    'barcelona': {'title': 'ASPB Barcelona: Superblocks results report', 'url': 'https://www.aspb.cat/wp-content/uploads/2021/10/English-ASPB_salut-carrers-resultsreport-Superblocks.pdf',
                  'text': 'בסופרבלוק של סנט אנטוני בברצלונה ירדו ריכוזי חנקן דו-חמצני ב-25% וחלקיקים ב-17%.'},
    'paris': {'title': 'Ville de Paris: Deplacements en velo 2024', 'url': 'https://cdn.paris.fr/paris/2025/06/02/paris_ra2024-deplacements-en-velo-8-pages-26-05-copie-3dZs.pdf',
              'text': 'בפריז היו בסוף 2024 1,565 ק״מ של צירי אופניים (שבילים, נתיבים, נתיבי אוטובוס פתוחים לאופניים ורחובות דו-כיווניים לאופניים), 78 ק״מ יותר מבשנה הקודמת.'},
    'durham': {'title': 'Headwaters Economics: American Tobacco Trail bridge', 'url': 'https://headwaterseconomics.org/trail/107-nc-am-tobacco-trail-behavior-changes/',
               'text': 'בדרהאם בארצות הברית גשר להולכים ולאופניים מעל כביש מהיר חיבר שני חלקי שביל, והנסיעות בו עלו ב-133% בשנה (2013–2014).'},
    'nacto': {'title': 'Streetsblog NYC: NACTO, put stations close together', 'url': 'https://nyc.streetsblog.org/2015/04/29/nacto-if-you-want-bike-share-to-succeed-put-stations-close-together',
              'text': 'ארגון ערי התחבורה האמריקאי (NACTO) ממליץ על תחנות אופניים שיתופיים במרווח של לא יותר מ-300 מ׳ (1,000 רגל), משום שרוכבים מוכנים ללכת רק כ-5 דקות אל התחנה.'},
    'yehudit': {'title': 'Globes: Controversial Tel Aviv footbridge over Ayalon opens', 'url': 'https://en.globes.co.il/en/article-1001315435',
                'text': 'גשר יהודית מעל איילון בתל אביב, 110 מ׳ להולכי רגל ולאופניים, נפתח בינואר 2020.'},
    'kaplan': {'title': 'Globes: New Tel Aviv bus lane cuts travel time hugely', 'url': 'https://en.globes.co.il/en/article-1001316628',
               'text': 'ברחוב קפלן בתל אביב נתיב קיים הפך ב-2019 לנתיב תחבורה ציבורית; העירייה דיווחה שקווים חוסכים 15%–25% מזמן הנסיעה בשיא.'},
    'ppw': {'title': 'Streetsblog NYC: Results of the new PPW', 'url': 'https://nyc.streetsblog.org/2010/10/22/results-of-the-new-ppw-speeding-down-cycling-up-big/',
            'text': 'בניו יורק (Prospect Park West, 2010) נתיב נסיעה הוחלף בשביל אופניים מוגן דו-כיווני; לפי נתוני אגף התחבורה הרכיבה ביום חול גדלה בערך פי שלושה.'},
    'busway': {'title': 'Streetsblog: NY finds that car-free transitways work', 'url': 'https://sf.streetsblog.org/2019/12/19/ny-finds-that-car-free-transitways-work',
               'text': 'ברחוב 14 בניו יורק (2019) הוגבלה תנועת מעבר פרטית; זמני הנסיעה באוטובוס ירדו ב-22% עד 47% בתקופת הפיילוט.'},
    'london': {'title': 'ETSC: 20mph limits in London', 'url': 'https://etsc.eu/20mph-limits-in-london-linked-to-sharp-fall-in-road-injuries-and-deaths-new-report-finds/',
               'text': 'בלונדון, באזורי 32 קמ״ש (1989–2013), מספר הנפגעים ירד ב-36% לפי מחקר של רשות התחבורה.'},
    'box': {'title': 'NYC Mayor: Greenpoint Box Street Park', 'url': 'https://www.nyc.gov/mayors-office/news/2026/10/after-decades-of-delays--mayor-mamdani-announces-greenpoint-s-bo',
            'text': 'בברוקלין, Box Street Park: חניון לשעבר שהעבודות להפיכתו לפארק החלו ב-2026.'},
    'levinsky': {'title': 'Globes: Levinsky Market is just the start', 'url': 'https://en.globes.co.il/en/article-levinsky-market-is-just-the-start-1001409812',
                 'text': 'בתל אביב רחוב לוינסקי ליד השוק נסגר לרכב בתקופת הקורונה, וכ-15 קטעי רחוב נסגרו לאורך השנים.'},
}


if __name__ == '__main__':
    main()
