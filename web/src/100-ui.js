/* ui: tooltips, hover & click, modes, legend, area panel, mobile sheet, controls, point analysis */
/* ================= tooltips ================= */
const tipEl=$('#tip'),uit=$('#uitip');
function showTip(px,py,html,dark){tipEl.innerHTML=html;tipEl.className='tip'+(dark?' dark':'');tipEl.style.display='block';const tw=tipEl.offsetWidth;tipEl.style.left=clamp(px,tw/2+6,W-tw/2-6)+'px';tipEl.style.top=Math.max(py,tipEl.offsetHeight+18)+'px';}
function hideTip(){tipEl.style.display='none';cv.style.cursor='';}
let uitT=null,uitAt=null;
function tipAt(t){clearTimeout(uitT);uitT=setTimeout(()=>{if(!t.isConnected)return;uit.textContent=t.dataset.tip;uit.style.display='block';const r=t.getBoundingClientRect(),w=uit.offsetWidth,h=uit.offsetHeight;let x=r.left+r.width/2-w/2;x=clamp(x,8,window.innerWidth-w-8);let y=r.bottom+8;if(y+h>window.innerHeight-6)y=r.top-h-8;uit.style.left=x+'px';uit.style.top=y+'px';},260);}
/* a press closes the explanation, and it stays closed until the mouse moves on: it would cover what the press has just opened */
document.addEventListener('pointerdown',e=>{clearTimeout(uitT);uit.style.display='none';uitAt={x:e.clientX,y:e.clientY};},true);
document.addEventListener('pointerover',e=>{if(e.pointerType&&e.pointerType!=='mouse')return;if(uitAt){if(Math.hypot(e.clientX-uitAt.x,e.clientY-uitAt.y)<6)return;uitAt=null;}const t=e.target.closest&&e.target.closest('[data-tip]');if(!t){clearTimeout(uitT);uit.style.display='none';return;}tipAt(t);});
/* by keyboard the focus does what the mouse does */
document.addEventListener('focusin',e=>{const t=e.target.closest&&e.target.closest('[data-tip]');let kb=false;try{kb=e.target.matches(':focus-visible');}catch(x){}if(t&&kb)tipAt(t);});
document.addEventListener('focusout',()=>{clearTimeout(uitT);uit.style.display='none';});
document.addEventListener('pointerout',e=>{const t=e.target.closest&&e.target.closest('[data-tip]');if(t&&!t.contains(e.relatedTarget)){clearTimeout(uitT);uit.style.display='none';}});
document.addEventListener('scroll',()=>{uit.style.display='none';},true);

/* ================= hover & click on the map ================= */
function buildNear(x,y,R){let p=0,u=0,c=0;for(const r of PERM.rows)if(Math.hypot(r[0]-x,r[1]-y)<=R){p++;u+=r[3]||0;}for(const o of CONSTR)if(Math.hypot(o.x-x,o.y-y)<=R)c++;return{p,u,c};}
function streetTip(e){const nm=streetName(e),m=S.mode;let h='<b>'+esc(nm)+'</b>';
  if(m==='bus'){h+='<div class="k"><span>אוטובוסים בשעת שיא</span><span>'+Math.round(EBUSP[e]/2)+'</span><span>נת״צ</span><span>'+(EBL[e]?'יש':'אין')+'</span>'+(obOK(e)?'<span>מהירות בפועל</span><span>'+OBV[e]+' קמ״ש</span><span>מתחת ל-10 קמ״ש</span><span>'+OBC[e]+'% מהזמן</span>':'')+'</div><small>לחצו לראות את הקווים שעוברים כאן</small>';return h;}
  if(m==='walk'&&!S.access){const d=S.svc==='basket'?BASKET:D[S.svc];return h+'<small>'+fmtMin((d[E[2*e]]+d[E[2*e+1]])/160)+' '+(S.svc==='basket'?'עד שכל 7 הצרכים בהישג יד':'ל'+CAT[S.svc].one)+'</small>';}
  if(m==='walk'&&S.wnet){const v=LS.walk[e];return h+'<small>ציון הליכה '+(v===v?Math.round(v*100):'—')+(EN_W[e]>=0?' · בתוך סביבת הליכה':' · מחוץ לסביבות ההליכה')+'</small>';}
  if(m==='walk')return h+'<small>'+(EPED[e]===1?'רחוב הולכי רגל':EPED[e]===2?'סגירה חלקית לרכב'+(CLOSED.row(e)?': '+CLOSED.row(e).w:''):'אין נתון על רוחב מדרכה, הנמכות או שיפוע')+'</small>';
  if(m==='rail'){const d=S.future?D.rail_future:D.rail_now;return h+'<small>'+fmtMin((d[E[2*e]]+d[E[2*e+1]])/160)+' הליכה לתחנה הקרובה</small>';}
  if(m==='bike'&&S.bscore&&!S.bnet){const v=LS.bike[e];return h+'<small>ציון אופניים '+(v===v?Math.round(v*100):'—')+(S.future||S.scen?dlt(v,LST.bike[e]):'')+' · '+((S.scen?EBK:EBIKE)[e]?'יש שביל':'אין שביל'+(CFW&&CFW[e]>0?' · נגד הכיוון: '+['','אפשרי','גבולי','צר מדי','לא נמדד'][CFW[e]]:''))+'</small>';}
  if(m==='bike')return h+'<small>'+(EBIKE[e]?'יש שביל אופניים ברחוב':'אין שביל · הקרוב '+nice((NBIKE[E[2*e]]+NBIKE[E[2*e+1]])/2)+' מ׳')+'</small>';
  if(m==='shade')return h+'<small>'+SH[e]+'% מהמקטע מוצל · '+ETREES[e]+' עצים עד 15 מ׳</small>';
  if(m==='car')return h+'<small>'+compText('noise',e)+'</small>';
  if(m==='build'){const q=buildNear(EMX[e],EMY[e],100);return h+'<small>עד 100 מ׳: '+q.c+' אתרי בנייה · '+q.p+' בקשות והיתרים · '+nice(q.u)+' יח״ד</small>';}
  const cs=S.lens?lensComps(S.lens):LENSES;return h+'<div class="ck">'+cs.map(c=>{const v=S.lens?CF[c.k][e]:LS[c.k][e];return '<span style="background:'+(v===v?colRG(v):'#d8d3c8')+'">'+(v!==v?'·':Math.round(v*100))+'</span><em>'+c.label+(S.future||S.scen?dlt(v,S.lens?CFT[c.k][e]:LST[c.k][e]):'')+'</em><i>'+(S.lens?compText(c.k,e):'')+'</i>';}).join('')+'</div>';}
/* close up, where the arrows show, a hover also says the direction in words, or that it is not known */
const dirLine=e=>{const t=V.s>=DIR_Z?dirText(e):'';return t?'<small>'+t+'</small>':'';};
const roadOn=()=>!S.origin&&!macro()&&['score','walk','shade','car','bike'].includes(S.mode);
function setHover(h){const a=S.hover,same=a&&h&&a.e===h.e&&a.road===h.road&&a.street===h.street&&a.way===h.way&&a.path===h.path&&(a.hood&&a.hood.i)===(h.hood&&h.hood.i);if(!same){S.hover=h;dirty=true;}}
/* in the view with every proposal, what does not exist yet says so */
function hoverAt(px,py){hoverAt0(px,py);if(!S.scen||S.origin)return;const n=SCN.newAt(wx(px),wy(py));if(!n)return;const t='<small>'+n+' · הצעה, עוד לא קיים</small>';
  showTip(px,py,(tipEl.style.display==='block'?tipEl.innerHTML:'')+t,tipEl.style.display==='block'&&tipEl.classList.contains('dark'));}
function hoverAt0(px,py){const hit=hitTest(px,py);
  if(hit){const[t,s]=hitLabel(hit);setHover(hit.t==='hood'?{hood:HOODS[hit.i]}:hit.t==='way'?{way:hit.i}:hit.t==='path'?{path:hit.i}:null);showTip(px,py,'<b>'+esc(t)+'</b>'+(s?'<small>'+s+'</small>':''),false);cv.style.cursor='pointer';return;}
  const x=wx(px),y=wy(py);
  const hoodTip=()=>{const hd=hoodAt(x,y);setHover(hd?{hood:hd}:null);if(hd){showTip(px,py,'<b>'+esc(hd.name)+'</b><small>לחצו כדי להתמקד בשכונה</small>',false);cv.style.cursor='pointer';}else hideTip();};
  if(S.origin){const nn=nearestNode(x,y,Math.max(25,14/V.s));if(nn){const t=S.odist[nn.n]/80;showTip(px,py,'<b>'+(t<=20?fmtMin(t):'יותר מ-20 דק׳')+' הליכה מהנקודה שבחרתם</b><small>לחצו כדי להזיז את הנקודה לכאן</small>',false);}else hideTip();return;}
  if(macro()&&!S.inspect)return hoodTip();
  {const lk=hitLinkEdge(x,y);if(lk){const[t,s2]=labelInterventions(lk.t,lk.i)||[];if(t){showTip(px,py,'<b>'+esc(t)+'</b><small>'+s2+'</small>',false);cv.style.cursor='pointer';return;}}}
  const e=nearestEdgeAt(x,y,Math.max(10,9/V.s));
  if(e>=0&&S.inspect){setHover({e});showTip(px,py,streetTip(e)+dirLine(e),true);cv.style.cursor='pointer';return;}
  if(e>=0&&S.mode==='bus'&&EBUSP[e]>0){setHover({e});showTip(px,py,streetTip(e)+dirLine(e),false);cv.style.cursor='pointer';return;}
  if(e>=0&&ZB()>=2&&roadOn()&&EROAD[e]<0){const sid=ES[e],nm=SNAMES[sid];if(goodName(nm)){setHover({street:sid});showTip(px,py,'<b>'+esc(nm)+'</b>'+dirLine(e)+'<small>לחצו לפרופיל הרחוב</small>',false);cv.style.cursor='pointer';return;}}
  if(e>=0&&roadOn()&&EROAD[e]>=0){const r=ROADS[EROAD[e]];setHover({road:r.i});showTip(px,py,'<b>'+esc(r.name)+'</b>'+dirLine(e)+'<small>ציר ראשי · '+(r.len/1000).toFixed(1)+' ק״מ · לחצו לפרופיל הרחוב</small>',false);cv.style.cursor='pointer';return;}
  if(ZB()<=1&&!S.inspect)return hoodTip();
  setHover(null);hideTip();}
