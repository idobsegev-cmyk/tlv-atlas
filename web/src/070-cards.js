/* cards: hit testing, card shell and helpers, every entity card */
/* ---------- hit testing ---------- */
function hitTest(px,py){const x=wx(px),y=wy(py),R=11;let best=null,bd=R;const m=S.mode;
  const test=(t,i,xx,yy)=>{const d=Math.hypot(sx(xx)-px,sy(yy)-py);if(d<bd){bd=d;best={t,i};}};
  for(const c of CLUSTERS){if(Math.hypot(sx(c.x)-px,sy(c.y)-py)<=c.r+2)return{t:'cluster',c};}
  const st=P.rail_future;for(let i=0;i<st.n.length;i++){if(stationOn(i)&&PLACED.st.has(i))test('station',i,st.xy[2*i],st.xy[2*i+1]);}
  if(best)return best;
  if(destOn())DEST.forEach((o,i)=>{if(PLACED.dest.has(i))test('dest',i,o.x,o.y);});if(best)return best;
  PLACES.forEach((o,i)=>{if(PLACED.place.has(i))test('place',i,o.x,o.y);});if(best)return best;
  ARTW.forEach((o,i)=>{if(PLACED.art.has(i))test('art',i,o.x,o.y);});if(best)return best;
  for(const[i,r] of PLACED.garden){if(px>=r[0]&&px<=r[2]&&py>=r[1]&&py<=r[3])return{t:'garden',i};}
  for(const[i,r] of PLACED.hood){if(px>=r[0]-2&&px<=r[2]+2&&py>=r[1]-2&&py<=r[3]+2)return{t:'hood',i};}
  if(m==='bus'&&V.s>=0.42)for(let i=0;i<NSTOP;i++)test('stop',i,BUSSTOPS.xy[2*i],BUSSTOPS.xy[2*i+1]);
  if(!best){const h=hitLinkEdge(x,y);if(h)return h;}
  if(!best){const h=hitNet(x,y);if(h)return h;}
  if(laneCandOn()&&S.showCand&&CAND.length&&!best){const e=nearestEdgeAt(x,y,Math.max(10,9/V.s));if(e>=0){const i=CAND.findIndex(k=>k.ed.includes(e));if(i>=0)return{t:'cand',i};}}
  if(m==='car'){LOTS.forEach((o,i)=>{if(o.k===0){const side=Math.max(V.s<0.11?3:5,Math.sqrt(Math.max(o.a,200))*V.s)/2;if(Math.abs(sx(o.x)-px)<=side+2&&Math.abs(sy(o.y)-py)<=side*V.tk+2){bd=0;best={t:'lot',i};}}else if(ZB()>=1)test('lot',i,o.x,o.y);});if(ZB()>=1)AHZ.forEach((o,i)=>test('ahz',i,o.x,o.y));}
  if(m==='walk'&&S.access&&ZB()>=1){ACC.toilets.forEach((o,i)=>{if(o.d>0)test('toilet',i,o.x,o.y);});ACC.play.forEach((o,i)=>test('play',i,o.x,o.y));ACC.parks.forEach((o,i)=>test('apark',i,o.x,o.y));ACC.beaches.forEach((o,i)=>{if(/נגיש/.test(o.t))test('beach',i,o.x,o.y);});}
  hitInterventions(px,py,test);
  if(!best&&WAYS){const h=WAYS.hit(x,y);if(h)return h;}
  if(S.future&&!best){const h=hitFutLine(x,y);if(h)return h;}
  if(m==='build'){if(S.build.has('afford'))AFF.forEach((o,i)=>test('afford',i,o.x,o.y));if(S.build.has('permits')&&V.s>=0.5)PERM.rows.forEach((q,i)=>test('permits',i,q[0],q[1]));
    if(S.build.has('constr'))CONSTR.forEach((o,i)=>test('constr',i,o.x,o.y));}
  for(const pc of PCATS){if(!S.pois.has(pc.k)||pc.k==='dest')continue;const s=poiSet(pc.k),n=s.xy.length/2;for(let i=0;i<n;i++){if(s.g&&s.g[i])continue;if(!poiKeep(pc.k,s.xy[2*i],s.xy[2*i+1]))continue;test(pc.k,i,s.xy[2*i],s.xy[2*i+1]);}}
  if(best)return best;
  if(m==='build'){if(S.build.has('constr'))for(let i=0;i<CONSTR.length;i++){for(const r of CONSTR[i].r)if(inRing(r,x,y))return{t:'constr',i};}
    if(S.build.has('taba')){let bi=-1,ba=1e18;TABA.forEach((t,i)=>{for(const r of t.r)if(inRing(r,x,y)&&t.area<ba){ba=t.area;bi=i;}});if(bi>=0)return{t:'taba',i:bi};}}
  return null;}
function entXY(en){const{t,i}=en;if(t==='station')return[P.rail_future.xy[2*i],P.rail_future.xy[2*i+1]];if(t==='stop')return[BUSSTOPS.xy[2*i],BUSSTOPS.xy[2*i+1]];if(t==='lot')return[LOTS[i].x,LOTS[i].y];if(t==='ahz')return[AHZ[i].x,AHZ[i].y];if(t==='way')return WAYS.mid(i);return null;}
/* short hover label for clickable objects */
function hitLabel(h){const{t,i}=h;const st=P.rail_future;{const r=labelInterventions(t,i)||labelFuture(t,i)||labelNetHit(t,i)||labelGate(t,i);if(r)return r;}
  if(t==='cluster')return[nice(h.c.n)+' '+h.c.label,'לחצו כדי להתקרב'];
  if(t==='hood')return[HOODS[i].name,'לחצו כדי להתמקד בשכונה'];
  if(t==='station'){const l=st.l[i];return['תחנת '+st.n[i],(l==='rail'?'רכבת ישראל':'הקו '+l+(l==='אדום'?'':' · עתידי'))+' · לחצו לכרטיס התחנה'];}
  if(t==='stop'){const n=stopRoutes(i).length;return['תחנת אוטובוס '+BUSSTOPS.n[i],n+' קווים · '+Math.round(BUSSTOPS.peak[i]/2)+' יציאות בשעת שיא · לחצו לראות את הקווים'];}
  if(t==='lot'){const o=LOTS[i];return[o.k===0?'חניון לא מקורה':'חניון מקורה או תת-קרקעי',(o.a?nice(o.a)+' מ״ר':'')+' · לחצו לפרטים'];}
  if(t==='ahz'){const o=AHZ[i];return['חניון '+o.n,(o.v?nice(o.v)+' מקומות · ':'')+esc(o.t||'')];}
  if(t==='toilet'){const o=ACC.toilets[i];return['שירותים ציבוריים',o.d>0?o.d+' תאי נכים':'ללא תא נכים רשום'];}
  if(t==='play')return['גן משחקים נגיש',ACC.play[i].n];if(t==='apark')return[ACC.parks[i].n||'גינה','מסומנת כנגישה בשכבת השטחים הירוקים'];if(t==='beach')return[ACC.beaches[i].n,ACC.beaches[i].t];
  if(t==='constr')return['אתר בנייה פעיל',CONSTR[i].use||''];if(t==='permits'){const r=PERM.rows[i];return[PERM.stages[r[2]],(r[3]?r[3]+' יח״ד · ':'')+'לחצו לפרטים'];}if(t==='taba')return[TABA[i].n||'תכנית','בהליך תכנון'];if(t==='afford')return[AFF[i].n,'דיור בהישג יד'];
  if(t==='cand'){const k=CAND[i];return['הצעה לנת״צ: '+k.n,k.bph+' אוטובוסים לשעה · עד '+fmtSec(k.dps)+' לכל אוטובוס · לחצו לפרטים'];}
  if(t==='place')return[PLACES[i].n,DICON[PLACES[i].c].l+' · לחצו לטווח ההליכה'];
  if(t==='art'){const o=ARTW[i];return[o.n,[o.a,o.yr].filter(Boolean).join(', ')+' · לחצו לפרטים'];}
  if(t==='way')return WAYS.label(i);
  if(t==='garden'){const g=GARDENS[i],cn=connOn()&&connText(i);return[g.n,g.t+' · '+nice(g.a)+' מ״ר'+(g.hrs?' · '+g.hrs:'')+(cn?' · מקצרת הליכה ב-'+nice(cn.save)+' מ׳':'')+' · לחצו לפרטים'];}
  if(t==='dest')return[DEST[i].n,DICON[DCAT[i]].l+' · לחצו לנגישות ברגל, באופניים, בתחבורה ציבורית וברכב'];
  const s=poiSet(t),why=poiWhy(t,s.xy[2*i],s.xy[2*i+1]);return[(s.n&&s.n[i])||PC[t].label,PC[t].label+(why?' · '+why:'')];}

/* ---------- card shell ---------- */
/* one card at a time. A card opened from inside another card (a station from a street, a street from an environment) remembers where it
   came from: a line at its top, Esc and the browser's back button return one step, to the same scroll and map view. A pick on the map, in
   the area panel or in the search starts afresh. × closes the card and goes back to the area. */
const NAV={stack:[],cur:null,src:'map',quiet:false,m0:null,m1:null};
{const from=ev=>{const t=ev.target;NAV.src=t&&t.closest&&(t.closest('#card')||t.closest('.ms[data-src="card"]'))?'card':'map';};
  document.addEventListener('pointerdown',from,true);document.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' ')from(ev);},true);
  document.addEventListener('click',()=>{clearTimeout(uitT);uit.style.display='none';},true);}
function navKey(){const e=S.ent;return !e?'?':e.t==='road'?'road:'+(S.prof?S.prof.i+'/'+S.prof.sid+'/'+S.prof.edges[0]:''):e.t==='seg'?'seg:'+e.e:e.t==='point'?'point':e.t+':'+e.i;}
function entIn(h){const e=S.ent,xy=e.t==='point'?S.origin&&[S.origin.x,S.origin.y]:entXY(e);if(e.t==='road')return S.prof.edges.some(q=>EHOOD[q]===h);if(e.t==='seg')return EHOOD[e.e]===h;if(!xy)return true;const o=hoodAt(xy[0],xy[1]);return !!o&&o.i===h;}
function hoodRelease(){if(S.selHood<0||!S.ent)return;const h=S.selHood;if(!NAV.quiet&&!NAV.stack.length&&entIn(h))NAV.stack.push({hood:h,key:'hood:'+h,title:HOODS[h].name,top:$('#panel').dataset.tab==='area'?$('#pbody').scrollTop:0,v:{cx:V.cx,cy:V.cy,s:V.s},mode:S.mode,m0:null,m1:null});
  S.selHood=-1;AREA=null;vpKey='';computeArea();bump();}
