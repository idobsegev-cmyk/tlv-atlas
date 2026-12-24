// Who moves on the street, and how they keep clear of each other: cars, buses, trams, bicycles, people. How many comes from the block's own
// record (vehicles a day, buses an hour, open businesses, surface rail); who and where exactly is a simulation. Street coordinates (s, u).
import { rnd } from './geom.js';
import { val } from './way.js';
import { edge } from './things.js';

const AHEAD = 300, BACK = 90, CYCLE = 46, RED = 17, CAR = 0.92, BUS = 1.3, SHIRTS = 10, PANTS = 6;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), half = c => c.bus ? BUS : CAR;

export class Crowd {
  constructor(W, T, L, src) { Object.assign(this, { W, T, L, src, t: 0, seed: 1, cars: [], people: [], bikes: [], trams: [], last: null }); }
  R() { return rnd(this.seed++, 77); }
  phase(z) { return (this.t + (Math.round(z.s) % 5) * 3) % CYCLE; }
  /** red for the cars. A rider who comes near on the road gets green: nobody here rides through a red light */
  /* a stretch that is kept for whoever waits to cross it is let to empty first */
  red(z) { const q = this.ghost; if (q && z.s > q.a - 16 && z.s < q.z + 16) return false; return z.sig !== false && z !== this.green && this.phase(z) > CYCLE - RED; }

