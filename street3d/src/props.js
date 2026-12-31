// The things on the street, modelled from primitives. Forward is +x, up is +y, metres.
import * as THREE from 'three';
import { Acc, merge, T, profile, rod, col } from './geom.js';

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl = (r1, r2, h, n = 8) => new THREE.CylinderGeometry(r1, r2, h, n), sph = (r, a = 10, b = 8) => new THREE.SphereGeometry(r, a, b);

/** Unit tree: crown diameter 1, height 1; three shapes. Scaled per instance (width, height). A forked trunk, limbs, and a crown of
    leaf clumps: flat cards cut out by the leaf texture (materials.js: cells 0-2 are clumps, cell 3 is plain, for wood) */
const CELL = [[0, 0.5], [0, 0], [0.5, 0]], PLAIN = [0.75, 0.75];
export function trees() {
  return [0, 1, 2].map(v => {
    const A = new Acc({ color: 3, uv: 2 }), R = i => { const t = Math.sin(v * 91.7 + i * 47.3) * 43758.5; return t - Math.floor(t); };
    const solid = (g0, colour) => { const g = g0.index ? g0.toNonIndexed() : g0, P = g.attributes.position, N = g.attributes.normal; for (let i = 0; i < P.count; i++) A.i.push(A.vert(P.getX(i), P.getY(i), P.getZ(i), N.getX(i), N.getY(i), N.getZ(i), { color: colour(P.getY(i)), uv: PLAIN })); };
    /* wood: darker where it meets the ground */
    const barkLo = col('#4a3f33'), barkHi = col('#8d7d68'), bark = y => { const t = Math.max(0, Math.min(1, y / 0.34)); return barkLo.map((c, k) => c + (barkHi[k] - c) * t); };
    const limb = (a, b, r0, r1) => { const p = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(p), l = d.length(), g = new THREE.CylinderGeometry(r1, r0, l, 6, 1, true); g.translate(0, l / 2, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); g.translate(p.x, p.y, p.z); solid(g, bark); };
    limb([0, 0, 0], [0, 0.09, 0], 0.056, 0.036); limb([0, 0.09, 0], [0.008 * (v - 1), 0.31, 0], 0.036, 0.029);
    const n = 3 + (v === 1 ? 1 : 0);
    for (let i = 0; i < n; i++) { const a = i / n * 6.283 + v * 1.3 + R(i) * 0.5, r = 0.15 + R(i + 3) * 0.08, mid = [Math.cos(a) * r * 0.55, 0.47 + R(i + 6) * 0.05, Math.sin(a) * r * 0.55], top = [Math.cos(a) * (r + 0.1), 0.68 + R(i + 9) * 0.08, Math.sin(a) * (r + 0.1)];
      limb([0, 0.29, 0], mid, 0.022, 0.015); limb(mid, top, 0.015, 0.006); limb(mid, [Math.cos(a + 1) * r * 0.6, 0.72, Math.sin(a + 1) * r * 0.6], 0.01, 0.004); }
    const lo = col(['#3d6636', '#46682f', '#3a6240'][v]), hi = col(['#94bd68', '#a1bf62', '#89b672'][v]), shade = (y, k = 1) => { const t = Math.max(0, Math.min(1, (y - 0.5) / 0.46)); return lo.map((c, i) => (c + (hi[i] - c) * t) * k); };
    /* a dim heart, so the crown is not seen through from far away */
    for (const [x, y, z, r] of [[0, 0.73, 0, 0.19], [0.17, 0.67, 0.08, 0.13], [-0.15, 0.68, -0.11, 0.13]]) { const g = new THREE.IcosahedronGeometry(r, 0); g.translate(x, y, z); solid(g, yy => shade(yy, 0.7)); }
    const card = (c, out, size, turn, cell, k) => {
      const nn = new THREE.Vector3(...out).normalize(), t = new THREE.Vector3(0, 1, 0).cross(nn); if (t.lengthSq() < 1e-4) t.set(1, 0, 0); t.normalize().applyAxisAngle(nn, turn); const b = nn.clone().cross(t), light = nn.clone().add(new THREE.Vector3(0, 0.55, 0)).normalize(), colour = shade(c[1], k);
      const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => A.vert(c[0] + (t.x * i + b.x * j) * size, c[1] + (t.y * i + b.y * j) * size * 0.85, c[2] + (t.z * i + b.z * j) * size, light.x, light.y, light.z, { color: colour, uv: [CELL[cell][0] + (i + 1) * 0.25, CELL[cell][1] + (j + 1) * 0.25] }));
      A.quad(q[0], q[1], q[2], q[3]);
    };
    /* the shell: clumps spread over a flat ellipsoid, unevenly, so the outline is ragged; then some inside it */
    const M = 46;
    for (let i = 0; i < M; i++) { const y = 1 - 2 * (i + 0.5) / M, a = i * 2.39996 + v * 2, h = Math.sqrt(1 - y * y), r = 0.74 + R(i + 40) * 0.3, d = [Math.cos(a) * h, y, Math.sin(a) * h];
      card([d[0] * 0.42 * r, 0.735 + d[1] * 0.225 * r, d[2] * 0.42 * r], [d[0] + (R(i + 90) - 0.5) * 0.9, d[1] + (R(i + 140) - 0.5) * 0.9, d[2] + (R(i + 190) - 0.5) * 0.9], 0.115 + R(i + 60) * 0.05, R(i + 70) * 6.28, i % 3, 0.86 + R(i + 80) * 0.28); }
    for (let i = 0; i < 20; i++) { const a = i * 2.39996 + v, r = 0.08 + R(i + 250) * 0.22; card([Math.cos(a) * r, 0.6 + R(i + 270) * 0.27, Math.sin(a) * r], [Math.cos(a), R(i + 290) * 1.6 - 0.8, Math.sin(a)], 0.14 + R(i + 310) * 0.04, R(i + 330) * 6.28, (i + 1) % 3, 0.8 + R(i + 350) * 0.2); }
    return A.geometry();
  });
}

