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

/* the street card opens with the street itself from above, one typical block of it, alive (spec 3, 15). A press opens the drawing of the whole street */
const PROTO_THUMB=(()=>{const card=document.getElementById('card');
  const put=()=>{if(!(S.ent&&S.ent.t==='road'&&S.prof))return;if(card.querySelector('.illthumb,.sct'))return;const ch=card.querySelector('.ch');let q=null;try{q=SCN.today(()=>IDEA.portrait(S.prof,{w:400,hm:132}));}catch(e){console.error(e);}if(!ch||!q)return;
    const b=document.createElement('button');b.type='button';b.className='illthumb';b.setAttribute('aria-expanded',String(drawerOpen()));
    b.innerHTML=q.svg+'<span class="illcap"></span>';b.dataset.w=mlText(q.where);b.querySelector('.illcap').textContent=illCap(b,drawerOpen());b.onclick=()=>setDrawer(!drawerOpen());ch.after(b);};
  new MutationObserver(()=>put()).observe(card,{childList:true});
  return {put};})();

/* rethink-2: the street card answers "why" and "what would fix it" (spec 2, 5, 6, 15).
   A crossing row from the crossing component, and one list of the interventions that touch this street, each in its own unit */
const PROTO_FIX=(()=>{const card=document.getElementById('card');
  /* section 31: one list for every kind of fix, from the shared FIXES (the pipeline's lists, the street's own catalogue, the gateways) */
  const fixes=r=>{FIX.onStreet(r);const L=fixesFor(new Set(r.edges));
    if(!L.length)return '<section class="pf-fix"><div class="lbl"><span>מה יתקן</span><span>הצעות לפי השפעה</span></div><p class="pf-none">הנתונים לא מראים כאן בעיה שאחת ההצעות של האתר פותרת.</p></section>';
    return '<section class="pf-fix"><div class="lbl"><span>מה יתקן</span><span>גודל השינוי</span></div>'+FIX.list(L,8)+'</section>';};
  const put=()=>{if(!(S.ent&&S.ent.t==='road'&&S.prof))return;if(card.querySelector('.pf-fix'))return;const r=S.prof,crs=card.querySelector('.crs');if(!crs)return;
    const w=document.createElement('div');w.innerHTML=S.scen?SCN.streetList(r):fixes(r);const f=w.firstChild;(card.querySelector('.ax')||crs.closest('section')||crs).after(f);
    f.querySelectorAll('.pf-it[data-fix]').forEach(b=>b.onclick=()=>fixCard(+b.dataset.fix));
    NARR.dress(card,NARR.of(r));};
  new MutationObserver(()=>put()).observe(card,{childList:true});
  return {put};})();

/* The back button closes what lies over the page first, one layer at a time: the map or the street of a story on a phone, the methods page, the large drawing, a step
   of the tour. open(fn, off): one more step in the history; fn closes the layer when the reader goes back, off tells its owner that a new card was opened over it.
   shut(h, then): the layer (or a list of them) closed by itself, so its step is taken back, and then goes on. Everything passes through the one listener of
   PROTO_ROUTE: on the window listeners run in the order they were added, so none of them can stop the ones before it */
const BACK=(()=>{const L=[];let skip=null,n=0;
  const open=(fn,off)=>{const h={fn,off,id:Date.now()+'.'+(++n)};try{history.pushState({layer:h.id},'',location.href);}catch(e){return null;}L.push(h);return h;};
  const shut=(h,then)=>{const T=(Array.isArray(h)?h:[h]).filter(x=>x&&L.includes(x)),top=T[T.length-1];T.forEach(x=>L.splice(L.indexOf(x),1));if(!top||!history.state||history.state.layer!==top.id){if(then)then();return;}
    const done=()=>{clearTimeout(skip.t);skip=null;if(then)then();};skip={done,t:setTimeout(done,1500)};history.go(-T.length);};
  /* true: the step belonged to a layer, and the card stays as it is */
  const pop=e=>{if(skip){skip.done();return true;}const h=L.pop();if(h){h.fn();return true;}if(e&&e.state&&e.state.layer){history.back();return true;}return false;};
  const clear=()=>{while(L.length){const h=L.pop();if(h.off)h.off();}};
  return{open,shut,pop,clear,get busy(){return !!skip;}};})();

