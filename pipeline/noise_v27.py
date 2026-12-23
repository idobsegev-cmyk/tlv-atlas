"""Section 27 of the spec (22.12.2026, Ido): a current noise measure instead of the city's 2005-07 map, with a real
weight: a noisy street loses many points, an especially quiet one gains some; most in walking, a little less in cycling.

Input: pipeline/data/noise27.json, per street edge
  db    daytime road noise on the sidewalk, L_Aeq 06:00-20:00 (traffic counts 2015-2026 of the Ministry of Transport, a
        model learned from them for streets without a count, CNOSSOS-EU 2020 emission, screening by buildings). No rail.
  veh   vehicles a day, both directions, hundreds
  src   2 = counted on this stretch, 1 = counted on the same street, 0 = model only, 3 = no cars

What changes
1. Noise leaves the weighted mean of the walking lens and the comfort mean of cycling. It is applied once, at the end, as
   points on the lens: --quiet dB and below +10, 55 dB 0, 60 dB 0, 75 dB and above -30, straight lines between.
   Cycling takes --bike (0.75) of it. A street without a bike path keeps its ceiling (65, or 80 when calm).
   50 and 55 dB: WHO Guidelines for Community Noise 1999, outdoor living areas. 60, 75 and the points: a judgement.
2. Crossing: the noise term stood in for traffic. It is now the traffic itself: 8,000 vehicles a day and fewer = 100,
   16,000 and more = 0 (UK DMRB 11.3.8, severance; superseded, the clearest published thresholds).
3. How busy a street is for cycling: busy = 20+ buses/h or more than 6,000 vehicles a day (NACTO: protected lanes only);
   medium = 6+ buses/h or more than 3,000 (Boston BLTS); else quiet. The median of the street within 150 m decides, so
   one odd edge does not flip.
   Where traffic is an estimate, the cut-off depends on what the city's old map said (CLS_EST): these are the cut-offs that
   best separate the 1,601 counted streets when their own counts are hidden (91% and 89% right; the old map alone 89%, 83%),
   except that an estimate alone downgrades a street the old map had as quiet only at twice the threshold.
   In crossing an estimate moves the old term only as far as its own error (MARGIN: 1.5 with a count elsewhere on the
   street, 2 with none), so that an estimate alone does not cap a street.
4. Car-free is one rule (Ido, 22.12.2026, consistency pass): crossing is not measured on a street, promenade or path without
   cars, and the walking floor of 80 (before the noise points) holds for footpaths and promenades as for pedestrian streets.
   Before this the city's promenade scored 43 in walking because the road next to it was "hard to cross".
5. Neighbourhood averages of walk, bike and combined are recomputed.

Starts from the section-22 values ('v22_*') like noise_v24.py and replaces its output. Idempotent.
  python3 pipeline/noise_v27.py [--out data/lens.json]
"""
import argparse, base64, json, os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lens_v18 import ROOT, load, dec, u8, enc_u8, wmean, lin, W_WALK_OLD, W_XING, W_LOT, PED_FLOOR, WEAK_XING, XING_WID
from width_v22 import stretches, R, CAP
from noise_v24 import DIR_SCORE, PTS, W_NOISE_COMF, COMF_PATH, COMF_NOPATH, NOPATH_MAX, STREET_MAX, street_windows, despike