function navOpen(q){if(q.hood!=null){selectHood(q.hood);return;}const e=q.ent;if(e.t==='road')openProfile(q.prof,false);else if(e.t==='seg')segmentCard(e.e);else if(e.t==='point')setOrigin(q.o.x,q.o.y,q.o.label,q.o.n,q.o.o);else openEntity({t:e.t,i:e.i});}
function keepTop(t){const b=$('#pbody');b.scrollTop=t;requestAnimationFrame(()=>{b.scrollTop=t;});}
function navBack(){const q=NAV.stack.pop();if(!q)return false;NAV.quiet=true;try{navOpen(q);if(q.cf&&S.prof)focusComp(S.prof,q.cf);if(S.mode!==q.mode)setMode(q.mode,true);protoLensSync();}finally{NAV.quiet=false;}
  NAV.m0=q.m0;NAV.m1=q.m1;keepTop(q.top);flyTo(q.v.cx,q.v.cy,q.v.s);return true;}
/* a card may switch the map mode for its own needs (a station's bus lines): the mode goes back when the card closes */
function cardMode(k){if(S.mode===k)return;if(NAV.m0===null)NAV.m0=S.mode;NAV.m1=k;setMode(k,true);protoSubSync();}
function modeBack(){const m=NAV.m0;NAV.m0=null;if(m!==null&&S.mode===NAV.m1&&S.mode!==m){setMode(m,true);protoSubSync();}}
/* a street always opens as its own card, from the map, a list or the search */
function openStreetAt(e){if(EROAD[e]>=0)openRoad(EROAD[e]);else if(goodName(SNAMES[ES[e]]))openStreet(ES[e],e);else segmentCard(e);}
/* the open card follows the lens chosen above the map */
function cardLens(){if(!S.ent||!$('#card').innerHTML)return;const q=NAV.quiet;NAV.quiet=true;try{if(S.ent.t==='road'&&S.prof)profileCard(S.prof);else if(S.ent.t==='seg')segmentCard(S.ent.e);else if(S.ent.t==='station')stationCard(S.ent.i);else if(S.ent.t==='garden')gardenCard(S.ent.i);else if(S.ent.t==='place')placeCard(S.ent.i);else if(S.ent.t==='point')renderPoint();}finally{NAV.quiet=q;}}
function showCard(html,after){const t=S.ent&&S.ent.t,key=navKey(),open=!!$('#card').innerHTML&&NAV.cur,same=open&&NAV.cur.key===key,top=same?$('#pbody').scrollTop:0;
  if(!same&&!NAV.quiet){if(open&&NAV.src==='card'&&$('#panel').dataset.tab==='sel'){const at=NAV.stack.findIndex(q=>q.key===key);if(at>=0)NAV.stack.length=at;else{NAV.stack.push({...NAV.cur,cf:NAV.src==='card'&&$('#cdet')&&!$('#cdet').hidden&&$('#cdet').previousElementSibling?$('#cdet').previousElementSibling.dataset.ck:null,top:$('#pbody').scrollTop,v:{cx:V.cx,cy:V.cy,s:V.s},mode:S.mode,m0:NAV.m0,m1:NAV.m1});if(NAV.stack.length>12)NAV.stack.shift();}}else{const b=NAV.stack[0];NAV.stack.length=0;if(b&&b.hood!=null&&S.selHood<0&&entIn(b.hood))NAV.stack.push(b);}}
  if(!same&&!NAV.quiet&&open)modeBack();
  if(t!=='dest')S.dest=-1;if(S.selRoutes){S.selRoutes=null;S.routeFocus=-1;}if(t!=='road'&&S.prof)closeRoad(true);
  if(S.origin&&t!=='point'){S.origin=null;S.odist=null;S.nearest=null;recolor();updateLegend();renderPanel();updateHint();}
  hoodRelease();const p=$('#card');p.innerHTML=html;const h3=p.querySelector('.ch h3');NAV.cur={key,ent:{...S.ent},prof:t==='road'?S.prof:null,o:t==='point'?{...S.origin}:null,title:h3?h3.textContent:''};
  if(NAV.stack.length){const b=document.createElement('button');b.type='button';b.className='navb';const q=NAV.stack[NAV.stack.length-1];b.textContent=(q.hood!=null?'→ חזרה לשכונה: ':'→ חזרה אל ')+q.title;b.onclick=()=>navBack();p.prepend(b);}
  GROUND.head(p);if(!same||!NAV.quiet)setTab('sel');keepTop(top);const x=$('#c-close');if(x)x.onclick=()=>closeCard();if(after)after(p);updateLegend();if(isMobile()&&sheetLevel()===0)setSheet(1);}
function closeCard(silent){const wasRoad=S.ent&&S.ent.t==='road';S.ent=null;S.dest=-1;if(S.selRoutes){S.selRoutes=null;S.routeFocus=-1;}$('#card').innerHTML='';NAV.stack.length=0;NAV.cur=null;if(wasRoad)closeRoad(true);bump();if(!silent||$('#panel').dataset.tab==='sel')setTab('area');modeBack();updateLegend();}
const head=(t,sub,col)=>'<div class="ch'+(t.length<=12?' hx':'')+'"'+(col?' style="--c:'+col+'"':'')+'><div><h3>'+esc(t)+'</h3>'+(sub?'<div class="sub">'+sub+'</div>':'')+'</div><button class="x" id="c-close" aria-label="סגירה" data-tip="סגירת הכרטיס וחזרה לנתוני האזור">×</button></div>';
const onCol=c=>{const m=(String(c).match(/[\d.]+/g)||[0,0,0]).slice(0,3).map(v=>{v=+v/255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4;}),L=.2126*m[0]+.7152*m[1]+.0722*m[2];return 'background:'+c+';color:'+(L>.33?'#121212;text-shadow:none':'#fff');};
const tiles=arr=>'<div class="tiles">'+arr.filter(Boolean).map(([v,l,tip])=>'<div'+(tip?' data-tip="'+esc(tip)+'"':'')+'><b class="num">'+v+'</b><span>'+l+'</span></div>').join('')+'</div>';
const kv=rows=>'<div class="kv">'+rows.filter(Boolean).map(([k,v])=>'<span>'+k+'</span><b>'+v+'</b>').join('')+'</div>';
const how=t=>'<details class="fold srcs"><summary><span>איך זה מחושב</span></summary><p class="src">'+t+'</p></details>';
const fold=(t,h,n)=>'<details class="fold"><summary><span>'+t+'</span>'+(n!=null?'<b class="num">'+n+'</b>':'')+'</summary><div>'+h+'</div></details>';
const src=t=>'<details class="fold srcs"><summary><span>מקורות ואיך חישבנו</span></summary><p class="src">'+t+'</p></details>';
const lbl=(t,r)=>'<div class="lbl"><span>'+t+'</span>'+(r?'<span>'+r+'</span>':'')+'</div>';
const lonlat=(x,y)=>[CORE.proj.lon0+x/CORE.proj.kx,CORE.proj.lat0+y/CORE.proj.ky];
const svLink=(x,y)=>{const[lo,la]=lonlat(x,y);return '<a class="ext" href="https://www.google.com/maps/@?api=1&map_action=pano&viewpoint='+la.toFixed(6)+','+lo.toFixed(6)+'" target="_blank" rel="noopener" data-tip="פותח את Google Street View בנקודה הזו, בלשונית חדשה">Street View ↗</a>';};
const hbar=(v,max,col,txt)=>{const q=txt.split(' · ');return '<div class="v-br on"><div><span>'+q[0]+'</span><span class="ab"><i style="width:'+Math.min(100,v/max*100).toFixed(1)+'%;background:'+col+'"></i></span><b class="num">'+(q[1]||'')+'</b></div></div>';};

/* ---------- walking helpers ---------- */
function catchment(dist){const r={p5:0,p10:0,p15:0};for(let j=0;j<NA;j++){const t=(dist[ANODE[j]]+AOFF[j])/80;if(t<=5)r.p5+=APOP[j];if(t<=10)r.p10+=APOP[j];if(t<=15)r.p15+=APOP[j];}return r;}
function stopsWithin(dist,lim){const sn=snapXY('stops',BUSSTOPS.xy);const ids=[];for(let i=0;i<NSTOP;i++){if(sn.node[i]<0)continue;if(dist[sn.node[i]]+sn.off[i]<=lim)ids.push(i);}
  const rs=new Set();let peak=0;for(const i of ids){peak+=BUSSTOPS.peak[i];for(const r of stopRoutes(i))rs.add(r);}
  return{ids,routes:sortRoutes([...rs]),peakH:peak/2};}
