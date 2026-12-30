// The time of day: where the sun really stands over Tel Aviv on 21 June at a given clock hour, and the light that goes with it.
import * as THREE from 'three';

const LAT = 32.08 * Math.PI / 180, LON = 34.78, DECL = 23.44 * Math.PI / 180, EOT = -1.8 / 60, TZ = 3;   // summer clock, UTC+3
const MOON = new THREE.Vector3(0.34, 0.80, -0.48).normalize();

/** Direction to the sun in scene axes (x east, y up, z south) and its elevation in degrees. */
export function sunAt(h) {
  const H = (h - TZ + LON / 15 + EOT - 12) * 15 * Math.PI / 180, sinE = Math.sin(LAT) * Math.sin(DECL) + Math.cos(LAT) * Math.cos(DECL) * Math.cos(H), e = Math.asin(sinE);
  const az = Math.atan2(-Math.sin(H) * Math.cos(DECL), Math.sin(DECL) * Math.cos(LAT) - Math.cos(DECL) * Math.sin(LAT) * Math.cos(H));   // from north, clockwise
  return { v: new THREE.Vector3(Math.cos(e) * Math.sin(az), sinE, -Math.cos(e) * Math.cos(az)), el: e * 180 / Math.PI };
}

/* elevation → horizon, zenith, sun colour and strength, sky and ground fill and its strength */
const KEY = [[-12, '#2c3552', '#101935', '#b4c5f0', 0.55, '#7d93c8', '#5a4d40', 0.78], [-4, '#8d6f7c', '#38476e', '#c39ab0', 0.35, '#8a93b8', '#6a5a50', 0.80], [1, '#efb98d', '#6f86ad', '#ff9d63', 1.3, '#c6c6d8', '#a89580', 1.0],
  [9, '#f4d9b1', '#87a9c8', '#ffc387', 2.6, '#d3dbe8', '#b7a488', 1.2], [26, '#eee6d4', '#8bb3d1', '#ffe4b8', 3.0, '#d2e0f0', '#bbab90', 1.38], [50, '#eae6da', '#8db6d3', '#fff0d4', 3.0, '#d4e3f2', '#bcae94', 1.45]]
  .map(k => k.map((v, i) => typeof v === 'string' ? new THREE.Color(v) : v));

export function light(h) {
  const { v, el } = sunAt(h); let i = 0; while (i < KEY.length - 2 && el > KEY[i + 1][0]) i++; const a = KEY[i], b = KEY[i + 1], t = Math.max(0, Math.min(1, (el - a[0]) / (b[0] - a[0])));
  const m = k => typeof a[k] === 'number' ? a[k] + (b[k] - a[k]) * t : a[k].clone().lerp(b[k], t); const night = Math.max(0, Math.min(1, (4 - el) / 10));
  /* below the horizon the shadows come from a high, weak moon; a very low sun is held just above the roofs' reach */
  const d = el < -1.5 ? MOON.clone() : new THREE.Vector3(v.x, Math.max(0.055, v.y), v.z).normalize();
  return { dir: d, sun: v, el, hor: m(1), zen: m(2), col: m(3), I: m(4), hs: m(5), hg: m(6), hi: m(7), night: night * night * (3 - 2 * night) };
}
