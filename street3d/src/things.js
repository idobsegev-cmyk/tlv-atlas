// What stands on the street, listed once for all of it: the scene draws from this list, and whoever moves goes around it.
import { rnd } from './geom.js';

/** the inner edge of the sidewalk: the curb, or the far edge of a bicycle path that runs on it */
export const edge = (b, sd) => b.rw / 2 + (b.car && b.bk[sd] ? b.bk[sd].w + 0.35 : 0);

export class Things {
  constructor(W, src) {
    this.W = W; this.src = src; const built = src.solid(W), inside = (s, u, r) => { for (let j = Math.max(0, Math.floor(s - r)); j <= Math.min(built.length - 1, Math.ceil(s + r)); j++) for (const q of built[j]) if (u + r > q[0] && u - r < q[1]) return true; return false; };
    const cut = (sd, s, m) => src.inCut(W, sd, s, m), at = (A, s) => W.at(A, Math.max(0, Math.min(W.len, s)));
    /* a narrow sidewalk keeps its way through: no pole or lamp stands where less than 70 cm would be left on both its sides, and no car is parked beside a sidewalk that a building closes */
    const WL = src.walls(W), wallAt = (sd, s) => { const v = WL[sd][Math.max(0, Math.min(WL[sd].length - 1, Math.round(s)))]; return v == null ? 99 : v; }, narrow = (s, u, h) => { const sd = u > 0 ? 1 : -1, b = W.blockAt(s); if (!b.car) return false; for (let d = -4; d <= 4; d++) { const w = wallAt(sd, s + d) - Math.max(0, Math.abs(d) - 1) * 0.25; if (Math.abs(d) > 1 && w - edge(b, sd) > 2.2) continue; if (Math.max(Math.abs(u) - h - edge(b, sd), w - Math.abs(u) - h) < 0.7) return true; } return false; }, closed = (sd, x) => { for (let d = -3.5; d <= 3.5; d += 1) if (wallAt(sd, x + d) - edge(W.blockAt(x + d), sd) < 0.8) return true; return false; };
    const sig = this.sig = [], shelters = this.shelters = [], poles = this.poles = [], lamps = this.lamps = [], cafes = this.cafes = [], parked = this.parked = [], more = this.more = W.more || [];
    this.hid = new Set(); const moved = this.moved = new Map(); this.trees = W.T.concat(W.newTrees || []).filter(t => { const q = inside(t.s, t.u, 0.05); if (q) this.hid.add(t.id); return !q; })
      /* a tree in the middle of a sidewalk of a metre and a half: the drawing puts it by the curb, or by the wall if that is nearer, so that one can pass */
      .map(t => { const sd = t.u > 0 ? 1 : -1, b = W.blockAt(t.s), a = Math.abs(t.u); if (!b.car) return t; const e = edge(b, sd), w = Math.min(wallAt(sd, t.s - 1), wallAt(sd, t.s), wallAt(sd, t.s + 1)); if (a < e - 0.2 || a > w || Math.max(a - e, w - a) - 0.24 > 0.72 || w - e < 1.18) return t; const u = sd * (a - e < w - a + 0.3 ? e + 0.26 : w - 0.26); moved.set(t.id, u); return { ...t, u }; });
    for (const z of W.zebra) { const b = W.blockAt(z.s); if (z.sig === false) continue; sig.push({ s: z.s - 2.6, u: edge(b, 1) + 0.5, a: Math.PI, z }, { s: z.s + 2.6, u: -edge(b, -1) - 0.5, a: 0, z }); }
    for (let i = sig.length - 1; i >= 0; i--) if (inside(sig[i].s, sig[i].u, 0.1)) sig.splice(i, 1);
    for (const q of W.stops) { const b = W.blockAt(q.s), e = edge(b, q.side), room = at(q.side > 0 ? W.oR : W.oL, q.s) - e; if (cut(q.side, q.s, 3) || inside(q.s, q.side * (e + 0.5), 0.2)) continue; if (room > 2.7 && !inside(q.s, q.side * (e + 1.2), 2.4)) shelters.push({ s: q.s, u: q.side * (e + 1.25), a: q.side > 0 ? 0 : Math.PI }); else if (!narrow(q.s, q.side * (e + 0.35), 0.08)) poles.push({ s: q.s, u: q.side * (e + 0.35), a: 0 }); }
    for (const q of W.signs) { const b = W.blockAt(q.s), u = q.side * (edge(b, q.side) + 0.45); if (!inside(q.s, u, 0.1) && !narrow(q.s, u, 0.08)) poles.push({ s: q.s, u, a: 0, name: q.name }); }
    /* tables of a cafe or a restaurant stand by its wall, where at least 1.6 m stay free to walk */
    for (const q of src.shops(W)) { if (q.g !== 2 || rnd(Math.round(q.x * 7 + q.y), 3) < 0.35) continue; const sd = q.u >= 0 ? 1 : -1, b = W.blockAt(q.s), wall = src.walls(W)[sd][Math.round(q.s)] || 0, room = wall - edge(b, sd); if (wall > 25 || room < 4.2 || cut(sd, q.s, 2)) continue; if (cafes.some(z => Math.abs(z.s - q.s) < 3.4 && z.u * sd > 0) || shelters.some(z => z.u * sd > 0 && Math.abs(z.s - q.s) < 6)) continue; cafes.push({ s: q.s, u: sd * (wall - 1.25), a: 0 }); }
    /* lamps every 32 m on alternating sides: part of the drawing, not of the data */
    for (let x = 14; x < W.len; x += 32) { const sd = Math.round(x / 32) % 2 ? 1 : -1, b = W.blockAt(x), u = b.car ? sd * (edge(b, sd) + 0.42) : sd * at(sd > 0 ? W.oR : W.oL, x) * 0.8; if (cut(sd, x, 1) || inside(x, u, 0.2) || narrow(x, u, 0.14) || this.trees.some(t => t.u * sd > 0 && Math.abs(t.s - x) < 2.2 && Math.abs(t.u - u) < 2) || shelters.some(q => q.u * sd > 0 && Math.abs(q.s - x) < 4) || more.some(q => Math.abs(q.s - x) < 3)) continue; lamps.push({ s: x, u, a: sd > 0 ? Math.PI / 2 : -Math.PI / 2 }); }
    /* where a rider leaves a path for the road, or gets back on it, no car is parked */
    const gaps = this.gaps = []; for (let i = 1; i < W.blocks.length; i++) for (const d of [1, -1]) { const p = src.rideAt(W.blocks[i - 1], d), q = src.rideAt(W.blocks[i], d); if (Math.abs(p.u - q.u) > 1.2) gaps.push(W.blocks[i].s0); }
    for (const b of W.blocks) for (const q of b.st) { if (q.k !== 'park') continue; const u = (q.u0 + q.u1) / 2, sd = u > 0 ? 1 : -1; for (let x = Math.ceil(b.s0 / 5.7) * 5.7 + 2.8; x < b.s1 - 2; x += 5.7) { const id = Math.round(x * 10) + sd * 7919;
      if (rnd(id, 5) < 0.14 || inside(x, u, 1) || closed(sd, x) || cut(sd, x, 3.2) || W.zebra.some(k => Math.abs(k.s - x) < 7) || W.stops.some(k => k.side === sd && Math.abs(k.s - x) < 10) || gaps.some(g => Math.abs(g - x) < 10) || (W.noPark || []).some(k => (!k.side || k.side === sd) && x > k.s0 - 2.3 && x < k.s1 + 2.3)) continue; parked.push({ s: x, u, a: sd > 0 ? 0 : Math.PI, id }); } }
    /* a few benches on the walkable middle of a boulevard, by its edge, facing the path, between the trees: illustration */
    const benches = this.benches = [];
    for (let x = 16, i = 0; x < W.len - 4; x += 24, i++) { const b = W.blockAt(x), m = b.car && b.M.blvd && b.st.find(q => q.k === 'median' && q.walk); if (!m || m.u1 - m.u0 < 6) continue;
      const right = i % 2 === 0 || m.u1 - m.u0 < (m.bike ? 8 : 6), u = right ? m.u1 - 0.55 : m.u0 + 0.55;
      if (inside(x, u, 1) || W.zebra.some(k => Math.abs(k.s - x) < 6) || cut(1, x, 1) || cut(-1, x, 1) || more.some(q => Math.abs(q.s - x) < 4) || this.trees.some(t => Math.abs(t.s - x) < 1.4 && Math.abs(t.u - u) < 0.9)) continue;
      benches.push({ s: x, u, a: right ? 0 : Math.PI }); }
    /* the same as obstacles: a middle and half sizes along and across */
    const O = this.O = [], put = (s, u, hs, hu, k) => O.push({ s, u, hs, hu, k });
    for (const t of this.trees) put(t.s, t.u, 0.24, 0.24, 'tree'); for (const q of sig) put(q.s, q.u, 0.16, 0.16, 'sig'); for (const q of poles) put(q.s, q.u, 0.06, 0.06, 'pole'); for (const q of lamps) put(q.s, q.u, 0.12, 0.12, 'lamp');
    for (const q of shelters) { const d = q.u > 0 ? 1 : -1; put(q.s - d * 0.42, q.u + d * 0.06, 2.55, 0.74, 'shelter'); } for (const q of cafes) put(q.s, q.u, 0.92, 0.42, 'cafe'); for (const q of benches) put(q.s, q.u, 0.92, 0.3, 'bench'); for (const q of parked) put(q.s, q.u, 2.2, 0.93, 'car'); for (const q of more) if (q.hs) put(q.s, q.u, q.hs, q.hu, q.k);
    const G = this.G = new Map(); O.forEach(o => { for (let c = Math.floor((o.s - o.hs - 1.6) / 4); c <= Math.floor((o.s + o.hs + 1.6) / 4); c++) { let a = G.get(c); if (!a) G.set(c, a = []); a.push(o); } });
  }
  near(s) { return this.G.get(Math.floor(s / 4)) || NONE; }
  /** is this spot free for a body of half-width r */
  free(s, u, r) { for (const o of this.near(s)) if (Math.hypot(Math.max(0, Math.abs(s - o.s) - o.hs), Math.max(0, Math.abs(u - o.u) - o.hu)) < r) return false; return true; }
  /** the nearest free place across the street from u, within lo..hi */
  clear(s, u, r, lo, hi) { u = Math.max(lo, Math.min(hi, u)); for (let k = 0; k < 3; k++) { let hit = null; for (const o of this.near(s)) { const dx = Math.max(0, Math.abs(s - o.s) - o.hs); if (dx >= r) continue; const need = o.hu + Math.sqrt(r * r - dx * dx); if (Math.abs(u - o.u) < need - 1e-3) { hit = [o, need]; break; } } if (!hit) return u; const [o, need] = hit, a = o.u + need, b = o.u - need, okA = a <= hi + 0.01, okB = b >= lo - 0.01; u = okA && (!okB || u >= o.u) ? a : okB ? b : u; if (!okA && !okB) return u; } return u; }
}
const NONE = [];