  /* first fill, and again after a jump along the street */
  reset(me) { this.cars.length = this.people.length = this.bikes.length = this.trams.length = 0; this.me = me; for (let x = me.s - BACK; x < me.s + AHEAD; x += 10) this.spawn(x, x + 10); }
  lanes(b) { return b.shut ? [] : b.st.filter(q => q.k === 'lane'); }
  /* expected numbers per metre: an average daytime hour is about 6% of the day's vehicles */
  rates(b) { const F = b.M.F, L = this.lanes(b), n = L.filter(q => !q.bus).length || 1, v = !b.car || b.M.ped || b.shut || b.noCars ? 0 : (b.few || 1) * Math.min(0.045, F.veh * 0.06 / n / 26000), k = b.live || 1; return { lane: v, bus: b.shut ? 0 : Math.min(0.006, b.M.bus / 17000), ppl: Math.max(b.crowd || 0, Math.min(0.1, k * (0.008 + F.act * 0.0021 + (b.car ? 0 : 0.02) + (b.M.blvd ? 0.008 : 0)))), bike: Math.min(0.03, (b.bikes || 1) * (this.src.paths(b).length ? 0.011 : 0.0028)) }; }
  spawn(x0, x1) {
    const W = this.W; if (x1 < 0 || x0 > W.len) return; const b = W.blockAt((x0 + x1) / 2), q = this.rates(b), L = this.lanes(b), d = x1 - x0;
    if (b.car) { L.forEach((l, i) => { if (!l.bus && this.R() < q.lane * d) this.addCar(x0 + this.R() * d, l.dir, i, false); }); for (const dir of [1, -1]) if (this.R() < q.bus * d) { const i = this.busLane(L, dir); if (i >= 0) this.addCar(x0 + this.R() * d, dir, i, true); } }
    const kinds = b.shut ? [1, -1, 2, -2, 2, -2] : b.M.blvd && W.walk['0'] ? [1, -1, 0, 0] : [1, -1]; let n = q.ppl * d * 2; while (n > 0) { if (this.R() < n) this.addPerson(x0 + this.R() * d, kinds[Math.floor(this.R() * kinds.length)]); n--; }
    if (this.R() < q.bike * d) this.addBike(x0 + this.R() * d);
    const rl = b.st.find(z => z.k === 'rail'); if (rl && this.trams.length < 2 && this.R() < d / 420) this.trams.push({ s: x0, dir: this.trams.length && this.trams[0].dir > 0 ? -1 : 1, v: 8 });
  }
  busLane(L, dir) { const i = L.findIndex(l => l.bus && l.dir === dir); return i >= 0 ? i : dir > 0 ? L.map(l => l.dir).lastIndexOf(1) : L.findIndex(l => l.dir === -1); }
  addCar(s, dir, lane, bus) {
    if (this.cars.length > 88) return; const len = bus ? 12.4 : 4.6, c = { s, dir, lane, bus, len, v: 6, v0: (bus ? 7.2 : 8.6) + this.R() * 2.6, id: this.seed, u: null, wait: 0 }, u = this.laneU(this.W.blockAt(clamp(s, 0, this.W.len)), c), me = this.me;
    if (this.cars.some(o => Math.abs(o.s - s) < (o.len + len) / 2 + 3 && Math.abs((o.u == null ? this.laneU(this.W.blockAt(clamp(o.s, 0, this.W.len)), o) : o.u) - u) < half(o) + half(c) + 0.2)) return;
    if (me && Math.abs(me.s - s) < len / 2 + (me.ride ? 9 : 4) && Math.abs(me.u - u) < half(c) + 1) return; c.u = u; this.cars.push(c);
  }
  addPerson(s, side) {
    if (this.people.length > 86 || s < 0 || s > this.W.len) return; const dir = this.R() < 0.5 ? 1 : -1, u = val(this.L.walk(side, dir), s), me = this.me;
    if (me && Math.hypot(me.s - s, me.u - u) < 5 || this.people.some(o => Math.abs(o.s - s) < 1.1 && Math.abs(o.u - u) < 0.6)) return;
    const v = 1.05 + this.R() * 0.45, kid = this.R() < (this.W.blockAt(s).kids || 0); this.people.push({ s, dir, side, u, v, v0: v, ph: this.R() * 6, h: (kid ? 0.7 : 0.93) + this.R() * 0.12, c: Math.floor(this.R() * SHIRTS), p: Math.floor(this.R() * PANTS), w: v });
  }
  addBike(s) {
    if (this.bikes.length > 13 || s < 0 || s > this.W.len) return; const dir = this.R() < 0.55 ? 1 : -1, l = this.L.ride(dir), y = l.why(s), me = this.me; if (y === 'against') return; const u = val(l.L, s); if (me && Math.abs(me.s - s) < 12 && Math.abs(me.u - u) < 1.6 || this.bikes.some(o => Math.abs(o.s - s) < 4 && Math.abs(o.u - u) < 1)) return;
    const v = 4 + this.R() * 1.8; this.bikes.push({ s, dir, u, v, v0: v, c: Math.floor(this.R() * SHIRTS) });
  }
  /* where a lane runs at s; past a change of layout the vehicle eases into the nearest lane going its way */
  laneU(b, c) { const L = this.lanes(b), same = L.filter(l => l.dir === c.dir && (c.bus || !l.bus)), q = same.length ? same : L; if (!q.length) return 0; const cur = L[c.lane]; if (cur && cur.dir === c.dir && (c.bus || !cur.bus)) return (cur.u0 + cur.u1) / 2; let best = q[0], bd = 1e9; for (const l of q) { const d = Math.abs((l.u0 + l.u1) / 2 - (c.u == null ? 0 : c.u)); if (d < bd) { bd = d; best = l; } } c.lane = L.indexOf(best); return (best.u0 + best.u1) / 2; }
  /* where the lanes of one direction end, a vehicle turns off the street: into the side street that opens there, to the right if there is one */
  exit(b, dir, bus) {
    const k = 'exit' + dir + !!bus; if (b[k] !== undefined) return b[k]; const W = this.W, n = W.blocks[W.blocks.indexOf(b) + dir]; let r = null;
    if (n && !this.lanes(n).some(l => l.dir === dir && (bus || !l.bus))) { const x = dir > 0 ? b.s1 : b.s0; r = { x, s: x, sd: 0 }; let bd = 1e9; for (const sd of [dir, -dir]) for (const [c0, c1] of W.cut[sd]) { const m = (c0 + c1) / 2, d = Math.abs(m - x) + (sd === dir ? 0 : 9); if (d < 30 && d < bd) { bd = d; r.s = m; r.sd = sd; } } }
    return b[k] = r;
  }
  /** is this spot on the part of the road where cars drive */
  onRoad(s, u) { const b = this.W.blockAt(clamp(s, 0, this.W.len)); return b.car && b.st.some(q => q.k === 'lane' && u > q.u0 - 0.3 && u < q.u1 + 0.3); }

