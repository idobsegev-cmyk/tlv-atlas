"""Section 60: the city with all of the atlas's proposals carried out. An ESTIMATE, written to data/scenario.json and never into lens.json.

Every proposal the site makes (pipeline/data/scenario_inventory.json, written by tools/scenario_inventory.py from the page itself, with the
site's own ids) is turned into a physical change of its edges: a bike path, a lane less, a wider sidewalk, a closed street, a row of trees...
The index is then computed again from the changed attributes by its own rules (the thresholds and weights of crossing_v39, noise_v27,
bike_v19, lens_v18, urban_v58), as differences from today, the way links_v55 and noise_v57 move it. Nothing is added by hand in points. A
proposal that moves no component of the index is listed with no effect, and why. The city's announced plans (fut.json) are not included.

What is assumed, and how two proposals that want the same space are settled: RULES below, copied into the output. The contract of the file:
docs/scenario-v60.md.

  python3 pipeline/scenario_v60.py [--lens data/lens.json] [--out data/scenario.json]        needs numpy and scipy
"""
import argparse, base64, hashlib, json, os, sys
from collections import Counter
import numpy as np
from scipy.sparse import csr_matrix
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lens_v18 import (ROOT, load, dec, u8, enc_u8, lin, wmean, W_WALK_OLD, W_XING, W_LOT, W_TRANSIT, W_TRANSIT_BUSY, BUSY_BPH, XING_WID, PED_FLOOR,
                      WEAK_XING)
from width_v22 import stretches, R, CAP
from noise_v24 import PTS, DIR_SCORE, COMF_NOPATH, COMF_PATH, NOPATH_MAX, STREET_MAX
from noise_v27 import points, XING_VEH, CALM, CALM_MAX
from noise_v57 import BAR, BIKE as NOISE_BIKE
from crossing_v39 import XING_LANES, ANY_SPEED, ANY_LANES, ANY_WIDTH, ANY_VEH, W_SW
import urban_v58 as U

INVENTORY = os.path.join(ROOT, 'pipeline', 'data', 'scenario_inventory.json')
LANE_W = 3.25                    # m, as the drawings (160-fixes LANEW)
PARK_HALF = 1.1                  # m: a parking row of 2.2 m split between the two sidewalks (the sidewalk proposal)
CALM_DB = 2.0                    # dB: the lower end of the range the site quotes for 30 km/h, raised crossings and quiet asphalt
TREE_SPACING_PARK, TREE_SPACING_WALK = 16.5, 8.0   # m between trees: every third parking place, or along a sidewalk (the trees proposal)

CATEGORY = {'pedestrian': 'pedestrian_street', 'bike_link': 'bike_path', 'bike_lane': 'bike_path', 'path_upgrade': 'bike_path', 'contraflow': 'contraflow',
            'bikestreet': 'bike_street', 'bus_lane': 'bus_lane', 'bus_paint': 'bus_lane', 'flex': 'bus_lane', 'busgate': 'bus_gate', 'crossing': 'crossing',
            'road_diet': 'lane_removal', 'sidewalk': 'sidewalk', 'coast_walk': 'trees_shade', 'trees': 'trees_shade', 'shadeway': 'trees_shade',
            'canopy': 'trees_shade', 'slow30': 'calming', 'calm30': 'calming', 'quiet': 'calming', 'cell': 'modal_filter', 'square': 'square',
            'greenman': 'corner', 'scramble': 'corner', 'shadewait': 'corner', 'bulb': 'corner', 'contwalk': 'corner', 'raised': 'corner',
            'openc': 'corner', 'school': 'part_time', 'weekend': 'part_time', 'play': 'part_time', 'lot_front': 'lot_front', 'stop_move': 'stop',
            'noise_src': 'other', 'walk_link': 'other', 'signal_sync': 'signal'}
CATEGORY_HE = {'pedestrian_street': 'מדרחובים', 'bike_path': 'שבילי אופניים', 'contraflow': 'אופניים נגד כיוון התנועה', 'bike_street': 'רחובות אופניים',
               'bus_lane': 'נתיבי תחבורה ציבורית', 'bus_gate': 'רחוב לאוטובוסים בלבד', 'crossing': 'מעברי חצייה', 'lane_removal': 'נתיב פחות לרכב',
               'sidewalk': 'הרחבת מדרכות', 'trees_shade': 'עצים וצל', 'calming': 'האטה ושקט', 'modal_filter': 'חסימת קיצורי דרך', 'square': 'כיכרות',
               'corner': 'צמתים ופינות', 'part_time': 'סגירה בחלק מהזמן', 'lot_front': 'חזיתות לאורך חניונים', 'stop': 'תחנות', 'signal': 'תיאום רמזורים',
               'other': 'אחר'}

