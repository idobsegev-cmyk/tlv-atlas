"""Section 60 and 62: the city with the atlas's proposals carried out, in three alternatives. An ESTIMATE, written to data/scenario.json and never
into lens.json.

The proposals are those the site makes (pipeline/data/scenario_inventory.json, written by tools/scenario_inventory.py from the page itself, with
the site's own ids; the trees and shade ones are left out, owner 31.12) and the network proposals of pipeline/data/network_proposals.json
(network_v62). Each is turned into a physical change of its edges, or of the network and the places (graph_v62), and the index is computed again
from the changed attributes by its own rules, as differences from today. Nothing is added by hand in points.

  careful   parking, bus lanes, crossings, sidewalks, calming, pocket gardens: no closures, no lane taken for bikes, no new paths or bridges
  balanced  (default) also lanes on wide roads, new paths, the bridges that connect most, new gardens of every size
  ideal     also streets for buses only and more car-free streets, with home and loading access, and every bridge that pays

What is assumed, and how two proposals that want the same space are settled: RULES below, copied into the output. The contract: docs/scenario-v60.md.

  python3 pipeline/scenario_v60.py [--lens data/lens.json] [--out data/scenario.json]        needs numpy and scipy
"""
import argparse, base64, hashlib, heapq, json, os, sys
from collections import Counter
from multiprocessing import Pool
import numpy as np
from scipy.spatial import cKDTree
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import connected_components, dijkstra
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lens_v18 import (ROOT, load, dec, u8, enc_u8, lin, wmean, RAPID_M, W_WALK_OLD, W_XING, W_LOT, W_TRANSIT, W_TRANSIT_BUSY, BUSY_BPH, XING_WID, PED_FLOOR,
                      WEAK_XING)
from width_v22 import stretches, R, CAP
from noise_v24 import PTS, DIR_SCORE, COMF_NOPATH, COMF_PATH, NOPATH_MAX, STREET_MAX
from noise_v27 import points, XING_VEH, CALM, CALM_MAX
from noise_v57 import BAR, BIKE as NOISE_BIKE
from crossing_v39 import XING_LANES, ANY_SPEED, ANY_LANES, ANY_WIDTH, ANY_VEH, W_SW
import urban_v58 as U
import graph_v62 as G

INVENTORY = os.path.join(ROOT, 'pipeline', 'data', 'scenario_inventory.json')
NETWORK = os.path.join(ROOT, 'pipeline', 'data', 'network_proposals.json')
TREES = {'coast_walk', 'trees', 'shadeway', 'canopy'}     # left out of the scenario (owner, 31.12); shade stays a sentence on street cards
LANE_W = 3.25                    # m, as the drawings (160-fixes LANEW)
PARK_HALF = 1.1                  # m: a parking row of 2.2 m split between the two sidewalks (the sidewalk proposal)
CLOSURE_SHADE = 0.50             # share of the pavement in tree shade on a street closed to cars, once the trees are grown: the level the
#                                  Neaman Institute's 2024 shade guide calls satisfactory (examples.shade). The index gives full marks at 60%
# The scores and map colours are what is EXPECTED, not the best case: what the city builds or paints counts in full, and what also depends on
# others counts by how likely the site judges it (its own judgement, not a measurement; edit here). city.potential is everything at full
LIKELY = {'shops': 0.5,          # new businesses, terraces and neighbourhood centres: the market and the operators
          'freq': 0.6,           # more bus trips out of the time that priority saves: the operator
          'shade': 0.5}          # shade from new planting: trees take years, and not all of them take
FULL = {k: 1.0 for k in LIKELY}
MARKET = ('new_shops', 'new_centre')
CALM_DB = 2.0                    # dB: the lower end of the range the site quotes for 30 km/h, raised crossings and quiet asphalt

CATEGORY = {'pedestrian': 'pedestrian_street', 'bike_link': 'bike_path', 'bike_lane': 'bike_path', 'path_upgrade': 'bike_path', 'contraflow': 'contraflow',
            'bikestreet': 'bike_street', 'bus_lane': 'bus_lane', 'bus_paint': 'bus_lane', 'flex': 'bus_lane', 'busgate': 'bus_gate', 'crossing': 'crossing',
            'road_diet': 'lane_removal', 'sidewalk': 'sidewalk', 'slow30': 'calming', 'calm30': 'calming', 'quiet': 'calming', 'cell': 'modal_filter', 'square': 'square',
            'greenman': 'corner', 'scramble': 'corner', 'shadewait': 'corner', 'bulb': 'corner', 'contwalk': 'corner', 'raised': 'corner',
            'openc': 'corner', 'school': 'part_time', 'weekend': 'part_time', 'play': 'part_time', 'lot_front': 'lot_front', 'stop_move': 'stop',
            'noise_src': 'other', 'walk_link': 'other', 'signal_sync': 'signal'}
CATEGORY_HE = {'pedestrian_street': 'מדרחובים', 'bike_path': 'שבילי אופניים', 'contraflow': 'אופניים נגד כיוון התנועה', 'bike_street': 'רחובות אופניים',
               'bus_lane': 'נתיבי תחבורה ציבורית', 'bus_gate': 'רחוב לאוטובוסים בלבד', 'crossing': 'מעברי חצייה', 'lane_removal': 'נתיב פחות לרכב',
               'sidewalk': 'הרחבת מדרכות', 'calming': 'האטה ושקט', 'modal_filter': 'חסימת קיצורי דרך', 'square': 'כיכרות',
               'corner': 'צמתים ופינות', 'part_time': 'סגירה בחלק מהזמן', 'lot_front': 'חזיתות לאורך חניונים', 'stop': 'תחנות', 'signal': 'תיאום רמזורים',
               'other': 'אחר', 'new_path': 'שבילים חדשים', 'new_bridge': 'גשרים להולכים ולאופניים', 'new_park': 'גינות ופארקים חדשים',
               'new_bike': 'צירי אופניים לאזורי תעסוקה', 'new_shops': 'מסחר ושירותים שכונתיים', 'bike_share': 'תחנות אופניים שיתופיים', 'new_centre': 'מרכזים שכונתיים (הצעה תכנונית)',
               'bus_corridor': 'צירי תחבורה ציבורית'}