function pickHood(i){if(S.origin)clearOrigin();else if($('#card').innerHTML)closeCard(true);selectHood(i,true);}
/* a click always replaces whatever card is open: no need to close it first */
function clickAt(px,py){{const h=STRONG.hit(px,py);if(h){openEntity(h);return;}}if(TAPS.tap(px,py))return;const hit=hitTest(px,py),held=STRONG.holds();if(hit){if(!(held&&hit.t==='hood'))openEntity(hit);return;}const x=wx(px),y=wy(py);
  if(S.origin){const nn=nearestNode(x,y,Math.max(25,14/V.s));if(nn)setOrigin(x,y,null,nn.n,nn.d);return;}
  if(macro()&&!S.inspect){const h=hoodAt(x,y);if(h&&!held)pickHood(h.i);return;}
  const e=nearestEdgeAt(x,y,Math.max(10,9/V.s));
  if(e>=0){if(S.inspect||(S.mode==='bus'&&EBUSP[e]>0)){segmentCard(e);return;}
    if(roadOn()&&(EROAD[e]>=0||ZB()>=2&&goodName(SNAMES[ES[e]]))){openStreetAt(e);return;}}
  if(ZB()<=1&&!S.inspect&&!held){const h=hoodAt(x,y);if(h)pickHood(h.i);}}

/* ================= modes ================= */
const PROTO_LENSES=[[null,'משולב','הרחוב עצמו ומה שמגיעים אליו ברגל'],['walk','הליכה','נוח ובטוח ללכת כאן?'],['bike','אופניים','הרשת רציפה ובטוחה?'],['transit','תחבורה ציבורית','כמה מהר ותכוף?']];
const PROTO_SUB={walk:[['walk','דקות לצרכים ומסלולים'],['shade','צל עצים'],['car','חניונים ותנועה']],bike:[['bike','שבילים לפי איכות']],transit:[['bus','אוטובוסים ומהירות'],['rail','רכבת ורק״ל']]};
function protoSubSync(){const el=$('#sublayers');if(!el)return;const L=PROTO_SUB[S.lens]||[];
  if(!L.length){el.innerHTML='';el.hidden=true;return;}el.hidden=false;
  el.innerHTML='<span class="sl-t">שכבות בעדשה</span>'+L.map(([k,l])=>'<button data-sm="'+k+'" aria-pressed="'+(S.mode===k)+'">'+l+'</button>').join('');
  el.querySelectorAll('button[data-sm]').forEach(bt=>bt.onclick=()=>{const k=bt.dataset.sm;NAV.m0=null;setMode(S.mode===k?'score':k,true);protoLensSync();cardLens();});}
