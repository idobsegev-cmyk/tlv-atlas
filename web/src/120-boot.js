/* boot: first render once fonts are ready */
/* ================= boot ================= */
function boot(){const t0=performance.now();
  for(const c of CATS){const p=P[c.k];const best=new Map();for(let i=0;i<p.node.length;i++){const n=p.node[i],o=p.off[i];if(!best.has(n)||o<best.get(n))best.set(n,o);}D[c.k]=dijkstra(Int32Array.from(best.keys()),Float32Array.from(best.values()));}
  BASKET=new Float32Array(N);for(let i=0;i<N;i++){let m=0;for(const k of DAILY){const v=D[k][i];if(v>m)m=v;}BASKET[i]=m;}
  computeComps();cityRef();window.__bootMs=performance.now()-t0;
  resize();const t=fitBB(FIT,20);V.cx=t.cx;V.cy=t.cy;V.s=t.s;FITS=t.s;
  buildModeBar();recolor();updateLegend();computeArea();renderPanel();updateHint();
  try{method();}catch(e){console.error(e);}
  $('#loading').classList.add('off');requestAnimationFrame(loop);GUIDE.init();warm();}
/* what the first card would have had to wait for is made ready while nobody is pressing anything, one piece at a time */
function warm(){const L=[()=>WAYTO.graph('walk'),()=>fixesFor(new Set()),()=>IDEA.ready(),()=>WAYTO.graph('bike')],idle=window.requestIdleCallback||(f=>setTimeout(f,60));
  const next=()=>{const f=L.shift();if(!f)return;try{f();}catch(e){console.error(e);}idle(next,{timeout:5000});};setTimeout(()=>idle(next,{timeout:5000}),1200);}
window.addEventListener('resize',()=>{const r=mapEl.getBoundingClientRect();if(Math.abs(r.width-W)>1||Math.abs(r.height-H)>1){const c={...V};resize();Object.assign(V,c);dirty=true;if(S.prof)renderDrawer();}});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>setTimeout(boot,30));else setTimeout(boot,30);

/* rethink-proto: the street card opens with a thumbnail of the street illustration (spec 3, 15). A press opens the full drawer */
const PROTO_THUMB=(()=>{const card=document.getElementById('card');
  const put=()=>{if(!(S.ent&&S.ent.t==='road'&&S.prof))return;if(card.querySelector('.illthumb'))return;const ch=card.querySelector('.ch');/* while walking, the drawer holds the walk, not the illustration */const sv=S.dview==='walk'||drawerEl.classList.contains('wk-on')?(LASTILL&&LASTILL.r===S.prof?LASTILL.sv:null):illSvg();if(!ch||!sv)return;
    const b=document.createElement('button');b.type='button';b.className='illthumb';b.setAttribute('aria-expanded',String(drawerOpen()));
    const c=sv.cloneNode(true);c.removeAttribute('id');c.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));c.setAttribute('preserveAspectRatio','xMidYMid meet');{const vb=(sv.getAttribute('viewBox')||'').split(/[ ,]+/).map(Number);if(vb.length===4&&vb[3]>60)c.setAttribute('viewBox',vb[0]+' '+(vb[1]+18)+' '+vb[2]+' '+(vb[3]-58));}c.style.cssText='display:block;width:100%;height:auto;max-height:140px';c.removeAttribute('width');c.removeAttribute('height');c.setAttribute('aria-hidden','true');
    const cap=document.createElement('span');cap.className='illcap';cap.textContent=drawerOpen()?'האיור פתוח מתחת למפה · לחצו לסגירה':'איור הרחוב · לחצו להגדלה';
    b.append(c,cap);b.onclick=()=>setDrawer(!drawerOpen());
    ch.after(b);};
  new MutationObserver(()=>put()).observe(card,{childList:true});
  return {put};})();

/* rethink-2: the street card answers "why" and "what would fix it" (spec 2, 5, 6, 15).
   A crossing row from the crossing component, and one list of the interventions that touch this street, each in its own unit */