WHY = {
    'stop_move': 'המדד לא מודד את המרחק מתחנה לרמזור.',
    'noise_src': 'ההצעה לא מגדירה מה נעשה בכביש הסמוך, ולכן אין כמה הרעש ירד.',
    'walk_link': 'ההצעה לא מגדירה מה משתנה בקטע.',
    'school': 'סגירה בשעות כניסה ויציאה. המדד מתאר יום רגיל.',
    'weekend': 'סגירה בשבת. המדד מתאר יום חול.',
    'play': 'סגירה לשעתיים בשבוע. המדד מתאר יום רגיל.',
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
               'changes, calming, crossings). Frontages stay.',
    'lane': 'Each edge has one lane a direction to give away, two on roads of 4 lanes and up (3 one-way). Order: bus lane, then bike path or lane, then lane removal for the sidewalk. The later ones '
            'are dropped on that edge.',
    'parking': 'Each edge has its parking rows (lens.park; unknown = 2) to give away, at least one. Order: bus lane, bike, sidewalk.',
    'same_kind': 'Two proposals of the same kind on one edge change it once.',
    'bus_speed': 'A bus lane changes only the bus-priority component (pri). The faster bus it may bring is not assumed (the site gives it as an upper bound).',
    'path': 'A new path is at road level, both ways, 100. It joins the best network it touches. The bike lens never falls because a path was added.',
    'path_moved': 'A path moved off the sidewalk gives 1.0 m back to the narrower sidewalk (2 m on one side, which side unknown).',
    'lane_removal': 'Two lanes less (one a direction). Where lanes are unknown, 4 are assumed, as the proposal is only made on two-lane streets. Sidewalks '
                    '+3.25 m each where no bike path is built.',
    'calming': '2 dB less at 30 km/h with raised crossings or quiet asphalt (lower end of the quoted range); the posted speed becomes 30.',
    'closed_shade': 'A street closed to cars is planted as part of the closure: 50% of the pavement in tree shade once grown (Neaman Institute, 2024). '
                    'Awnings and pergolas give shade from the first day but the index measures tree canopy only, so they add no points.',
    'noise': 'Noise here is motor traffic only, and a closed street loses its own traffic; a busy road nearby that reaches it stays. People, cafes and '
             'terraces are never counted as noise. Horns, motorcycles and construction are not separately modelled. A bus-only street keeps its noise: the '
             'buses’ share of it is not known.',
    'closed_street': 'A closed street is computed as Park HaMesila (section 44): its own traffic is taken out of the noise, and crossing, spacing and building '
                     'width are not measured; the walking floor is 80 before noise. Closing never lowers the walking lens (dropping the crossing components '
                     'alone would).',
    'floor': 'No proposal lowers the combined score of a street: where the weak-link rule of the index would hold an improved street at a lower '
             'figure than today, today stays.',
    'own_effect': "A change's own effect is what it does alone, on today's city. The effects do not add up: proposals overlap, and the whole is computed at once. "
                  "For a single change the reach along the network is held as today.",
    'unchanged': 'Residents, businesses, public places, transit service and the surroundings stay as today. 2031 is not included.',
    'new_link': 'A new path or bridge is a way on foot (and by bike) that the network does not have: it changes what the streets around it reach (shops, '
                'public places, junctions, residents, daily needs, rail, sea). It is not a street: it has no score and is not in the city mean.',
    'new_park': 'A new garden is one more garden among the daily needs; one of 3 ha and up counts as the sea and the big parks do.',
    'traffic': 'There is no traffic model: a lane or a street taken from cars makes no other street busier. This flatters the closures and lane removals, '
               'the ideal alternative most.',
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
                       freq=self.lensZ['t_freq'].copy(), dest=self.lensZ['w_dest'].copy(), rapid=self.lensZ['t_rapid'].copy(),
                       contra=np.zeros(m, bool), no_cars=np.zeros(m, bool), slow=np.zeros(m, bool), gate=np.zeros(m, bool))
        stored = self.A0['score']
        got = U.urban(dict(self.A0, score=self.pre[''], f_score=self.pre['f_']), T, self.R0)[0]
        off = np.nanmax(np.abs(np.round(got[''][0] * 100) - np.round(stored * 100)))
        if off > 0: sys.exit('the urban step does not reproduce today (%s): run pipeline/rebuild_lens.py first' % off)
        self.base = got['']

    p_shade = LIKELY['shade']

    def state(self):
        return {k: v.copy() for k, v in self.S0.items()}

    # ------------------------------------------------------------ the index of a state, as differences from today
    def stretch_mean(self, v):
        ok = ~np.isnan(v); num = self.SM @ np.where(ok, v, 0); den = self.SM @ ok.astype(float)
        with np.errstate(all='ignore'): return np.where(den > 0, num / den, np.nan)

    def score(self, S, reach=None, T=None):
        """reach: None, what urban_v58.reached returns, or a function of the crossing scores that returns it"""
        m, S0, Z = self.m, self.S0, self.lensZ
        T = self.T if T is None else T
        out = {}
        # shade
        w_shade = Z['w_shade'].copy(); k = S['shade'] > S0['shade'] + 1e-9
        w_shade[k] = np.clip(w_shade[k] + self.p_shade * (lin(S['shade'][k], 0.60, 0.15) - lin(S0['shade'][k], 0.60, 0.15)), 0, 1)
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
        c1 = dict(c0, dest=S['dest'], cross=w_cross, shade=w_shade, wid=w_wid, xing=xing, lot=w_lot, sw=w_sw)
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

        def transit(pri, rapid, freq):
            p = {'freq': freq, 'acc': Z['t_acc'], 'speed': Z['t_speed'], 'pri': pri, 'rapid': rapid}
            return wmean([(p[k], np.where(busy, W_TRANSIT_BUSY[k], W_TRANSIT[k]).astype(float)) for k in p])[0]
        dt = np.nan_to_num(transit(S['pri'], S['rapid'], S['freq']) - transit(Z['t_pri'], Z['t_rapid'], Z['t_freq']))
        tr = np.where(np.abs(dt) < 0.002, Z['transit'], np.clip(Z['transit'] + dt, 0, 1))

        # combined: the mean of the lenses with the weak link, as the earlier steps, then the urban index on top
        def comb(w, b, t, x):
            s = (w + b + t) / 3; xs = self.stretch_mean(x); return np.where(xs < WEAK_XING, np.minimum(s, xs + CAP), s)
        pre = np.clip(self.pre[''] + np.nan_to_num(comb(walk, bike, tr, xing) - comb(Z['walk'], Z['bike'], Z['transit'], Z['w_xing'])), 0, 1)
        A = dict(self.A0, walk=walk, bike=bike, transit=tr, score=pre, w_xing=xing, b_path=path, b_net=S['net'], b_street=b_street, t_pri=S['pri'],
                 w_dest=S['dest'], t_rapid=S['rapid'], t_freq=S['freq'])
        if reach is None: reach = U.reached(T, xing)
        elif callable(reach): reach = reach(xing)
        sc, su, st, utr = U.urban(A, T, reach)[0]['']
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
        if t == 'road_diet': return 'lane', 2 if not w.get('bike') else 1
        if t == 'sidewalk': return 'row', 2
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
            S['shade'][k] = np.maximum(S['shade'][k], CLOSURE_SHADE)      # the room the cars leave is planted: part of the closure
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
        elif t == 'road_diet':
            S['lanes_off'][ed] = np.maximum(S['lanes_off'][ed], 2)
            if w.get('bike'): self.path(S, ed)
            else:
                k = ed[self.sw[ed] < 254]
                S['sw'][k] = np.minimum(np.maximum(S['sw'][k], self.sw[k] + 10 * LANE_W), 253)
        elif t == 'sidewalk':
            k = ed[self.sw[ed] < 254]; S['sw'][k] = np.minimum(np.maximum(S['sw'][k], self.sw[k] + 10 * PARK_HALF), 253)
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
            elif closed[e] and closed[e][1] != family and t != 'lot_front': taker = closed[e][0]
            elif claim == 'all': closed[e] = (o['id'], family)
            elif claim == 'lane':
                # a wide road has two lanes to give (one for the bus, one for the bike), any other one
                two = city.lx[e] >= (3 if city.ow[e] else 4)
                if lane[e] is None: lane[e] = [(o['id'], family)]
                elif family not in [f for _, f in lane[e]]:
                    if len(lane[e]) < (2 if two else 1): lane[e].append((o['id'], family))
                    else: taker = lane[e][0][0]
            elif claim == 'row':
                if family not in [f for _, f in rows[e]]:
                    if len(rows[e]) < city.rows[e]: rows[e].append((o['id'], family))
                    elif not (t in ('trees', 'shadeway', 'coast_walk') and 35 <= city.sw[e] < 254): taker = rows[e][-1][0]
            if taker: lost.append(e); by[taker] += 1
            else: keep.append(e)
        res[o['id']] = (np.array(keep, int), lost, [i for i, _ in by.most_common(3)])
    return res, key