function protoLensSync(){if(typeof STRT!=='undefined')STRT.sync();$$('#modes button[data-l]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.l||null)===S.lens)));protoSubSync();}
function buildModeBar(){$('#modes').innerHTML='<div class="lensbar" role="group" aria-label="עדשה">'+PROTO_LENSES.map(([k,l,t])=>'<button data-l="'+(k||'')+'" aria-pressed="'+(S.lens===k)+'" data-tip="'+esc(t)+'">'+l+'</button>').join('')+'</div>'+
    '<div id="yr" class="yr" role="group" aria-label="מתי"><button data-y="0" aria-pressed="'+(YK()===0)+'" data-tip="המצב היום">היום</button><button data-y="1" aria-pressed="'+(!!S.future)+'" data-tip="אותה מפה בעוד חמש שנים: רק מה שבביצוע או בתכנית העבודה, עם מועד ומקור. הקו הסגול והירוק, שבילי אופניים ובנייה מאושרת"><span class="yr-l">עוד 5 שנים · </span>2031</button><button data-y="2" aria-pressed="'+!!S.scen+'" data-tip="העיר אם כל ההצעות של האתר היו מבוצעות. אומדן"><span class="y-all">עם כל </span>ההצעות</button></div>';
  $$('#modes button[data-l]').forEach(b=>b.onclick=()=>{const k=b.dataset.l||null;NAV.m0=null;if(S.mode!=='score')setMode('score',true);if(S.lens!==k)setLens(k);protoLensSync();cardLens();renderPanel();updateHint();});protoSubSync();$$('#yr button').forEach(b=>b.onclick=()=>{const y=+b.dataset.y;if(y===2){if(S.scen)SCN.showCard();else SCN.on();}else if(y===0&&S.scen)SCN.off();else setFuture(y===1);});}
function setMode(k,keepCard){if(!keepCard)NAV.m0=null;if(S.origin)clearOrigin(true);S.mode=k;if(!keepCard&&$('#card').innerHTML)closeCard(true);if(!keepCard){S.selRoutes=null;S.routeFocus=-1;}
  recolor();updateLegend();if($('#panel').dataset.tab!=='sel')setTab('area');else renderPanel();updateHint();}
function updateHint(){tabNames();const m=$('#hint');let t='';
  if(S.arg);
  else if(S.origin)t='זמני הליכה מהנקודה שבחרתם. לחיצה במקום אחר מזיזה אותה. <button class="linkish" id="h-clr">חזרה</button>';
  else if(S.inspect)t='העכבר מעל רחוב מראה את נתוני המקטע, ולחיצה פותחת כרטיס';
  else if(S.mode==='bus')t=V.s<0.42?'התקרבו כדי לראות תחנות. לחצו על רחוב כדי לראות אילו קווים עוברים בו.':'לחצו על תחנה או על רחוב כדי לראות את הקווים.';
  else if(S.mode==='rail')t='לחצו על תחנה לטווח ההליכה, לתדירות ולקישוריות.';
  else if(ZB()===0&&S.mode==='car')t='בתצוגת העיר מוצגים רק החניונים הפתוחים, בקנה מידה. התקרבו כדי לראות את שאר החניונים.';
  else if(ZB()===0&&S.mode==='walk'&&S.access)t='התקרבו כדי לראות את המקומות הנגישים.';
  else if(macro())t=S.selHood<0&&!S.arg?'לחצו על שכונה כדי להתמקד בה':'';
  else if(S.mode==='shade'&&ZB()<2)t='התקרבו לשכונה כדי לראות את כתמי הצל של העצים.';

  if(m.dataset.t!==t){m.innerHTML=t;m.dataset.t=t;m.hidden=!t;const b=$('#h-clr');if(b)b.onclick=()=>{clearOrigin();};m.classList.remove('gone');clearTimeout(hintT);if(!S.origin)hintT=setTimeout(()=>m.classList.add('gone'),6000);}}
let hintT=null;

/* ================= legend: one small fixed key ================= */
function updateLegend(){const L=$('#legend'),k=streetKind();let h='';
  if(!S.arg&&typeof STRONG!=='undefined'){const g=STRONG.legend();if(g){L.style.display='';L.classList.remove('more');L.innerHTML=g;return;}}
  /* while a claim is on the map the key explains the claim, or steps aside */
  const fxo=S.arg?null:openFix(),fxl=fxo?FIX.leg(fxo):null;
  if(S.arg||fxl){const g=fxl||S.arg.leg;L.style.display=g?'':'none';L.classList.remove('more');L.innerHTML=g?'<div class="lg-a">'+g.map(([q,l])=>q==='h'?'<b>'+esc(l)+'</b>':q==='ramp'?'<div class="lg-bar" style="background:linear-gradient(to left,'+[0,.2,.4,.55,.7,.85,1].map(colRG).join(',')+')"></div><div class="lg-t"><span>'+l[0]+'</span><span>'+l[1]+'</span></div>':'<span><i '+(q==='ring'?'class="rg"':'style="background:'+(q==='#121212'?'linear-gradient(to left,'+colRG(.2)+','+colRG(.9)+')':q)+'"')+'></i>'+esc(l)+'</span>').join('')+'</div>':'';return;}L.style.display='';
  const grad=f=>'<div class="lg-bar" style="background:linear-gradient(to left,'+[0,.2,.4,.55,.7,.85,1].map(f).join(',')+')"></div>';
  const RGk=(a,b,c)=>grad(colRG)+'<div class="lg-t"><span>'+a+'</span><span>'+b+'</span><span>'+c+'</span></div>';
  const MINk=(t)=>'<b>'+t+'</b>'+grad(t=>colMin(t*20))+'<div class="lg-t"><span>0 דק׳</span><span>10</span><span>20+</span></div>';
  if(k==='iso')h=MINk('דקות הליכה מהכתובת');
  else if(k==='delta')h='<b data-tip="ההפרש בין הציון בעוד חמש שנים לציון היום, רק במקטעים שמשתפרים ב-'+DIMP+' נקודות ומעלה">כמה הרחוב ישתפר עד 2031</b>'+grad(f=>DELTA_COL(f))+'<div class="lg-t"><span>+'+DIMP+'</span><span>+15</span><span>+30</span></div>';
  else if(k==='score'&&S.showCand&&!S.scen&&S.lens&&!S.origin&&!S.ent&&!S.prof)h='<b>ציון '+lensName()+(S.future?' ב-2031':S.scen?' עם כל ההצעות':'')+', מול תקן</b>'+RGk('0','50','100')+'<div class="lg-k"><span><i style="background:'+CAND_COL+';border-radius:'+(S.lens==='walk'?'50%':'1px')+'"></i>'+({walk:'מעבר חצייה מוצע',bike:'חוליה חסרה',transit:'הצעה לנת״צ'})[S.lens]+'</span>'+((S.lens==='bike'&&S.showNbr)||(S.lens==='walk'&&S.showNwk)?'<span><i style="background:repeating-linear-gradient(90deg,'+CAND_COL+' 0 3px,transparent 3px 6px)"></i>'+(S.lens==='bike'?'חיבור שכונה לאופניים':'חיבור שכונה להליכה')+'</span>':'')+'</div>'+FUTK();
  else if(k==='score')h='<b data-tip="'+(S.lens?esc(LENS[S.lens].tip):'הרחוב עצמו ומה שמגיעים אליו ברגל.')+' הציון נמדד מול תקן קבוע, לא יחסית לעיר.">ציון '+lensName()+(S.future?' ב-2031':S.scen?' עם כל ההצעות':'')+', מול תקן</b>'+RGk('0','50','100')+FUTK();
  else if(k==='walk')h=MINk('הליכה '+(S.svc==='basket'?'לכל 7 הצרכים':'ל'+esc(CAT[S.svc].one)));
  else if(k==='railiso')h=MINk('הליכה לתחנת רכבת או רק״ל');
  else if(k==='shade')h='<b>אחוז מהמקטע בצל עצים</b>'+RGk('0','30%','60%+');
  else if(k==='noise')h='<b data-tip="רעש התנועה המחושב על המדרכה ביום, לפי ספירות תנועה 2015–2026">תנועת רכב (רעש על המדרכה)</b>'+RGk(LRI('75+ dB'),'65','שקט');
  else if(k==='pspace')h='<b>מקומות חניה ציבוריים עד 400 מ׳</b>'+grad(colNeu)+'<div class="lg-t"><span>0</span><span>50</span><span>3,000+</span></div>';
  const keys=a=>'<div class="lg-k">'+a.map(([c,t,sq])=>'<span><i style="background:'+c+(sq?';border-radius:1px':'')+'"></i>'+t+'</span>').join('')+'</div>';
  if(S.origin){}
  else if(S.mode==='bus')h=(S.busSpeed&&OB?'<b data-tip="מהירות ממוצעת בפועל, כולל עצירות בתחנות וברמזורים. רוחב הקו = מספר האוטובוסים">מהירות אוטובוסים בפועל, 7–9</b>'+grad(colRG)+'<div class="lg-t"><span>5 קמ״ש</span><span>15</span><span>25+</span></div>':'<b>אוטובוסים בשעה, בשעת שיא</b><div class="lg-w">'+[[5,1],[20,1.6],[45,2.6],[80,3.6],[130,4.8]].map(([v,w])=>'<span><i style="height:'+(w*1.6)+'px;background:#77746c"></i>'+v+'</span>').join('')+'</div>'+(BUSNET&&BUSNET.on()?'<div class="lg-k"><span><i class="ln" style="border-color:#2b2a27;border-top-style:dashed"></i>ציר עמוס בלי נת״צ</span></div>':''))+keys([[TOK.ill.yel,'נת״צ']].concat(CAND.length&&S.showCand&&!S.scen?[['#57534e','הצעה לנת״צ']]:[]));
  else if(S.mode==='rail')h=(S.railIso?h:'<b>קווי מסילה</b>')+keys([['#d1253a','הקו האדום'],['#8d8980','רכבת ישראל'],['#7c4ea6','הקו הסגול'+(S.future?'':' (בביצוע)')],['#24995a','הקו הירוק'+(S.future?'':' (בביצוע)')]]);
  else if(netOn())h=netLegend();
  else if(S.mode==='bike'&&S.bscore)h='<b data-tip="'+esc(LENS.bike.tip)+' ברחוב בלי שביל הרחוב עצמו שווה עד 55, ועוד עד 10 על נוחות. חד-סטרי שאפשר לרכוב בו נגד הכיוון שווה כמו רחוב שקט דו-סטרי.">ציון אופניים'+(S.future?' ב-2031':S.scen?' עם כל ההצעות':'')+', מול תקן</b>'+RGk('0','50','100')+keys([].concat(S.showCand&&!S.scen?[[CAND_COL,'חוליה חסרה']]:[]).concat(S.showNbr&&!S.scen?[['repeating-linear-gradient(90deg,'+CAND_COL+' 0 3px,transparent 3px 6px)','חיבור שכונה לאופניים']]:[]));
  else if(S.mode==='bike')h=netLegend()+keys([].concat(S.showCand&&!S.scen?[[CAND_COL,'חוליה חסרה']]:[]).concat(S.showNbr&&!S.scen?[['repeating-linear-gradient(90deg,'+CAND_COL+' 0 3px,transparent 3px 6px)','חיבור שכונה לאופניים']]:[]));
  else if(S.mode==='car')h+=keys([['#121212','חניון לא מקורה, בקנה מידה',1],['#8d8980','מקורה או תת-קרקעי',1],['#77746c','אחוזות החוף ותושבים']]);
  else if(S.mode==='walk'&&S.access)h=keys([['#1f8a4c','רחוב הולכי רגל'],['#121212','שירותים עם תא נכים',1],['#121212','גן משחקים נגיש'],['#5f9c4f','גינה נגישה'],['#8d8980','חוף נגיש']]);
  else if(S.mode==='build')h=keys([['#121212','אתר בנייה'],[PSTG_COL[0],PERM.stages[0]],[PSTG_COL[1],PERM.stages[1]],[PSTG_COL[2],PERM.stages[2]],['#a8a49a','תכנית בתכנון']]);
  h+=connLegend();if(WAYS&&!netOn())h+=WAYS.legend();
  if(h)h+='<button type="button" class="lg-m" data-how="'+(k==='score'?'ציון הרחוב':'')+'">איך זה חושב</button>';
  L.innerHTML=h;L.style.display=h?'block':'none';
  /* on a phone the legend shows its scale only; a tap opens the rest */
  L.classList.toggle('more',[...L.children].some(e=>!e.matches('b,.lg-bar,.lg-t')));if(!L.dataset.tap){L.dataset.tap=1;L.addEventListener('click',()=>{if(innerWidth<=640){L.classList.toggle('open');legendMoved();}});}legendMoved();}
/* map labels keep out from under the legend, so a legend that changes size redraws them */
function legendMoved(){const L=$('#legend');const z=L.offsetWidth+'x'+L.offsetHeight;if(z!==L.dataset.sz){L.dataset.sz=z;VER++;dirty=true;}}

/* ================= area statistics (what is on screen, or the chosen neighbourhood) ================= */
let AREA=null,vpTimer=null,vpKey='';
function scheduleVP(){clearTimeout(vpTimer);vpTimer=setTimeout(()=>{if(S.arg&&/^city/.test(S.arg.key||'')&&S.selHood<0)return;const k=S.selHood>=0?'h'+S.selHood:[V.cx,V.cy,V.s,V.tk].map(v=>v.toFixed(1)).join(',');if(k===vpKey&&AREA)return;vpKey=k;computeArea();const t=$('#panel').dataset.tab;if(t==='area')renderPanel();else if(t==='layers')renderLayers();updateHint();},140);}
function inArea(){if(S.selHood<0&&S.arg&&/^city/.test(S.arg.key||''))return()=>true;if(S.selHood>=0){const h=S.selHood;return(x,y,e)=>e!=null?EHOOD[e]===h:(()=>{const hh=hoodAt(x,y);return hh&&hh.i===h;})();}const[x0,y0,x1,y1]=viewRect(0);return(x,y)=>x>=x0&&x<=x1&&y>=y0&&y<=y1;}
function computeArea(){const f=inArea(),ed=[];let len=0;for(let e=0;e<M;e++){if(f(EMX[e],EMY[e],e)){ed.push(e);len+=EW[e];}}
  const ad=[];let pop=0;if(S.selHood>=0){for(const j of hoodIdx[S.selHood]){ad.push(j);pop+=APOP[j];}}else for(let j=0;j<NA;j++){if(f(AXY[2*j],AXY[2*j+1])){ad.push(j);pop+=APOP[j];}}
  const hc=new Map();for(const e of ed){const h=EHOOD[e];if(h<255)hc.set(h,(hc.get(h)||0)+EW[e]);}
  const hoods=[...hc.entries()].sort((a,b)=>b[1]-a[1]).filter(([h,l])=>l>len*0.12).map(([h])=>HOODS[h].name);
  AREA={ed:Int32Array.from(ed),len,ad:Int32Array.from(ad),pop,hoods,f};}
let FITS=0.06;
let CITY=null;
function cityRef(){const all=Int32Array.from({length:M},(_,i)=>i);CITY={all,comp:{},lens:{}};for(const c of COMP)CITY.comp[c.k]=meanN(all,e=>CF[c.k][e]);for(const k of ['score','walk','bike','transit'])CITY.lens[k]=meanN(all,e=>LS[k][e]);}
/* a large part of the city, where no neighbourhood stands out: the side of the Yarkon, or of the railway park, that most of its streets are on */
function partOfCity(){let n=0,m=0,z=0;for(const e of AREA.ed){const y=EMY[e];if(y>1500)n+=EW[e];else if(y>-2300)m+=EW[e];else z+=EW[e];}const t=n+m+z||1;return n/t>.6?'צפון העיר':m/t>.6?'מרכז העיר':z/t>.6?'דרום העיר ויפו':'חלק גדול מהעיר';}
/* the whole city is on screen, or a claim about the whole city is being shown */
const cityView=()=>S.selHood<0&&(V.s<=FITS*1.2||!!(S.arg&&/^city/.test(S.arg.key||'')));
function areaTitle(){if(S.selHood>=0)return '<div class="ctx'+(HOODS[S.selHood].name.length<=12?' hx':'')+'"><div><span class="k">שכונה</span><h3>'+esc(HOODS[S.selHood].name)+'</h3><small class="num">'+(HPOP[S.selHood]>=1||S.future&&LHOODS[S.selHood]&&LHOODS[S.selHood].pop_f>=1?nice(HPOP[S.selHood])+' תושבים'+(S.future&&LHOODS[S.selHood]?dlt(LHOODS[S.selHood].pop_f,LHOODS[S.selHood].pop,1):''):'כמעט בלי תושבים')+' · '+(AREA.len/1000).toFixed(0)+' ק״מ רחובות</small></div><button class="x" id="hood-x" data-tip="חזרה למבט על האזור שבמפה">×</button></div>';
  const city=cityView();return '<div class="ctx'+(city?' hx':'')+'"><div><span class="k" data-tip="כל הנתונים בפאנל מחושבים רק לרחובות ולמקומות שנראים כרגע במפה. הזיזו או התקרבו כדי לשנות">'+(city?'כל העיר':'באזור שעל המסך')+'</span><h3>'+(city?'תל אביב-יפו':esc(AREA.hoods.slice(0,2).join(' · ')||partOfCity())+(AREA.hoods.length>2?'<small class="more"> ועוד '+(AREA.hoods.length-2)+'</small>':''))+'</h3><small class="num">'+nice(Math.round(AREA.pop/100)*100)+' תושבים'+(S.future?dlt(Math.round((AREA.pop+areaUnits()*FUT.hh)/100)*100,Math.round(AREA.pop/100)*100,1):'')+' · '+(AREA.len/1000).toFixed(AREA.len<10000?1:0)+' ק״מ רחובות</small></div></div>';}

/* ---------- streets ranked in the area ---------- */
function streetRank(ed,valFn,minLen){const m=new Map();for(const e of ed){const s=ES[e],nm=SNAMES[s];if(!goodName(nm))continue;let o=m.get(s);if(!o){o={s,nm,len:0,v:0,e,el:0};m.set(s,o);}o.len+=EW[e];o.v+=valFn(e)*EW[e];if(EW[e]>o.el){o.el=EW[e];o.e=e;}}
  return [...m.values()].filter(o=>o.len>=(minLen||120)).map(o=>({...o,v:o.v/o.len}));}
function streetRows(list,fmtV,colFn){return '<div class="srank">'+list.map(o=>'<button data-e="'+o.e+'" data-s="'+o.s+'" class="rb" style="--v:'+(100*clamp(o.v,0,1)).toFixed(0)+'%;--c:'+colFn(o)+'"><i style="background:'+colFn(o)+'"></i><span>'+esc(protoDisp(o.s))+'</span><b class="num">'+fmtV(o)+'</b></button>').join('')+'</div>';}
/* the full lists live in their own tab (RANKS); from here they open for this area alone, or as the index of all of them */
function bindStreetList(mb){mb.querySelectorAll('[data-slist]').forEach(b=>b.onclick=()=>{if(b.dataset.slist==='all'){RANKS.index();setTab('lists');return;}const hd=S.selHood,city=hd<0&&cityView();
  RANKS.open(S.lens||'all',b.dataset.slist==='worst'?1:0,city?null:{key:hd>=0?'h'+hd:[V.cx,V.cy,V.s].map(v=>v.toFixed(2)).join(),name:hd>=0?HOODS[hd].name:(AREA.hoods.slice(0,2).join(' · ')||'האזור שעל המסך'),ed:Array.from(AREA.ed),mL:+b.dataset.ml});});}
function bindStreetRows(root){root.querySelectorAll('.srank button[data-s]').forEach(b=>b.onclick=()=>openStreetAt(+b.dataset.e));}

/* ================= panel: three tabs (area · selected · layers) ================= */
/* the first two tabs say what is in them: the city, the area on screen or the neighbourhood; and the street, station or place that was chosen. With nothing chosen the second one is not there */
const ENT_TAB={vs:'השוואה',road:'הרחוב',path:'השביל',seg:'הרחוב',station:'התחנה',stop:'התחנה',lot:'החניון',ahz:'החניון',fix:'ההצעה',cand:'ההצעה',bcand:'ההצעה',xcand:'ההצעה',nbcand:'ההצעה',nwcand:'ההצעה',gate:'המעבר',gchain:'הרצף',way:'הדרך',scn:'ההצעות',constr:'הבנייה',permits:'הבנייה',taba:'התוכנית'};
function tabNames(){const a=$('#ptabs [data-tab="area"]'),s=$('#ptabs [data-tab="sel"]'),has=!!$('#card').firstElementChild,ta=S.selHood>=0?'השכונה':macro()?'העיר':'באזור',ts=S.ent&&ENT_TAB[S.ent.t]||'המקום';if(a.textContent!==ta)a.textContent=ta;if(s.textContent!==ts)s.textContent=ts;s.hidden=!has;}
/* the folded head of the open card: its name, one sentence about the place and the ×. It takes over when the full head scrolls away.
   pinTop is the height of all that stays at the top of the panel; on a phone the search scrolls away to leave room for it */
function pinTop(){const s=$('.srch');const c=s&&getComputedStyle(s);return(c&&c.position==='sticky'&&c.display!=='none'?s.offsetHeight||68:0)+72;}
{const bar=$('#cbar'),box=$('#pbody'),pan=$('#panel');if(bar&&box&&pan){let hd=null,cl=null,q=0;const bx=bar.querySelector('.x');
  const root=()=>{const t=pan.dataset.tab;return t==='area'?$('#mbody'):t==='sel'?$('#card'):t==='lists'?$('#rkbody'):null;};
  const plain=el=>{if(!el)return '';const c=el.cloneNode(true);c.querySelectorAll('.fb-lk,.dl,button').forEach(n=>n.remove());return c.textContent.replace(/\s+/g,' ').trim();};
  const line=r=>{const t=plain(r.querySelector('.hp-lead .k1,.verdict,.pl-lead')),m=/^[\s\S]*?[.!?](?=\s|$)/.exec(t),s=m?m[0]:t;return s&&!/\?$/.test(s)?s:plain(r.querySelector('.axb-t'))||plain(hd.querySelector('.sub,small.num'));};
  const place=()=>{q=0;let on=false;if(hd&&hd.isConnected&&box.scrollTop>0)on=hd.getBoundingClientRect().bottom<=box.getBoundingClientRect().top+pinTop();bar.classList.toggle('on',on);};
  const fill=()=>{const r=root();box.style.setProperty('--pin',pinTop()+'px');hd=r?r.querySelector('.ch,.ctx'):null;if(hd){cl=hd.querySelector('.x')||r.querySelector('#rk-back');bar.querySelector('b').textContent=plain(hd.querySelector('h3'));bar.querySelector('p').textContent=line(r);const ak=hd.dataset.art||'',am=bar.querySelector('.cb-m');if(am.dataset.k!==ak){am.dataset.k=ak;am.hidden=!ak;am.innerHTML=ak?(PH[ak]?phMark(PH[ak]):ART.mark(ak)):'';am.classList.toggle('isph',!!(ak&&PH[ak]));}
    {const sc=bar.querySelector('.cb-sc'),t=r.querySelector('.sx:not(.sur) .sx-t'),show=!!t&&!t.closest('section[hidden]');sc.hidden=!show;if(show){sc.textContent=t.querySelector('b').textContent;sc.setAttribute('style',t.getAttribute('style'));}}bx.hidden=!cl;const g=hd.style.getPropertyValue('--g');if(g)bar.style.setProperty('--g',g);else bar.style.removeProperty('--g');}place();tabNames();};
  bx.onclick=()=>{if(cl)cl.click();};
  box.addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(place);},{passive:true});addEventListener('resize',fill);
  const mo=new MutationObserver(fill);for(const el of [$('#mbody'),$('#card'),$('#rkbody')])if(el)mo.observe(el,{childList:true});mo.observe(pan,{attributes:true,attributeFilter:['data-tab']});fill();}}