WHY = {
    'stop_move': 'המדד לא מודד את המרחק מתחנה לרמזור.',
    'noise_src': 'ההצעה לא מגדירה מה נעשה בכביש הסמוך, ולכן אין כמה הרעש ירד.',
    'walk_link': 'ההצעה לא מגדירה מה משתנה בקטע.',
    'school': 'סגירה בשעות כניסה ויציאה. המדד מתאר יום רגיל.',
    'weekend': 'סגירה בשבת. המדד מתאר יום חול.',
    'play': 'סגירה לשעתיים בשבוע. המדד מתאר יום רגיל.',
    'canopy': 'רכיב הצל מודד צל עצים בלבד, לא בדים.',
    'square': 'אין במדד רכיב לאי שהופך לכיכר. הסביבה סופרת רק גנים מ-30 דונם.',
    'cell': 'כמה תנועה תרד אחרי החסימה לא ידוע: אין מודל תנועה.',
    'bikestreet': 'רחוב משותף עם סימון אינו שביל, והמדד לא נותן ניקוד לסימון ולמהירות ברכיבה.',
    'greenman': 'תזמון רמזורים אינו במדד.', 'scramble': 'תזמון רמזורים אינו במדד.', 'signal_sync': 'תזמון רמזורים אינו במדד.',
    'shadewait': 'צל בסככה אינו נמדד, ושטחו זניח במקטע.',
    'bulb': 'צורת הפינה אינה במדד: רוחב החצייה נמדד לפי הנתיבים או בין חזיתות, לא בפינה.',
    'contwalk': 'מדרכה רציפה על פני רחוב קטן אינה רכיב במדד.',
    'raised': 'הגבהת צומת אינה רכיב במדד, והמהירות בפועל לא ידועה.',
    'openc': 'ראות בפינה אינה רכיב במדד.',
    'none': 'בנתונים של המקטעים האלה אין רכיב שהשינוי מזיז (כבר בציון המלא, לא נמדד, או שאין מקום).',
    'offnet': 'המעבר אינו מקטע ברשת הרחובות, ולכן אין לו ציון.',
    'lost': 'המקום נתפס על ידי הצעה אחרת באותם מקטעים.',
    'gate': 'באותו תרחיש הרחוב הופך לרחוב לאוטובוסים בלבד, ולכן אין בו צורך בנתיב נפרד.',
    'gate_part': 'בחלק מהקטע הרחוב הופך לאוטובוסים בלבד; הנת״צ נספר רק מחוץ לו.',
    'bus_street': 'עוברים כאן אוטובוסים, ולאן יוסטו הקווים לא נבדק. לכן הסגירה לא נכללת בתרחיש.',
}

RULES = {
    'bus_gate': 'A street turned into a bus gate needs no bus lane: on the edges of the gate the lane (bus_lane, bus_paint, flex) is dropped, and outside them it applies.',
    'bus_street': 'A street closed to cars that buses run on (any edge with scheduled peak buses) is not applied: where the lines would go was not examined. '
                  'It is listed, not counted, and takes nothing from other proposals.',
    'closure': 'A street closed to cars replaces every other change that concerns cars on the same edges (bus lanes, bike lanes and paths, lane and sidewalk '
               'changes, calming, crossings). Trees and frontages stay.',
    'lane': 'Each edge has one lane a direction to give away. Order: bus lane, then bike path or lane, then lane removal for the sidewalk. The later ones '
            'are dropped on that edge.',
    'parking': 'Each edge has its parking rows (lens.park; unknown = 2) to give away, at least one. Order: bus lane, bike, sidewalk, trees. Trees that find '
               'no row go on the sidewalk where it is 3.5 m and up, else are dropped on that edge.',
    'same_kind': 'Two proposals of the same kind on one edge change it once.',
    'bus_speed': 'A bus lane changes only the bus-priority component (pri). The faster bus it may bring is not assumed (the site gives it as an upper bound).',
    'path': 'A new path is at road level, both ways, 100. It joins the best network it touches. The bike lens never falls because a path was added.',
    'path_moved': 'A path moved off the sidewalk gives 1.0 m back to the narrower sidewalk (2 m on one side, which side unknown).',
    'lane_removal': 'Two lanes less (one a direction). Where lanes are unknown, 4 are assumed, as the proposal is only made on two-lane streets. Sidewalks '
                    '+3.25 m each where no bike path is built.',
    'trees': 'A crown of 7 m (the upper quartile of the city canopy survey) every 16.5 m in parking places, every 8 m on a sidewalk, on one side: it shades '
             'its share of what is unshaded today. These are grown trees, years after planting.',
    'calming': '2 dB less at 30 km/h with raised crossings or quiet asphalt (lower end of the quoted range); the posted speed becomes 30.',
    'closed_street': 'A closed street is computed as Park HaMesila (section 44): its own traffic is taken out of the noise, and crossing, spacing and building '
                     'width are not measured; the walking floor is 80 before noise. Closing never lowers the walking lens (dropping the crossing components '
                     'alone would).',
    'floor': 'No proposal lowers the combined score of a street: where the weak-link rule of the index would hold an improved street at a lower '
             'figure than today, today stays.',
    'own_effect': "A change's own effect is what it does alone, on today's city. The effects do not add up: proposals overlap, and the whole is computed at once. "
                  "For a single change the reach along the network is held as today.",
    'unchanged': 'Residents, businesses, public places, transit service and the surroundings stay as today; only a new crossing on a hard road changes how far '
                 'one reaches. 2031 is not included.',
}

b64 = lambda a, t: base64.b64encode(np.ascontiguousarray(np.asarray(a, t)).tobytes()).decode('ascii')