  /** dt: seconds of the street's own time. me: {s, u, v, dir, ride, side} */
  step(dt, me) {
    const W = this.W, s0 = me.s - BACK, s1 = me.s + AHEAD; this.t += dt; this.me = me;
    if (this.last == null || Math.abs(me.s - this.last) > 60) { this.reset(me); this.edge = [s0, s1]; } this.last = me.s;
    /* new ones come in at the two ends of the window: as the walker advances, and as they drive in by themselves */
    if (s1 > this.edge[1] + 10) { this.spawn(this.edge[1], s1); this.edge[1] = s1; } if (s0 < this.edge[0] - 10) { this.spawn(s0, this.edge[0]); this.edge[0] = s0; } if (s1 < this.edge[1]) this.edge[1] = s1; if (s0 > this.edge[0]) this.edge[0] = s0;
    this.acc = (this.acc || 0) + dt; if (this.acc > 0.5) { const k = this.acc; this.acc = 0; for (const [x, dir] of [[Math.max(4, s0), 1], [Math.min(W.len - 4, s1), -1]]) { if (Math.abs(x - me.s) < 24) continue; const b = W.blockAt(x), q = this.rates(b); if (!b.car) continue; const L = this.lanes(b); L.forEach((l, i) => { if (l.dir === dir && !l.bus && this.R() < q.lane * 9 * k) this.addCar(x, dir, i, false); }); if (this.R() < q.bus * 7.5 * k) { const i = this.busLane(L, dir); if (i >= 0) this.addCar(x, dir, i, true); } } }
    this.green = null; if (me.ride && this.onRoad(me.s, me.u)) for (const z of W.zebra) { const g = (z.s - me.s) * me.dir; if (g > -4 && g < 75 && (!this.green || g < (this.green.s - me.s) * me.dir)) this.green = z; }
    this.vehicles(dt, me); this.walkers(dt, me); this.riders(dt, me);
    for (const c of this.trams) { const b = W.blockAt(clamp(c.s, 0, W.len)), rl = b.st.find(z => z.k === 'rail'); if (!rl) { c.dead = 1; continue; } c.s += c.v * c.dir * dt; c.u = (rl.u0 + rl.u1) / 2 + c.dir * 1.85; if (c.s < s0 - 60 || c.s > s1 + 80 || c.s < -20 || c.s > W.len + 20) c.dead = 1; } this.trams = this.trams.filter(c => !c.dead);
    /* people keep coming from the far end, at the block's own density */
    { const x = Math.min(W.len - 1, me.s + AHEAD - 40), b = W.blockAt(x), want = this.rates(b).ppl * (Math.min(W.len, s1) - Math.max(0, s0)) * 1.4; if (this.people.length < want && this.R() < dt * 1.2) this.spawn(Math.max(0, x - 10), x); }
  }

