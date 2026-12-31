// A stretch of street as meshes. Everything is placed from the street record the page computes (WSTREET): the strips of the
// cross-section, the real building outlines and floors, trees, signals, stops, shops and side streets.
import * as THREE from 'three';
import { Acc, col, rnd } from './geom.js';
import * as P from './props.js';
import { nightLights } from './materials.js';
import { edge } from './things.js';

export const CH = 100;                 // chunk length, metres
const FLOOR = 3.1, UP = 0.14, DOOR = [0.27, 0.2, 0.15], DOOR2 = [0.2, 0.27, 0.3], GLASS = [0.33, 0.41, 0.47];          // storey height, curb height
const LOT = col('#b9b4a3'), PUBC = col('#d8d2c3');
const K = { asph: 0, side: 1, yard: 2, grass: 3, bike: 4, pave: 5, sand: 6, rail: 7, paint: 8, water: 9, bare: 10 };
const C = { asph: col('#817e78'), asph2: col('#8e8a83'), park: col('#8a857d'), side: col('#dcd5c6'), yard: col('#d5cfbf'), grass: col('#a9c188'), bike: col('#a2604f'), bikeOld: col('#c6a597'), pave: col('#e6dcc6'), sand: col('#efe3c6'), rail: col('#a39c90'),
  white: col('#f6f3ea'), yellow: col('#f0c235'), busNew: col('#b9a47c'), curb: col('#c9c3b6'), water: col('#a9cbd8'), bare: col('#e6e0d2'), median: col('#cfc8b6'),
  curbBlue: col('#4d6d9c'), curbRed: col('#b4513f'), curbYellow: col('#dcb64a'), iron: col('#4c4a45'), iron2: col('#6b6861') };
const WALLS = ['#f7f4ec', '#efe9dc', '#faf8f2', '#e8dfce', '#f1ede4', '#dedad0', '#ece2cf', '#e9dccf', '#f4efe2', '#dfe0d6'].map(col), TOWER = ['#dfe3e4', '#e4e2dc', '#d8dddf'].map(col);
const AWN = ['#a8483c', '#3f6a78', '#e9e2d2', '#5e7a54', '#d2a24b', '#7d4b5c', '#ede6d8', '#44607f'].map(h => new THREE.Color(h));