const TABTOP={};
function setTab(t){const P_=$('#panel'),B_=$('#pbody'),was=P_.dataset.tab;if(t==='sel'&&!$('#card').firstElementChild)t='area';if(was!==t){TABTOP[was]=B_.scrollTop;}P_.dataset.tab=t;$$('#ptabs button').forEach(b=>{b.setAttribute('aria-selected',b.dataset.tab===t);});
  if(t==='area')renderPanel();if(t==='layers')renderLayers();if(LISTTAB&&(t==='lists'||was==='lists'))LISTTAB(t);if(was!==t&&t!=='sel')keepTop(TABTOP[t]||0);tabNames();}
let LISTTAB=null;/* set by RANKS */
$$('#ptabs button').forEach(b=>b.onclick=()=>{setTab(b.dataset.tab);if(sheetLevel()===0)setSheet(1);});
/* the arrow keys move between the tabs, to the left is forward */
$('#ptabs').addEventListener('keydown',ev=>{const d={ArrowLeft:1,ArrowRight:-1}[ev.key];if(!d)return;const L=[...$$('#ptabs button')].filter(b=>!b.hidden&&getComputedStyle(b).display!=='none'&&b.dataset.tab),i=L.indexOf(document.activeElement);if(i<0)return;ev.preventDefault();const b=L[(i+d+L.length)%L.length];b.focus();b.click();});
const tog=(id,on,label,tip)=>'<label class="sw" data-tip="'+esc(tip)+'"><input type="checkbox" id="'+id+'"'+(on?' checked':'')+'><span>'+label+'</span></label>';
/* the skyline above a neighbourhood's profile and the city's, from the same figures as the card */
function skyOf(h){const S_=HP.stats(),a=h>=0?S_[h]:null,t=S_.filter(q=>q.pop>=2000),m=k=>t.reduce((s,q)=>s+q[k]*q.pop,0)/t.reduce((s,q)=>s+q.pop,0),q=a||{dens:m('dens'),shade:m('shade'),act:m('act'),loud:m('loud')};
  const sea=!a||HOODS[h].rings.some(r=>{for(let i=0;i<r.length;i+=2)for(let k=0;k<BL.sea.n;k++)if(inRing(BL.sea.xy.subarray(BL.sea.st[k],BL.sea.st[k+1]),r[i]-120,r[i+1]))return true;return false;});return GROUND.skyline({dens:q.dens,shade:q.shade,act:q.act,loud:q.loud,sea,seed:101+(h+1)*7919});}
