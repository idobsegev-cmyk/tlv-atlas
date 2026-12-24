// The one who looks: on foot on a sidewalk, or on a bicycle. Moves along the free line, steps aside for people, waits behind a bus.
import { val } from './way.js';
import { WR, RR } from './lines.js';

const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

export class Walker {
  constructor(W, T, L, C, o) { Object.assign(this, { W, T, L, C, s: clamp(o.s || 0, 3, W.len - 3), u: 0, v: 0, w: 0, dir: o.dir || 1, ride: o.mode === 'ride', side: o.side == null ? 1 : o.side, rate: 1, play: false, key: 0, goal: null, off: 0, aside: 0, pace: 1, steps: 0 }); this.set(); }
  /* against one-way traffic one walks the bicycle */
  get foot() { return this.ride && this.L.ride(this.dir).foot(this.s); }
  get base() { return this.ride && !this.foot ? 4.4 : this.ride ? 1.6 : 1.35; }
  line() { return this.ride ? this.L.ride(this.dir).L : this.L.walk(this.side, 0); }
  at(s) { return val(this.line(), clamp(s, 0, this.W.len)); }
  why() { return this.ride ? this.L.ride(this.dir).why(this.s) : ''; }
  set() { this.off = this.aside = 0; this.u = this.at(this.s); }
  /** real seconds. The street's time runs with the walker: at three times the pace everything around goes three times as fast */
  step(dt) {
    const W = this.W, B = this.base; let go = 0, pace = 1; if (this.goal != null) { const d = this.goal - this.s; if (Math.abs(d) < 0.3) this.goal = null; else { go = Math.sign(d); pace = clamp(Math.abs(d) * 1.9 / B, 0.6, (this.ride ? 15 : 11) / B); } } if (!go && this.key) { go = this.key * this.dir; pace = 2.4; } else if (!go && this.play) { go = this.dir; pace = this.rate; }
    this.pace += (Math.max(1, pace) - this.pace) * Math.min(1, dt * 5); const T = dt * this.pace, n = Math.max(1, Math.ceil(T / 0.09)), h = T / n; let end = false;
    for (let i = 0; i < n; i++) {
      let want = go ? B * Math.min(1, pace) : 0; const me = this.me(go || this.dir); if (go) { const g = this.C.ahead(me);
        /* leaving a path for the road: first a look over the shoulder. After a short wait the cars make room */
        const C = this.C, on = C.onRoad(this.s, this.u), q = this.crossing(go); this.cross = on ? q : null; if (!on && q) { if (C.coming(q)) { want = 0; this.look = (this.look || 0) + h; } C.ghost = this.look > 1.5 ? q : null; } else { this.look = 0; C.ghost = null; } if (this.ride || this.C.onRoad(this.s, this.u)) want = Math.min(want, Math.max(0, (g - 0.9) * 0.9)); }
      this.w += clamp(want - this.w, -6 * h, (this.ride ? 2.2 : 3) * h); this.w = Math.max(0, this.w); let s = this.s + (go || this.last || 1) * this.w * h; if (go) this.last = go;
      if (this.goal != null && (this.goal - this.s) * (this.goal - s) <= 0) { s = this.goal; this.goal = null; go = this.play ? this.dir : 0; }
      if (s <= 2 || s >= W.len - 2) { s = clamp(s, 2, W.len - 2); this.w = 0; if (this.play && (this.dir > 0 ? s > W.len - 3 : s < 3)) end = true; }
      this.steps += Math.abs(s - this.s); this.s = s; const R = this.ride ? RR : WR, a = this.push(me); this.off -= clamp(this.off, -0.8 * h, 0.8 * h); this.aside += clamp(a - this.aside, -0.7 * h, 0.7 * h);
      const base = this.at(s), w = this.ride && this.L.ride(this.dir).why(s) === 'free' ? 1.5 : 0.85, q = this.L.room(s, base, R), l = this.ride || !this.side ? { LO: Math.max(q[0], base - w), HI: Math.min(q[1], base + w) } : this.L.limits(this.side, Math.round(s), WR); const u = base + this.off + this.aside; this.u = Math.abs(u - base) < 0.02 ? base : this.T.clear(s, u, R - 0.02, Math.min(l.LO, base), Math.max(l.HI, base));
      this.C.step(h, this.me(go || this.dir));
    }
    this.v = this.w * this.pace; return end;
  }
  /* the stretch ahead where the way joins the lanes or goes across them, until it runs straight again: {a, z, u0, u1} */
  crossing(go) {
    const s = d => clamp(this.s + go * d, 0, this.W.len), at = d => this.at(s(d)); let d0 = -1; for (let d = 0; d <= 8; d++) if (this.C.onRoad(s(d), at(d))) { d0 = d; break; } if (d0 < 0) return null;
    /* on foot: as long as one is down on the road */
    const foot = !this.ride || this.foot; let d1 = d0, u0 = at(d0), u1 = u0; while (d1 < 28 && (Math.abs(at(d1 + 2) - at(d1)) > 0.22 || foot && this.C.onRoad(s(d1 + 1), at(d1 + 1)))) { d1++; const u = at(d1); u0 = Math.min(u0, u); u1 = Math.max(u1, u); } if (!foot && u1 - u0 < 1) return null; const a = s(Math.max(0, d0 - 1)), z = s(d1 + 1); return { a: Math.min(a, z), z: Math.max(a, z), u0, u1 };
  }
  me(dir) { const o = this.u - this.at(this.s); return { at: s => this.at(s) + o, cross: this.cross || null, s: this.s, u: this.u, v: this.w, dir: this.ride ? this.dir : dir, ride: this.ride, side: this.side, near: this.ride && !this.foot && this.L.ride(this.dir).why(this.s) !== 'path', foot: this.foot }; }
  /* half a step to the side when someone who comes has no room to move */
  push(me) {
    if (this.ride) { let a = 0, b = 9; for (const L of [this.C.people, this.C.bikes]) for (const p of L) { if (p.x) continue; const g = (p.s - this.s) * this.dir, d = this.u - p.u; if (g > -0.6 && g < b && Math.abs(d) < 1.05 && !(L === this.C.bikes && p.dir === this.dir && p.v > 3)) { b = g; const sd = Math.abs(d) < 0.12 ? this.dir : d >= 0 ? 1 : -1; a = this.aside + sd * (1.05 - Math.abs(d)); } }
      for (const c of this.C.cars) { if (c.turn || c.dir === this.dir && c.v > 0.5) continue; const w = (c.bus ? 1.3 : 0.92) + 0.55, g = (c.s - this.s) * this.dir - c.len / 2, d = this.u - c.u; if (g > -c.len && g < b && Math.abs(d) < w && Math.abs(d) > 0.6) { b = g; a = this.aside + Math.sign(d) * (w - Math.abs(d)); } } return clamp(a, -1.4, 1.4); }
    let a = 0, b = 3.2; for (const p of this.C.people) { if (p.x) continue; const g = Math.abs(p.s - this.s), d = this.u - this.aside - p.u; if (g < b && Math.abs(d) < 0.74) { b = g; a = (d >= 0 ? 1 : -1) * (0.74 - Math.abs(d)); } } return clamp(a, -0.6, 0.6); }
}
