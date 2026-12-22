// Small mesh accumulators: everything static in a stretch of street is merged into a few meshes.
import * as THREE from 'three';

export const col = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };

/** Growing vertex buffer: positions, normals and any extra attributes, triangles as an index. */
export class Acc {
  constructor(extra = {}) { this.p = []; this.n = []; this.i = []; this.x = Object.fromEntries(Object.keys(extra).map(k => [k, []])); this.sz = extra; }
  vert(x, y, z, nx, ny, nz, ex) { const id = this.p.length / 3; this.p.push(x, y, z); this.n.push(nx, ny, nz); for (const k in this.x) this.x[k].push(...ex[k]); return id; }
  tri(a, b, c) { this.i.push(a, b, c); }
  quad(a, b, c, d) { this.i.push(a, b, c, a, c, d); }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(this.n, 3));
    for (const k in this.x) g.setAttribute(k, new THREE.Float32BufferAttribute(this.x[k], this.sz[k]));
    g.setIndex(this.p.length / 3 > 65535 ? new THREE.Uint32BufferAttribute(this.i, 1) : new THREE.Uint16BufferAttribute(this.i, 1));
    g.computeBoundingSphere(); return g;
  }
  get empty() { return !this.i.length; }
}

/** Merge primitive geometries into one, each with its own colour (vertex colours). */
export function merge(parts) {
  const a = new Acc({ color: 3 });
  for (const [g0, c, m] of parts) {
    const g = g0.index ? g0.toNonIndexed() : g0; if (m) g.applyMatrix4(m); if (!g.attributes.normal) g.computeVertexNormals();
    const P = g.attributes.position, N = g.attributes.normal, k = typeof c === 'function' ? null : col(c);
    for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i); a.i.push(a.vert(x, y, z, N.getX(i), N.getY(i), N.getZ(i), { color: k || c(x, y, z) })); }
  }
  return a.geometry();
}
export const T = (x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)), Array.isArray(s) ? new THREE.Vector3(...s) : new THREE.Vector3(s, s, s));

/** A side profile (x forward, y up) pulled to a width, centred, with softened edges. */
export function profile(pts, w, bevel = 0.06) {
  const s = new THREE.Shape(pts.map(p => new THREE.Vector2(p[0], p[1])));
  const g = new THREE.ExtrudeGeometry(s, { depth: w - 2 * bevel, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 2, steps: 1 });
  g.translate(0, 0, -(w - 2 * bevel) / 2); return g;
}
/** A tube between two points. */
export function rod(a, b, r, seg = 6) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A), g = new THREE.CylinderGeometry(r, r, d.length(), seg);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize())); g.translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2); return g;
}
/** Deterministic noise per id, so a street looks the same on every visit. */
export const rnd = (i, k = 0) => { let t = (i * 374761393 + k * 668265263) | 0; t = Math.imul(t ^ (t >>> 13), 1274126177); return ((t ^ (t >>> 16)) >>> 0) / 4294967296; };
