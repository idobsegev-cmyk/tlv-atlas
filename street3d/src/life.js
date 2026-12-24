// The drawing of whoever moves on the street (crowd.js says who and where).
import * as THREE from 'three';
import * as P from './props.js';
import { CARS } from './world.js';

const SHIRT = ['#c8553d', '#f2efe6', '#3d5a6c', '#7f9b6e', '#e0b04c', '#2f3136', '#a7b8c4', '#8a5a6b', '#d9d2c3', '#5c6f8c'], PANTS = ['#2f3540', '#5b6470', '#8a7f6c', '#3b3a38', '#c9bfa9', '#4d5b78'];
const SKIN = ['#ffffff', '#f0dccb', '#cdb39c', '#a98c76'];

export class Life {
  constructor(world, crowd, things, mats, scene) {
    Object.assign(this, { w: world, W: world.W, C: crowd, T: things, scene });
    const flat = world.flat, car = world.geo.car, pp = P.person();
    const mk = (g, m, n, sh = true) => { const im = new THREE.InstancedMesh(g, m, n); im.count = 0; im.frustumCulled = false; im.castShadow = sh; im.receiveShadow = false; im.setColorAt(0, new THREE.Color(1, 1, 1)); scene.add(im); return im; };
    this.m = { paint: mk(car.paint, mats.paint, 90), rest: mk(car.rest, flat, 90), bus: mk(P.bus(), flat, 12), tram: mk(P.tram('#c0392f'), flat, 4), leg: mk(pp.leg, flat, 120), arm: mk(pp.arm, flat, 120), torso: mk(pp.torso, flat, 60), head: mk(pp.head, flat, 60), head2: mk(pp.head2, flat, 60), bike: mk(P.bicycle(), flat, 16), rider: mk(P.rider(), flat, 16),
      lamp: mk(new THREE.CircleGeometry(0.1, 14), new THREE.MeshBasicMaterial({ color: '#ffffff', side: THREE.DoubleSide }), 40, false) };
  }
  dispose() { for (const k in this.m) { this.scene.remove(this.m[k]); this.m[k].dispose(); this.m[k].geometry.dispose(); } }

  draw(me) {
    const w = this.w, C = this.C, M = this.m, m = new THREE.Matrix4(), B = new THREE.Matrix4(), O = new THREE.Matrix4(), q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), v = new THREE.Vector3(), one = new THREE.Vector3(1, 1, 1), c3 = new THREE.Color(), E = new THREE.Euler();
    const base = (s, u, y, turn, k = 1) => { const p = w.at(s, u, y); q.setFromAxisAngle(Y, w.yaw(s) + turn); return B.compose(v.set(p[0], p[1], p[2]), q, new THREE.Vector3(k, k, k)); };
    let a = 0, b = 0; for (const c of C.cars) { base(c.s, c.u || 0, 0.02, (c.dir < 0 ? Math.PI : 0) - (c.turn ? c.turn.sd * c.dir * c.turn.a : 0)); if (c.bus) { if (b < 12) M.bus.setMatrixAt(b++, B); } else if (a < 90) { M.paint.setMatrixAt(a, B); M.rest.setMatrixAt(a, B); M.paint.setColorAt(a, c3.set(CARS[c.id % CARS.length])); a++; } }
    M.paint.count = M.rest.count = a; M.bus.count = b; if (M.paint.instanceColor) M.paint.instanceColor.needsUpdate = true;
    let t = 0; for (const c of C.trams) { if (c.u == null || t > 3) continue; base(c.s, c.u, 0.05, c.dir < 0 ? Math.PI : 0); M.tram.setMatrixAt(t++, B); } M.tram.count = t;
    let k = 0, i = 0, h1 = 0, h2 = 0; for (const c of C.bikes) { if (k >= 16) break; base(c.s, c.u, w.ground(c.s, c.u), c.dir < 0 ? Math.PI : 0); M.bike.setMatrixAt(k, B); M.rider.setMatrixAt(k, B); M.rider.setColorAt(k, c3.set(SHIRT[c.c])); k++; } M.bike.count = M.rider.count = k; M.rider.instanceColor.needsUpdate = true;
    for (const p of C.people) {
      if (i >= 60) break; /* an arm's length away nobody is drawn: they have stepped aside by then */ if (Math.abs(p.s - me.s) < 0.55 && Math.abs(p.u - me.u) < 0.55) continue;
      const go = p.x ? -p.x.d * Math.PI / 2 : p.dir < 0 ? Math.PI : 0; p.yaw = p.yaw == null ? go : p.yaw + Math.atan2(Math.sin(go - p.yaw), Math.cos(go - p.yaw)) * 0.16; const st = Math.min(1, (p.w || 0) / 0.8), ph = C.t * p.v0 * 4.4 + p.ph;
      base(p.s, p.u, w.ground(p.s, p.u) + 0.012 * Math.abs(Math.sin(ph)) * st, p.yaw, p.h); const sw = Math.sin(ph) * 0.48 * st;
      const part = (im, n, x, y, z, r, col) => { O.compose(v.set(x, y, z), q.setFromEuler(E.set(0, 0, r)), one); m.multiplyMatrices(B, O); im.setMatrixAt(n, m); im.setColorAt(n, c3.set(col)); };
      part(M.leg, 2 * i, 0, 0.88, 0.072, sw, PANTS[p.p]); part(M.leg, 2 * i + 1, 0, 0.88, -0.072, -sw, PANTS[p.p]); part(M.arm, 2 * i, 0, 1.375, 0.205, -sw * 0.75, SHIRT[p.c]); part(M.arm, 2 * i + 1, 0, 1.375, -0.205, sw * 0.75, SHIRT[p.c]); part(M.torso, i, 0, 0.86, 0, -0.03, SHIRT[p.c]); if (p.c % 2) part(M.head2, h2++, 0, 1.465, 0, 0, SKIN[p.p % 4]); else part(M.head, h1++, 0, 1.465, 0, 0, SKIN[p.p % 4]); i++; }
    M.leg.count = M.arm.count = 2 * i; M.torso.count = i; M.head.count = h1; M.head2.count = h2; for (const n of ['leg', 'arm', 'torso', 'head', 'head2']) M[n].instanceColor.needsUpdate = true;
    let l = 0; for (const z of this.T.sig) { if (Math.abs(z.s - me.s) > 260 || l > 38) continue; const rd = C.red(z.z), p = w.at(z.s, z.u, w.ground(z.s, z.u) + (rd ? 3.4 : 2.8)), yaw = w.yaw(z.s) + z.a; q.setFromAxisAngle(Y, yaw + Math.PI / 2); m.compose(v.set(p[0] + Math.cos(yaw) * 0.235, p[1], p[2] - Math.sin(yaw) * 0.235), q, one); M.lamp.setMatrixAt(l, m); M.lamp.setColorAt(l, c3.set(rd ? '#ff4a3a' : '#4be07a')); l++; } M.lamp.count = l; if (M.lamp.instanceColor) M.lamp.instanceColor.needsUpdate = true;
    for (const n in M) M[n].instanceMatrix.needsUpdate = true;
  }
}