export class World {
  constructor(W, T, src, mats, scene, opt, U) {
    Object.assign(this, { W, T, src, mats, scene, opt }); this.fronts = []; this.ox = W.X[0]; this.oy = W.Y[0]; this.chunks = new Map(); this.n = Math.max(1, Math.ceil(W.len / CH));
    this.geo = { trees: P.trees(), unit: P.unitBox(), palm: P.palm(), awn: P.awning(), hedge: P.hedge(), signal: P.signal(), shelter: P.shelter(), lamp: P.lamp(), cafe: P.cafe(), pole: P.pole(), car: P.car(), bench: P.bench() }; for (const q of W.more || []) if (!this.geo[q.k] && P[q.k]) this.geo[q.k] = P[q.k]();
    this.flat = nightLights(new THREE.MeshLambertMaterial({ vertexColors: true }), U);
    const base = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), this.groundFlat(src.pub ? LOT : C.bare)); base.rotation.x = -Math.PI / 2; base.position.y = -0.55; base.receiveShadow = true; scene.add(base); this.base = base;
  }
  groundFlat(c) { return new THREE.MeshLambertMaterial({ color: new THREE.Color(...c) }); }
  /** street coordinates to scene coordinates */
  at(s, u, y = 0) { const p = this.W.pos(s, u); return [p[0] - this.ox, y, this.oy - p[1]]; }
  dir(s) { const p = this.W.pos(s, 0); return [p[2], -p[3]]; }              // forward in (x, z)
  yaw(s) { const p = this.W.pos(s, 0); return Math.atan2(p[3], p[2]); }     // rotation about y that turns +x to the walking direction
  /** the height a foot or a wheel stands on */
  ground(s, u) { const W = this.W, b = W.blockAt(s); if (!b.car) return UP; const a = Math.abs(u) - b.rw / 2; if (a < 0) { if (W.raised && W.raised.some(q => s > q.s0 && s < q.s1) || W.bulbs && W.bulbs.some(q => s > q.s0 && s < q.s1 && u > Math.min(q.u0, q.u1) && u < Math.max(q.u0, q.u1))) return UP; const m = b.st.find(q => q.k === 'median'); return m && u > m.u0 && u < m.u1 ? UP : 0.02; } return this.src.inCut(W, u >= 0 ? 1 : -1, s, 0) ? 0.02 : UP; }

  ensure(s, ahead, behind, budget) {
    const a = Math.max(0, Math.floor((s - behind) / CH)), b = Math.min(this.n - 1, Math.floor((s + ahead) / CH)); let made = 0;
    const want = []; for (let k = a; k <= b; k++) if (!this.chunks.has(k)) want.push(k); want.sort((x, y) => Math.abs(x * CH + CH / 2 - s) - Math.abs(y * CH + CH / 2 - s));
    for (const k of want) { if (made >= budget) break; this.chunks.set(k, this.build(k)); made++; }
    for (const [k, g] of this.chunks) if (k < a - 1 || k > b + 1) { this.scene.remove(g); this.drop(g); this.chunks.delete(k); }
    return want.length - made;
  }
  drop(g) { g.traverse(o => { if (o.isMesh && !o.userData.keep) o.geometry.dispose(); if (o.isInstancedMesh) o.dispose(); if (o.userData.mat) o.material.dispose(); if (o.isSprite || o.userData.tex) { o.material.map && o.material.map.dispose(); o.material.dispose(); } }); }
  dispose() { for (const g of this.chunks.values()) { this.scene.remove(g); this.drop(g); } this.chunks.clear(); this.scene.remove(this.base); this.base.geometry.dispose(); this.base.material.dispose(); this.flat.dispose(); for (const k in this.geo) for (const q of [].concat(this.geo[k])) for (const g of q.isBufferGeometry ? [q] : Object.values(q)) g.dispose(); }

  build(k) {
    const W = this.W, s0 = k * CH, s1 = k === this.n - 1 ? W.len : (k + 1) * CH, D = this.src.chunk(W, s0, s1, 110), g = new THREE.Group(); g.userData = { s0, s1 };
    this.ground_(g, D, s0, s1); this.sails(g, s0, s1); this.buildings(g, D, s0, s1); this.trees_(g, D); this.furniture(g, D, s0, s1); this.edges_(g, D); this.shopSigns(g, D, s0, s1); this.scene.add(g); return g;
  }

  /* ---------- ground ---------- */
  ground_(g, D, s0, s1) {
    const W = this.W, G = new Acc({ color: 3, aK: 1, aS: 2 }), first = s0 <= 0, last = s1 >= W.len;
    const val = (f, s) => typeof f === 'function' ? f(s) : f;
    const V = (s, u, y, k, c, nx = 0, ny = 1, nz = 0) => { const p = this.at(s, u, y); return G.vert(p[0], p[1], p[2], nx, ny, nz, { color: c, aK: [k], aS: [s, u] }); };
    const ribbon = (a, b, uA, uB, y, k, c, step = 4) => { if (b - a < 0.05) return; const n = Math.max(1, Math.ceil((b - a) / step)); let pl = -1, pr = -1; for (let i = 0; i <= n; i++) { const s = a + (b - a) * i / n; const l = V(s, val(uA, s), y, k, c), r = V(s, val(uB, s), y, k, c); if (i) G.quad(pl, pr, r, l); pl = l; pr = r; } };
    /* a curb: its face toward the road and a light top; sd is the side of the road it stands on */
    const curb = (a, b, u, sd, w = 0.16) => { if (b - a < 0.1) return; const n = Math.max(1, Math.ceil((b - a) / 4)); let q0 = null; for (let i = 0; i <= n; i++) { const s = a + (b - a) * i / n, uu = val(u, s), p = W.pos(s, 0), nx = -sd * p[3], nz = -sd * p[2]; const lo = V(s, uu, 0, K.paint, C.curb, nx, 0, nz), hi = V(s, uu, UP + 0.005, K.paint, C.curb, nx, 0, nz), t0 = V(s, uu, UP + 0.005, K.paint, C.curb), t1 = V(s, uu + sd * w, UP + 0.005, K.paint, C.curb); if (q0) { if (sd > 0) { G.quad(lo, q0[0], q0[1], hi); G.quad(q0[2], q0[3], t1, t0); } else { G.quad(q0[0], lo, hi, q0[1]); G.quad(q0[3], q0[2], t0, t1); } } q0 = [lo, hi, t0, t1]; } };
    const free = (sd, a, b, fn) => { let x = a; for (const [c0, c1] of W.cut[sd]) { if (c1 <= a || c0 >= b) continue; if (c0 > x) fn(x, Math.min(c0, b)); x = Math.max(x, c1); } if (x < b) fn(x, b); };
    const oR = s => W.at(W.oR, s), oL = s => -W.at(W.oL, s), wR = s => W.at(W.dr, s), wL = s => W.at(W.dl, s);
    /* side streets and paths: a paved edge, then asphalt. Where the parcels are known the paved edge is theirs, and the asphalt gets a curb */
    const pub = D.pub.length > 0, side = [];
    for (const [x0, y0, x1, y1, w, path] of D.roads) for (const [ww, y, k, c] of path ? [[w, -0.03, K.pave, C.pave]] : pub ? [[w, 0, K.asph, C.asph2]] : [[w + 4.4, -0.06, K.side, C.side], [w, 0, K.asph, C.asph2]]) {
      if (pub && !path) side.push([x0, y0, x1, y1, w]);
      let dx = x1 - x0, dy = y1 - y0; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l; const h = ww / 2, e = path ? 0 : ww * 0.3, q = [[x0 - dx * e + dy * h, y0 - dy * e - dx * h], [x1 + dx * e + dy * h, y1 + dy * e - dx * h], [x1 + dx * e - dy * h, y1 + dy * e + dx * h], [x0 - dx * e - dy * h, y0 - dy * e + dx * h]].map((p, i) => G.vert(p[0] - this.ox, y, this.oy - p[1], 0, 1, 0, { color: c, aK: [k], aS: [i === 1 || i === 2 ? l : 0, i < 2 ? h : -h] })); G.quad(q[0], q[1], q[2], q[3]); }
    const ring = xy => { const pts = []; for (let i = 0; i < xy.length; i += 2) pts.push(new THREE.Vector2(xy[i] - this.ox, xy[i + 1] - this.oy)); if (pts.length > 3 && pts[0].distanceTo(pts[pts.length - 1]) < 0.01) pts.pop(); return pts; };
    const poly = (list, y, k, c) => { for (const o of list) { const pts = ring(o.xy); if (pts.length < 3 || pts.length > 6000) continue; if (THREE.ShapeUtils.area(pts) < 0) pts.reverse(); const holes = (o.holes || []).map(ring).filter(h => h.length > 2); for (const h of holes) if (THREE.ShapeUtils.area(h) > 0) h.reverse(); let T; try { T = THREE.ShapeUtils.triangulateShape(pts, holes); } catch (e) { continue; } const b = pts.concat(...holes).map(p => G.vert(p.x, y, -p.y, 0, 1, 0, { color: c, aK: [k], aS: [p.x, p.y] })); for (const [i, j, m] of T) G.tri(b[i], b[j], b[m]); } };
    /* a curb along both sides of a side street, stopping where it meets another carriageway */
    const onOther = (x, y, me) => { const p = W.proj(x, y, 40); if (p) { const b = W.blockAt(p[0]); if (b.car && Math.abs(p[1]) < b.rw / 2 + 0.2) return true; } return side.some(q => { if (q === me) return false; const vx = q[2] - q[0], vy = q[3] - q[1], t = Math.max(0, Math.min(1, ((x - q[0]) * vx + (y - q[1]) * vy) / (vx * vx + vy * vy || 1))); return Math.hypot(x - q[0] - vx * t, y - q[1] - vy * t) < q[4] / 2 - 0.1; }); };
    for (const q of side) { const [x0, y0, x1, y1, w] = q, l = Math.hypot(x1 - x0, y1 - y0) || 1, dx = (x1 - x0) / l, dy = (y1 - y0) / l, n = Math.max(1, Math.ceil(l / 1.5));
      for (const sd of [1, -1]) for (let i = 0; i < n; i++) { const a = l * i / n, b = l * (i + 1) / n, ox = dy * sd * w / 2, oy = -dx * sd * w / 2; if (onOther(x0 + dx * (a + b) / 2 + ox, y0 + dy * (a + b) / 2 + oy, q)) continue;
        const v = [[a, 0], [b, 0], [b, 0.22], [a, 0.22]].map(([t, o]) => G.vert(x0 + dx * t + ox + dy * sd * o - this.ox, 0.014, this.oy - (y0 + dy * t + oy - dx * sd * o), 0, 1, 0, { color: C.curb, aK: [K.paint], aS: [t, o] })); G.quad(v[0], v[1], v[2], v[3]); G.quad(v[3], v[2], v[1], v[0]); } }
    const once = (list, tag) => list.filter(o => { const id = tag + o.i; for (const c of this.chunks.values()) if (c.userData.polys && c.userData.polys.has(id)) return false; (g.userData.polys = g.userData.polys || new Set()).add(id); return true; });
    poly(once(D.pub, 'p'), -0.2, K.side, PUBC); poly(once(D.sand, 's'), -0.36, K.sand, C.sand); poly(once(D.sea, 'e'), -0.28, K.water, C.water); poly(once(D.green, 'g'), -0.16, K.grass, C.grass); poly(once(D.water, 'w'), -0.10, K.water, C.water);

    for (const b of W.blocks) {
      const a = Math.max(b.s0, s0), z = Math.min(b.s1, s1); if (z - a < 0.05) continue; const A = first && a <= 0 ? -30 : a, Z = last && z >= W.len ? W.len + 30 : z, h = b.rw / 2;
      if (!b.car) { ribbon(A, Z, s => -Math.max(2, -oL(s)), oR, UP, K.pave, C.pave); if (b.pedBike) ribbon(A, Z, -b.pedBike.w / 2, b.pedBike.w / 2, UP + 0.012, K.bike, b.pedBike.old ? C.bikeOld : C.bike); }
      for (const sd of [1, -1]) {
        const o = sd > 0 ? oR : oL, wall = sd > 0 ? wR : wL, shop = b.M.biz[sd] >= 2, bk = b.bk[sd], us = (u1, u2) => sd > 0 ? [u1, u2] : [u2, u1];
        const beyond = s => { const w = wall(s), q = Math.abs(o(s)); return sd * (w < 44 ? Math.max(q, w + 0.6) : q + 7); };
        /* what lies past the sidewalk: grass where the green layer says so, else a front yard, paved at shops */
        free(sd, A, Z, (x, y) => { const n = Math.max(1, Math.round((y - x) / 8)); for (let i = 0; i < n; i++) { const p0 = x + (y - x) * i / n, p1 = x + (y - x) * (i + 1) / n, m = (p0 + p1) / 2; const q = W.pos(m, sd * (Math.abs(o(m)) + 3));
          /* with the parcels drawn, only a forecourt before a shop is added: the rest is the public ground or the lot itself */
          if (D.pub.length && this.src.isPub(...W.pos(m, 0).slice(0, 2))) { const gap = Math.abs(wall(m)) - Math.abs(o(m)); if (shop && gap > 0.25 && gap < 4) ribbon(p0, p1, ...us(o, beyond), UP - 0.015, K.side, C.side); continue; } const gr = this.src.inGreen(q[0], q[1]); if (Math.abs(beyond(m)) - Math.abs(o(m)) > 0.25) ribbon(p0, p1, ...us(o, beyond), UP - 0.015, gr ? K.grass : shop ? K.side : K.yard, gr ? C.grass : shop ? C.side : C.yard); } });
        if (!b.car) continue;
        free(sd, A, Z, (x, y) => { ribbon(x, y, ...us(sd * h, o), UP, K.side, C.side); curb(x, y, sd * h, sd);
          if (bk) { const u0 = sd * (h + 0.35), u1 = sd * (h + 0.35 + bk.w); ribbon(x, y, ...us(u0, u1), UP + 0.012, K.bike, bk.old ? C.bikeOld : C.bike); for (const u of [u0 + sd * 0.06, u1 - sd * 0.06]) ribbon(x, y, u - 0.04, u + 0.04, UP + 0.02, K.paint, C.white); } });
        /* the mouth of a side street */
        for (const [c0, c1] of W.cut[sd]) { const x = Math.max(c0, A), y = Math.min(c1, Z); if (y > x) ribbon(x, y, ...us(sd * h, s => sd * (Math.abs(o(s)) + 5)), 0.012, K.asph, C.asph); }
      }
      if (!b.car) continue;
      ribbon(A, Z, -h, h, 0.02, K.asph, C.asph);
      const L = b.st, zeb = W.zebra.filter(q => q.s > A - 6 && q.s < Z + 6), clear = (x, y) => !zeb.some(q => x < q.s + 3 && y > q.s - 3);
      const dash = (u, w, on, off, c) => { for (let x = Math.ceil(A / (on + off)) * (on + off); x < Z; x += on + off) if (clear(x, x + on)) ribbon(x, Math.min(Z, x + on), u - w / 2, u + w / 2, 0.034, K.paint, c); };
      const solid = (u, w, c) => { let x = A; for (const q of zeb) { if (q.s - 3 > x) ribbon(x, Math.min(Z, q.s - 3), u - w / 2, u + w / 2, 0.034, K.paint, c); x = Math.max(x, q.s + 3); } if (x < Z) ribbon(x, Z, u - w / 2, u + w / 2, 0.034, K.paint, c); };
      L.forEach((q, i) => {
        const p = L[i - 1];
        if (p && p.k === 'lane' && q.k === 'lane') { if (p.dir === q.dir) { if (p.bus !== q.bus) solid(q.u0, 0.15, C.yellow); else dash(q.u0, 0.12, 3, 4.5, C.white); } else if (b.M.lpd > 1) solid(q.u0, 0.14, C.white); else dash(q.u0, 0.12, 3, 4.5, C.white); }
        if (q.k === 'lane' && q.bus && q.isNew) ribbon(A, Z, q.u0 + 0.08, q.u1 - 0.08, 0.026, K.asph, C.busNew);
        if (q.k === 'park') { ribbon(A, Z, q.u0, q.u1, 0.028, K.asph, C.park); solid(q.side > 0 ? q.u0 : q.u1, 0.1, C.white); }
        if (q.k === 'bike') { ribbon(A, Z, q.u0 + 0.1, q.u1 - 0.1, 0.03, K.bike, C.bike); solid(q.u0 + 0.08, 0.1, C.white); solid(q.u1 - 0.08, 0.1, C.white); }
        if (q.k === 'rail') { ribbon(A, Z, q.u0, q.u1, 0.04, K.rail, C.rail); const m = (q.u0 + q.u1) / 2; for (const t of [m - 1.85, m + 1.85]) for (const r of [-0.72, 0.72]) ribbon(A, Z, t + r - 0.04, t + r + 0.04, 0.055, K.paint, col('#6b665d')); }
        if (q.k === 'median') { const walk = q.walk, m = (q.u0 + q.u1) / 2; ribbon(A, Z, q.u0, q.u1, UP, K.grass, C.grass); if (walk) ribbon(A, Z, m - Math.min(2.6, (q.u1 - q.u0) * 0.3), m + Math.min(2.6, (q.u1 - q.u0) * 0.3), UP + 0.012, K.pave, C.pave); if (q.bike) { const u = m - (q.u1 - q.u0) * 0.22; ribbon(A, Z, u - 1.2, u + 1.2, UP + 0.022, K.bike, C.bike); } curb(A, Z, q.u0, 1); curb(A, Z, q.u1, -1); }
      });
      for (const z_ of zeb) { if (z_.s < A || z_.s >= Z) continue; const rd = L.filter(q => q.k !== 'median'); const u0 = rd[0].u0 + 0.3, u1 = rd[rd.length - 1].u1 - 0.3; const zy = (W.raised || []).some(q => z_.s > q.s0 && z_.s < q.s1) ? UP + 0.012 : 0.036; for (let u = u0; u < u1; u += 1) { const m = L.find(q => q.k === 'median'); if (m && u > m.u0 - 0.4 && u < m.u1) continue; ribbon(z_.s - 1.9, z_.s + 1.9, u, u + 0.5, zy, K.paint, C.white); }
        for (const d of [1, -1]) { const ln = L.filter(q => q.k === 'lane' && q.dir === d); if (ln.length) ribbon(z_.s - d * 3.1 - 0.2, z_.s - d * 3.1 + 0.2, ln[0].u0 + 0.15, ln[ln.length - 1].u1 - 0.15, 0.036, K.paint, C.white); } }
    }
    this.street_(G, V, ribbon, s0, s1);
    this.after(G, V, ribbon, curb, s0, s1);
    const mesh = new THREE.Mesh(G.geometry(), this.mats.ground); mesh.receiveShadow = true; g.add(mesh); this.decals(g, s0, s1);
  }
  /* painted curbs beside parking lanes (blue and white) and at bus stops (red and yellow), drains by the curb and manholes: an
     illustration of the usual look, not a record of what is painted here */
  street_(G, V, ribbon, s0, s1) {
    const W = this.W, iron = (s, u, r, c, y) => { const mid = V(s, u, y, K.paint, c), ring = []; for (let i = 0; i < 10; i++) ring.push(V(s + Math.cos(i * 0.6283) * r, u + Math.sin(i * 0.6283) * r, y, K.paint, c)); for (let i = 0; i < 10; i++) { G.tri(mid, ring[i], ring[(i + 1) % 10]); G.tri(mid, ring[(i + 1) % 10], ring[i]); } };
    for (const b of W.blocks) {
      if (!b.car) continue; const a = Math.max(b.s0, s0), z = Math.min(b.s1, s1), h = b.rw / 2; if (z - a < 0.05) continue;
      const clear = (sd, x) => !this.src.inCut(W, sd, x, 0.4) && !W.zebra.some(q => Math.abs(q.s - x) < 3.2) && !(W.bulbs || []).some(q => x > q.s0 && x < q.s1) && !(W.flat || []).some(q => x > q.c0 && x < q.c1);
      for (const sd of [1, -1]) {
        const parks = b.st.some(q => q.k === 'park' && Math.abs((sd > 0 ? q.u1 : -q.u0) - h) < 0.6), stops = W.stops.filter(q => q.side === sd);
        for (let x = Math.ceil(a); x + 1 <= z; x++) {
          const stop = stops.some(q => Math.abs(q.s - x - 0.5) < 7); if (!stop && !parks || !clear(sd, x + 0.5)) continue;
          const c = x % 2 ? (stop ? C.curbRed : C.curbBlue) : stop ? C.curbYellow : C.white, p = W.pos(x, 0), nx = -sd * p[3], nz = -sd * p[2], u = sd * (h - 0.006);
          ribbon(x, x + 1, Math.min(sd * h, sd * (h + 0.16)), Math.max(sd * h, sd * (h + 0.16)), UP + 0.014, K.paint, c);
          const lo0 = V(x, u, 0.02, K.paint, c, nx, 0, nz), lo1 = V(x + 1, u, 0.02, K.paint, c, nx, 0, nz), hi1 = V(x + 1, u, UP + 0.012, K.paint, c, nx, 0, nz), hi0 = V(x, u, UP + 0.012, K.paint, c, nx, 0, nz);
          if (sd > 0) G.quad(lo1, lo0, hi0, hi1); else G.quad(lo0, lo1, hi1, hi0);
        }
        for (let x = Math.ceil((a - 9) / 27) * 27 + 9; x < z - 1; x += 27) { if (x < a || !clear(sd, x)) continue; const u0 = sd * (h - 0.44), u1 = sd * (h - 0.05); ribbon(x, x + 0.75, Math.min(u0, u1), Math.max(u0, u1), 0.037, K.paint, C.iron2); for (let i = 0; i < 4; i++) ribbon(x + 0.08 + i * 0.17, x + 0.16 + i * 0.17, Math.min(u0, u1) + 0.05, Math.max(u0, u1) - 0.05, 0.039, K.paint, C.iron); }
      }
      const lanes = b.st.filter(q => q.k === 'lane');
      if (lanes.length) for (let x = Math.ceil((a - 17) / 43) * 43 + 17, i = Math.round(x / 43); x < z - 1; x += 43, i++) { if (x < a) continue; const q = lanes[i % lanes.length], u = (q.u0 + q.u1) / 2 + (i % 2 ? 0.45 : -0.45); iron(x, u, 0.38, C.iron2, 0.037); iron(x, u, 0.3, C.iron, 0.039); }
    }
  }
  /* what a proposal builds on the ground: a raised crossing or junction, a corner that comes out to the lane, a sidewalk that goes on across a side street */
  after(G, V, ribbon, curb, s0, s1) {
    const W = this.W, in_ = s => s >= s0 && s < s1, quad = (a, b, c, d, k, col_) => { const v = [a, b, c, d].map(q => V(q[0], q[1], q[2], k, col_)); G.quad(v[0], v[1], v[2], v[3]); G.quad(v[3], v[2], v[1], v[0]); }, red = col('#d3a488'), pave = col('#ecd9b4');
    for (const q of W.raised || []) { if (!in_((q.s0 + q.s1) / 2)) continue; const h = W.blockAt((q.s0 + q.s1) / 2).rw / 2; ribbon(q.s0, q.s1, -h, h, UP - 0.004, K.pave, red); for (const [a, b] of [[q.s0 - 1.1, q.s0], [q.s1 + 1.1, q.s1]]) { const n = 6; for (let i = 0; i < n; i++) { const u0 = -h + 2 * h * i / n, u1 = -h + 2 * h * (i + 1) / n; quad([a, u0, 0.03], [a, u1, 0.03], [b, u1, UP - 0.004], [b, u0, UP - 0.004], K.paint, i % 2 ? C.white : red); } } }
    for (const q of W.bulbs || []) { if (!in_((q.s0 + q.s1) / 2)) continue; const sd = q.u1 > q.u0 ? 1 : -1; ribbon(q.s0, q.s1, Math.min(q.u0, q.u1), Math.max(q.u0, q.u1), UP - 0.004, K.side, pave); curb(q.s0, q.s1, q.u0, sd); for (const s of [q.s0, q.s1]) quad([s, q.u0, 0], [s, q.u1, 0], [s, q.u1, UP], [s, q.u0, UP], K.paint, C.curb); }
    for (const q of W.flat || []) { if (!in_((q.c0 + q.c1) / 2)) continue; const m = (q.c0 + q.c1) / 2, h = W.blockAt(m).rw / 2, sd = q.side, o = s => W.at(sd > 0 ? W.oR : W.oL, s), n = Math.max(2, Math.ceil((q.c1 - q.c0) / 2)); ribbon(q.c0, q.c1, ...(sd > 0 ? [s => h + 0.75, s => o(s) + 0.4] : [s => -o(s) - 0.4, s => -h - 0.75]), UP + 0.014, K.pave, pave);
      for (let i = 0; i < n; i++) { const a = q.c0 + (q.c1 - q.c0) * i / n, b = q.c0 + (q.c1 - q.c0) * (i + 1) / n; quad([a, sd * (h - 0.05), 0.03], [b, sd * (h - 0.05), 0.03], [b, sd * (h + 0.78), UP + 0.02], [a, sd * (h + 0.78), UP + 0.02], K.paint, i % 2 ? C.white : red); quad([a, sd * (o(a) + 0.35), UP + 0.014], [b, sd * (o(b) + 0.35), UP + 0.014], [b, sd * (o(b) + 1.7), 0.01], [a, sd * (o(a) + 1.7), 0.01], K.paint, i % 2 ? C.white : red); } }
  }
  /* cloth between the fronts of the two sides, over people's heads */
  sails(g, s0, s1) {
    const W = this.W; if (!W.sails) return; const A = new Acc({ color: 3 }), CL = ['#f4e7c8', '#e6c08a', '#efd3a6'].map(col), wall = this.src.walls(W);
    for (const q of W.sails) for (let x = Math.ceil(Math.max(q.s0, s0) / 4.6) * 4.6, i = 0; x < Math.min(q.s1, s1) - 4; x += 4.6, i++) { const m = Math.round(x + 1.8), a = -Math.min(13, wall[-1][m] || 13), b = Math.min(13, wall[1][m] || 13), c = CL[Math.round(x / 4.6) % 3], n = 7; let p = null; for (let k = 0; k <= n; k++) { const t = k / n, u = a + (b - a) * t, y = 5.5 - 0.85 * (1 - (2 * t - 1) ** 2) + 0.18 * Math.sin(i * 2.1), v0 = this.at(x, u, y), v1 = this.at(x + 3.5, u, y + 0.12), l = A.vert(...v0, 0, 1, 0, { color: c }), r = A.vert(...v1, 0, 1, 0, { color: c }); if (p) A.quad(p[0], p[1], r, l); p = [l, r]; } }
    if (A.empty) return; const mt = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide, transparent: true, opacity: 0.94 }), m = new THREE.Mesh(A.geometry(), mt); m.castShadow = true; m.userData.mat = true; g.add(m);
  }
  /* painted symbols: bikes on the path, diamonds on the bus lane, arrows */
  decals(g, s0, s1) {
    const W = this.W, A = new Acc({ uv: 2 }); const put = (s, u, y, w, l, cell, flip) => { const p = [[-1, -1], [-1, 1], [1, 1], [1, -1]].map(([a, b]) => { const q = this.at(s + a * l / 2, u + b * w / 2, y), f = flip ? -1 : 1; return A.vert(q[0], q[1], q[2], 0, 1, 0, { uv: [0.5 + a * f * 0.49, (cell + 0.5 - b * f * 0.49) / 4] }); }); A.quad(p[0], p[1], p[2], p[3]); };
    for (const b of W.blocks) { const a = Math.max(b.s0, s0), z = Math.min(b.s1, s1);
      const each = (gap, off, fn) => { for (let x = Math.ceil((a - off) / gap) * gap + off; x < z; x += gap) if (!W.zebra.some(q => Math.abs(q.s - x) < 5)) fn(x); };
      const bikeAt = (u, w, two, y, sd, way) => each(26, 9, x => { if (sd && this.src.inCut(W, sd, x, 1)) return; if (two) { put(x, u + w / 4, y, 1, 1.7, 0, false); put(x + 6, u - w / 4, y, 1, 1.7, 0, true); } else { put(x, u, y, 1.05, 1.8, 0, way < 0); if (way !== 0) put(x + (way < 0 ? -2.6 : 2.6), u, y, 0.7, 2.2, 2, way < 0); } });
      if (b.pedBike) bikeAt(0, b.pedBike.w, b.pedBike.two, UP + 0.03); if (!b.car) continue;
      for (const sd of [1, -1]) if (b.bk[sd]) bikeAt(sd * (b.rw / 2 + 0.35 + b.bk[sd].w / 2), b.bk[sd].w, b.bk[sd].two, UP + 0.03, sd, b.bk[sd].nodir ? 0 : sd);
      for (const q of b.st) { const m = (q.u0 + q.u1) / 2; if (q.k === 'bike') bikeAt(m, q.u1 - q.u0, q.two, 0.045, 0, q.nodir ? 0 : q.side); if (q.k === 'median' && q.bike) bikeAt(m - (q.u1 - q.u0) * 0.22, 2.4, true, UP + 0.035); if (q.k === 'lane' && q.bus) each(14, 4, x => put(x, m, 0.045, 1.5, 2.6, 1, q.dir < 0));
        /* the arrow of the lane, every 30 m; none where the direction is not known. A bus lane has it between the diamonds */
        if (q.k === 'lane' && !q.nodir) each(30, q.bus ? 11 : 24, x => put(x, m, 0.047, 1.1, 3.4, 2, q.dir < 0)); } }
    for (const q of W.marks || []) if (q.s >= s0 && q.s < s1) put(q.s, q.u, q.y || 0.047, q.w, q.l, q.c, q.back);
    if (A.empty) return; const m = new THREE.Mesh(A.geometry(), this.mats.decal); m.receiveShadow = false; m.renderOrder = 1; g.add(m);
  }

  /* ---------- buildings ---------- */
  buildings(g, D, s0, s1) {
    const W = this.W, F = new Acc({ color: 3, aUv: 2, aB: 4 }), R = new Acc({ color: 3 }), slabs = [], rails = [], awn = [], shopsBy = D.shops;
    const wallQuad = (a, b, y0, y1, n, c, len, H, st, seed, u0 = 0, off = 0) => { const ax = a[0] + n[0] * off, ay = a[1] + n[1] * off, bx = b[0] + n[0] * off, by = b[1] + n[1] * off, L = Math.hypot(bx - ax, by - ay); const ex = (u, v) => ({ color: c, aUv: [u, v], aB: [len, H, st, seed] }); const v = (p, y, u) => F.vert(p[0] - this.ox, y, this.oy - p[1], n[0], 0, -n[1], ex(u, y - y0 + (y0 > 1 ? y0 : 0))); const A0 = v([ax, ay], y0, u0), B0 = v([bx, by], y0, u0 + L), B1 = v([bx, by], y1, u0 + L), A1 = v([ax, ay], y1, u0); F.quad(A0, B0, B1, A1); };
    for (const o of D.bld) {
      const pts = []; for (let i = 0; i < o.xy.length; i += 2) pts.push([o.xy[i], o.xy[i + 1]]); if (pts.length > 3 && Math.hypot(pts[0][0] - pts[pts.length - 1][0], pts[0][1] - pts[pts.length - 1][1]) < 0.05) pts.pop(); if (pts.length < 3) continue;
      let area = 0; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; area += a[0] * b[1] - b[0] * a[1]; } if (area < 0) { pts.reverse(); area = -area; } area /= 2; if (area < 6) continue;
      const fl = o.fl, seed = rnd(o.i, 1), H = fl * FLOOR + (fl > 1 ? 0.95 : 0.35), tower = fl >= 13, st = tower ? 2 : fl >= 6 ? (seed < 0.75 ? 1 : 0) : seed < 0.3 ? 1 : 0; const c = tower ? TOWER[Math.floor(rnd(o.i, 2) * TOWER.length)] : WALLS[Math.floor(rnd(o.i, 2) * WALLS.length)], pil = !tower && fl >= 3 && fl <= 9 && rnd(o.i, 3) < 0.42 ? 10 : 0;
      const mine = this.shopWalls(pts, shopsBy); const n = pts.length, signed = !o.over, Y0 = o.over ? 5.4 : 0; if (o.over && H < 7) continue;
      for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy); if (len < 0.15) continue; const nx = dy / len, ny = -dx / len, mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
        const p = W.proj(mx, my, 60); let front = false; if (p) { const q = W.pos(p[0], 0), side = p[1] >= 0 ? 1 : -1, toward = -side * (nx * q[3] - ny * q[2]); const wall = side > 0 ? W.at(W.dr, Math.max(0, Math.min(W.len, p[0]))) : W.at(W.dl, Math.max(0, Math.min(W.len, p[0]))); front = toward > 0.6 && Math.abs(p[1]) < wall + 5; }
        const style = front ? st + pil : tower ? 2 : rnd(o.i, 10 + i) < 0.55 ? 4 : 0; wallQuad(a, b, Y0, H, [nx, ny], c, len, H, o.over ? st : style, seed + i * 0.13);
        if (front && len >= 3.2 && signed) this.fronts.push({ a, dx: dx / len, dy: dy / len, nx, ny, len });
        /* a side or end wall that the walker sees close by is not left blank either: windows on the low floors (illustration) */
        if (!front && !o.over && len >= 3.5 && H >= 3 && p && Math.abs(p[1]) < 26) { const an = Math.atan2(ny, nx), ux = dx / len, uy = dy / len, at = (t, out) => [a[0] + ux * t + nx * out, a[1] + uy * t + ny * out];
          for (let f = 0; f < Math.min(fl, 4); f++) for (let t = 1.6; t <= len - 1.6; t += 3.6) { if (rnd(o.i, 90 + f * 13 + i + Math.round(t)) < 0.18) continue; const w = at(t, 0.04), sill = at(t, 0.09); slabs.push([w[0], w[1], f * FLOOR + 1.65, an, 0.07, 1.1, 1.15, GLASS], [sill[0], sill[1], f * FLOOR + 1.06, an, 0.16, 0.07, 1.33, c]); } }
        if (!front || len < 3 || o.over) continue;
        /* shops stand where the licensing register has an open business */
        const hit = []; for (const q of mine) if (q.k === i) hit.push([q.t, q.g]);
        if (hit.length) { hit.sort((x, y) => x[0] - y[0]); const sp = []; for (const [t, gr] of hit) { const x0 = Math.max(0, t - 3.4), x1 = Math.min(len, t + 3.4), l = sp[sp.length - 1]; if (l && x0 < l[1] + 1) l[1] = Math.max(l[1], x1); else sp.push([x0, x1, gr]); }
          for (const [x0, x1, gr] of sp) { if (x1 - x0 < 2) continue; const P0 = [a[0] + dx / len * x0, a[1] + dy / len * x0], P1 = [a[0] + dx / len * x1, a[1] + dy / len * x1]; wallQuad(P0, P1, 0, Math.min(3.4, H - 0.1), [nx, ny], c, x1 - x0, 3.4, 3, seed + x0, 0, 0.09); const m = Math.max(1, Math.round((x1 - x0) / 5)); for (let j = 0; j < m; j++) { if (rnd(o.i, 50 + j + i * 7) < 0.3) continue; const w = (x1 - x0) / m, t = x0 + w * (j + 0.5); awn.push([a[0] + dx / len * t + nx * 0.1, a[1] + dy / len * t + ny * 0.1, 2.62, Math.atan2(ny, nx), w * 0.9, 1.15 + rnd(o.i, 60 + j) * 0.5, AWN[Math.floor(rnd(o.i, 70 + j + i) * AWN.length)]]); } }
          if (H < 3.4) continue; }
        /* a front with no business is not a blank wall: an entrance with its canopy, and ground-floor windows along it (illustration) */
        else if (H >= 3 && len >= 4) { const an = Math.atan2(ny, nx), ux = dx / len, uy = dy / len, at = (t, out) => [a[0] + ux * t + nx * out, a[1] + uy * t + ny * out], nd = Math.max(1, Math.round(len / 14)), doors = [];
          for (let j = 0; j < nd; j++) { const t = len / nd * (j + 0.5); doors.push(t); const d = at(t, 0.05), h = at(t, 0.38); slabs.push([d[0], d[1], 1.15, an, 0.1, 2.3, 1.25, rnd(o.i, 80 + j) < 0.5 ? DOOR : DOOR2], [h[0], h[1], 2.48, an, 0.76, 0.09, 1.9, c]); }
          for (let t = 1.4; t <= len - 1.4; t += 2.9) { if (doors.some(q => Math.abs(q - t) < 1.7)) continue; const w = at(t, 0.04), sill = at(t, 0.09); slabs.push([w[0], w[1], 1.62, an, 0.07, 1.15, 1.35, GLASS], [sill[0], sill[1], 1.02, an, 0.16, 0.07, 1.55, c]); } }
        /* balconies on the street front */
        if (st < 2 && fl >= 2 && len > 5) { const nb = Math.max(1, Math.floor(len / 3.3)), bw = len / nb, pat = Math.floor(rnd(o.i, 20 + i) * 3), wide = st === 1; for (let f = 1; f < fl; f++) for (let k = 0; k < nb; k++) { if (wide ? (k + pat) % 3 === 2 : (k + pat) % 3 !== 1) continue; const t = (k + 0.5) * bw, d = wide ? 1.5 : 1.25; const x = a[0] + dx / len * t, y = a[1] + dy / len * t, an = Math.atan2(ny, nx), w = wide ? bw * 1.0 : bw * 0.92; slabs.push([x + nx * d / 2, y + ny * d / 2, f * FLOOR - 0.08, an, d, 0.16, w, c]); rails.push([x + nx * (d - 0.05), y + ny * (d - 0.05), f * FLOOR + 0.08, an, 0.09, rnd(o.i, 30) < 0.5 ? 0.92 : 0.5, w, c]); } }
      }
      let T; const v2 = pts.map(p => new THREE.Vector2(p[0], p[1])); try { T = THREE.ShapeUtils.triangulateShape(v2, []); } catch (e) { continue; } const rc = c.map(v => v * 0.92), ids = pts.map(p => R.vert(p[0] - this.ox, H - (fl > 1 ? 0.75 : 0), this.oy - p[1], 0, 1, 0, { color: rc })); for (const [x, y, z] of T) R.tri(ids[x], ids[y], ids[z]);
      if (o.over) { const u = pts.map(p => R.vert(p[0] - this.ox, Y0, this.oy - p[1], 0, -1, 0, { color: c.map(v => v * 0.8) })); for (const [x, y, z] of T) R.tri(u[z], u[y], u[x]); }
    }
    if (!F.empty) { const m = new THREE.Mesh(F.geometry(), this.mats.facade); m.castShadow = m.receiveShadow = true; g.add(m); }
    if (!R.empty) { const m = new THREE.Mesh(R.geometry(), this.flat); m.castShadow = m.receiveShadow = true; g.add(m); }
    const inst = (geo, list, set) => this.inst(g, geo, this.flat, list, set);
    /* yaw: an object whose +x points out of the wall */
    inst(this.geo.unit, slabs.concat(rails), (q, m, cl) => { m.compose(new THREE.Vector3(q[0] - this.ox, q[2], this.oy - q[1]), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), q[3]), new THREE.Vector3(q[4], q[5], q[6])); cl.setRGB(...q[7].map(v => Math.min(1, v * 1.03))); });
    inst(this.geo.awn, awn, (q, m, cl) => { m.compose(new THREE.Vector3(q[0] - this.ox, q[2], this.oy - q[1]), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), q[3]), new THREE.Vector3(q[5], 1, q[4])); cl.copy(q[6]); });
  }
  /* each open business goes to the wall it is closest to; one deep inside a building has no shopfront */
  shopWalls(pts, shops) {
    const out = [], n = pts.length; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const p of pts) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
    for (const q of shops) { if (q.x < x0 - 4 || q.x > x1 + 4 || q.y < y0 - 4 || q.y > y1 + 4) continue; let bd = 12, bk = -1, bt = 0; for (let i = 0; i < n; i++) { const a = pts[i], b = pts[(i + 1) % n], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy); if (l < 2.5) continue; const t = Math.max(0, Math.min(l, ((q.x - a[0]) * dx + (q.y - a[1]) * dy) / l)), d = Math.hypot(a[0] + dx / l * t - q.x, a[1] + dy / l * t - q.y); if (d < bd) { bd = d; bk = i; bt = t; } } if (bk >= 0) out.push({ k: bk, t: bt, g: q.g }); }
    return out;
  }
  inst(g, geo, mat, list, set, shadow = true) {
    if (!list.length) return null; const im = new THREE.InstancedMesh(geo, mat, list.length), m = new THREE.Matrix4(), c = new THREE.Color(); im.userData.keep = true;
    list.forEach((q, i) => { c.set(1, 1, 1); set(q, m, c, i); im.setMatrixAt(i, m); im.setColorAt(i, c); }); im.castShadow = shadow; im.receiveShadow = true; im.computeBoundingSphere(); g.add(im); return im;
  }

  /* the property line as a low wall, and a rail where the promenade meets the sand */
  edges_(g, D) {
    const list = [], post = [], WALL = [0.74, 0.71, 0.62], IRON = [0.33, 0.34, 0.35];
    const seg = (q, y, h, t, c, to) => { const dx = q[2] - q[0], dy = q[3] - q[1], l = Math.hypot(dx, dy); if (l > 0.1) to.push([(q[0] + q[2]) / 2, (q[1] + q[3]) / 2, y, Math.atan2(dy, dx), l + t * 0.5, h, t, c]); };
    for (const q of D.fence) seg(q, 0.2, 0.55, 0.18, WALL, list);
    for (const q of D.rail) { seg(q, 1.05, 0.07, 0.08, IRON, list); seg(q, 0.62, 0.04, 0.04, IRON, list); const l = Math.hypot(q[2] - q[0], q[3] - q[1]); for (let d = 0; d < l; d += 1.5) post.push([q[0] + (q[2] - q[0]) * d / l, q[1] + (q[3] - q[1]) * d / l, 0.45, 0, 0.06, 1.2, 0.06, IRON]); }
    this.inst(g, this.geo.unit, this.flat, list.concat(post), (q, m, cl) => { m.compose(new THREE.Vector3(q[0] - this.ox, q[2], this.oy - q[1]), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), q[3]), new THREE.Vector3(q[4], q[5], q[6])); cl.setRGB(...q[7]); }, false);
  }
  /* the names of licensed businesses over their doors: all of a stretch in one texture, one draw */
  shopSigns(g, D, s0, s1) {
    const W = this.W, fronts = this.fronts.splice(0), put = [];
    for (const q of D.signs) { let bd = 9, best = null; for (const f of fronts) { const t = Math.max(1.6, Math.min(f.len - 1.6, (q.x - f.a[0]) * f.dx + (q.y - f.a[1]) * f.dy)); if (f.len < 3.2) continue; const d = Math.hypot(f.a[0] + f.dx * t - q.x, f.a[1] + f.dy * t - q.y); if (d < bd) { bd = d; best = [f, t]; } } if (!best) continue; const [f, t] = best; if (put.some(p => p.f === f && Math.abs(p.t - t) < 3.6)) continue; put.push({ f, t, n: q.n }); if (put.length >= 96) break; }
    if (!put.length) return;
    const CW = 256, CH_ = 48, cols = 4, rows = Math.ceil(put.length / cols), cv = document.createElement('canvas'), x = cv.getContext('2d'); cv.width = CW * cols; cv.height = CH_ * rows; const fam = getComputedStyle(document.body).getPropertyValue('--sans') || 'sans-serif';
    const A = new Acc({ uv: 2 });
    put.forEach((p, i) => { const cx = (i % cols) * CW, cy = Math.floor(i / cols) * CH_; x.font = '600 28px ' + fam; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = /[א-ת]/.test(p.n) ? 'rtl' : 'ltr'; const tw = Math.min(CW - 16, x.measureText(p.n).width + 24); x.fillStyle = '#2f2d2a'; x.fillRect(cx + (CW - tw) / 2, cy + 4, tw, CH_ - 8); x.fillStyle = '#f6f3ea'; x.fillText(p.n, cx + CW / 2, cy + CH_ / 2 + 2, CW - 30);
      const f = p.f, w = 3.2, h = w * CH_ / CW, mx = f.a[0] + f.dx * p.t + f.nx * 0.16, my = f.a[1] + f.dy * p.t + f.ny * 0.16;
      const v = [[-1, 0], [1, 0], [1, 1], [-1, 1]].map(([a, b]) => A.vert(mx + f.dx * a * w / 2 - this.ox, 2.88 + b * h, this.oy - (my + f.dy * a * w / 2), f.nx, 0, -f.ny, { uv: [(cx + (a + 1) / 2 * CW) / cv.width, 1 - (cy + (1 - b) * CH_) / cv.height] })); A.quad(v[0], v[1], v[2], v[3]); });
    const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; const m = new THREE.Mesh(A.geometry(), new THREE.MeshLambertMaterial({ map: tex, transparent: true, side: THREE.DoubleSide })); m.userData.tex = true; g.add(m);
  }

  trees_(g, D) {
    this.inst(g, this.geo.palm, this.flat, D.palms, (t, m) => { const r = rnd(t.id, 8), h = 0.82 + r * 0.36; m.compose(new THREE.Vector3(...this.at(t.s, t.u, this.ground(t.s, t.u) - 0.02)), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), r * 6.283), new THREE.Vector3(h, h, h)); });
    D.trees = D.trees.filter(t => !D.palms.some(p => Math.abs(p.s - t.s) < 2.2 && Math.abs(p.u - t.u) < 2.2));
    const by = [[], [], []]; for (const t of D.trees) if (!this.T.hid.has(t.id)) by[t.id % 3].push(this.T.moved.has(t.id) ? { ...t, u: this.T.moved.get(t.id) } : t);
    by.forEach((list, v) => this.inst(g, this.geo.trees[v], this.mats.leaf, list, (t, m, c) => { const p = this.at(t.s, t.u, this.ground(t.s, t.u) - 0.02), r = rnd(t.id, 1), h = Math.min(13, 3.4 + t.d * 0.78) * (0.92 + r * 0.16); m.compose(new THREE.Vector3(...p), new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), r * 6.283), new THREE.Vector3(t.d * 1.02, h, t.d * 1.02)); const k = 0.88 + rnd(t.id, 2) * 0.24; c.setRGB(k, k, k * 0.96); }));
  }

  /* ---------- street furniture, parked cars, signs ---------- */
  furniture(g, D, s0, s1) {
    const W = this.W, flat = this.flat, V = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), Y = new THREE.Vector3(0, 1, 0), Q = a => new THREE.Quaternion().setFromAxisAngle(Y, a);
    const place = (geo, list) => this.inst(g, geo, flat, list, (q, m) => m.compose(new THREE.Vector3(...this.at(q.s, q.u, q.y == null ? this.ground(q.s, q.u) : q.y)), Q(this.yaw(q.s) + q.a), one));
    const T = this.T, in_ = q => q.s >= s0 && q.s < s1;
    place(this.geo.signal, T.sig.filter(in_)); place(this.geo.shelter, T.shelters.filter(in_)); place(this.geo.cafe, T.cafes.filter(in_)); place(this.geo.pole, T.poles.filter(in_)); place(this.geo.lamp, T.lamps.filter(in_)); place(this.geo.bench, T.benches.filter(in_)); for (const k of new Set((W.more || []).map(q => q.k))) if (this.geo[k] && k !== 'cafe') place(this.geo[k], W.more.filter(q => q.k === k && in_(q))); else if (k === 'cafe') place(this.geo.cafe, W.more.filter(q => q.k === k && in_(q)));
    for (const q of W.plates || []) if (in_(q)) { this.sign(g, q.t, this.at(q.s, q.u, q.y || 2.62), this.yaw(q.s) + (q.a || 0), q.st); } 
    for (const q of W.stops.filter(in_)) { if (this.src.inCut(W, q.side, q.s, 3)) continue; this.label(g, q.name, 'stop', this.at(q.s, q.side * (edge(W.blockAt(q.s), q.side) + 0.9), 3.15)); }
    for (const q of T.poles) if (q.name && in_(q)) this.sign(g, q.name, this.at(q.s, q.u, 2.62), this.yaw(q.s));
    for (const q of W.names.filter(in_)) { const wall = q.side > 0 ? W.at(W.dr, q.s) : W.at(W.dl, q.s); this.label(g, q.name, 'place', this.at(q.s, q.side * Math.min(wall - 0.5, Math.abs(q.u)), 6.4)); }
    /* parked cars where the block has parking */
    const setCar = (q, m, c) => { m.compose(new THREE.Vector3(...this.at(q.s, q.u, 0.02)), Q(this.yaw(q.s) + q.a), one); c.set(CARS[Math.floor(rnd(q.id, 6) * CARS.length)]); }, pk = T.parked.filter(in_);
    this.inst(g, this.geo.car.paint, this.mats.paint, pk, setCar); this.inst(g, this.geo.car.rest, flat, pk, (q, m) => setCar(q, m, new THREE.Color()));
  }
  /* a street-name plate, both faces */
  sign(g, text, p, yaw, st) {
    const t = st === 30 ? disc(text) : plate(text, st === 'red' ? { bg: '#ffffff', fg: '#121212', border: '#c5382c' } : { bg: '#1f4fa8', fg: '#ffffff', border: '#ffffff' }), h = st === 30 ? 0.62 : st === 'red' ? 0.42 : 0.36, w = h * t.ar, m = new THREE.MeshLambertMaterial({ map: t.tex, side: THREE.FrontSide }), geo = t.round ? new THREE.CircleGeometry(h / 2, 28) : new THREE.PlaneGeometry(w, h);
    for (const [r, z] of [[-Math.PI / 2, 0.03], [Math.PI / 2, -0.03]]) { const q = new THREE.Mesh(geo, m); q.position.set(p[0], p[1], p[2]); q.rotation.y = yaw + r; q.translateZ(Math.abs(z)); q.userData.tex = true; g.add(q); }
  }
  label(g, text, kind, p) {
    const t = plate(text, kind === 'stop' ? { bg: '#ffffff', fg: '#1f4fa8', border: '#1f4fa8' } : { bg: '#ffffff', fg: '#121212', border: '#121212' }), sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: t.tex, depthWrite: false, transparent: true, fog: false })), h = kind === 'stop' ? 0.42 : 0.85;
    sp.scale.set(h * t.ar, h, 1); sp.position.set(...p); sp.userData.label = kind; sp.userData.h = h; sp.userData.ar = t.ar; g.add(sp);
  }
}
export const CARS = ['#f4f3ef', '#f4f3ef', '#eceae4', '#cfd0cf', '#b9bbbc', '#8d9094', '#55585c', '#33363a', '#7a2f2b', '#35506e', '#e6e1d4'];

