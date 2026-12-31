/* changes view: begin */
/* "השינויים במוקד": in the view with the proposals the changes take the map. Streets with no change fall back to a grey tint of their score colour, streets
   that change are drawn wider with a white casing in their after-score colour (wider the more the score of the chosen lens rises), and another alternative
   or lens is drawn by what enters and what leaves. A divider compares today with the alternative on the same map. Colour is only ever the score ramp */
const CHG=(()=>{
  const mq=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)'),still=()=>!!(mq&&mq.matches);
  const before=document.createElement('canvas');let bkey=null,busy=false;
  let focus=true,swipe=null,SET=null,SIG='',ANIM=null,PREV=null,drawn=null;
  const on=()=>!!S.scen&&focus&&!S.origin&&!netOn()&&!S.arg;
  const lens=()=>S.lens||'score';

  /* ---------- what changed, for the lens on the screen: edge -> 1, 2, 3 (small, clear, large) ---------- */
  function build(){const k=lens(),N_=SCN.news,m=new Map();if(!N_)return m;
    const symbol=e=>k==='bike'?N_.bikeSet.has(e):k==='transit'?N_.bus.has(e):k==='walk'?N_.ped.has(e):N_.ped.has(e)||N_.bus.has(e)||N_.bikeSet.has(e);
    for(const c of SCN.changes()){if(!c.eff)continue;for(const e of c.ea){if(m.has(e))continue;const d=(LS[k][e]-LST[k][e])*100,big=k!=='transit'&&N_.ped.has(e);
      const t=d>=8||big?3:d>=3?2:d>=1||symbol(e)?1:0;if(t)m.set(e,t);}}
    return m;}
  function set(){const sig=SCN.alt+'|'+lens();if(sig!==SIG){const was=SET;SET=build();SIG=sig;RES=null;
      if(was)PREV={was,alt:drawn&&drawn.alt,lens:drawn&&drawn.lens};
      if(!still()&&on()){ANIM={from:was||new Map(),t0:performance.now()};mapEl.querySelectorAll('.wipe').forEach(x=>x.remove());}
      drawn={alt:SCN.alt,lens:lens()};}
    return SET;}

  /* ---------- drawing ---------- */
  const QC=new Map(),probe=document.createElement('canvas').getContext('2d');
  function quiet(col){let v=QC.get(col);if(v)return v;probe.fillStyle='#000';probe.fillStyle=col;const h=probe.fillStyle;
    const n=h[0]==='#'?[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)):h.match(/[\d.]+/g).slice(0,3).map(Number),g=[196,193,185];
    v='rgb('+n.map((x,i)=>Math.round(x*.16+g[i]*.84)).join(',')+')';QC.set(col,v);return v;}
  /* at the scale of the city the changes are lines, not blocks: no casing, thinner, and short gaps of one street are bridged so they read as streets */
  const far=()=>V.s<0.35,base=()=>V.s<0.16?Math.max(1.1,0.85+V.s*4):Math.min(5.5,Math.max(1.05,0.75+V.s*2.6));
  const width=t=>{if(!t)return 0;const lw=base();return far()?[0,1.2,1.8,2.6][t]:Math.max([0,2.2,3.2,4.4][t],lw*[0,1.5,2.3,3.2][t]);};
  /* edges by width and colour, so the canvas strokes in a few batches */
  function batches(L,val){const g=new Map(),[X0,Y0,X1,Y1]=viewRect(40/V.s);
    for(const[e,w,al] of L){const a=E[2*e],b=E[2*e+1],ax=NXY[2*a],ay=NXY[2*a+1],bx=NXY[2*b],by=NXY[2*b+1];if((ax<X0&&bx<X0)||(ax>X1&&bx>X1)||(ay<Y0&&by<Y0)||(ay>Y1&&by>Y1))continue;
      const v=val[e],col=Math.round(clamp(v===v?v:.5,0,1)*23),ww=Math.round(w*4)/4,aa=Math.round(al*8)/8,key=ww*4*1000+col*10+aa*8;let q=g.get(key);if(!q)g.set(key,q={w:ww,col,a:aa,p:[]});q.p.push(sx(ax),sy(ay),sx(bx),sy(by));}
    return[...g.values()].sort((a,b)=>a.w-b.w);}
  function paint(c,L,val){const B=batches(L,val),cas=far()?0:V.s<0.6?1.6:3.2,path=p=>{c.beginPath();for(let i=0;i<p.length;i+=4){c.moveTo(p[i],p[i+1]);c.lineTo(p[i+2],p[i+3]);}};
    c.save();c.lineCap='round';c.lineJoin='round';
    if(cas)for(const q of B){if(q.w<=0)continue;c.globalAlpha=q.a;path(q.p);c.strokeStyle='#fff';c.lineWidth=q.w+cas;c.stroke();}
    for(const q of B){if(q.w<=0)continue;c.globalAlpha=q.a;path(q.p);c.strokeStyle=colRG(q.col/23);c.lineWidth=q.w;c.stroke();}
    c.restore();}
  /* new paths, bridges and parks: they have no score of their own, they take the good end of the ramp */
  function extras(c,u){if(S.lens==='transit')return;const X_=SCN.extra(),good=colRG(.93),w=width(3);c.save();c.lineCap='round';c.lineJoin='round';c.globalAlpha=u;
    const path=(p,close)=>{c.beginPath();c.moveTo(sx(p[0]),sy(p[1]));for(let k=2;k<p.length;k+=2)c.lineTo(sx(p[k]),sy(p[k+1]));if(close)c.closePath();};
    for(const p of X_.parks){path(p,true);c.fillStyle=good;c.globalAlpha=.55*u;c.fill();c.globalAlpha=u;c.strokeStyle='#fff';c.lineWidth=4;c.stroke();c.strokeStyle=good;c.lineWidth=1.6;c.stroke();}
    for(const q of X_.links){path(q.xy);c.setLineDash([]);c.strokeStyle='#fff';c.lineWidth=w*u+(far()?q.bridge?2.5:0:q.bridge?6:3.2);if(!far()||q.bridge)c.stroke();c.strokeStyle=good;c.lineWidth=w*u;c.stroke();
      if(q.bridge&&V.s>=.16){c.strokeStyle='#fff';c.lineWidth=Math.max(1,w*.3);c.setLineDash([w*1.2,w*1.2]);c.stroke();c.setLineDash([]);}}
    /* new centres, businesses and shared bikes are points: a square for a centre, a dot for shops, a ring for bikes */
    for(const{o} of SCN.shops?SCN.shops():[]){if(S.lens==='bike'&&o.cat!=='bike_share'||o.cat==='bike_share'&&S.lens!=='bike'||V.s<.12&&o.cat!=='new_centre')continue;const x=sx(o.x),y=sy(o.y),r=o.cat==='new_centre'?(V.s<.16?4:7):V.s<.5?2.5:4.5;
      if(x<-9||y<-9||x>W+9||y>H+9)continue;c.beginPath();if(o.cat==='new_centre')c.rect(x-r,y-r,2*r,2*r);else c.arc(x,y,r,0,7);c.fillStyle=o.cat==='bike_share'?'#fff':good;c.strokeStyle=o.cat==='bike_share'?good:'#fff';c.lineWidth=2;c.fill();c.stroke();}
    c.restore();}
  /* in the scene, after everything that lies on the streets and before the names */
  const veil=c=>{c.save();c.fillStyle='rgba(251,250,247,.42)';c.fillRect(0,0,W,H);c.restore();};
  /* unchanged edges up to 150 m that stand between two changed stretches of the same street (drawing only: nothing is counted from them) */
  let GAPS=null,GSIG='';
  function gaps(){if(GSIG===SIG)return GAPS;GSIG=SIG;const at=new Map(),sids=new Set(),key=(n,e)=>n+':'+ES[e];
    for(const[e,t] of SET){sids.add(ES[e]);for(const n of [E[2*e],E[2*e+1]])at.set(key(n,e),{d:0,from:key(n,e),t});}
    const free=[];for(let e=0;e<M;e++)if(!SET.has(e)&&sids.has(ES[e])&&goodName(SNAMES[ES[e]])&&EW[e]<=150)free.push(e);
    for(let k=0;k<4;k++)for(const e of free){const a=key(E[2*e],e),b=key(E[2*e+1],e);for(const[x,y] of [[a,b],[b,a]]){const p=at.get(x),q=at.get(y);if(p&&p.d+EW[e]<=150&&(!q||q.d>p.d+EW[e]))at.set(y,{d:p.d+EW[e],from:p.from,t:p.t,via:x,e});}}
    const out=new Map(),walk=k=>{for(let q=at.get(k);q&&q.via;q=at.get(q.via))out.set(q.e,q.t);};
    for(const e of free){const a=key(E[2*e],e),b=key(E[2*e+1],e),p=at.get(a),q=at.get(b);if(p&&q&&p.from!==q.from&&p.d+q.d+EW[e]<=150){out.set(e,Math.min(p.t,q.t));walk(a);walk(b);}}
    return GAPS=out;}
  const changed=()=>{const L=Array.from(SET,([e,t])=>[e,width(t),1]);if(far())for(const[e,t] of gaps())L.push([e,width(t),1]);return L;};
  function onScene(c){if(busy){/* the today side: the same streets, in the colour of today */if(focus&&SET&&!netOn()&&!S.arg){veil(c);paint(c,changed(),LS[lens()]);}return;}
    if(!on())return;set();veil(c);
    /* while an alternative or a lens changes, what stays is part of the scene and only what enters or leaves is drawn frame by frame */
    if(ANIM){paint(c,changed().filter(([e])=>ANIM.from.has(e)),LS[lens()]);return;}paint(c,changed(),LS[lens()]);extras(c,1);}
  /* while the change of alternative or lens is moving, the changes are drawn over the scene, frame by frame */
  function moving(c){if(!ANIM||!on()){if(ANIM){ANIM=null;bump();}return;}
    const p=Math.min(1,(performance.now()-ANIM.t0)/1100),u=1-Math.pow(1-p,3),pop=Math.sin(Math.PI*p),L=[];
    for(const[e,t] of SET)if(!ANIM.from.has(e))L.push([e,width(t)*u+pop*base()*1.6,1]);
    for(const[e,t] of ANIM.from)if(!SET.has(e))L.push([e,width(t)*(1-u),1-u]);
    paint(c,L,LS[lens()]);extras(c,u);dirty=true;if(p>=1){ANIM=null;bump();}}

  /* ---------- today | the alternative ---------- */
    const at=()=>[V.cx,V.cy,V.s,V.tk].join();
  function renderBefore(){busy=true;
    try{SCN.today(()=>{computeScore();recolor();renderScene();before.width=scene.width;before.height=scene.height;before.getContext('2d').drawImage(scene,0,0);});}
    finally{busy=false;computeScore();recolor();renderScene();ctx.drawImage(scene,0,0,W,H);bkey={at:at(),cx:V.cx,cy:V.cy,s:V.s,ver:VER,W,H};}}
  /* while it renders today's side the map has no scenario in it */
  const comparing=()=>busy&&focus;
  function compare(c){if(swipe==null||!S.scen)return;const stillView=sceneKey&&sceneKey.cx===V.cx&&sceneKey.cy===V.cy&&sceneKey.s===V.s;
    if(stillView&&!ANIM&&(!bkey||bkey.at!==at()||bkey.ver!==VER||bkey.W!==W||bkey.H!==H))renderBefore();
    if(!bkey)return;const x=swipe*W,k=V.s/bkey.s,dx=W/2-W/2*k+(bkey.cx-V.cx)*V.s,dy=H/2-H/2*k-(bkey.cy-V.cy)*V.s*V.tk;
    c.save();c.beginPath();c.rect(x,0,W-x,H);c.clip();c.fillStyle='#e9e5db';c.fillRect(x,0,W-x,H);c.drawImage(before,dx,dy,W*k,H*k);c.restore();}

  /* ---------- how much changed, and for how many ---------- */
  let RES=null,GRID=null;
  function amount(M_){let m=0;for(const e of M_.keys())m+=EW[e];return m;}
  function residents(){if(RES!=null)return RES;const R=60;if(!GRID){GRID=new Map();for(let j=0;j<NA;j++){const k=Math.floor(AXY[2*j]/100)+','+Math.floor(AXY[2*j+1]/100);let a=GRID.get(k);if(!a)GRID.set(k,a=[]);a.push(j);}}
    const seen=new Uint8Array(NA);let v=0;for(const e of set().keys()){const a=E[2*e],b=E[2*e+1],ax=NXY[2*a],ay=NXY[2*a+1],bx=NXY[2*b],by=NXY[2*b+1];
      for(let gx=Math.floor((Math.min(ax,bx)-R)/100);gx<=Math.floor((Math.max(ax,bx)+R)/100);gx++)for(let gy=Math.floor((Math.min(ay,by)-R)/100);gy<=Math.floor((Math.max(ay,by)+R)/100);gy++){const G=GRID.get(gx+','+gy);if(G)for(const j of G)if(!seen[j]&&segDistW(AXY[2*j],AXY[2*j+1],ax,ay,bx,by)<=R){seen[j]=1;v+=APOP[j];}}}
    return RES=v;}
  const km=m=>m>=10000?fmt.format(Math.round(m/1000)):(m/1000).toFixed(1);
  const altLabel=a=>{const D_=SCN.data;return D_&&D_.alternatives&&D_.alternatives[a]?D_.alternatives[a].label:'';};
  function legendBlock(){const M_=set(),ln={score:'בציון המשולב',walk:'בהליכה',bike:'באופניים',transit:'בתחבורה הציבורית'}[lens()];
    let h='<b>מה משתנה '+ln+'</b><p><span class="num">'+km(amount(M_))+'</span> ק״מ רחוב, <span class="num">'+nice(residents())+'</span> תושבים עד 60 מ׳ מהם</p>';
    if(PREV&&PREV.alt&&PREV.alt!==SCN.alt&&PREV.lens===lens()){let plus=0,minus=0;for(const[e,t] of M_)if(!PREV.was.has(e))plus+=EW[e];for(const e of PREV.was.keys())if(!M_.has(e))minus+=EW[e];
      const d=[plus?'נוספו <span class="num">'+km(plus)+'</span> ק״מ':'',minus?'ירדו <span class="num">'+km(minus)+'</span> ק״מ':''].filter(Boolean);if(d.length)h+='<p>לעומת '+esc(altLabel(PREV.alt))+': '+d.join(', ')+'</p>';}
    h+='<div class="chg-w"><span><i style="height:2px"></i>עלייה של 1–3</span><span><i style="height:4px"></i>3–8</span><span><i style="height:7px"></i>8 נקודות ויותר</span></div>';
    const X_=SCN.extra();if(S.lens!=='transit'&&(X_.links.length||X_.parks.length))h+='<p>'+(X_.links.length?fmt.format(X_.links.length)+' חיבורים חדשים':'')+(X_.parks.length?(X_.links.length?' ו-':'')+fmt.format(X_.parks.length)+' גינות ופארקים':'')+'</p>';
    const sh=SCN.shops?SCN.shops():[],num=k=>fmt.format(sh.filter(q=>q.o.cat===k).length);
    if(sh.length&&S.lens!=='transit')h+='<p>'+(S.lens==='bike'?'עיגול: '+num('bike_share')+' תחנות אופניים':'ריבוע: '+num('new_centre')+' מרכזים שכונתיים · נקודה: '+num('new_shops')+' עסקים חדשים')+'</p>';
    return h+'<p class="chg-q">רחוב אפור: בלי שינוי כזה</p>';}
  const lg=document.getElementById('legend');
  function legend(){const old=lg.querySelector('.chg-lg');const want=on()&&SCN.news;if(!want){if(old)old.remove();return;}const sig=SCN.alt+'|'+lens()+'|'+(PREV&&PREV.alt);
    if(old&&old.dataset.sig===sig)return;if(old)old.remove();const w=document.createElement('div');w.className='chg-lg';w.dataset.sig=sig;w.innerHTML=legendBlock();lg.appendChild(w);lg.style.display='';}
  new MutationObserver(()=>{if(S.scen&&!lg.querySelector('.chg-lg'))legend();}).observe(lg,{childList:true});

  /* ---------- on the map: the way in, the alternative, the two switches, the divider ---------- */
  const bar=document.createElement('div');bar.id='chgbar';const div=document.createElement('div');div.id='chgswp';div.hidden=true;
  div.innerHTML='<span class="chg-side r">היום</span><span class="chg-side l"></span><button type="button" role="slider" aria-label="השוואה בין היום להצעה" aria-valuemin="0" aria-valuemax="100" aria-orientation="horizontal"><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>';
  mapEl.appendChild(div);mapEl.appendChild(bar);const knob=div.querySelector('button');
  function place(){const v=Math.round(swipe*100);div.style.left=(swipe*100)+'%';knob.setAttribute('aria-valuenow',String(v));knob.setAttribute('aria-valuetext',(100-v)+'% היום, '+v+'% אחרי');
    const L=div.querySelector('.chg-side.l');L.textContent=altLabel(SCN.alt)||'אחרי';
    /* a name that would run off the map or under its buttons steps aside */
    const x=swipe*mapEl.clientWidth;for(const t of div.querySelectorAll('.chg-side')){const left=t===L;t.style.visibility=(left?x<150:mapEl.clientWidth-x<80)?'hidden':'';}}
  function move(v){swipe=clamp(v,.04,.96);place();dirty=true;}
  let held=false;
  knob.onpointerdown=e=>{held=true;knob.setPointerCapture(e.pointerId);e.preventDefault();};
  knob.onpointermove=e=>{if(held){const r=mapEl.getBoundingClientRect();move((e.clientX-r.left)/r.width);}};
  knob.onpointerup=knob.onpointercancel=()=>{held=false;PROTO_ROUTE.write();};
  knob.onkeydown=e=>{const d={ArrowLeft:-.05,ArrowRight:.05,Home:-1,End:1}[e.key];if(d==null)return;e.preventDefault();e.stopPropagation();move(swipe+d);PROTO_ROUTE.write();};
  function setSwipe(v){swipe=v;bkey=null;if(v==null)before.width=before.height=1;else place();sync();bump();}
  function setFocus(v){focus=v;bkey=null;ANIM=null;sync();updateLegend();bump();}
  let shown='';
  /* the bar and the divider follow the state; called with every frame, cheap when nothing changed */
  function sync(){const free=!$('#card').innerHTML&&S.selHood<0&&!S.origin&&!S.future&&!drawerOpen()&&!mapEl.classList.contains('street')&&!(STORY.on&&$('#panel').dataset.tab==='story')&&!document.documentElement.classList.contains('tour');
    const alts=S.scen&&SCN.data&&SCN.data.alternatives,key=S.scen?['s',SCN.alt,focus,swipe!=null,!!alts,mapEl.classList.contains('street')].join():free?'in':'';
    div.hidden=!(S.scen&&swipe!=null)||mapEl.classList.contains('street');
    if(key!==shown){shown=key;bar.hidden=!key;bar.className=S.scen?'on':'in';
      if(key==='in')bar.innerHTML='<button type="button" class="chg-in"><i aria-hidden="true"></i><span><b>העיר אחרי השינויים</b><small>מה אפשר לתקן, ואיך זה ייראה על המפה</small></span></button>'+
        '<button type="button" class="chg-in chg-net"><span><b>הרשתות</b><small>איפה העיר מחוברת ואיפה נקטעת</small></span></button>';
      else if(S.scen)bar.innerHTML=(alts?'<div class="seg2 chg-alt" role="group" aria-label="חלופה">'+['careful','balanced','ideal'].filter(q=>alts[q]).map(q=>'<button type="button" data-chg-alt="'+q+'" aria-pressed="'+(q===SCN.alt)+'">'+esc(alts[q].label)+'</button>').join('')+'</div>':'')+
        '<div class="chg-tg"><button type="button" data-chg="focus" aria-pressed="'+focus+'" aria-label="השינויים במוקד"><span class="chg-l">השינויים </span>במוקד</button><button type="button" data-chg="swipe" aria-pressed="'+(swipe!=null)+'">לפני / אחרי</button></div>';
      else bar.innerHTML='';
      if(S.scen&&swipe!=null)place();}
    if(S.scen)legend();else if(lg.querySelector('.chg-lg'))legend();}
  bar.onclick=e=>{const b=e.target.closest('button');if(!b)return;
    if(b.classList.contains('chg-net')){STRONG.open(S.lens==='bike'||S.lens==='transit'?S.lens:'walk');
      setTimeout(()=>{const m=document.querySelector('.mn-t [data-v="map"]');if(m)m.click();},350);return;} /* the phone opens on the map, the list is one tap away */
    if(b.classList.contains('chg-in')){SCN.on();return;}
    if(b.dataset.chgAlt){if(SCN.setAlt(b.dataset.chgAlt)){bkey=null;if(S.ent&&S.ent.t==='scn')SCN.showCard();sync();legend();bump();PROTO_ROUTE.write();}return;}
    if(b.dataset.chg==='focus')setFocus(!focus);else setSwipe(swipe==null?.5:null);
    PROTO_ROUTE.write();};

  /* ---------- the address: &sw=<percent of the divider from the left>, &fc=0 when the changes are not in focus ---------- */
  const tail=()=>!S.scen?'':(swipe!=null?'&sw='+Math.round(swipe*100):'')+(focus?'':'&fc=0');
  function read(q){const sw=q.get('sw'),f=q.get('fc')!=='0';if(f!==focus)setFocus(f);const v=sw==null||!Number.isFinite(+sw)?null:clamp(+sw/100,.04,.96);if(v!==swipe)setSwipe(v);}

  /* ---------- "before -> after", the headline of a card ---------- */
  const chip=v=>'<b class="num" style="'+onCol(colRG(v/100))+'">'+v+'</b>';
  function headline(a,b,what,after){after=after||'אחרי';const x=Math.round(a),y=Math.round(b),d=y-x;
    return '<div class="chg-head" role="group" aria-label="'+esc(what)+': '+x+' היום, '+y+' '+after+'"><p>'+esc(what)+'</p><div><span>'+chip(x)+'<small>היום</small></span><svg viewBox="0 0 40 16" aria-hidden="true"><path d="M39 8H3M9 2L3 8l6 6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg><span>'+chip(y)+'<small>'+after+'</small></span><em class="num">'+(d?LRI((d>0?'+':'')+d):'בלי שינוי')+'</em></div></div>';}

  /* ---------- "how it was done elsewhere": shown only when the build has precedents.json ---------- */
  let PREC=null;
  /* the build marks the file only when it exists */
  const precList=()=>PREC||(PREC=!(window.__V&&window.__V.precedents)?Promise.resolve([]):fetch('precedents.json?v='+window.__V.precedents).then(r=>r.ok?r.json():null).then(j=>(Array.isArray(j)?j:j&&(j.precedents||j.items))||[]).catch(()=>[]));
  /* el gets up to two examples, those of the kinds of change around it first */
  function precedents(el,cats){precList().then(L=>{if(!el.isConnected||el.querySelector('.chg-prec'))return;const set_=new Set(cats),hit=q=>[].concat(q.cats||q.cat||q.types||q.type||[]).some(k=>set_.has(k));
      const P_=L.filter(q=>q&&(q.text||q.what||q.result)&&(q.title||q.city)).sort((a,b)=>hit(b)-hit(a)).filter((q,i)=>i<2&&(!set_.size||hit(q)));if(!P_.length)return;
      el.insertAdjacentHTML('beforeend','<div class="chg-prec"><p class="sc-h">איך עשו את זה בעולם</p>'+P_.map(q=>{const u=q.url||q.source_url||'';return '<p><b>'+esc([q.city,q.title].filter(Boolean).join(': '))+'</b><br>'+esc(q.text||q.what||q.result)+(/^https?:\/\//.test(u)?' <a href="'+esc(u)+'" target="_blank" rel="noopener">מקור</a>':'')+'</p>';}).join('')+'</div>');});}
  new MutationObserver(()=>{if(!S.scen)return;const el=document.querySelector('#card>.sc-x,#card>#sc-prec');if(!el)return;const cats=new Set();if(el.id!=='sc-prec')for(const b of el.querySelectorAll('[data-sc]')){const c=SCN.byId(b.dataset.sc);if(c)cats.add(c.cat);}
    precedents(el,el.id==='sc-prec'?[]:cats);}).observe(document.getElementById('card'),{childList:true});

  return{scene:onScene,moving,compare,comparing,quiet,on,sync,tail,read,headline,get focus(){return focus;},get swipe(){return swipe;},get animating(){return !!ANIM;},edges:()=>set().keys(),setFocus,setSwipe,residents,set};})();
/* changes view: end */