  /* vehicles keep a gap to the one ahead, stop at red and for whoever is on the road, pull over at stops, and pass a rider only where there is room */
  vehicles(dt, me) {
    const W = this.W, s0 = me.s - BACK, s1 = me.s + AHEAD, soft = this.bikes.slice(), feet = this.people.filter(p => p.x), shut = [this.ghost, me.cross].filter(Boolean); const road = this.onRoad(me.s, me.u), nose = road && me.v < 0.2; let push = null; if (me.ride && !me.foot) soft.push(me); else if (road) feet.push(me);
    for (const c of this.cars) {
      if (c.turn) { /* off into the side street, once nobody walks across its mouth */
        const q = c.turn, x = c.u * q.sd + 2.2, cross = p => { const g = (q.s - p.s) * p.dir; return p.u * q.sd > x - 0.6 && g > -5 && g < 5 + p.v * 2.4; }, busy = x < q.h + 3.4 && (cross(me) || this.bikes.some(cross) || this.people.some(p => !p.x && p.u * q.sd > q.h - 0.6 && Math.abs(p.s - q.s) < 4.5)); c.v += clamp((busy ? 0 : 4) - c.v, -6 * dt, 2 * dt); c.v = Math.max(0, c.v); q.a = Math.min(Math.PI / 2, q.a + c.v / 5.5 * dt); c.s += c.v * Math.cos(q.a) * c.dir * dt; c.u += c.v * Math.sin(q.a) * q.sd * dt; if (Math.abs(c.u) > q.h + 24) c.dead = 1; continue; }
      const b = W.blockAt(clamp(c.s, 0, W.len)); if (!b.car) { c.dead = 1; continue; } const hw = half(c), L = this.lanes(b); let gap = 1e9, vmax = c.v0, tu = this.laneU(b, c); if (c.u == null) c.u = tu;
      /* where the lanes shift from one block to the next, the turn of the wheel is made around the line between them */
      { const n = W.blockAt(clamp(c.s + c.dir * (c.len / 2 + 4), 0, W.len)); if (n !== b && n.car && this.lanes(n).some(l => l.dir === c.dir && (c.bus || !l.bus))) { const k = c.lane; tu = this.laneU(n, c); c.lane = k; } } let r0 = 1e9, r1 = -1e9; for (const l of L) { r0 = Math.min(r0, l.u0); r1 = Math.max(r1, l.u1); }
      /* on a road too narrow for its drawing a vehicle keeps off the curbs */
      { const h = b.rw / 2 - hw - 0.1; tu = h > 0 ? clamp(tu, -h, h) : 0; } c.to = tu; const lane = tu; for (const q of soft) {
        const g = (q.s - c.s) * c.dir, same = q.dir === c.dir; if (g < -(c.len / 2 + 2.2) || g > (same ? 24 : 38)) continue; const need = hw + 0.38 + 0.75; 
        /* the lane bends across a rider's way: hold the line until the rider is past */
        if ((q.u - c.u) * (q.u - lane) < 0 || Math.abs(lane - q.u) < hw + 0.6 && Math.abs(c.u - q.u) >= hw + 0.6 && Math.abs(g) < c.len / 2 + 3) { if (g < c.len / 2 + 9) { tu = c.u; vmax = Math.min(vmax, Math.max(0.8, same ? q.v * 0.55 : 1)); if (Math.abs(c.u - q.u) < hw + 0.44 && g > -c.len / 2) gap = Math.min(gap, g - c.len / 2 - 0.9); } continue; }
        if (Math.abs(lane - q.u) >= need && Math.abs(c.u - q.u) >= hw + 0.7) continue;
        let to = null; for (const m of same ? [0.75] : [0.75, 0.35, 0.15]) { const w = hw + 0.38 + m; for (const x of [q.u - w, q.u + w].sort((x, y) => Math.abs(x - c.u) - Math.abs(y - c.u))) if (x - hw >= r0 - 0.12 && x + hw <= r1 + 0.12 && this.band(c, x, hw, q)) { to = x; break; } if (to != null) break; }
        if (to != null) { tu = to; vmax = Math.min(vmax, same ? q.v + 5 : 4); } if (Math.abs(c.u - q.u) < hw + 0.38 + (q.v < 0.3 ? 0.02 : 0.22) && g > -c.len / 2) gap = Math.min(gap, g - c.len / 2 - 0.9 - (same ? 0 : 1.5)); }
      for (const o of this.cars) { if (o === c || o.dir !== c.dir) continue; const g = (o.s - c.s) * c.dir - (o.len + c.len) / 2; if (g > 60 || g < -(o.len + c.len)) continue; const ou = o.u == null ? 0 : o.u; if (Math.min(Math.abs(ou - c.u), Math.abs(ou - tu)) >= hw + half(o) + 0.2) continue; if (g > -0.6) gap = Math.min(gap, g); else if ((o.s - c.s) * c.dir > 0 || o.s === c.s && o.id < c.id) gap = Math.min(gap, 0); }
      for (const z of W.zebra) { const g = (z.s - c.s) * c.dir - c.len / 2 - 3.6; if (g > -0.5 && g < 40 && this.red(z) && g > c.v * c.v / 9 - 1) gap = Math.min(gap, g + 1.5); }
      /* the stretch may grow towards a car that already waits before it: that one goes on waiting */
      let held = false; for (const q of shut) { const front = c.s + c.dir * c.len / 2, g = c.dir > 0 ? q.a - front : front - q.z; /* also the lane beside it: the lanes may shift inside the stretch *//* one that is already in it, going the same way and in front, drives on and clears it */if (c.dir === me.dir && g < -0.5 && (c.s - me.s) * me.dir > -c.len / 2) continue; if (g > (c.held ? -7 : -1) && g < 40 && this.meets(c, q, 2.6)) { gap = Math.min(gap, g + 0.9); held = held || c.v < 1; } } c.held = held;
      for (const p of feet) { const g = (p.s - c.s) * c.dir - c.len / 2 - 2; if (g > -1.4 && g < 40 && Math.abs(p.u - c.u) < hw + (p === me ? 1.6 : 2.6)) gap = Math.min(gap, g + 1.4); }
      if (c.bus && !c.done) for (const z of W.stops) if (z.side === c.dir) { const g = (z.s - c.s) * c.dir; if (g > -1 && g < 34) { gap = Math.min(gap, g + 1.8); if (g < 1.6 && c.v < 0.4) { c.wait += dt; if (c.wait > 6) { c.done = z.s; c.wait = 0; } } } } if (c.done && Math.abs(c.done - c.s) > 45) c.done = 0;
      const x = c.ex || this.exit(b, c.dir, c.bus); if (x && (c.ex || (x.x - c.s) * c.dir < 45)) { c.ex = x; const g = (x.s - c.s) * c.dir; if (g < 5.5 && x.sd) { c.turn = { a: 0, sd: x.sd, h: b.rw / 2, s: x.s }; continue; } if (g < 1 || (x.x - c.s) * c.dir < 0.5) { c.dead = 1; continue; } vmax = Math.min(vmax, 3.6 + g * 0.3); }
      const want = Math.max(0, Math.min(vmax, (gap - 1.8) * 0.75)); c.v = Math.max(0, c.v + clamp(want - c.v, -7 * dt, 2.2 * dt)); c.s += c.v * dt * c.dir;
      /* nose to nose with someone on the road who has nowhere to go: back up, and whoever stands behind backs up first */
      { const g = (me.s - c.s) * c.dir - c.len / 2; if (nose && c.dir !== me.dir && c.v < 0.1 && g > -c.len && g < (c.back > 1.5 ? 4 : 2.4) && Math.abs(me.u - c.u) < hw + 0.7) { c.back = (c.back || 0) + dt; if (c.back > 1.5) push = c; } else c.back = 0; }
      const lat = Math.min(2.2, (Math.abs(tu - c.u) > 1.2 ? 0.6 : 0.35) * c.v + 0.1) * dt; c.u += clamp(tu - c.u, -lat, lat);
      if (c.s < Math.max(-22, s0 - 30) || c.s > Math.min(W.len + 22, s1 + 30)) c.dead = 1;
    }
    if (push) { let last = push; const Q = this.cars.filter(o => o !== push && !o.turn && o.dir === push.dir && (push.s - o.s) * push.dir > 0 && Math.abs(o.u - push.u) < half(o) + half(push)).sort((a, b) => (b.s - a.s) * push.dir), line = [push]; for (const o of Q) { if ((last.s - o.s) * push.dir - (last.len + o.len) / 2 > 2.2) break; line.push(last = o); } line.forEach((o, i) => { const n = line[i + 1]; if (!n || (o.s - n.s) * o.dir - (o.len + n.len) / 2 > 0.9) { o.v = 0; o.s -= o.dir * 1.3 * dt; } }); }
    if (this.cars.some(c => c.dead)) this.cars = this.cars.filter(c => !c.dead);
  }
  /** is a vehicle about to come into this stretch, or still in it */
  meets(c, q, m = 0.6) { return !c.turn && Math.max(c.u, c.to == null ? c.u : c.to) + half(c) > q.u0 - m && Math.min(c.u, c.to == null ? c.u : c.to) - half(c) < q.u1 + m; }
  coming(q) { return this.cars.some(c => { if (!this.meets(c, q)) return false; const front = c.s + c.dir * c.len / 2, g = c.dir > 0 ? q.a - front : front - q.z, gone = c.dir > 0 ? c.s - c.len / 2 > q.z : c.s + c.len / 2 < q.a; return !gone && g < 2 + c.v * 3.2 && !(c.v < 0.8 && (c.held || g > -2.6)); }); }
  /* is a band of the road free for a vehicle that wants to pass q there */
  band(c, x, hw, q) { const a = -(c.len / 2 + 4), z = (q.s - c.s) * c.dir + c.len + 10; for (const o of this.cars) { if (o === c || o.u == null) continue; if (Math.abs(o.u - x) >= hw + half(o) + 0.25) continue; const g = (o.s - c.s) * c.dir; if (o.dir === c.dir ? g > a - o.len / 2 && g < z : g > a && g < z + 50) return false; } return true; }

