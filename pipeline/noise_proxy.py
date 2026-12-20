"""Section 24: a noise estimate from today's data, the same rule for every street.

The city's noise map is a model of 2005-07 traffic. There is no newer map and no traffic counts, so this
estimates the facade noise level (Lday, dB) from what is current:
  through-traffic   edge betweenness on today's street network (400 sampled origins, trips up to 6 km)
  main axis         the atlas's 45 main roads
  buses             GTFS peak buses per hour (17.12.2026)
  one-way           the city's traffic-direction layer, plus confirmed renovations (section 23)
  next to a main    network distance to a major road (major_m)
  width             metres between building fronts
The weights are a linear fit to the old map's classes (so the physics of distance and buses comes from the
old model), but the inputs are today's. Car-free streets are set to 55 dB. Fit, held-out streets (1 in 5):
mean error 5.3 dB, 52% within 5 dB. No rail of any kind (Ido, 20.12.2026: the light rail is not noisy,
and heavy rail is not needed).
"""
import numpy as np
import scipy.sparse as sp
from scipy.sparse.csgraph import dijkstra

COEF = {'btw': 2.464, 'axis': 3.297, 'bus': 4.563, 'oneway': 0.127, 'major': 5.915, 'wide': 1.975}
ICPT = 55.05
CARFREE_DB = 55.0


def betweenness(E, EW, nodes_n, drive, sources=400, limit=6000.0, seed=7):
    a, b = E[drive, 0], E[drive, 1]; w = EW[drive]
    G = sp.coo_matrix((np.r_[w, w], (np.r_[a, b], np.r_[b, a])), shape=(nodes_n, nodes_n)).tocsr()
    emap = {}
    for e in np.where(drive)[0]:
        k = (int(min(E[e])), int(max(E[e])))
        if k not in emap or EW[e] < EW[emap[k]]: emap[k] = e
    used = np.unique(np.r_[a, b]); isused = np.zeros(nodes_n, bool); isused[used] = True
    src = np.random.default_rng(seed).choice(used, sources, replace=False)
    Dm, Pm = dijkstra(G, indices=src, return_predecessors=True, limit=limit)
    cnt = np.zeros(len(EW))
    for i in range(len(src)):
        d, p = Dm[i], Pm[i]
        reach = np.where(np.isfinite(d) & isused)[0]
        order = reach[np.argsort(-d[reach])]
        sub = np.zeros(nodes_n); sub[reach] = 1.0; pl = p.tolist()
        for v in order.tolist():
            u = pl[v]
            if u < 0: continue
            sub[u] += sub[v]
            e = emap.get((u, v) if u < v else (v, u))
            if e is not None: cnt[e] += sub[v]
    return cnt


def estimate_db(E, EW, nodes_n, ped, axis, bus_h, oneway, major_m, corr_m):
    btw = betweenness(E, EW, nodes_n, ~ped)
    F = {'btw': np.log10(1 + btw), 'axis': axis * 1.0, 'bus': np.log10(1 + bus_h), 'oneway': oneway * 1.0,
         'major': -np.log10(np.clip(major_m, 10, 300) / 10),
         'wide': np.log10(np.nan_to_num(corr_m, nan=20).clip(8, 80))}
    db = ICPT + sum(COEF[k] * F[k] for k in COEF)
    db = np.clip(db, 50, 80); db[ped] = CARFREE_DB
    return db
