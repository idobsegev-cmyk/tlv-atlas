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
      w.HTMLElement.prototype.scrollIntoView = function () {}; w.HTMLElement.prototype.scrollTo = function () {};
      w.HTMLElement.prototype.getBoundingClientRect = function () { return { x: 0, y: 0, left: 0, top: 0, right: width, bottom: 800, width, height: 800 }; };
    }
  });
  const w = dom.window;
  for (let i = 0; i < 600 && !w.__T; i++) await new Promise(r => setTimeout(r, 50));
  if (!w.__T) { errors.push(`[${width}] app never booted (__T missing)`); return null; }
  await new Promise(r => setTimeout(r, 200));
  const T = w.__T, sleep = ms => new Promise(r => setTimeout(r, ms)), until = async (f, ms = 3000) => { for (const end = Date.now() + ms; Date.now() < end;) { if (f()) return true; await sleep(30); } return false; }, only = process.env.ONLY ? new RegExp(process.env.ONLY) : null, step = async (name, fn) => {
    if (only && !only.test(name)) return; /* ONLY='criteria' npm run smoke: one step while working on it */
    const before = errors.length;
    const t0 = Date.now();
    try { await fn(); await sleep(30); } catch (e) { errors.push(`[${width}] ${name}: ${e.stack || e}`); }
    /* a long step leaves a queue of timers and animations behind it; the next one starts when the page keeps time again */
    if (Date.now() - t0 > 4000) for (let ok = 0, end = Date.now() + 15000; ok < 4 && Date.now() < end;) { const t = Date.now(); await sleep(40); ok = Date.now() - t < 80 ? ok + 1 : 0; }
    console.log(`[${width}] ${errors.length > before ? 'FAIL' : 'ok  '} ${name}`);
  };
  const find = name => { const i = T.SNAMES.findIndex(s => s === name); return i >= 0 ? i : T.SNAMES.findIndex(s => s.includes(name)); };
  await step('default view', () => {});
  await step('neighbourhood', () => T.selectHood(Math.min(5, T.HOODS.length - 1)));
  for (const st of ['דיזנגוף', 'אבן גבירול', 'לוי אשכול']) await step('street ' + st, () => { const i = find(st); if (i < 0) throw new Error('street not found: ' + st); T.openStreet(i); });
  await step('segment card', () => T.segmentCard(1000));
  await step('station card', () => T.stationCard(0));
  await step('destination card', () => T.destCard(0));
  for (const l of [null, 'walk', 'bike', 'transit']) await step('lens ' + (l || 'combined'), () => T.setLens(l));
  for (const l of ['walk', 'transit']) {
    await step(`segment card, ${l} lens`, () => { T.setLens(l); T.segmentCard(2000); });
    await step(`street card, ${l} lens, every criterion`, async () => {
      T.openStreet(find('אבן גבירול')); await new Promise(r => setTimeout(r, 30));
      const cks = [...w.document.querySelectorAll('#card [data-ck]')]; console.log(`    criteria clicked: ${cks.map(c => c.dataset.ck).join(' ')}`);
      for (const el of cks) { el.click(); await new Promise(r => setTimeout(r, 10)); el.click(); }
    });
  }
  await step('lens combined', () => T.setLens(null));
  await step('2031 on', () => T.setFuture(true));
  await step('street in 2031', () => T.openStreet(find('אבן גבירול')));
  await step('2031 off', () => T.setFuture(false));
  for (const m of ['score', 'walk', 'bike', 'bus', 'rail', 'shade', 'car']) await step('mode ' + m, () => T.setMode(m));
  // section 20: bike views, neighbourhood-connection stage, curb row, neighbourhood fixes
  const q = sel => w.document.querySelector(sel), has = (sel, txt) => { const el = q(sel); if (!el || !el.textContent.includes(txt)) throw new Error(`missing "${txt}" in ${sel}`); };
  await step('bike views and connections', async () => {
    T.setMode('bike'); if (T.setTab) T.setTab('area'); await new Promise(r => setTimeout(r, 30));
    for (const v of ['0', '1', 's']) { const b = q(`#mbody [data-bnet="${v}"]`); if (!b) throw new Error('bike view button ' + v); b.click(); await new Promise(r => setTimeout(r, 20)); }
    const t = q('#t-nbr'); if (!t) throw new Error('no connections toggle'); if (!t.checked) { t.click(); await new Promise(r => setTimeout(r, 30)); }
    has('#mbody', 'חיבורי שכונה לאופניים'); has('#legend', 'ציון אופניים');
  });
  await step('connection cards', () => { if (!T.NBCAND.length || !T.NWCAND.length) throw new Error('no connections in data');
    T.nbrCard('nbcand', 0); has('#card', 'חיבור שכונה לאופניים'); has('#card', 'תושבים'); T.nbrCard('nwcand', 0); has('#card', 'חיבור שכונה להליכה'); has('#card', 'נעימים להליכה');
    const src = T.NWCAND.findIndex(k => k.nsrc); if (src >= 0) { T.nbrCard('nwcand', src); has('#card', 'הרעש מגיע מ'); } });
  await step('a street in a list opens its card, a card in a card leads back', async () => {
    T.closeCard(); T.setMode('score'); if (T.setTab) T.setTab('area'); await new Promise(r => setTimeout(r, 60));
    const row = q('#mbody .srank button[data-s]'); if (!row) throw new Error('no street list'); row.click(); await new Promise(r => setTimeout(r, 40));
    if (T.S.ent.t !== 'road') throw new Error('opened ' + T.S.ent.t); if (!q('#card .ax-b')) throw new Error('no claims in the street card'); const first = q('#card .ch h3').textContent;
    q('#card .ch').dispatchEvent(new w.Event('pointerdown', { bubbles: true })); T.stationCard(3); if (!q('.navb')) throw new Error('no way back'); q('.navb').click(); await new Promise(r => setTimeout(r, 40));
    if (q('#card .ch h3').textContent !== first) throw new Error('back led to ' + q('#card .ch h3').textContent);
  });
  await step('curb row on a one-way street', () => { T.setMode('bike'); T.segmentCard(T.NBCAND.find(k => ['contraflow', 'contraflow_park', 'contraflow_check'].includes(k.kind)).ed[0]); has('#card', 'נגד כיוון התנועה'); });
  await step('neighbourhood fixes', async () => { T.closeCard(); T.setMode('score'); T.selectHood(T.NBCAND[0].hood); await new Promise(r => setTimeout(r, 400)); if (T.setTab) T.setTab('area'); has('#mbody', 'מה יתקן כאן'); T.selectHood(-1); });
  await step('street fixes include connections', async () => { T.openStreet(T.ES[T.NBCAND[0].ed[0]]); await new Promise(r => setTimeout(r, 60)); has('#card', 'הוספת נתיב אופניים נגד כיוון התנועה'); const b = q('#card .fx-it[data-fix]'); if (!b) throw new Error('no fix item'); b.click(); await new Promise(r => setTimeout(r, 60)); has('#card', 'היום'); await new Promise(r => setTimeout(r, 900)); });
  await step('walk lens connections', async () => { T.closeCard(); T.setMode('score'); T.setLens('walk'); if (T.setTab) T.setTab('area'); else q('#ptabs [data-tab="area"]').click(); await new Promise(r => setTimeout(r, 300)); const t = q('#t-nwk'); if (!t) throw new Error('no walk toggle'); t.click(); await new Promise(r => setTimeout(r, 30)); T.setLens(null); });
  await step('walk along a street', async () => { T.__v0 = { ...T.V }; const r = T.ROADS[0]; T.openRoad(r.i); await new Promise(r => setTimeout(r, 80)); const b = q('#card .wk-open'); if (!b) throw new Error('no walk button'); b.click(); await new Promise(r => setTimeout(r, 60)); has('#drawer', 'בלוק'); const n = q('#wk-next'); if (n) n.click(); await new Promise(r => setTimeout(r, 30)); T.closeCard(); });
  await step('walk along a street, and the 3D overlay', async () => { const r = T.ROADS[0]; T.openRoad(r.i); await new Promise(r => setTimeout(r, 80));
    q('#card .wk-open').click(); await new Promise(r => setTimeout(r, 80)); if (!q('#drawer .wk')) throw new Error('walk drawer missing');
    /* no WebGL in jsdom: the drawer keeps the section; the 3D view itself is checked in a real browser */
    if (!q('#drawer .xsec')) throw new Error('section missing without WebGL'); const n = q('#wk-next'); if (n) n.click(); await new Promise(r => setTimeout(r, 30));
    /* the overlay over the 3D street, fed the walker's state by hand: a junction with a named cross street, and a turn into it */
    const box = w.document.createElement('div'); box.className = 'w3 live'; q('#map').appendChild(box); let turned = false;
    for (const rr of T.ROADS.slice(0, 40)) { if (turned) break; const W = T.WSTREET.build(rr); const J = (W.J || []).filter(j => j.name && !j.path && j.s > 40 && j.s < W.len - 40);
      for (const j of J) { if (turned) break; for (const dir of [1, -1]) { T.EYE.extAttach(box, rr, W, 'walk'); const s = j.s - dir * 25, P = W.pos(s, 0); T.EYE.extMove({ s, x: P[0], y: P[1], dir, ride: false });
          const t = box.querySelector('#eyej .ej-t'); if (!t) continue; if (!box.querySelector('#eyej .ej-b')) throw new Error('junction name missing'); if (/NaN|undefined/.test(box.textContent)) throw new Error('bad value in the overlay');
          const nm = t.querySelector('b').textContent; t.click(); await new Promise(r => setTimeout(r, 60)); if (!T.PROF || T.PROF.name !== nm) throw new Error('turn did not open ' + nm + ' (now ' + (T.PROF && T.PROF.name) + ')'); turned = true; break; } } }
    T.EYE.extDetach(); box.remove(); if (!turned) throw new Error('no junction to turn at in the first streets');
    T.closeCard(); if (q('#drawer.on')) throw new Error('drawer stayed after close'); });
  await step('stories', async () => { const t = q('#ptabs [data-tab="story"]'); if (!t) throw new Error('no stories tab'); t.click(); await new Promise(r => setTimeout(r, 30)); const c = q('#stbody .st-card'); if (!c) throw new Error('no story list'); for (const k of [0, 1, 2, 3, 4, 5, 6]) { const s = q('#stbody .st-card[data-s="' + k + '"]') || q('#st-back'); if (q('#st-back')) q('#st-back').click(); q('#stbody .st-card[data-s="' + k + '"]').click(); await new Promise(r => setTimeout(r, 30)); has('#stbody', '/'); } q('#ptabs [data-tab="area"]').click(); await new Promise(r => setTimeout(r, 30)); if (T.S.future) throw new Error('story left 2031 on');  await new Promise(r => setTimeout(r, 900)); Object.assign(T.V, T.__v0); });
  await step('segment cards lead with the active layer', () => {
    T.closeCard(); T.setMode('walk'); T.segmentCard(1000); has('#card', 'זמן הליכה');
    T.setMode('rail'); T.segmentCard(1000); has('#card', 'הליכה לתחנת');
    T.setMode('build'); T.segmentCard(1000); has('#card', 'בנייה ותכנון');
    T.setMode('bike'); T.segmentCard(T.NBCAND[0].ed[0]); has('#card', 'המקטע הזה בהצעה');
    T.setMode('score'); T.closeCard();
  });
  await step('claims: every neighbourhood, the city, the main streets; each one on the map', async () => {
    T.closeCard(); T.setMode('score'); T.setLens(null); const bad = t => /NaN|undefined|null|Infinity|\*\*|\$\{/.test(t); let n = 0;
    const look = (L, who) => { if (L.length < 1) throw new Error('no claims for ' + who); for (const c of L) { n++; const txt = c.t + ' ' + T.ARG.rich(c.p) + ' ' + (c.v || ''); if (bad(txt)) throw new Error('bad value in a claim of ' + who + ': ' + c.k + ' ' + c.t + ' | ' + c.p); const m = c.m && c.m(); if (m) T.ARG.show(m, true); if (T.S.arg) T.ARG.draw(w.document.querySelector('#cv').getContext('2d')); if (c.fix) c.fix(); } };
    for (const fut of [false, true]) { T.setFuture(fut); T.HOODS.forEach((h, i) => look(T.ARG.hoodClaims(i), h.name)); look(T.ARG.cityClaims(), 'the city'); for (const r of T.ROADS) look(T.ARG.streetClaims(r), r.name); }
    T.setFuture(false); T.ARG.drop(); console.log(`    claims read: ${n}`);
  });
  await step('claims in the panel: a press opens the chapter and lights the map, leaving puts it out', async () => {
    T.selectHood(T.HOODS.findIndex(h => h.name === 'פלורנטין')); await new Promise(r => setTimeout(r, 60)); const b = q('#mbody .ax-b[data-i="1"]'); if (!b) throw new Error('no claims list'); b.click(); await new Promise(r => setTimeout(r, 40));
    if (!T.S.arg || !q('#mbody .ax-c.on')) throw new Error('claim did not open'); T.selectHood(-1); await new Promise(r => setTimeout(r, 60)); if (T.ARG.live()) throw new Error('claim stayed on the map');
  });
  // section 29: chains and gateways, walking and cycling
  await step('neighbourhood profile in words, with links to the map', async () => {
    T.closeCard(); T.setMode('score'); T.setLens(null); if (T.setTab) T.setTab('area');
    for (const nm of ['פלורנטין', 'רמת-אביב', 'אוניברסיטת', 'נמל תל']) {
      const H = T.HOODS.find(h => h.name.includes(nm)); T.selectHood(H.i); await new Promise(r => setTimeout(r, 60));
      const p = q('#mbody .hp-txt'); if (!p || p.textContent.length < 30) throw new Error('no profile text for ' + nm);
      if (/NaN|undefined|null/.test(p.textContent)) throw new Error('bad value in profile of ' + nm + ': ' + p.textContent.slice(0, 200));
      const a = q('#mbody .hp-txt a.ml, #mbody .ax a.ml'); if (!a) throw new Error('no links in the profile of ' + nm); a.click(); await new Promise(r => setTimeout(r, 30)); if (T.S.ent && T.S.ent.t) { T.closeCard(); T.selectHood(H.i); }
    }
    T.setFuture(true); await new Promise(r => setTimeout(r, 60)); if (!q('#mbody .hp-txt')) throw new Error('no profile in 2031'); T.setFuture(false);
    T.selectHood(-1);
  });
  await step('chains and gateways', async () => {
    T.closeCard(); for (let k = 0; k < 12; k++) { const g = T.GATES.filter(x => x.mode === 'walk')[k]; Object.assign(T.V, { cx: g.mx, cy: g.my, s: 0.25 }); T.setMode('score'); T.setMode('walk'); if (T.setTab) T.setTab('area'); else q('#ptabs [data-tab="area"]').click(); await sleep(40); await until(() => T.AREA && T.AREA.f(g.mx, g.my)); await sleep(60);
      const wn = q('#mbody [data-wn="1"]'); if (!wn) throw new Error('no walking-environments button'); wn.click(); if (await until(() => /מעברים בין רצפים/.test(q('#mbody').textContent), 400)) break; }
    has('#mbody', 'מעברים בין רצפים'); has('#legend', 'מעבר בין רצפים');
    const row = q('#mbody [data-gate]'); if (!row) throw new Error('no gateway row'); row.click(); await new Promise(r => setTimeout(r, 40));
    if (T.S.ent.t !== 'gate') throw new Error('opened ' + T.S.ent.t); has('#card', 'ציון המעבר');
const pr = T.GATES.find(g => g.mode === 'bike' && g.fix.some(id => !/pair/.test(id))); T.gateCard(pr.i); if (!q('#card .ax-f') && !q('#card [data-fix]')) throw new Error('no proposal in the gateway card');
    for (const g of T.GATES) for (const c of g.cross) if (!/^(signal|zebra|none)$/.test(c[7]) || (c[7] === 'signal') !== !!c[1]) throw new Error('how is ' + c[0] + ' crossed at gateway ' + g.i + '?');
    const ch = q('#card [data-gch]'); if (ch) { ch.click(); await new Promise(r => setTimeout(r, 30)); if (T.S.ent.t !== 'gchain') throw new Error('chain card ' + T.S.ent.t); }
    let b1; for (let k = 0; k < 12; k++) { const g = T.GATES.filter(x => x.mode === 'bike')[k]; Object.assign(T.V, { cx: g.mx, cy: g.my, s: 0.25 }); T.setMode('score'); T.setMode('bike'); await sleep(40); await until(() => T.AREA && T.AREA.f(g.mx, g.my)); await sleep(60); b1 = q('#mbody [data-bnet="1"]'); if (!b1) throw new Error('no bike network button'); b1.click(); await new Promise(r => setTimeout(r, 60)); if (/מעברים בין רצפים/.test(q('#mbody').textContent)) break; } await new Promise(r => setTimeout(r, 40));
    has('#mbody', 'מעברים בין רצפים'); const bg = T.GATES.find(g => g.mode === 'bike'); T.gateCard(bg.i); has('#card', 'באופניים');
    T.closeCard(); T.setMode('score');
  });
  await step('claims of places: stations, gardens, destinations, gateways, networks, rides, proposals', async () => {
    const bad = /NaN|undefined|Infinity|null|\[object/; let n = 0;
    const read = (what) => { const t = q('#card').textContent; const m = bad.exec(t); if (m) throw new Error(what + ': ' + m[0] + ' … ' + t.slice(Math.max(0, m.index - 60), m.index + 40)); const b = w.document.querySelectorAll('#card .ax-b'); n += b.length; if (b.length) { b[b.length - 1].click(); if (!T.S.arg) throw new Error(what + ': nothing on the map'); } };
    for (const f of [false, true]) { T.setFuture(f);
      for (let i = 0; i < T.P.rail_future.n.length; i += 7) { T.stationCard(i); read('station ' + i); }
      for (let i = 0; i < T.GARDENS.length; i += 41) { T.gardenCard(i); read('garden ' + i); }
      for (let i = 0; i < T.DEST.length; i += 6) { T.destCard(i); read('dest ' + i); } }
    T.setFuture(false);
    for (const g of T.GATES) { T.gateCard(g.i); read('gate ' + g.i); }
    for (const k of ['bnw', 'wnw']) for (let i = 0; i < T.nwList(k === 'bnw' ? 'bike' : 'walk').length; i++) { T.nwCard(k, i); read(k + i); }
    for (let i = 0; i < T.netList('bike').length; i++) { T.netCard('bnet', i); read('ride ' + i); }
    for (let i = 0; i < T.XCAND.length; i++) { T.crossCard(i); read('crossing ' + i); }
    for (let i = 0; i < T.BCAND.length; i++) { T.bikeCandCard(i); read('link ' + i); }
    for (let i = 0; i < T.CAND.length; i++) { T.candCard(i); read('bus lane ' + i); }
    for (const k of ['nbcand', 'nwcand']) for (let i = 0; i < (k === 'nbcand' ? T.NBCAND : T.NWCAND).length; i += 3) { T.nbrCard(k, i); read(k + ' ' + i); }
    for (let i = 0; i < T.dbg.BUSSTOPS.n.length; i += 101) { T.stopCard(i); read('stop ' + i); }
    for (const [x, y] of [[100, -400], [-2600, -4700], [3600, 3300], [1300, 6100], [2300, -4500], [-1700, -2500]]) for (const f of [0, 1]) { T.setFuture(!!f); T.setOrigin(x, y); read('point ' + x + ',' + y); T.clearOrigin && T.clearOrigin(); }
    T.setFuture(false);
    if (n < 300) throw new Error('only ' + n + ' claims'); console.log('    claims of places read:', n);
  });
  await step('street texts: a line for every lens, and a bike path written and drawn only where the city has one', async () => {
    let n = 0, drawn = 0;
    for (let i = 0; i < T.SNAMES.length; i += 3) {
      const r = T.streetProfile(i); if (!r || r.len < 150) continue; n++;
      const L = r.edges.reduce((s, e) => s + T.EW[e], 0), b = r.edges.reduce((s, e) => s + (T.EBK[e] ? T.EW[e] : 0), 0) / L;
      const F = T.NARR.of(r);
      for (const k of ['walk', 'bike', 'transit']) { const t = T.NARR.lensLine(F, k); if (!t || /65,0|NaN|undefined| \*|-\*|ו\d{3,} חוצ/.test(t)) throw new Error(r.name + ' ' + k + ': ' + (t || 'empty line')); }
      if (Math.abs(F.bpath - b) > 0.01) throw new Error(r.name + ': path share ' + F.bpath + ' for ' + b);
      if (b < 0.01) {
        const t = T.NARR.bikeBit(F).t; if (/^שביל|השביל/.test(t)) throw new Error(r.name + ' has no path: ' + t);
        if (n % 9 === 0) for (const q of T.SEC.blocks(r)) { drawn++; const m = T.SEC.model(r, q); if (m.bike || m.st.some(x => x.k === 'bike' || x.bike)) throw new Error(r.name + ': a path drawn where there is none'); }
      }
    }
    console.log('    streets checked:', n, '· blocks drawn:', drawn);
  });
  await step('criteria of a street: every detail opens, one strip each, no broken numbers, future stations only in 2031', async () => {
    for (const nm of ['דיזנגוף', 'אלנבי', 'לוי אשכול', 'נחלת בנימין', 'שינקין']) for (const fut of [0, 1]) {
      T.setFuture(fut); T.openStreet(T.SNAMES.indexOf(nm)); await sleep(60);
      for (const lens of ['walk', 'bike', 'transit']) {
        if (T.S.lens !== lens) T.setLens(lens);
        T.openStreet(T.SNAMES.indexOf(nm)); await sleep(40);
        const rows = [...w.document.querySelectorAll('#card .cr.click[data-ck]')]; if (rows.length < 4) throw new Error(nm + ' ' + lens + ': ' + rows.length + ' rows');
        for (const k of rows.map(x => x.dataset.ck)) {
          w.document.querySelector('#card .cr.click[data-ck="' + k + '"]').click(); const d = w.document.querySelector('#cdet'), t = d.textContent;
          if (d.hidden || !t) throw new Error(nm + ' ' + k + ': empty'); if (/NaN|undefined|null|Infinity/.test(t)) throw new Error(nm + ' ' + k + ': ' + t.slice(0, 200));
          if (!d.querySelector('.stp') && !/לא נבדק/.test(t)) throw new Error(nm + ' ' + k + ': no strip'); if (!d.querySelector('details.srcs')) throw new Error(nm + ' ' + k + ': no method');
          if (!fut) for (const b of d.querySelectorAll('[data-st]')) if (T.FST.has(+b.dataset.st)) throw new Error(nm + ' ' + k + ': a 2031 station today');
          const sv = d.querySelector('svg.strip'); if (sv) { sv.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true })); if (d.querySelector('.at').hidden) throw new Error(nm + ' ' + k + ': the strip does not answer'); }
          w.document.querySelector('#card .cr.click[data-ck="' + k + '"]').click(); if (!d.hidden) throw new Error(nm + ' ' + k + ': does not close');
        }
      }
      T.setLens(T.S.lens); await sleep(20);
    }
    T.setFuture(0); T.closeCard();
  });
  await step('2031 rankings: every street against itself, so nothing falls', async () => {
    let n = 0; T.closeCard(); T.setFuture(1);
    for (const nm of ['יד אליהו', 'פלורנטין', 'בבלי', 'נוה שאנן', 'הצפון הישן – החלק הדרומי']) for (const lens of [null, 'bike', 'transit']) {
      if (T.S.lens !== lens) T.setLens(lens || T.S.lens); T.selectHood(T.HOODS.findIndex(h => h.name === nm)); await sleep(30);
      const rows = [...w.document.querySelectorAll('#mbody .srank button[data-s] .dl')]; n += rows.length;
      const bad = rows.find(x => x.classList.contains('dn')); if (bad) throw new Error(nm + ' ' + lens + ': ' + bad.closest('button').textContent);
    }
    if (n < 40) throw new Error('only ' + n + ' deltas read'); if (T.S.lens) T.setLens(T.S.lens); T.selectHood(-1); T.setFuture(0);
  });
  await step('grounds: every chapter of a card has a drawing of its own, and so has every scene in its list', async () => {
    let n = 0; const look = (root, nm) => { const g = [...root.querySelectorAll('.ax-cs>.ax-c>.cg')].map(x => x.className), z = [...root.querySelectorAll('.ax-b .axb-g')].map(x => x.innerHTML); if (!g.length) { if (root.querySelector('.pk .pk-h')) { if (/NaN|undefined/.test(root.innerHTML)) throw new Error(nm + ': NaN in the park score'); return; } throw new Error(nm + ': no chapters'); }
      if (new Set(g).size !== g.length) throw new Error(nm + ': two chapters share ' + g.find((q, i) => g.indexOf(q) !== i)); if (new Set(z).size !== z.length) throw new Error(nm + ': two scenes alike'); if (/NaN|undefined/.test(root.innerHTML)) throw new Error(nm + ': NaN'); n += g.length; };
    for (let h = 0; h < T.HOODS.length; h += 2) { T.closeCard(); T.selectHood(h); await sleep(5); look(w.document.querySelector('#mbody'), T.HOODS[h].name); if (!w.document.querySelector('#mbody .gsky')) throw new Error(T.HOODS[h].name + ': no skyline'); }
    T.selectHood(-1); for (const nm of ['דיזנגוף', 'אצ״ל', 'דרך בגין', 'לוינסקי', 'נורדאו', 'איינשטיין', 'ביאליק']) { const i = T.SNAMES.indexOf(nm); if (i < 0) continue; const L = T.ARG.streetClaims(T.streetProfile(i)); const d = w.document.createElement('div'); d.innerHTML = T.ARG.html('t' + i, L); look(d, nm); }
    console.log('    chapters read: ' + n); T.closeCard();
  });
  // section 31: which way the traffic runs, for bicycles only
  await step('riding with the traffic: junctions, streets and ways', async () => {
    const id = n => T.SNAMES.indexOf(n), G = T.RIDE;
    const at = (n, x, y, ux, uy) => G.rideWay(Array.from(G.streetEdges(id(n))), x, y, ux, uy);
    // Carlebach runs north-west to Ibn Gabirol, Yehuda HaLevi runs south-west from it
    if (at('קרליבך', 32, -1594, 0.68, -0.73) !== -1 || at('קרליבך', 32, -1594, -0.68, 0.73) !== 1) throw new Error('Carlebach');
    if (at('יהודה הלוי', -20, -1625, -0.5, -0.87) !== 1 || at('יהודה הלוי', -20, -1625, 0.5, 0.87) !== -1) throw new Error('Yehuda HaLevi');
    const W = T.RANKS.routes('walk'), B = T.RANKS.routes('bike'); if (!(W.off > 0 && B.off > 0 && W.length > 60 && B.length > 100)) throw new Error('ways ' + [W.length, W.off, B.length, B.off]);
    for (const o of B) { let v = o.from; for (const e of o.ed.slice().reverse()) { if (!G.rideOut(e, v)) throw new Error('against the traffic: ' + o.n); v = G.E[2 * e] === v ? G.E[2 * e + 1] : G.E[2 * e]; } }
    console.log('    ways: walk ' + W.length + ' + ' + W.off + ' not ranked, bike ' + B.length + ' + ' + B.off);
  });
  // section 32: the ways that are not streets
  await step('ways that are not streets: in every map view, with a name, a hover text and a card', async () => {
    const W = T.WAYS, D = W.D, n = D.k.length, j = D.n.indexOf('גשר יהודית (יצחק נבון)'); if (n < 400 || j < 0 || D.k[j] !== 3) throw new Error('ways ' + n);
    for (const l of [null, 'walk', 'bike', 'transit']) { T.setMode('score', true); T.setLens(l); await sleep(20); const g = w.document.querySelector('#legend').textContent; if (!/שביל בלי מכוניות, צבוע לפי ציון/.test(g)) throw new Error('legend ' + l); }
    T.setLens(null); const s = W.saves(j); if (!(s && s.net > 1000 && s.way < 200)) throw new Error('Yehudit bridge ' + JSON.stringify(s));
    let seen = 0; for (let i = 0; i < n; i++) { const t = W.label(i).join(' '); if (/undefined|NaN|null/.test(t)) throw new Error(t); if (D.k[i] === 1 && i % 25 || D.k[i] === 5 && i % 6) continue; W.card(i); const h = w.document.querySelector('#card').textContent; if (/undefined|NaN|null/.test(h) || !h.includes(W.name(i))) throw new Error('card ' + i + ' ' + h.slice(0, 200)); seen++; }
    T.closeCard(); console.log('    ways ' + n + ', cards opened: ' + seen);
  });
  await step('ways without cars: what is good, weak and to mend on every card, and the city list', async () => {
    const PM = T.PATHMAP; let fixes = 0; for (let i = 0; i < T.PATHS.list.length; i++) { const p = T.PATHS.list[i], r = PM.analyse(i); if (p.score != null && !(r.after.score >= p.score)) throw new Error('estimate ' + p.n); if (/undefined|NaN|null/.test(r.good.concat(r.bad, r.fix).map(o => o.t + (o.why || '')).join(' '))) throw new Error('words ' + p.n); fixes += r.fix.length; }
    for (let i = 0; i < T.PATHS.list.length; i += 20) { T.PATHS.card(i); const b = [...w.document.querySelectorAll('#card .pfix [data-pf]')]; if (!b.length) throw new Error('no list ' + i); b.forEach(x => x.click()); }
    T.openEntity({ t: 'paths', i: 0 }); const h = w.document.querySelector('#card'); if (/undefined|NaN|null/.test(h.textContent) || h.querySelectorAll('[data-pm]').length < 12) throw new Error('list'); h.querySelector('[data-pm]').click(); if (!/^#c=path\./.test(w.location.hash)) throw new Error('row ' + w.location.hash);
    T.closeCard(); console.log('    ways ' + T.PATHS.list.length + ', fixes ' + fixes);
  });
  await step('whole ways to walk and ride: every way becomes streets one after the other', async () => {
    const S = T.STROLL, E = T.RIDE.E; let legs = 0;
    for (const o of T.RANKS.routes('walk').filter((_, i) => i % 5 === 0).concat(T.RANKS.routes('bike').filter((_, i) => i % 7 === 0))) {
      const p = S.order(o.ed, o.from), len = p.ed.reduce((s, e) => s + T.EW[e], 0); if (p.nd[0] !== o.from || Math.abs(len - o.len) > 1) throw new Error('order ' + o.n);
      p.ed.forEach((e, i) => { const a = p.nd[i], b = p.nd[i + 1]; if (!((E[2 * e] === a && E[2 * e + 1] === b) || (E[2 * e] === b && E[2 * e + 1] === a))) throw new Error('broken ' + o.n); });
      const L = S.legs(p); if (!L.length || L[0].a !== o.from) throw new Error('legs ' + o.n); L.forEach((l, i) => { if (i && L[i - 1].r === l.r) throw new Error('one street twice in a row ' + o.n); }); legs += L.length;
    }
    console.log('    streets in the sampled ways: ' + legs);
  });
  await step('known places have a drawing, and its mark goes with the title', async () => {
    const A = T.ART, has = { DN: T.DEST.map(d => d.n), PN: T.PLACES.map(p => p.n), GN: T.GARDENS.map(g => g.n), SN: [...T.P.rail_future.n], WN: [...T.WAYS.D.n] };
    for (const [k, l] of Object.entries(has)) for (const [n, key] of Object.entries(A.names[k])) { if (!l.includes(n)) throw new Error('no such name in the data: ' + n); if (!A.D[key]) throw new Error('no drawing ' + key); }
    for (const d of T.DEST) if (!A.names.DN[d.n]) throw new Error('a destination without a drawing: ' + d.n);
    for (const k of A.keys()) { const h = A.html(k) + A.mark(k); if (/NaN|undefined/.test(h)) throw new Error('bad drawing ' + k); }
    T.destCard(0); if (!q('#card .ch.gl-art .pa svg')) throw new Error('no picture at the head'); await new Promise(r => setTimeout(r, 30)); if (!q('#cbar .cb-m svg')) throw new Error('no mark in the folded head');
    T.placeCard(T.PLACES.findIndex(p => !A.names.PN[p.n])); await new Promise(r => setTimeout(r, 30)); if (q('#card .gl-art') || !q('#cbar .cb-m').hidden) throw new Error('a picture where there is none');
    let river = 0, road = 0; T.WAYS.D.k.forEach((k, i) => { const a = A.of({ t: 'way', i }); if (a === 'brriver') river++; if (a === 'brroad') road++; if (a && k !== 2 && k !== 3) throw new Error('a path drawn as a bridge'); });
    console.log('    drawings ' + A.keys().length + ', plain bridges over water ' + river + ', over a road ' + road);
  });
  await step('lists: every subject from every end, on the map as well, and a street opened from a list leads back', async () => {
    let n = 0; T.closeCard(); T.setTab('lists'); await sleep(20); const B = () => w.document.querySelector('#rkbody'), heads = [...B().querySelectorAll('[data-l]')].map(b => b.dataset.l + b.dataset.end); if (heads.length !== T.RANKS.T.reduce((s, t) => s + t.ends.length, 0)) throw new Error('index: ' + heads.length);
    T.RANKS.stations(true);
    for (const t of T.RANKS.T) for (let i = 0; i < t.ends.length; i++) for (const lv of t.rt || t.sn ? ['st'] : ['st', 'hd']) {
      T.RANKS.open(t.id, i, null, lv); await sleep(5); const rows = [...B().querySelectorAll('.rk-l>.rb')], k = t.id + i + lv; if (rows.length < (t.id === 'stn' ? 2 : 5)) throw new Error(k + ': ' + rows.length + ' rows'); /* since section 43 only a few stations lie behind a road that is hard to cross */ if (/NaN|undefined|Infinity/.test(B().textContent)) throw new Error(k + ': ' + B().textContent.slice(0, 200));
      if (!T.S.arg || T.S.arg.key !== 'list') throw new Error(k + ': not on the map'); const v = T.RANKS.rows.slice(0, rows.length).map(t.v), up = t.ends[i][1]; if (!t.rt && v.some((x, j) => j && (x - v[j - 1]) * up < -1e-9)) throw new Error(k + ': out of order'); n += rows.length;
    }
    for (const r of T.RANKS.routes('walk').concat(T.RANKS.routes('bike'))) { let c = new Set(); for (const e of r.ed) c.add(e); if (c.size !== r.ed.length || !(r.len > 900 && r.len < 8001)) throw new Error('way ' + r.n); }
    T.RANKS.open('rwalk', 0); B().querySelector('.rk-l>.rb').click(); if (!B().querySelector('.rk-d')) throw new Error('a way does not open');
    T.RANKS.open('quiet', 1); const nm = T.RANKS.rows[0].n; B().querySelector('.rk-l>.rb').click(); await sleep(60); const c = w.document.querySelector('#card'); if (!c.textContent.includes(nm)) throw new Error('street card: ' + nm); const bk = c.querySelector('.navb'); if (!bk || !/חזרה לרשימה/.test(bk.textContent)) throw new Error('no way back'); bk.click(); await sleep(20); if (!B().querySelector('.rk-l')) throw new Error('did not come back');
    T.setTab('area'); if (T.S.arg && T.S.arg.key === 'list') throw new Error('the list stays on the map'); T.closeCard(); const fl = T.HOODS.findIndex(h => h.name === 'פלורנטין'); T.selectHood(fl); await sleep(30); w.document.querySelector('#mbody [data-slist=worst]').click(); if (!B().textContent.includes('פלורנטין')) throw new Error('list of a neighbourhood'); T.selectHood(-1); T.setTab('area'); w.document.querySelector('#mbody [data-slist=all]').click(); if (!B().querySelector('[data-l=quiet]')) throw new Error('index from the city card'); T.setTab('area');
    console.log('    rows of lists read: ' + n);
  });
  await step('the way to a place: found on foot and by bicycle, with what is hard on it, and every station with its line', async () => {
    const W = T.WAYTO, L = T.LINE, st = T.P ? T.P.rail_future : w.__E('P').rail_future, bad = x => /NaN|undefined|Infinity/.test(x), at = n => st.n.indexOf(n);
    const red = L.all(L.seq('אדום')); if (red.length !== 34 || new Set(red.map(z => z.n)).size !== 34) throw new Error('red line: ' + red.length); if (red.filter(z => z.i >= 0).length !== 12) throw new Error('red stations in the city: ' + red.filter(z => z.i >= 0).length);
    for (const l of ['סגול', 'ירוק']) { const q = L.all(L.seq(l)), n = st.l.filter(x => x === l).length; if (q.length !== n || new Set(q.map(z => z.i)).size !== n) throw new Error(l + ': ' + q.length + ' of ' + n); }
    let ways = 0, hard = 0, sc = 0, near = 0; const o = W.at(-300, -900);
    for (let i = 0; i < st.n.length; i += 3) for (const md of ['walk', 'bike']) { const R = W.find(o, W.ofStation(i), md); if (!R) continue; ways++; hard += R.hard.length; if (R.near) near++; const air = Math.hypot(o.x - st.xy[2 * i], o.y - st.xy[2 * i + 1]); if (!(R.len > air * .98 && R.len < 12000)) throw new Error('length ' + st.n[i] + ' ' + R.len + ' ' + air); if (bad(W.words(R)) || bad(W.gain(R))) throw new Error('words ' + st.n[i]); const g = W.scene(R); if (g.bb.some(v => !isFinite(v))) throw new Error('scene ' + st.n[i]); }
    if (ways < 30) throw new Error('ways found: ' + ways);
    for (const [a, b] of [[at('יהודית'), 'crossing at the station'], [at('רידינג'), 'Rokach'], [at('משה דיין'), 'a short cut']]) { const A = W.access(a, 'walk'); if (!(A.pop > 1500) || A.bad > A.pop || !(A.shade >= 0 && A.shade <= 100)) throw new Error(b); const c = L.accessClaims(a); if (!c.length || c.some(q => bad(q.t + q.p + q.v))) throw new Error('claims: ' + b); c.forEach(q => q.m()); sc += c.length; }
    /* Namir station, on the road of its name. Until section 59 this was Allenby, whose roads OSM's lanes per edge showed to be narrower than the street-wide figure */
    if (!W.access(at('נמיר'), 'walk').X.length) throw new Error('Namir: no road that is hard to cross');
    for (const l of [null, 'walk', 'bike', 'transit']) { T.S.lens = l; for (const n of ['יהודית', 'אבן גבירול', 'רכבת ישראל · דרך השלום']) { T.stationCard(at(n)); const c = w.document.querySelector('#card'); if (bad(c.innerHTML)) throw new Error(n + ' ' + l + ': ' + c.innerHTML.match(/.{60}(NaN|undefined|Infinity).{30}/)[0]); } }
    T.S.lens = null; T.stationCard(at('יהודית')); const c = w.document.querySelector('#card'), b = c.querySelector('.xfer [data-st]'); b.click(); const f = c.querySelector('.wt-row .wt'); if (!f) throw new Error('the way does not open'); f.querySelector('[data-md=bike]').click(); if (!/רכיבה|ללכת/.test(c.querySelector('.wt-row').textContent)) throw new Error('no ride'); W.forced = null;
    if (c.querySelectorAll('.ln-l li').length !== 34) throw new Error('list of stations'); c.querySelector('.ln-l button:not(:disabled)').click(); if (/תחנת יהודית/.test(w.document.querySelector('#card h2,#card h3').textContent)) throw new Error('a station of the list does not open');
    T.closeCard(); console.log('    ways ' + ways + ', hard crossings ' + hard + ', short walks instead of a ride ' + near + ', station claims ' + sc);
  });
  await step('businesses: counted on the street of their address, and one address is never called a shopping street', async () => {
    const st = nm => { const i = T.SNAMES.indexOf(nm); if (i < 0) throw new Error('no street ' + nm); const r = T.streetProfile(i); return { act: T.NARR.of(r).act, t: T.ARG.streetClaims(r).map(c => c.t + ' ' + c.p).join(' | ') }; };
    const etzel = st('אצ״ל'), ks = st('יורם קניוק'), lev = st('לוינסקי'), ein = st('איינשטיין');
    if (!(etzel.act > 18 && etzel.act < 23)) throw new Error('Etzel: ' + etzel.act); if (!/חנות אחרי חנות|עסק כל \d+ מטרים|למה לעצור/.test(etzel.t)) throw new Error('Etzel: ' + etzel.t.slice(0, 200));
    if (!/74 עסקים בכתובת אחת/.test(ks.t) || /למה לעצור|חנות אחרי חנות|עסק כל \d+ מטרים|רחוב בלי רכב|לסגור את הרחוב לרכב/.test(ks.t)) throw new Error('Kaniuk: ' + ks.t.slice(0, 300));
    if (!/למה לעצור|חנות אחרי חנות|עסק כל \d+ מטרים/.test(lev.t)) throw new Error('Levinsky: ' + lev.t.slice(0, 200)); if (!/93 .*בכתובת אחת/.test(ein.t)) throw new Error('Einstein: ' + ein.t.slice(0, 200));
    const h = T.HOODS.findIndex(q => q.name === 'אזור תעסוקה – צומת חולון'), q = T.ARG.hoodClaims(h).map(c => c.t).join(' | '); if (!/בכתובת אחת/.test(q)) throw new Error('hood: ' + q);
  });
  const broken = /NaN|undefined|Infinity|null|\[object|\*\*|[\u2063\u2064]/, sound = (what, t) => { const m = broken.exec(t); if (m) throw new Error(what + ': ' + m[0] + ' in ' + t.slice(Math.max(0, m.index - 60), m.index + 40)); };
  await step('the first visit: eight steps, a choice, and everything back as it was', async () => {
    T.closeCard(); T.setLens('walk'); T.GUIDE.start(); if (!w.document.documentElement.classList.contains('tour')) throw new Error('the tour did not open');
    for (let i = 0; i < T.GUIDE.STEPS.length; i++) { T.GUIDE.go(i); const g = q('#guide'); sound('step ' + i, g.textContent); if (T.GUIDE.STEPS[i].k !== 'tools' && g.textContent.trim().length < 60) throw new Error('step ' + i + ' is empty'); if (T.GUIDE.STEPS[i].k === 'choose') { if (!q('#guide .gd-nx').disabled) throw new Error('the choice can be skipped'); T.GUIDE.choose(1); if (q('#guide .gd-nx').disabled) throw new Error('no way on after the choice'); } }
    { T.GUIDE.go(T.GUIDE.STEPS.findIndex(x => x.k === 'city')); const b = [...q('#guide').querySelectorAll('.gd-3 button')], v = b.map(x => parseInt(x.querySelector('strong').textContent)); if (b.length !== 4 || !(v[3] < Math.min(v[0], v[1], v[2])) || v.some(x => !(x > 0 && x < 100))) throw new Error('the city step: ' + v); b[3].click(); if (b[3].getAttribute('aria-pressed') !== 'true') throw new Error('a row does not light'); }
    T.GUIDE.end(); if (/tour/.test(w.document.documentElement.className)) throw new Error('the tour left its mark on the page'); if (T.S.lens !== 'walk') throw new Error('the lens did not come back'); T.setLens('walk');
  });
  await step('no subject twice: a street tells each thing once, and a proposal says what changes', async () => {
    let n = 0, k = 0; for (let s = 3; s < T.SNAMES.length; s += 11) { if (!/[א-ת]/.test(T.SNAMES[s])) continue; let r = null; try { r = T.streetProfile(s); } catch (e) {} if (!r || !(r.len > 120)) continue; const L = T.ARG.streetClaims(r), heads = new Set(), kinds = new Set(); n++;
      for (const c of L) { const t = T.mlText(c.t); if (heads.has(t)) throw new Error('one headline twice in ' + r.name + ': ' + t); heads.add(t); if (!c.f) continue; k++; if (kinds.has(c.f.type)) throw new Error('one proposal twice in ' + r.name + ': ' + c.f.type); kinds.add(c.f.type); const h = T.FIX.says(c.f).replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' '); sound(r.name + ' ' + c.f.type, h); if (h.trim().length < 40) throw new Error('a proposal that says nothing: ' + r.name + ' ' + c.f.type); }
      if (L.length > 8) throw new Error(L.length + ' slides in ' + r.name); }
    if (n < 60 || k < 40) throw new Error('only ' + n + ' streets and ' + k + ' proposals'); console.log('    ' + n + ' streets, ' + k + ' proposals');
  });
  if (width > 600) await step('nobody walks or rides through anything, and every way ends', async () => {
    const el = w.document.createElement('script'); el.textContent = readFileSync(join(dist, 'street3d.js'), 'utf8'); w.document.body.appendChild(el); if (!w.STREET3D) throw new Error('street3d.js did not load');
    for (const nm of ['דרך שלמה', 'המסגר', 'אלנבי', 'הטייסים', 'ז׳בוטינסקי', 'שינקין']) { const r = T.ROADS.find(q => q.name === nm); if (!r) throw new Error('no ' + nm); const W = T.WSTREET.build(r);
      for (const [mode, dir] of [['walk', 1], ['walk', -1], ['ride', 1], ['ride', -1]]) { if (mode === 'ride' && T.WSTREET.rideAt(W.blockAt(W.len / 2), dir).why === 'against') continue; const q = w.STREET3D.sim(W, T.WSTREET, { mode, side: 1, dir, s: dir > 0 ? 3 : W.len - 3, rate: 1, sec: 2700 }); if (!q.end) throw new Error('stuck in ' + nm + ' ' + mode + dir + ' at ' + q.s1);
        const bad = q.hits.filter(h => /wall|drive|bus|car|tree|shelter|sig/.test(h[0]) && h[3] < 0.2); if (bad.length) throw new Error('through a ' + bad[0][0] + ' in ' + nm + ' ' + mode + dir + ' at ' + bad[0][1]); await sleep(5); } }
  });
  await step('a street opens with one typical block of it from above', async () => {
    let n = 0; for (const r of T.ROADS) { const p = T.IDEA.portrait(r, { w: 400, hm: 132 }); if (!p) continue; sound(r.name, p.svg); if (p.svg.length < 900) throw new Error('an empty picture: ' + r.name); n++; }
    if (n < T.ROADS.length * .95) throw new Error('only ' + n + ' streets have a picture'); T.openRoad(0); await sleep(60); if (!q('#card .illthumb svg')) throw new Error('the card has no picture');
  });
  await step('crossings: every proposal says where exactly and why there', async () => {
    const seen = new Set(); T.XCAND.forEach((k, i) => { const s = T.XC.story(k), t = T.mlText(s.what), b = T.XC.between(k); sound('crossing ' + i, t + T.mlText(s.why) + b + T.XC.strip(k)); if (!t.includes(b)) throw new Error('no place in ' + i + ': ' + t); if (!/הולכים קודם/.test(T.mlText(s.why))) throw new Error('no reason in ' + i + ': ' + s.why); if (!b) throw new Error('no streets around ' + i);
      if (Math.min(k.ends[0].m, k.ends[1].m) < 100) throw new Error('a crossing is already near ' + i); const id = k.sid + b; if (seen.has(id)) throw new Error('two proposals with one name: ' + b); seen.add(id); });
    if (seen.size < 20) throw new Error('only ' + seen.size + ' crossings');
  });
  await step('ideas: a card of every kind, every corner drawn, each with the place that tried it', async () => {
    T.IDEA.ready(); const kinds = new Map(); T.FIXES.forEach((f, i) => { if (f.proof && !kinds.has(f.type)) kinds.set(f.type, i); });
    for (const [k, i] of kinds) { T.fixCard(i); const t = q('#card').textContent; sound(k, t); if (!q('#card .pf-w')) throw new Error('no source: ' + k); }
    for (let i = 0; i < T.IDEA.NC; i += 9) { const f = T.IDEA.corner(i); if (!f) continue; sound('corner ' + i, T.IDEA.vis(f) + T.IDEA.why(i).replace(/\*\*/g, '')); }
    if (kinds.size < 9) throw new Error('only ' + [...kinds.keys()]); console.log('    kinds of ideas:', [...kinds.keys()].join(', '));
  });
  await step('the park line is a park: no cars, nothing to cross, no public transport in its score', async () => {
    const e = T.ES.findIndex(s => T.SNAMES[s] === 'פארק המסילה'); if (e < 0 || T.EPED[e] !== 1) throw new Error('cars in the park'); if (!(T.LS.score[e] > .8)) throw new Error('score ' + T.LS.score[e]);
  });
  await step('the edges of what the site knows: the city line, the lanes, the sea', async () => {
    /* a street beside the station of Bnei Brak does not say that the nearest one is more than 5 km away */
    for (const n of ['ראול ולנברג', 'הגולן', 'משה שלוש']) { const r = T.streetProfile(T.SNAMES.indexOf(n)), t = T.ARG.streetClaims(r).map(c => c.t + ' ' + T.mlText(c.p)).join(' '); if (/יותר מ-5 ק״מ/.test(t)) throw new Error('more than 5 km in ' + n); }
    if (T.BORDER.stations().length < 20 || !T.BORDER.hood(T.HOODS.findIndex(h => h.name === 'רמת החייל'))) throw new Error('no stations beyond the line');
    /* a lane is taken only where two are mapped; riding against the traffic is offered only in a one-way street */
    let k = 0; for (let s = 0; s < T.SNAMES.length; s += 2) { if (!/[א-ת]/.test(T.SNAMES[s])) continue; const r = T.IDEA.rOf(s); if (!r || !r.edges || !r.edges.length) continue; for (const f of T.FIX.onStreet(r)) if (f.type === 'road_diet' || f.type === 'bus_paint') { k++; if (!T.twoLanes(r)) throw new Error('a lane less in ' + r.name + ', where nobody counted the lanes'); } }
    const one = f => { let w = 0, o = 0; for (const e of f.ed) { w += T.EW[e]; if (T.ETYPE[e] & 8) o += T.EW[e]; } return o / w; };
    for (const f of T.FIXES) { if (f.type === 'contraflow' && one(f) < .5) throw new Error('against the traffic of a two-way street: ' + f.i); if (f.type === 'bike_lane' && one(f) > .5) throw new Error('two lanes in a one-way street: ' + f.i); }
    /* a light-rail line runs along a street only where the line itself does: not on the street beside it */
    for (const [n, want] of [['הירקון', null], ['שדרות רוקח', null], ['אלנבי', 'סגול'], ['ארלוזורוב', 'סגול'], ['אבן גבירול', 'ירוק'], ['קרליבך', 'ירוק']]) { const r = T.IDEA.rOf(T.SNAMES.indexOf(n)), l = T.NARR.lineAlong(r), t = T.mlText(T.NARR.lead(T.NARR.facts(r.edges, r))); if ((l && l.l || null) !== want || !want && /שיעבור לאורכו/.test(t)) throw new Error('the line along ' + n + ': ' + JSON.stringify(l) + ' ' + t); }
    /* no street runs in the sea */
    const sea = T.BL.sea.xy.subarray(T.BL.sea.st[0], T.BL.sea.st[1]); for (let e = 0; e < T.M; e++) if (T.EMX[e] < 1500 && T.inRing(sea, T.EMX[e], T.EMY[e])) throw new Error('a street in the sea: ' + T.SNAMES[T.ES[e]]);
    console.log('    lanes taken in half of the streets:', k);
  });
  await step('what is already closed to cars: said on the street, and not proposed again', async () => {
    if (!T.CLOSED.any) throw new Error('no closures'); const prof = n => T.IDEA.rOf(T.SNAMES.indexOf(n)), txt = c => T.mlText(c.t + ' :: ' + c.p).replace(/[\u2061-\u2069]/g, '');
    let n = 0; for (let s = 0; s < T.SNAMES.length; s++) { if (!/[א-ת]/.test(T.SNAMES[s] || '')) continue; const r = T.IDEA.rOf(s); if (!r || !r.edges || !r.edges.length) continue; const c = T.CLOSED.of(r); if (!c) continue; n++;
      const q = T.ARG.streetClaims(r).find(x => x.k === 'closed'); if (!q) throw new Error('nothing said on ' + r.name); const t = txt(q); if (/undefined|NaN|null|,,|, ,|: :|\.\./.test(t)) throw new Error(r.name + ': ' + t);
      if (/ לה[א-ת]/.test(t.split('הרחוב')[0])) throw new Error('"to" before ה: ' + t);
      if (T.CLOSED.works(r) && T.FIX.onStreet(r).some(f => f.type === 'pedestrian')) throw new Error('a street closed for works is offered as a street without cars: ' + r.name); }
    if (n < 40) throw new Error('only ' + n + ' streets');
    for (const [k, re] of [['נוה שאנן', /סגור לרכב/], ['נחלת בנימין', /9:00/], ['אלנבי', /הקו הסגול/], ['פלורנטין', /מאז 2024/]]) if (!re.test(txt(T.ARG.streetClaims(prof(k)).find(x => x.k === 'closed')))) throw new Error('the wrong rule on ' + k);
    console.log('    streets with something closed:', n);
  });
  await step('how it is calculated: the score first, every component with its weight, its goal and its source', async () => {
    const M = q('#method'), parts = [...M.querySelectorAll(':scope>div>details>summary')].map(x => x.textContent.trim()), rows = [...M.querySelectorAll('.cw:not(.cw-s)')], surr = [...M.querySelectorAll('.cw-s')];
    if (parts.length < 14 || !/^ציון הרחוב/.test(parts[0]) || new Set(parts).size !== parts.length) throw new Error('the parts: ' + parts.join(' | '));
    if (rows.length !== T.COMP.filter(c => c.lens !== 'street').length || rows.some(d => d.querySelector('p').textContent.trim().length < 20)) throw new Error('rows: ' + rows.length);
    for (const l of ['walk', 'bike', 'transit']) { const s = T.COMP.filter(c => c.lens === l).reduce((a, c) => a + c.w, 0); if (Math.abs(s - 100) > 1) throw new Error('the weights of ' + l + ' make ' + s); }
    const sw = surr.reduce((a, d) => a + +d.querySelector('summary b').textContent, 0);
    if (surr.length !== 8 || sw !== 100 || surr.some(d => d.querySelector('p').textContent.trim().length < 20)) throw new Error('the surroundings: ' + surr.length + ' parts, weights ' + sw);
    if (/undefined|NaN/.test(M.textContent)) throw new Error('a broken word on the methods page');
  });
  await step('the table of all streets: a full row for each, and no number out of its range', async () => {
    const R = T.TABLE.rows(), n = T.TABLE.HEAD.length; if (R.length < 1500) throw new Error('only ' + R.length + ' streets');
    for (const r of R) { if (r.length !== n) throw new Error('a short row: ' + r[0]); for (let k = 3; k < 9; k++) if (r[k] !== '' && !(r[k] >= 0 && r[k] <= 100)) throw new Error(r[0] + ', ' + T.TABLE.HEAD[k] + ': ' + r[k]); }
    if (T.TABLE.text().split('\r\n').length !== R.length + 2) throw new Error('lines'); console.log('    streets in the table:', R.length);
  });
  await step('the search forgives: the keyboard in English, a word before the name, a number that is not there, a letter astray', async () => {
    const top = v => { q('#q').value = v; q('#q').dispatchEvent(new w.Event('input')); const e = q('#sugg [data-i] span'); return e ? e.textContent : ''; };
    for (const [v, want] of [['shzbdu;', 'דיזנגוף'], ['רחוב דיזנגוף', 'דיזנגוף'], ['דיזנגוף 9999', 'דיזנגוף'], ['דיזינגוף', 'דיזנגוף'], ['רוטשלד', 'רוטשילד'], ['אלנביי', 'אלנבי'], ['קינג ג׳ורג׳', 'המלך ג׳ורג׳'], ['סלמה', 'שלמה'], ['שכונת פלורנטין', 'פלורנטין'], ['דיזנגוף 100', 'דיזנגוף 100']]) { const t = top(v); if (!t.includes(want)) throw new Error(v + ' found ' + (t || 'nothing')); }
    if (top('טטטטטטט')) throw new Error('found what does not exist'); q('#q').value = ''; q('#q').dispatchEvent(new w.Event('blur'));
  });
  await step('the search before a letter is typed: a good street, a weak one, and the last ones', async () => {
    T.closeCard(); T.selectHood(-1); T.setMode('score'); await sleep(40); const p = T.START.pools(); if (p.good.length < 100 || p.bad.length < 10) throw new Error('pools ' + p.good.length + ' ' + p.bad.length);
    const open = () => { q('#q').value = ''; q('#q').dispatchEvent(new w.Event('focus')); return [...w.document.querySelectorAll('#sugg [data-i]')]; };
    for (const k of ['בהפתעה', 'לתיקון']) { const b = open().find(e => e.textContent.includes(k)); if (!b) throw new Error('no row ' + k); b.onmousedown({ preventDefault() {} }); await sleep(60); if (!T.S.ent || T.S.ent.t !== 'road') throw new Error(k + ' opened ' + (T.S.ent && T.S.ent.t)); T.closeCard(); await sleep(60); }
    T.START.seen('h=' + encodeURIComponent('פלורנטין'), 'פלורנטין'); const r = open().find(e => e.textContent.includes('פלורנטין')); if (!r) throw new Error('the last card is not in the list'); q('#q').dispatchEvent(new w.Event('blur')); T.closeCard();
  });
  await step('two streets side by side: from a street, from the search, and as an address', async () => {
    const id = n => T.SNAMES.indexOf(n), top = ['דיזנגוף', 'אבן גבירול', 'אלנבי', 'הירקון', 'גורדון', 'יפת', 'לוי אשכול', 'שלומציון המלכה', 'פארק המסילה'];
    for (let i = 0; i < top.length; i++) { const a = id(top[i]), b = id(top[(i + 1) % top.length]); T.VS.card(a, b); const c = q('#card'); sound(top[i], c.textContent);
      if (c.querySelectorAll('.vs-o svg').length < 2) throw new Error('no two pictures: ' + top[i]); if (!c.querySelectorAll('.ax-c').length) throw new Error('nothing to say: ' + top[i]);
      if (!T.PROTO_ROUTE.address().startsWith('c=vs.' + (a * 1e4 + b))) throw new Error('address ' + T.PROTO_ROUTE.address()); }
    for (const r of T.ROADS) { const m = T.VS.mates(r); if (!m.length || m.some(x => x[0] === r.sid)) throw new Error('no pair for ' + r.name); }
    T.VS.arm(id('דיזנגוף')); if (!T.VS.waiting) throw new Error('not waiting'); T.openStreet(id('גורדון')); if (T.VS.waiting || !/מול/.test(q('#card h3').textContent)) throw new Error('the second street did not become the pair');
  });
  await step('what the city has announced: on the street, with a source, and beside a proposal there', async () => {
    if (T.CITYP.L.length < 10) throw new Error('plans: ' + T.CITYP.L.length);
    for (const p of T.CITYP.L) { const e = p.ed[p.ed.length >> 1]; T.openStreet(T.ES[e], e); const c = q('#card .ax-c.k-plan'); if (!c) throw new Error('no word of it: ' + p.st); sound(p.st, c.textContent); if (!c.querySelector('.ax-r a[href^="https"]')) throw new Error('no source: ' + p.st); }
  });
  await step('hand-written place texts: every name exists, every link opens, no figures', async () => {
    const names = new Set(T.HOODS.map(h => h.name));
    for (const [k, q] of T.PLACE_H) if (!names.has(k)) throw new Error('no neighbourhood ' + k);
    for (const [k, q] of T.PLACE_S) { const i = T.SNAMES.indexOf(k); if (i < 0 || T.streetProfile(i).name !== k) throw new Error('no street ' + k); }
    for (const M of [T.PLACE_H, T.PLACE_S]) for (const [k, q] of M) {
      if (/[0-9]/.test(q[0])) throw new Error('a figure in ' + k); if (!q[1] || !q[1].length) throw new Error('no source: ' + k);
      for (const m of q[0].matchAll(/\{([^}|]+)/g)) if (T.SNAMES.indexOf(m[1]) < 0) throw new Error(k + ': no street ' + m[1]);
      if (/[{}]/.test(T.placeTxt(q[0]))) throw new Error('markup left in ' + k); }
    console.log('    place texts:', T.PLACE_H.size, 'neighbourhoods,', T.PLACE_S.size, 'streets');
  });
  await step('the city with every proposal: switch, card, filters, street, back to today', async () => {
    const q = s => w.document.querySelector(s), all = s => [...w.document.querySelectorAll(s)];
    T.closeCard(); T.setLens(null); const sum = () => { let s = 0; for (const v of T.LS.score) if (v === v) s += v; return s; }, today = sum();
    if (!(await T.SCN.on())) throw new Error('not loaded');
    if (!T.S.scen || !(sum() > today)) throw new Error('scores did not change');
    if (!q('#card .sc-top li')) throw new Error('no top list');
    if (!/y=all/.test(T.PROTO_ROUTE.address())) throw new Error('address ' + T.PROTO_ROUTE.address());
    const n = () => q('#sc-sum b').textContent, before = n(); q('#card [data-cat="corner"]').click(); if (n() === before) throw new Error('filter did nothing');
    const on = () => all('#card [data-cat][aria-pressed="true"]').map(b => b.dataset.cat).join();
    if (on() !== 'corner') throw new Error('a first press should pick one kind: ' + on()); q('#card [data-cat="stop"]').click(); if (on().split(',').length !== 2) throw new Error('second press ' + on());
    q('#card [data-all="1"]').click(); if (n() !== before) throw new Error('show all');
    const C = T.SCN.changes(), gates = new Set(); for (const c of C) if (c.type === 'busgate') for (const e of c.ea) gates.add(e);
    if (C.some(c => c.cat === 'bus_lane' && c.eff && c.ea.every(e => gates.has(e)))) throw new Error('a bus lane counted inside a bus gate');
    if (C.some(c => c.bus_street && c.eff)) throw new Error('a closed bus street counted');
    for (const d of all('#card .sc-g')) { d.open = true; d.dispatchEvent(new w.Event('toggle')); if (!d.querySelector('.sc-it')) throw new Error('empty group ' + d.dataset.g); }
    q('#card [data-all="0"]').click(); if (n() !== '0') throw new Error('not cleared'); q('#card [data-all="1"]').click();
    let opened = 0; for (const cat of T.SCN.cats()) { const c = T.SCN.changes().find(x => x.cat === cat); if (!c) continue; T.SCN.open(c); await sleep(10); if (T.S.ent && T.S.ent.t === 'fix') opened++; if (!T.S.scen) throw new Error('left the scenario on ' + c.id); }
    console.log('    fix cards opened by category:', opened);
    const lost = T.SCN.ranked().slice(0, 10).filter(o => !T.SCN.today(() => T.SCN.ensure(o.c))); if (lost.length) throw new Error('no card for ' + lost.map(o => o.c.id));
    T.openStreet(T.SNAMES.indexOf('אבן גבירול')); await sleep(60); if (!q('#card .sc-here .sc-it')) throw new Error('no list on the street');
    console.log('    street drawing toggle:', !!q('#card .sct svg'));
    for (const nm of ['אבן גבירול', 'יפת', 'ויצמן']) { T.openStreet(T.SNAMES.indexOf(nm)); await sleep(60);
      const bad = all('#card .ax-c[data-i]').length && all('#card .ax-b').filter(b => /^\s*הצעה/.test(b.textContent)).map(b => b.textContent.trim()).filter(t => T.SCN.changes().some(c => c.eff && c.street === nm && t.endsWith(c.title)));
      if (bad && bad.length) throw new Error('an applied proposal is still offered: ' + nm + ' ' + bad[0]); }
    if (q('#card details.sol') || w.__SOL.solve('shade', T.ROADS[0].edges) !== null) throw new Error('a solution is offered for what is already carried out');
    T.selectHood(3); await sleep(60); T.closeCard(); T.SCN.showCard();
    for (const l of ['walk', 'bike', 'transit', null]) T.setLens(l);
    /* the map: no legend or layer of its own, every lens and sublayer draws, and the optional keys (new paths and parks, alternatives) */
    await T.SCN.on(); const D = T.SCN.data, keep = [D.new_links, D.new_parks, D.alternatives];
    D.new_links = [{ id: 'l1', kind: 'bike', bridge: 'ayalon', pts: [[0, 0], [300, 200]] }, { id: 'l2', kind: 'walk', pts: [0, 0, -200, 100] }];
    D.new_parks = [{ id: 'p1', polygon: [[0, 0], [100, 0], [100, 100]] }];
    D.alternatives = { balanced: {}, careful: { change_ids: D.changes.slice(0, 40).map(c => c.id), link_ids: ['l2'], park_ids: [], edges: {} } };
    const full = sum(), count = T.SCN.changes().length;
    if (!T.SCN.setAlt('careful') || T.SCN.alt !== 'careful' || T.SCN.changes().length !== 40) throw new Error('alternative not followed');
    if (!T.SCN.setAlt('balanced') || T.SCN.changes().length !== count || Math.abs(sum() - full) > 1e-6) throw new Error('balanced did not come back');
    if (T.SCN.setAlt('none')) throw new Error('unknown alternative accepted');
    for (const l of ['walk', 'bike', 'transit', null]) { T.setLens(l); await sleep(30);
      if (q('#legend .lg-scn') || /חוליה חסרה|מעבר חצייה מוצע|הצעה לנת/.test(q('#legend').textContent)) throw new Error('proposal key in the legend, lens ' + l);
      for (const b of all('#sublayers button[data-sm]').map(x => x.dataset.sm)) { q('#sublayers [data-sm="' + b + '"]').click(); await sleep(30); q('#sublayers [data-sm="' + b + '"]').click(); await sleep(10); } }
    T.setLens(null); [D.new_links, D.new_parks, D.alternatives] = keep;
    T.setFuture(true); if (T.S.scen || !T.S.future) throw new Error('2031 did not replace it'); T.setFuture(false);
    await T.SCN.on();
    /* what changes here (387): first in the card, and said in one line where nothing does */
    T.openEntity({ t: 'station', i: 0 }); await sleep(60); if (!q('#card .sc-x')) throw new Error('no change block on a station');
    T.openEntity({ t: 'dest', i: 0 }); await sleep(60); if (!q('#card .sc-x')) throw new Error('no change block on a destination');
    if (T.SCN.data.alternatives) {
      T.SCN.showCard(); await sleep(30); const count = () => T.SCN.changes().length, was = count(), mid = sum();
      for (const k of ['careful', 'ideal', 'balanced']) { const b = q('#card [data-alt="' + k + '"]'); if (!b) throw new Error('no switch ' + k); b.click(); await sleep(30);
        if (T.SCN.alt !== k || /NaN|undefined/.test(q('#card').textContent)) throw new Error('alternative ' + k);
        if (/a=/.test(T.PROTO_ROUTE.address()) !== (k !== 'balanced')) throw new Error('address ' + T.PROTO_ROUTE.address()); }
      if (count() !== was || Math.abs(sum() - mid) > 1e-6) throw new Error('balanced did not come back');
      for (const [t, key] of [['nlink', 'new_links'], ['npark', 'new_parks']]) if ((T.SCN.data[key] || []).length) { T.openEntity({ t, i: 0 }); await sleep(30);
        if (!q('#card .sc-x') || /NaN|undefined/.test(q('#card').textContent)) throw new Error('card ' + t); }
    }
    T.SCN.off(); if (T.S.scen || Math.abs(sum() - today) > 1e-6) throw new Error('today did not come back: ' + (sum() - today));
    if (/y=/.test(T.PROTO_ROUTE.address())) throw new Error('address ' + T.PROTO_ROUTE.address());
  });
  await step('close card', () => T.closeCard());
  const mean = k => { let s = 0, n = 0; for (const v of T.LS[k]) if (v === v) { s += v; n++; } return (s / n * 100).toFixed(1); };
  const out = { width, score: mean('score'), walk: mean('walk'), bike: mean('bike'), transit: mean('transit') };
  w.__closed = true; await new Promise(r => setTimeout(r, 20)); w.close();
  return out;
}

const res = [];
for (const width of (process.env.WIDTH || '1440,390').split(',').map(Number)) res.push(await run(width));
console.log('city means (0-100):', JSON.stringify(res.filter(Boolean)));
if (errors.length) { console.log('\n' + errors.length + ' error(s):\n' + errors.slice(0, 20).join('\n')); process.exit(1); }
console.log('smoke OK: no runtime errors');