  walkers(dt, me) {
    const W = this.W, T = this.T, s0 = me.s - BACK, s1 = me.s + AHEAD, look = me.ride ? 5 + me.v * 2.2 : 7;
    for (const p of this.people) {
      const near = Math.abs(p.s - me.s);
      if (p.x) { /* crossing the road */ const x = p.x; let v = p.v0 * 1.12; if (!me.ride || me.foot) { const g = (me.u - p.u) * x.d; if (near < 3.4 && g > -0.3 && g < 1.5) v = 0; } p.u += x.d * v * dt; p.w = v; if ((p.u - x.to) * x.d >= 0) { p.side = x.side; p.x = null; p.hold = 3; } continue; }
      const A = this.L.walk(p.side, p.dir), base = val(A, p.s), l = this.L.limits(Math.sign(p.side) || 1, Math.round(p.s), 0.26); if (Math.abs(p.side) > 1) { l.LO = base - 1.6; l.HI = base + 1.6; } let v = p.v0, to = base, lat = 0.75;
      if (!p.side) { l.LO = base - 1.4; l.HI = base + 1.4; }
      for (const o of this.people) { if (o === p || o.x || o.side !== p.side) continue; const g = (o.s - p.s) * p.dir; if (g > -0.4 && g < 1.7 && Math.abs(o.u - p.u) < 0.5) { if (o.dir === p.dir) { if (g > 0) v = Math.min(v, Math.max(0, (g - 0.55)) * 1.4 + (o.w || 0) * 0.6); } else to += (p.u >= o.u ? 1 : -1) * 0.3; } }
      /* out of the way of whoever comes: early enough to do it at a walk */
      const need = me.ride ? 1.0 : 0.82; if (near < look && Math.abs(base - me.u) < need + 0.15) {
        if (!p.pick) { let b = 1e9; for (const d of [1, -1]) { const x = me.u + d * need, y = T.clear(p.s, x, 0.26, l.LO, l.HI), e = Math.abs(y - x) * 4 + Math.abs(y - p.u); if (e < b) { b = e; p.pick = d; } } }
        to = me.u + p.pick * need; lat = 1.1; if (near < 1.7 && Math.abs(p.u - me.u) < 0.62 && (me.s - p.s) * p.dir > 0) v = 0; } else p.pick = 0;
      if (p.hold > 0) p.hold -= dt;
      const u = p.u + clamp(to - p.u, -lat * dt, lat * dt); p.s += v * p.dir * dt; p.w = v; p.u = T.clear(p.s, u, 0.25, l.LO, l.HI);
      /* at a red light for the cars, some cross */
      if (Math.abs(p.side) === 1 && !(p.hold > 0)) for (const z of W.zebra) { if (Math.abs(p.s - z.s) > 0.7) continue; p.hold = 4; if (z.sig === false || !this.red(z) || near < 6) continue; const b = W.blockAt(z.s), to_ = -p.side * (edge(b, -p.side) + 0.9), w = Math.abs(to_ - p.u) / (p.v0 * 1.12), left = CYCLE - this.phase(z); if (w > left - 1 || this.R() < 0.45 || !this.open(p.s, p.u, to_)) continue; p.x = { d: -p.side, to: to_, side: -p.side, z }; break; }
      if (p.s < s0 - 4 || p.s > s1 + 4 || p.s < -6 || p.s > W.len + 6) p.dead = 1;
    }
    if (this.people.some(p => p.dead)) this.people = this.people.filter(p => !p.dead);
  }
  open(s, a, z) { for (let u = Math.min(a, z); u <= Math.max(a, z); u += 0.4) if (!this.T.free(s, u, 0.3)) return false; return true; }

