// The street at eye level: walking its sidewalk or riding along it. Opened by the atlas (web/app.js, WALK) over the map area.
import * as THREE from 'three';
import { World } from './world.js';
import { Life } from './life.js';
import { handlebar } from './props.js';
import { facadeMaterial, groundMaterial, leafMaterial } from './materials.js';
import { light } from './sun.js';

const SEE = 330;

function supported() { try { const c = document.createElement('canvas'); return !!(window.WebGL2RenderingContext && c.getContext('webgl2')); } catch (e) { return false; } }

function decalTex() { // four cells: bicycle, bus-lane diamond, arrow, empty. The canvas is drawn with forward to the right
  const c = document.createElement('canvas'); c.width = 256; c.height = 1024; const x = c.getContext('2d'); x.strokeStyle = x.fillStyle = '#fffdf6'; x.lineJoin = x.lineCap = 'round';
  const cell = (i, fn) => { x.save(); x.translate(128, 1024 - (i + 0.5) * 256); fn(); x.restore(); };
  cell(0, () => { x.rotate(-Math.PI / 2); x.lineWidth = 11; for (const p of [-58, 58]) { x.beginPath(); x.arc(p, 34, 36, 0, 7); x.stroke(); } x.beginPath(); x.moveTo(-58, 34); x.lineTo(-20, -30); x.lineTo(40, -30); x.lineTo(0, 34); x.lineTo(-20, -30); x.moveTo(-58, 34); x.lineTo(0, 34); x.moveTo(58, 34); x.lineTo(36, -48); x.lineTo(56, -54); x.moveTo(-34, -42); x.lineTo(-6, -42); x.stroke(); });
  cell(1, () => { x.lineWidth = 14; x.beginPath(); x.moveTo(-112, 0); x.lineTo(0, -70); x.lineTo(112, 0); x.lineTo(0, 70); x.closePath(); x.strokeStyle = '#f0c235'; x.stroke(); });
  cell(2, () => { x.beginPath(); x.moveTo(-116, -9); x.lineTo(30, -9); x.lineTo(30, -44); x.lineTo(118, 0); x.lineTo(30, 44); x.lineTo(30, 9); x.lineTo(-116, 9); x.closePath(); x.fill(); });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

function mount(canvas, W, src, o) {
  const R = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.toneMapping = THREE.NoToneMapping;
  const scene = new THREE.Scene(); scene.fog = new THREE.Fog('#eae6da', 90, SEE); const cam = new THREE.PerspectiveCamera(55, 1, 0.2, 2600);
  const U = { uSkyLo: { value: new THREE.Color('#eae6da') }, uSkyHi: { value: new THREE.Color('#8db6d3') }, uTime: { value: 0 }, uSun: { value: new THREE.Vector3(0, 1, 0) }, uSunC: { value: new THREE.Color('#ffe6bf') }, uNight: { value: 0 }, uRw: { value: W.blocks[0].rw || 9 } };
  const dt_ = decalTex(), mats = { facade: facadeMaterial(U), ground: groundMaterial(U), leaf: leafMaterial(U), paint: new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 70, specular: '#6d747a' }), decal: new THREE.MeshLambertMaterial({ map: dt_, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }) };
  const hemi = new THREE.HemisphereLight('#dfe9f2', '#cfc2ab', 1.95); scene.add(hemi); const sun = new THREE.DirectionalLight('#ffefd2', 2.75); sun.castShadow = true; const sm = 60; Object.assign(sun.shadow.camera, { left: -sm, right: sm, top: sm, bottom: -sm, near: 1, far: 420 }); const SH = o.mobile ? 2048 : 3072; sun.shadow.mapSize.set(SH, SH); sun.shadow.bias = -0.0005; sun.shadow.normalBias = 0.045; scene.add(sun, sun.target);
  /* sky: a dome from the paper tone at the horizon to a soft blue, with thin clouds */
  const sky = new THREE.Mesh(new THREE.SphereGeometry(2200, 24, 14), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: U, vertexShader: 'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 vD;uniform vec3 uSkyLo,uSkyHi,uSun,uSunC;uniform float uTime,uNight;float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
    void main(){vec3 d=normalize(vD);float y=max(d.y,0.);vec3 c=mix(uSkyLo,uSkyHi,smoothstep(.02,.62,y));vec2 p=d.xz/(y+.16)*1.5+uTime*.004;float f=n(p)*.5+n(p*2.1+3.)*.3+n(p*4.3)*.2;c=mix(c,mix(vec3(1.,.985,.955),uSunC*.9+.1,clamp(1.-uSun.y*2.2,0.,1.))*(1.-.86*uNight),smoothstep(.48,.80,f)*.62*smoothstep(.04,.24,y)*(1.-.5*uNight));float s=max(dot(d,normalize(uSun)),0.);c+=uSunC*(pow(s,260.)*.8+pow(s,7.)*.16)*(1.-uNight*.9)*step(-.12,uSun.y);vec2 q=floor(d.xz/(y+.35)*150.);c+=vec3(.85,.9,1.)*step(.9965,h(q))*uNight*smoothstep(.1,.35,y)*.8;gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    }` })); sky.renderOrder = -1; scene.add(sky);
  const world = new World(W, src, mats, scene, o, U), life = new Life(world, mats, scene);
  /* the skyline: tall buildings beyond the street, as pale silhouettes */
  const far = skyline(world, src, W, U); scene.add(far);
  /* the bike under the rider */
  const bars = new THREE.Mesh(handlebar(), world.flat); bars.visible = false; scene.add(bars);

  const me = { s: Math.max(3, Math.min(W.len - 3, o.s || 0)), u: 0, v: 0, ride: o.mode === 'ride', path: false, side: o.side, dir: 1 };
  const st = { play: false, rate: 1, yaw: 0, pitch: 0, look: 0, drag: null, enter: 0, enterFrom: null, goal: null, bob: 0, y: null, run: true, dirty: true, raf: 0, last: 0, w: 1, h: 1, pr: Math.min(2, window.devicePixelRatio || 1), slow: 0, frames: 0, uCur: null, hr: o.hour || 17, hrTo: o.hour || 17, sd: new THREE.Vector3(0, 1, 0), day: 1, shade: 0, trod: 0, inShade: false, sT: 0 };
  /* the hour of the day, from the sun's real path */
  function hour(h) { st.hr = h; const q = light(h); st.sd.copy(q.dir); st.day = 1 - q.night; U.uSun.value.copy(q.sun); U.uSunC.value.copy(q.col); U.uNight.value = q.night; U.uSkyLo.value.copy(q.hor); U.uSkyHi.value.copy(q.zen); scene.fog.color.copy(q.hor); sun.color.copy(q.col); sun.intensity = q.I; hemi.color.copy(q.hs); hemi.groundColor.copy(q.hg); hemi.intensity = q.hi; st.el = q.el; if (st.lean) sun.shadow.needsUpdate = true; }
  /* is the walker in the shade? A ray from the chest to the sun, against the buildings and the crowns */
  const ray = new THREE.Raycaster(), ro_ = new THREE.Vector3(); ray.far = 160;
  function inShade() { if (st.el < 2) return true; ro_.set(cam.position.x, st.y + 1.2, cam.position.z); ray.set(ro_, st.sd); for (const g of world.chunks.values()) { if (Math.abs((g.userData.s0 + g.userData.s1) / 2 - me.s) > 190) continue; for (const m of g.children) if (m.isMesh && m.castShadow && ray.intersectObject(m, false).length) return true; } return false; }
  const line = () => me.ride ? W.ride : W.walk[String(me.side)] || W.walk['1'];
  const uAt = s => W.at(line(), Math.max(0, Math.min(W.len, s)));
  const tmp = new THREE.Vector3(), tgt = new THREE.Vector3();

  function size() { const b = canvas.parentElement.getBoundingClientRect(); st.w = Math.max(2, Math.round(b.width)); st.h = Math.max(2, Math.round(b.height)); R.setPixelRatio(st.pr); R.setSize(st.w, st.h, false); const a = st.w / st.h; cam.aspect = a; const hf = me.ride ? 88 : 80; cam.fov = Math.max(38, Math.min(66, 2 * Math.atan(Math.tan(hf * Math.PI / 360) / a) * 180 / Math.PI)); cam.updateProjectionMatrix(); st.dirty = true; }
  function pose(dt) {
    const s = me.s, u = st.uCur, gy = world.ground(s, u); st.y = st.y == null ? gy : st.y + (gy - st.y) * Math.min(1, dt * 7); const spd = Math.min(1, me.v / 1.2);
    const bob = me.ride ? 0.006 * Math.sin(st.bob * 5) * spd : 0.017 * Math.abs(Math.sin(st.bob * 3.3)) * spd, sway = me.ride ? 0.02 * Math.sin(st.bob * 1.7) * spd : 0.012 * Math.sin(st.bob * 3.3) * spd; const eye = me.ride ? 1.62 : 1.64;
    const a = world.at(s, u + sway, st.y + eye + bob), L = me.ride ? 14 : 9, f = me.dir, b0 = world.at(s + f * L, uAt(s + f * L), 0), b1 = world.at(s, uAt(s), 0); let hd = Math.atan2(b0[0] - b1[0], b0[2] - b1[2]); st.hd = st.hd == null ? hd : st.hd + angle(hd - st.hd) * Math.min(1, dt * 2.6);
    const y = st.hd + st.yaw, p = (me.ride ? -0.1 : -0.012) + st.pitch; tmp.set(a[0], a[1], a[2]); tgt.set(a[0] + Math.sin(y) * Math.cos(p), a[1] + Math.sin(p), a[2] + Math.cos(y) * Math.cos(p)); cam.up.set(0, 1, 0); cam.position.copy(tmp); cam.lookAt(tgt);
    if (me.ride) { const h = st.hd, d = 0.86; bars.position.set(a[0] + Math.sin(h) * d, st.y + 1.19 + bob * 0.4, a[2] + Math.cos(h) * d); bars.rotation.set(0, h + Math.PI + 0.05 * Math.sin(st.bob * 1.7) * spd, 0); }
    /* coming down from the map: from straight above, north up, to the eye */
    if (st.enter > 0) { const k = 1 - st.enter, e = k * k * (3 - 2 * k), H = o.fromH || 150; const q1 = cam.quaternion.clone(), top = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().lookAt(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, -1))); const h = Math.pow(1 - e, 2.2); cam.position.set(a[0] - Math.sin(st.hd) * 26 * e * (1 - e) * 3, a[1] + H * h, a[2] - Math.cos(st.hd) * 26 * e * (1 - e) * 3); const r = Math.max(0, Math.min(1, (k - 0.12) / 0.80)), rr = r * r * (3 - 2 * r); cam.quaternion.copy(top).slerp(q1, rr); bars.visible = false; } else bars.visible = me.ride && Math.abs(angle(st.yaw)) < 1.7;
    sky.position.copy(cam.position); sky.position.y = 0;
    const tx = sm * 2 / SH, cx = Math.round((cam.position.x + Math.sin(st.hd) * 34) / tx) * tx, cz = Math.round((cam.position.z + Math.cos(st.hd) * 34) / tx) * tx; sun.target.position.set(cx, 0, cz); sun.position.set(cx + st.sd.x * 200, st.sd.y * 200, cz + st.sd.z * 200);
    labels(); }
  /* names near the walker are readable, the rest step back */
  function labels() { for (const g of world.chunks.values()) for (const m of g.children) { if (!m.userData.label) continue; const d = m.position.distanceTo(cam.position), pl = m.userData.label === 'place', r = pl ? 130 : 60; const k = st.enter > 0.02 ? 0 : Math.max(0, Math.min(1, (r - d) / 25)) * Math.max(0, Math.min(1, (d - 3) / 4)); m.visible = k > 0.02; m.material.opacity = k * 0.94; const z = Math.max(1, d / (pl ? 34 : 22)) * m.userData.h; m.scale.set(z * m.userData.ar, z, 1); } }
  const angle = a => Math.atan2(Math.sin(a), Math.cos(a));

  function advance(dt) {
    U.uTime.value += dt; if (st.hrTo !== st.hr) { const d = st.hrTo - st.hr, q = Math.sign(d) * Math.min(Math.abs(d), dt * Math.max(1.2, Math.abs(d) * 4)); hour(Math.abs(d) < 0.01 ? st.hrTo : st.hr + q); } if (st.enter > 0) { st.enter = Math.max(0, st.enter - dt / 2.1); if (!st.enter && o.onArrive) o.onArrive(); }
    let v = 0; const base = me.ride ? 4.4 : 1.35;
    if (st.goal != null) { const d = st.goal - me.s; v = Math.sign(d) * Math.min(me.ride ? 46 : 38, Math.max(2, Math.abs(d) * 2.6)); if (Math.abs(d) < 0.4) { me.s = st.goal; st.goal = null; v = 0; } }
    else if (st.key) v = st.key * base * 2.4; else if (st.play && !(st.enter > 0.02)) v = base * st.rate * me.dir;
    me.v += (Math.abs(v) - me.v) * Math.min(1, dt * 4); let s = me.s + v * dt; if (st.goal != null && (st.goal - me.s) * (st.goal - s) <= 0) { s = st.goal; st.goal = null; } if (s >= W.len - 2 || s <= 2) { s = Math.max(2, Math.min(W.len - 2, s)); if (st.play && ((me.dir > 0 && s > W.len - 3) || (me.dir < 0 && s < 3))) { api.play(false); o.onEnd && o.onEnd(); } } if (Math.abs(v) > 0) { me.s = s; st.bob += dt * Math.min(1.6, Math.max(0.8, Math.abs(v) / base)); }
    const want = uAt(me.s); st.uCur = st.uCur == null ? want : st.uCur + (want - st.uCur) * Math.min(1, dt * (st.goal != null ? 6 : 2.2)); me.u = st.uCur; me.path = W.at(W.onPath, Math.max(0, Math.min(W.len, me.s))) > 0.5;
    if (!st.drag && (st.play || st.goal != null) && performance.now() - (st.lookT || 0) > 1600) { const k = Math.min(1, dt * 1.3); st.yaw = angle(st.yaw) * (1 - k); st.pitch *= 1 - k; }
    life.step(dt, { s: me.s, u: me.u, v: me.v, ride: me.ride, path: me.path });
    /* the shade ledger: metres walked in the shade, out of all metres walked at this visit */
    if (st.enter < 0.02 && (st.sT -= dt) <= 0) { st.sT = 0.35; const p = st.at == null ? me.s : st.at, d = Math.abs(me.s - p); st.at = me.s; st.inShade = inShade(); if (d > 0 && d < 60) { st.trod += d; if (st.inShade) st.shade += d; } }
  }
  function frame(now) {
    if (!st.run) return; st.raf = requestAnimationFrame(frame); let dt = st.last ? (now - st.last) / 1000 : 0.016; st.last = now; if (dt > 0.5) dt = 0.016; const real = dt; dt = Math.min(dt, 0.08);
    const left = world.ensure(me.s, SEE + 20, 110, 1); advance(dt); pose(dt); if (st.lean && (st.tick = (st.tick || 0) + 1) % 4 === 1) sun.shadow.needsUpdate = true; R.render(scene, cam);
    /* a slow machine gets fewer pixels first, then shadows refreshed every fourth frame */
    if (!left && st.enter === 0) { st.frames++; st.slow += real; if (st.frames >= 45) { const ms = st.slow / st.frames * 1000; st.frames = st.slow = 0; if (ms > 30 && st.pr > 1) { st.pr = Math.max(1, st.pr * 0.72); size(); } else if (ms > 34 && !st.lean) { st.lean = true; sun.shadow.autoUpdate = false; sun.shadow.mapSize.set(1024, 1024); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } } } }
    if (o.onMove) o.onMove(api.state());
  }

  /* looking around */
  const pd = e => { if (e.button) return; st.drag = [e.clientX, e.clientY, st.yaw, st.pitch, e.pointerId]; try { canvas.setPointerCapture(e.pointerId); } catch (x) { } canvas.classList.add('drag'); };
  const pm = e => { if (!st.drag || st.drag[4] !== e.pointerId) return; const k = cam.fov * Math.PI / 180 / st.h; st.yaw = st.drag[2] + (e.clientX - st.drag[0]) * k * 1.15; st.pitch = Math.max(-1.2, Math.min(1.25, st.drag[3] + (e.clientY - st.drag[1]) * k * 1.15)); st.lookT = performance.now(); };
  const pu = e => { if (st.drag && st.drag[4] === e.pointerId) { st.drag = null; canvas.classList.remove('drag'); st.lookT = performance.now(); } };
  /* scrolling on goes on along the street, as in the stories */
  const wh = e => { e.preventDefault(); st.goal = Math.max(2, Math.min(W.len - 2, (st.goal == null ? me.s : st.goal) + Math.max(-120, Math.min(120, e.deltaY)) * 0.12 * me.dir)); };
  canvas.addEventListener('pointerdown', pd); canvas.addEventListener('pointermove', pm); canvas.addEventListener('pointerup', pu); canvas.addEventListener('pointercancel', pu); canvas.addEventListener('wheel', wh, { passive: false });
  const ro = new ResizeObserver(size); ro.observe(canvas.parentElement);
  const lost = e => { e.preventDefault(); o.onLost && o.onLost(); }; canvas.addEventListener('webglcontextlost', lost);

  const api = {
    play(b) { st.play = b; o.onPlay && o.onPlay(b); }, get playing() { return st.play; },
    mode(m) { me.ride = m === 'ride'; size(); }, side(sd) { me.side = sd; }, rate(k) { st.rate = k; }, dir(d) { me.dir = d; }, key(k) { st.key = k; },
    goto(s, now) { s = Math.max(2, Math.min(W.len - 2, s)); if (now || Math.abs(s - me.s) > 420) { me.s = s; st.goal = null; st.uCur = null; st.y = null; st.hd = null; } else st.goal = s; },
    enter() { st.enter = 1; }, center() { st.yaw = st.pitch = 0; }, look(y, p) { st.yaw = y; st.pitch = p; st.lookT = performance.now() + 1e7; },
    state() { const p = W.pos(me.s, me.u); const y = (st.hd || 0) + st.yaw; return { s: me.s, u: me.u, x: p[0], y: p[1], hx: Math.sin(y), hy: -Math.cos(y), ride: me.ride, path: me.path, play: st.play, rate: st.rate, side: me.side, dir: me.dir, v: me.v, hour: st.hr, el: st.el, inShade: st.inShade, trod: st.trod, shade: st.shade }; },
    hour(h, now) { st.hrTo = h; st.shade = st.trod = 0; st.sT = 0; if (now) hour(h); },
    /* for tests: a still at a place, without the loop */
    still(s, sec) { st.run = false; cancelAnimationFrame(st.raf); st.enter = 0; api.goto(s, true); world.ensure(s, SEE + 20, 110, 99); st.uCur = null; const n = Math.round((sec || 6) * 10); for (let i = 0; i < n; i++) life.step(0.1, { s: me.s, u: uAt(me.s), v: 0, ride: me.ride, path: me.path }); advance(0.001); pose(1); R.render(scene, cam); return { calls: R.info.render.calls, tris: R.info.render.triangles, cars: life.cars.length, people: life.people.length }; },
    frameAt(k) { st.run = false; cancelAnimationFrame(st.raf); st.enter = k; world.ensure(me.s, SEE + 20, 110, 99); st.uCur = null; advance(0.0001); st.enter = k; pose(1); R.render(scene, cam); },
    resume() { if (!st.run) { st.run = true; st.last = 0; st.raf = requestAnimationFrame(frame); } }, pause() { st.run = false; cancelAnimationFrame(st.raf); },
    dispose() { st.run = false; cancelAnimationFrame(st.raf); ro.disconnect(); canvas.removeEventListener('webglcontextlost', lost); life.dispose(); world.dispose(); far.geometry.dispose(); dt_.dispose(); for (const k in mats) mats[k].dispose(); scene.traverse(q => { if (q.isMesh && q.geometry) q.geometry.dispose(); }); R.dispose(); R.forceContextLoss(); }
  };
  hour(st.hr); size(); world.ensure(me.s, 90, 40, 3); if (o.enter) st.enter = 1; st.raf = requestAnimationFrame(frame); return api;
}

function skyline(world, src, W, U) {
  const c = W.pos(W.len / 2, 0), list = src.skyline(c[0], c[1], W.len / 2 + 1500, 16), p = [], n = [], ix = []; const V = (x, y, z, a, b, d) => { p.push(x, y, z); n.push(a, b, d); return p.length / 3 - 1; };
  for (const o of list) { const q = o.xy, H = o.fl * 3.3; const m = q.length / 2; let cx = 0, cy = 0; for (let i = 0; i < m; i++) { cx += q[2 * i]; cy += q[2 * i + 1]; } if (W.proj(cx / m, cy / m, 150)) continue; let ar = 0; for (let i = 0, j = m - 1; i < m; j = i++) ar += q[2 * j] * q[2 * i + 1] - q[2 * i] * q[2 * j + 1]; for (let i = 0, j = m - 1; i < m; j = i++) { const [a, b] = ar > 0 ? [j, i] : [i, j]; const x0 = q[2 * a] - world.ox, z0 = world.oy - q[2 * a + 1], x1 = q[2 * b] - world.ox, z1 = world.oy - q[2 * b + 1], l = Math.hypot(x1 - x0, z1 - z0); if (l < 0.5) continue; const nx = -(z1 - z0) / l, nz = (x1 - x0) / l; const A = V(x0, 0, z0, nx, 0, nz), B = V(x1, 0, z1, nx, 0, nz), C = V(x1, H, z1, nx, 0, nz), D = V(x0, H, z0, nx, 0, nz); ix.push(A, B, C, A, C, D); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(new THREE.Uint32BufferAttribute(ix, 1));
  const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, fog: false, uniforms: { h: U.uSkyLo, s: U.uSun, sc: U.uSunC, nt: U.uNight }, vertexShader: 'varying float d;varying vec3 vn;varying float y;varying vec3 vp;void main(){vn=normal;y=position.y;vp=position;vec4 q=modelViewMatrix*vec4(position,1.);d=length(q.xyz);gl_Position=projectionMatrix*q;}', fragmentShader: 'uniform vec3 h,s,sc;uniform float nt;varying float d;varying vec3 vn;varying float y;varying vec3 vp;float r1(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}void main(){float l=.80+.20*max(dot(normalize(vn),s),0.);vec3 c=mix(vec3(.70,.75,.79)*l*(1.-.86*nt),h,clamp(.42+d/2600.,0.,.93)*(1.-.35*nt));c=mix(h,c,smoothstep(0.,34.,y));vec3 q=vec3(floor((vp.x+vp.z*1.7)/4.),floor(y/3.3),floor((vp.z-vp.x)/9.));c+=vec3(1.,.78,.45)*step(.72,r1(q+3.))*nt*.55*smoothstep(0.,20.,y);gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}' });
  const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; return mesh;
}

window.STREET3D = { mount, supported };
