// Where one walks and rides: lines along the street that touch nothing that stands on it.
import { edge } from './things.js';
import { way } from './way.js';

export const WR = 0.3, RR = 0.38;             // half a body: on foot, on a bicycle
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export class Lines {
  constructor(W, T, src) { Object.assign(this, { W, T, src, wall: src.walls(W), built: src.solid(W), n: Math.max(2, Math.floor(W.len) + 1), mem: new Map() }); }
  once(k, f) { let v = this.mem.get(k); if (!v) this.mem.set(k, v = f()); return v; }

  /** the sidewalk of side sd at metre i, measured outwards from the middle of the street: from the curb or the path (a) to the wall (b);
      A and B: how far one may go where that is blocked */
  strip(sd, i) {
    i = clamp(i, 0, this.n - 1); const W = this.W, b = W.blockAt(i), wl = this.wall[sd][i], o = W.at(sd > 0 ? W.oR : W.oL, i);
    if (!b.car) return { a: 0.3, b: Math.max(1.4, Math.min(wl, o)), A: -1.5, B: Math.min(wl, o + 5) };
    const a = edge(b, sd); return { a, b: Math.min(wl, Math.max(o, a + 1.2)), A: Math.min(b.rw / 2 - 1.6, wl - 1.6), B: Math.min(wl, o + 5) };
  }
  /** how far one may move sideways from u at metre s before a wall: [lowest, highest] for the middle of a body of half-width R */
  room(s, u, R) { let lo = -1e3, hi = 1e3; const i = clamp(Math.round(s), 0, this.n - 1); for (let j = Math.max(0, i - 1); j <= Math.min(this.n - 1, i + 1); j++) for (const q of this.built[j] || []) { const m = (q[0] + q[1]) / 2; if (m > u) hi = Math.min(hi, q[0] - R); else lo = Math.max(lo, q[1] + R); } return [Math.min(lo, u), Math.max(hi, u)]; }
  /** the same as limits for the middle of a body of half-width R */
  limits(sd, i, R) { const q = this.strip(sd, i); return sd > 0 ? { lo: q.a + R, hi: q.b - R, LO: q.A + R, HI: q.B - R } : { lo: -q.b + R, hi: -q.a - R, LO: -q.B + R, HI: -q.A - R }; }

  /* the strips of the whole street: where the layout changes, the way across is open for a few metres before and after */
  run(f, R, o, open) {
    const n = this.n, F = new Array(n); for (let i = 0; i < n; i++) F[i] = f(i);
    const at = []; for (let i = 1; i < n; i++) if (Math.abs(F[i].want - F[i - 1].want) > 0.5) at.push(i);
    for (const i of at) { const a = Math.max(0, i - open), z = Math.min(n - 1, i + open); let lo = 1e9, hi = -1e9; for (const q of [F[i - 1], F[i]]) { lo = Math.min(lo, q.LO); hi = Math.max(hi, q.HI); } for (let k = a; k <= z; k++) { F[k] = { ...F[k], LO: Math.min(F[k].LO, lo), HI: Math.max(F[k].HI, hi) }; } }
    for (let i = 0; i < n; i++) { const q = F[i]; if (q.HI < q.LO) q.LO = q.HI = (q.LO + q.HI) / 2; if (q.hi < q.lo) q.lo = q.hi = (q.lo + q.hi) / 2; q.lo = clamp(q.lo, q.LO, q.HI); q.hi = clamp(q.hi, q.LO, q.HI); q.want = clamp(q.want, q.lo, q.hi); if (q.off == null) q.off = 14; }
    /* where a real house corner covers the whole strip, one may step round it, towards the middle of the street: the house stays where it stands */
    for (let i = 0; i < n; i++) {
      const q = F[i], H = []; for (let j = Math.max(0, i - 1); j <= Math.min(n - 1, i + 1); j++) for (const h of this.built[j] || []) H.push([h[0] - R, h[1] + R]);
      H.sort((x, y) => x[0] - y[0]); let x = q.LO; for (const h of H) if (h[0] < x + 0.01 && h[1] > x) x = h[1]; if (x <= q.HI - 0.1) continue;
      const up = q.want < 0; let e = up ? q.HI : q.LO; for (let more = true; more;) { more = false; for (const h of H) if (e > h[0] - 0.16 && e < h[1] + 0.16) { e = up ? h[1] + 0.2 : h[0] - 0.2; more = true; } }
      F[i] = { ...q, LO: Math.min(q.LO, e), HI: Math.max(q.HI, e) };
    }
    return way(this.W, this.T, this.built, i => F[i], { r: R, ...o });
  }

  /** the line of a walker. side: 1 right, -1 left, 0 the middle of a boulevard. k: 0 the one who looks, 1 and -1 the others, to either side */
  walk(side, k = 0) {
    side = +side; return this.once('w' + side + '/' + k, () => {
      /* 2 and -2: on the road itself, where a proposal closes it to cars; past that stretch, the sidewalk of the same side */
      const mid = Math.abs(side) > 1; if (mid) side = Math.sign(side);
      const W = this.W, R = k ? 0.26 : WR, w0 = W.walk[String(side)] || W.walk['1'], far = q => k * clamp((q.hi - q.lo + 2 * R) * 0.27, 0.42, 2.2);
      const f = i => {
        const b = W.blockAt(i), m = !side && b.car && b.st.find(q => q.k === 'median');
        if (mid && b.shut) { const h = b.rw / 2 - 0.4; return { lo: side > 0 ? 0.2 : -h, hi: side > 0 ? h : -0.2, LO: -h, HI: h, want: side * h * 0.45 + k * 0.6 }; }
        if (m) { const c = (m.u0 + m.u1) / 2, w = m.u1 - m.u0, q = { lo: m.bike ? c - w * 0.22 + 1.3 + R : m.u0 + 0.6 + R, hi: m.u1 - 0.5 - R, LO: m.u0 + R, HI: m.u1 - R }; q.want = W.at(w0, i) + far(q); return q; }
        const q = this.limits(side || 1, i, R); q.want = W.at(side ? w0 : W.walk['1'], i) + far(q); return q;
      };
      return this.run(f, R, { soft: k ? 0.3 : 0.6, turn: 0.5, max: 5 }, 7);
    });
  }

  /** the line of a rider going one way (d: 1 with the chainage), and on what: see rideAt */
  ride(d) {
    return this.once('r' + d, () => {
      const W = this.W, at = new Map(), of = b => { let v = at.get(b); if (!v) at.set(b, v = this.src.rideAt(b, d)); return v; };
      const f = i => { const b = W.blockAt(i), q = of(b); if (q.foot) { const l = this.limits(d, i, RR); l.want = W.at(W.walk[d], i); return l; } const path = q.why === 'path', h = b.rw / 2, on = Math.abs(q.u) < h; const o = { lo: q.u0, hi: q.u1, want: q.u, off: path ? 9 : 14 };
        if (q.A != null) { o.LO = q.A; o.HI = q.B; } else if (on) { o.LO = Math.max(-h + 0.3, q.u0 - (path ? 0.9 : 0.4)); o.HI = Math.min(h - 0.3, q.u1 + (path ? 0.9 : 0.4)); } else { const sd = q.u > 0 ? 1 : -1, l = this.strip(sd, i); o.LO = q.u0 - 1; o.HI = q.u1 + 1; if (b.car) { if (sd > 0) { o.LO = Math.max(o.LO, h + 0.2); o.HI = Math.min(o.HI, l.B - RR); } else { o.HI = Math.min(o.HI, -h - 0.2); o.LO = Math.max(o.LO, -l.B + RR); } } } return o; };
      return { L: this.run(f, RR, { soft: 0.42, turn: 1.4, max: 4, ease: 34 }, 11), why: s => of(W.blockAt(clamp(s, 0, W.len))).why, foot: s => !!of(W.blockAt(clamp(s, 0, W.len))).foot };
    });
  }
}