const nLines=rs=>new Set(rs.map(ri=>RT.routes[ri].s+'|'+RT.routes[ri].a)).size;
function sortRoutes(a){return a.sort((p,q)=>RT.routes[q].pk-RT.routes[p].pk||(parseInt(RT.routes[p].s)||999)-(parseInt(RT.routes[q].s)||999));}
function stationsWithin(dist,lim,ex){const st=P.rail_future,res=[];for(let i=0;i<st.n.length;i++){const t=(dist[st.node[i]]+st.off[i])/80;if(t<=lim&&st.n[i]!==ex)res.push({i,t});}return res.sort((a,b)=>a.t-b.t);}
function gtfsRail(x,y,kinds){let day=0,peak=0;for(const r of GT.rail){if(!kinds.includes(r.kind))continue;if(Math.hypot(r.x-x,r.y-y)<=250){day+=r.day;peak+=r.peak;}}return{day,peakH:peak/2};}
function countXY(xy,dist,lim,key){const sn=snapXY(key,xy);let c=0;for(let i=0;i<sn.node.length;i++){if(sn.node[i]<0)continue;if(dist[sn.node[i]]+sn.off[i]<=lim)c++;}return c;}
/* routes passing near a street segment (geometric match on GTFS shapes) */
function routesAtEdge(e){const x=EMX[e],y=EMY[e],a=E[2*e],b=E[2*e+1];const ux=NXY[2*b]-NXY[2*a],uy=NXY[2*b+1]-NXY[2*a+1],ul=Math.hypot(ux,uy)||1;const res=[];
  for(let ri=0;ri<RT.routes.length;ri++){if(RT.routes[ri].t!==3)continue;let hit=false;
    for(let p=RFIRST[ri];p<RFIRST[ri+1]&&!hit;p++){for(let k=RPST[p];k<RPST[p+1]-2;k+=2){const x0=RXY[k],y0=RXY[k+1],x1=RXY[k+2],y1=RXY[k+3];if(Math.min(x0,x1)>x+20||Math.max(x0,x1)<x-20||Math.min(y0,y1)>y+20||Math.max(y0,y1)<y-20)continue;
      if(segDistW(x,y,x0,y0,x1,y1)<=16){const vx=x1-x0,vy=y1-y0,vl=Math.hypot(vx,vy)||1;if(Math.abs((vx*ux+vy*uy)/(vl*ul))>0.7){hit=true;break;}}}}
    if(hit)res.push(ri);}
  return sortRoutes(res);}
function routeList(rs,max){max=max||40;return '<div class="rl">'+rs.slice(0,max).map((ri,k)=>{const r=RT.routes[ri];return '<button class="rt" data-ri="'+ri+'" data-tip="'+esc(r.a+' · '+r.pk+' נסיעות בין 7:00 ל-9:00 · '+fmt.format(r.day)+' ביום')+'"><b>'+esc(r.s)+'</b><span>'+esc(r.d)+'</span><em class="num">'+Math.round(r.pk/2)+'/ש׳</em></button>';}).join('')+(rs.length>max?'<p class="note">ועוד '+(rs.length-max)+' קווים בתדירות נמוכה</p>':'')+'</div>';}
function bindRoutes(p,rs,on){S.selRoutes=rs.slice(0,40);S.routeFocus=-1;bump();if(on)p.querySelectorAll('.rt').forEach(b=>{b.onmouseenter=()=>on(+b.dataset.ri);b.onmouseleave=()=>on(S.routeFocus);});
  p.querySelectorAll('.rt').forEach(b=>b.onclick=()=>{const ri=+b.dataset.ri;S.routeFocus=S.routeFocus===ri?-1:ri;p.querySelectorAll('.rt').forEach(x=>x.classList.toggle('on',+x.dataset.ri===S.routeFocus));if(on)on(S.routeFocus);bump();});}

/* ---------- clean walking-catchment mini map ---------- */
function catchCanvas(id,x,y,dist,R){const cv2=document.getElementById(id);if(!cv2)return;const r=cv2.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1),w=r.width,h=r.height;cv2.width=w*dpr;cv2.height=h*dpr;const c=cv2.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);
  R=R||1250;const s=Math.min(w,h)/(2*R),X=xx=>w/2+(xx-x)*s,Y=yy=>h/2-(yy-y)*s;c.fillStyle='#f6f4ef';c.fillRect(0,0,w,h);
  const{xy,st}=BL.green;c.fillStyle='#e3ead7';c.beginPath();for(let i=0;i<BL.green.n;i++){const a=st[i];if(Math.abs(xy[a]-x)>R*1.6||Math.abs(xy[a+1]-y)>R*1.6)continue;c.moveTo(X(xy[a]),Y(xy[a+1]));for(let k=a+2;k<st[i+1];k+=2)c.lineTo(X(xy[k]),Y(xy[k+1]));c.closePath();}c.fill();
  if(BL.water){const W_=BL.water;c.fillStyle=TOK.sea;c.beginPath();for(let i=0;i<W_.n;i++){const a=W_.st[i];c.moveTo(X(W_.xy[a]),Y(W_.xy[a+1]));for(let k=a+2;k<W_.st[i+1];k+=2)c.lineTo(X(W_.xy[k]),Y(W_.xy[k+1]));c.closePath();}c.fill('evenodd');}
  c.lineCap='round';const bands=[[0,5,'#1a7a43',2.6],[5,10,'#5fae5c',2.2],[10,15,'#b7d98b',1.8],[15,1e9,'#dcd7cc',1]];
  for(let bi=3;bi>=0;bi--){const[a0,a1,col,lw]=bands[bi];c.strokeStyle=col;c.lineWidth=lw;c.beginPath();for(let e=0;e<M;e++){const a=E[2*e],b=E[2*e+1];const ax=NXY[2*a],ay=NXY[2*a+1];if(Math.abs(ax-x)>R*1.5||Math.abs(ay-y)>R*1.5)continue;const t=(dist[a]+dist[b])/2/80;if(t<a0||t>=a1)continue;c.moveTo(X(ax),Y(ay));c.lineTo(X(NXY[2*b]),Y(NXY[2*b+1]));}c.stroke();}
  const rs=P.rail_future;for(let i=0;i<rs.n.length;i++){const a2=X(rs.xy[2*i]),b2=Y(rs.xy[2*i+1]);if(a2<-5||a2>w+5||b2<-5||b2>h+5)continue;const col=LINECOL[rs.l[i]]||'#121212';c.beginPath();c.arc(a2,b2,4.2,0,7);c.fillStyle='#fff';c.fill();c.strokeStyle=col;c.lineWidth=2.2;c.stroke();}
  c.beginPath();c.arc(w/2,h/2,7,0,7);c.fillStyle='#121212';c.fill();c.strokeStyle='#fff';c.lineWidth=2.5;c.stroke();
  const bar=500*s;c.fillStyle='#44423d';c.fillRect(10,h-12,bar,2);c.font='500 12px '+SANS();c.textAlign='left';c.fillText('500 מ׳',12,h-16);}
const catchLegend='<div class="slegend">'+[['#1a7a43','עד 5 דק׳'],['#5fae5c','5–10'],['#b7d98b','10–15 דק׳ הליכה']].map(([c,t])=>'<span><i style="background:'+c+'"></i>'+t+'</span>').join('')+'</div>';
const lineChip=l=>{const m={'אדום':['#d1253a','הקו האדום · פועל'],'סגול':['#7c4ea6','הקו הסגול · בתכנון וביצוע'],'ירוק':['#24995a','הקו הירוק · בתכנון וביצוע'],'rail':['#3b3935','רכבת ישראל · פועלת']}[l]||['#999',l];return '<span class="chip2" style="background:'+m[0]+'">'+m[1]+'</span>';};

/* ---------- station card ---------- */
function stationCard(i){const st=P.rail_future,l=st.l[i],nm=st.n[i],x=st.xy[2*i],y=st.xy[2*i+1];const op=l==='אדום'||l==='rail';
  const dist=WAYTO.dist(st.node[i],st.off[i],2000);const cat=catchment(dist);const bus=stopsWithin(dist,300);
  const g=op?gtfsRail(x,y,l==='rail'?[2]:[0]):null;const tr=stationsWithin(dist,10,nm);
  /* first the line, then how one gets to it. With a lens on, what that lens is about comes first */
  const base=PCL.station(i,{dist,cat,bus,g,op}),lc=LINE.lineClaim(i),ac=LINE.accessClaims(i),nx=LINE.nextClaim(i),md=S.lens==='walk'||WAYTO.mode()==='bike'||S.mode==='walk',claims=(md?[...ac,lc,...base.filter(q=>q.k!=='bus'),nx]:S.lens==='transit'?[lc,...base,nx]:[lc,...base.filter(q=>q.k==='open'),...ac.slice(0,3),...base.filter(q=>q.k!=='open'),nx]).filter(Boolean);
  S.ent={t:'station',i};bump();
  showCard(head((l==='rail'?'תחנת רכבת ':'תחנת ')+nm.replace(/^רכבת ישראל · /,''),lineChip(l))+
    PCL.html('st'+i+':'+S.future+WAYTO.mode()+(S.lens||''),claims)+LINE.list(i)+
    (tr.length?'<section>'+lbl('מעבר לתחנות אחרות','עד 10 דק׳ הליכה · לחצו לראות את הדרך')+'<div class="xfer">'+tr.slice(0,6).map(q=>'<button data-st="'+q.i+'" style="--c:'+(LINECOL[st.l[q.i]]||'#121212')+'" data-tip="'+esc((LINE.K[st.l[q.i]]||'רכבת ישראל')+'. לחצו לראות את הדרך')+'"><i></i>'+esc(st.n[q.i])+(tr.some(o=>o!==q&&st.n[o.i]===st.n[q.i])?' · '+esc(LINE.K[st.l[q.i]]):'')+'<em>'+fmtMin(q.t)+'</em></button>').join('')+'</div></section>':'')+
    '<section class="tight">'+(bus.routes.length?fold('קווי האוטובוס עד 300 מ׳',routeList(bus.routes,8),nLines(bus.routes)):'')+
      '<p class="note">'+(NBIKE[st.node[i]]<15?'שביל אופניים צמוד לתחנה.':'שביל האופניים הקרוב: '+NBIKE[st.node[i]]+' מ׳.')+'</p></section>'+
    '<section class="foot">'+svLink(x,y)+src('מיקום: GIS עיריית תל אביב-יפו · תדירויות וקווים: GTFS משרד התחבורה (פורסם 17.12.2026) · תושבים: אומדן לפי אזורים סטטיסטיים 2022.')+'</section>',
    p=>{PCL.bind(p);LINE.bind(p);WAYTO.rows(p,WAYTO.ofStation(i));
      p.querySelectorAll('.rt').forEach(b=>b.onclick=()=>{cardMode('bus');S.selRoutes=bus.routes.slice(0,8);S.routeFocus=+b.dataset.ri;p.querySelectorAll('.rt').forEach(x=>x.classList.toggle('on',x===b));bump();});});}