/* the state lives in the address (spec section 15, and docs/ARCHITECTURE.md section 47): #s=<street>&e=<edge>, #h=<neighbourhood>, #st=<story>,
   #o=<x>,<y> for an address, or #c=<kind>.<index>&n=<title> for any other card, and then l=<lens> and y=2031. Back and Esc go up one level */
const PROTO_ROUTE=(()=>{let applying=false,last=null,tail='';const TITLE='כל רחוב, כל דקה',inStory=()=>STORY.on&&$('#panel').dataset.tab==='story'?STORY.on.s:null;
  const title=()=>{const st=inStory();if(st)return st.title;const h=S.ent&&document.querySelector('#card .ch h3');return h?h.textContent.trim():S.selHood>=0?HOODS[S.selHood].name:'';};
  const cur=()=>{const st=inStory();if(st)return 'st='+st.id;const n=S.ent;if(n&&n.t==='road'&&S.prof&&S.prof.edges&&S.prof.edges.length){const e=S.prof.edges[0];return 's='+encodeURIComponent(SNAMES[ES[e]])+'&e='+e;}
    if(n&&n.t==='point'&&S.origin)return 'o='+Math.round(S.origin.x)+','+Math.round(S.origin.y)+(S.origin.label?'&n='+encodeURIComponent(S.origin.label):'');
    const ni=n&&(n.t==='seg'?n.e:n.i);if(n&&n.t!=='road'&&Number.isInteger(ni)&&$('#card').innerHTML)return 'c='+n.t+'.'+ni+'&n='+encodeURIComponent(title());
    const b=NAV.stack[0],hb=S.selHood>=0?S.selHood:b&&b.hood!=null?b.hood:-1;return hb>=0?'h='+encodeURIComponent(HOODS[hb].name):'';};
  /* the lens and the year belong to the address of a card, not to a story, which sets its own */
  const tailNow=()=>inStory()?'':(S.lens?'&l='+S.lens:'')+(S.scen?'&y=all'+(SCN.alt!=='balanced'?'&a='+SCN.alt:''):S.future?'&y=2031':'')+CHG.tail(),address=()=>(cur()+tailNow()).replace(/^&/,'');
  const mark=()=>cur()+'|'+(S.ent&&$('#card').innerHTML?navKey():'');
  const name=T=>{document.title=(T?T+' · ':'')+TITLE+(T?'':' · תל אביב-יפו');if(T)START.seen(cur(),T);};
  const here=()=>{const u=address();return location.pathname+location.search+(u?'#'+u:'');},set=()=>{if(here()!==location.pathname+location.search+location.hash)history.replaceState(history.state,'',here());last=mark();tail=tailNow();name(title());};
  let waiting=false;
  const write=()=>{if(applying||waiting||BACK.busy||document.documentElement.classList.contains('tour'))return;const m=mark(),t=tailNow();if(m===last&&t===tail)return;const to=here();
    /* a new card is a new step back; the first look at the page, or a change of lens or year, only corrects the address */
    if(last===null||m===last)history.replaceState(history.state,'',to);else{BACK.clear();history.pushState(null,'',to);}last=m;tail=t;name(title());};
  const apply=first=>{/* the view with every proposal has its data fetched first, and then the address is read again */
    if(!S.scen&&new URLSearchParams(location.hash.slice(1)).get('y')==='all'){if(!waiting){waiting=true;SCN.on({card:false}).then(ok=>{waiting=false;if(ok)apply(first);});}return;}
    applying=true;NAV.src='map';try{const q=new URLSearchParams(location.hash.slice(1));
      if(S.scen){SCN.setAlt(q.get('a')||'balanced');CHG.read(q);}
      if(first===true){const l=q.get('l');if(q.get('y')==='2031'&&!S.future)setFuture(true);if(PROTO_LENSES.some(([k])=>k===l)&&S.lens!==l)setLens(l);protoLensSync();}
      if(q.has('st')){const i=STORY.LIB.findIndex(x=>x.id===q.get('st'));if(i>=0){setTab('story');STORY.open(i);}return;}
      if(q.has('o')){const[x,y]=q.get('o').split(',').map(Number);if(Number.isFinite(x)&&Number.isFinite(y)){/* the name comes from outside: words only */setOrigin(x,y,(q.get('n')||'').replace(/"/g,'״').replace(/'/g,'׳').replace(/[<>&`]/g,'').slice(0,60)||null);if(S.origin)flyTo(x,y,Math.max(V.s,0.45));}return;}
      if(q.has('c')){const[t,i]=q.get('c').split('.');/* the lists are rebuilt with new data: an old link that now points at another card opens nothing */try{if(t==='seg'){if(+i>=0&&+i<M){segmentCard(+i);flyTo(EMX[+i],EMY[+i],Math.max(V.s,1.2));}}else openEntity({t,i:+i});}catch(e){S.ent=null;}if(!S.ent||q.has('n')&&title()!==q.get('n'))closeCard();return;}
      if(q.has('s')){const w=q.get('s'),e=q.has('e')?+q.get('e'):NaN;let sid=SNAMES.indexOf(w);if(sid<0)sid=SNAMES0.indexOf(w);if(sid>=0){if(e<M&&(SNAMES[ES[e]]===w||SNAMES0[ES[e]]===w))openStreetAt(e);else{const ed=streetEdges(sid);if(ed.length)openStreetAt(ed[ed.length>>1]);}}}
      else if(q.has('h')){const i=HOODS.findIndex(h=>h.name===q.get('h'));if(i>=0)selectHood(i,true);}
      else{if(S.origin)clearOrigin();else if(S.ent)closeCard();if(S.selHood>=0)selectHood(-1);/* a link to the view with every proposal opens on its card, like the switch */if(first===true&&S.scen)SCN.showCard();}}finally{applying=false;set();}};
  /* one step up: the large drawing, the open detail, the card this one was opened from, the card, the neighbourhood */
  const up=()=>{if(drawerOpen())setDrawer(false);else if(S.cfocus&&S.prof)focusComp(S.prof,S.cfocus.k);else if(navBack());else if(S.origin)clearOrigin();else if(S.ent)closeCard();else if(S.selHood>=0)selectHood(-1);else if(S.scen)SCN.off();write();};
  const pop=e=>{if(BACK.pop(e))return;
    /* a step back over the switch: into the scenario, or out of it */
    const all=/(^#|&)y=all/.test(location.hash);if(all!==!!S.scen){if(drawerOpen())setDrawer(false);if(all){apply();return;}applying=true;try{SCN.off();if(/(^#|&)y=2031/.test(location.hash))setFuture(true);}finally{applying=false;}apply();return;}const has=/(^#|&)(s|c|o|st)=/.test(location.hash);if(drawerOpen())setDrawer(false);
    if(inStory()&&!/(^#|&)st=/.test(location.hash)){applying=true;try{STORY.list();}finally{applying=false;set();}return;}
    const tp=NAV.stack[NAV.stack.length-1];if(tp?!(tp.hood!=null&&has):S.ent&&!has&&!/(^#|&)h=/.test(location.hash)){applying=true;try{if(!navBack()){if(S.origin)clearOrigin();else closeCard();}}finally{applying=false;set();}}else apply();};
  new MutationObserver(()=>setTimeout(write,0)).observe(document.getElementById('card'),{childList:true});
  setInterval(write,400);
  addEventListener('popstate',pop);
  /* on a wide screen the street at eye level is a step as well: back leads from it to the map */
  let low=null;new MutationObserver(()=>{const R=document.documentElement.classList,w=mapEl.classList.contains('street')&&!R.contains('mh')&&!R.contains('tour');if(w&&!low)low=BACK.open(()=>{low=null;setDrawer(false);},()=>{low=null;});else if(!w&&low){const h=low;low=null;BACK.shut(h);}}).observe(mapEl,{attributes:true,attributeFilter:['class']});
  addEventListener('keydown',ev=>{if(ev.key!=='Escape')return;if(ev.target&&ev.target.id==='q')return;up();});
  if(location.hash.length>1)setTimeout(()=>apply(true),300);else last=null;
  return {apply,up,write,cur,address,title};})();
