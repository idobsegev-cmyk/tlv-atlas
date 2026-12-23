// What moves: cars, buses, trams, bicycles and people. How many comes from the block's own record (vehicles a day, buses an hour,
// open businesses, surface rail); who and where exactly is a simulation. Everything lives in street coordinates (s, u).
import * as THREE from 'three';
import * as P from './props.js';
import { rnd } from './geom.js';
import { CARS } from './world.js';

const AHEAD = 300, BACK = 90, CYCLE = 46, RED = 15;
const SHIRT = ['#c8553d', '#f2efe6', '#3d5a6c', '#7f9b6e', '#e0b04c', '#2f3136', '#a7b8c4', '#8a5a6b', '#d9d2c3', '#5c6f8c'], PANTS = ['#2f3540', '#5b6470', '#8a7f6c', '#3b3a38', '#c9bfa9', '#4d5b78'];

const SKIN = ['#ffffff', '#f0dccb', '#cdb39c', '#a98c76'];

export class Life {
  constructor(world, mats, scene) {
    Object.assign(this, { w: world, W: world.W, scene, t: 0, seed: 1 });
    const flat = world.flat, car = world.geo.car, pp = P.person();
    const mk = (g, m, n, sh = true) => { const im = new THREE.InstancedMesh(g, m, n); im.count = 0; im.frustumCulled = false; im.castShadow = sh; im.receiveShadow = false; im.setColorAt(0, new THREE.Color(1, 1, 1)); scene.add(im); return im; };
    this.m = { paint: mk(car.paint, mats.paint, 90), rest: mk(car.rest, flat, 90), bus: mk(P.bus(), flat, 12), tram: mk(P.tram('#c0392f'), flat, 4), leg: mk(pp.leg, flat, 120), arm: mk(pp.arm, flat, 120), torso: mk(pp.torso, flat, 60), head: mk(pp.head, flat, 60), head2: mk(pp.head2, flat, 60), bike: mk(P.bicycle(), flat, 16), rider: mk(P.rider(), flat, 16),
      lamp: mk(new THREE.CircleGeometry(0.1, 14), new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide }), 40, false) };
    this.cars = []; this.people = []; this.bikes = []; this.trams = [];
  }
  dispose() { for (const k in this.m) { this.scene.remove(this.m[k]); this.m[k].dispose(); this.m[k].geometry.dispose(); } }
  R() { return rnd(this.seed++, 77); }
  red(z) { return (this.t + (z.s % 5) * 3) % CYCLE > CYCLE - RED; }

  /* first fill, and again after a jump along the street */
  reset(s) {
    this.cars.length = this.people.length = this.bikes.length = this.trams.length = 0;
    for (let x = s - BACK; x < s + AHEAD; x += 10) this.spawn(x, x + 10);
  }
  lanes(b) { return b.st.filter(q => q.k === 'lane'); }
  /* expected numbers per metre: an average daytime hour is about 6% of the day's vehicles */
  rates(b) { const F = b.M.F, L = this.lanes(b), n = L.filter(q => !q.bus).length || 1; const v = b.M.ped || !b.car ? 0 : Math.min(0.045, F.veh * 0.06 / n / 26000); return { lane: v, bus: Math.min(0.006, b.M.bus / 17000), ppl: Math.min(0.07, 0.008 + F.act * 0.0021 + (b.M.ped ? 0.02 : 0) + (b.M.blvd ? 0.008 : 0)), bike: b.pedBike || b.bk[1] || b.bk[-1] || b.st.some(q => q.k === 'bike' || q.bike) ? 0.011 : 0.0028 }; }
  spawn(x0, x1) {
    const W = this.W; if (x1 < 0 || x0 > W.len) return; const b = W.blockAt((x0 + x1) / 2), q = this.rates(b), L = this.lanes(b), d = x1 - x0;
    if (b.car) L.forEach((l, i) => { if (!l.bus && this.R() < q.lane * d) this.addCar(x0 + this.R() * d, l.dir, i, false); });
    if (b.car) for (const dir of [1, -1]) if (this.R() < q.bus * d) { let i = L.findIndex(l => l.bus && l.dir === dir); if (i < 0) i = dir > 0 ? L.map(l => l.dir).lastIndexOf(1) : L.findIndex(l => l.dir === -1); if (i >= 0) this.addCar(x0 + this.R() * d, dir, i, true); }
    const kinds = b.M.blvd && W.walk['0'] ? ['1', '-1', '0', '0'] : ['1', '-1'];
    let n = q.ppl * d * 2; while (n > 0) { if (this.R() < n && this.people.length < 58) this.people.push({ s: x0 + this.R() * d, dir: this.R() < 0.5 ? 1 : -1, side: kinds[Math.floor(this.R() * kinds.length)], off: (this.R() - 0.5) * 1.5, v: 1.05 + this.R() * 0.45, ph: this.R() * 6, h: 0.93 + this.R() * 0.12, c: Math.floor(this.R() * SHIRT.length), p: Math.floor(this.R() * PANTS.length), dodge: 0 }); n--; }
    if (this.R() < q.bike * d && this.bikes.length < 15) this.bikes.push({ s: x0 + this.R() * d, dir: this.R() < 0.55 ? 1 : -1, v: 4 + this.R() * 1.8, c: Math.floor(this.R() * SHIRT.length) });
    const rl = b.st.find(z => z.k === 'rail'); if (rl && this.trams.length < 2 && this.R() < d / 420) this.trams.push({ s: x0, dir: this.trams.length && this.trams[0].dir > 0 ? -1 : 1, v: 8 });
  }
  addCar(s, dir, lane, bus) { if (this.cars.length > 88) return; const len = bus ? 12.4 : 4.6; if (this.cars.some(c => c.dir === dir && c.lane === lane && Math.abs(c.s - s) < (c.len + len) / 2 + 3)) return; this.cars.push({ s, dir, lane, bus, len, v: 6, v0: (bus ? 7.2 : 8.6) + this.R() * 2.6, id: this.seed, u: null, wait: 0 }); }
  /* where a lane runs at s; past a change of layout the vehicle eases into the nearest lane going its way */
  laneU(b, c) { const L = this.lanes(b), same = L.filter(l => l.dir === c.dir && (c.bus || !l.bus)); const q = same.length ? same : L; if (!q.length) return 0; const cur = L[c.lane]; if (cur && cur.dir === c.dir && (c.bus || !cur.bus)) return (cur.u0 + cur.u1) / 2; let best = q[0], bd = 1e9; for (const l of q) { const m = (l.u0 + l.u1) / 2, d = Math.abs(m - (c.u == null ? 0 : c.u)); if (d < bd) { bd = d; best = l; } } c.lane = L.indexOf(best); return (best.u0 + best.u1) / 2; }

  step(dt, me) {
    const W = this.W, s0 = me.s - BACK, s1 = me.s + AHEAD; this.t += dt;
    if (this.last == null || Math.abs(me.s - this.last) > 60) { this.reset(me.s); this.edge = [s0, s1]; } this.last = me.s;
    /* new ones come in at the two ends of the window: as the walker advances, and as they drive in by themselves */
    if (s1 > this.edge[1] + 10) { this.spawn(this.edge[1], s1); this.edge[1] = s1; } if (s0 < this.edge[0] - 10) { this.spawn(s0, this.edge[0]); this.edge[0] = s0; } if (s1 < this.edge[1]) this.edge[1] = s1; if (s0 > this.edge[0]) this.edge[0] = s0;
    this.acc = (this.acc || 0) + dt; if (this.acc > 0.5) { const T = this.acc; this.acc = 0; for (const [x, dir] of [[Math.max(4, s0), 1], [Math.min(W.len - 4, s1), -1]]) { const b = W.blockAt(x), q = this.rates(b); if (!b.car) continue; this.lanes(b).forEach((l, i) => { if (l.dir === dir && !l.bus && this.R() < q.lane * 9 * T) this.addCar(x, dir, i, false); }); if (this.R() < q.bus * 7.5 * T) { const L = this.lanes(b); let i = L.findIndex(l => l.bus && l.dir === dir); if (i < 0) i = L.findIndex(l => l.dir === dir); if (i >= 0) this.addCar(x, dir, i, true); } } }
    /* vehicles: keep a gap to the one ahead, stop at red, pull over at stops, pass a cyclist with a gap */
    for (const c of this.cars) {
      const b = W.blockAt(c.s); if (!b.car) { c.dead = 1; continue; } let gap = 1e9; for (const o of this.cars) if (o !== c && o.dir === c.dir && o.lane === c.lane) { const g = (o.s - c.s) * c.dir - (o.len + c.len) / 2; if (g > -1 && g < gap) gap = g; }
      for (const z of W.zebra) { const g = (z.s - c.s) * c.dir - c.len / 2 - 3.6; if (g > -0.5 && g < 40 && this.red(z) && g > c.v * c.v / 9 - 1) gap = Math.min(gap, g + 1.5); }
      if (c.bus && !c.done) for (const z of W.stops) if (z.side === c.dir) { const g = (z.s - c.s) * c.dir; if (g > -1 && g < 34) { gap = Math.min(gap, g + 1.8); if (g < 1.6 && c.v < 0.4) { c.wait += dt; if (c.wait > 6) { c.done = z.s; c.wait = 0; } } } } if (c.done && Math.abs(c.done - c.s) > 45) c.done = 0;
      let tu = this.laneU(b, c), vmax = c.v0; if (me.ride && !me.path && c.dir > 0) { const g = me.s - c.s, near = Math.abs(tu - me.u) < 2.4; if (near && g > -9 && g < 24) { tu -= 1.35; vmax = Math.min(vmax, me.v + 3); if (g > 0 && g < 8 && c.u != null && Math.abs(c.u - me.u) < 1.7) gap = Math.min(gap, g - 3); } }
      const want = Math.max(0, Math.min(vmax, (gap - 1.8) * 0.75)); c.v += Math.max(-7 * dt, Math.min(2.2 * dt, want - c.v)); c.v = Math.max(0, c.v); c.s += c.v * dt * c.dir; c.u = c.u == null ? tu : c.u + Math.max(-1.4 * dt, Math.min(1.4 * dt, tu - c.u));
      if (c.s < Math.max(-22, s0 - 30) || c.s > Math.min(W.len + 22, s1 + 30)) c.dead = 1;
    }
    this.cars = this.cars.filter(c => !c.dead);
    for (const p of this.people) {
      p.s += p.v * p.dir * dt; const A = W.walk[p.side] || W.walk['1'], b = W.blockAt(p.s); const o = p.side === '0' ? 1.2 : 0.55; let u = W.at(A, Math.max(0, Math.min(W.len, p.s))) + Math.max(-o, Math.min(o, p.off)); let dg = 0; const g = p.s - me.s; if (Math.abs(g) < 5 && Math.abs(u - me.u) < 0.95) dg = (u >= me.u ? 1 : -1) * (0.95 - Math.abs(u - me.u)); if (!b.car && p.side !== '0') u += p.off * 2;
      p.dodge += (dg - p.dodge) * Math.min(1, dt * 3); p.u = u + p.dodge; if (p.s < s0 - 4 || p.s > s1 + 4 || p.s < -8 || p.s > W.len + 8) p.dead = 1;
    }
    if (this.people.some(p => p.dead)) { this.people = this.people.filter(p => !p.dead); }
    /* people keep coming from the far end, at the block's own density */
    { const x = Math.min(W.len, me.s + AHEAD - 40), b = W.blockAt(x), want = this.rates(b).ppl * (Math.min(W.len, s1) - Math.max(0, s0)) * 1.4; if (this.people.length < want && this.R() < dt * 1.2) this.spawn(Math.max(0, x - 10), x); }
    for (const c of this.bikes) { c.s += c.v * c.dir * dt; const s = Math.max(0, Math.min(W.len, c.s)), on = W.at(W.onPath, s) > 0.5; const r = W.at(W.ride, s); let u; if (on) u = c.dir > 0 ? r : r - 1.35; else { const b = W.blockAt(s), L = this.lanes(b), l = c.dir > 0 ? null : L.find(q => q.dir === -1); if (c.dir < 0 && !l && b.car) { c.dead = 1; continue; } u = l ? l.u0 + 0.8 : r; } if (me.ride && c.dir > 0 && Math.abs(c.s - me.s) < 7) c.v += (c.s > me.s ? 1 : -1) * dt; c.u = c.u == null ? u : c.u + (u - c.u) * Math.min(1, dt * 1.6); if (c.s < Math.max(-10, s0 - 10) || c.s > Math.min(W.len + 10, s1 + 10)) c.dead = 1; } this.bikes = this.bikes.filter(c => !c.dead);
    for (const c of this.trams) { const b = W.blockAt(c.s), rl = b.st.find(z => z.k === 'rail'); if (!rl) { c.dead = 1; continue; } c.s += c.v * c.dir * dt; c.u = (rl.u0 + rl.u1) / 2 + c.dir * 1.85; if (c.s < s0 - 60 || c.s > s1 + 80 || c.s < -20 || c.s > W.len + 20) c.dead = 1; } this.trams = this.trams.filter(c => !c.dead);
    this.draw(me);
  }

  draw(me) {
    const w = this.w, W = this.W, M = this.m, m = new THREE.Matrix4(), B = new THREE.Matrix4(), O = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), c3 = new THREE.Color(), E = new THREE.Euler();
    const base = (s, u, y, back, tilt = 0, k = 1) => { const p = w.at(s, u, y); q.setFromAxisAngle(Y, w.yaw(s) + (back ? Math.PI : 0) + tilt); return B.compose(v.set(p[0], p[1], p[2]), q, new THREE.Vector3(k, k, k)); };
    let a = 0, b = 0; for (const c of this.cars) { base(c.s, c.u || 0, 0.02, c.dir < 0); if (c.bus) { if (b < 12) M.bus.setMatrixAt(b++, B); } else if (a < 90) { M.paint.setMatrixAt(a, B); M.rest.setMatrixAt(a, B); M.paint.setColorAt(a, c3.set(CARS[c.id % CARS.length])); a++; } }
    M.paint.count = M.rest.count = a; M.bus.count = b; if (M.paint.instanceColor) M.paint.instanceColor.needsUpdate = true;
    let t = 0; for (const c of this.trams) { base(c.s, c.u, 0.05, c.dir < 0); if (t < 4) M.tram.setMatrixAt(t++, B); } M.tram.count = t;
    let k = 0, i = 0, h1 = 0, h2 = 0; for (const c of this.bikes) { if (k >= 16) break; base(c.s, c.u, w.ground(c.s, c.u), c.dir < 0); M.bike.setMatrixAt(k, B); M.rider.setMatrixAt(k, B); M.rider.setColorAt(k, c3.set(SHIRT[c.c])); k++; } M.bike.count = M.rider.count = k; M.rider.instanceColor.needsUpdate = true;
    for (const p of this.people) { if (i >= 60) break; if (Math.abs(p.s - me.s) < 1.9 && Math.abs(p.u - me.u) < 1.1) continue; base(p.s, p.u, w.ground(p.s, p.u) + 0.012 * Math.abs(Math.sin(this.t * p.v * 4.4 + p.ph)), p.dir < 0, 0, p.h); const sw = Math.sin(this.t * p.v * 4.4 + p.ph) * 0.48; const part = (im, n, x, y, z, r, col) => { O.compose(v.set(x, y, z), q.setFromEuler(E.set(0, 0, r)), one); m.multiplyMatrices(B, O); im.setMatrixAt(n, m); im.setColorAt(n, c3.set(col)); };
      part(M.leg, 2 * i, 0, 0.88, 0.072, sw, PANTS[p.p]); part(M.leg, 2 * i + 1, 0, 0.88, -0.072, -sw, PANTS[p.p]); part(M.arm, 2 * i, 0, 1.375, 0.205, -sw * 0.75, SHIRT[p.c]); part(M.arm, 2 * i + 1, 0, 1.375, -0.205, sw * 0.75, SHIRT[p.c]); part(M.torso, i, 0, 0.86, 0, -0.03, SHIRT[p.c]); if (p.c % 2) part(M.head2, h2++, 0, 1.465, 0, 0, SKIN[p.p % 4]); else part(M.head, h1++, 0, 1.465, 0, 0, SKIN[p.p % 4]); i++; }
    M.leg.count = M.arm.count = 2 * i; M.torso.count = i; M.head.count = h1; M.head2.count = h2; for (const n of ['leg', 'arm', 'torso', 'head', 'head2']) M[n].instanceColor.needsUpdate = true;
    let l = 0; for (const z of W.zebra) { if (Math.abs(z.s - me.s) > 260 || l > 38) continue; const bl = W.blockAt(z.s), h = bl.rw / 2, rd = this.red(z); for (const [ds, u, back] of [[-2.6, h + 0.5, 1], [2.6, -h - 0.5, 0]]) { const p = w.at(z.s + ds, u, w.ground(z.s + ds, u) + (rd ? 3.4 : 2.8)), yaw = w.yaw(z.s) + (back ? Math.PI : 0); q.setFromAxisAngle(Y, yaw + Math.PI / 2); m.compose(v.set(p[0] + Math.cos(yaw) * 0.235, p[1], p[2] - Math.sin(yaw) * 0.235), q, one); M.lamp.setMatrixAt(l, m); M.lamp.setColorAt(l, c3.set(rd ? '#ff4a3a' : '#4be07a')); l++; } } M.lamp.count = l; if (M.lamp.instanceColor) M.lamp.instanceColor.needsUpdate = true;
    for (const n in M) M[n].instanceMatrix.needsUpdate = true;
  }
}