# bus priority saves running time, and the same buses and drivers then make more trips: 1 / (1 - saving). The savings are the range Tel Aviv
# reported for the Kaplan bus lane (15%-25%, examples.kaplan). Whether the operator runs them is not the city's decision, so scores are
# given with and without (city / city.physical)
FREQ_SAVING = {'careful': 0.15, 'balanced': 0.15, 'ideal': 0.25}

# things a city can do that no component of the index measures: listed, never scored
UNMEASURED = [
    {'id': 'um-market', 'title': 'שוק שבועי בחניונים עיליים', 'text': 'המדד סופר יעדים של יום רגיל, ולא שוק של יום אחד בשבוע.'},
    {'id': 'um-yards', 'title': 'פתיחת חצרות בתי ספר ומגרשי ספורט אחרי שעות הלימודים', 'text': 'בתי ספר ומגרשים כבר נספרים כמקומות ציבוריים; שעות הפתיחה אינן במדד.'},
    {'id': 'um-parking', 'title': 'חניית אופניים שמורה בתחנות רכבת ורק״ל ובמסופים', 'text': 'המדד מודד מרחק הליכה לתחנה, לא אפשרות להגיע אליה באופניים ולחנות.'},
    {'id': 'um-stops', 'title': 'איחוד תחנות אוטובוס והזזת תחנות אל הכניסות', 'text': 'מהירות האוטובוס אחרי השינוי לא ידועה בלי נתוני קו, ולכן לא חושבה.'},
    {'id': 'um-trunk', 'title': 'ארגון קווים: צירים ראשיים תכופים, קווים מזינים ולולאות שכונתיות', 'text': 'דורש תכנון קווים עם המפעיל; בלי לוח זמנים מוצע אין מה לחשב.'},
    {'id': 'um-campus', 'title': 'מעברים ציבוריים דרך קמפוסים ומתחמים גדולים', 'text': 'דורש הסכמת המוסד ונתוני גדרות שאין באטלס, ולכן לא שורטט.'},
]


class Buses:
    """the frequency component as pipeline/base/lenses.py computes it: the best stop within 400 m (every 5 minutes = 100, every 30 = 0)"""
    def __init__(self, city, net):
        R = load('routes')['stops']; self.xy = dec(R['xy'], np.int16).reshape(-1, 2).astype(float)
        self.pph = np.array(R['peak'], float) / 2
        tree = cKDTree(city.T['N']); self.off, self.node = tree.query(self.xy)
        rail = load('more')['gtfs']['rail']; rd, rn = tree.query(np.array([[r['x'], r['y']] for r in rail], float))
        self.rail = (rn, rd, np.array([r['peak'] for r in rail], float) / 2)
        self.net = net; self.city = city
        self.base = self.freq(self.pph)

    def freq(self, pph):
        node = np.r_[self.node, self.rail[0]]; off = np.r_[self.off, self.rail[1]]; per = np.r_[pph, self.rail[2]]
        E = self.city.T['E']; T = np.zeros(self.city.m)
        for h in (5, 7.5, 10, 12, 15, 20, 30):
            k = per >= 60 / h
            if not k.any(): continue
            d = self.net.dijkstra(zip(node[k].tolist(), off[k].tolist()), 400)
            T = np.where(np.minimum(d[E[:, 0]], d[E[:, 1]]) <= 400, np.maximum(T, (30 - h) / 25), T)
        return T

    def better(self, edges, saving):
        """the frequency component when the stops along these edges get the trips the saved time allows: (difference per edge, stops)"""
        if not len(edges): return np.zeros(self.city.m), 0
        T = self.city.T; P = (T['N'][T['E'][edges, 0]] + T['N'][T['E'][edges, 1]]) / 2
        near = cKDTree(P).query(self.xy)[0] <= 40
        return self.freq(np.where(near, self.pph / (1 - saving), self.pph)) - self.base, int(near.sum())


# what worked where a city made the change: the principle, and the examples (opened and read) behind it
PRINCIPLES = [
    {'title': 'רשת שלמה ורציפה, לא קטעים', 'examples': ['paris', 'durham']},
    {'title': 'הפרדה פיזית בין אופניים לרכב', 'examples': ['ppw']},
    {'title': 'לחבר מעבר לחסמים: כבישים מהירים, נהרות ומסילות', 'examples': ['yehudit', 'durham']},
    {'title': 'עדיפות לתחבורה הציבורית שמתורגמת לתדירות', 'examples': ['kaplan', 'busway']},
    {'title': 'להוציא תנועת מעבר משכונות, ולשמור גישה לדיירים', 'examples': ['waltham', 'barcelona']},
]

ALTS = {
    'careful': ('זהירה', 'בלי לסגור רחובות ובלי לבנות גשרים: חניה, נתיבי תחבורה ציבורית, מעברים, מדרכות, האטה וגינות כיס.'),
    'balanced': ('מאוזנת', 'גם נתיבים ברחובות רחבים, שבילים חדשים, הגשרים שמחברים הכי הרבה וגינות בכל גודל.'),
    'ideal': ('אידיאלית', 'גם קטעים קצרים בלי מכוניות פרטיות במוקדי מסחר ומוסדות, עם גישה לבתים ולפריקה, ומרכזים שכונתיים. אין מודל תנועה, ולכן ההשפעה על שאר הרחובות לא חושבה.'),
}
NOT_CAREFUL = {'pedestrian_street', 'bus_gate', 'modal_filter', 'part_time', 'lane_removal'}
CLOSURES = {'pedestrian_street', 'bus_gate', 'modal_filter', 'part_time'}
EXEC = {'calming': 'curb', 'crossing': 'curb', 'lane_removal': 'curb', 'sidewalk': 'curb', 'modal_filter': 'curb', 'bike_path': 'curb', 'square': 'curb',
        'lot_front': 'build', 'pedestrian_street': 'build'}
EXAMPLE = {'bus_lane': 'kaplan', 'bus_corridor': 'kaplan', 'bus_gate': 'busway', 'bike_path': 'ppw', 'lane_removal': 'ppw', 'new_bike': 'ppw',
           'calming': 'london', 'pedestrian_street': 'barcelona', 'modal_filter': 'waltham', 'new_path': 'durham'}