DB_X, DB_P = (50.0, 55.0, 60.0, 75.0), (10.0, 0.0, 0.0, -30.0)
BAR = (50.0, 75.0)                 # the 0-100 bar of the component: 50 dB = 100, 75 dB = 0
XING_VEH = (8000.0, 16000.0)
CLS_VEH = (3000.0, 6000.0)
CLS_EST = ((6000.0, 2250.0, 1900.0), (12000.0, 6500.0, 4700.0))   # by the old class quiet / medium / busy
MARGIN = {2: 1.0, 1: 1.5, 0: 2.0, 3: 1.0}   # by source of the traffic figure
CALM, CALM_MAX = 15.0, 0.80        # section 24
# Lanes in crossing (Ido, 23.12.2026, "נתיבים בציון החצייה"). OpenStreetMap is a community source (approved 21.12.2026).
# On a street whose length is at least LANE_COVER tagged with lanes in OSM, the width term of crossing (building fronts)
# gives way to the lanes crossed in one go: both directions, or one where a walkable median or the LRT splits the crossing.
# 2 lanes = 100, 6 = 0: FHWA STEP Guide (2018) treats 3+ lanes as the point where a marked crosswalk alone is not enough;
# the line between is a judgement. Streets below LANE_COVER keep the width term, since no tag does not mean fewer lanes.
LANES_FILE = os.path.join(ROOT, 'tools', 'osm', 'lanes-2026-12-22.txt')
LANE_COVER, XING_LANES = 0.70, (2.0, 6.0)


def osm_lanes(snames):
    """Our street index -> mean lanes per direction, for streets whose OSM length is LANE_COVER+ tagged."""
    import re
    norm = lambda n: re.sub(r'^(שדרות|שד\'|דרך|רחוב)\s+', '', n).replace('״', '"').replace("''", '"').replace('׳', "'").strip()
    S = {s: i for i, s in enumerate(snames)}; NS = {}
    for i, s in enumerate(snames): NS.setdefault(norm(s), set()).add(i)
    out, best = {}, {}
    for l in open(LANES_FILE, encoding='utf-8'):
        r = l.strip().split('|')
        if len(r) < 8 or not r[0]: continue
        n = r[0]; cand = {S[n]} if n in S else NS.get(norm(n), set())
        if not cand: cand = {i for i, s in enumerate(snames) if s and (norm(n).endswith(' ' + norm(s)) or norm(s).endswith(' ' + norm(n)))}
        if len(cand) != 1: continue
        k = next(iter(cand)); tot, tag = int(r[1]), int(r[2])
        if tag <= best.get(k, -1): continue
        best[k] = tag
        if tot > 0 and tag / tot >= LANE_COVER: out[k] = float(r[3])
        else: out.pop(k, None)
    return out
b64 = lambda a, t: base64.b64encode(np.asarray(a, t).tobytes()).decode('ascii')