const PROTO_FIX=(()=>{const card=document.getElementById('card');
  /* section 31: one list for every kind of fix, from the shared FIXES (the pipeline's lists, the street's own catalogue, the gateways) */
  const fixes=r=>{FIX.onStreet(r);const L=fixesFor(new Set(r.edges));
    if(!L.length)return '<section class="pf-fix"><div class="lbl"><span>מה יתקן</span><span>הצעות לפי השפעה</span></div><p class="pf-none">הנתונים לא מראים כאן בעיה שאחת ההצעות של האטלס פותרת.</p></section>';
    return '<section class="pf-fix"><div class="lbl"><span>מה יתקן</span><span>גודל השינוי</span></div>'+FIX.list(L,8)+'</section>';};
  const put=()=>{if(!(S.ent&&S.ent.t==='road'&&S.prof))return;if(card.querySelector('.pf-fix'))return;const r=S.prof,crs=card.querySelector('.crs');if(!crs)return;
    const w=document.createElement('div');w.innerHTML=fixes(r);const f=w.firstChild;(card.querySelector('.ax')||crs.closest('section')||crs).after(f);
    f.querySelectorAll('.pf-it[data-fix]').forEach(b=>b.onclick=()=>fixCard(+b.dataset.fix));
    NARR.dress(card,NARR.of(r));};
  new MutationObserver(()=>put()).observe(card,{childList:true});
  return {put};})();

/* rethink-proto route: the state lives in the address (spec section 15). #s=<street>&e=<edge> or #h=<hood>. Back and Esc go up one level */
const PROTO_ROUTE=(()=>{let applying=false,last='';
  const cur=()=>{if(S.ent&&S.ent.t==='road'&&S.prof&&S.prof.edges&&S.prof.edges.length){const e=S.prof.edges[0];return 's='+encodeURIComponent(SNAMES[ES[e]])+'&e='+e;}
    const b=NAV.stack[0],hb=S.selHood>=0?S.selHood:b&&b.hood!=null?b.hood:-1;return hb>=0?'h='+encodeURIComponent(HOODS[hb].name):'';};
  const mark=()=>cur()+'|'+(S.ent&&$('#card').innerHTML?navKey():'');
  const write=()=>{if(applying)return;const m=mark();if(m===last)return;last=m;const h=cur();history.pushState(null,'',location.pathname+location.search+(h?'#'+h:''));};
  const apply=()=>{applying=true;NAV.src='map';try{const q=new URLSearchParams(location.hash.slice(1));
      if(q.has('s')){let sid=SNAMES.indexOf(q.get('s'));const e=q.has('e')?+q.get('e'):NaN;if(sid<0)sid=SNAMES0.indexOf(q.get('s'));if(sid>=0){if(Number.isFinite(e)&&e<M)openStreetAt(e);else{const ed=streetEdges(sid);if(ed.length)openStreetAt(ed[ed.length>>1]);}}}
      else if(q.has('h')){const i=HOODS.findIndex(h=>h.name===q.get('h'));if(i>=0)selectHood(i,true);}
      else{if(S.origin)clearOrigin();else if(S.ent)closeCard();if(S.selHood>=0)selectHood(-1);}}finally{applying=false;last=mark();}};
  /* one step up: the large drawing, the open detail, the card this one was opened from, the card, the neighbourhood */
  const up=()=>{if(drawerOpen())setDrawer(false);else if(S.cfocus&&S.prof)focusComp(S.prof,S.cfocus.k);else if(navBack());else if(S.origin)clearOrigin();else if(S.ent)closeCard();else if(S.selHood>=0)selectHood(-1);write();};
  const pop=()=>{const has=/(^#|&)s=/.test(location.hash);if(drawerOpen())setDrawer(false);const tp=NAV.stack[NAV.stack.length-1];if(tp?!(tp.hood!=null&&has):S.ent&&!has&&!/(^#|&)h=/.test(location.hash)){applying=true;try{if(!navBack()){if(S.origin)clearOrigin();else closeCard();}}finally{applying=false;last=mark();}}else apply();};
  new MutationObserver(()=>setTimeout(write,0)).observe(document.getElementById('card'),{childList:true});
  setInterval(write,400);
  addEventListener('popstate',pop);
  addEventListener('keydown',ev=>{if(ev.key!=='Escape')return;if(ev.target&&ev.target.id==='q')return;up();});
  if(location.hash.length>1)setTimeout(apply,300);
  return {apply,up,write,cur};})();