# what each kind of the atlas's own proposals does to the network it sits in: (by, pros, cons)
NETS = {
    'bike_path': ('bike', ['קטע מופרד לאופניים שמתחבר לשבילים שלידו'], ['תופס נתיב או חניה', 'בקצוות שלא מחוברים לשביל הרכיבה חוזרת לכביש']),
    'contraflow': ('bike', ['קיצור דרך לאופניים נגד כיוון התנועה'], ['דורש סימון ותשומת לב בצמתים']),
    'bike_street': ('bike', ['מסלול שקט שמקשר בין שבילים'], ['בלי הפרדה פיזית']),
    'bus_lane': ('bus', ['אוטובוסים עוקפים את הפקקים לאורך הקטע'], ['תופס נתיב או חניה', 'דורש אכיפה']),
    'bus_gate': ('bus', ['אוטובוסים בלי תנועת מעבר'], ['תנועת המעבר עוברת לרחובות אחרים, וההשפעה לא חושבה']),
    'crossing': ('walk', ['מחבר את שני צדי הרחוב'], ['עוד עצירה לתנועה ולאוטובוסים']),
    'lane_removal': ('walk', ['מקום להולכים או לאופניים, ורחוב צר יותר לחצייה'], ['קיבולת הרכב קטנה', 'ייתכן מעבר תנועה לרחובות סמוכים']),
    'sidewalk': ('walk', ['מדרכה רחבה לאורך הדרך ליעדים'], ['חניה לאורך המדרכה מתבטלת']),
    'calming': ('walk', ['רחוב שקט ובטוח יותר לחצייה ולרכיבה'], ['נסיעה איטית יותר ברכב ובאוטובוס']),
    'modal_filter': ('walk', ['מונע קיצורי דרך ברכב דרך השכונה'], ['דיירים נוסעים בדרך ארוכה יותר']),
    'pedestrian_street': ('walk', ['כל רוחב הרחוב להולכים'], ['חניה לאורך הרחוב מתבטלת', 'שעות הפריקה מוגבלות']),
    'part_time': ('walk', ['רחוב פתוח להולכים בשעות מסוימות'], ['השינוי זמני ודורש הפעלה']),
    'square': ('walk', ['מקום מפגש בצומת הדרכים'], ['דורש ארגון מחדש של התנועה']),
    'corner': ('walk', ['חצייה נוחה יותר בצומת'], ['לא משנה את הציון: תזמון וגיאומטריה אינם במדד']),
    'lot_front': ('walk', ['רציפות של חזית פעילה לאורך ההליכה'], ['דורש בנייה בחזית החניון']),
    'stop': ('bus', ['תחנה נוחה יותר להגעה'], ['המדד לא מודד זאת']),
    'signal': ('walk', ['פחות המתנה ברצף הצמתים'], ['תזמון רמזורים אינו במדד']),
    'other': ('walk', [], []),
}


def in_alt(city, o, alt):
    if 'alts' in o: return alt in o['alts']
    cat = o['cat']
    # streets are closed to cars only as short stretches at a focal point, never as whole corridors
    if alt == 'ideal': return not (cat in ('bus_gate', 'pedestrian_street') and o.get('len', 0) > 600)
    if alt == 'balanced': return cat not in CLOSURES
    return cat not in NOT_CAREFUL and not (cat in ('bike_path', 'contraflow') and city.claims(o)[0] == 'lane')


def takes(city, props, alloc, modelled, S, parks):
    """what an alternative takes from private cars. lane_km counts every lane that stops serving private cars: a lane given to buses, bikes or
    people, and all the lanes of a street that is closed or left to buses. parking_spaces counts only rows that exist (lens.park, unknown = 2),
    6 m a space: a row given away, every row of a closed street, and the spaces of a lot that becomes a garden"""
    ew = city.ew; m = city.m
    park = dec(city.Z['park'], np.uint8); have = np.where(park <= 2, park, 2).astype(int)
    taken = [{} for _ in range(m)]; row = [set() for _ in range(m)]
    for o in props:
        claim = city.claims(o)[0]
        if not modelled[o['id']] or claim not in ('lane', 'row'): continue
        for e in alloc[o['id']][0].tolist():
            if claim == 'lane':
                taken[e][o['cat']] = 2 if o['type'] == 'road_diet' or not city.ow[e] else 1
            else: row[e].add(o['cat'])
    lanes = np.array([sum(t.values()) for t in taken], float)
    closed = S['no_cars'] & ~city.S0['no_cars'] & ~city.S0['ped']
    gate = S['gate'] & ~closed
    all_lanes = np.where(np.isnan(city.lx), np.where(city.ow, 1.0, 2.0), city.lx)
    lanes = np.where(closed | gate, all_lanes, np.minimum(lanes, all_lanes))
    rows = np.minimum(np.array([len(r) for r in row]), have)
    rows = np.where(closed, have, rows)
    return {'lane_km': round(float((ew * lanes).sum()) / 1000, 1),
            'parking_spaces': int(round(float((ew * rows).sum()) / 6 + sum(p['parking_spaces'] for p in parks), -1)),
            'closed_km': round(float(ew[closed].sum()) / 1000, 1), 'bus_only_km': round(float(ew[gate].sum()) / 1000, 1)}


def run(city, net, props, links, parks, shops=(), saving=0.0, buses=None, likely=LIKELY):
    """one alternative: the proposals on the streets, the links in the network, the gardens among the places"""
    alloc, key = allocate(city, props)
    S = city.state(); modelled = {}
    for o in sorted(props, key=key):
        ed = alloc[o['id']][0]
        modelled[o['id']] = city.apply(S, o, ed) if len(ed) else bool(o['ed']) and city.claims(o)[0] is not None and not o['bus_street']
    L = [(q['u'], q['v'], q['len']) for q in links]
    city.p_shade = likely['shade']
    certain = [q for q in shops if q.get('cat') not in MARKET]
    c = net.change(L, parks, shops)
    if likely['shops'] < 1:
        without = net.change(L, parks, certain)
        c = dict(c, dest=without['dest'] + likely['shops'] * (c['dest'] - without['dest']))
        shops = [dict(q, counts=[x * likely['shops'] for x in q['counts']]) if q.get('cat') in MARKET else q for q in shops]
    if saving:
        lanes = sorted({e for o in props if o['type'] in ('bus_lane', 'bus_paint', 'flex', 'busgate') and modelled[o['id']] for e in alloc[o['id']][0].tolist()})
        S['freq'] = np.clip(S['freq'] + likely['freq'] * buses.better(lanes, saving)[0], 0, 1)
    S['dest'] = np.clip(S['dest'] + c['dest'], 0, 1); S['rapid'] = np.clip(S['rapid'] + c['rapid'], 0, 1)
    after = city.score(S, lambda xing: net.reach(xing, L, shops=shops), dict(city.T, sea=c['sea']))
    return alloc, modelled, S, after


def edge_arrays(city, S, after, today):
    keep = lambda new, old: np.where((np.abs(np.nan_to_num(new) - np.nan_to_num(old)) < 0.005) & (np.isnan(new) == np.isnan(old)), old, new)
    edges = {}
    for k in ('score', 'walk', 'bike', 'transit', 'u_street', 'u_surr', 'w_cross', 'w_xing', 'w_shade', 'w_sw', 'w_wid', 'w_lot', 'w_noise', 'b_path',
              'b_net', 'b_comf', 'b_street', 't_pri'):
        edges[k] = enc_u8(keep(after[k], today[k]))
    db = np.clip(np.round(S['db']), 0, 255)
    edges.update(noise_db=b64(db, np.uint8), veh=b64(np.round(S['veh'] / 100), np.uint16), veh_src=b64(S['vsrc'], np.uint8),
                 shade_walk=b64(np.round((city.S0['shade'] + city.p_shade * (S['shade'] - city.S0['shade'])) * 100), np.uint8), sw_dm=b64(np.round(S['sw']), np.uint8), block_m=b64(np.round(S['block']), np.uint16),
                 bdirs=b64(S['bdirs'], np.uint8), bq=b64(S['bq'], np.uint8), edge_bike=b64(S['ebike'], np.uint8), bclass=b64(S['bclass'], np.uint8),
                 edge_ped=b64(np.where(S['no_cars'], 1, dec(load('v3', now=True)['edge_ped'], np.uint8)), np.uint8),
                 lanes_xing=b64(np.where(S['lanes_off'] > 0, np.round(np.maximum(np.where(np.isnan(city.lx), 4, city.lx) - S['lanes_off'], 1) * 10),
                                         np.nan_to_num(city.lx) * 10), np.uint8))
    return edges


OWN = {}