def points(db):
    return np.interp(db, DB_X, DB_P)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--bike', type=float, default=0.75)
    ap.add_argument('--window', type=float, default=150.0)
    ap.add_argument('--out', default=os.path.join(ROOT, 'data', 'lens.json'))
    ap.add_argument('--no-lanes', dest='lanes', action='store_false', help='leave OSM lanes out of crossing (as before 23.12.2026)')
    a = ap.parse_args()
    Z = load('lens'); C = load('core'); V3 = load('v3'); X = load('extra'); MO = load('more')
    with open(os.path.join(ROOT, 'pipeline', 'data', 'noise27.json'), encoding='utf-8') as f: NZ = json.load(f)
    db = dec(NZ['db'], np.uint8).astype(float); veh = dec(NZ['veh'], np.uint16).astype(float) * 100
    mg = np.vectorize(MARGIN.get)(dec(NZ['src'], np.uint8)).astype(float)
    g = lambda k: u8(Z['v22_' + k])
    E = dec(C['edges'], np.int32).reshape(-1, 2); N = dec(C['nodes'], np.float32).reshape(-1, 2)
    ew = dec(C['ew'], np.float32).astype(float); ES = dec(C['e_street'], np.uint16); n = len(ew)
    mid = (N[E[:, 0]] + N[E[:, 1]]) / 2
    et = dec(V3['edge_type'], np.uint8); ped = dec(V3['edge_ped'], np.uint8) > 0; ow = (et & 8) > 0
    bph = dec(MO['gtfs']['edge_peak'], np.uint16) / 2.0
    corr = dec(Z['corr_m'], np.uint8).astype(float); corr[(corr == 0) | (corr == 255)] = np.nan
    nz_old = dec(X['edge_noise'], np.uint8).astype(int); wn_old = g('w_noise')
    pw = points(db); pb = a.bike * pw

    # ---- crossing: the stored mean of (width, noise, spacing) with traffic in place of noise
    d0 = 70.0 - 17.0 * wn_old
    xd0 = np.where(np.isnan(wn_old), np.nan, np.where(wn_old >= 0.999, 1.0, lin(d0, 60, 70)))
    lo, hi = lin(veh * mg, *XING_VEH), lin(veh / mg, *XING_VEH)
    xd1 = np.where(np.isnan(xd0), lin(veh, *XING_VEH), np.clip(np.nan_to_num(xd0), lo, hi))
    xing0 = g('w_xing')
    nmeas = (~np.isnan(corr)).astype(int) + (~np.isnan(xd0)).astype(int) + (~np.isnan(u8(Z['w_cross']))).astype(int)
    rest = xing0 * nmeas - np.nan_to_num(xd0); nrest = nmeas - (~np.isnan(xd0)).astype(int)
    xing = np.where(np.isnan(xing0), np.nan, np.clip((rest + xd1) / (nrest + 1.0), 0, 1))

    # ---- lanes from OSM replace the width term of crossing on streets that are mostly tagged
    lanes_km = 0.0
    if a.lanes:
        LN = osm_lanes(C['snames'])
        lpd = np.array([LN.get(int(s_), np.nan) for s_ in ES], float)
        NET = load('net'); median = (dec(Z['edge_wblvd'], np.uint8) == 1) | (dec(NET['red'], np.uint8) == 1)
        once = np.where(median | ow, lpd, 2 * lpd)
        xl = lin(once, *XING_LANES)
        ST0 = stretches(ES, mid, R)
        def wmed(v, idx):
            vv, ww = v[idx], ew[idx]; ok = ~np.isnan(vv)
            if not ok.any(): return np.nan
            vv, ww = vv[ok], ww[ok]; o = np.argsort(vv); c = np.cumsum(ww[o]); return vv[o][np.searchsorted(c, c[-1] / 2)]
        cm = np.array([wmed(corr, ST0[i]) for i in range(n)])
        xw = lin(np.where(median, cm / 2, cm), *XING_WID)
        has = ~np.isnan(xl) & ~np.isnan(xing)
        swap = has & ~np.isnan(corr) & ~np.isnan(xw)
        xing = np.where(swap, np.clip(xing + (xl - np.nan_to_num(xw)) / np.maximum(nmeas, 1), 0, 1), xing)
        add = has & ~swap
        xing = np.where(add, np.clip((xing * nmeas + np.nan_to_num(xl)) / (nmeas + 1.0), 0, 1), xing)
        Z['lanes_xing'] = b64(np.where(has, np.round(np.nan_to_num(once) * 10), 0).astype(np.uint8), np.uint8)
        lanes_km = float(ew[has].sum() / 1000)

    nocar = ped | (dec(NZ['src'], np.uint8) == 3); foot = (et & 4) > 0
    xing = np.where(nocar, np.nan, xing)

    # ---- walking: the section-16 block without noise, then the noise points
    # frontage as it was before section 30 (frontage_v30.py runs after this step and keeps it under v29_w_front)
    comps = {k: (wn_old if k == 'noise' else u8(Z['v29_w_front' if k == 'front' and 'v29_w_front' in Z else 'w_' + k])) for k in W_WALK_OLD}
    def block(W):
        p_all, d_all = wmean([(comps[k], W[k]) for k in W])
        p_nof, d_nof = wmean([(comps[k], W[k]) for k in W if k != 'front'])
        use = ((et & 1) > 0) | (p_all >= p_nof)
        return np.where(use, p_all, p_nof), np.where(use, d_all, d_nof)
    b0, den0 = block(W_WALK_OLD); b1, den1 = block({k: v for k, v in W_WALK_OLD.items() if k != 'noise'})
    lot = u8(Z['w_lot']); v17 = u8(Z['v17_walk'])
    def walk_of(v, den, xg):
        w, _ = wmean([(v, den), (xg, float(W_XING)), (lot, float(W_LOT))])
        return np.where(ped, np.maximum(w, PED_FLOOR), w)
    walk0 = g('walk')
    walk = walk0 + (walk_of(v17 + (b1 - b0), den1, xing) - walk_of(v17, den0, xing0))
    walk_base = np.where(np.isnan(walk0), np.nan, np.clip(walk, 0, 1))
    walk_base = np.where(foot & ~np.isnan(walk_base), np.maximum(walk_base, PED_FLOOR), walk_base)
    walk = np.clip(walk_base + pw / 100.0, 0, 1)

    # ---- bike comfort without its noise quarter
    comf0 = g('b_comf')
    comf = np.where(np.isnan(wn_old), comf0, (comf0 - W_NOISE_COMF * np.nan_to_num(wn_old)) / (1 - W_NOISE_COMF))
    comf = np.where(np.isnan(comf0), np.nan, np.clip(comf, 0, 1))

    # ---- how busy the street is for cycling
    win = street_windows(ES, E, ew, a.window); vm = veh.copy()
    for e, w in win.items():
        if ped[e] or len(w) < 3: continue
        q = np.array([veh[f] for f in w]); l = np.array([ew[f] for f in w]); o = np.argsort(q); cw = np.cumsum(l[o])
        vm[e] = q[o][np.searchsorted(cw, cw[-1] / 2.0)]
    klass = lambda b, m: np.where(nocar, 'carfree', np.where((bph >= 20) | b, 'busy', np.where((bph >= 6) | m, 'medium', 'quiet')))
    stale = dec(Z['stale'], np.uint8) > 0; c24 = despike(np.where(stale, 0, nz_old), ES, E, ew, ped, a.window)   # the class as section 24 left it
    was = np.where(c24 >= 5, 2, np.where(c24 == 4, 1, 0))
    counted = dec(NZ['src'], np.uint8) == 2
    t0, t1 = (np.where(counted | (c24 == 0), CLS_VEH[k], np.array(CLS_EST[k])[was]) for k in (0, 1))
    now = (vm > t0).astype(int) + (vm > t1)
    k0 = klass(nz_old >= 5, nz_old == 4); k24 = klass(was == 2, was == 1); k1 = klass(now == 2, now == 1)
    other = np.vectorize(DIR_SCORE.get)(k1).astype(float); moved = k1 != k0
    # one rule for every street without a path, so that a medium one-way street scores as a medium two-way one (until now
    # 34 km of them kept the 40 points of a quiet one-way street from section 19)
    cf = dec(Z['cf'], np.uint8)
    pts_new = np.array([PTS[(k, bool(o))] for k, o in zip(k1, ow)], float)
    q1 = (k1 == 'quiet') & ow
    for c_, v_ in ((1, 55.0), (2, 45.0), (3, 30.0)): pts_new[q1 & (cf == c_)] = v_
    for e in np.where(q1 & (cf == 0))[0]:            # no reading here: what its street's quiet neighbours were measured at
        nb = [pts_new[f] for f in win[e] if f != e and q1[f] and cf[f] in (1, 2, 3)]
        if nb: pts_new[e] = float(np.median(nb))

    out = {'w_xing': xing, 'walk': walk, 'b_comf': comf, 'w_noise': np.clip((BAR[1] - db) / (BAR[1] - BAR[0]), 0, 1)}
    for pre in ('', 'f_'):
        bp0 = g(pre + 'b_path'); bd = dec(Z[pre + 'bdirs'], np.uint8); bq = dec(Z[pre + 'bq'], np.uint8) / 10.0
        onp = ~np.isnan(bp0); bp = np.where((bd == 1) & onp, (bq + other) / 2.0, bp0)
        bs0 = g(pre + 'b_street'); pts0 = bs0 * STREET_MAX
        pts = np.where(np.isnan(bs0), pts0, pts_new)
        bike0 = g(pre + 'bike')
        d = np.where(onp, 0.6 * (bp - bp0) + COMF_PATH * (comf - comf0), (pts - pts0) / 100.0 + COMF_NOPATH * (comf - comf0))
        nb = np.clip(bike0 + np.nan_to_num(d), 0, 1)
        calm = ~onp & np.isclose(pts, 55) & ~np.isnan(bs0)
        nb = np.where(onp, nb, np.minimum(nb, NOPATH_MAX)); nb = np.where(calm, np.minimum(nb + CALM / 100.0, CALM_MAX), nb)
        nb = np.clip(nb + pb / 100.0, 0, 1)
        nb = np.where(onp, nb, np.minimum(nb, np.where(calm, CALM_MAX, NOPATH_MAX)))
        out[pre + 'bike'] = np.where(np.isnan(bike0), np.nan, nb)
        out[pre + 'b_path'] = bp; out[pre + 'b_street'] = np.where(np.isnan(bs0), np.nan, pts / STREET_MAX)

    ST = stretches(ES, mid, R)
    def wavg(v, idx):
        vv, ww = v[idx], ew[idx]; ok = ~np.isnan(vv)
        return (vv[ok] * ww[ok]).sum() / ww[ok].sum() if ok.any() else np.nan
    xs = np.array([wavg(xing, ST[i]) for i in range(n)])
    def combined(w, b, t):
        s = (w + b + t) / 3.0
        return np.where(xs < WEAK_XING, np.minimum(s, xs + CAP), s)
    out['score'] = combined(walk, out['bike'], u8(Z['transit'])); out['f_score'] = combined(walk, out['f_bike'], u8(Z['f_transit']))
    Z.update({k: enc_u8(v) for k, v in out.items()})

    # ---- neighbourhood averages (length-weighted, both ends' neighbourhood as in the original pipeline)
    nh = dec(X['node_hood'], np.uint8); eh = nh[E[:, 0]]
    for h, o in enumerate(Z['hoods']):
        if not o: continue
        i = np.nonzero(eh == h)[0]
        for k, v in (('walk', 'walk'), ('bike', 'bike'), ('transit', 'transit'), ('score', 'score'), ('transit_f', 'f_transit'), ('score_f', 'f_score')):
            q = wavg(u8(Z[v]), i)
            if q == q: o[k] = round(float(q) * 100, 1)

    Z['bclass'] = b64(np.vectorize({'quiet': 0, 'medium': 1, 'busy': 2, 'carfree': 3}.get)(k1), np.uint8)
    Z['noise_db'] = NZ['db']; Z['veh'] = NZ['veh']; Z['veh_src'] = NZ['src']
    Z['v27'] = {'db': DB_X, 'points': DB_P, 'bike': a.bike, 'xing_veh': XING_VEH, 'class_veh': CLS_VEH, 'class_est': CLS_EST, 'window_m': a.window, 'margin': {str(k): v for k, v in MARGIN.items()},
                 'lanes': {'src': 'OpenStreetMap (community), Geofabrik 2026-12-22', 'cover': LANE_COVER, 'xing_lanes': XING_LANES, 'km': round(lanes_km, 1)} if a.lanes else None}
    with open(a.out, 'w', encoding='utf-8') as f: json.dump(Z, f, ensure_ascii=False, separators=(',', ':'))
    km = lambda m: round(float(ew[m].sum() / 1000), 1)
    rank = {'carfree': 0, 'quiet': 1, 'medium': 2, 'busy': 3}; a0, a1 = (np.vectorize(rank.get)(k) for k in (k24, k1))
    print(json.dumps({'class_moved_km': km(a0 != a1), 'to_busier': km(a1 > a0), 'to_quieter': km(a1 < a0),
        'classes_km': {k: [km(k24 == k), km(k1 == k)] for k in ('quiet', 'medium', 'busy', 'carfree')}}))


if __name__ == '__main__':
    main()
