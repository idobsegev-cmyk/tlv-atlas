/* walk: a street block by block, as someone walking it meets it (spec section 30). The drawer under the map shows the section of
   the block, a line on what is here and what changed since the last block, and the whole street as a ribbon of blocks.
   Arrows, the keyboard and the mouse wheel step along it; the map follows */
const WALK=(()=>{let cur=null,lastWheel=0;
  const m=v=>nice(v)+' מ׳';
  const veh=v=>v>=1000?'כ-'+nice(v):'פחות מאלף';
  function ensure(){const r=S.prof;if(!r)return null;if(!cur||cur.r!==r)cur={r,B:SEC.blocks(r),i:0};return cur;}
  /* what is at the end of a block: a signal, a junction or nothing, at the next named street */
  function endOf(r,b,next){if(!next)return '';const xs=NARR.crossings(r);let x=null,bd=1e9;for(const q of xs){const d=Math.abs(q[0]-b.b);if(d<bd){bd=d;x=q;}}if(!x||bd>40)return '';
    const n=x[2],px=NXY[2*n],py=NXY[2*n+1];let sig=false;for(let k=0;k<SIG.length/2;k++)if(Math.abs(SIG[2*k]-px)<35&&Math.abs(SIG[2*k+1]-py)<35&&Math.hypot(SIG[2*k]-px,SIG[2*k+1]-py)<=30){sig=true;break;}
    return{name:x[1],sig};}
  /* the line for one block: what changed since the last one, then what is here, in the order a walker would notice it */
  function story(r,i){const B=cur.B,b=B[i],M=SEC.model(r,b),F=M.F,P=i>0?SEC.model(r,B[i-1]):null,PF=P&&P.F;const ch=[],here=[];
    if(P){if(M.ped&&!P.ped)ch.push('הרחוב נסגר לרכב');else if(!M.ped&&P.ped)ch.push('המכוניות חוזרות לרחוב');
      if(M.rail&&!P.rail)ch.push('הרק״ל עולה לרחוב ותופסת את אמצעו');else if(!M.rail&&P.rail)ch.push('הרק״ל יורדת מהרחוב');
      if(M.blvd&&!P.blvd)ch.push('הרחוב נפתח לשדרה, עם שביל הליכה באמצע');else if(!M.blvd&&P.blvd)ch.push('השדרה נגמרת');
      if(M.bike&&!P.bike)ch.push('מתחיל שביל אופניים'+(M.bike.road?' בגובה הכביש':' על המדרכה'));else if(!M.bike&&P.bike)ch.push('השביל נגמר, ורוכבי האופניים עוברים לכביש');
      if(M.lane&&!P.lane)ch.push('נתיב שמור לאוטובוסים מתחיל');else if(!M.lane&&P.lane&&M.bus>=6)ch.push('הנת״צ נגמר, והאוטובוסים נכנסים לפקק');
      if(M.ow&&!P.ow)ch.push('הרחוב הופך לחד-סטרי');else if(!M.ow&&P.ow&&!M.ped)ch.push('הרחוב חוזר להיות דו-סטרי');
      if(M.corr&&P.corr&&M.corr-P.corr>=10)ch.push('הרחוב מתרחב: '+M.corr+' מ׳ בין החזיתות, במקום '+P.corr);else if(M.corr&&P.corr&&P.corr-M.corr>=10)ch.push('הרחוב נצר: '+M.corr+' מ׳ בין החזיתות, במקום '+P.corr);
      if(F.shade-PF.shade>=25)ch.push('נכנסים לצל: '+Math.round(F.shade)+'% מהמדרכות בצל עצים');else if(PF.shade-F.shade>=25)ch.push('הצל נגמר: '+(F.shade<1?'אין עץ שמצל על המדרכה':'רק '+Math.round(F.shade)+'% מהמדרכות בצל'));
      if(F.act-PF.act>=5)ch.push('מתחילות חנויות: '+Math.round(F.act)+' עסקים פתוחים בכל 100 מ׳');else if(PF.act-F.act>=5&&F.act<2)ch.push('החנויות נגמרות');
      if(F.db-PF.db>=4)ch.push('הרעש עולה');else if(PF.db-F.db>=4)ch.push('נהיה שקט יותר');
      if(M.park!==P.park&&M.psrc>0&&!M.ped){if(M.park>P.park)ch.push(M.park===2?'חונים משני הצדדים':'מתחילה חניה ברחוב');else ch.push(M.park===0?'אין כאן חניה ברחוב':'החניה רק בצד אחד');}}
    if(M.ped)here.push(F.act>=8?Math.round(F.act)+' עסקים פתוחים לרחוב בכל 100 מ׳, ואין מכוניות':'אין כאן מכוניות');
    else{if(!PF||Math.abs(F.veh-PF.veh)>Math.max(2000,PF.veh*0.3))here.push(veh(F.veh)+' כלי רכב ביום');
      const fl=Math.max(M.fl['-1'],M.fl['1']);if(i===0&&fl)here.push('בניינים של '+(M.fl['-1']&&M.fl['1']&&M.fl['-1']!==M.fl['1']?Math.min(M.fl['-1'],M.fl['1'])+'–'+fl:fl)+' קומות'+(M.fl['-1']&&M.fl['1']?' משני הצדדים':' בצד אחד'));
      if(i===0&&F.shade>=50)here.push(Math.round(F.shade)+'% מהמדרכות בצל עצים');else if(i===0&&F.shade<15)here.push('כמעט בלי צל');
      if(i===0&&F.act>=8)here.push(Math.round(F.act)+' עסקים פתוחים בכל 100 מ׳');
      if(M.bus>=20&&(!P||Math.abs(M.bus-P.bus)>=10))here.push(M.bus+' אוטובוסים בשעת שיא לכל כיוון'+(M.lane?', בנת״צ':''));}
    const next=i+1<cur.B.length?cur.B[i+1]:null;const en=endOf(r,b,next);let end='';
    if(en&&!M.ped&&(F.main>0.5||F.blvd>0.5||F.veh>=8000))end=en.sig?['ב'+en.name+' יש רמזור לחצות.','רמזור ב'+en.name+'.','אפשר לחצות ברמזור ב'+en.name+'.'][i%3]:'ב'+en.name+' אין רמזור'+(F.veh>=15000?', ולחצות כאן פירושו לעבור '+(M.corr?M.corr+' מ׳ ':'')+'מול '+veh(F.veh)+' כלי רכב ביום.':'.');
    if(!ch.length&&!here.length&&i>0)here.push(['הבלוק דומה לקודם','אותו רחוב, בלי שינוי של ממש','עוד בלוק באותו אופי'][i%3]);
    const s=(ch.length?ch.slice(0,3).join('. ')+'. ':'')+(here.length?here.slice(0,2).join(', ')+'. ':'')+end;return s.replace(/\.\./g,'.').trim();}
  function factsLine(M){const F=M.F;const p=[m(Math.round(M.len))];if(!M.ped)p.push(veh(F.veh)+' כלי רכב ביום');p.push(LRI(Math.round(F.db)+' dB'));p.push('צל '+Math.round(F.shade)+'%');p.push(Math.round(F.act)+' עסקים ל-100 מ׳');return p.join(' · ');}
  /* the ribbon: the whole street as blocks in the colour of the score, the start on the right like the drawing above */
  function ribbon(r,w){const B=cur.B,L=r.len,h=46,pad=10,k=(w-2*pad)/L;let s='<svg class="wk-rib" viewBox="0 0 '+w+' '+h+'" style="direction:ltr" role="group" aria-label="הבלוקים לאורך הרחוב">';
    B.forEach((b,i)=>{const sc=meanN(b.ed,e=>LS[S.lens||'score'][e]);const x1=w-pad-b.a*k,x0=w-pad-b.b*k;const on=i===cur.i;
      s+='<rect data-i="'+i+'" x="'+(x0+0.5).toFixed(1)+'" y="'+(on?6:10)+'" width="'+Math.max(2,x1-x0-1).toFixed(1)+'" height="'+(on?22:14)+'" fill="'+(sc===sc?colRG(sc):MUTED)+'" stroke="'+(on?'#121212':'none')+'" stroke-width="2" style="cursor:pointer"><title>'+esc(b.where)+'</title></rect>';});
    const ends=r.dir==='ns'?['דרום','צפון']:['מערב','מזרח'];
    s+='<text x="'+(w-pad)+'" y="'+(h-4)+'" font-size="12" fill="#77746c" text-anchor="end">'+ends[0]+'</text><text x="'+pad+'" y="'+(h-4)+'" font-size="12" fill="#77746c" text-anchor="start">'+ends[1]+'</text>';
    const b=B[cur.i];s+='<text x="'+Math.min(w-84,Math.max(84,w-pad-(b.a+b.b)/2*k))+'" y="'+(h-4)+'" font-size="12" font-weight="700" fill="#121212" text-anchor="middle" style="direction:rtl">'+(cur.i+1)+' מתוך '+B.length+'</text>';
    s+='<g id="wk-rx" data-w="'+w+'" style="display:none"><path d="M0 8 -5 0H5Z" fill="#121212"/><path d="M0 6V29" stroke="#121212" stroke-width="2"/></g>';return s+'</svg>';}
  const seg=()=>'<div class="seg2" role="group" aria-label="סוג התצוגה"><button data-v="chart" aria-pressed="false" data-tip="כל נתון בשורה משלו, לאורך הרחוב">גרפים</button><button data-v="ill" aria-pressed="false" data-tip="מבט מלמעלה על הרחוב כולו">איור</button><button data-v="walk" aria-pressed="true" data-tip="הליכה או רכיבה ברחוב, מגובה העיניים">הליכה</button></div>';
  /* the drawer under the street: the ribbon of the whole street, and the block you are in from above with what there is to say about it.
     Without WebGL there is no street view, and the drawer keeps the section at eye level */
  let small=false;
  function render(){const c=ensure();if(!c)return;const r=c.r,b=c.B[c.i],M=SEC.model(r,b);const w=Math.max(320,mapEl.clientWidth);const mob=w<700,eye=WSTAGE.ok();
    const txt=eye&&WSTAGE.fx&&WSTAGE.after?FIX.change(WSTAGE.fx.f):story(r,c.i),n=c.B.length;if(eye){if(WSTAGE.on)WSTAGE.refresh();c.W=WSTAGE.on&&WSTAGE.W?WSTAGE.W:WSTREET.build(r);}drawerEl.classList.toggle('wk-on',eye);drawerEl.classList.toggle('wk-min',eye&&small);
    const mh=mapEl.clientHeight,secW=mob?w-24:eye?Math.min(1040,Math.round(w*0.62)):Math.min(760,Math.round(w*0.58)),secH=eye?(mob?132:clamp(Math.round(mh*0.2),128,200)):(mob?200:236);
    c.plan=eye&&!small?WPLAN.draw(c.W,Math.max(0,c.W.blocks.findIndex(q=>q.i===c.i&&(!c.at||c.at.s<=q.s1))),secW,secH):null;const rw=eye?w-24-(mob?104:224):w-24;
    const prev='<button type="button" class="go" id="wk-prev"'+(c.i===0?' disabled':'')+' aria-label="הבלוק הקודם">→'+(eye&&mob?'':' הקודם')+'</button>',nxt='<button type="button" class="go" id="wk-next"'+(c.i===n-1?' disabled':'')+' aria-label="הבלוק הבא">'+(eye&&mob?'':'הבא ')+'←</button>';
    const head='<h5>'+esc(b.where)+(b.of>1?' <small>חלק '+b.part+' מתוך '+b.of+'</small>':'')+'</h5>'+(eye&&WSTAGE.on?'<ol class="wk-story" aria-label="הסיפור עד כאן">'+STROLL.html()+'</ol>':'')+'<p class="wk-s">'+mlHTML(txt)+'</p>'+(eye?'':'<p class="wk-f">'+factsLine(M)+'</p>');
    drawerEl.innerHTML='<div class="dh"><div><h3>'+esc(r.name)+'</h3><small>'+(eye?'הבלוק הנוכחי במבט מלמעלה':'הליכה לאורך הרחוב, בלוק אחרי בלוק')+(S.future?' · <b class="futtag">2031</b>':'')+'</small></div><div class="wk-hb">'+(eye&&!WSTAGE.on?'<button type="button" class="go wk-in" id="wk-in">חזרה לרחוב</button>':'')+seg()+(eye?'<button type="button" class="x wk-fold" id="wk-fold" aria-expanded="'+!small+'" aria-label="'+(small?'הצגת הבלוק מלמעלה':'הסתרת הבלוק מלמעלה')+'" data-tip="'+(small?'הצגת הבלוק מלמעלה':'יותר מקום לרחוב')+'"><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="'+(small?'M2 8l4-4 4 4':'M2 4l4 4 4-4')+'" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button>':'')+'<button class="x" id="d-x" aria-label="סגירת הפרופיל">×</button></div></div>'+
      '<div class="wk">'+(eye?'<div class="wk-row">'+prev+ribbon(r,rw)+nxt+'</div>':ribbon(r,rw))+(eye&&small?'':'<div class="wk-main" style="'+(eye?'--ph:'+secH+'px':'')+'"><div class="wk-sec"'+(eye?'':' data-tip="'+esc(SEC.tip(M))+'"')+'>'+(eye?c.plan.svg:SEC.draw(M,{w:secW,h:secH,label:'חתך הרחוב '+b.where}))+'</div>'+
      '<div class="wk-txt">'+head+(eye&&WSTAGE.on?EYE.panel(r,b):'')+(eye?'':'<div class="wk-nav">'+prev+nxt+'</div><p class="wk-h">חיצים במקלדת או גלילה מעל החתך זזים בלוק.</p>')+'</div></div>')+'</div>';
    $('#d-x').onclick=()=>setDrawer(false);drawerEl.querySelectorAll('.seg2 button').forEach(q=>q.onclick=()=>{if(q.dataset.v==='walk'){if(eye&&!WSTAGE.on)enter();return;}S.dview=q.dataset.v;renderDrawer();});
    $('#wk-prev').onclick=()=>go(c.i-1);$('#wk-next').onclick=()=>go(c.i+1);drawerEl.querySelectorAll('.wk-rib [data-i]').forEach(q=>q.onclick=()=>go(+q.dataset.i));
    if(eye){$('#wk-fold').onclick=()=>{small=!small;render();};const bi=$('#wk-in');if(bi)bi.onclick=()=>enter();const sv=drawerEl.querySelector('.wk-plan');if(sv)sv.addEventListener('click',ev=>{const R=sv.getBoundingClientRect(),k=secW/R.width,s=c.plan.sAt((ev.clientX-R.left)*k,(ev.clientY-R.top)*k);if(WSTAGE.view)WSTAGE.goto(s);else{c.at=null;enter(s);}});if(c.at)mark(c.at);if(WSTAGE.on)EYE.bindPanel(drawerEl);}
    else{const sec=drawerEl.querySelector('.wk-main');sec.addEventListener('wheel',ev=>{if(Math.abs(ev.deltaY)<8)return;ev.preventDefault();const t=performance.now();if(t-lastWheel<420)return;lastWheel=t;go(c.i+(ev.deltaY>0?1:-1));},{passive:false});}
    S.cursor=null;dirty=true;}
  /* where you stand: on the plan with the direction of the look, and on the ribbon */
  function mark(q){const c=cur;if(!c||!c.W)return;const y=document.getElementById('wk-you');if(y&&c.plan){y.style.display='';y.setAttribute('transform',c.plan.you(q.x,q.y,q.hx,q.hy));}const m=document.getElementById('wk-rx');if(m){m.style.display='';m.setAttribute('transform','translate('+(+m.dataset.w-10-c.W.at(c.W.CH,q.s)*(+m.dataset.w-20)/c.r.len).toFixed(1)+' 0)');}}
  function moved(q){const c=cur;if(!c||!c.W)return;c.at=q;const i=c.W.blockAt(q.s).i;if(i!==c.i){c.i=i;render();}else mark(q);}
  /* p: a turn from another street, the point where it starts and the way it heads */
  function enter(s,p){const c=ensure();if(!c)return;if(!WSTAGE.ok()){render();return;}const v=p&&p.v;if(v){c.W=v.W;c.i=c.W.blockAt(v.s).i;c.at=null;if(S.mlHi)S.mlHi=null;WSTAGE.open({r:c.r,s:v.s,dir:v.dir,side:v.side,v,enter:!!p.fly,mode:/bike|contraflow|path_/.test(v.f.type)||p.mode==='ride'?'ride':'walk',onMove:moved});render();return;}c.W=WSTREET.build(c.r);if(S.mlHi)S.mlHi=null;let at=s!=null?s:c.at?c.at.s:c.W.blocks[c.i].s0+6,dir=1;
    if(p){const q=c.W.proj(p.x,p.y,80);if(q)at=clamp(q[0],3,c.W.len-3);const P=c.W.pos(at,0);dir=p.tx!=null?((c.W.proj(p.tx,p.ty,90)||[at])[0]>=at?1:-1):P[2]*p.dx+P[3]*p.dy>=0?1:-1;}
    if(p&&p.see){if(p.mode==='ride'&&WSTAGE.flow(c.W,at,1)<0&&WSTAGE.flow(c.W,at,-1)>0)dir=-1;at=clamp(at-dir*8,3,c.W.len-3);}
    const md=p&&p.mode?p.mode:S.lens==='bike'||S.mode==='bike'?'ride':'walk';
    /* a ride starts with the traffic: on a street that runs the other way, from the far end of it (or of the block that was picked) */
    if(!p&&md==='ride'&&WSTAGE.flow(c.W,at,1)<0&&WSTAGE.flow(c.W,at,-1)>0){dir=-1;if(s==null&&!c.at){const b=c.W.blocks[c.i+1];at=c.i&&b?b.s0-4:c.W.len-6;}}c.at=null;
    WSTAGE.open({r:c.r,s:at,dir,enter:!p||!!p.fly,mode:md,onMove:moved});render();}
  /* off the street and back to the map: when the drawer closes, when another tab opens, or when a link in the text points at the map */
  function leave(){if(WSTAGE.on){WSTAGE.close();frame();}drawerEl.classList.remove('wk-on','wk-min');S.dview='ill';}
  function aside(){if(!WSTAGE.on)return;WSTAGE.close();render();}
  function frame(fly){const c=cur;if(!c)return;const b=c.B[c.i];let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const e of b.ed){x0=Math.min(x0,EMX[e]);x1=Math.max(x1,EMX[e]);y0=Math.min(y0,EMY[e]);y1=Math.max(y1,EMY[e]);}
    const t=fitBB([x0-140,y0-140,x1+140,y1+140],30);if(fly!==false)flyTo(t.cx,t.cy,clamp(t.s,0.9,2.4),450);}
  function go(i){const c=ensure();if(!c)return;i=clamp(i,0,c.B.length-1);if(WSTAGE.view){{const k=c.W.blocks.findIndex(q=>q.i===i);WSTAGE.goto(c.W.blocks[Math.max(0,k)].s0+(i?3:6));}return;}if(i===c.i&&drawerEl.querySelector('.wk'))return;c.i=i;c.at=null;render();frame();}
  function open(r,i,p){S.dview='walk';cur={r,B:SEC.blocks(r),i:i||0};/* a low window keeps its height for the street; the plan is one press away */small=isMobile()||mapEl.clientHeight<480;setDrawer(true);frame();if(WSTAGE.ok()){enter(null,p);/* on a phone the street gets the screen: the page scrolls to the map */if(isMobile()&&!p&&mapEl.scrollIntoView)mapEl.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}}
  document.addEventListener('keydown',ev=>{if(S.dview!=='walk'||!drawerOpen()||!cur)return;const t=ev.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'))return;
    if(ev.key==='ArrowLeft'){ev.preventDefault();go(cur.i+1);}else if(ev.key==='ArrowRight'){ev.preventDefault();go(cur.i-1);}
    else if(WSTAGE.view&&(ev.key==='ArrowUp'||ev.key==='ArrowDown')){ev.preventDefault();WSTAGE.key(ev.key==='ArrowUp'?1:-1);}
    else if(WSTAGE.view&&ev.key===' '&&!(t&&(t.tagName==='BUTTON'||t.getAttribute&&t.getAttribute('role')==='button'))){ev.preventDefault();WSTAGE.toggle();}});
  document.addEventListener('keyup',ev=>{if(WSTAGE.view&&(ev.key==='ArrowUp'||ev.key==='ArrowDown'))WSTAGE.key(0);});
  addEventListener('blur',()=>{if(WSTAGE.view)WSTAGE.key(0);});
  let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(S.dview==='walk'&&drawerOpen()&&cur)render();},180);});
  /* the street card offers the walk under the illustration */
  new MutationObserver(()=>{const card=document.getElementById('card');if(!(S.ent&&S.ent.t==='road'&&S.prof))return;if(card.querySelector('.wk-open'))return;const lead=card.querySelector('.st-lead');if(!lead)return;
    const b=document.createElement('button');b.type='button';b.className='wk-open';b.innerHTML=(S.lens==='bike'?'לרכוב לאורך הרחוב':'ללכת לאורך הרחוב')+' <span aria-hidden="true">←</span>';b.dataset.tip='ירידה לרחוב בתלת-ממד, מגובה העיניים. למטה אותו בלוק מלמעלה';b.onclick=()=>open(S.prof);lead.appendChild(b);}).observe(document.getElementById('card'),{childList:true});
  /* a claim, seen where it is true: the street at that place, with its sentence first */
  function see(e,o){if(!WSTAGE.ok())return;const r=EROAD[e]>=0?ROADS[EROAD[e]]:streetProfile(ES[e],e),j=r?r.edges.indexOf(e):-1;if(j<0)return;const pos=r.pos[j];if(S.prof!==r)openProfile(r,false);const k=SEC.blocks(r).findIndex(b=>pos>=b.a&&pos<b.b);STROLL.first(o.t);open(r,Math.max(0,k),{x:EMX[e],y:EMY[e],dx:0,dy:0,mode:o.md==='ride'||S.lens==='bike'?'ride':'walk',fly:true,see:1});}
  /* a proposal, seen from the street itself (FIXV) */
  function after(v){if(!WSTAGE.ok())return;if(S.prof!==v.r)openProfile(v.r,false);open(v.r,v.W.blockAt(v.s).i,{v,fly:true});}
  return {open,go,render,leave,aside,after,see,get cur(){return cur;},story};})();
/* the map while walking: the block you are in, outlined like a chosen segment */
function walkOverlay(c){if(S.dview!=='walk'||!drawerOpen()||!WALK.cur||WALK.cur.r!==S.prof)return;const b=WALK.cur.B[WALK.cur.i];if(!b)return;
  c.beginPath();for(const e of b.ed){const a=E[2*e],q=E[2*e+1];c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*q]),sy(NXY[2*q+1]));}
  c.strokeStyle='#121212';c.lineWidth=Math.max(9,V.s*18);c.stroke();c.strokeStyle='#fff';c.lineWidth=Math.max(4,V.s*8);c.stroke();
  const m=b.mid,at=WALK.cur.at,x=sx(at?at.x:EMX[m]),y=sy(at?at.y:EMY[m]);dot(c,x,y,7,'#d4220f','#fff',2.5);}