def own_effect(item):
    """what one new link or garden does alone on today's city"""
    city, net, today = OWN['city'], OWN['net'], OWN['today']
    links = [(item['u'], item['v'], item['len'])] if 'u' in item else []
    parks = [item] if 'poi' in item else []
    shops = [item] if 'counts' in item else []
    c = net.change(links, parks, shops); S = city.state()
    S['dest'] = np.clip(S['dest'] + c['dest'], 0, 1); S['rapid'] = np.clip(S['rapid'] + c['rapid'], 0, 1)
    R = (net.reach(city.lensZ['w_xing'], links, city.R0, near=[item['u'], item['v']]) if links else
         net.reach(city.lensZ['w_xing'], [], city.R0, near=[item['node']], shops=shops, radius=420) if shops else city.R0)
    s = city.score(S, R, dict(city.T, sea=c['sea']))
    moved = np.nonzero(np.abs(np.nan_to_num(s['score'] - today['score'])) >= 0.005)[0]
    if not len(moved): return None
    e = {}
    for k in ('score', 'walk', 'bike', 'transit'):
        x, y = city.mean(s[k], moved), city.mean(today[k], moved)
        e[k] = None if x is None else round((x - y) * 100, 2)
    e['city'] = round((city.mean(s['score']) - city.mean(today['score'])) * 100, 4)
    return e


def bands(v):
    return np.where(np.isnan(v), -1, np.digitize(np.nan_to_num(v) * 100, [30, 50, 70]))


def path_cards(city, net, links, after):
    """a way with no cars is a street to whoever walks or rides it: the same index, computed on the new way itself, with the surroundings of the
    network of the alternative. Not measured on a way that does not exist yet: shade, width, slope. Returns one card per link"""
    T = city.T; E = T['E']; N = T['N']; m = city.m
    L = [(q['u'], q['v'], q['len']) for q in links]
    if not L: return []
    e2 = np.array([[u, v] for u, v, _ in L], np.int32)
    R = net.reach(after['w_xing'], L)
    c = net.change(L, [])
    mean_ends = lambda v: (v[e2[:, 0]] + v[e2[:, 1]]) / 2
    dm = np.minimum(*(sum(net.D[k][e2[:, i]] for k in G.NEEDS) / len(G.NEEDS) / net.speed for i in (0, 1)))
    w_dest = np.clip((20 - np.where(np.isfinite(dm), dm, 60)) / 15, 0, 1)
    rail = np.minimum(net.D['rail'][e2[:, 0]], net.D['rail'][e2[:, 1]])
    rapid = np.clip((RAPID_M[1] - np.where(np.isfinite(rail), rail, 1e9)) / (RAPID_M[1] - RAPID_M[0]), 0, 1)
    near = [city.inc[u] + city.inc[v] for u, v, _ in L]

    def around(v):
        out = []
        for es in near:
            x = v[es]; x = x[~np.isnan(x)]
            out.append(float(x.mean()) if len(x) else np.nan)
        return np.array(out)
    # walking and cycling as the index scores a car-free way with a path: the floor of a street without cars, and a full path
    walk = np.maximum(PED_FLOOR, around(after['walk']))
    comf = np.nan_to_num(around(after['b_comf']))
    net_ = np.nan_to_num(around(np.where(np.isnan(after['b_net']), np.nan, after['b_net'])))
    bike = np.clip(0.6 + 0.15 * net_ + COMF_PATH * comf, 0, 1)
    sea = np.minimum(c['sea'][[es[0] for es in near]], c['sea'][[es[-1] for es in near]])
    k = len(L); nan = np.full(k, np.nan)
    A = dict(walk=walk, bike=bike, f_bike=bike, transit=nan, f_transit=nan, score=(walk + bike) / 2, f_score=(walk + bike) / 2, w_xing=nan,
             w_dest=w_dest, b_path=np.ones(k), f_b_path=np.ones(k), b_net=net_, f_b_net=net_, b_street=nan, f_b_street=nan,
             t_freq=around(city.A0['t_freq']), f_t_freq=around(city.A0['t_freq']), t_rapid=rapid, f_t_rapid=rapid, t_speed=nan, t_pri=nan,
             blvd=np.zeros(k, bool))
    T2 = dict(T, E=e2, m=k, sea=sea, linep=np.zeros(k, bool))
    out, comp = U.urban(A, T2, R)
    score, surr, street, tr = out['']
    names = ('u_shop', 'u_pub', 'u_mix', 'u_net', 'u_pop', 'u_sea')
    S_, I, P = R
    cards = []
    pct = lambda x: None if x != x else int(round(x * 100))
    for i, q in enumerate(links):
        card = {'score': pct(score[i]), 'walk': pct(walk[i]), 'bike': pct(bike[i]), 'transit': None, 'u_street': pct(street[i]), 'u_surr': pct(surr[i]),
                'u_tr': pct(tr[i]), 'w_dest': pct(w_dest[i])}
        card.update({k_: pct(v[i]) for k_, v in zip(names, comp)})
        card.update(residents_400m=int(round(float(mean_ends(P)[i]), -1)), businesses_400m=int(round(float(mean_ends(S_[:, 1:7].sum(1))[i]))),
                    public_places_400m=int(round(float(mean_ends(S_[:, 7])[i]))), walk_min=round(q['len'] / 80, 1), bike_min=round(q['len'] / 250, 1),
                    car_free=True, not_measured=['צל', 'רוחב', 'שיפוע ונגישות'])
        cards.append(card)
    return cards


class Around:
    """how a place connects to what is around it: the walk, along today's network, to the nearest rail or light-rail station, large park or the
    sea, bike path and bus stop, and whether that is a strength, fair, or a weakness of the place"""
    KINDS = [('rail', 'תחנת רכבת או רק״ל', 400, 1000), ('park', 'פארק גדול או הים', 400, 1200), ('bike', 'שביל אופניים', 50, 300), ('bus', 'תחנת אוטובוס', 250, 500)]

    def __init__(self, city, net, buses):
        T = city.T; N = T['N']
        rail = dec(load('core')['pois']['rail_now']['node'], np.int32).tolist()
        sea = np.nonzero(T['sea_n'] <= 0)[0].tolist()
        path = np.unique(T['E'][~np.isnan(city.S0['path'])]).tolist()
        src = {'rail': [(i, 0.0) for i in rail], 'park': [(i, 0.0) for i in sea], 'bike': [(i, 0.0) for i in path],
               'bus': list(zip(buses.node.tolist(), buses.off.tolist()))}
        self.N = N; self.near = {k: self.nearest(net, v) for k, v in src.items()}

    @staticmethod
    def nearest(net, sources, lim=3000):
        dist = np.full(net.n, np.inf); who = np.full(net.n, -1); pq = []
        for s, o in sorted(sources):
            if 0 <= s < net.n and o < dist[s]: dist[s] = o; who[s] = s; pq.append((o, s))
        heapq.heapify(pq)
        while pq:
            d, u = heapq.heappop(pq)
            if d > dist[u]: continue
            for v, L in net.adj[u]:
                if d + L < dist[v] and d + L <= lim: dist[v] = d + L; who[v] = who[u]; heapq.heappush(pq, (d + L, v))
        return dist, who

    def of(self, nodes):
        out = []
        for k, label, good, bad in self.KINDS:
            dist, who = self.near[k]; n = min(nodes, key=lambda i: (dist[i], i)); d = float(dist[n])
            if not np.isfinite(d):
                out.append({'kind': k, 'to': label, 'dist_m': None, 'verdict': 'weakness', 'note': 'אין בטווח של 3 ק״מ'}); continue
            v = 'strength' if d <= good else 'weakness' if d > bad else 'fair'
            p = self.N[who[n]]
            row = {'kind': k, 'to': label, 'dist_m': int(round(d, -1)), 'verdict': v, 'x': int(round(p[0])), 'y': int(round(p[1]))}
            if v != 'strength': row['note'] = 'היה טוב יותר עם חיבור קצר עד %d מ׳' % good
            out.append(row)
        return out