/** A car as two meshes: the painted body takes the instance colour, the rest does not. */
export function car() {
  const paint = merge([
    [profile([[-2.1, 0.34], [-2.13, 0.72], [-1.98, 0.93], [-1.15, 1.0], [0.95, 0.98], [1.92, 0.82], [2.12, 0.62], [2.12, 0.34]], 1.76, 0.09), '#ffffff'],
    [profile([[-1.52, 1.42], [-1.3, 1.5], [0.02, 1.52], [0.3, 1.43]], 1.36, 0.05), '#ffffff']]);
  const w = []; for (const x of [-1.32, 1.34]) for (const z of [-0.8, 0.8]) { w.push([cyl(0.33, 0.33, 0.2, 16), '#24231f', T(x, 0.33, z, Math.PI / 2)]); w.push([cyl(0.18, 0.18, 0.215, 10), '#a9a6a0', T(x, 0.33, z, Math.PI / 2)]); }
  const rest = merge([
    [profile([[-1.86, 0.96], [-1.46, 1.46], [0.16, 1.48], [1.06, 0.96]], 1.5, 0.05), '#2b3238'], ...w,
    [box(0.06, 0.13, 0.42), '#f3efe2', T(2.1, 0.7, 0.6)], [box(0.06, 0.13, 0.42), '#f3efe2', T(2.1, 0.7, -0.6)],
    [box(0.06, 0.14, 0.4), '#b03a34', T(-2.11, 0.78, 0.62)], [box(0.06, 0.14, 0.4), '#b03a34', T(-2.11, 0.78, -0.62)],
    [box(0.03, 0.13, 0.52), '#f0cf4a', T(2.14, 0.46, 0)], [box(0.03, 0.13, 0.52), '#f0cf4a', T(-2.14, 0.52, 0)],
    [box(4.0, 0.2, 1.6), '#2a2926', T(0, 0.3, 0)]]);
  return { paint, rest };
}
export function bus() {
  const parts = [[profile([[-6, 0.34], [-6, 3.0], [-5.9, 3.1], [5.75, 3.1], [5.98, 2.7], [6, 0.34]], 2.55, 0.1), '#1f4fa8'], [box(11.4, 0.5, 2.56), '#e9edf2', T(0, 0.72, 0)],
    [box(10.6, 1.05, 2.58), '#26313b', T(-0.35, 1.95, 0)], [box(0.12, 1.5, 2.3), '#26313b', T(5.95, 1.85, 0)], [box(0.1, 0.34, 1.7), '#1a1a18', T(5.99, 2.82, 0)], [box(0.05, 0.2, 1.2), '#f2b63c', T(6.04, 2.82, 0)], [box(6, 0.18, 1.7), '#dfe4ea', T(-1, 3.16, 0)]];
  for (const x of [4.6, 0.6, -3.2]) parts.push([box(1.15, 2.2, 0.05), '#1c252d', T(x, 1.55, 1.28)]);
  for (let x = -5; x < 5; x += 1.45) parts.push([box(0.07, 1.05, 2.62), '#1f4fa8', T(x, 1.95, 0)]);
  for (const x of [-3.6, 3.7]) for (const z of [-1.12, 1.12]) { parts.push([cyl(0.5, 0.5, 0.3, 16), '#22211e', T(x, 0.5, z, Math.PI / 2)]); parts.push([cyl(0.26, 0.26, 0.32, 10), '#b7b4ae', T(x, 0.5, z, Math.PI / 2)]); }
  for (const z of [-0.95, 0.95]) { parts.push([box(0.08, 0.16, 0.36), '#f7f3e6', T(6.02, 0.72, z)]); parts.push([box(0.06, 0.3, 0.2), '#b03a34', T(-6.03, 0.95, z)]); }
  return merge(parts);
}
export function tram(c) {
  const parts = [];
  for (let k = -1; k <= 1; k++) { const x = k * 10.6; parts.push([profile([[-5.1, 0.4], [-5.1, 3.3], [-4.9, 3.45], [k === 1 ? 4.2 : 4.9, 3.45], [5.1, k === 1 ? 2.2 : 3.3], [5.1, 0.4]], 2.65, 0.1), '#eceae4', T(x, 0, 0)]); parts.push([box(9.4, 1.1, 2.68), '#232b31', T(x, 2.1, 0)]); parts.push([box(10.0, 0.4, 2.68), c, T(x, 0.75, 0)]); parts.push([box(4, 0.3, 1.8), '#cfccc4', T(x, 3.6, 0)]); if (k < 1) parts.push([box(0.6, 2.7, 2.2), '#3a3936', T(x + 5.3, 1.9, 0)]); }
  return merge(parts);
}

