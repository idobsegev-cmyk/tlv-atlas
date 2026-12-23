// Text QA (review-notes, 23.12.2026). Built on tools/smoke.mjs's jsdom setup. Opens every neighbourhood profile and every
// main-street card and checks the words against Ido's rules: no code-number street names, no NaN, no figures in a lead,
// no sentence opener repeated across many profiles, and the 'מה צפוי' chapter only about the future.
// Run: npm run build && node tools/text-qa.mjs   (writes /tmp/text-qa.json)
// Original header follows:
// Headless smoke test: loads dist/ in jsdom (canvas mocked), waits for boot, then walks the
// states the spec asks to check before any change: default, neighbourhood, street, segment,
// station, destination, 2031, every lens, every map mode, mobile width. Fails on any runtime error.
// It does not check pixels: drawing is mocked. Prints a few numbers that a data change should move.
import { JSDOM, VirtualConsole, ResourceLoader } from 'jsdom';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', e => errors.push('jsdom: ' + (e.detail?.stack || e.message)));
vc.on('error', (...a) => errors.push('console.error: ' + a.join(' ')));

function canvasMock(window) {
  const noop = () => {};
  const grad = { addColorStop: noop };
  const ctx = new Proxy({}, {
    get(t, k) {
      if (k in t) return t[k];
      if (k === 'measureText') return s => ({ width: String(s).length * 6, actualBoundingBoxAscent: 8, actualBoundingBoxDescent: 2 });
      if (k === 'getImageData') return (x, y, w, h) => ({ data: new Uint8ClampedArray(Math.max(1, w * h * 4)), width: w, height: h });
      if (k === 'createImageData') return (w, h) => ({ data: new Uint8ClampedArray(Math.max(1, w * h * 4)), width: w, height: h });
      if (/^create(Linear|Radial|Conic)Gradient$/.test(k)) return () => grad;
      if (k === 'createPattern') return () => ({ setTransform: noop });
      if (k === 'getTransform') return () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 });
      if (k === 'isPointInPath' || k === 'isPointInStroke') return () => false;
      if (k === 'getLineDash') return () => [];
      if (k === 'canvas') return t.__canvas;
      return noop;
    },
    set(t, k, v) { t[k] = v; return true; }
  });
  window.HTMLCanvasElement.prototype.getContext = function () { ctx.__canvas = this; return ctx; };
  window.HTMLCanvasElement.prototype.toDataURL = () => 'data:,';
  window.Path2D = class { constructor() {} moveTo() {} lineTo() {} closePath() {} arc() {} rect() {} bezierCurveTo() {} quadraticCurveTo() {} addPath() {} ellipse() {} };
}

class Loader extends ResourceLoader {
  fetch(url, opts) {
    if (url.endsWith('app.js')) return Promise.resolve(readFileSync(join(dist, 'app.js')));
    return Promise.resolve(Buffer.from(''));
  }
}

