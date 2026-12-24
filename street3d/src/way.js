// A line along the street that touches nothing: the cheapest way through a grid of 1 m by 16 cm, near the line one would like to keep, inside the
// strip that is free, around everything that stands there. Then eased, and pushed back wherever easing brought it too close.
const DU = 0.16;

/** W: the street; T: its things; B: what is built across it at every metre; f(i): {lo, hi, want, LO, HI, off}: the strip at metre i, the wish, and how far one may leave the strip at a price.
    o: {r: half a body, soft: the distance one likes to keep beyond it, turn: the price of going sideways, max: steps of 16 cm a metre} */
export function way(W, T, B, f, o) {
  const n = Math.max(2, Math.floor(W.len) + 1), F = new Array(n); let a = 1e9, z = -1e9; for (let i = 0; i < n; i++) { const q = F[i] = f(i); a = Math.min(a, q.LO, q.lo); z = Math.max(z, q.HI, q.hi); }
  const k0 = Math.floor(a / DU), K = Math.ceil(z / DU) - k0 + 1, u = k => (k + k0) * DU, INF = 1e12, cost = new Float64Array(K), prev = new Float64Array(K), cur = new Float64Array(K), from = new Int16Array(n * K), R = o.r, S = o.soft, X = o.max || 4;
  /* the built stretches at metre i and the next to it, each grown by half a body */
  const built = new Array(n); for (let i = 0; i < n; i++) { const L = built[i] = []; for (let j = Math.max(0, i - 1); j <= Math.min(n - 1, i + 1); j++) for (const q of B[j] || []) L.push([q[0] - R, q[1] + R]); }
  const obs = i => T.near(i).filter(q => (!o.skip || !o.skip(q)) && Math.abs(i - q.s) < q.hs + 0.5 + R + S);
  for (let i = 0; i < n; i++) {
    const q = F[i], L = obs(i), H = built[i];
    for (let k = 0; k < K; k++) { const x = u(k); if (x < q.LO - 0.08 || x > q.HI + 0.08) { cost[k] = INF; continue; } let c = 0.6 * (x - q.want) * (x - q.want); if (x < q.lo) c += q.off * (0.25 + q.lo - x); else if (x > q.hi) c += q.off * (0.25 + x - q.hi);
      for (const h of H) if (x > h[0] && x < h[1]) c += 4000 + 900 * Math.min(x - h[0], h[1] - x);
      for (const p of L) { const dx = Math.max(0, Math.abs(i - p.s) - p.hs - 0.5), dy = Math.max(0, Math.abs(x - p.u) - p.hu), d = Math.hypot(dx, dy); if (d < R) c += 500 * (1 + R - d); else if (d < R + S) { const t = 1 - (d - R) / S; c += 5 * t * t; } } cost[k] = c; }
    if (!i) { cur.set(cost); } else for (let k = 0; k < K; k++) { if (cost[k] >= INF) { cur[k] = INF; continue; } let b = INF, bj = k; for (let j = Math.max(0, k - X); j <= Math.min(K - 1, k + X); j++) { if (prev[j] >= INF) continue; const v = prev[j] + o.turn * (k - j) * (k - j); if (v < b) { b = v; bj = j; } } if (b >= INF) { /* the strip moved further than a step: take the nearest place there is */ for (let j = 0; j < K; j++) if (prev[j] < INF) { const v = prev[j] + o.turn * (k - j) * (k - j) * 3; if (v < b) { b = v; bj = j; } } } cur[k] = b + cost[k]; from[i * K + k] = bj; }
    prev.set(cur);
  }
  const D = new Float32Array(n); { let k = 0; for (let j = 1; j < K; j++) if (prev[j] < prev[k]) k = j; for (let i = n - 1; i >= 0; i--) { D[i] = u(k); k = from[i * K + k]; } }
  const O = Float32Array.from(D), push = i => { const q = F[i]; let x = Math.max(q.LO, Math.min(q.HI, O[i])); for (const p of obs(i)) { const dx = Math.max(0, Math.abs(i - p.s) - p.hs - 0.5); if (dx >= R) continue; const need = p.hu + Math.sqrt(R * R - dx * dx), sd = D[i] >= p.u ? 1 : -1; if (sd * (x - p.u) < need) x = p.u + sd * need; } for (const h of built[i]) if (x > h[0] && x < h[1]) x = D[i] <= h[0] ? h[0] : D[i] >= h[1] ? h[1] : x - h[0] < h[1] - x ? h[0] : h[1]; O[i] = Math.max(q.LO, Math.min(q.HI, x)); };
  for (let t = 0; t < (o.ease || 26); t++) for (let i = 1; i < n - 1; i++) { O[i] += 0.55 * ((O[i - 1] + O[i + 1]) / 2 - O[i]); push(i); }
  return O;
}
/** the value of a line of 1 m steps at any place */
export const val = (A, s) => { const f = Math.max(0, Math.min(A.length - 1, s)), i = Math.min(A.length - 2, Math.floor(f)), t = f - i; return A[i] + (A[i + 1] - A[i]) * t; };