let SKYK=null;
function bindSky(mb){const k=mb.querySelector('.gsky');if(!k)return;const id=S.selHood+'';if(SKYK!==id){SKYK=id;GROUND.rush(k,1300);}k.onclick=()=>GROUND.rush(k,1300);}
function renderPanel(){if(!AREA)computeArea();const mb=$('#mbody');let h=areaTitle();const m=S.mode,ed=AREA.ed;
  if(S.origin){mb.innerHTML=h+'<section><p class="note">מוצגים זמני ההליכה מהכתובת שבחרתם. הפרטים בלשונית "נבחר".</p></section>';bindPanel(mb);return;}
  if(AREA.len<50){mb.innerHTML=h+'<section class="empty"><p>אין רחובות של העיר באזור שעל המסך.</p><button class="go" id="e-fit">חזרה לכל העיר</button></section>';$('#e-fit').onclick=()=>{const t=fitBB(FIT);flyTo(t.cx,t.cy,t.s);};return;}
  if(m==='score'){
    const bar=(v,cv)=>'<span class="cb"><i style="width:'+(v===v?Math.max(3,v*100):0).toFixed(0)+'%;background:'+(v===v?colRG(v):'#d8d3c8')+'"></i>'+(cv===cv?'<b class="cref" style="right:'+(cv*100).toFixed(1)+'%" data-tip="ממוצע העיר: '+Math.round(cv*100)+'"></b>':'')+'</span>';
    const city=cityView(),hd=S.selHood;
    if(hd>=0||city)try{h+=skyOf(hd);}catch(e){console.error(e);}
    if(hd>=0)h+=hoodProfileHTML(hd);else if(city)h+='<section class="hp"><div class="hp-txt"><div class="hp-lead"><p><b class="k1">את מי הרחוב הזה משרת, ואת מי הוא מעכב?</b> זו השאלה שלפיה קיבל כאן ציון כל רחוב בתל אביב-יפו. אפשר לבחור רחוב או שכונה, או להתחיל מכאן:</p></div></div></section>';
    const pkH=hd>=0&&HP.isPark(hd);if(pkH)try{h+=HP.parkHTML(hd);}catch(e){console.error(e);}
    h+='<section'+(pkH?' hidden':'')+'>'+(()=>{const u=urbanLine(ed);return u?'<p class="uline">'+u.trim()+'</p>':'';})()+scoreStrip({tot:meanN(ed,e=>LS.score[e]),tot0:S.future||S.scen?meanN(ed,e=>LST.score[e]):null,val:k=>meanN(ed,e=>LS[k][e]),val0:S.future?k=>meanN(ed,e=>LST[k][e]):null,ref:city?null:k=>CITY.lens[k],city:city?null:CITY.lens.score});
    if(!pkH&&(hd>=0||city))try{h+=STRONG.cityHTML(hd>=0?ed:null);}catch(e){console.error(e);}
    if(S.lens)h+='<div class="crs">'+lensComps(S.lens).map(c=>{const cv=meanN(ed,e=>CF[c.k][e]);return '<div class="cr sub n3" data-tip="'+esc(c.tip)+'"><span class="cn">'+c.label+(c.w?' <small class="w">'+c.w+'</small>':'')+(S.future?dlt(cv,meanN(ed,e=>CFT[c.k][e])):'')+'</span>'+bar(cv,CITY.comp[c.k])+'<span class="cv num">'+(cv===cv?Math.round(cv*100):'—')+'</span></div>';}).join('')+'</div>';
    else h+='<div class="crs">'+urbanRows(ed)+'</div>';
    h+='</section>';
    if(!pkH&&PATHMAP&&(hd>=0||city))try{h+=PATHMAP.cityHTML(hd>=0?hd:-1);}catch(e){console.error(e);}
    if(hd>=0&&!pkH)try{h+=ARG.html('h'+hd+YK()+(S.lens||''),ARG.hoodClaims(hd));}catch(e){console.error(e);}
    else if(city)try{h+=ARG.html('city'+YK()+(S.lens||''),ARG.cityClaims());}catch(e){console.error(e);}
    if(S.future)h+=futureSection(ed);if(S.scen)h+=SCN.panel(ed);
    if(S.lens==='walk')h+='<section><div class="tgl">'+tog('t-cand',S.showCand,'מעברי חצייה מוצעים','רחובות עמוסים שיש בהם 220 מ׳ ומעלה בלי איפה לחצות')+tog('t-nwk',S.showNwk,'חיבורי שכונה להליכה','רחובות שקטים בתוך השכונות, ליד סביבת הליכה, שאם ישתפרו יקרבו אליה הכי הרבה תושבים')+'</div></section>'+crossSection()+(S.showNwk?nbrSection(NWCAND,'walk'):'');
    if(S.lens==='bike')h+='<section><div class="tgl">'+tog('t-cand',S.showCand,'חוליות חסרות','מקטעים בלי שביל, עד 800 מ׳, שיחברו בין שני שבילים נפרדים')+tog('t-nbr',S.showNbr,'חיבורי שכונה לאופניים','שלב נוסף: רחובות בתוך השכונות שיחברו הכי הרבה תושבים לרשת השבילים')+'</div></section>'+bikeCandSection()+(S.showNbr?nbrSection(NBCAND,'bike'):'');
    if(S.lens==='transit')h+='<section><div class="tgl">'+tog('t-cand',S.showCand,'הצעות לנת״צ','מקטעים עמוסים ואיטיים בלי נת״צ')+'</div></section>'+candSection();
    const mL=ed.length>20000?500:ed.length>4000?300:150;/* a city or district list of 150 m alleys says little: longer floor over larger areas */const rk=streetRank(ed,e=>SCORE[e],mL);if(rk.length>=6){const best=[...rk].sort((a,b)=>b.v-a.v||b.len-a.len).slice(0,3),worst=[...rk].sort((a,b)=>a.v-b.v||b.len-a.len).slice(0,3);
      const R0=S.future||S.scen?new Map(streetRank(ed,e=>LST[S.lens||'score'][e],mL).map(o=>[o.s,o.v])):null;const rv=o=>Math.round(o.v*100)+(R0&&R0.has(o.s)?dlt(o.v,R0.get(o.s)):'');
    h+='<section>'+lbl('הרחובות הטובים כאן','ציון '+lensName())+streetRows(best,rv,o=>colScore(o.v))+'<button class="ax-f" data-slist="best" data-ml="'+mL+'">לרשימה המלאה, מהטוב ביותר</button>'+lbl('הרחובות החלשים כאן','')+streetRows(worst,rv,o=>colScore(o.v))+'<button class="ax-f" data-slist="worst" data-ml="'+mL+'">לרשימה המלאה, מהגרוע ביותר</button><button class="ax-f" data-slist="all">כל הרשימות: שקט, צל, עסקים, מסלולים</button>'+'</section>';}
    if(hd>=0)h+='<section id="hfix">'+lbl('מה יתקן כאן','גודל השינוי')+'<div class="srank"></div></section>';
  }
  else if(m==='walk'){
    h+='<section><div class="seg2 s3"><button data-acc="0" aria-pressed="'+(!S.access&&!S.wnet)+'">זמן הליכה</button><button data-wn="1" aria-pressed="'+!!S.wnet+'" data-tip="סביבות הליכה: רשתות של רחובות טובים, שבילים, גנים וכיכרות שמחוברים זה לזה. כל רשת נפתחת כמקשה אחת">סביבות הליכה</button><button data-acc="1" aria-pressed="'+(S.access&&!S.wnet)+'" data-tip="רחובות הולכי רגל ומקומות שהעירייה סימנה כנגישים">נגישות</button></div></section>';
    if(S.wnet)h+=netSection('walk');
    else if(!S.access){const opts=[['basket','כל הצרכים']].concat(['food','pharmacy','clinic','kinder','school','park','cafe','bigpark','shelter'].map(k=>[k,CAT[k].label]));
      h+='<section>'+lbl('זמן הליכה אל')+'<div class="chips">'+opts.map(([k,l])=>'<button class="chip" data-svc="'+k+'" aria-pressed="'+(S.svc===k)+'">'+l+'</button>').join('')+'</div></section>';
      const d=S.svc==='basket'?BASKET:D[S.svc];let p5=0,p10=0,p15=0,pt=0;const worst={};for(const j of AREA.ad){const t=(d[ANODE[j]]+AOFF[j])/80,w=APOP[j];pt+=w;if(t<=5)p5+=w;if(t<=10)p10+=w;if(t<=15)p15+=w;
        if(S.svc==='basket'){let mk=null,mv=-1;for(const k of DAILY){const v=D[k][ANODE[j]];if(v>mv){mv=v;mk=k;}}worst[mk]=(worst[mk]||0)+w;}}
      pt=pt||1;h+='<section>'+lbl('תושבים בהישג יד','לפי אומדן אוכלוסייה')+hbar(p5,pt,colMin(3),'עד 5 דק׳ · '+Math.round(p5/pt*100)+'%')+hbar(p10,pt,colMin(9),'עד 10 דק׳ · '+Math.round(p10/pt*100)+'%')+hbar(p15,pt,colMin(14),'עד 15 דק׳ · '+Math.round(p15/pt*100)+'%');
      if(S.svc==='basket'){const w=Object.entries(worst).sort((a,b)=>b[1]-a[1]);if(w.length)h+='<p class="big-t" data-tip="לכל כתובת: איזה מבין 7 הצרכים הוא הרחוק ביותר, כלומר זה שקובע כמה צריך ללכת">הצורך הרחוק ביותר כאן: <b>'+CAT[w[0][0]].label+'</b>, עבור '+Math.round(w[0][1]/pt*100)+'% מהתושבים.</p>';}
      h+='</section>';}
    else{const fk=sumE(ed,e=>EPED[e]===1)/1000,pk=sumE(ed,e=>EPED[e]===2)/1000;const cnt=a=>a.filter(o=>AREA.f(o.x,o.y));const tl=cnt(ACC.toilets);
      h+='<section>'+tiles([[fk.toFixed(1),'ק״מ רחובות הולכי רגל','סגירה מלאה לרכב. עוד '+pk.toFixed(1)+' ק״מ בסגירה חלקית לפי תמרור.'],[tl.filter(o=>o.d>0).length,'שירותים עם תא נכים','מתוך '+tl.length+' מתקני שירותים ציבוריים באזור'],[cnt(ACC.play).length+cnt(ACC.parks).length,'גנים נגישים',cnt(ACC.play).length+' גני משחקים ו-'+cnt(ACC.parks).length+' גינות שסומנו כנגישים']])+'</section>'+
        '<section><p class="note warn">אין שכבה פתוחה ומאומתת על רוחב מדרכות, הנמכות מדרכה, שיפועים או חניות נכים ברחוב. לכן המפה לא מדרגת רחובות לפי נגישות, ומראה רק את מה שסומן במפורש.</p></section>';}}
  else if(m==='bus'){let ns=0,dep=0;for(let i=0;i<NSTOP;i++)if(AREA.f(BUSSTOPS.xy[2*i],BUSSTOPS.xy[2*i+1])){ns++;dep+=BUSSTOPS.peak[i]/2;}
    const busKm=sumE(ed,e=>EBUSP[e]>0)/1000,laneKm=sumE(ed,e=>EBL[e])/1000,busy=sumE(ed,e=>EBUSP[e]>=120),busyNo=sumE(ed,e=>EBUSP[e]>=120&&!EBL[e]);
    h+='<section><div class="tgl">'+(OB?tog('t-speed',S.busSpeed,'מהירות בפועל','צביעת רחובות האוטובוס לפי המהירות שנמדדה בבקרים של 14–17.12.2026, ממיקומי האוטובוסים במאגר Open Bus'):'')+tog('t-wk',S.weekend,'קווי סופ״ש','קווי "נעים בסופ״ש" של העירייה, שפועלים בשבת')+(CAND.length?tog('t-cand',S.showCand,'הצעות לנת״צ','מקטעים עמוסים בלי נת״צ שבהם האוטובוסים מאבדים הכי הרבה זמן בפקק, מסומנים בקו סגול מקווקו'):'')+'</div></section>';
    if(BUSNET&&!isMobile()){h+=BUSNET.area(ed)+ED_OB_AREA(ed)+candSection();}else{
    h+='<section>'+tiles([[nice(dep),'יציאות בשעת שיא',ns+' תחנות באזור. ממוצע לשעה בין 7:00 ל-9:00, לפי לוח הזמנים הרשמי'],[laneKm.toFixed(1),'ק״מ נת״צ','מתוך '+busKm.toFixed(1)+' ק״מ רחובות עם קווי אוטובוס כאן'],[busy?Math.round(busyNo/busy*100)+'%':'—','מהרחובות העמוסים בלי נת״צ','רחובות שעוברים בהם 60 אוטובוסים ומעלה בשעת שיא, בשני הכיוונים']])+'</section>';
    h+=ED_OB_AREA(ed);h+=candSection();
    const rk=streetRank(ed,e=>EBUSP[e]/2,80).filter(o=>o.v>=40);const noLane=rk.map(o=>({...o,lane:shareE(Array.from(ed).filter(e=>ES[e]===o.s),e=>EBL[e])})).filter(o=>o.lane<30).sort((a,b)=>b.v-a.v).slice(0,4);
    if(noLane.length)h+='<section>'+lbl('עמוסים ובלי נת״צ','אוטובוסים לשעה')+streetRows(noLane,o=>Math.round(o.v),o=>'#121212')+'</section>';}}
  else if(m==='rail'){const st=P.rail_future;const inS=[];for(let i=0;i<st.n.length;i++)if(AREA.f(st.xy[2*i],st.xy[2*i+1])&&stationOn(i))inS.push(i);
    let p10n=0,p10f=0,pt=0;for(const j of AREA.ad){pt+=APOP[j];if((D.rail_now[ANODE[j]]+AOFF[j])/80<=10)p10n+=APOP[j];if((D.rail_future[ANODE[j]]+AOFF[j])/80<=10)p10f+=APOP[j];}pt=pt||1;
    h+='<section><div class="tgl">'+tog('t-iso',S.railIso,'טווח הליכה לתחנות','צביעת הרחובות לפי דקות הליכה לתחנה הקרובה')+'</div></section>';
    h+='<section>'+lbl('תושבים עד 10 דק׳ הליכה מתחנה')+hbar(p10n,pt,'#c9c4b8','היום · '+Math.round(p10n/pt*100)+'%')+hbar(p10f,pt,'#a8a29e','עם הסגול והירוק · '+Math.round(p10f/pt*100)+'%')+'</section>';
    if(inS.length){const rows=inS.map(i=>{const l=st.l[i],g=(l==='אדום'||l==='rail')?gtfsRail(st.xy[2*i],st.xy[2*i+1],l==='rail'?[2]:[0]):null;return{i,l,pk:g?g.peakH:-1};}).sort((a,b)=>b.pk-a.pk);
      h+='<section>'+lbl('תחנות כאן','רכבות לשעה בשיא')+'<div class="srank">'+rows.slice(0,10).map(o=>'<button data-st="'+o.i+'"><i style="background:'+(LINECOL[o.l]||'#121212')+';border-radius:50%"></i><span>'+esc(st.n[o.i])+'</span><b class="num">'+(o.pk>=0?Math.round(o.pk):'בביצוע')+'</b></button>').join('')+'</div></section>';}
    else h+='<section class="empty"><p>אין תחנות מסילה באזור שעל המסך.</p></section>';}
  else if(m==='bike'&&S.bnet)h+=netSegB()+netSection('bike');
  else if(m==='bike'){h+=netSegB();if(S.bscore)h+='<section class="tight">'+how((S.future?'ב-2031: ':'')+'כל רחוב צבוע לפי ציון האופניים שלו. ציון גבוה דורש שביל. ברחוב בלי שביל הרחוב עצמו שווה עד 55, ועוד עד 10 על נוחות. חד-סטרי שנמדד צר מדי לרכיבה נגד הכיוון שווה 30, וחד-סטרי שאפשר לרכוב בו נגד הכיוון שווה 55 כמו רחוב שקט דו-סטרי.')+'</section>';const km=sumE(ed,e=>EBK[e])/1000,sh=shareE(ed,e=>EBK[e]);
    h+='<section><div class="tgl">'+tog('t-cand',S.showCand,'חוליות חסרות','מקטעים בלי שביל, עד 800 מ׳, שיחברו בין שני שבילים נפרדים, מדורגים לפי כמה שביל יצטרף לרשת')+tog('t-nbr',S.showNbr,'חיבורי שכונה לאופניים','שלב נוסף: רחובות בתוך השכונות שיחברו הכי הרבה תושבים לרשת השבילים')+'</div></section>';
    h+='<section>'+tiles([[km.toFixed(1),'ק״מ רחוב עם שביל','אורך מקטעי הרחוב שיש בהם שביל או נתיב אופניים, לפי השכבה העירונית'],[Math.round(sh)+'%','מהרחובות כאן',Math.round(shareE(CITY.all,e=>EBK[e]))+'% בכל העיר'],[Math.round(shareE(ed,e=>EBK[e]&&BDK[e]===2))+'%','עם שביל בשני כיוונים','שביל דו-סטרי, או שני שבילים חד-סטריים משני צדי הרחוב']])+'</section>';
    const rk=streetRank(ed,e=>(NACT[E[2*e]]+NACT[E[2*e+1]])/2,250).map(o=>({...o,b:shareE(Array.from(ed).filter(e=>ES[e]===o.s),e=>EBIKE[e])})).filter(o=>o.b<20).sort((a,b)=>b.v-a.v).slice(0,4);
    h+=bikeNetSection(ed)+bikeCandSection()+(S.showNbr?nbrSection(NBCAND,'bike'):'');
    if(rk.length)h+='<section>'+lbl('רחובות מסחריים בלי שביל','עסקים ב-100 מ׳')+streetRows(rk,o=>Math.round(o.v),o=>'#121212')+'</section>';}
  else if(m==='shade'){const sh=meanE(ed,e=>SH[e]);h+='<section>'+tiles([[Math.round(sh)+'%','מאורך הרחובות מוצל',Math.round(meanE(CITY.all,e=>SH[e]))+'% בכל העיר',colRG(sh/60)],[Math.round(shareE(ed,e=>SH[e]<15))+'%','כמעט בלי צל','פחות מ-15% מהמקטע מוצל']])+'</section>';
    const rk=streetRank(ed,e=>SH[e],200).map(o=>({...o,a:meanE(Array.from(ed).filter(e=>ES[e]===o.s),e=>(NACT[E[2*e]]+NACT[E[2*e+1]])/2)})).filter(o=>o.a>=8).sort((a,b)=>a.v-b.v).slice(0,4);
    if(rk.length)h+='<section>'+lbl('רחובות מסחריים חשופים לשמש','% בצל')+streetRows(rk,o=>Math.round(o.v)+'%',o=>colRG(o.v/60))+'</section>';}
  else if(m==='car'){let oa=0,on=0,cn=0,av=0,an=0;for(const o of LOTS){if(!AREA.f(o.x,o.y))continue;if(o.k===0){oa+=o.a;on++;}else cn++;}for(const o of AHZ){if(AREA.f(o.x,o.y)){an++;av+=o.v||0;}}
    /* rethink-3: 'נוחות לנהגים' (streets coloured by public parking within 400 m) removed, spec section 9. The layer shows traffic only */ S.carView='traffic';
    h+='<section>'+(oa?'<div class="ax-c in solo">'+ARG.V_.pitches(oa)+'</div>':'')+tiles([[nice(oa),'מ״ר חניונים פתוחים',on+' חניונים מורשים לא מקורים (רישוי עסקים, סעיף 8.6ב)','#121212'],[nice(av),'מקומות חניה ציבוריים',an+' חניוני אחוזות החוף ותושבים, ו-'+cn+' חניונים מקורים או תת-קרקעיים'],[Math.round(shareE(ed,e=>ENOISE[e]>=4&&EPED[e]!==1))+'%','מהרחובות מעל '+LRI('65 dB'),Math.round(shareE(CITY.all,e=>ENOISE[e]>=4&&EPED[e]!==1))+'% בכל העיר']])+
      how('חניה ברחוב: אין נתון עירוני פתוח על מספר המקומות או על השטח שהם תופסים, ולכן היא לא מוצגת.')+'</section>';}
  else if(m==='build'){const rows=PERM.rows.filter(r=>AREA.f(r[0],r[1]));const units=[0,0,0,0,0],cnt=[0,0,0,0,0];for(const r of rows){cnt[r[2]]++;units[r[2]]+=r[3]||0;}const cs=CONSTR.filter(o=>AREA.f(o.x,o.y)).length,tb=TABA.filter(t=>AREA.f(t.x,t.y)).length,af=AFF.filter(o=>AREA.f(o.x,o.y));
    const items=[['constr','אתרי בנייה',cs,'#121212'],['permits','בקשות והיתרים',rows.length,'#77746c'],['taba','תכניות',tb,'#a8a49a'],['afford','דיור בהישג יד',af.length,'#fff']];
    h+='<section>'+lbl('מה להציג')+'<div class="chips">'+items.map(([k,l,n,c])=>'<button class="chip" data-b="'+k+'" aria-pressed="'+S.build.has(k)+'"><i style="background:'+c+'"></i>'+l+' <small class="num">'+nice(n)+'</small></button>').join('')+'</div></section>';
    const mu=Math.max(1,...units.slice(0,3));h+='<section>'+lbl('יחידות דיור בבקשות ובהיתרים')+[0,1,2].map(i=>hbar(units[i],mu,PSTG_COL[i],PERM.stages[i]+' · '+nice(units[i])+' יח״ד')).join('')+how('לפי מספר יחידות הדיור שנרשם בכל בקשה.')+'</section>';}
  if(destOn()){const dv=DEST.map((o,i)=>i).filter(i=>AREA.f(DEST[i].x,DEST[i].y));
    if(dv.length)h+='<section>'+lbl('יעדים כאן','נגישות בכל אמצעי')+'<div class="dests">'+dv.slice(0,10).map(i=>'<button data-d="'+i+'" data-tip="'+esc(kindOf(DCAT[i],DEST[i].n))+'">'+dIconSVG(DCAT[i])+esc(DEST[i].n)+'</button>').join('')+(dv.length>10?'<span class="note">ועוד '+(dv.length-10)+'. התקרבו או חפשו.</span>':'')+'</div></section>';}
  mb.innerHTML=h;bindPanel(mb);if(m==='score')ARG.bind(mb);}