/* ---------- bus stop card ---------- */
function stopCard(i){const rs=sortRoutes(stopRoutes(i));S.ent={t:'stop',i};const x=BUSSTOPS.xy[2*i],y=BUSSTOPS.xy[2*i+1];const top=rs.slice(0,10);
  const nn=nearestNode(x,y,400),dist=nn?WAYTO.dist(nn.n,nn.d,1600):null;
  showCard(head('תחנת אוטובוס: '+BUSSTOPS.n[i],'קוד תחנה '+BUSSTOPS.code[i])+
    PCL.html('stop'+i,PCL.stop(i,{x,y,rs,dist,cat:dist?catchment(dist):null}))+
    '<section>'+lbl('הקווים בתחנה','לחצו על קו לבודד אותו')+routeList(rs,12)+'</section>'+
    '<section class="foot">'+svLink(x,y)+src('מקור: GTFS של משרד התחבורה, לוח הזמנים של יום שלישי 22.12.2026. מסלול כל קו לפי התוואי הנפוץ ביותר שלו. מהירות: מיקומי אוטובוסים ממאגר Open Bus של הסדנא לידע ציבורי, 14–17.12.2026.')+'</section>',
    p=>{PCL.bind(p);const L=rs.slice(0,12),mini=f=>routesCanvas('rc',x,y,f>=0&&!top.includes(f)?top.concat([f]):top,f);bindRoutes(p,L,mini);mini(-1);});}
function routesCanvas(id,x,y,rs,focus){const cv2=document.getElementById(id);if(!cv2)return;const r=cv2.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1),w=r.width,h=r.height;cv2.width=w*dpr;cv2.height=h*dpr;const c=cv2.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);
  let R=1500;for(const ri of rs)for(let p=RFIRST[ri];p<RFIRST[ri+1];p++)for(let k=RPST[p];k<RPST[p+1];k+=2){const d=Math.max(Math.abs(RXY[k]-x),Math.abs(RXY[k+1]-y));if(d>R)R=d;}R=Math.min(R*1.05,6500);
  const s=Math.min(w/(2*R),h/(2*R)),X=xx=>w/2+(xx-x)*s,Y=yy=>h/2-(yy-y)*s;c.fillStyle='#e9e5db';c.fillRect(0,0,w,h);
  c.beginPath();trace2(c,BL.city,X,Y);c.fillStyle='#fbfaf7';c.fill();
  c.strokeStyle='#e2ddd2';c.lineWidth=0.6;c.beginPath();for(let e=0;e<M;e+=2){const a=E[2*e],b=E[2*e+1];c.moveTo(X(NXY[2*a]),Y(NXY[2*a+1]));c.lineTo(X(NXY[2*b]),Y(NXY[2*b+1]));}c.stroke();
  c.lineCap='round';c.lineJoin='round';
  const line=(ri,col,w)=>{c.beginPath();for(let p=RFIRST[ri];p<RFIRST[ri+1];p++){const a=RPST[p],b=RPST[p+1];c.moveTo(X(RXY[a]),Y(RXY[a+1]));for(let q=a+2;q<b;q+=2)c.lineTo(X(RXY[q]),Y(RXY[q+1]));}c.strokeStyle='#fff';c.lineWidth=w+2;c.stroke();c.strokeStyle=col;c.lineWidth=w;c.stroke();};
  const hot=focus!=null&&focus>=0;for(const ri of rs)if(ri!==focus)line(ri,hot?'#cfcabd':'#77746c',1.8);if(hot)line(focus,'#121212',3.4);
  c.beginPath();c.arc(w/2,h/2,6,0,7);c.fillStyle='#121212';c.fill();c.strokeStyle='#fff';c.lineWidth=2.5;c.stroke();
  const km=R>3000?2000:1000,bar=km*s;c.fillStyle='#44423d';c.fillRect(10,h-12,bar,2);c.font='500 12px '+SANS();c.textAlign='left';c.fillText((km/1000)+' ק״מ',12,h-16);}
function trace2(c,L,X,Y){const{xy,st}=L;for(let i=0;i<L.n;i++){const a=st[i];c.moveTo(X(xy[a]),Y(xy[a+1]));for(let k=a+2;k<st[i+1];k+=2)c.lineTo(X(xy[k]),Y(xy[k+1]));c.closePath();}}

/* ---------- street segment card ---------- */
function streetName(e){const nm=SNAMES[ES[e]];return goodName(nm)?nm:'מקטע רחוב';}
const PARK=LZ.park?dec(LZ.park,Uint8Array):null,PSRC=LZ.park_src?dec(LZ.park_src,Uint8Array):null,PNET=LZ.park_net?dec(LZ.park_net,Uint8Array):null,CFW=LZ.cf?dec(LZ.cf,Uint8Array):null,CFREE=LZ.cf_free?dec(LZ.cf_free,Uint8Array):null;
function curbSec(e){if(!PARK)return '';const p=PARK[e],sr=PSRC[e],c=CFW[e];
  const SRC={1:'נגזר מהשכבות העירוניות',2:'נמדד בתצלום האוויר העירוני 2023',3:'הערכה'};
  const pv=p===255?'לא הוערך (כביש ראשי)':({0:'אין',1:'בצד אחד',2:'בשני הצדדים',3:'יש, לא ידוע באיזה צד'})[p]+(SRC[sr]?' <small>· '+SRC[sr]+'</small>':'');
  const rows=[['חניה ברחוב',pv]];if(p>=1&&p<=3&&PNET[e]<=100)rows.push(['אורך חניה בבלוק','כ-'+PNET[e]+'% <small>· הערכה, בלי 12 מ׳ ליד כל צומת</small>']);
  if(c>0){const fr=CFREE[e]<255?' · '+(CFREE[e]/10).toFixed(1)+' מ׳ פנויים':'';rows.push(['רכיבה נגד הכיוון',({1:'אפשרית',2:'גבולית',3:'צר מדי',4:'לא ידוע, לא נמדד'})[c]+fr]);}
  return '<section>'+lbl('חניה ורוחב','רחוב בלי שביל')+kv(rows)+(c>0?'<p class="note">רכיבה נגד הכיוון ברחוב חד-סטרי: 3 מ׳ פנויים בין המכוניות החונות מספיקים, 2.6 מ׳ הוא המינימום החריג (התקן הבלגי, 1998). בבדיקה בתצלום האוויר: חניה בצד אחד משאירה 4–5.5 מ׳, חניה משני הצדדים 2.4–3.5 מ׳.</p>':'')+'</section>';}