class City:
    def __init__(self, path):
        with open(path, encoding='utf-8') as f: Z = self.Z = json.load(f)
        self.md5 = hashlib.md5(open(path, 'rb').read()).hexdigest()
        C, V3, MO, NET = load('core'), load('v3', now=True), load('more'), load('net')
        T = self.T = U.statics(Z)
        m, ew, ES, E = T['m'], T['ew'], T['ES'], T['E']
        self.m, self.ew = m, ew
        et = self.et = dec(V3['edge_type'], np.uint8)
        self.ow = (et & 8) > 0; self.main = (et & 1) > 0
        self.bph = dec(MO['gtfs']['edge_peak'], np.uint16) / 2.0
        self.split = (dec(Z['edge_wblvd'], np.uint8) == 1) | (dec(NET['red'], np.uint8) == 1)
        corr = dec(Z['corr_m'], np.uint8).astype(float); corr[(corr == 0) | (corr == 255)] = np.nan; self.corr = corr
        lx = dec(Z['lanes_xing'], np.uint8).astype(float) / 10; lx[lx == 0] = np.nan; self.lx = lx
        med = dec(Z['x_med'], np.uint8); self.refuge = (med > 0) & (med < 255)
        self.fence = dec(Z['x_bar'], np.uint8) > 0
        self.cw = np.nan_to_num(u8(Z['w_cross']), nan=-1)
        self.sw = dec(Z['sw_dm'], np.uint8)
        park = dec(Z['park'], np.uint8)
        self.rows = np.maximum(np.where(park <= 2, park, 2), 1)
        # one matrix for the mean over the stretch around each edge (the weak-link rule)
        mid = (T['N'][E[:, 0]] + T['N'][E[:, 1]]) / 2; ST = stretches(ES, mid, R)
        r = np.repeat(np.arange(m), [len(s) for s in ST]); c = np.concatenate(ST)
        self.SM = csr_matrix((ew[c], (r, c)), shape=(m, m))
        # who meets whom, for the network a new path joins
        self.inc = [[] for _ in range(len(T['N']))]
        for e, (a, b) in enumerate(E.tolist()): self.inc[a].append(e); self.inc[b].append(e)
        radius = dec(load('lbl')['canopy']['r'], np.uint8)          # crown diameters, metres
        self.crown = float(np.percentile(radius, 75))

        self.A0 = U.arrays(Z)
        self.pre = {p: u8(Z['v58'][p + 'score']) for p in ('', 'f_')}      # the combined score before the urban rule, which urban() starts from
        self.lensZ = {k: u8(Z[k]) for k in ('walk', 'bike', 'transit', 'w_xing', 'w_cross', 'w_front', 'w_shade', 'w_sw', 'w_lot', 'w_wid', 'w_noise',
                                            'w_dest', 'b_path', 'b_net', 'b_comf', 'b_street', 't_freq', 't_acc', 't_speed', 't_pri', 't_rapid')}
        self.R0 = U.reached(T, self.lensZ['w_xing'])
        self.S0 = dict(db=dec(Z['noise_db'], np.uint8).astype(float), veh=dec(Z['veh'], np.uint16).astype(float) * 100, vsrc=dec(Z['veh_src'], np.uint8).copy(),
                       ped=dec(V3['edge_ped'], np.uint8) > 0, shade=dec(Z['shade_walk'], np.uint8).astype(float) / 100, sw=self.sw.astype(float),
                       lanes=lx.copy(), lanes_off=np.zeros(m), block=dec(Z['block_m'], np.uint16).astype(float), cross=self.lensZ['w_cross'].copy(),
                       path=self.lensZ['b_path'].copy(), net=self.lensZ['b_net'].copy(), bdirs=dec(Z['bdirs'], np.uint8).copy(),
                       bq=dec(Z['bq'], np.uint8).copy(), ebike=dec(Z['edge_bike'], np.uint8).copy(), pri=self.lensZ['t_pri'].copy(),
                       lot=self.lensZ['w_lot'].copy(), bclass=dec(Z['bclass'], np.uint8).copy(), spd=dec(Z['x_spd'], np.uint8).astype(float),
                       contra=np.zeros(m, bool), no_cars=np.zeros(m, bool), slow=np.zeros(m, bool), gate=np.zeros(m, bool))
        stored = self.A0['score']
        got = U.urban(dict(self.A0, score=self.pre[''], f_score=self.pre['f_']), T, self.R0)[0]
        off = np.nanmax(np.abs(np.round(got[''][0] * 100) - np.round(stored * 100)))
        if off > 0: sys.exit('the urban step does not reproduce today (%s): run pipeline/rebuild_lens.py first' % off)
        self.base = got['']

    def state(self):
        return {k: v.copy() for k, v in self.S0.items()}

    # ------------------------------------------------------------ the index of a state, as differences from today
    def stretch_mean(self, v):
        ok = ~np.isnan(v); num = self.SM @ np.where(ok, v, 0); den = self.SM @ ok.astype(float)
        with np.errstate(all='ignore'): return np.where(den > 0, num / den, np.nan)

    def score(self, S, reach=None):
        m, S0, Z = self.m, self.S0, self.lensZ
        out = {}
        # shade
        w_shade = Z['w_shade'].copy(); k = S['shade'] > S0['shade'] + 1e-9
        w_shade[k] = np.clip(w_shade[k] + lin(S['shade'][k], 0.60, 0.15) - lin(S0['shade'][k], 0.60, 0.15), 0, 1)
        # sidewalk
        w_sw = Z['w_sw'].copy(); sw_ok = (S0['sw'] < 254)
        k = sw_ok & (S['sw'] > S0['sw']) & ~np.isnan(w_sw)
        w_sw[k] = np.clip(w_sw[k] + lin(S['sw'][k] / 10, 3.5, 1.5) - lin(S0['sw'][k] / 10, 3.5, 1.5), 0, 1)
        closed = S['no_cars'] & ~S0['ped']
        w_sw[closed] = 1.0
        w_wid = np.where(closed, np.nan, Z['w_wid'])
        w_cross = np.where(closed, np.nan, S['cross'])
        w_lot = S['lot']

        # crossing: the lanes (or width) term, the traffic term and the spacing term, each where it is measured
        def terms(T_):
            div = np.where(self.split | self.refuge, 2.0, 1.0)
            assumed = np.where(T_['lanes_off'] > 0, np.where(np.isnan(self.lx), 4.0, self.lx), self.lx)
            lanes = np.maximum(assumed - T_['lanes_off'], 1.0)
            wt = np.where(~np.isnan(lanes), lin(lanes / div, *XING_LANES), lin(self.corr / div, *XING_WID))
            wv = lin(T_['veh'], *XING_VEH)
            once = lanes / div; wid = self.corr / div
            s_l = np.where(~np.isnan(once), lin(once, *ANY_LANES), lin(wid, *ANY_WIDTH))
            s_v = np.where(T_['vsrc'] == 3, 1.0, lin(T_['veh'], *ANY_VEH))
            spd = np.where(T_['spd'] == 255, np.nan, T_['spd'])
            anyw = np.fmin(np.fmin(lin(spd, *ANY_SPEED), s_l), s_v)
            anyw = np.where(np.isnan(spd) | np.isnan(s_l), np.nan, np.where(self.fence, 0.0, anyw))
            gap = np.where(np.isnan(T_['cross']) | np.isnan(anyw), T_['cross'], np.fmax(T_['cross'], anyw))
            return wt, wv, gap
        t0 = dict(S0)
        # where a lane is taken and nobody counted them, compare with four lanes, not with the building width
        t0['lanes_off'] = np.where(S['lanes_off'] > 0, 1e-12, 0.0)
        a, b = terms(t0), terms(S)
        xing = Z['w_xing']
        n = sum((~np.isnan(x)).astype(int) for x in a)
        d = sum(np.nan_to_num(y - x) for x, y in zip(a, b)) / np.maximum(n, 1)
        xing = np.where(np.isnan(xing), np.nan, np.where(np.abs(d) < 0.002, xing, np.clip(xing + d, 0, 1)))
        xing = np.where(closed, np.nan, xing)

        # walking: the block of crossing_v39 without noise, then the noise points; a closed street keeps the floor
        W = {k: float(v) for k, v in W_WALK_OLD.items() if k != 'noise'}; W.update(xing=float(W_XING), lot=float(W_LOT), sw=W_SW)

        def block(c):
            al = wmean([(c[k], W[k]) for k in W])[0]; no = wmean([(c[k], W[k]) for k in W if k != 'front'])[0]
            return np.where(self.main | (al >= no), al, no)
        c0 = {'dest': Z['w_dest'], 'cross': Z['w_cross'], 'front': Z['w_front'], 'shade': Z['w_shade'], 'wid': Z['w_wid'], 'xing': Z['w_xing'], 'lot': Z['w_lot'], 'sw': Z['w_sw']}
        c1 = dict(c0, cross=w_cross, shade=w_shade, wid=w_wid, xing=xing, lot=w_lot, sw=w_sw)
        dp0, dp1 = points(S0['db']) / 100, points(S['db']) / 100
        dp0 = np.where(S0['db'] > 0, dp0, 0); dp1 = np.where(S['db'] > 0, dp1, 0)
        d = np.nan_to_num(block(c1) - block(c0))
        walk0 = Z['walk']
        base = walk0 - dp0 + d
        base = np.where(closed, np.maximum(base, PED_FLOOR), base)
        walk = np.where((np.abs(d) < 0.002) & (S['db'] == S0['db']) & ~closed, walk0, np.clip(base + dp1, 0, 1))
        walk = np.where(closed, np.fmax(walk, walk0), walk)

        # cycling: the two formulas of the index, with and without a path
        comf = np.clip(Z['b_comf'] + np.nan_to_num(w_shade - Z['w_shade']) / 3, 0, 1)
        npts = lambda db: np.where(db > 0, points(db), 0) * NOISE_BIKE / 100
        bclass = S['bclass']
        other = np.select([bclass == 2, bclass == 1], [DIR_SCORE['busy'], DIR_SCORE['medium']], DIR_SCORE['quiet'])
        newp = (S['path'] != S0['path']) & ~np.isnan(S['path'])
        path = np.where(newp, np.where(S['bdirs'] == 1, (S['bq'] / 10 + other) / 2, S['path']), S['path'])
        path = np.where(newp, np.fmax(path, np.nan_to_num(S0['path'])), path)
        base_pts = np.where(np.isnan(Z['b_street']), np.nan, Z['b_street'] * STREET_MAX)
        moved = (S['bclass'] != S0['bclass']) | S['contra']
        pts = np.array(base_pts)
        for k in np.nonzero(moved)[0]:
            name = ('quiet', 'medium', 'busy', 'carfree')[int(bclass[k])]
            pts[k] = 55.0 if S['contra'][k] else max(PTS[(name, bool(self.ow[k]))], np.nan_to_num(base_pts[k]) if bclass[k] == 3 else 0)

        def nopath(p, cf, db):
            calm = np.isclose(p, 55) & ~self.ow
            v = p / 100 + COMF_NOPATH * cf + np.where(calm, CALM / 100, 0)
            return np.minimum(v + npts(db), np.where(calm, CALM_MAX, NOPATH_MAX))

        def onpath(bp, net, cf, db):
            return np.clip(0.6 * bp + 0.15 * np.nan_to_num(net) + COMF_PATH * cf + npts(db), 0, 1)
        had, has = ~np.isnan(S0['path']), ~np.isnan(path)
        bike0 = Z['bike']
        d_np = np.nan_to_num(nopath(pts, comf, S['db']) - nopath(base_pts, Z['b_comf'], S0['db']))
        d_p = np.nan_to_num(onpath(path, S['net'], comf, S['db']) - onpath(S0['path'], S0['net'], Z['b_comf'], S0['db']))
        built = np.fmax(onpath(path, S['net'], comf, S['db']), bike0)
        bike = np.where(has & had, bike0 + d_p, np.where(has, built, bike0 + d_np))
        same = (~moved & (S['db'] == S0['db']) & ~newp & (np.abs(np.nan_to_num(w_shade - Z['w_shade'])) < 0.002) & (np.nan_to_num(S['net']) == np.nan_to_num(S0['net'])))
        bike = np.where(same | np.isnan(bike0), bike0, np.clip(bike, 0, 1))
        b_street = np.where(np.isnan(base_pts), np.nan, pts / STREET_MAX)

        # transit: only the bus-priority component moves
        busy = self.bph >= BUSY_BPH

        def transit(pri):
            p = {'freq': Z['t_freq'], 'acc': Z['t_acc'], 'speed': Z['t_speed'], 'pri': pri, 'rapid': Z['t_rapid']}
            return wmean([(p[k], np.where(busy, W_TRANSIT_BUSY[k], W_TRANSIT[k]).astype(float)) for k in p])[0]
        dt = np.nan_to_num(transit(S['pri']) - transit(Z['t_pri']))
        tr = np.where(np.abs(dt) < 0.002, Z['transit'], np.clip(Z['transit'] + dt, 0, 1))

        # combined: the mean of the lenses with the weak link, as the earlier steps, then the urban index on top
        def comb(w, b, t, x):
            s = (w + b + t) / 3; xs = self.stretch_mean(x); return np.where(xs < WEAK_XING, np.minimum(s, xs + CAP), s)
        pre = np.clip(self.pre[''] + np.nan_to_num(comb(walk, bike, tr, xing) - comb(Z['walk'], Z['bike'], Z['transit'], Z['w_xing'])), 0, 1)
        A = dict(self.A0, walk=walk, bike=bike, transit=tr, score=pre, w_xing=xing, b_path=path, b_net=S['net'], b_street=b_street, t_pri=S['pri'])
        if reach is None: reach = U.reached(self.T, xing)
        sc, su, st, utr = U.urban(A, self.T, reach)[0]['']
        sc = np.fmax(sc, self.base[0])                 # no proposal lowers a street (RULES: floor)
        w_noise = Z['w_noise'].copy(); k = S['db'] != S0['db']; w_noise[k] = np.clip((BAR[1] - S['db'][k]) / (BAR[1] - BAR[0]), 0, 1)
        out.update(score=sc, walk=walk, bike=bike, transit=tr, u_street=st, u_surr=su, w_cross=w_cross, w_xing=xing, w_shade=w_shade, w_sw=w_sw,
                   w_wid=w_wid, w_lot=w_lot, w_noise=w_noise, b_path=path, b_net=S['net'], b_comf=comf, b_street=b_street, t_pri=S['pri'])
        return out

    def mean(self, v, ed=None):
        v = v if ed is None else v[ed]; w = self.ew if ed is None else self.ew[ed]; ok = ~np.isnan(v)
        return float((v[ok] * w[ok]).sum() / w[ok].sum()) if ok.any() else None

    # ------------------------------------------------------------ one proposal as a physical change
    def claims(self, o):
        """what a proposal takes from the street: 'all' (closed), 'lane', 'row' (parking), or nothing"""
        t, w, ops = o['type'], o['w'], o['ops']
        if t == 'pedestrian': return 'all', 0
        if t == 'bus_paint': return 'lane', 0
        if t == 'bus_lane': return ('row', 0) if w.get('ln') == 'one' else ('lane', 0)
        if t == 'flex': return 'row', 0
        if t in ('bike_lane', 'bike_link'): return 'lane', 1
        if t == 'path_upgrade': return ('row' if w.get('park') else 'lane'), 1
        if t == 'contraflow': return ('row', 1) if w.get('park') else (None, 1)
        if t == 'road_diet' or (t == 'coast_walk' and w.get('two')): return 'lane', 2 if not w.get('bike') else 1
        if t == 'sidewalk': return 'row', 2
        if t in ('trees', 'shadeway', 'coast_walk'): return ('row' if w.get('park') else None), 3
        return None, 9

    def apply(self, S, o, ed):
        """changes the state on the edges ed; returns False when the type has no component in the index"""
        t, w = o['type'], o['w']
        if t in ('crossing',) and not o['id'].startswith('gw-pair'):
            k = ed[~S['no_cars'][ed] & ~np.isnan(self.lensZ['w_cross'][ed])]
            std = np.full(len(k), float(o['xing']['std'])) if o.get('xing') else np.where(self.main[k] | self.split[k], 200.0, 100.0)
            gap = np.full(len(k), float(o['xing']['gap'])) if o.get('xing') else std
            S['block'][k] = np.minimum(S['block'][k], gap)
            S['cross'][k] = np.fmax(S['cross'][k], np.clip((2 * std - S['block'][k]) / std, 0, 1))
        elif t == 'pedestrian':
            k = ed[~S['no_cars'][ed]]
            db = S['db'][k]; own = 54.5 + 10 * np.log10(np.maximum(S['veh'][k], 1) / 2200)
            quiet = 10 * np.log10(np.maximum(10 ** (db / 10) - 10 ** (own / 10), 10 ** 4.5))
            S['db'][k] = np.where(db > 0, np.minimum(db, np.round(quiet)), db)
            S['veh'][k] = 0; S['vsrc'][k] = 3; S['ped'][k] = True; S['no_cars'][k] = True; S['bclass'][k] = 3
        elif t in ('bus_lane', 'bus_paint', 'flex', 'busgate'):
            k = ed[~np.isnan(S['pri'][ed])]; S['pri'][k] = 1.0
            if t == 'busgate':
                k = ed[~S['no_cars'][ed]]; S['gate'][k] = True
                S['veh'][k] = np.minimum(S['veh'][k], self.bph[k] * 14 * 2)
                S['bclass'][k] = np.where(self.bph[k] >= 20, 2, np.where(self.bph[k] >= 6, 1, 0))
        elif t == 'contraflow':
            k = ed[np.isnan(S['path'][ed]) & (S['bclass'][ed] == 0)]; S['contra'][k] = True
        elif t in ('bike_link', 'bike_lane', 'path_upgrade'):
            if t == 'bike_link' and not (w.get('heavy') or w.get('gw') or w.get('ped') or w.get('x')): return False
            self.path(S, ed)
            if t == 'path_upgrade' and not w.get('gw'):
                k = ed[(self.S0['bq'][ed] <= 7) & (self.sw[ed] < 254)]; S['sw'][k] = np.minimum(np.maximum(S['sw'][k], self.sw[k] + 10.0), 253)
        elif t == 'road_diet' or (t == 'coast_walk' and w.get('two')):
            both = t == 'road_diet'
            S['lanes_off'][ed] = np.maximum(S['lanes_off'][ed], 2 if both else 1)
            if t == 'road_diet' and w.get('bike'): self.path(S, ed)
            else:
                k = ed[self.sw[ed] < 254]
                S['sw'][k] = np.minimum(np.maximum(S['sw'][k], self.sw[k] + 10 * (LANE_W if both else LANE_W / 2)), 253)
                self.plant(S, ed, TREE_SPACING_WALK)
        elif t == 'sidewalk':
            k = ed[self.sw[ed] < 254]; S['sw'][k] = np.minimum(np.maximum(S['sw'][k], self.sw[k] + 10 * PARK_HALF), 253)
        elif t == 'trees':
            self.plant(S, ed, TREE_SPACING_PARK if w.get('park') else TREE_SPACING_WALK)
        elif t == 'coast_walk':
            self.plant(S, ed, TREE_SPACING_PARK if w.get('park') else TREE_SPACING_WALK)
        elif t == 'shadeway':
            # the proposal's own split: trees where there is room (a parking row, or a sidewalk of 3.5 m and up), cloth elsewhere (not counted)
            park = dec(self.Z['park'], np.uint8)[ed]
            self.plant(S, ed[(park > 0) & (park != 255)], TREE_SPACING_PARK)
            self.plant(S, ed[((park == 0) | (park == 255)) & (self.sw[ed] >= 35) & (self.sw[ed] < 254)], TREE_SPACING_WALK)
        elif t == 'lot_front':
            k = ed[~np.isnan(S['lot'][ed])]; S['lot'][k] = 1.0
        elif t in ('slow30', 'calm30', 'quiet'):
            k = ed[~S['no_cars'][ed] & ~S['slow'][ed]]; S['slow'][k] = True
            S['db'][k] = np.where(S['db'][k] > 0, S['db'][k] - CALM_DB, S['db'][k])
            if t != 'quiet': S['spd'][k] = np.where(S['spd'][k] == 255, 255, np.minimum(S['spd'][k], 30))
        else:
            return False
        return True

    def path(self, S, ed):
        ed = ed[~S['no_cars'][ed]]
        if not len(ed): return
        near = set()
        for e in ed:
            for n in self.T['E'][e]: near.update(self.inc[n])
        nets = [self.S0['net'][f] for f in near if not np.isnan(self.S0['path'][f]) and not np.isnan(self.S0['net'][f])]
        k = ed[~(np.nan_to_num(S['path'][ed]) >= 0.999)]
        new = np.isnan(self.S0['path'][k])
        S['bdirs'][k[new]] = 2; S['bq'][k] = 10; S['ebike'][k] = 1
        S['path'][k] = 1.0
        if nets: S['net'][ed] = np.fmax(np.nan_to_num(S['net'][ed]), max(nets))

    def plant(self, S, ed, spacing):
        ed = ed[~np.isnan(self.lensZ['w_shade'][ed])]
        add = min(1.0, self.crown / spacing) * 0.5
        s0 = self.S0['shade'][ed]
        S['shade'][ed] = np.maximum(S['shade'][ed], s0 + (1 - s0) * add)