/* the street check needs a pointer that can rest over a street */
const CAN_HOVER=typeof matchMedia!=='function'||matchMedia('(hover:hover)').matches;
function renderLayers(){const lb=$('#lbody');if(!AREA)computeArea();
  let h='<section>'+lbl('תצוגה')+'<div class="tgl col">'+tog('l-hood',S.hoodLines,'גבולות שכונות','קו דק סביב כל שכונה')+tog('l-can',!!S.canopy,'חופות עצים (צל)','כתמי הצל של העצים לפי סקר החופות 2024, מזום של שכונה. במצב צל הם מוצגים תמיד')+(CAN_HOVER?tog('l-insp',!!S.inspect,'נתוני מקטע בריחוף','העכבר מעל רחוב מראה את הנתונים של המקטע שמתחתיו, ולחיצה פותחת את הכרטיס שלו'):'')+'</div></section>';
  const F=focusOf();h+='<section>'+lbl('מקומות על המפה',F?'כמה יש לאורך '+esc(F.name):'כמה יש באזור שעל המסך')+'<div class="chips">'+PCATS.filter(p=>p.k!=='dest').map(p=>{const s=poiSet(p.k),n=s.xy.length/2;let c=0;for(let i=0;i<n;i++){if(s.g&&s.g[i])continue;if(F?poiKeep(p.k,s.xy[2*i],s.xy[2*i+1]):AREA.f(s.xy[2*i],s.xy[2*i+1]))c++;}return '<button class="chip" data-p="'+p.k+'" aria-pressed="'+S.pois.has(p.k)+'">'+poiIcon(p)+p.label+' <small class="num">'+nice(c)+'</small></button>';}).join('')+'</div><p class="note">'+(F?(F.k==='walk'?'בתי קפה, מסעדות, מכולות ובתי מרקחת מוצגים רק כשהרחוב שהם עומדים עליו שייך לסביבה (ציון 60+) ואין עד 30 מ׳ מהם כביש עמוס (30+ אוטובוסים בשעה, או כביש ראשי בציון מתחת ל-50)'+(S.future?'':' או עד 25 מ׳ מהם אזור עבודות של הקו הסגול או הירוק')+'. מודגשים, בעיגול גדול עם מסגרת: בגינה, ברחוב בלי מכוניות או ברחוב שקט. שאר המקומות: עד 100 מ׳ מהסביבה. ':'מוצגים רק מקומות שעד '+F.R+' מ׳ מהדרך או מהרשת שבחרתם. ')+'סגירת הכרטיס מחזירה את כל המקומות. ':'')+'בזום רחוק נקודות צפופות מקובצות לעיגול עם מספר. לחיצה עליו מקרבת.</p></section>';
  lb.innerHTML=h;
  $('#l-hood').onchange=e=>{S.hoodLines=e.target.checked;bump();};$('#l-can').onchange=e=>{S.canopy=e.target.checked;bump();};{const q=$('#l-insp');if(q)q.onchange=()=>{S.inspect=q.checked;updateHint();if(!S.inspect){S.hover=null;hideTip();dirty=true;}};}
  lb.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const k=b.dataset.p;S.pois.has(k)?S.pois.delete(k):S.pois.add(k);bump();renderLayers();});}
