/* scenario: begin */
/* "עם כל ההצעות" (docs/ARCHITECTURE.md, section 60; docs/scenario-v60.md): the estimate of the city with every proposal of the atlas carried out, a third
   state beside today and 2031. data/scenario.json is fetched when the view is first opened. Its arrays replace those of today in LS, CF and their
   siblings, the way setFuture does it, so every card, lens, ranking and tooltip shows the after-state and the change against today (LST, CFT).
   It is never 2031: entering it turns 2031 off, and any press on the year leaves it. What is computed from today (the catalogue of proposals, their
   drawings) is computed inside SCN.today, so that the ids and the "today" pictures stay those of today */
const SCN=(()=>{
  let D=null,A=null,B=null,loading=null,want=0;
  const CKEY={cross:'w_cross',xing:'w_xing',shade:'w_shade',sw:'w_sw',wid:'w_wid',lot:'w_lot',noise:'w_noise',path:'b_path',net:'b_net',comf:'b_comf',street:'b_street',pri:'t_pri'};
  /* the arrays that are written in place (they are const), with today's copy kept */
  const inPlace=()=>[[ENDB,'noise_db',Uint8Array],[EVEH,'veh',Uint16Array],[EVSRC,'veh_src',Uint8Array],[SH,'shade_walk',Uint8Array],[EPED,'edge_ped',Uint8Array],[LSWD,'sw_dm',Uint8Array],[LBLOCK,'block_m',Uint16Array],[LLANES,'lanes_xing',Uint8Array]].filter(([a,k])=>a&&D.edges[k]);
  function load(){if(D)return Promise.resolve(D);if(loading)return loading;const v=window.__V&&window.__V.scenario;
    return loading=fetch('scenario.json'+(v?'?v='+v:'')).then(r=>{if(!r.ok)throw new Error(r.status);return r.json();}).then(j=>{if(j.edges_n!==M)throw new Error('scenario.json does not match the street network');return D=j;}).finally(()=>{loading=null;});}
  /* decode once: A the after-state, B today's copies of what is overwritten */
  function prepare(){if(A)return;const X_=D.edges;const LU=LUq();A={LS:{},CF:{},place:[],u:{}};B={place:[],u:{},CF:{},LS:{}};
    for(const k of ['score','walk','bike','transit']){A.LS[k]=u8f(X_[k]);B.LS[k]=LS[k];}
    for(const k in CKEY){A.CF[k]=u8f(X_[CKEY[k]]);B.CF[k]=CF[k];}
    for(const k of ['u_street','u_surr']){A.u[k]=u8f(X_[k]);B.u[k]=LU[k];}
    for(const[a,k,T] of inPlace()){A.place.push(dec(X_[k],T));B.place.push(a.slice());}
    A.bike=dec(X_.edge_bike,Uint8Array);A.bq=dec(X_.bq,Uint8Array);A.bdirs=dec(X_.bdirs,Uint8Array);}
  function swap(on){const Q=on?A:B,LU=LUq();for(const k in Q.LS)LS[k]=Q.LS[k];for(const k in Q.CF)CF[k]=Q.CF[k];for(const k in Q.u)LU[k]=Q.u[k];
    inPlace().forEach(([a],i)=>a.set(Q.place[i]));for(let e=0;e<M;e++){const d=ENDB[e];ENOISE[e]=d<=55?1:d<=60?2:d<=65?3:d<=70?4:d<=75?5:6;}
    EBK=on?A.bike:EBIKE;BQK=on?A.bq:LBQ;BDK=on?A.bdirs:LBDIRS;CTR.fill(0);}
  /* run fn on today's data: the catalogue and every "today" drawing */
  function today(fn){if(!S.scen)return fn();S.scen=0;swap(false);try{return fn();}finally{swap(true);S.scen=1;}}
  function refresh(){computeScore();cityRef();for(const r of [...ROADS,S.prof])if(r){delete r._pl;delete r._pl0;delete r._agg;delete r._ill;delete r._rail;}
    recolor();updateLegend();vpKey='';AREA=null;computeArea();if(typeof STRT!=='undefined')STRT.sync();buttons();if(S.prof&&drawerOpen())renderDrawer();if($('#panel').dataset.tab==='area')renderPanel();updateHint();bump();}
  /* a claim's own button to a proposal is hidden while every proposal is already in the numbers */
  const mark=()=>document.documentElement.classList.toggle('scn',!!S.scen);
  const buttons=()=>$$('#yr button').forEach(b=>{b.setAttribute('aria-pressed',String(+b.dataset.y===YK()));if(b.dataset.y==='2')b.setAttribute('aria-busy',String(!!loading));});
  /* the open card, drawn again for the other state */
  function redraw(){if(!S.ent||!$('#card').innerHTML)return;if(S.ent.t==='road'&&S.prof){const q=NAV.quiet;NAV.quiet=true;try{profileCard(S.prof);}finally{NAV.quiet=q;}}else if(S.ent.t==='fix')fixCard(S.ent.i);else cardLens();}
  const say=(t,retry)=>{const m=$('#hint');m.innerHTML=t+(retry?' <button type="button" class="linkish" id="sc-retry">לנסות שוב</button>':'');m.dataset.t=m.innerHTML;m.hidden=!t;m.classList.remove('gone');const b=$('#sc-retry');if(b)b.onclick=()=>on();};
  /* opt.card false: keep what is open (a link to a card, the back button) */
  function on(opt){opt=opt||{};if(S.scen)return Promise.resolve(true);const me=++want;
    say(D?'':'טוענים את העיר עם כל ההצעות…');const p=load();buttons();
    return p.then(()=>{if(me!==want||S.scen)return S.scen===1;
      if(S.future)setFuture(false);
      /* what is built lazily from today's data is built before the data changes */
      fixesFor(new Set());IDEA.ready();try{HP.stats();NARR.barrier(ROADS[0]);}catch(e){console.error(e);}
      prepare();wipe();S.scen=1;swap(true);mark();say('');refresh();
      if(opt.card!==false){if(typeof MOB!=='undefined'&&MOB.st)MOB.close(false);SCN.showCard();}else redraw();return true;},
    e=>{console.error(e);say('התרחיש לא נטען. בדקו את החיבור.',true);buttons();return false;});}
  /* back to today. keep: the year is about to change and setFuture draws the rest */
  function off(keep){want++;if(!S.scen){buttons();return;}wipe();swap(false);S.scen=0;mark();S.mlHi=null;
    for(let i=NAV.stack.length-1;i>=0;i--)if(NAV.stack[i].ent&&NAV.stack[i].ent.t==='scn')NAV.stack.splice(i,1);
    const mine=S.ent&&S.ent.t==='scn';if(mine)closeCard();refresh();if(!mine&&!keep)redraw();}

  /* ---------- the map: what changes, in ink, by line style. Colour stays the score of the after-state ---------- */
  const KIND={new_bike:'bike',bus_corridor:'bus',pedestrian_street:'ped',bike_path:'bike',contraflow:'bike',bus_lane:'bus',bus_gate:'bus',trees_shade:'other',calming:'other',sidewalk:'other',lane_removal:'other',crossing:'other',lot_front:'other'};
  const cats=()=>ORDER.filter(k=>k==='plans'||D.categories[k]);
  const ORDER=['new_path','new_bridge','new_park','new_bike','bus_corridor','pedestrian_street','bike_path','contraflow','bus_lane','bus_gate','lane_removal','sidewalk','crossing','trees_shade','calming','lot_front','corner','stop','signal','bike_street','square','part_time','modal_filter','plans'];
  const F={off:new Set()};
  const on_=k=>!F.off.has(k);
  let GEO=null;
  function changes(){if(D.__ready)return D.changes;for(const c of D.changes){c.ea=c.ed?dec(c.ed,Int32Array):new Int32Array(0);}D.__ready=1;return D.changes;}
  const plans=()=>CITYP.L.filter(p=>p.k==='lane'||p.k==='swap'||p.k==='sea');
  const list=()=>changes().filter(c=>on_(c.cat));
  /* the edges and the points of the chosen categories, once for every choice */
  function geo(){const key=[...F.off].sort().join();if(GEO&&GEO.key===key)return GEO;const S_={ped:new Set(),bike:new Set(),bus:new Set(),other:new Set()},pts=[],p=new Set();
    for(const c of list()){/* a closure left out because of the buses is not drawn as a closed street */const k=c.bus_street?null:KIND[c.cat];if(k)for(const e of c.ea)S_[k].add(e);else pts.push(c);}
    if(on_('plans'))for(const q of plans())for(const e of q.ed)p.add(e);
    const arr=s=>Int32Array.from(s);return GEO={key,ped:arr(S_.ped),bike:arr(S_.bike),bus:arr(S_.bus),other:arr(S_.other),plans:arr(p),pts};}
  function path(c,ed,keep){const[X0,Y0,X1,Y1]=viewRect(40/V.s);c.beginPath();for(const e of ed){if(keep&&!keep(e))continue;const a=E[2*e],b=E[2*e+1],ax=NXY[2*a],ay=NXY[2*a+1],bx=NXY[2*b],by=NXY[2*b+1];
    if((ax<X0&&bx<X0)||(ax>X1&&bx>X1)||(ay<Y0&&by<Y0)||(ay>Y1&&by>Y1))continue;c.moveTo(sx(ax),sy(ay));c.lineTo(sx(bx),sy(by));}}
  const widths=lw=>{const far=V.s<0.5;return[far?Math.max(0.7,lw*0.62):lw*0.85,Math.max(2.4,lw*2.2)];};
  /* under the coloured streets: an ink edge around a street that changes in any other way */
  function under(c,lw){const g=geo(),W_=widths(lw),far=V.s<0.16;c.save();c.lineCap='butt';
    for(const main of [0,1]){path(c,g.other,e=>PROTO_MAIN[e]===main);c.strokeStyle=far?'rgba(18,18,18,.3)':'rgba(18,18,18,.55)';c.lineWidth=W_[main]+(far?1.2:3);c.stroke();c.strokeStyle='#fbfaf7';c.lineWidth=W_[main]+(far?0:.6);c.stroke();}
    c.restore();}
  function over(c,lw){const g=geo(),W_=widths(lw),far=V.s<0.16;c.save();
    /* bus priority: two thin ink rails along the street, its own colour between them */
    c.lineCap='butt';for(const main of [0,1]){path(c,g.bus,e=>PROTO_MAIN[e]===main);c.strokeStyle='#121212';c.lineWidth=W_[main]+(far?2.2:5);c.stroke();c.strokeStyle='#fff';c.lineWidth=W_[main]+(far?1:2);c.stroke();}
    {const scored=streetKind()==='score';for(const e of g.bus){if(!inView(EMX[e],EMY[e],80))continue;const a=E[2*e],b=E[2*e+1];c.beginPath();c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));c.strokeStyle=scored?colRG(scoreT(SCORE[e])):MUTED;c.lineWidth=W_[PROTO_MAIN[e]];c.stroke();}}
    /* a bicycle path: ink dashes on a white line */
    path(c,g.bike);c.strokeStyle='#fff';c.lineWidth=far?2:4;c.stroke();c.setLineDash(far?[4,3]:[8,5]);c.strokeStyle='#121212';c.lineWidth=far?1.2:2;c.stroke();c.setLineDash([]);
    /* a street without cars: round ink dots */
    c.lineCap='round';path(c,g.ped);c.strokeStyle='#fff';c.lineWidth=far?4:8;c.stroke();c.setLineDash([.1,far?4:9]);c.strokeStyle='#121212';c.lineWidth=far?3:5.5;c.stroke();c.setLineDash([]);
    /* what the city announced: dash and dot */
    path(c,g.plans);c.lineCap='butt';c.strokeStyle='#fff';c.lineWidth=far?3:6;c.stroke();c.setLineDash([10,4,2,4]);c.strokeStyle='#44423d';c.lineWidth=far?1.6:3;c.stroke();c.setLineDash([]);
    /* proposals whose effect is not computed: a small ring, from the neighbourhood view */
    if(V.s>=0.25){const r=V.s<0.6?2.2:3.2;for(const q of g.pts){if(!inView(q.x,q.y))continue;dot(c,sx(q.x),sy(q.y),r,'#fff','#121212',1.2);}}
    c.restore();}
  const legend=()=>{const g=geo(),k=(st,t)=>'<span><i style="'+st+'"></i>'+t+'</span>',out=[];
    if(g.ped.length)out.push(k('background:radial-gradient(circle,#121212 2px,transparent 2.5px) 0 50%/6px 6px repeat-x;width:18px;height:6px','מדרחוב'));
    if(g.bike.length)out.push(k('background:repeating-linear-gradient(90deg,#121212 0 6px,transparent 6px 9px);width:18px;height:2px','שביל אופניים'));
    if(g.bus.length)out.push(k('border-block:2px solid #121212;width:18px;height:7px;background:#ece7dc','עדיפות לאוטובוסים'));
    if(g.other.length)out.push(k('width:18px;height:6px;background:#e6e2d8;border:1px solid #6b6862','שינוי אחר ברחוב'));
    if(g.plans.length)out.push(k('background:repeating-linear-gradient(90deg,#44423d 0 8px,transparent 8px 10px,#44423d 10px 12px,transparent 12px 14px);width:18px;height:3px','תוכנית של העירייה'));
    if(g.pts.length)out.push(k('width:8px;height:8px;border-radius:50%;border:1.5px solid #121212;background:#fff','בלי חישוב השפעה (מקרוב)'));
    return out.length?'<div class="lg-k lg-scn">'+out.join('')+'</div>':'';};

  /* ---------- residents along a change, and what it takes ---------- */
  let GRID=null,RES=new Map();
  function residents(c){let v=RES.get(c.id);if(v!=null)return v;const R=60;if(!GRID){GRID=new Map();for(let j=0;j<NA;j++){const k=Math.floor(AXY[2*j]/100)+','+Math.floor(AXY[2*j+1]/100);let a=GRID.get(k);if(!a)GRID.set(k,a=[]);a.push(j);}}
    const seen=new Set();v=0;for(const e of c.ea){const a=E[2*e],b=E[2*e+1],ax=NXY[2*a],ay=NXY[2*a+1],bx=NXY[2*b],by=NXY[2*b+1];
      for(let gx=Math.floor((Math.min(ax,bx)-R)/100);gx<=Math.floor((Math.max(ax,bx)+R)/100);gx++)for(let gy=Math.floor((Math.min(ay,by)-R)/100);gy<=Math.floor((Math.max(ay,by)+R)/100);gy++)for(const j of GRID.get(gx+','+gy)||[]){
        if(!seen.has(j)&&segDistW(AXY[2*j],AXY[2*j+1],ax,ay,bx,by)<=R){seen.add(j);v+=APOP[j];}}}
    RES.set(c.id,v);return v;}
  /* an estimate of the kind of work, not of its price */
  const EFF={paint:'צבע ושילוט',curb:'עבודה באבן השפה',build:'בנייה'};
  const EFFT={bus_lane:'paint',bus_paint:'paint',flex:'paint',busgate:'paint',bike_lane:'paint',contraflow:'paint',bikestreet:'paint',school:'paint',play:'paint',weekend:'paint',cell:'paint',slow30:'paint',signal_sync:'paint',greenman:'paint',scramble:'paint',crossing:'paint',openc:'paint',
    contwalk:'curb',bulb:'curb',raised:'curb',calm30:'curb',path_upgrade:'curb',stop_move:'curb',trees:'curb',
    road_diet:'build',pedestrian:'build',sidewalk:'build',lot_front:'build',coast_walk:'build',shadeway:'build',canopy:'build',square:'build',bike_link:'build',quiet:'build',shadewait:'build'};
  const effort=c=>EFF[EFFT[c.type]||'curb'];
  /* the ten that give the most: points of the combined score over the change's streets, times the residents along them */
  let RANKED=null;
  function ranked(){if(!RANKED)RANKED=changes().filter(c=>c.eff&&c.eff.score>0).map(c=>({c,v:c.eff.score*residents(c)})).sort((a,b)=>b.v-a.v);return RANKED.filter(o=>on_(o.c.cat));}

  /* ---------- opening a change: the site's own card of that proposal ---------- */
  function ensure(c){if(FIXID.has(c.id))return true;fixesFor(new Set());if(FIXID.has(c.id))return true;
    if(c.id.startsWith('cn-'))IDEA.corner(+c.id.slice(3));
    else{const sids=new Set();for(const e of c.ea||[])if(goodName(SNAMES[ES[e]]))sids.add(ES[e]);for(const sid of sids){const r=ROADS.find(q=>q.sid===sid)||IDEA.rOf(sid);if(r&&r.edges&&r.edges.length)FIX.onStreet(r);if(FIXID.has(c.id))break;}}
    return FIXID.has(c.id);}
  function open(c){NAV.src='card';S.mlHi=null;const ok=today(()=>ensure(c));
    if(ok){fixCard(FIXID.get(c.id));}else if(c.ea.length){fitEdges(c.ea,200);openStreetAt(c.ea[c.ea.length>>1]);return;}
    if(c.ea.length)fitEdges(c.ea,220);else flyTo(c.x,c.y,Math.max(V.s,1.2));}
  const byId=id=>changes().find(c=>c.id===id);

  /* the three alternatives of contract v2 (docs/scenario-v60.md). The top level of the file is the balanced one; another alternative brings its own city,
     neighbourhoods, list of changes and the arrays that differ. The catalogue and today's arrays are untouched */
  let alt='balanced',TOP=null;
  function setAlt(k){const Q=D&&D.alternatives&&D.alternatives[k];if(!Q||k===alt)return false;
    changes();if(!TOP)TOP={city:D.city,hoods:D.hoods,edges:D.edges,categories:D.categories,changes:D.changes};
    const live=S.scen===1;if(live){wipe();swap(false);}A=null;alt=k;const top=k==='balanced';
    D.edges=top?TOP.edges:Object.assign({},TOP.edges,Q.edges||{});D.city=top?TOP.city:Object.assign({},TOP.city,Q.city);D.hoods=Q.hoods||TOP.hoods;
    const ids=Q.change_ids&&new Set(Q.change_ids);D.changes=ids?TOP.changes.filter(c=>ids.has(c.id)):TOP.changes.filter(c=>!c.alts||c.alts.includes(k));
    D.categories={};for(const q in TOP.categories){const L=D.changes.filter(c=>c.cat===q),set=new Set();let m=0;for(const c of L)for(const e of c.ea)set.add(e);for(const e of set)m+=EW[e];
      const nw=/^new_(path|bridge|park)$/.test(q),n=nw?((q==='new_park'?Q.park_ids:Q.link_ids)||[]).length&&(q==='new_park'?Q.park_ids.length:(D.new_links||[]).filter(l=>Q.link_ids.includes(l.id)&&l.cat===q).length):L.length;
      if(n)D.categories[q]=Object.assign({},TOP.categories[q],{n},nw?{}:{km:m/1000,scored:L.filter(c=>c.eff).length});}
    GEO=null;RANKED=null;
    if(live){prepare();swap(true);refresh();}return true;}

  return{setAlt,get alt(){return alt;},load,on,off,today,under,over,legend,open,ensure,byId,changes,list,ranked,residents,effort,plans,cats,F,on_,get data(){return D;},
    card:()=>SCN.showCard(),get pending(){return !!loading;}};})();
/* scenario: end */