function segmentCard(e){const a=E[2*e],b=E[2*e+1],n=a,x=EMX[e],y=EMY[e];const nm=streetName(e);const h=HOODS[EHOOD[e]];
  const whole=EROAD[e]>=0||goodName(SNAMES[ES[e]]);S.ent={t:'seg',e};bump();
  const sub='מקטע אחד ברחוב'+(h?' · '+esc(h.name):''),up=whole?'<button type="button" class="backnw seg-up" id="seg-road">לכרטיס הרחוב כולו ←</button>':'';
  const btns='<div class="btns"><button class="go" id="seg-iso" data-tip="צובע את המפה לפי דקות הליכה מהנקודה הזו, ומראה את היעדים הקרובים">מה בהליכה מכאן</button></div>';
  const after=p=>{$('#seg-iso').onclick=()=>setOrigin(x,y,nm);if(whole)$('#seg-road').onclick=()=>openStreetAt(e);};
  if(S.mode==='bus'){const rs=routesAtEdge(e);
    return showCard(head(nm,sub,colRG(SCORE[e]))+'<section>'+up+tiles([[Math.round(EBUSP[e]/2),'אוטובוסים בשעת שיא','נסיעות מתוכננות בשני הכיוונים, ממוצע לשעה בין 7:00 ל-9:00'],[EBL[e]?'יש':'אין','נתיב תחבורה ציבורית','לפי שכבת הנת״צים העירונית'],[nLines(rs),'קווים עוברים כאן','כל קו נספר פעם אחת, בלי קשר לכיוון']])+
      (obOK(e)?kv([['מהירות ממוצעת בפועל (7–9)','<span style="color:'+colSpeed(OBV[e])+'">'+OBV[e]+' קמ״ש</span>'],ob0OK(e)?['מוקדם בבוקר (5–6:30)',OBV0[e]+' קמ״ש']:null,['מהזמן מתחת ל-10 קמ״ש',OBC[e]+'%'],['מעברי אוטובוס שנמדדו',fmt.format(OBN[e])]]):(OB&&EBUSP[e]>0?'<p class="note">אין מספיק מדידות מהירות במקטע הזה.</p>':''))+
      (EBUSP[e]>=120&&!EBL[e]?'<p class="note warn">עוברים כאן '+Math.round(EBUSP[e]/2)+' אוטובוסים בשעת שיא ואין נת״צ לפי השכבה העירונית.</p>':'')+'</section>'+
      (rs.length?'<section>'+lbl('הקווים שעוברים במקטע','לחצו על קו לבודד אותו')+routeList(rs)+'</section>':'')+'<section class="foot">'+btns+src('מקור: GTFS משרד התחבורה (22.12.2026); נת״צים: GIS עיריית תל אביב-יפו; מהירות בפועל: מיקומי אוטובוסים ממאגר Open Bus של הסדנא לידע ציבורי, 14–17.12.2026, כולל עצירות בתחנות וברמזורים.')+'</section>',p=>{after(p);bindRoutes(p,rs);});}
  const sc=LS.score[e],l0=S.lens?LENS[S.lens]:null,F0=NARR.facts([e],null);NARR.lead(F0);const rows=l0?'<p class="lsent">'+mlHTML(NARR.lensLine(F0,l0.k))+'</p>'+lensComps(l0.k).map(c=>compRow(c,CF[c.k][e],compText(c.k,e),false,S.future?CFT[c.k][e]:null)).join(''):'';
  let extra='';
  if(S.mode==='bike'){const bi=bikeAt(x,y,12),ba=bi>=0?BATTR[bi]:null;extra='<section>'+lbl('שביל אופניים')+(ba?kv([['סוג',esc(ba[4]==='BIKE TRAIL'?'שביל':ba[4]||'שביל')+(ba[3]?' · '+esc(ba[3]):'')],['רוחב',ba[0]?ba[0]+' מ׳':'אין נתון'],['כיוון',esc(ba[1]||'אין נתון')],['שנת ביצוע',ba[2]||'אין נתון']]):'<p class="note">אין שביל ברחוב. השביל הקרוב: '+NBIKE[n]+' מ׳.</p>')+'</section>';}
  if(S.mode==='car')extra='<section>'+lbl('רכב וחניה')+kv([['רעש תנועה על המדרכה',LRI(ENDB[e]+' dB')],['תנועה',vehTxt(e)],['חניה ציבורית עד 400 מ׳',nice((NPSP[a]+NPSP[b])/2)+' מקומות*'],['חניונים פתוחים עד 200 מ׳',nice(Math.round((NSURF[a]+NSURF[b])*5/100)*100)+' מ״ר']])+'<p class="note">* בחניוני אחוזות החוף ובחניונים מורשים שציינו קיבולת. חניה ברחוב לא נכללת.</p></section>';
  if((S.mode==='bike'||S.lens==='bike')&&!EBK[e])extra+=curbSec(e);
  if(S.mode==='walk'&&!S.access&&!S.wnet){const d=S.svc==='basket'?BASKET:D[S.svc];extra='<section>'+lbl('זמן הליכה',S.svc==='basket'?'לכל 7 הצרכים':CAT[S.svc].label)+kv([[S.svc==='basket'?'עד שכל הצרכים בהישג יד':'ל'+CAT[S.svc].one,fmtMin((d[a]+d[b])/160)]])+'</section>';}
  if(S.mode==='build'){const q=buildNear(x,y,100);extra='<section>'+lbl('בנייה ותכנון','עד 100 מ׳ מהמקטע')+kv([['אתרי בנייה',q.c],['בקשות והיתרים',q.p],['יחידות דיור בבקשות',nice(q.u)]])+'</section>';}
  if(S.mode==='rail'){const d=S.future?D.rail_future:D.rail_now;extra='<section>'+lbl('מסילה','תחנה קרובה')+kv([['הליכה לתחנת רכבת או רק״ל',fmtMin((d[a]+d[b])/160)]])+'</section>';}
  {const nb=S.showNbr&&(S.mode==='bike'||S.lens==='bike')?NBCAND.findIndex(k=>k.ed.includes(e)):-1,nw=S.showNwk&&S.lens==='walk'?NWCAND.findIndex(k=>k.ed.includes(e)):-1,bc=S.showCand&&(S.mode==='bike'||S.lens==='bike')?BCAND.findIndex(k=>k.ed.includes(e)):-1;
   if(nb>=0||nw>=0||bc>=0)extra='<section>'+lbl('המקטע הזה בהצעה','לחצו לפרטים')+'<div class="srank">'+(bc>=0?'<button data-bcand="'+bc+'"><i class="rk" style="background:'+CAND_COL+'">'+(bc+1)+'</i><span>חוליה חסרה: '+esc(linkName(BCAND[bc].n))+'</span><b class="num">'+fmtM(BCAND[bc].gain)+'</b></button>':'')+(nb>=0?candRows(NBCAND,[nb],'nb','bike'):'')+(nw>=0?candRows(NWCAND,[nw],'nw','walk'):'')+'</div></section>'+extra;}
  if(S.mode==='shade')extra='<section>'+kv([['צל עצים',SH[e]+'% מהמקטע'],['עצים עירוניים עד 15 מ׳',ETREES[e]]])+'</section>';
  const lead=['bike','car','shade','walk','rail','build'].includes(S.mode)||S.showNbr&&S.lens==='bike'||S.showNwk&&S.lens==='walk';
  showCard(head(nm,sub,colRG(sc))+(up?'<section class="tight">'+up+'</section>':'')+(lead?extra:'')+'<section>'+verdict(k=>LS[k][e],sc)+scoreStrip({tot:sc,tot0:S.future?LST.score[e]:null,val:k=>LS[k][e],val0:S.future?k=>LST[k][e]:null,ref:k=>CITY.lens[k],city:CITY.lens.score})+'<div class="crs">'+rows+'</div>'+(S.lens==='walk'||!S.lens?crashLine([e]):'')+'</section>'+(lead?'':extra)+
    '<section class="foot">'+btns+src('מקורות: GIS עיריית תל אביב-יפו (רחובות, עסקים, חופות עצים, שבילי אופניים, רחובות הולכי רגל); משרד התחבורה (ספירות תנועה, GTFS); Open Bus; תאונות: הלמ״ס.')+'</section>',p=>{after(p);bindInterventions(p);p.querySelectorAll('.cr.click[data-lens]').forEach(el=>el.onclick=()=>{setLens(el.dataset.lens);segmentCard(e);if($('#panel').dataset.tab==='area')renderPanel();});});}

/* ---------- parking cards ---------- */
function lotCard(i){const o=LOTS[i];S.ent={t:'lot',i};bump();const open=o.k===0;
  showCard(head(open?'חניון לא מקורה':'חניון מקורה או תת-קרקעי',(o.n&&o.n!=='חניון'?esc(o.n)+' · ':'')+'חניון מורשה')+'<section>'+(open&&o.a?'<div class="ax-c in solo">'+(o.a>=PITCH*0.4?ARG.V_.pitches(o.a):ARG.V_.plot(o.a,'#77746c'))+'</div>':'')+tiles([[o.a?nice(o.a):'—','מ״ר שטח המגרש','כפי שנרשם ברישיון העסק. מגרש כדורגל תקני: 105×68 מ׳ = 7,140 מ״ר'],[o.v?nice(o.v):'לא צוין','מקומות חניה','כפי שנרשם ברישוי']])+
    '<p class="note">'+(open?'סוג החניון לפי סעיף 8.6ב בצו רישוי עסקים, שאינו כולל חניונים מקורים או תת-קרקעיים.':'לפי סעיף 8.6ז בצו רישוי עסקים: חניון מקורה או תת-קרקעי.')+'</p></section><section class="foot">'+svLink(o.x,o.y)+src('מקור: שכבת החניונים הציבוריים המורשים, עיריית תל אביב-יפו.')+'</section>');}
function ahzCard(i){const o=AHZ[i];S.ent={t:'ahz',i};bump();showCard(head('חניון '+o.n,esc(o.a))+'<section>'+tiles([[o.v?nice(o.v):'—','מקומות חניה']])+'<p class="note">'+esc(o.t||'')+'</p></section><section class="foot">'+svLink(o.x,o.y)+src('מקור: שכבת חניוני הלילה לתושבים, עיריית תל אביב-יפו.')+'</section>');}
/* ---------- accessibility cards ---------- */
function toiletCard(i){const o=ACC.toilets[i];showCard(head('שירותים ציבוריים',esc(o.m||''))+'<section>'+tiles([[o.d,'תאי נכים'],[o.t?esc(o.t):'—','נגישות לפי השכבה']])+(o.h?kv([['שעות פתיחה',esc(o.h)]]):'')+'</section><section class="foot">'+svLink(o.x,o.y)+src('מקור: שכבת מתקני השירותים הציבוריים, עיריית תל אביב-יפו.')+'</section>');}
/* a work of art: what the city's layer says about it, and the works around it */
function artCard(i){const o=ARTW[i];if(!o)return;S.ent={t:'art',i};bump();const hd=hoodAt(o.x,o.y);
  const near=artNear(o.x,o.y,250,i);
  const q=PH['art-'+o.n];
  showCard(head(o.n,'פסל או אנדרטה'+(hd?' · '+esc(hd.name):''))+(q?'<figure class="phf"><img src="'+esc(q.f)+'" alt="'+esc(o.n)+'" decoding="async" style="object-position:'+(q.fx??50)+'% '+(q.fy??50)+'%">'+phCredit(q)+'</figure>':'')+'<section>'+kv([o.a&&['אמן/ית',esc(o.a)],o.yr&&['שנה',esc(o.yr)],o.tk&&['חומרים',esc(o.tk)],o.m&&['מקום',esc(o.m)]])+
    (o.u?'<p class="src"><a href="'+esc(o.u)+'" target="_blank" rel="noopener">הדף של הפסל באתר העירייה</a></p>':'')+'</section>'+
    (near?'<section><h4>עוד יצירות בסביבה</h4><p>'+near+'</p></section>':'')+
    '<section class="foot">'+svLink(o.x,o.y)+src(esc(LB.art.src)+'. הסמל במפה כללי ולא מתאר את היצירה.')+'</section>');
  if(q){const ch=$('#card .ch');if(ch)ch.dataset.art='art-'+o.n;}
  flyTo(o.x,o.y,Math.max(V.s,1.4));}
/* the works within r metres of a point, as links that show each one on the map */
function artNear(x,y,r,skip){const L=ARTW.map((o,i)=>[Math.hypot(o.x-x,o.y-y),o,i]).filter(q=>q[0]<=r&&q[2]!==skip).sort((a,b)=>a[0]-b[0]).slice(0,6);
  return L.map(([,o])=>mlHTML(ML(o.n,{x:o.x,y:o.y}))+(o.a||o.yr?' ('+esc([o.a,o.yr].filter(Boolean).join(', '))+')':'')).join(' · ');}
function simpleCard(t,sub,col,x,y,source){showCard(head(t,sub)+'<section class="foot">'+svLink(x,y)+src(source)+'</section>');}
/* ---------- project cards ---------- */
function constrCard(i){const o=CONSTR[i];S.ent={t:'constr',i};bump();
  showCard(head('אתר בנייה פעיל',o.use?esc(o.use):'')+'<section>'+tiles([[o.units!=null?o.units:'—','יח״ד מבוקשות'],[o.fl!=null?o.fl:'—','קומות מגורים'],[o.park!=null?o.park:'—','מקומות חניה מבוקשים']])+kv([['שלב הבנייה',esc(o.st||'אין נתון')],['סוג הבקשה',esc(o.typ||'—')],['תחילת עבודות',o.start||'אין נתון'],['תיק',esc(o.tik)]])+'</section><section class="foot">'+svLink(o.x,o.y)+src('מקור: שכבת אתרי הבנייה, עיריית תל אביב-יפו. יח״ד, קומות וחניה כפי שנרשמו בתיאור הבקשה.')+'</section>');}