def arterials(city, S, after, today):
    """the arterials and main streets: how many carry a bike path after the alternative, why the rest do not, and the red length per lens"""
    ew = city.ew
    art = (city.main | ((city.S0['bclass'] >= 1) & (city.S0['bclass'] <= 2))) & ~city.S0['ped']
    km = lambda k: round(float(ew[k].sum()) / 1000, 1)
    park = dec(city.Z['park'], np.uint8); lanes = np.nan_to_num(city.lx, nan=2)
    left = art & np.isnan(S['path']) & ~S['no_cars']
    none = left & (park == 0) & (lanes < 3)
    bus = left & ~none & (S['pri'] > city.S0['pri'])
    red = lambda v: km(np.nan_to_num(v, nan=1) < 0.30)
    return {'arterial_km': km(art), 'with_path_km': [km(art & ~np.isnan(city.S0['path'])), km(art & (~np.isnan(S['path']) | S['no_cars']))],
            'without': [{'reason': 'נתיב אחד לכיוון ואין חניה לאורך הרחוב: אין מאיפה לקחת', 'km': km(none)},
                        {'reason': 'הנתיב או החניה ניתנו לתחבורה ציבורית', 'km': km(bus)},
                        {'reason': 'לא נכלל בחלופה', 'km': km(left & ~none & ~bus)}],
            'red_km': {k: [red(today[k]), red(after[k])] for k in ('score', 'walk', 'bike', 'transit')},
            'arterial_bike_red_km': [km(art & (np.nan_to_num(today['bike'], nan=1) < 0.30)), km(art & (np.nan_to_num(after['bike'], nan=1) < 0.30))]}


AREA_HE = {'north': 'צפונית לירקון', 'centre': 'המרכז', 'south': 'דרום ומזרח', 'jaffa': 'יפו'}
PARTS = {'u_shop': 'חנויות ושירותים', 'u_pub': 'מקומות ציבוריים', 'u_mix': 'מגוון שימושים', 'u_net': 'צפיפות הצמתים', 'u_tr': 'תחבורה ציבורית',
         'w_dest': 'יעדים יומיים', 'u_pop': 'תושבים בסביבה', 'u_sea': 'ים או פארק גדול'}
WEIGHTS = {'u_shop': 20, 'u_pub': 10, 'u_mix': 10, 'w_dest': 15, 'u_net': 15, 'u_tr': 15, 'u_pop': 5, 'u_sea': 10}


def area_report(city, area, today, kept, potential):
    """per part of the city and per neighbourhood: today and each alternative, and what holds a neighbourhood down today (the parts of its
    surroundings that miss the most points; a street never scores more than its surroundings + 15)"""
    T = city.T; eh = T['eh']; keys = ('score', 'walk', 'bike', 'transit', 'u_surr')

    def means(a, i):
        out = {}
        for k in keys:
            v = city.mean(a[k], i); out[k] = None if v is None else round(v * 100, 1)
        return out
    out = {'rule': 'north: residents mostly north of the Yarkon; else centre above latitude 32.062; below it Jaffa west of longitude 34.766, else south',
           'summary': {}, 'hoods': []}
    of = np.array([area[h] if h < len(area) and area[h] else '' for h in eh])
    for a, label in AREA_HE.items():
        i = np.nonzero(of == a)[0]
        out['summary'][a] = {'label': label, 'today': means(today, i), **{alt: means(kept[alt], i) for alt in ('careful', 'balanced', 'ideal')},
                             'potential': {alt: means(potential[alt], i) for alt in ('careful', 'balanced', 'ideal')}}
    for h, o in enumerate(city.Z['hoods']):
        i = np.nonzero(eh == h)[0]
        if not o or not len(i): out['hoods'].append(None); continue
        miss = {}
        for k in PARTS:
            v = city.mean(u8(city.Z[k]), i)
            if v is not None: miss[k] = WEIGHTS[k] * (1 - v)
        low = sorted(miss, key=lambda k: (-miss[k], k))[:3]
        out['hoods'].append({'name': T['X']['hoods'][h]['name'], 'area': area[h], 'today': means(today, i),
                             **{alt: means(kept[alt], i) for alt in ('careful', 'balanced', 'ideal')},
                             'limits': [{'part': PARTS[k], 'points_missing': round(miss[k], 1)} for k in low]})
    return out


class Connect:
    """can a resident get there? Cycling in 15 minutes (3,750 m) on low-stress ways only: a bike path, a car-free street, a quiet local street
    or a street slowed to 30. Walking in 15 minutes (1,200 m) on any way. Destinations: a rail or light-rail station, a large park or the sea,
    one of the five employment centres. Detour: the walk to the nearest station or park over the straight line to it"""
    BIKE, WALK = 3750, 1200

    def __init__(self, city, areas, centres):
        T = city.T; self.city = city; self.N = T['N']; self.pop = T['pop']
        nh = dec(T['X']['node_hood'], np.uint8)
        self.area = np.array([areas[h] if h < len(areas) and areas[h] else '' for h in nh])
        self.targets = {'rail': dec(load('core')['pois']['rail_now']['node'], np.int32),
                        'rail_planned': dec(load('core')['pois']['rail_future']['node'], np.int32),   # with the lines already planned, not a proposal of ours
                        'park': np.nonzero(T['sea_n'] <= 0)[0], 'centre': np.array(centres)}

    def graph(self, ok, links):
        E = self.city.T['E'][ok]; w = self.city.ew[ok]; n = len(self.N)
        if links:
            E = np.vstack([E, [[q['u'], q['v']] for q in links]]); w = np.r_[w, [q['len'] for q in links]]
        lo = E.min(1); hi = E.max(1); o = np.lexsort((w, hi, lo))
        keep = o[np.r_[True, (lo[o][1:] != lo[o][:-1]) | (hi[o][1:] != hi[o][:-1])]]
        return csr_matrix((np.maximum(w[keep], 0.1), (lo[keep], hi[keep])), shape=(n, n))

    def of(self, S, links, parks):
        c = self.city; spd = S['spd']
        low = (~np.isnan(S['path'])) | S['no_cars'] | c.S0['ped'] | ((S['bclass'] == 0) & ~c.main) | ((spd != 255) & (spd <= 30))
        bike = self.graph(low, [q for q in links if q['kind'] == 'bike'])
        walk = self.graph(np.ones(c.m, bool), links)
        far = {}
        for k, t in self.targets.items():
            if k == 'park' and parks:
                t = np.r_[t, [p[0] for q in parks if q.get('area_m2', 0) >= 30000 for p in q['poi']]].astype(int)
            far[('bike', k)] = dijkstra(bike, directed=False, indices=t, min_only=True, limit=self.BIKE)
            far[('walk', k)] = dijkstra(walk, directed=False, indices=t, min_only=True, limit=10000)
        ends = np.r_[self.targets['rail'], self.targets['park']]
        d = np.minimum(far[('walk', 'rail')], far[('walk', 'park')]); line = cKDTree(self.N[ends]).query(self.N)[0]
        ratio = np.where(np.isfinite(d) & (line >= 200) & (line <= 1200), d / np.maximum(line, 1), np.nan)
        comp = connected_components(bike, directed=False)[1]
        sizes = np.bincount(comp, weights=self.pop); giant = comp == sizes.argmax()
        out = {}
        for a in ('all', 'north', 'centre', 'south', 'jaffa'):
            m = np.ones(len(self.N), bool) if a == 'all' else self.area == a
            p = self.pop[m]; total = p.sum()
            share = lambda v: round(100 * float(p[v[m]].sum() / total), 1)
            r = ratio[m]; ok = ~np.isnan(r)
            out[a] = {**{'%s15_%s' % (mode, k): share(far[(mode, k)] <= (self.BIKE if mode == 'bike' else self.WALK)) for mode, k in far},
                      'low_stress_main_network': share(giant), 'detour': round(float((r[ok] * p[ok]).sum() / p[ok].sum()), 3) if p[ok].sum() else None}
        return out