/** A person in parts, so arms and legs can swing. Two heads: short and long hair. */
export function person() {
  const leg = merge([[cyl(0.068, 0.05, 0.82, 8), '#ffffff', T(0, -0.41, 0)], [sph(0.068, 8, 6), '#ffffff'], [box(0.25, 0.075, 0.095), '#6b645a', T(0.055, -0.835, 0)]]);
  const arm = merge([[cyl(0.05, 0.036, 0.54, 9), '#ffffff', T(0, -0.27, 0)], [sph(0.05, 9, 7), '#ffffff'], [sph(0.042, 7, 6), '#c99b78', T(0.01, -0.57, 0)]]);
  const lathe = new THREE.LatheGeometry([[0.001, -0.09], [0.140, -0.085], [0.146, 0.03], [0.126, 0.18], [0.150, 0.36], [0.158, 0.46], [0.128, 0.55], [0.055, 0.595], [0.001, 0.60]].map(q => new THREE.Vector2(...q)), 14); lathe.scale(0.70, 1, 1.18);
  const torso = merge([[lathe, '#ffffff']]);
  const face = [[sph(0.098, 12, 9), '#c99b78', T(0.004, 0.13, 0, 0, 0, 0, [1, 1.2, 0.9])], [cyl(0.042, 0.048, 0.1, 8), '#c99b78', T(0, 0.01, 0)]];
  const head = merge([...face, [sph(0.106, 12, 8), '#3a3029', T(-0.016, 0.168, 0, 0, 0, 0.2, [1, 1.0, 0.97])]]);
  const head2 = merge([...face, [sph(0.108, 12, 8), '#6a4a33', T(-0.018, 0.165, 0, 0, 0, 0.2, [1, 1.05, 1.0])], [(() => { const g = new THREE.CapsuleGeometry(0.075, 0.17, 4, 10); g.scale(0.62, 1, 1.18); return g; })(), '#6a4a33', T(-0.062, 0.055, 0, 0, 0, -0.08)]]);
  return { leg, arm, torso, head, head2 };
}
const wheel = (r, x) => [[new THREE.TorusGeometry(r, 0.022, 6, 22), '#26241f', T(x, r, 0)], [new THREE.TorusGeometry(r * 0.9, 0.008, 4, 20), '#b9b5ac', T(x, r, 0)], ...[0, 1, 2, 3].map(k => [rod([x - Math.cos(k * 0.785) * r, r - Math.sin(k * 0.785) * r, 0], [x + Math.cos(k * 0.785) * r, r + Math.sin(k * 0.785) * r, 0], 0.004, 3), '#a5a199'])];
export function bicycle(c = '#8c2f2a') {
  const r = 0.34, seat = [-0.22, 0.86, 0], bb = [-0.02, 0.32, 0], hd = [0.44, 0.84, 0];
  return merge([...wheel(r, -0.52), ...wheel(r, 0.54), [rod([-0.52, r, 0], bb, 0.016), c], [rod([-0.52, r, 0], seat, 0.013), c], [rod(bb, seat, 0.018), c], [rod(bb, hd, 0.02), c], [rod(seat, hd, 0.018), c], [rod(hd, [0.54, r, 0], 0.016), c],
    [rod(seat, [-0.25, 0.95, 0], 0.014), '#3a3732'], [box(0.26, 0.05, 0.14), '#26241f', T(-0.25, 0.97, 0)], [rod(hd, [0.42, 1.02, 0], 0.014), '#3a3732'], [rod([0.42, 1.02, -0.27], [0.42, 1.02, 0.27], 0.013), '#3a3732']]);
}
export function rider() {
  return merge([[(() => { const g = new THREE.CapsuleGeometry(0.16, 0.36, 4, 9); g.scale(0.8, 1, 1.1); return g; })(), '#ffffff', T(-0.06, 1.27, 0, 0, 0, -0.42)], [sph(0.105, 10, 8), '#c99b78', T(0.14, 1.68, 0)], [sph(0.128, 10, 7), '#e9e4d8', T(0.125, 1.72, 0, 0, 0, -0.1, [1.1, 0.86, 0.95])],
    [rod([0.05, 1.46, 0.17], [0.4, 1.05, 0.24], 0.036), '#c99b78'], [rod([0.05, 1.46, -0.17], [0.4, 1.05, -0.24], 0.036), '#c99b78'], [rod([-0.2, 1.0, 0.09], [0.16, 0.76, 0.1], 0.07), '#4a4f58'], [rod([0.16, 0.76, 0.1], [0.04, 0.36, 0.1], 0.052), '#4a4f58'], [rod([-0.2, 1.0, -0.09], [0.12, 0.62, -0.1], 0.07), '#4a4f58'], [rod([0.12, 0.62, -0.1], [-0.08, 0.24, -0.1], 0.052), '#4a4f58']]);
}
/** The rider's own handlebar, seen from the saddle: placed in front of the camera. */
export function handlebar() {
  const pts = [[-0.33, 0.02, 0.10], [-0.24, 0.02, 0.03], [-0.10, 0.0, 0], [0.10, 0.0, 0], [0.24, 0.02, 0.03], [0.33, 0.02, 0.10]].map(p => new THREE.Vector3(...p));
  const bar = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.013, 8);
  return merge([[bar, '#3d3b37'], [rod([-0.345, 0.02, 0.12], [-0.265, 0.02, 0.045], 0.021, 10), '#1f1e1b'], [rod([0.345, 0.02, 0.12], [0.265, 0.02, 0.045], 0.021, 10), '#1f1e1b'], [rod([0, 0, 0], [0, -0.05, 0.05], 0.02, 10), '#57544e'], [rod([0, -0.05, 0.05], [0, -0.42, -0.06], 0.022, 10), '#8c2f2a'],
    [cyl(0.03, 0.034, 0.03, 14), '#b9b5ac', T(0.15, 0.03, 0)], [sph(0.033, 12, 8), '#cfcbc2', T(0.15, 0.045, 0, 0, 0, 0, [1, 0.7, 1])], [rod([-0.2, 0.0, 0.0], [-0.29, 0.0, 0.03], 0.006, 5), '#8d8a83'], [rod([0.2, 0.0, 0.0], [0.29, 0.0, 0.03], 0.006, 5), '#8d8a83'], [box(0.07, 0.045, 0.05), '#2a2926', T(0, 0.035, -0.035)], [new THREE.TorusGeometry(0.34, 0.024, 8, 40), '#23221e', T(0, -0.82, -0.36, 0, Math.PI / 2)]]);
}
export function signal() {
  return merge([[cyl(0.055, 0.07, 3.3, 8), '#4b4a46', T(0, 1.65, 0)], [box(0.26, 0.92, 0.3), '#1b1b1a', T(0.06, 3.1, 0)], [cyl(0.09, 0.09, 0.03, 12), '#5a2320', T(0.2, 3.4, 0, 0, 0, Math.PI / 2)], [cyl(0.09, 0.09, 0.03, 12), '#5c4a1c', T(0.2, 3.1, 0, 0, 0, Math.PI / 2)], [cyl(0.095, 0.095, 0.035, 12), '#41c463', T(0.2, 2.8, 0, 0, 0, Math.PI / 2)]]);
}
export function shelter() { // along x, open to -z (the road)
  return merge([[box(4.2, 0.09, 1.55), '#3f3e3a', T(0, 2.5, 0)], [box(4.0, 1.75, 0.04), '#b9ccd3', T(0, 1.4, 0.68)], [box(0.05, 1.75, 1.2), '#b9ccd3', T(2.0, 1.4, 0.1)], ...[-2, 2].map(x => [box(0.09, 2.5, 0.09), '#3f3e3a', T(x, 1.25, 0.68)]), [box(2.7, 0.07, 0.38), '#8d7a5e', T(-0.2, 0.47, 0.42)], [box(0.07, 0.45, 0.3), '#3f3e3a', T(-1.3, 0.23, 0.42)], [box(0.07, 0.45, 0.3), '#3f3e3a', T(0.9, 0.23, 0.42)], [cyl(0.04, 0.04, 2.7, 6), '#3f3e3a', T(-2.7, 1.35, -0.4)], [box(0.5, 0.62, 0.05), '#1f4fa8', T(-2.7, 2.5, -0.4)], [box(0.34, 0.14, 0.06), '#ffffff', T(-2.7, 2.6, -0.4)]]);
}
export function lamp() { return merge([[cyl(0.05, 0.085, 7.4, 8), '#6e6b64', T(0, 3.7, 0)], [rod([0, 7.3, 0], [1.5, 7.6, 0], 0.04), '#6e6b64'], [box(0.7, 0.08, 0.22), '#565049', T(1.75, 7.6, 0)]]); }
export function cafe() { // a table with two chairs under an umbrella
  const p = [[cyl(0.02, 0.02, 2.3, 6), '#8a7a62', T(0, 1.15, 0)], [new THREE.ConeGeometry(1.15, 0.42, 8), '#f1ece0', T(0, 2.4, 0)], [cyl(0.34, 0.34, 0.03, 16), '#e3dccd', T(0, 0.74, 0)], [cyl(0.03, 0.03, 0.74, 6), '#5a5750', T(0, 0.37, 0)]];
  for (const s of [-1, 1]) { p.push([box(0.38, 0.04, 0.38), '#a98f68', T(s * 0.66, 0.45, 0)]); p.push([box(0.04, 0.42, 0.38), '#a98f68', T(s * 0.84, 0.68, 0)]); for (const a of [-0.16, 0.16]) for (const b of [-0.16, 0.16]) p.push([box(0.025, 0.45, 0.025), '#6d5c42', T(s * 0.66 + a, 0.22, b)]); }
  return merge(p);
}
/* what a proposal puts on the street */
export function planter() { const p = [[box(1.7, 0.56, 0.7), '#8d7257', T(0, 0.28, 0)], [box(1.76, 0.06, 0.76), '#7a6248', T(0, 0.57, 0)]]; for (const [x, z, r, c] of [[-0.52, 0.04, 0.34, '#6f9f57'], [0, -0.06, 0.4, '#7fb064'], [0.5, 0.05, 0.33, '#64924e']]) { const g = new THREE.IcosahedronGeometry(r, 1); g.scale(1, 0.86, 0.92); p.push([g, c, T(x, 0.6 + r * 0.55, z)]); } return merge(p); }
export function bench() { const p = [[box(1.8, 0.07, 0.44), '#a07c52', T(0, 0.45, 0)], [box(1.8, 0.34, 0.06), '#a07c52', T(0, 0.74, 0.21, -0.16)]]; for (const x of [-0.72, 0.72]) p.push([box(0.08, 0.44, 0.42), '#4b4a46', T(x, 0.22, 0)]); return merge(p); }
export function rack() { const p = []; for (const x of [-1.5, -0.5, 0.5, 1.5]) { p.push([rod([x, 0, -0.42], [x, 0.78, -0.42], 0.028), '#4b4a46'], [rod([x, 0, 0.42], [x, 0.78, 0.42], 0.028), '#4b4a46'], [rod([x, 0.78, -0.42], [x, 0.78, 0.42], 0.028), '#4b4a46']); } for (const [x, c] of [[-1.38, '#33689c'], [0.62, '#c8553d']]) { const b = bicycle(c); b.applyMatrix4(T(x, 0, 0, 0, Math.PI / 2)); const P = b.attributes.position, C = b.attributes.color, a = new THREE.BufferGeometry(); a.setAttribute('position', P); a.setAttribute('normal', b.attributes.normal); if (b.index) a.setIndex(b.index); p.push([a, c]); } return merge(p); }
export function barrier() { const p = []; for (let i = 0; i < 6; i++) p.push([box(0.05, 0.26, 0.5), i % 2 ? '#f7f4ec' : '#c5382c', T(0, 0.62, -1.25 + i * 0.5)]); for (const z of [-1.2, 1.2]) p.push([box(0.07, 0.76, 0.07), '#55534d', T(0, 0.38, z)], [box(0.7, 0.07, 0.12), '#3f3e3a', T(0, 0.035, z)]); return merge(p); }
export function parasol() { return merge([[cyl(0.045, 0.045, 2.9, 8), '#6e6b64', T(0, 1.45, 0)], [cyl(0.32, 0.36, 0.12, 12), '#6e6b64', T(0, 0.06, 0)], [new THREE.ConeGeometry(1.75, 0.62, 10), '#e9c78f', T(0, 2.9, 0)]]); }
export const bollard = () => merge([[cyl(0.06, 0.07, 0.72, 8), '#4b4a46', T(0, 0.36, 0)], [cyl(0.063, 0.063, 0.1, 8), '#f7f4ec', T(0, 0.58, 0)]]);
export const curbstone = () => merge([[box(1.7, 0.14, 0.3), '#d8d2c4', T(0, 0.07, 0)]]);
export const pole = () => merge([[cyl(0.035, 0.04, 3.0, 7), '#55534d', T(0, 1.5, 0)]]);
export const unitBox = () => { const g = box(1, 1, 1); g.translate(0, 0.5, 0); return merge([[g, '#ffffff']]); };
export const awning = () => merge([[profile([[0, 0], [0, 0.55], [0.06, 0.55], [1, 0.12], [1, 0], [0.96, 0]], 1, 0), '#ffffff']]);
export const hedge = () => { const g = box(1, 1, 1, 6, 2, 1); g.translate(0, 0.5, 0); return merge([[g, (x, y) => col(y > 0.6 ? '#86ab66' : '#5f8a4c')]]); };