  riders(dt, me) {
    const W = this.W, T = this.T, s0 = me.s - BACK, s1 = me.s + AHEAD;
    for (const c of this.bikes) {
      const l = this.L.ride(c.dir); const base = val(l.L, c.s); let v = l.foot(c.s) ? 1.7 : c.v0, to = base;
      const others = this.bikes.concat(me.ride || Math.abs(me.u - base) < 1.4 ? [me] : []); for (const o of others) { if (o === c) continue; const g = (o.s - c.s) * c.dir, du = Math.abs(o.u - c.u); if (g < -2.5 || g > 16 || Math.abs(o.u - base) > 1.05 && du > 1.05) continue; if (o.dir === c.dir && o.v > 1) { if (g > 0 && g < 8) v = Math.min(v, o.v + (g - 2.6) * 0.5); } else { const d = o.pickB ? -o.pickB : c.u >= o.u ? 1 : -1; c.pickB = d; to = o.u + d * 1.05; if (g > 0 && g < 3.4 && du < 0.7) v = Math.min(v, 0.6); } }
      for (const o of this.cars) { if (o.dir !== c.dir) continue; const g = (o.s - c.s) * c.dir - o.len / 2 - 0.9; if (g > -0.6 && g < 20 && Math.abs(o.u - c.u) < half(o) + 0.5) v = Math.min(v, Math.max(0, (g - 0.8) * 0.8)); }
      for (const p of this.people) { const g = (p.s - c.s) * c.dir; if (g > 0 && g < 9 && Math.abs(p.u - c.u) < 0.85) v = Math.min(v, Math.max(0.6, (g - 1.6) * 0.7)); }
      c.v += clamp(v - c.v, -5 * dt, 1.6 * dt); c.v = Math.max(0, c.v); c.s += c.v * c.dir * dt; const u = c.u + clamp(to - c.u, -1.3 * dt, 1.3 * dt); c.u = T.clear(c.s, u, 0.33, base - 1.1, base + 1.1);
      if (c.s < Math.max(-10, s0 - 10) || c.s > Math.min(W.len + 10, s1 + 10)) c.dead = 1;
    }
    if (this.bikes.some(c => c.dead)) this.bikes = this.bikes.filter(c => !c.dead);
  }