/* a round sign with a red ring: the speed limit */
function disc(text) { const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = c.height = 192; x.fillStyle = '#c5382c'; x.beginPath(); x.arc(96, 96, 95, 0, 7); x.fill(); x.fillStyle = '#ffffff'; x.beginPath(); x.arc(96, 96, 72, 0, 7); x.fill(); x.fillStyle = '#121212'; x.font = '800 86px ' + (getComputedStyle(document.body).getPropertyValue('--sans') || 'sans-serif'); x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(text, 96, 102); const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; return { tex, ar: 1, round: true }; }
function plate(text, o) {
  const cv = document.createElement('canvas'), x = cv.getContext('2d'), fs = 60, fam = (getComputedStyle(document.body).getPropertyValue('--sans') || 'sans-serif'); x.font = '700 ' + fs + 'px ' + fam; const w = Math.ceil(x.measureText(text).width) + 52, h = 96; cv.width = w; cv.height = h;
  x.fillStyle = o.bg; x.fillRect(0, 0, w, h); x.strokeStyle = o.border; x.lineWidth = 5; x.strokeRect(6, 6, w - 12, h - 12); x.fillStyle = o.fg; x.font = '700 ' + fs + 'px ' + fam; x.textAlign = 'center'; x.textBaseline = 'middle'; x.direction = 'rtl'; x.fillText(text, w / 2, h / 2 + 4);
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; return { tex, ar: w / h };
}