/** A palm: a ringed trunk and a head of drooping fronds, about 9 metres. Where one stands comes from the city's tree survey */
export function palm() {
  const parts = [[cyl(0.16, 0.24, 7.6, 9), '#8a775e', T(0, 3.8, 0)]];
  for (let y = 0.5; y < 7.4; y += 0.55) parts.push([cyl(0.2 - y * 0.008, 0.215 - y * 0.008, 0.08, 9), '#776650', T(0, y, 0)]);
  parts.push([sph(0.36, 9, 7), '#7c6a48', T(0, 7.65, 0, 0, 0, 0, [1, 1.3, 1])]);
  for (let i = 0; i < 11; i++) { const a = i * 0.571 + (i % 2) * 0.12, up = i % 3 === 0 ? 0.55 : 0.12, c = i % 2 ? '#6f8f46' : '#5f7f3d';
    const seg = (r0, y0, r1, y1, w) => parts.push([box(Math.hypot(r1 - r0, y1 - y0) + 0.08, 0.04, w), c, T(Math.cos(a) * (r0 + r1) / 2, (y0 + y1) / 2, -Math.sin(a) * (r0 + r1) / 2, 0, a, Math.atan2(y1 - y0, r1 - r0))]);
    seg(0.1, 7.8, 1.1, 7.95 + up, 0.6); seg(1.1, 7.95 + up, 2.1, 7.6 + up, 0.46); seg(2.1, 7.6 + up, 2.75, 6.9 + up, 0.24); }
  return merge(parts);
}
