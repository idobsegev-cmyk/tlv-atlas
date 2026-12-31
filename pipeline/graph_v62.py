"""Section 62: what new walking links and new parks do to the network the index is computed on.

A link is an edge between two nodes of core.json that the walking network does not have; a park is a new place. Neither is a street: they get
no score of their own and are not part of the city mean. What they move is what the streets around them reach:
  reach      shops, public places, junctions and residents within 400 / 800 m along the network (urban_v58.reach, recomputed for the
             nodes within 800 m of a change)
  w_dest     the walk to the 7 daily needs, the park among them (as links_v55: the stored value moves by the difference of the two networks)
  t_rapid    the walk to a rail station (as links_v55)
  sea        the walk to the sea, a linear park or a park of 3 ha and up (urban_v58.to_sea)
Used by scenario_v60 (scores) and network_v62 (choosing what to propose). numpy only.
"""
import heapq, json, os
import numpy as np
import urban_v58 as U
from lens_v18 import load, dec, lin, RAPID_M

NEEDS = ['food', 'pharmacy', 'clinic', 'kinder', 'school', 'park', 'cafe']
BIG_PARK = 30000          # m2: a park this big counts like the sea (urban_v58)


class Net:
    def __init__(self, city):
        T = self.T = city.T; self.city = city
        C = load('core'); Z = city.Z
        self.N, self.E, self.ew = T['N'], T['E'], T['ew']
        self.n = len(self.N); self.speed = float(C['walk'])
        adj = self.adj = [[] for _ in range(self.n)]
        for (u, v), L in zip(self.E.tolist(), self.ew.tolist()): adj[u].append((v, L)); adj[v].append((u, L))
        self.D = {}
        for k in NEEDS:
            src = dec(C['pois'][k]['node'], np.int32); off = dec(C['pois'][k]['off'], np.float32).astype(float)
            self.D[k] = self.dijkstra(zip(src.tolist(), off.tolist()), 8000)
        for k, key in (('rail', 'rail_now'),):
            src = dec(C['pois'][key]['node'], np.int32).tolist(); self.D[k] = self.dijkstra(((s, 0.0) for s in src), 3000)
        self.D['sea'] = T['sea_n']
        self.dm = dec(Z['dest_min'], np.uint16).astype(float) / 10
        self.rm = dec(Z['rail_m'], np.uint16).astype(float)

    def dijkstra(self, sources, lim):
        dist = np.full(self.n, np.inf); pq = []
        for s, o in sources:
            if 0 <= s < self.n and o < dist[s]: dist[s] = o; pq.append((o, s))
        heapq.heapify(pq)
        while pq:
            d, u = heapq.heappop(pq)
            if d > dist[u]: continue
            for v, L in self.adj[u]:
                nd = d + L
                if nd < dist[v] and nd <= lim: dist[v] = nd; heapq.heappush(pq, (nd, v))
        return dist

    @staticmethod
    def relax(dist, adj, extra, seeds, lim):
        """dist with more edges (extra: {node: [(node, m)]}) and more sources (seeds: [(node, m)]): a copy, only what gets shorter moves"""
        d = dist.copy(); pq = []
        def push(v, nd):
            if nd < d[v] and nd <= lim: d[v] = nd; heapq.heappush(pq, (nd, v))
        for v, o in seeds: push(v, o)
        for u, L in extra.items():
            if np.isfinite(d[u]):
                for v, w in L: push(v, d[u] + w)
        while pq:
            x, u = heapq.heappop(pq)
            if x > d[u]: continue
            for v, w in adj[u]: push(v, x + w)
            for v, w in extra.get(u, ()): push(v, x + w)
        return d

    def change(self, links, parks, shops=()):
        """links: [(u, v, metres)]; parks: [{'poi': [(node, m)], 'area_m2'}]; shops: [{'node', 'needs', 'counts'}]. Returns what differs from today, per edge"""
        extra = {}
        for u, v, L in links: extra.setdefault(u, []).append((v, L)); extra.setdefault(v, []).append((u, L))
        poi = [(int(a), float(b)) for p in parks for a, b in p['poi']]
        big = [(int(a), 0.0) for p in parks if p['area_m2'] >= BIG_PARK for a, _ in p['poi']]
        E = self.E; e2 = lambda v: np.minimum(v[E[:, 0]], v[E[:, 1]])
        m0 = [e2(self.D[k]) for k in NEEDS]
        m1 = [e2(self.relax(self.D[k], self.adj, extra, (poi if k == 'park' else []) + [(int(q['node']), 0.0) for q in shops if k in q['needs']], 8000)) for k in NEEDS]
        a, b = sum(m0) / len(NEEDS) / self.speed, sum(m1) / len(NEEDS) / self.speed
        gain = np.where(np.isfinite(a) & np.isfinite(b), np.minimum(0, b - a), 0)
        wd = np.nan_to_num(lin(self.dm + gain, 5, 20) - lin(self.dm, 5, 20))
        r0 = e2(self.D['rail']); r1 = e2(self.relax(self.D['rail'], self.adj, extra, [], 3000))
        with np.errstate(invalid='ignore'): dr = np.where(np.isfinite(r0) & (r1 < r0), r1 - r0, 0)
        rap = np.nan_to_num(lin(np.maximum(self.rm + dr, 0), *RAPID_M) - lin(self.rm, *RAPID_M))
        sea = e2(self.relax(self.D['sea'], self.adj, extra, big, 3000))
        return dict(dest=np.where(gain < -0.01, wd, 0), rapid=np.where(dr < 0, rap, 0), sea=sea)

    def places(self, shops):
        """what stands at each node (urban_v58: businesses by kind 0-6, public places 7, bike-share stations 8), with the new ones added"""
        W = self.T['W'].astype(float)
        for q in shops: W[int(q['node']), :len(q['counts'])] += q['counts']
        return W

    def reach(self, xing, links, R0=None, near=None, shops=(), radius=800):
        """urban_v58.reached with the new links in the network. With R0 and no `near`, everything; with `near` (nodes), only the nodes within
        800 m of them are recomputed on top of R0"""
        T = self.T
        hard = np.nan_to_num(xing, nan=1) < U.HARD
        E = np.vstack([T['E']] + [np.array([[u, v] for u, v, _ in links], np.int32).reshape(-1, 2)])
        ew = np.concatenate([T['ew'], [L for _, _, L in links]]); hard = np.concatenate([hard, np.zeros(len(links), bool)])
        W = self.places(shops)
        if near is None: return U.reach(T['N'], E, ew, hard, W, T['pop'])
        extra = {}
        for u, v, L in links: extra.setdefault(u, []).append((v, L)); extra.setdefault(v, []).append((u, L))
        d = self.relax(np.full(self.n, np.inf), self.adj, extra, [(int(x), 0.0) for x in near], radius)
        src = np.nonzero(np.isfinite(d))[0]
        S, I, P = U.reach(T['N'], E, ew, hard, W, T['pop'], sources=src)
        out = [R0[0].copy(), R0[1].copy(), R0[2].copy()]
        for o, x in zip(out, (S, I, P)): o[src] = x[src]
        return tuple(out)