function bindPanel(mb){STRONG.bind(mb);if(PATHMAP)PATHMAP.bindRows(mb);const x=$('#hood-x');if(x)x.onclick=()=>selectHood(-1);if(typeof FIX!=='undefined'&&FIX.hoodSection)FIX.hoodSection(mb);
  mb.querySelectorAll('.sx-l').forEach(el=>el.onclick=()=>{setLens(el.dataset.lens);renderPanel();cardLens();});
  bindStreetList(mb);bindSky(mb);
  mb.querySelectorAll('[data-svc]').forEach(b=>b.onclick=()=>{S.svc=b.dataset.svc;recolor();updateLegend();renderPanel();});
  mb.querySelectorAll('[data-acc]').forEach(b=>b.onclick=()=>{S.access=b.dataset.acc==='1';S.wnet=false;if(S.ent&&S.ent.t==='wnw')closeCard(true);recolor();updateLegend();renderPanel();});
  mb.querySelectorAll('[data-wn]').forEach(b=>b.onclick=()=>{S.wnet=true;S.access=false;recolor();updateLegend();renderPanel();bump();});
  mb.querySelectorAll('[data-bnet]').forEach(b=>b.onclick=()=>{S.bnet=b.dataset.bnet==='1';S.bscore=b.dataset.bnet==='s';if(!S.bnet&&S.ent&&(S.ent.t==='bnet'||S.ent.t==='bnw'))closeCard(true);bump();updateLegend();renderPanel();});
  bindNet(mb);
  mb.querySelectorAll('[data-cv]').forEach(b=>b.onclick=()=>{S.carView=b.dataset.cv;recolor();updateLegend();renderPanel();});
  mb.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const k=b.dataset.b;S.build.has(k)?S.build.delete(k):S.build.add(k);bump();renderPanel();updateLegend();});
  mb.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>destCard(+b.dataset.d));
  mb.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{const i=+b.dataset.st;stationCard(i);});
  
  const tdl=$('#t-delta');if(tdl)tdl.onchange=()=>{S.showDelta=tdl.checked;recolor();updateLegend();renderPanel();};
  const ti=$('#t-iso');if(ti)ti.onchange=()=>{S.railIso=ti.checked;recolor();updateLegend();};
  const tw=$('#t-wk');if(tw)tw.onchange=()=>{S.weekend=tw.checked;bump();};
  const tcd=$('#t-cand');if(tcd)tcd.onchange=()=>{S.showCand=tcd.checked;bump();updateLegend();};
  const tnb=$('#t-nbr');if(tnb)tnb.onchange=()=>{S.showNbr=tnb.checked;bump();updateLegend();renderPanel();};
  const tnw=$('#t-nwk');if(tnw)tnw.onchange=()=>{S.showNwk=tnw.checked;bump();updateLegend();renderPanel();};
  mb.querySelectorAll('[data-cand]').forEach(b=>b.onclick=()=>candCard(+b.dataset.cand));bindInterventions(mb);
  if(BUSNET&&!isMobile())BUSNET.bindArea($('#panel'));
  const ts=$('#t-speed');if(ts)ts.onchange=()=>{S.busSpeed=ts.checked;bump();updateLegend();};
  bindStreetRows(mb);}