function permitCard(i){const r=PERM.rows[i];S.ent={t:'permits',i};bump();const url=Array.isArray(r[9])?PERM.url.replace('{0}',r[9][0]).replace('{1}',r[9][1]):r[9];
  showCard(head(r[5]||'בקשה להיתר בנייה','<span class="chip2" style="background:'+PSTG_COL[r[2]]+'">'+PERM.stages[r[2]]+'</span>')+'<section>'+tiles([[r[3]||'—','יחידות דיור'],[r[6]||'—','הוגשה'],[r[7]||'—','היתר']])+kv([['סוג',esc(r[4]||'—')],['תמ״א 38',r[8]?'כן':'לא']])+
    (url?'<p><a class="ext" href="'+esc(url)+'" target="_blank" rel="noopener">הדמיות בארכיון הבנייה העירוני ↗</a></p>':'')+'</section><section class="foot">'+src('מקור: שכבת בקשות והיתרי בנייה, עיריית תל אביב-יפו.')+'</section>');}
function tabaCard(i){const t=TABA[i];S.ent={t:'taba',i};bump();
  showCard(head(t.n||'תכנית','תכנית '+esc(t.id)+' · בהליך תכנון')+'<section>'+tiles([[nice(t.area/1000),'דונם'],[t.aff||'—','יח״ד בהישג יד'],[t.dep||'—','הפקדה']])+kv([['שלב',esc(t.st)],['שינוי סטטוס אחרון',t.chg||'—'],['התחדשות עירונית',t.renew?'כן':'לא צוין']])+
    (t.url?'<p><a class="ext" href="'+esc(t.url)+'" target="_blank" rel="noopener">מסמכי התכנית ↗</a></p>':'')+'</section><section class="foot">'+src('מקור: שכבת תוכניות בניין עיר, עיריית תל אביב-יפו (סטטוס "בתכנון").')+'</section>');}
function affCard(i){const o=AFF[i];showCard(head(o.n,esc(o.a))+'<section>'+tiles([[o.u,'יח״ד בהישג יד'],[esc(o.st),'סטטוס']])+'</section><section class="foot">'+src('מקור: שכבת פרויקטי דיור בהישג יד, עיריית תל אביב-יפו.')+'</section>');}

/* ---------- destination card: every mode, parking as space ---------- */
function destCard(i){const o=DEST[i];S.dest=i;S.ent={t:'dest',i};bump();const nn=nearestNode(o.x,o.y,400);if(!nn)return;
  const dist=WAYTO.dist(nn.n,nn.d,4000);const cat=catchment(dist);let b15=0;for(let j=0;j<NA;j++){if((dist[ANODE[j]]+AOFF[j])<=3750)b15+=APOP[j];}
  const bus=stopsWithin(dist,500),rail=stationsWithin(dist,10,null);const n=nn.n;
  let openA=0,openN=0,covN=0,sp=0,ah=0,ahN=0;for(const q of LOTS){if(Math.hypot(q.x-o.x,q.y-o.y)>400)continue;if(q.k===0){openA+=q.a;openN++;}else covN++;sp+=q.v;}
  for(const q of AHZ){if(Math.hypot(q.x-o.x,q.y-o.y)<=400){ah+=q.v||0;ahN++;}}
  const hd=hoodAt(o.x,o.y);
  const openL=LOTS.filter(q=>q.k===0&&Math.hypot(q.x-o.x,q.y-o.y)<=400);
  showCard(head(o.n,DICON[DCAT[i]].l+(hd?' · '+esc(hd.name):''))+placeLead({kind:'place',lbl:DICON[DCAT[i]].l,a:0,n:o.n},o.x,o.y,cat,rail)+(()=>{const a=artNear(o.x,o.y,180);return a?'<section class="artn"><h4>פסלים ואנדרטאות במקום</h4><p>'+a+'</p></section>':'';})()+'<section>'+sitePlan(o.x,o.y,o.n,'#57534e')+'</section>'+
    PCL.html('dst'+i+':'+S.future,PCL.dest(o,{dist,cat,b15:Math.round(b15/1000)*1000,bus,rail,openA,openL,spaces:ah+sp}))+
    '<section class="foot">'+svLink(o.x,o.y)+src('מקורות: שמות מקומות וחניונים: GIS עיריית תל אביב-יפו; תחבורה: GTFS משרד התחבורה; תושבים: אומדן לפי אזורים סטטיסטיים 2022.')+'</section>',
    p=>PCL.bind(p));
  flyTo(o.x,o.y,Math.max(V.s,0.9));}

/* ---------- garden / place: who lives within a short walk ---------- */
/* a few words on a place (a garden, a park, a site): what it is, where, how it meets its neighbourhood, and the one or two
   streets around it that stand out for better or worse. No figures; the tiles below carry them (Ido, 23.12.2026) */
function placeLead(m,x,y,cat,st){if(!m)return '';const h=hoodAt(x,y),A=m.a||0,R=Math.max(140,Math.sqrt(A)/2+90),by=new Map();
  for(let e=0;e<M;e++){const dx=EMX[e]-x,dy=EMY[e]-y;if(Math.abs(dx)>R||Math.abs(dy)>R||Math.hypot(dx,dy)>R)continue;const k=ES[e];if(!SNAMES[k])continue;
    const o=by.get(k)||{k,ed:[],L:0,veh:0,xg:0,act:0,ped:0,sx:0,sy:0};o.ed.push(e);const w=EW[e];o.L+=w;o.veh+=(EPED[e]===1?0:EVEH[e]*100)*w;o.xg+=CF.xing[e]*w;o.act+=LACT[e]/10*w;o.ped+=(EPED[e]===1?1:0)*w;o.sx+=dx*w;o.sy+=dy*w;by.set(k,o);}
  const S0=[...by.values()].filter(o=>o.L>=60).map(o=>({...o,veh:o.veh/o.L,xg:o.xg/o.L,act:o.act/o.L,ped:o.ped/o.L,ax:o.sx/o.L,ay:o.sy/o.L}));
  const dirW=o=>Math.abs(o.ax)>Math.abs(o.ay)?(o.ax>0?'ממזרח':'ממערב'):(o.ay>0?'מצפון':'מדרום');const sl=o=>ML(SNAMES[o.k],{ed:o.ed});
  const T=m.t&&m.t!=='גן'&&m.t!=='גינה'?m.t:'';const what=m.kind==='garden'?(T?(A>=30000?T+' גדולה':T):A>=30000?'פארק גדול':A>=8000?'גן ציבורי גדול':A&&A<2000?'גינה קטנה':'גן שכונתי'):(m.lbl||'מקום');
  const inName=h&&m.n&&(h.name.includes(m.n)||m.n.includes(h.name));
  const out=[what+(h&&!inName?' ב'+(/^(שכונת|נווה|נוה|קרית|קריית|רמת|כפר|גבעת|יד|תל|הדר|צפון|דרום|לב|יפו)/.test(h.name)?'':'שכונת ')+NARR.hoodLink(h.name):'')+'.'];
  /* a footbridge or an underpass is told by what it crosses and what it joins, not by the neighbourhood around it (feedback 23.12, Azrieli bridge) */
  let over=-1;if(m.way!=null&&typeof WAYS!=='undefined'&&WAYS){const k=WAYS.D.k[m.way],un=k===4||k===6;if(k===2||k===3||un){
    const near=(px,py,skip,R)=>{let b=-1,bd=R;for(let e=0;e<M;e++){if(ES[e]===skip||EPED[e]===1||!SNAMES[ES[e]]||!goodName(SNAMES[ES[e]]))continue;const d=Math.hypot(EMX[e]-px,EMY[e]-py);if(d<bd){bd=d;b=e;}}return b;};
    const ue=near(x,y,-2,45);over=ue>=0?ES[ue]:-1;const nm=(WAYS.D.n[m.way]||'').replace(/\s*\(.*\)$/,''),pr=nm.replace(/^גשר\s+/,'').split(/\s+[–-]\s+/);
    const E2=WAYS.ends(m.way),ea=near(E2[0][0],E2[0][1],over,90),eb=near(E2[1][0],E2[1][1],over,90);
    const sa=ea>=0?SNAMES[ES[ea]]:'',sb=eb>=0?SNAMES[ES[eb]]:'',ol=over>=0?ML(SNAMES[over],{ed:(by.get(over)||{ed:[ue]}).ed}):'';
    const toL=n=>'ל'+(/^ה/.test(n)?'רחוב '+n:n),bw=pr.length===2?' בין '+pr[0]+' '+toL(pr[1]):sa&&sb&&sa!==sb?' בין '+sa+' '+toL(sb):'';
    out[0]=(m.lbl||'גשר להולכי רגל')+(ol?(un?' מתחת ל':' מעל ')+ol:'')+bw+'.';}}
  const bad=m.way!=null?null:S0.filter(o=>o.veh>=15000&&o.xg<0.45).sort((a,b)=>b.veh-a.veh)[0];
  const good=S0.filter(o=>o.act>=10||o.ped>=0.5&&o.act>=4).sort((a,b)=>b.act-a.act)[0];
  if(bad)out.push('כדי להגיע '+dirW(bad)+' צריך לחצות את '+sl(bad)+', כביש עמוס שקשה לחצות.');
  if(good&&(!bad||good.k!==bad.k))out.push((good.ped>=0.5?sl(good)+', בלי מכוניות ועם עסקים, נמצא ממש ליד.':sl(good)+' '+dirW(good)+' הוא רחוב חי, עם עסקים פתוחים לרחוב.'));
  const s0=st&&st[0];if(s0&&s0.t<=6){const l=P.rail_future.l[s0.i],fut=l==='סגול'||l==='ירוק';if(!fut||S.future){const o_=WAYTO.at(x,y),d_=WAYTO.ofStation(s0.i);out.push(ML('תחנת '+P.rail_future.n[s0.i].split(' · ').pop(),{go:()=>ARG.show(WAYTO.sceneOf(o_,d_))})+(l==='rail'?' של רכבת ישראל':' של הקו ה'+l)+' במרחק הליכה קצר.');}}
  if(cat.p5<1500&&m.kind==='garden'&&A<100000)out.push('מעט תושבים גרים במרחק חמש דקות הליכה ממנו.');
  else if(cat.p5>=7000)out.push('הרבה תושבים גרים במרחק הליכה של כמה דקות.');
  if(out.length<(m.way!=null?1:2)||m.way!=null&&out.length===1&&out[0]===(m.lbl||'גשר להולכי רגל')+'.')return '';
  return '<section><p class="pl-lead">'+mlHTML(out.join(' '))+'</p></section>';}
