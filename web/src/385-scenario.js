/* scenario: begin */
/* "עם כל ההצעות" (docs/ARCHITECTURE.md, section 60; docs/scenario-v60.md): the estimate of the city with every proposal of the atlas carried out, a third
   state beside today and 2031. data/scenario.json is fetched when the view is first opened. Its arrays replace those of today in LS, CF and their
   siblings, the way setFuture does it, so every card, lens, ranking and tooltip shows the after-state and the change against today (LST, CFT).
   It is never 2031: entering it turns 2031 off, and any press on the year leaves it. What is computed from today (the catalogue of proposals, their
   drawings) is computed inside SCN.today, so that the ids and the "today" pictures stay those of today */
const SCN=(()=>{
  let D=null,A=null,B=null,NEW=null,loading=null,want=0;
  const CKEY={cross:'w_cross',xing:'w_xing',shade:'w_shade',sw:'w_sw',wid:'w_wid',lot:'w_lot',noise:'w_noise',path:'b_path',net:'b_net',comf:'b_comf',street:'b_street',pri:'t_pri'};
  /* the arrays that are written in place (they are const), with today's copy kept */
  const inPlace=()=>[[ENDB,'noise_db',Uint8Array],[EVEH,'veh',Uint16Array],[EVSRC,'veh_src',Uint8Array],[SH,'shade_walk',Uint8Array],[EPED,'edge_ped',Uint8Array],[LSWD,'sw_dm',Uint8Array],[LBLOCK,'block_m',Uint16Array],[LLANES,'lanes_xing',Uint8Array]].filter(([a,k])=>a&&D.edges[k]);
  function load(){if(D)return Promise.resolve(D);if(loading)return loading;const v=window.__V&&window.__V.scenario;
    return loading=fetch('scenario.json'+(v?'?v='+v:'')).then(r=>{if(!r.ok)throw new Error(r.status);return r.json();}).then(j=>{if(j.edges_n!==M)throw new Error('scenario.json does not match the street network');return D=j;}).finally(()=>{loading=null;});}
  /* decode once: A the after-state, B today's copies of what is overwritten */
  function prepare(){if(A)return;const X_=Object.assign({},D.edges,alt()&&alt().edges);const LU=LUq();A={LS:{},CF:{},place:[],u:{}};B={place:[],u:{},CF:{},LS:{}};
    for(const k of ['score','walk','bike','transit']){A.LS[k]=u8f(X_[k]);B.LS[k]=LS[k];}
    for(const k in CKEY){A.CF[k]=u8f(X_[CKEY[k]]);B.CF[k]=CF[k];}
    for(const k of ['u_street','u_surr']){A.u[k]=u8f(X_[k]);B.u[k]=LU[k];}
    for(const[a,k,T] of inPlace()){A.place.push(dec(X_[k],T));B.place.push(a.slice());}
    A.bike=dec(X_.edge_bike,Uint8Array);A.bq=dec(X_.bq,Uint8Array);A.bdirs=dec(X_.bdirs,Uint8Array);
    /* what the map has a symbol for and the file has no array of: car-free streets (the walking halo) and bus lanes (the yellow of the bus layer) */
    const ped=dec(X_.edge_ped,Uint8Array);NEW={ped:new Set(),bus:new Set(),bike:[]};
    for(const c of changes())if((c.cat==='bus_lane'||c.cat==='bus_gate'||c.cat==='bus_corridor')&&!c.bus_street)for(const e of c.ea)if(!EBL[e])NEW.bus.add(e);
    A.walk=WALKONLY.slice();B.walk=WALKONLY.slice();A.ebl=EBL.slice();B.ebl=EBL.slice();for(const e of NEW.bus)A.ebl[e]=1;
    for(let e=0;e<M;e++){if(ped[e]===1&&EPED[e]!==1){NEW.ped.add(e);A.walk[e]=1;}
      if(A.bike[e]&&(!EBIKE[e]||A.CF.path[e]>B.CF.path[e]||A.bdirs[e]!==LBDIRS[e]))NEW.bike.push(e);}
    NEW.bikeSet=new Set(NEW.bike);}
  function swap(on){const Q=on?A:B,LU=LUq();for(const k in Q.LS)LS[k]=Q.LS[k];for(const k in Q.CF)CF[k]=Q.CF[k];for(const k in Q.u)LU[k]=Q.u[k];
    inPlace().forEach(([a],i)=>a.set(Q.place[i]));WALKONLY.set(Q.walk);EBL.set(Q.ebl);for(let e=0;e<M;e++){const d=ENDB[e];ENOISE[e]=d<=55?1:d<=60?2:d<=65?3:d<=70?4:d<=75?5:6;}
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

  /* ---------- the map: today's map with the after-state in it. Additions are drawn with the symbols today's map has for what exists; nothing in ink ---------- */
  const cats=()=>ORDER.filter(k=>k==='plans'||D.categories[k]&&D.categories[k].n>0);
  const ORDER=['new_path','new_bridge','new_park','new_centre','new_shops','bike_share','new_bike','bus_corridor','pedestrian_street','bike_path','contraflow','bus_lane','bus_gate','lane_removal','sidewalk','crossing','trees_shade','calming','lot_front','corner','stop','signal','bike_street','square','part_time','modal_filter','plans'];
  const F={off:new Set()};
  const on_=k=>!F.off.has(k);
  /* the chosen alternative (scenario.json v2, docs/scenario-v60.md "Contract v2"): the top-level fields are the balanced one, and careful and ideal carry
     the edge arrays that differ and the ids of what is in them. A file without alternatives is the balanced one */
  let ALT='balanced',CH=null,EXTRA=null;
  const alt=()=>D&&D.alternatives&&D.alternatives[ALT]||null;
  const inAlt=(q,ids)=>{const a=alt();if(!a)return true;return a[ids]?a[ids].includes(q.id):!q.alts||q.alts.includes(ALT);};
  function changes(){if(!D.__ready){for(const c of D.changes)c.ea=c.ed?dec(c.ed,Int32Array):new Int32Array(0);D.__ready=1;}
    return CH||(CH=D.changes.filter(c=>inAlt(c,'change_ids')));}
  /* another alternative brings its own city, neighbourhoods, edge arrays and ids; changes() filters by them, and the categories are counted again */
  let TOP=null;
  const POINTS=/^(new_centre|new_shops|bike_share)$/;
  function setAlt(name){if(name===ALT)return true;const Q=D&&D.alternatives&&D.alternatives[name];if(!Q)return false;
    changes();if(!TOP)TOP={city:D.city,hoods:D.hoods,categories:D.categories};
    const was=S.scen;if(was){wipe();swap(false);S.scen=0;S.mlHi=null;}
    ALT=name;A=B=NEW=CH=EXTRA=RANKED=null;const top=name==='balanced';
    D.city=top?TOP.city:Object.assign({},TOP.city,Q.city);D.hoods=top?TOP.hoods:Q.hoods||TOP.hoods;
    const cs=changes();D.categories={};
    for(const q in TOP.categories){const L=cs.filter(c=>c.cat===q),set=new Set();let m=0;for(const c of L)for(const e of c.ea)set.add(e);for(const e of set)m+=EW[e];
      const pt=POINTS.test(q),nw=pt||/^new_(path|bridge|park)$/.test(q),ids=nw&&(pt?Q.shop_ids:q==='new_park'?Q.park_ids:Q.link_ids),
        n=!nw?L.length:(pt?(D.new_shops||[]).filter(o=>o.cat===q):q==='new_park'?D.new_parks||[]:(D.new_links||[]).filter(l=>l.cat===q)).filter(o=>!ids||ids.includes(o.id)).length;
      if(n)D.categories[q]=Object.assign({},TOP.categories[q],{n},nw?{}:{km:m/1000,scored:L.filter(c=>c.eff).length});}
    if(was){prepare();S.scen=1;swap(true);refresh();redraw();}return true;}
  const plans=()=>CITYP.L.filter(p=>p.k==='lane'||p.k==='swap'||p.k==='sea');
  const list=()=>changes().filter(c=>on_(c.cat));
  /* a bicycle path the scenario adds or improves, one lane a direction as in drawBikeMap: the geometry of today's lanes does not have it */
  function lanes(c,w,o){const[X0,Y0,X1,Y1]=viewRect(40/V.s),xy=new Float32Array(4);
    for(const e of NEW.bike){const a=E[2*e],b=E[2*e+1];xy.set([NXY[2*a],NXY[2*a+1],NXY[2*b],NXY[2*b+1]]);
      if((xy[0]<X0&&xy[2]<X0)||(xy[0]>X1&&xy[2]>X1)||(xy[1]<Y0&&xy[3]<Y0)||(xy[1]>Y1&&xy[3]>Y1))continue;const P_=CF.path[e];
      c.strokeStyle=BQT[Math.min(2,P_===P_?bqTier(P_):2)].c;c.lineWidth=w;for(const off of BDK[e]===2?[-o/2,o/2]:[0]){c.beginPath();offLine(c,xy,0,4,off);c.stroke();}}}
  /* a chosen or pointed-at stretch: its own score colours on a white casing, never ink */
  function lit(c,ed,w){c.save();c.lineCap='round';c.beginPath();edgesPath(c,ed);c.strokeStyle='#fff';c.lineWidth=w+6;c.stroke();
    for(const e of ed){c.beginPath();edgesPath(c,[e]);c.strokeStyle=colRG(scoreT(SCORE[e]));c.lineWidth=w;c.stroke();}c.restore();}
  /* new_links [{id, kind walk|bike (bike: shared with walking), bridge, pts}] and new_parks [{id, polygon}], both optional; map metres, pairs or flat */
  const flat=p=>Array.isArray(p&&p[0])?p.flat():p||[];
  const extra=()=>EXTRA||(EXTRA={links:(D.new_links||[]).filter(q=>inAlt(q,'link_ids')).map(q=>({kind:q.kind,bridge:q.bridge,xy:flat(q.pts||q.polyline)})).filter(q=>q.xy.length>=4),
    parks:(D.new_parks||[]).filter(q=>inAlt(q,'park_ids')).map(q=>flat(q.polygon)).filter(q=>q.length>=6),
    shops:(D.new_shops||[]).filter(q=>inAlt(q,'shop_ids'))});
  const trail=(c,p,close)=>{c.moveTo(sx(p[0]),sy(p[1]));for(let k=2;k<p.length;k+=2)c.lineTo(sx(p[k]),sy(p[k+1]));if(close)c.closePath();};
  function parks(c){const P_=extra().parks;if(!P_.length)return;c.beginPath();for(const p of P_)trail(c,p,true);c.fill();}
  /* drawn as the ways that are not streets (060-ways.js): long dashes for a path ridden, dots on foot, a bridge with its two sides, green in the lens */
  function links(c){const L=extra().links;if(!L.length)return;const r=WAYS?WAYS.role():'';c.save();
    for(const q of L){const foot=q.kind==='walk',green=r==='walk'||r==='bike'&&!foot,w=(green?1.25:1)*clamp(0.9+V.s*0.9,1,2.6);c.beginPath();trail(c,q.xy);c.setLineDash([]);
      if(q.bridge&&V.s>=0.3){c.lineCap='butt';for(const[col,d] of [[green?'#2f7d4f':'#6b675d',5.4],['#fff',3.2]]){c.strokeStyle=col;c.lineWidth=w+d;c.stroke();}}
      else{c.lineCap='round';c.strokeStyle='rgba(251,250,247,.9)';c.lineWidth=w+2.2;c.stroke();}
      c.strokeStyle=green?'#2f7d4f':'#8b8f7f';c.lineWidth=foot?w*1.25:w;c.lineCap=foot?'round':'butt';c.setLineDash(foot?[0.01,w*2.6]:[w*3.6,w*2.4]);c.stroke();}
    c.restore();}
  /* what under the pointer does not exist yet */
  function newAt(x,y){const tol=Math.max(8,8/V.s),X_=extra();
    for(const q of X_.links)for(let k=0;k<q.xy.length-2;k+=2)if(segDistW(x,y,q.xy[k],q.xy[k+1],q.xy[k+2],q.xy[k+3])<tol)
      return q.bridge?(q.kind==='walk'?'גשר להולכי רגל':'גשר להולכי רגל ולאופניים')+', דורש בנייה':q.kind==='walk'?'שביל הליכה':'שביל להולכי רגל ולאופניים';
    for(const p of X_.parks)if(inRing(p,x,y))return'גינה';
    const e=nearestEdgeAt(x,y,tol);if(e<0)return'';return NEW.ped.has(e)?'רחוב להולכי רגל':NEW.bus.has(e)?'נתיב לאוטובוסים':NEW.bikeSet.has(e)?'שביל אופניים':'';}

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
  function ensure(c){/* a neighbourhood proposal has its own card (387) */if(String(c.id).startsWith('nv-'))return true;if(FIXID.has(c.id))return true;fixesFor(new Set());if(FIXID.has(c.id))return true;
    if(c.id.startsWith('cn-'))IDEA.corner(+c.id.slice(3));
    else{const sids=new Set();for(const e of c.ea||[])if(goodName(SNAMES[ES[e]]))sids.add(ES[e]);for(const sid of sids){const r=ROADS.find(q=>q.sid===sid)||IDEA.rOf(sid);if(r&&r.edges&&r.edges.length)FIX.onStreet(r);if(FIXID.has(c.id))break;}}
    return FIXID.has(c.id);}
  function open(c){NAV.src='card';S.mlHi=null;
    /* a proposal of the neighbourhood step (scenario v2) is not in the site's catalogue: it has a card of its own, from its net, checks and connections */
    if(String(c.id).startsWith('nv-')){openEntity({t:'nprop',i:D.changes.indexOf(c)});if(c.ea.length)fitEdges(c.ea,220);else flyTo(c.x,c.y,Math.max(V.s,1.2));return;}
    const ok=today(()=>ensure(c));
    if(ok){fixCard(FIXID.get(c.id));}else if(c.ea.length){fitEdges(c.ea,200);openStreetAt(c.ea[c.ea.length>>1]);return;}
    if(c.ea.length)fitEdges(c.ea,220);else flyTo(c.x,c.y,Math.max(V.s,1.2));}
  const byId=id=>changes().find(c=>c.id===id);

  return{load,on,off,today,setAlt,get news(){return NEW;},extra,get alt(){return ALT;},alternative:alt,lanes,lit,parks,links,newAt,open,ensure,byId,changes,list,ranked,residents,effort,plans,cats,F,on_,get data(){return D;},
    card:()=>SCN.showCard(),get pending(){return !!loading;}};})();
/* scenario: end */