def cross_streets(city, ed):
    """the names of the streets a stretch meets at its two ends: what it connects"""
    T = city.T; deg = Counter(T['E'][ed].ravel().tolist()); own = {T['ES'][e] for e in ed}
    ends = sorted(n for n, d in deg.items() if d == 1)
    P = T['N'][ends] if ends else np.zeros((0, 2))
    if len(ends) > 2:                                  # the two ends farthest apart
        d = ((P[:, None] - P[None]) ** 2).sum(2); i, j = np.unravel_index(int(d.argmax()), d.shape); ends = [ends[i], ends[j]]
    out = []
    for n in ends:
        for e in city.inc[n]:
            nm = T['SN'][T['ES'][e]]
            if T['ES'][e] not in own and nm and not nm.isdigit() and nm not in out: out.append(nm); break
    return out


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--lens', default=os.path.join(ROOT, 'data', 'lens.json'))
    ap.add_argument('--out', default=os.path.join(ROOT, 'data', 'scenario.json'))
    a = ap.parse_args()
    city = City(a.lens); T, ew, Z, m = city.T, city.ew, city.Z, city.m
    net = G.Net(city); buses = Buses(city, net)
    with open(INVENTORY, encoding='utf-8') as f: props = [o for o in json.load(f) if o['type'] not in TREES]
    with open(NETWORK, encoding='utf-8') as f: NW = json.load(f)
    links, parks, shops = NW['links'], NW['parks'], NW['shops']
    for o in props:
        if o['id'].startswith('gw-pair'): o['type'] = 'signal_sync'
    unknown = {o['type'] for o in props} - set(CATEGORY)
    if unknown: sys.exit('new kinds of proposal without a rule: %s' % unknown)
    for o in props: o['cat'] = CATEGORY[o['type']]
    props += NW['changes']
    for o in props:
        o['ed'] = [int(e) for e in o['ed']]
        o['bus_street'] = o['type'] == 'pedestrian' and bool((city.bph[o['ed']] > 0).any())

    today = dict(city.score(city.state(), city.R0))
    around = Around(city, net, buses); connect = Connect(city, NW['areas'], NW['centres'])
    assert np.nanmax(np.abs(today['score'] - city.base[0])) < 1e-9, 'an unchanged state must give today'
    base_city = {k: city.mean(today[k]) for k in ('score', 'walk', 'bike', 'transit')}
    nh = dec(load('extra')['node_hood'], np.uint8); hoodnames = [h['name'] for h in T['X']['hoods']]
    E = T['E']; pop = T['pop']; deg = np.maximum(np.bincount(E.ravel(), minlength=len(pop)), 1)

    def buckets(v):
        ok = ~np.isnan(v); h, _ = np.histogram(v[ok] * 100, bins=[0, 30, 50, 70, 101], weights=ew[ok]); return [round(float(x), 1) for x in h / h.sum() * 100]

    runs, alts = {}, {}
    potential = {}
    kept, street_cards = {}, {}
    for alt in ('balanced', 'careful', 'ideal'):
        P = [o for o in props if in_alt(city, o, alt)]
        L = [q for q in links if alt in q['alts']]
        K = [q for q in parks if alt in q['alts']]
        H = [q for q in shops if alt in q['alts']]
        alloc, modelled, S, after = run(city, net, P, L, K, H, FREQ_SAVING[alt], buses)
        # without what depends on the market and the operator: no new businesses, today's frequency
        built = run(city, net, P, L, K, [q for q in H if q['cat'] not in MARKET], likely=dict(FULL, shade=0.0))[3]
        best = run(city, net, P, L, K, H, FREQ_SAVING[alt], buses, likely=FULL)[3]
        city.p_shade = LIKELY['shade']
        potential[alt] = best
        runs[alt] = (P, alloc, modelled)
        d = np.nan_to_num(after['score'] - today['score'])
        node = np.bincount(E.ravel(), weights=np.repeat(d, 2), minlength=len(pop)) / deg
        hoods = []
        for h, o in enumerate(Z['hoods']):
            if not o: hoods.append(None); continue
            i = np.nonzero(T['eh'] == h)[0]; q = {}
            for k, v in (('score', 'score'), ('walk', 'walk'), ('bike', 'bike'), ('transit', 'transit'), ('surr', 'u_surr'), ('street', 'u_street')):
                x, y = city.mean(after[v], i), city.mean(today[v], i)
                if x is not None: q[k] = round(float(o.get(k, y * 100)) + (x - y) * 100, 1)
            hoods.append(q)
        touched = sorted({e for o in P for e in alloc[o['id']][0].tolist() if modelled[o['id']]})
        cats = {}
        for o in P + L + K + H:
            c = cats.setdefault(o['cat'], [0, set(), 0.0]); c[0] += 1; c[1].update(o.get('ed', [])); c[2] += o['len'] if 'u' in o else 0
        execn = Counter(o.get('exec') or EXEC.get(o['cat'], 'paint') for o in P + L + K + H)
        summary = {k: [round(base_city[k] * 100, 1), round(city.mean(after[k]) * 100, 1)] for k in base_city}
        colour = {k: round(float(ew[bands(after[k]) != bands(today[k])].sum()) / 1000, 1) for k in base_city}
        kept[alt] = after
        roads = arterials(city, S, after, today)
        link_up = connect.of(S, L, K)
        print(alt, 'connectivity', json.dumps(link_up, ensure_ascii=False))
        print(alt, 'arterials', json.dumps(roads, ensure_ascii=False))
        cards = path_cards(city, net, L, after)
        for q, card in zip(L, cards): street_cards.setdefault(q['id'], {})[alt] = card
        # the same mean with the new ways counted as streets, as the footpaths of today's network already are
        num = float(ew[~np.isnan(after['score'])] @ after['score'][~np.isnan(after['score'])])
        den = float(ew[~np.isnan(after['score'])].sum())
        with_paths = (num + sum(q['len'] * c['score'] / 100 for q, c in zip(L, cards))) / (den + sum(q['len'] for q in L))
        alts[alt] = {
            'label': ALTS[alt][0], 'about': ALTS[alt][1],
            'city': {'scores': summary, 'km_share_0_30_50_70': [buckets(today['score']), buckets(after['score'])],
                     'km_colour_changed': colour,
                     'potential': {'scores': {k: [round(base_city[k] * 100, 1), round(city.mean(best[k]) * 100, 1)] for k in base_city},
                                   'km_colour_changed': {k: round(float(ew[bands(best[k]) != bands(today[k])].sum()) / 1000, 1) for k in base_city}},
                     'arterials': roads, 'connectivity': link_up,
                     'bridges': dict(Counter(NW['areas'][q['hood']] if q.get('hood') is not None and q['hood'] < len(NW['areas']) else '' for q in L if q.get('bridge'))),
                     'physical': {'scores': {k: [round(base_city[k] * 100, 1), round(city.mean(built[k]) * 100, 1)] for k in base_city},
                                  'km_colour_changed': {k: round(float(ew[bands(built[k]) != bands(today[k])].sum()) / 1000, 1) for k in base_city}},
                     'score_with_new_paths': round(with_paths * 100, 1),
                     'km_changed_score': round(float(ew[np.abs(d) >= 0.005].sum()) / 1000, 1), 'km_physical': round(float(ew[touched].sum()) / 1000, 1),
                     'residents_improved': int(round(pop[node >= 0.005].sum(), -2)), 'residents_total': int(round(pop.sum(), -2))},
            'takes': takes(city, P, alloc, modelled, S, K + [q for q in H if q.get('parking_spaces')]), 'execution': {k: execn[k] for k in ('paint', 'curb', 'build')},
            'hoods': hoods, 'categories': {k: [c[0], round((float(ew[list(c[1])].sum()) + c[2]) / 1000, 1)] for k, c in sorted(cats.items())},
            'change_ids': sorted(o['id'] for o in P), 'link_ids': [q['id'] for q in L], 'park_ids': [q['id'] for q in K], 'shop_ids': [q['id'] for q in H],
            'frequency': {'saving_assumed': FREQ_SAVING[alt], 'more_trips': round(1 / (1 - FREQ_SAVING[alt]) - 1, 2), 'source': 'kaplan'},
            'edges': edge_arrays(city, S, after, today)}
        print(alt, json.dumps({k: alts[alt][k] for k in ('city', 'takes', 'execution', 'categories')}, ensure_ascii=False), flush=True)
    for a_, b_ in (('careful', 'balanced'), ('balanced', 'ideal')):
        alts[b_]['city']['km_colour_from_' + a_] = {k: round(float(ew[bands(kept[b_][k]) != bands(kept[a_][k])].sum()) / 1000, 1) for k in base_city}
        print(b_, 'colour vs', a_, alts[b_]['city']['km_colour_from_' + a_])
    areas = area_report(city, NW['areas'], today, kept, potential)
    print('areas', json.dumps(areas['summary'], ensure_ascii=False))
    connect_today = connect.of(city.state(), [], [])
    main_edges = alts['balanced'].pop('edges')
    for alt in ('careful', 'ideal'): alts[alt]['edges'] = {k: v for k, v in alts[alt]['edges'].items() if v != main_edges[k]}

    # ---- each proposal: its own effect, what became of it, and what it connects
    gate_of = {alt: {e for o in runs[alt][0] if o['type'] == 'busgate' for e in o['ed']} for alt in runs}
    changes = []; cache = {}
    for o in sorted(props, key=lambda o: o['id']):
        home = next(alt for alt in ('balanced', 'ideal', 'careful') if o['id'] in runs[alt][1])
        _, alloc, modelled = runs[home]
        ed0 = np.array(o['ed'], int); ed, lost, by = alloc[o['id']]
        eff, why, note = None, None, None
        gated = o['cat'] in ('bus_lane', 'bus_corridor') and any(e in gate_of[home] for e in lost)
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
        hood = int(Counter(nh[E[ed0, 0]].tolist()).most_common(1)[0][0]) if len(ed0) else None
        n_ = o.get('net')
        if not n_:
            by_, pros, cons = NETS.get(o['cat'], NETS['other'])
            x = cross_streets(city, ed0) if len(ed0) else []
            where = 'ב%s' % hoodnames[hood] if hood is not None and hood < len(hoodnames) else 'בעיר'
            joins = ('מחבר בין %s ל%s, %s' % (x[0], x[1], where)) if len(x) > 1 else ('מתחבר אל %s, %s' % (x[0], where)) if x else 'קטע מקומי %s' % where
            n_ = dict(joins=joins, pros=pros, cons=cons, by=by_, **NW['bike_net'].get(o['id'], {}))
        row = {'id': o['id'], 'type': o['type'], 'cat': o['cat'], 'title': o['title'], 'what': o['what'], 'street': o['street'], 'hood': hood,
               'x': o['x'], 'y': o['y'], 'len': int(round(float(ew[ed0].sum()))), 'ed': b64(ed0, np.int32), 'eff': eff,
               'alts': [alt for alt in ('careful', 'balanced', 'ideal') if o['id'] in runs[alt][1]],
               'exec': o.get('exec') or EXEC.get(o['cat'], 'paint'), 'net': n_}
        if len(ed0): row['connections'] = around.of(sorted(set(E[ed0].ravel().tolist())))
        ex = o.get('example') or EXAMPLE.get(o['cat'])
        if ex: row['example'] = ex
        if o.get('checks'): row['checks'] = o['checks']
        if why: row['why'] = why
        if o['bus_street']: row['bus_street'] = 1
        if gated and len(ed): row['note'] = WHY['gate_part']
        if lost: row['dropped'] = len(lost); row['by'] = by
        changes.append(row)

    OWN.update(city=city, net=net, today=today)
    with Pool(os.cpu_count()) as pool: effs = pool.map(own_effect, links + parks + shops, chunksize=2)
    out_links, out_parks, out_shops = [], [], []
    for o, eff in zip(links + parks + shops, effs):
        row = {k: v for k, v in o.items() if k not in ('u', 'v', 'poi', 'value', 'node', 'counts')}
        if 'counts' in o and o['cat'] == 'new_shops': row['businesses'] = sum(o['counts'])
        if not row.get('example'): row.pop('example', None)
        row['eff'] = eff
        row['connections'] = around.of([o['u'], o['v']] if 'u' in o else [p[0] for p in o['poi']] if 'poi' in o else [o['node']])
        if 'u' in o:
            by_alt = street_cards[o['id']]
            row['street'] = by_alt.get('balanced') or by_alt['ideal']
            if 'ideal' in by_alt and by_alt['ideal'] != row['street']: row['street_ideal'] = by_alt['ideal']
        (out_links if 'u' in o else out_parks if 'poi' in o else out_shops).append(row)

    cats = {}
    for c in changes + out_links + out_parks + out_shops:
        q = cats.setdefault(c['cat'], {'label': CATEGORY_HE[c['cat']], 'n': 0, 'scored': 0, 'edges': set(), 'm': 0})
        if 'balanced' not in c['alts']: continue
        q['n'] += 1; q['scored'] += c['eff'] is not None
        if 'ed' in c: q['edges'].update(dec(c['ed'], np.int32).tolist())
        else: q['m'] += c['len']
    for q in cats.values(): q['km'] = round((float(ew[list(q.pop('edges'))].sum()) + q.pop('m')) / 1000, 1)
    B = alts['balanced']
    out = {'v': 2, 'estimate': True, 'base_lens_md5': city.md5, 'edges_n': m, 'city': B['city'], 'hoods': B['hoods'], 'categories': cats, 'rules': RULES,
           'alternatives': alts, 'examples': NW['examples'], 'changes': changes, 'new_links': out_links, 'new_parks': out_parks, 'new_shops': out_shops, 'likelihood': LIKELY, 'unmeasured': UNMEASURED, 'connectivity_today': connect_today, 'areas': areas, 'principles': PRINCIPLES, 'edges': main_edges}
    with open(a.out, 'w', encoding='utf-8') as f: json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
    print(json.dumps({'changes': len(changes), 'with_effect': sum(c['eff'] is not None for c in changes), 'links': len(out_links), 'parks': len(out_parks),
                      'top_hoods': sorted([(hoodnames[h], Z['hoods'][h]['score'], q['score']) for h, q in enumerate(out['hoods']) if q], key=lambda t: t[1] - t[2])[:8]},
                     ensure_ascii=False))


if __name__ == '__main__':
    main()