function walkPlaceCard(title,sub,col,x,y,extraTiles,source,meta){const nn=nearestNode(x,y,400);if(!nn)return;const dist=WAYTO.dist(nn.n,nn.d,1600);const cat=catchment(dist);
  const st=stationsWithin(dist,15,null);const bus=stopsWithin(dist,300);
  const rail=st.filter(q=>q.t<=10);
  showCard(head(title,sub)+placeLead(meta,x,y,cat,st)+'<section>'+sitePlan(x,y,title,col)+'</section>'+(extraTiles?'<section>'+tiles(extraTiles)+'</section>':'')+
    PCL.html('pl'+title+':'+S.future,PCL.garden({x,y,a:meta&&meta.a||0,i:meta&&meta.gi!=null?meta.gi:-1,acc:meta&&meta.acc},{dist,cat,rail,bus}))+
    '<section class="foot">'+svLink(x,y)+src(source)+'</section>',p=>PCL.bind(p));}
function gardenCard(i){const g=GARDENS[i];S.ent={t:'garden',i};bump();
  if(g.muza){walkPlaceCard(g.n,esc(g.t)+' · '+esc(g.hrs),'#2f7d4f',g.x,g.y,g.tiles,g.src,{kind:'site',lbl:g.t||'אתר',a:0});return;}
  walkPlaceCard(g.n,esc(g.t),'#2f7d4f',g.x,g.y,null,'מקור: שכבת השטחים הירוקים והגנים הציבוריים, עיריית תל אביב-יפו; תושבים: אומדן לפי אזורים סטטיסטיים 2022.',{kind:'garden',a:g.a,t:g.t,n:g.n,gi:i,acc:g.acc});}
function placeCard(i){const o=PLACES[i];S.ent={t:'place',i};bump();walkPlaceCard(o.n,DICON[o.c].l,'#57534e',o.x,o.y,null,'מקור: שכבת שמות המקומות, עיריית תל אביב-יפו; תושבים: אומדן לפי אזורים סטטיסטיים 2022.',{kind:'place',lbl:DICON[o.c].l,a:0});}
function openEntity(hit){const{t,i}=hit;hideTip();
  if(t==='cluster'){flyTo(hit.c.x,hit.c.y,Math.min(8,Math.max(V.s*2.4,0.55)));return;}
  if(t==='hood')return pickHood(i);
  S.ent={t,i};
  if(t==='fix')return fixCard(i);
  if(t==='cand')return candCard(i);
  if(t==='bcand')return bikeCandCard(i);
  if(t==='nbcand'||t==='nwcand')return nbrCard(t,i);
  if(t==='bnet')return netCard(t,i);
  if(t==='gate')return gateCard(i);if(t==='gchain')return chainCard(gateKindOn()||'walk',i);
  if(t==='bnw'||t==='wnw')return nwCard(t,i);
  if(t==='fbike')return futBikeCard(i,false);
  if(t==='pbike')return futBikeCard(i,true);
  if(t==='xcand')return crossCard(i);
  if(t==='garden')return gardenCard(i);if(t==='way')return WAYS.card(i);if(t==='place')return placeCard(i);if(t==='art')return artCard(i);
  if(t==='station')return stationCard(i);if(t==='stop')return stopCard(i);if(t==='lot')return lotCard(i);if(t==='ahz')return ahzCard(i);if(t==='dest')return destCard(i);
  if(t==='constr')return constrCard(i);if(t==='permits')return permitCard(i);if(t==='taba')return tabaCard(i);if(t==='afford')return affCard(i);if(t==='toilet')return toiletCard(i);
  if(t==='play'){const o=ACC.play[i];return simpleCard(o.n||'גן משחקים','גן משחקים המסומן כנגיש','#f59e0b',o.x,o.y,'מקור: שכבת גני המשחקים, עיריית תל אביב-יפו (שדה נגישות).');}
  if(t==='apark'){const o=ACC.parks[i];return simpleCard(o.n||'גינה',(o.a?nice(o.a)+' מ״ר · ':'')+'מסומנת כנגישה','#2f9e5b',o.x,o.y,'מקור: שכבת השטחים הירוקים והגנים הציבוריים, עיריית תל אביב-יפו (שדה נגישות).');}
  if(t==='beach'){const o=ACC.beaches[i];return simpleCard(o.n,esc(o.t),'#0e7490',o.x,o.y,'מקור: שכבת החופים, עיריית תל אביב-יפו.');}
  const s=poiSet(t);simpleCard((s.n&&s.n[i])||PC[t].label,PC[t].label,PC[t].col,s.xy[2*i],s.xy[2*i+1],'מקור: GIS עיריית תל אביב-יפו.');}

/* street profile: build the chainage/bin profile of any street, open and close it */
const SEDGES=new Map();function streetEdges(sid){let a=SEDGES.get(sid);if(!a){const l=[];for(let e=0;e<M;e++)if(ES[e]===sid)l.push(e);a=Int32Array.from(l);SEDGES.set(sid,a);}return a;}
function streetVal(k,ed){
  if(k==='dest')return fmtMin(meanE(ed,e=>LDEST[e]/10))+' בממוצע ל-7 הצרכים';
  if(k==='cross'){let mx=0;for(const e of ed)if(EPED[e]!==1)mx=Math.max(mx,LBLOCK[e]);return mx?'הבלוק הארוך: '+nice(mx)+' מ׳ (הערכה)':'רחוב הולכי רגל';}
  if(k==='front')return (ed.reduce((s,e)=>s+LACT[e]/10*EW[e],0)/ed.reduce((s,e)=>s+EW[e],0)).toFixed(1)+' עסקים פעילים ל-100 מ׳';
  if(k==='shade')return Math.round(meanE(ed,e=>SH[e]))+'% בצל עצים';
  if(k==='path'){const w=shareE(ed,e=>EBK[e]);if(!w)return 'אין שביל';return Math.round(w)+'% עם שביל'+dlt(w,shareE(ed,e=>EBIKE[e]),1,'%')+' · '+Math.round(shareE(ed,e=>EBK[e]&&BDK[e]===2))+'% בשני כיוונים · '+Math.round(shareE(ed,e=>EBK[e]&&BQK[e]>=10))+'% ברמת הכביש';}
  if(k==='street'){const n=shareE(ed,e=>!EBK[e]);if(!n)return 'שביל לכל האורך';return Math.round(n)+'% בלי שביל · '+Math.round(shareE(ed,e=>!EBK[e]&&(ETYPE[e]&8)))+'% חד-סטרי';}
  if(k==='net'||k==='comf'){const v=meanN(ed,e=>CF[k][e]);return v===v?Math.round(v*100)+' מתוך 100':'—';}
  if(k==='freq')return Math.round(shareE(ed,e=>CF.freq[e]>=0.99))+'% עם אוטובוס או רכבת כל 5 דק׳ לכל היותר';
  if(k==='sw'){if(!LSWD)return 'לא נמדד';const v=ed.filter(e=>LSWD[e]<254).map(e=>LSWD[e]).sort((a,b)=>a-b);return v.length?'חציון '+(v[v.length>>1]/10).toFixed(1)+' מ׳ במדרכה הצרה (הערכה)':'רחוב בלי רכב';}
  if(k==='wid'){const v=ed.filter(e=>LCORR[e]>0).map(e=>LCORR[e]).sort((a,b)=>a-b);return v.length?'חציון '+v[v.length>>1]+' מ׳ בין חזיתות הבניינים (הערכה)':'לא נמדד';}
  if(k==='acc'){const A=S.future?FMAJ:LMAJ;return Math.round(shareE(ed,e=>A[e]<=400))+'% עד 400 מ׳ מתחנה מרכזית';}
  if(k==='speed'){const ok=ed.filter(e=>obOK(e));return ok.length>2?Math.round(ok.reduce((a,e)=>a+EW[e],0)/ok.reduce((a,e)=>a+EW[e]/OBV[e],0))+' קמ״ש בפועל בבוקר':'אין מספיק מדידות';}
  if(k==='xing'){const n=ed.filter(e=>EPED[e]!==1);if(!n.length)return 'רחוב בלי רכב';return Math.round(shareE(n,e=>CF.xing[e]<0.3))+'% מהרחוב קשה לחצות (מתחת ל-30)';}
  if(k==='lot')return Math.round(shareE(ed,e=>LLOT[e]>0))+'% מהרחוב לצד חניון לא מקורה';
  if(k==='rapid'){const R=S.future?FRAILM:LRAILM;return Math.round(shareE(ed,e=>R[e]<=500))+'% עד 500 מ׳ מתחנת רכבת או רק״ל';}
  if(k==='pri'){const need=ed.filter(e=>EBUSP[e]/2>=6);if(!need.length)return 'לא נבדק: פחות מ-6 אוטובוסים בשעה';let l=0,t=0;for(const e of need){t+=EW[e];if(EBL[e])l+=EW[e];}return Math.round(l/t*100)+'% נת״צ במקטעים העמוסים';}
  return '';}
function roadBusBins(r){const nb=r.bins.length,peak=new Float32Array(nb),lane=new Uint8Array(nb);
  r.edges.forEach((e,k)=>{const b=roadBin(r,k);peak[b]=Math.max(peak[b],EBUSP[e]/2);if(EBL[e])lane[b]=1;});return{peak,lane};}