  /** the free way in front of a rider, metres: to a vehicle, a bicycle or a person ahead in the same band. b: how near a thing beside counts */
  ahead(me) {
    /* the place of the walker beside each thing, not here: the way may bend before it */
    let g = 1e9; const f = (s, u, w, l) => { const d = (s - me.s) * me.dir - l; if (d < (l > 1.5 ? 0.6 - 2 * l : -0.8) || d > 45) return; /* beside a car the way must stay beside it to its end */for (const k of l > 1.5 ? [l - 0.6, l / 2, 0, -l / 2, 0.6 - l] : [0]) { const x = s - me.dir * k; if ((x - me.s) * me.dir > -0.5 && Math.abs(u - me.at(x)) < w) { g = Math.min(g, d); return; } } };
    for (const c of this.cars) f(c.s, c.u == null ? 0 : c.u, half(c) + 0.38 + (c.dir === me.dir ? 0.12 : 0), c.len / 2 + 0.95); for (const c of this.bikes) f(c.s, c.u, 0.72, 1.9); for (const p of this.people) if (p.x && p.w > 0.05) { const d = (p.s - me.s) * me.dir; if (d > 0 && d < 18 && Math.abs(p.u - me.u) < 2.6 && (me.u - p.u) * p.x.d > -0.5) g = Math.min(g, d - 1.2); } else f(p.s, p.u, 0.55, 1.1);
    return g;
  }
}