async function run(width) {
  const html = readFileSync(join(dist, 'index.html'), 'utf8');
  const dom = new JSDOM(html, {
    url: 'https://atlas.local/index.html', runScripts: 'dangerously', resources: new Loader(), pretendToBeVisual: true, virtualConsole: vc,
    beforeParse(w) {
      canvasMock(w);
      Object.defineProperty(w, 'innerWidth', { value: width, configurable: true });
      Object.defineProperty(w, 'innerHeight', { value: width < 600 ? 844 : 900, configurable: true });
      w.devicePixelRatio = 1;
      w.matchMedia = q => ({ matches: width < 760 && /max-width/.test(q), media: q, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
      w.fetch = async u => { const t = readFileSync(join(dist, String(u).split('/').pop()), 'utf8'); return { ok: true, text: async () => t, json: async () => JSON.parse(t) }; };
      w.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
      w.IntersectionObserver = class { observe() {} unobserve() {} disconnect() {} };
      if (!w.document.fonts) Object.defineProperty(w.document, 'fonts', { value: { ready: Promise.resolve(), load: () => Promise.resolve([]), check: () => true, addEventListener() {} } });
      w.requestAnimationFrame = cb => setTimeout(() => { if (!w.__closed) cb(w.performance.now()); }, 4);
      w.cancelAnimationFrame = id => clearTimeout(id);
      w.HTMLElement.prototype.scrollIntoView = function () {};
      w.HTMLElement.prototype.getBoundingClientRect = function () { return { x: 0, y: 0, left: 0, top: 0, right: width, bottom: 800, width, height: 800 }; };
    }
  });
  const w = dom.window;
  for (let i = 0; i < 600 && !w.__T; i++) await new Promise(r => setTimeout(r, 50));
  if (!w.__T) { errors.push(`[${width}] app never booted (__T missing)`); return null; }
  await new Promise(r => setTimeout(r, 200));
  const T = w.__T;
  const q = sel => w.document.querySelector(sel);
  const sl = ms => new Promise(r => setTimeout(r, ms));
  const out = { hoods: [], roads: [] };
  T.closeCard(); T.setMode('score'); T.setLens(null); if (T.setTab) T.setTab('area');
  for (const H of T.HOODS) { T.selectHood(H.i); await sl(40); const p = q('#mbody .hp-txt'); out.hoods.push({ name: H.name, txt: p ? p.textContent : '' }); }
  T.selectHood(-1);
  for (const r of T.ROADS) { T.openRoad(r.i); await sl(30); const c = q('#card'); out.roads.push({ name: r.name || (T.PROF && T.PROF.name), txt: c ? c.textContent : '' }); }
  T.closeCard(); const errBeforeClose = errors.length; w.__closed = true; await sl(50); errors.length = Math.min(errors.length, errBeforeClose); w.close();
  return out;
}
const out = await run(1440);
const fails = [], warn = [];
const lead = t => t.split('למה?')[0];
const bad = /(^|[\s,:ו])(\d{3,5})(?=\s*(מ(צפון|דרום|מזרח|מערב)|מפריד|מנתק|,|\.|$))|[א-ת](?!100\b)\d{4}\b|NaN|undefined|כביש בלי שם/;
for (const h of out.hoods) {
  if (bad.test(h.txt)) fails.push('code/garbled name or bad value in ' + h.name + ': ' + (h.txt.match(bad) || [''])[0]);
  const fut = h.txt.split('מה צפוי')[1];
  if (fut && !/2031|בהיתר|רק״ל|קו ה|יתוכנן|מתוכנן|ייבנ|צפוי/.test(fut.split('למה?')[0])) warn.push('"מה צפוי" is not about the future in ' + h.name);
}
for (const r of out.roads) {
  if (bad.test(r.txt)) fails.push('code/garbled name or bad value in ' + r.name + ': ' + (r.txt.match(bad) || [''])[0]);
  const m = r.txt.match(/מתוך 100(.*?)למה\?/); if (m && /\d/.test(m[1].replace(/2031/g, ''))) warn.push('figure in the lead of ' + r.name);
}
const op = new Map();
for (const h of out.hoods) for (const s of h.txt.split(/(?<=[.?!])/)) { const k = s.trim().split(/\s+/).slice(0, 4).join(' '); if (k.length > 8 && k !== 'למה?') op.set(k, (op.get(k) || 0) + 1); }
for (const [k, n] of op) if (n > out.hoods.length * 0.15) warn.push(`opener repeated in ${n}/${out.hoods.length} profiles: "${k}"`);
(await import('node:fs')).writeFileSync('/tmp/text-qa.json', JSON.stringify(out));
console.log(warn.map(x => 'warn ' + x).join('\n'));
console.log(fails.map(x => 'FAIL ' + x).join('\n'));
console.log(`text-qa: ${out.hoods.length} profiles, ${out.roads.length} street cards, ${fails.length} fail(s), ${warn.length} warning(s)`);
if (errors.length) console.log('runtime errors:\n' + errors.slice(0, 10).join('\n'));
process.exit(fails.length || errors.length ? 1 : 0);