function selectHood(i,fly){if(S.mlHi)S.mlHi=null;/* a phrase lit in one neighbourhood's text does not stay on in the next */if(i>=0&&$('#card').innerHTML){if(S.origin)clearOrigin();else closeCard(true);}const moved=S.selHood!==i;S.selHood=i;AREA=null;vpKey='';bump();computeArea();if(moved)TABTOP.area=0;setTab('area');if(moved)keepTop(0);if(i>=0&&fly){const t=fitBB(HOODS[i].bb,40);flyTo(t.cx,t.cy,Math.min(t.s,1.4));}}

/* ================= mobile: the panel is a draggable bottom sheet ================= */
const isMobile=()=>window.innerWidth<=980;
let SHEET=1;const sheetLevel=()=>isMobile()?SHEET:2;
function setSheet(l){if(!isMobile())return;SHEET=l;const G=$('.ex-grid').clientHeight;const h=[116,Math.round(G*0.48),Math.round(G*0.9)][l];$('#panel').style.height=h+'px';}
{const hd=$('#sheet-h'),pn=$('#panel');let st=null;
  hd.addEventListener('pointerdown',e=>{if(!isMobile())return;st={y:e.clientY,h:pn.offsetHeight,btn:e.target.closest('button'),drag:false};});
  hd.addEventListener('pointermove',e=>{if(!st)return;if(!st.drag){if(Math.abs(e.clientY-st.y)<6)return;st.drag=true;hd.setPointerCapture(e.pointerId);pn.style.transition='none';}const G=$('.ex-grid').clientHeight;pn.style.height=clamp(st.h-(e.clientY-st.y),96,G*0.94)+'px';});
  const end=e=>{if(!st)return;pn.style.transition='';const G=$('.ex-grid').clientHeight,h=pn.offsetHeight,dy=e.clientY-st.y;let l;
    if(!st.drag&&st.btn){st=null;return;}/* a tap on a tab is the tab's, not the grip's */if(!st.drag){l=SHEET===0?1:SHEET===1?2:0;}else{const sn=[116,G*0.48,G*0.9];l=sn.reduce((bi,v,i)=>Math.abs(v-h)<Math.abs(sn[bi]-h)?i:bi,0);}st=null;setSheet(l);};
  hd.addEventListener('pointerup',end);hd.addEventListener('pointercancel',end);
  window.addEventListener('resize',()=>{if(isMobile())setSheet(SHEET);else pn.style.height='';});}
/* ================= map controls ================= */
$('#zin').onclick=()=>flyTo(V.cx,V.cy,clampS(V.s*1.8));$('#zout').onclick=()=>flyTo(V.cx,V.cy,clampS(V.s/1.8));
$('#zfit').onclick=()=>{const t=fitBB(FIT);flyTo(t.cx,t.cy,t.s);};
$('#t3d').onclick=()=>{S.tilt=S.tilt?0:1;$('#t3d').setAttribute('aria-pressed',!!S.tilt);if(S.tilt){const s=Math.max(V.s,1.0);flyTo(V.cx,V.cy,s,900,0.55);}else flyTo(V.cx,V.cy,V.s,600,1);bump();};

/* ================= point analysis (address search or "walk from here") ================= */
function setOrigin(x,y,label,node,offd){let n=node,o=offd;if(n==null){const nn=nearestNode(x,y,300);if(!nn)return;n=nn.n;o=nn.d;}
  S.origin={x,y,n,o,label:label||null,hood:hoodAt(x,y)};S.odist=WAYTO.dist(n,o);computeNearest();recolor();updateLegend();renderPoint();updateHint();if(V.s<0.3)flyTo(x,y,0.42);}
function computeNearest(){const d=S.odist,res=[];for(const c of CATS){const p=P[c.k];let bi=-1,bt=Infinity,c15=0;const seen=new Set();
  for(let i=0;i<p.n.length;i++){const t=(d[p.node[i]]+p.off[i])/80;if(t<bt){bt=t;bi=i;}if(t<=15){const key=p.g[i]?'g'+p.n[i]:i;if(!seen.has(key)){seen.add(key);c15++;}}}res.push({k:c.k,i:bi,t:bt,c15});}S.nearest=res;}
function clearOrigin(silent){S.origin=null;S.odist=null;S.nearest=null;if($('#card').innerHTML)closeCard(true);if(!silent){recolor();updateLegend();renderPanel();updateHint();}}
function renderPoint(){const o=S.origin;if(!o)return;S.ent={t:'point'};const R=Object.fromEntries(S.nearest.map(r=>[r.k,r])),daily=DAILY.map(k=>R[k]);
  const row=r=>{const c=CAT[r.k],p=P[r.k];const nm=r.i>=0?((p.n[r.i]||'')+(p.a[r.i]?' · '+p.a[r.i]:'')):'';return '<div class="row"'+(r.i>=0?' role="button" tabindex="0" aria-expanded="false" data-poi="'+r.k+'|'+r.i+'" data-tip="לחצו לראות את הדרך"':'')+'><span class="c">'+c.label+'</span><span class="t num">'+fmtMin(r.t)+'</span><span class="n">'+esc(nm)+'</span><span class="meter"><i style="width:'+Math.min(100,r.t/20*100).toFixed(1)+'%;background:'+colMin(r.t)+'"></i></span></div>';};
  let e=-1,bd=60;for(let q=0;q<M;q++){if(Math.abs(EMX[q]-o.x)>120||Math.abs(EMY[q]-o.y)>120||!goodName(SNAMES[ES[q]]))continue;const d=segD(o.x,o.y,q);if(d<bd){bd=d;e=q;}}
  showCard(head(o.label||'נקודה שבחרתם במפה',o.hood?esc(o.hood.name):'')+PCL.html('pt'+o.n+YK(),PCL.point(o,{R,daily,e,dist:S.odist}))+
    '<section>'+fold('כל המרחקים',daily.concat(['bus','rail_now','rail_future','bigpark','shelter'].map(k=>R[k])).map(row).join('')+
    '<p class="note">ברדיוס 15 דקות הליכה: '+fmt.format(R.food.c15)+' חנויות מזון, '+fmt.format(R.cafe.c15)+' בתי קפה ומסעדות, '+fmt.format(R.kinder.c15)+' גני ילדים, '+fmt.format(R.bus.c15)+' תחנות אוטובוס.</p>',12)+'</section>',
    p=>{PCL.bind(p);WAYTO.pois(p,o);$('#c-close').onclick=()=>clearOrigin();});}
/* housing units with a permit or under construction in the area on screen (2031 residents, upper bound) */
function areaUnits(){let u=0;for(const r of PERM.rows)if((r[2]===1||r[2]===2)&&r[3]>0&&AREA.f(r[0],r[1]))u+=r[3];return u;}
const netSegB=()=>'<section><div class="seg2 s3"><button data-bnet="s" aria-pressed="'+(!S.bnet&&S.bscore)+'" data-tip="כל רחוב לפי ציון האופניים שלו, באותה סקאלה של הציון המשולב. ציון גבוה דורש שביל">ציון לכל רחוב</button><button data-bnet="0" aria-pressed="'+(!S.bnet&&!S.bscore)+'" data-tip="השבילים עצמם, לפי איכות">כל השבילים</button><button data-bnet="1" aria-pressed="'+!!S.bnet+'" data-tip="רשתות של שבילים טובים שמחוברים זה לזה, והדרכים הארוכות בתוכן. לחיצה על רשת פותחת אותה כמקשה אחת">הרשת החזקה</button></div></section>';