def allocate(city, props):
    """which edges each proposal keeps, by the rules of RULES. Returns {id: (edges, lost edges, ids that took them)}"""
    m = city.m
    order = {'all': 0, 'lane': 1, 'row': 1, None: 1}
    closed = [None] * m; lane = [None] * m; rows = [[] for _ in range(m)]
    res = {}
    gate = {}
    for o in sorted(props, key=lambda o: o['id']):
        if o['type'] == 'busgate':
            for e in o['ed']: gate.setdefault(e, o['id'])

    def key(o):
        claim, rank = city.claims(o)
        return (order[claim], rank, -len(o['ed']), o['id'])
    for o in sorted(props, key=key):
        claim, rank = city.claims(o)
        t = o['type']; keep, lost, by = [], [], Counter()
        family = CATEGORY[t]
        if o.get('bus_street'):
            res[o['id']] = (np.array([], int), [], [])
            continue
        for e in o['ed']:
            taker = None
            if family == 'bus_lane' and e in gate: taker = gate[e]
            elif closed[e] and closed[e][1] != family and t not in ('trees', 'shadeway', 'lot_front', 'coast_walk'): taker = closed[e][0]
            elif claim == 'all': closed[e] = (o['id'], family)
            elif claim == 'lane':
                if lane[e] is None: lane[e] = (o['id'], family)
                elif lane[e][1] != family: taker = lane[e][0]
            elif claim == 'row':
                if family not in [f for _, f in rows[e]]:
                    if len(rows[e]) < city.rows[e]: rows[e].append((o['id'], family))
                    elif not (t in ('trees', 'shadeway', 'coast_walk') and 35 <= city.sw[e] < 254): taker = rows[e][-1][0]
            if taker: lost.append(e); by[taker] += 1
            else: keep.append(e)
        res[o['id']] = (np.array(keep, int), lost, [i for i, _ in by.most_common(3)])
    return res, key


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--lens', default=os.path.join(ROOT, 'data', 'lens.json'))
    ap.add_argument('--out', default=os.path.join(ROOT, 'data', 'scenario.json'))
    a = ap.parse_args()
    city = City(a.lens); T, ew, Z, m = city.T, city.ew, city.Z, city.m
    with open(INVENTORY, encoding='utf-8') as f: props = json.load(f)
    for o in props:
        if o['id'].startswith('gw-pair'): o['type'] = 'signal_sync'
        o['ed'] = [int(e) for e in o['ed']]
        o['bus_street'] = o['type'] == 'pedestrian' and bool((city.bph[o['ed']] > 0).any())
    gates = {o['id'] for o in props if o['type'] == 'busgate'}
    gate_ed = {e for o in props if o['id'] in gates for e in o['ed']}
    unknown = {o['type'] for o in props} - set(CATEGORY)
    if unknown: sys.exit('new kinds of proposal without a rule: %s' % unknown)
    alloc, key = allocate(city, props)

    S = city.state(); modelled = {}
    for o in sorted(props, key=key):
        ed = alloc[o['id']][0]
        modelled[o['id']] = city.apply(S, o, ed) if len(ed) else bool(o['ed']) and city.claims(o)[0] is not None and not o['bus_street']
    after = city.score(S)
    today = dict(city.score(city.state(), city.R0))
    assert np.nanmax(np.abs(today['score'] - city.base[0])) < 1e-9, 'an unchanged state must give today'

    base_city = {k: city.mean(today[k]) for k in ('score', 'walk', 'bike', 'transit')}
    nh = dec(load('extra')['node_hood'], np.uint8); hoodnames = [h['name'] for h in T['X']['hoods']]
    changes = []; cache = {}
    for o in sorted(props, key=lambda o: o['id']):
        ed0 = np.array(o['ed'], int); ed, lost, by = alloc[o['id']]
        eff, why, note = None, None, None
        gated = CATEGORY[o['type']] == 'bus_lane' and any(e in gate_ed for e in lost)
        if not len(ed0): why = WHY['offnet']
        elif o['bus_street']: why = WHY['bus_street']
        elif gated and not len(ed): why = WHY['gate']
        elif not modelled[o['id']]: why = WHY.get(o['type'], WHY['none'])
        elif not len(ed): why = WHY['lost']
        else:
            one = city.state()
            if city.apply(one, o, ed):
                sig = tuple((k, np.nonzero(one[k] != city.S0[k])[0].tobytes(), one[k][one[k] != city.S0[k]].tobytes()) for k in one)
                sig = (sig, ed0.tobytes())
                if sig not in cache:
                    s = city.score(one, city.R0)
                    d = {k: (city.mean(s[k], ed0), city.mean(today[k], ed0)) for k in ('score', 'walk', 'bike', 'transit')}
                    e = {k: (None if x is None else round((x - y) * 100, 2)) for k, (x, y) in d.items()}
                    e['city'] = round((city.mean(s['score']) - base_city['score']) * 100, 4)
                    cache[sig] = e if any(e.values()) else None
                eff = cache[sig]
                if eff is None: why = WHY['none']
            else: why = WHY.get(o['type'], WHY['none'])
        row = {'id': o['id'], 'type': o['type'], 'cat': CATEGORY[o['type']], 'title': o['title'], 'what': o['what'], 'street': o['street'],
               'hood': int(Counter(nh[T['E'][ed0, 0]].tolist()).most_common(1)[0][0]) if len(ed0) else None, 'x': o['x'], 'y': o['y'], 'len': int(round(float(ew[ed0].sum()))),
               'ed': b64(ed0, np.int32), 'eff': eff}
        if why: row['why'] = why
        if o['bus_street']: row['bus_street'] = 1
        if gated and len(ed): row['note'] = WHY['gate_part']
        if lost: row['dropped'] = len(lost); row['by'] = by
        changes.append(row)

    # ---- what the page swaps in
    keep = lambda new, old: np.where((np.abs(np.nan_to_num(new) - np.nan_to_num(old)) < 0.005) & (np.isnan(new) == np.isnan(old)), old, new)
    edges = {}
    for k in ('score', 'walk', 'bike', 'transit', 'u_street', 'u_surr', 'w_cross', 'w_xing', 'w_shade', 'w_sw', 'w_wid', 'w_lot', 'w_noise', 'b_path',
              'b_net', 'b_comf', 'b_street', 't_pri'):
        edges[k] = enc_u8(keep(after[k], today[k]))
    db = np.clip(np.round(S['db']), 0, 255)
    edges.update(noise_db=b64(db, np.uint8), veh=b64(np.round(S['veh'] / 100), np.uint16), veh_src=b64(S['vsrc'], np.uint8),
                 shade_walk=b64(np.round(S['shade'] * 100), np.uint8), sw_dm=b64(np.round(S['sw']), np.uint8), block_m=b64(np.round(S['block']), np.uint16),
                 bdirs=b64(S['bdirs'], np.uint8), bq=b64(S['bq'], np.uint8), edge_bike=b64(S['ebike'], np.uint8), bclass=b64(S['bclass'], np.uint8),
                 edge_ped=b64(np.where(S['no_cars'], 1, dec(load('v3', now=True)['edge_ped'], np.uint8)), np.uint8),
                 lanes_xing=b64(np.where(S['lanes_off'] > 0, np.round(np.maximum(np.where(np.isnan(city.lx), 4, city.lx) - S['lanes_off'], 1) * 10),
                                         np.nan_to_num(city.lx) * 10), np.uint8))
    eh = T['eh']; hoods = []
    for h, o in enumerate(Z['hoods']):
        if not o: hoods.append(None); continue
        i = np.nonzero(eh == h)[0]; q = {}
        for k, v in (('score', 'score'), ('walk', 'walk'), ('bike', 'bike'), ('transit', 'transit'), ('surr', 'u_surr'), ('street', 'u_street')):
            x, y = city.mean(after[v], i), city.mean(today[v], i)
            if x is not None:
                q[k] = round(float(o.get(k, y * 100)) + (x - y) * 100, 1)
        hoods.append(q)

    def buckets(v):
        ok = ~np.isnan(v); h, _ = np.histogram(v[ok] * 100, bins=[0, 30, 50, 70, 101], weights=ew[ok]); return [round(float(x), 1) for x in h / h.sum() * 100]
    summary = {k: [round(base_city[k] * 100, 1), round(city.mean(after[k]) * 100, 1)] for k in base_city}
    cats = {}
    for c in changes:
        q = cats.setdefault(c['cat'], {'label': CATEGORY_HE[c['cat']], 'n': 0, 'scored': 0, 'edges': set()})
        q['n'] += 1; q['scored'] += c['eff'] is not None; q['edges'].update(dec(c['ed'], np.int32).tolist())
    for q in cats.values(): q['km'] = round(float(ew[list(q.pop('edges'))].sum()) / 1000, 1)
    touched = sorted({e for o in props for e in alloc[o['id']][0].tolist() if modelled[o['id']]})
    out = {'v': 1, 'estimate': True, 'base_lens_md5': city.md5, 'edges_n': m,
           'city': {'scores': summary, 'km_share_0_30_50_70': [buckets(today['score']), buckets(after['score'])],
                    'km_changed_score': round(float(ew[np.nan_to_num(np.abs(after['score'] - today['score'])) >= 0.005].sum()) / 1000, 1),
                    'km_physical': round(float(ew[touched].sum()) / 1000, 1)},
           'hoods': hoods, 'categories': cats, 'rules': RULES, 'changes': changes, 'edges': edges}
    with open(a.out, 'w', encoding='utf-8') as f: json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
    print(json.dumps({'city': summary, 'buckets': out['city']['km_share_0_30_50_70'], 'km_changed_score': out['city']['km_changed_score'],
                      'changes': len(changes), 'with_effect': sum(c['eff'] is not None for c in changes), 'dropped': sum('dropped' in c for c in changes),
                      'categories': {k: [v['n'], v['scored'], v['km']] for k, v in sorted(cats.items())},
                      'top_hoods': sorted([(hoodnames[h], Z['hoods'][h]['score'], q['score']) for h, q in enumerate(hoods) if q], key=lambda t: t[1] - t[2])[:8]},
                     ensure_ascii=False))


if __name__ == '__main__':
    main()
