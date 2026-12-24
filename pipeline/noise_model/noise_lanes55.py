"""Section 55 (24.12.2026, Ido: "lower the noise on streets of one lane, above all where the speed limit is low").

What the model of section 27 got wrong on small streets, put right one thing at a time. Traffic volumes are not touched: hiding the least
travelled and the most remote counted streets from the traffic model shows no bias there (tested 24.12: +0.1 to +1.1 dB one way, -0.7 to -1.6 the other).

A street of one lane: not a main road or a boulevard, no bus lane, fewer than 20 buses an hour, and OSM does not count two lanes a direction.
On these only:
  speed      by the posted limit (city layer 387, read 23.12.2026) instead of 28 km/h everywhere: 22 on a one-way street of 30, 25 on a two-way one
  trucks     no articulated trucks; in a 30 zone half the light trucks that were counted at the junctions
  buildings  sound comes back from walls, not from the gaps between them: 3 dB times the share of the front that is built (both sides, 70 m around),
             instead of 3 dB everywhere
  parking    a row of parked cars stands between the wheels and the pavement. At ear height it takes more than 7 dB off when the row is whole
             (Montes Gonzalez et al., Environmental Research 2020, doi 10.1016/j.envres.2020.109299; largest on streets of one lane). Here a row covers
             60% of the kerb (corners, driveways and gaps left out), which leaves 2.8 dB for the pavement behind it. Sides with parking: section 20;
             where only "there is parking" is known, 1.4 sides, the mean of the 31 km that were read on the aerial photo.
Everything else (wide streets, Ayalon, screening, receivers) is as in noise_model.py.

Runs in the workspace of the noise model (raw layers, traffic.npz, prop). Writes pipeline/data/noise55.json, which noise_v55.py applies to the index.
  cd <workspace> && python3 <repo>/pipeline/noise_model/noise_lanes55.py <repo>
"""
import base64, json, sys
from collections import defaultdict
import numpy as np

REPO = sys.argv[1].rstrip('/') + '/'
src = open(REPO + 'pipeline/noise_model/noise_model.py', encoding='utf-8').read().split('if __name__')[0]
exec(src)                                                    # sources(), run(), per_edge(), the raster and the receivers of section 27

V_30_ONE, V_30_TWO = 22, 25                                  # km/h
IL, ROW = 7.0, .60                                           # dB behind a whole row of parked cars; share of the kerb a real row covers
SIDES = {0: 0.0, 1: 1.0, 2: 2.0, 3: 1.4, 255: 1.4}
SHIELD = -10 * math.log10(1 - ROW + ROW * 10 ** (-IL / 10))

rd = lambda k: json.load(open(REPO + 'data/' + k + '.json', encoding='utf-8'))
core, LZ, V3, MO, LB = (rd(k) for k in ('core', 'lens', 'v3', 'more', 'lbl'))
assert core['edges'] == C['edges'], 'the workspace holds another network'
ES = dec(core['e_street'], np.uint16).astype(int); SN = core['snames']; slen = np.bincount(ES, weights=EW, minlength=len(SN))
fast = np.zeros(len(SN))
for k, v in LB['spd']['st'].items(): fast[int(k)] = min(1, sum(v) / max(slen[int(k)], 1))
s30 = fast[ES] < .5
lanes = np.full(len(SN), np.nan)
for i, n in enumerate(SN):
    q = LB['osm']['lanes'].get(n)
    if q and q[0] >= slen[i] * .4: lanes[i] = q[1]
ow = Z['onew']; bph = dec(MO['gtfs']['edge_peak'], np.uint16) / 2; bl = dec(MO['gtfs']['edge_buslane'], np.uint8) > 0
one = CAR & ~MAIN & ~bl & (bph < 20) & ~(lanes[ES] >= 1.5)

# the share of the front that is built, both sides
MID = (A_ + B_) / 2; share = np.full(M, np.nan)
for i in np.nonzero(one)[0]:
    far = 22.0 if np.isnan(CORR[i]) else min(26, CORR[i] / 2 + 4); n = max(3, int(EW[i] // 3)); hit = 0
    for s in (1, -1):
        for t in (np.arange(n) + .5) / n:
            p = A_[i] + (B_[i] - A_[i]) * t
            for d in np.arange(4, far + .1, 1.8):
                q = p + NR[i] * s * d
                if mask[int((q[1] - y0) / cell), int((q[0] - x0) / cell)]: hit += 1; break
    share[i] = hit / n / 2
by = defaultdict(list)
for i in np.nonzero(one)[0]: by[ES[i]].append(i)
front = share.copy()
for l in by.values():
    l = np.array(l)
    for i in l:
        k = l[np.hypot(*(MID[l] - MID[i]).T) < 70]; front[i] = np.average(share[k], weights=EW[k])

sides = np.vectorize(SIDES.get)(dec(LZ['park'], np.uint8)).astype(float)
gain = np.where(np.isnan(CORR), 1.0, np.where(CORR <= 40, 3.0, 2.0))                      # section 27
gain = np.where(one & ~np.isnan(CORR) & (CORR <= 40), 3.0 * front, gain)
gain = np.where(one, gain - SHIELD * sides / 2, gain)
v = SPD.copy(); v[one & ow & s30] = V_30_ONE; v[one & ~ow & s30] = V_30_TWO

vol, trk, mot = Z['vol'], Z['trk'], Z['mot']; h = 14.0; lt = vol * (1 - trk)
qd = {'car': lt * (1 - mot) / h, 'moto': lt * mot / h, 'bus': Z['bus'] / h, 'truck': vol * trk * np.where(one & s30, .4, .8) / h, 'heavy': vol * trk * np.where(one, 0, .2) / h}
lw = np.where(CAR & (vol > 0), lw_line(qd, v), -99)
canyon = gain[re]
db = per_edge(run(sources(lw, ay=False)) + run(sources(np.full(M, -99.0), ay=True)))
db27 = np.load(R + 'out/noise.npz')['db']; db = np.minimum(db, db27)                      # nothing gets louder by this step
old = np.array([np.nan, 52.5, 57.5, 62.5, 67.5, 72.5, 77.5])[dec(rd('extra')['edge_noise'], np.uint8)]; sc = Z['src']
print('shield behind a row of parked cars', round(SHIELD, 1), 'dB')
rows = {}
for nm, m in (('one-way, 30', one & ow & s30), ('one-way, 50', one & ow & ~s30), ('two-way, 30', one & ~ow & s30), ('two-way, 50', one & ~ow & ~s30), ('all other streets with cars', CAR & ~one)):
    w = EW[m]; k = m & ~np.isnan(old) & (sc == 0); av = lambda a, q: round(float(np.average(a[q], weights=EW[q])), 1)
    rows[nm] = dict(km=round(float(w.sum()) / 1000, 1), before=av(db27, m), after=av(db, m), quiet_before=round(float(w[np.round(db27[m]) <= 60].sum() / w.sum()), 3), quiet_after=round(float(w[np.round(db[m]) <= 60].sum() / w.sum()), 3),
                    not_counted_before=av(db27, k), not_counted_after=av(db, k), not_counted_city_map=av(old, k)); print(nm, rows[nm])
b = lambda a, t: base64.b64encode(np.asarray(a, t).tobytes()).decode('ascii')
json.dump({'version': 1, 'unit_db': 'L_Aeq 06:00-20:00, sidewalk', 'db': b(np.clip(np.round(db), 0, 254), np.uint8), 'one': b(one, np.uint8), 'shield_db': round(SHIELD, 2), 'table': rows},
          open(REPO + 'pipeline/data/noise55.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
