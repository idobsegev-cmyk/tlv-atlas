// Sidewalk width per street segment, from the same street model that draws the section, the 3D street and the fixes
// (SEC.model in web/app.js: the road parcel's width, or the building fronts', minus the carriageway by the drawing's rule).
// Boots dist/ in jsdom like tools/smoke.mjs, walks every block of every named street, and writes
// pipeline/data/sidewalk31.json: {sw: base64 Uint8, decimetres per edge (the narrower side), 255 = not modelled;
// src: 1 road parcel, 2 building fronts, 3 estimate}. pipeline/sidewalk_v31.py turns it into the walking component.
//   npm run build && node tools/gis/sidewalk_export.mjs
import { JSDOM, VirtualConsole, ResourceLoader } from 'jsdom';
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)), dist = join(here, '..', '..', 'dist');
const vc = new VirtualConsole();
class Loader extends ResourceLoader { fetch(url) { return Promise.resolve(url.endsWith('app.js') ? readFileSync(join(dist, 'app.js')) : Buffer.from('')); } }
const noop = () => {};
const ctx = new Proxy({}, { get(t, k) { if (k === 'measureText') return s => ({ width: String(s).length * 6 }); if (k === 'getImageData' || k === 'createImageData') return (x, y, w, h) => ({ data: new Uint8ClampedArray(4) }); if (/Gradient$|Pattern$/.test(k)) return () => ({ addColorStop: noop, setTransform: noop }); if (k === 'getTransform') return () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }); if (k === 'getLineDash') return () => []; return k in t ? t[k] : noop; }, set(t, k, v) { t[k] = v; return true; } });
const dom = new JSDOM(readFileSync(join(dist, 'index.html'), 'utf8'), {
  url: 'https://atlas.local/index.html', runScripts: 'dangerously', resources: new Loader(), pretendToBeVisual: true, virtualConsole: vc,
  beforeParse(w) {
    w.HTMLCanvasElement.prototype.getContext = () => ctx; w.HTMLCanvasElement.prototype.toDataURL = () => 'data:,';
    w.Path2D = class { moveTo() {} lineTo() {} closePath() {} arc() {} rect() {} bezierCurveTo() {} quadraticCurveTo() {} addPath() {} ellipse() {} };
    Object.defineProperty(w, 'innerWidth', { value: 1440 }); Object.defineProperty(w, 'innerHeight', { value: 900 });
    w.matchMedia = q => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
    w.fetch = async u => { const t = readFileSync(join(dist, String(u).split('/').pop()), 'utf8'); return { ok: true, text: async () => t, json: async () => JSON.parse(t) }; };
    w.ResizeObserver = w.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
    if (!w.document.fonts) Object.defineProperty(w.document, 'fonts', { value: { ready: Promise.resolve(), load: () => Promise.resolve([]), check: () => true, addEventListener() {} } });
    w.requestAnimationFrame = cb => setTimeout(() => cb(0), 4); w.cancelAnimationFrame = id => clearTimeout(id);
    w.HTMLElement.prototype.scrollIntoView = noop; w.HTMLElement.prototype.scrollTo = noop;
  }
});
const w = dom.window;
for (let i = 0; i < 600 && !w.__T; i++) await new Promise(r => setTimeout(r, 50));
const T = w.__T; if (!T) { console.error('app never booted'); process.exit(1); }
/* the walking distances to daily needs (D) are filled after the first frame: wait until a street model builds */
for (let i = 0; i < 300; i++) { try { const r = T.streetProfile(T.SNAMES.indexOf('דיזנגוף')); T.SEC.model(r, T.SEC.blocks(r)[0]); break; } catch (e) { await new Promise(r => setTimeout(r, 100)); } }
const M = T.EW.length, sw = new Uint8Array(M).fill(255), src = new Uint8Array(M);
let streets = 0, blocks = 0, fails = 0;
for (let sid = 0; sid < T.SNAMES.length; sid++) {
  if (!T.SNAMES[sid]) continue;
  let r; try { r = T.streetProfile(sid); } catch (e) { fails++; continue; }
  if (!r || !r.edges || !r.edges.length) continue;
  streets++;
  let B; try { B = T.SEC.blocks(r); } catch (e) { if (fails++ < 2) console.error(String(e.stack).slice(0, 400)); continue; }
  for (const b of B) {
    let Mo; try { Mo = T.SEC.model(r, b); } catch (e) { if (fails++ < 2) console.error(String(e.stack).slice(0, 400)); continue; }
    blocks++;
    const s = Mo.st.filter(q => q.k === 'sw');
    const v = Mo.ped || Mo.part ? 254 : Math.min(...s.map(q => q.w - (q.bike ? q.bike.w : 0)));
    const code = Mo.rowW >= 6 ? 1 : Mo.est ? 3 : 2;
    for (const e of b.ed) if (sw[e] === 255) { sw[e] = Math.max(0, Math.min(254, Math.round(v * 10))); src[e] = code; }
  }
}
writeFileSync(join(here, '..', '..', 'pipeline', 'data', 'sidewalk31.json'), JSON.stringify({
  note: 'sidewalk width per edge in decimetres, the narrower side, from SEC.model; 254 = car-free; 255 = not modelled',
  sw: Buffer.from(sw.buffer).toString('base64'), src: Buffer.from(src.buffer).toString('base64') }));
console.log(JSON.stringify({ streets, blocks, fails, edges: sw.filter(v => v < 255).length, of: M }));
process.exit(0);