/* the drawing in the drawer, never the icon of a button that sits above it */
const illSvg=()=>[...drawerEl.querySelectorAll('svg')].find(v=>!v.closest('button'))||null;
let LASTILL=null;
function openProfile(r,fit){if(S.dview==='walk')setDrawer(false);S.prof=r;S.road=r.i;renderDrawer();LASTILL={r,sv:illSvg()};if(drawerOpen())setDrawer(false);profileCard(r);
  if(fit!==false){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const e of r.edges){x0=Math.min(x0,EMX[e]);x1=Math.max(x1,EMX[e]);y0=Math.min(y0,EMY[e]);y1=Math.max(y1,EMY[e]);}
    setTimeout(()=>{const t=fitBB([x0-120,y0-120,x1+120,y1+120],30);flyTo(t.cx,t.cy,Math.min(t.s,r.i>=0?1.2:Math.max(V.s,0.6)));},40);}dirty=true;}
function openRoad(i){openProfile(ROADS[i]);}
function openStreet(sid,e0){const r=streetProfile(sid,e0);if(r)openProfile(r);}
function setDrawer(on){if(on)renderDrawer();else if(S.dview==='walk')WALK.leave();drawerEl.classList.toggle('on',!!on);const b=$('#card .illthumb');if(b){b.setAttribute('aria-expanded',String(!!on));b.querySelector('.illcap').textContent=on?'האיור פתוח מתחת למפה · לחצו לסגירה':'איור הרחוב · לחצו להגדלה';}if(on)setSheet(0);else if(isMobile()&&SHEET===0&&S.ent)setSheet(1);dirty=true;}
function closeRoad(fromCard){S.road=-1;S.prof=null;S.cfocus=null;S.cursor=null;if(drawerOpen())setDrawer(false);dirty=true;if(!fromCard&&S.ent&&S.ent.t==='road')closeCard();}
/* ---------- the same profile for any named street, built in the browser the way the main axes are built offline:
   the stretch of that name around the clicked segment (fragments up to 350 m apart are joined), chainage along it,
   50 m bins, cross streets and rail stations ---------- */
const PROFC=new Map();
function streetProfile(sid,e0){const all=streetEdges(sid);if(!all.length)return null;
  const ck=PROFC.get(sid);if(ck)for(const r of ck)if(r.edges.includes(e0==null?all[0]:e0))return r;
  // nodes and components of this street's own edges
  const nid=new Map(),nodes=[];const ni=n=>{let k=nid.get(n);if(k==null){k=nodes.length;nid.set(n,k);nodes.push(n);}return k;};
  const par=[];const find=a=>{while(par[a]!==a){par[a]=par[par[a]];a=par[a];}return a;};
  for(const e of all){const a=ni(E[2*e]),b=ni(E[2*e+1]);while(par.length<nodes.length)par.push(par.length);const ra=find(a),rb=find(b);if(ra!==rb)par[ra]=rb;}
  const comp=new Map();for(const e of all){const c=find(nid.get(E[2*e]));if(!comp.has(c))comp.set(c,{ed:[],len:0,nd:new Set()});const q=comp.get(c);q.ed.push(e);q.len+=EW[e];q.nd.add(nid.get(E[2*e]));q.nd.add(nid.get(E[2*e+1]));}
  const start=find(nid.get(E[2*(e0==null?all[0]:e0)]));const keep=new Set([start]),bridges=[];const nx=k=>NXY[2*nodes[k]],ny=k=>NXY[2*nodes[k]+1];
  for(let changed=true;changed;){changed=false;let best=null;
    for(const[c,q] of comp){if(keep.has(c)||q.len<30)continue;for(const kc of keep)for(const a of comp.get(kc).nd)for(const b of q.nd){const d=Math.hypot(nx(a)-nx(b),ny(a)-ny(b));if(d<=350&&(!best||d<best.d))best={c,a,b,d};}}
    if(best){keep.add(best.c);bridges.push(best);changed=true;}}
  const ed=[];for(const c of keep)ed.push(...comp.get(c).ed);
  // chainage: shortest path along the street (double sweep for the two ends)
  const nn=nodes.length,adjL=Array.from({length:nn},()=>[]);for(const e of ed){const a=nid.get(E[2*e]),b=nid.get(E[2*e+1]);adjL[a].push([b,EW[e]]);adjL[b].push([a,EW[e]]);}
  for(const br of bridges){adjL[br.a].push([br.b,br.d]);adjL[br.b].push([br.a,br.d]);}
  const sp=src=>{const d=new Float64Array(nn).fill(Infinity),done=new Uint8Array(nn);d[src]=0;for(;;){let u=-1,bd=Infinity;for(let i=0;i<nn;i++)if(!done[i]&&d[i]<bd){bd=d[i];u=i;}if(u<0)break;done[u]=1;for(const[v,w] of adjL[u])if(d[u]+w<d[v])d[v]=d[u]+w;}return d;};
  const far=d=>{let k=-1,m=-1;for(let i=0;i<nn;i++)if(isFinite(d[i])&&d[i]>m){m=d[i];k=i;}return k;};
  const n0=nid.get(E[2*ed[0]]);let a_=far(sp(n0)),da=sp(a_),b_=far(da);
  let ax=nx(a_),ay=ny(a_),bx=nx(b_),by=ny(b_);const vert=Math.abs(by-ay)>=Math.abs(bx-ax);
  if((vert&&by<ay)||(!vert&&bx<ax)){[a_,b_]=[b_,a_];da=sp(a_);[ax,ay,bx,by]=[bx,by,ax,ay];}
  const pos=new Uint16Array(ed.length);let len=0;ed.forEach((e,j)=>{const p=(da[nid.get(E[2*e])]+da[nid.get(E[2*e+1])])/2;pos[j]=Math.round(isFinite(p)?p:0);len=Math.max(len,pos[j]);});
  // 50 m bins: [pos, node, shade %, businesses within 40 m, trees, bike, noise class, bus stops within 40 m]
  const nb=Math.floor(len/50)+1,bins=new Array(nb).fill(null),be=Array.from({length:nb},()=>[]);ed.forEach((e,j)=>be[Math.min(nb-1,Math.floor(pos[j]/50))].push(e));
  for(let k=0;k<nb;k++){const ee=be[k];if(!ee.length)continue;let cx=0,cy=0,wl=0,sh=0,act=0,tr=0,bk=0,no=0;
    for(const e of ee){cx+=EMX[e];cy+=EMY[e];wl+=EW[e];sh+=SH[e]*EW[e];act=Math.max(act,EACT40[e]);tr+=ETREES[e];bk=Math.max(bk,EBIKE[e]);no=Math.max(no,ENOISE[e]);}
    cx/=ee.length;cy/=ee.length;let node=E[2*ee[0]],bd=Infinity;for(const e of ee)for(const n of [E[2*e],E[2*e+1]]){const d=Math.hypot(NXY[2*n]-cx,NXY[2*n+1]-cy);if(d<bd){bd=d;node=n;}}
    let nbus=0;for(let i=0;i<NSTOP;i++)if(Math.abs(BUSSTOPS.xy[2*i]-cx)<40&&Math.abs(BUSSTOPS.xy[2*i+1]-cy)<40&&Math.hypot(BUSSTOPS.xy[2*i]-cx,BUSSTOPS.xy[2*i+1]-cy)<=40)nbus++;
    bins[k]=[k*50,node,Math.round(sh/wl),act,tr,bk,no,nbus];}
  // cross streets
  const kn=new Set();for(const e of ed){kn.add(E[2*e]);kn.add(E[2*e+1]);}const inc=new Map();
  for(const n of kn)for(let q=off[n];q<off[n+1];q++){const e=ade[q],s2=ES[e];if(s2===sid||SLEN[s2]<=200||!goodName(SNAMES[s2]))continue;if(!inc.has(s2))inc.set(s2,new Set());inc.get(s2).add(n);}
  const xs=[];for(const[s2,nds] of inc){let q=0;for(const n of nds)q+=da[nid.get(n)];xs.push([Math.round(q/nds.size),SNAMES[s2],SLEN[s2]]);}
  xs.sort((p,q)=>q[2]-p[2]);const gap=clamp(len/8,60,260),chosen=[];for(const r of xs)if(chosen.every(c=>Math.abs(r[0]-c[0])>gap))chosen.push(r);chosen.sort((p,q)=>p[0]-q[0]);
  // rail stations within 180 m
  const st=[],SP=P.rail_future;for(let i=0;i<SP.n.length;i++){let bd=Infinity,bj=-1;ed.forEach((e,j)=>{const d=Math.hypot(EMX[e]-SP.xy[2*i],EMY[e]-SP.xy[2*i+1]);if(d<bd){bd=d;bj=j;}});if(bd<180)st.push([pos[bj],SP.n[i],SP.l[i]]);}st.sort((p,q)=>p[0]-q[0]);
  const hc=new Map();for(const e of ed){const h=EHOOD[e];if(h<255)hc.set(h,(hc.get(h)||0)+EW[e]);}
  const r={i:-1,sid,name:protoDisp(sid),raw:SNAMES[sid],len:Math.max(len,1),dir:vert?'ns':'we',bins,xs:chosen.map(c=>[c[0],c[1]]),st,hoods:[...hc.entries()].sort((p,q)=>q[1]-p[1]).slice(0,4).map(([h])=>HOODS[h].name),edges:Int32Array.from(ed),pos,link:new Int32Array(0)};
  if(!PROFC.has(sid))PROFC.set(sid,[]);PROFC.get(sid).push(r);return r;}
/* per 50 m stretch of the open street, from its edges: bike path share and best quality, car-free share, one-way share */
function binAgg(r){if(r._agg)return r._agg;const nb=r.bins.length,a=Array.from({length:nb},()=>({w:0,bike:0,q:0,ped:0,ow:0,two:0}));
  r.edges.forEach((e,j)=>{const k=roadBin(r,j),o=a[k];o.w+=EW[e];if(EBK[e]){o.bike+=EW[e];o.q=Math.max(o.q,BQK[e]);if(BDK[e]===2)o.two+=EW[e];if(S.future&&FYEAR[e]&&!EBIKE[e])o.nw=Math.max(o.nw||0,FYEAR[e]);}if(EPED[e]===1)o.ped+=EW[e];if(ETYPE[e]&8)o.ow+=EW[e];});
  return r._agg=a.map(o=>o.w?{bike:o.bike/o.w>0.4,q:o.q,two:o.two>o.bike/2,ped:o.ped/o.w>0.5,ow:o.ow/o.w>0.5,nw:o.nw||0}:null);}

