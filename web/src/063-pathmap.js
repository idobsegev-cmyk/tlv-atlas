/* pathmap: begin */
/* ---------- the ways without cars on the map and in words (Ido, 31.12.2026: "not enough focus on car-free paths: what is good about them, what is not,
   where they could be improved; give them a score and a colour like a street"). Draws every named way in the colour of its score on every map view,
   says what is good and weak and what would mend it, and holds the city list. The "after" numbers are an estimate from the way's own components with
   the pipeline's formulas (pipeline/paths_v62.py); nothing here is written back or moves a street score ---------- */
const PATHMAP=(()=>{if(!PATHS)return null;const L_=PATHS.list,L=WAYS.L,GREY='#8d8980';
  /* ---------- the pieces: a short unnamed piece that touches a named way is drawn with it ---------- */
  let OWN=null;
  function own(){if(OWN)return OWN;OWN=new Int32Array(WAYS.n).fill(-1);L_.forEach((p,i)=>p.w.forEach(w=>OWN[w]=i));
    const G=new Map(),key=(x,y)=>Math.floor(x/16)+','+Math.floor(y/16),put=w=>{for(let k=L.st[w];k<L.st[w+1];k+=2){const q=key(L.xy[k],L.xy[k+1]);let a=G.get(q);if(!a)G.set(q,a=[]);a.push(w,L.xy[k],L.xy[k+1]);}};
    let front=[];for(let w=0;w<WAYS.n;w++)if(OWN[w]>=0){put(w);front.push(w);}
    for(let round=0;round<6&&front.length;round++){const next=[];for(let w=0;w<WAYS.n;w++){if(OWN[w]>=0)continue;const E_=WAYS.ends(w);let hit=-1;
        for(const[x,y] of E_){const cx=Math.floor(x/16),cy=Math.floor(y/16);for(let dx=-1;dx<=1&&hit<0;dx++)for(let dy=-1;dy<=1&&hit<0;dy++){const a=G.get((cx+dx)+','+(cy+dy));if(a)for(let j=0;j<a.length;j+=3)if(Math.hypot(a[j+1]-x,a[j+2]-y)<=16){hit=OWN[a[j]];break;}}if(hit>=0)break;}
        if(hit>=0)next.push([w,hit]);}
      front=[];for(const[w,i] of next){OWN[w]=i;put(w);front.push(w);}}
    return OWN;}
  const covered=w=>own()[w]>=0;
  /* ---------- what would mend a way, and what it would do to its score ---------- */
  const wm=q=>{let s=0,w=0;for(const[v,k] of q)if(v!=null){s+=v*k;w+=k;}return w?s/w:NaN;};
  const WW={car:14,dest:24,cross:9.5,shade:9.5,width:9.5},BW={path:60,net:15,comf:25};
  function calc(p,cw,cb){const walk=wm(Object.keys(WW).map(k=>[cw[k],WW[k]])),wo=wm(Object.keys(WW).filter(k=>k!=='dest').map(k=>[cw[k],WW[k]]));
    const bike=p.ride===1?wm(Object.keys(BW).map(k=>[cb[k],BW[k]])):p.ride===0?cb.street:NaN,own_=bike===bike?(0.5*wo+0.3*bike)/0.8:wo;
    return{walk,bike,score:p.surr==null?NaN:Math.min(Math.cbrt(own_/100)*Math.pow(p.surr/100,2/3)*100,p.surr+15)};}
  const under=p=>p.k===4||p.k===6;
  const pieces=p=>p.w.map(w=>L.xy.slice(L.st[w],L.st[w+1]));
  /* points every step metres along the way */
  function along(p,step){const out=[];for(const xy of pieces(p)){let rest=step/2;for(let k=2;k<xy.length;k+=2){const ax=xy[k-2],ay=xy[k-1],dx=xy[k]-ax,dy=xy[k+1]-ay,d=Math.hypot(dx,dy);let t=rest;for(;t<=d;t+=step)out.push([ax+dx*t/d,ay+dy*t/d]);rest=t-d;}}return out;}
  const onEdge=(x,y,r)=>{const e=nearestEdgeAt(x,y,r);if(e<0)return null;const a=E[2*e],b=E[2*e+1],ax=NXY[2*a],ay=NXY[2*a+1],dx=NXY[2*b]-ax,dy=NXY[2*b+1]-ay,t=clamp(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1),0,1);return{e,x:ax+t*dx,y:ay+t*dy,d:Math.hypot(ax+t*dx-x,ay+t*dy-y)};};
  const stName=j=>P.rail_now.n[j].split(' · ').pop().replace('ארלוזרוב','ארלוזורוב');
  const AN=new Map();
  function analyse(i){let r=AN.get(i);if(r)return r;const p=L_[i],good=[],bad=[],fix=[],cw={...p.cw},cb={...p.cb},nE=p.ent.length,gap=nE>1?p.len/(nE-1):p.len;
    const G=(t,spot)=>good.push({t,spot}),B=(t,spot)=>bad.push({t,spot}),ents={rings:p.ent.map(e=>[e[0],e[1]])};let extra=0;
    G('בלי מכוניות לכל אורכו: '+fmtM(p.len),{});
    if(p.span&&p.span.net!=null&&p.span.net-p.span.way>=50)G('מקצר '+fmtM(Math.round((p.span.net-p.span.way)/10)*10)+' לעומת הרחובות',{rings:[p.span.a,p.span.b].map(j=>[p.ent[j][0],p.ent[j][1]])});
    if(p.cw.dest!=null&&p.cw.dest>=75)G('הצרכים היומיים קרובים לכניסות',ents);
    if(p.st.length&&p.st[0][1]<=400){const j=p.st[0][0];G('תחנת '+stName(j)+' במרחק '+fmtM(p.st[0][1]),{rings:[[P.rail_now.xy[2*j],P.rail_now.xy[2*j+1]]]});}
    if(p.pop10>=8000)G(nice(p.pop10)+' תושבים עד 10 דקות ממנו',ents);
    if(p.shade!=null&&p.shade>=50)G(p.shade+'% מהדרך בצל',{trees:true});
    if(p.width!=null&&p.width>=3)G('רחב: '+p.width+' מ׳',{});
    if(p.shade!=null&&p.shade<30&&!under(p)){B('מעט צל: '+p.shade+'% מהדרך',{});
      const v=Math.max(cw.shade||0,78),dv=(v-(cw.shade||0))/3;cw.shade=v;if(cb.comf!=null)cb.comf+=dv;if(cb.street!=null)cb.street+=dv/10;
      fix.push({t:'לשתול עצים או להוסיף הצללה',why:'היום '+p.shade+'% מהדרך בצל. החישוב מניח 50%.',spot:{trees:true}});}
    if(p.width!=null&&p.width<2.5){B('צר: '+p.width+' מ׳',{});cw.width=Math.max(cw.width||0,75);if(cb.path!=null&&p.ride===1)cb.path=100;
      fix.push({t:p.ride===1&&p.pop10>=5000?'להרחיב ל-3 מ׳ ולהפריד בין הולכים לרוכבים':'להרחיב ל-3 מ׳',why:'היום '+p.width+' מ׳, לפי שכבת העירייה.',spot:{double:true}});}
    else if(p.ride===1&&p.width!=null&&p.width<3.5&&p.pop10>=8000)fix.push({t:'להפריד בין הולכים לרוכבים',why:'רוחב '+p.width+' מ׳ ו-'+nice(p.pop10)+' תושבים בהישג הליכה. ההפרדה לא נמדדת בציון.',spot:{double:true}});
    if(p.len>250&&(nE<2||gap>250)){let far=null,fd=149;for(const q of along(p,20)){let d=1e9;for(const e of p.ent)d=Math.min(d,Math.hypot(e[0]-q[0],e[1]-q[1]));if(d>fd){const s=onEdge(q[0],q[1],100);if(s&&s.d>15){fd=d;far={q,s};}}}
      B(nE<2?'כניסה אחת בלבד':'כניסות רחוקות זו מזו: בממוצע כל '+nice(Math.round(gap))+' מ׳',ents);
      if(far){extra=1;fix.push({t:'כניסה נוספת מהרחוב',why:'הנקודה הזו '+fmtM(Math.round(fd/10)*10)+' מהכניסה הקרובה, ורחוב עובר '+nice(Math.round(far.s.d))+' מ׳ ממנה.',spot:{rings:[far.q],conn:[[far.q[0],far.q[1],far.s.x,far.s.y]]}});}}
    for(const d of p.dead){const s=onEdge(d[0],d[1],150);B('קצה שלא מגיע לרחוב',{rings:[d]});if(s){extra=1;fix.push({t:'לחבר את הקצה לרחוב',why:'לפי המפה הדרך נגמרת '+nice(Math.round(s.d))+' מ׳ מהרחוב. ייתכן שיש שם כניסה שלא מופתה.',spot:{rings:[d],conn:[[d[0],d[1],s.x,s.y]]}});}break;}
    if(extra&&cw.cross!=null){const s=p.len/Math.max(1,nE);cw.cross=Math.max(cw.cross,clamp((400-s)/200,0,1)*100);}
    const hard=p.ent.filter(e=>e[2]>=0&&EPED[e[2]]!==1&&CF.xing[e[2]]<0.35);
    if(hard.length){const spot={rings:hard.map(e=>[e[0],e[1]])};B((hard.length===1?'בכניסה אחת':'ב-'+hard.length+' כניסות')+' הרחוב קשה לחצייה',spot);fix.push({t:'מעבר חצייה מוגן בכניסה',why:'ציון חציית הרחוב שם נמוך מ-35. החצייה לא נכנסת לציון השביל.',spot});}
    if(p.lit!=null&&p.lit<60){B('תאורה רק ב-'+p.lit+'% מהדרך',{lamps:true});fix.push({t:'תאורה לאורך הדרך',why:'לפי OpenStreetMap. התאורה לא נכנסת לציון.',spot:{lamps:true}});}
    if(p.busy>=40)B(p.busy+'% מהדרך צמודים לכביש עמוס',{});
    if(p.steps>=10)B('כ-'+nice(p.steps)+' מ׳ מדרגות',{});
    const a=calc(p,p.cw,p.cb),b=calc(p,cw,cb),up=(k)=>{if(p[k]==null)return null;const d=b[k]-a[k];return Math.min(100,p[k]+(d>0?Math.round(d):0));};
    r={good,bad,fix,after:{score:up('score'),walk:up('walk'),bike:up('bike'),transit:p.transit},net:false};AN.set(i,r);return r;}
  /* the calm cycling network near a way: looked for only when its card opens */
  function network(i){const r=analyse(i),p=L_[i];if(r.net||p.bike==null)return r;r.net=true;const seeds=[];for(const e of p.ent)if(e[2]>=0)seeds.push([E[2*e[2]],Math.hypot(NXY[2*E[2*e[2]]]-e[0],NXY[2*E[2*e[2]]+1]-e[1])]);
    if(!seeds.length)return r;const R=STRONG.net('bike',true),T=STRONG.walk(seeds,1500);let bn=-1,bd=1e9;for(let n=0;n<N;n++)if(R.node[n]>=0&&T.dist[n]<bd){bd=T.dist[n];bn=n;}
    if(bd<=60){r.good.push({t:'מחובר לרשת האופניים הרגועה',spot:{}});return r;}
    const spot=bn>=0?{ed:STRONG.trace(T,bn),rings:[[NXY[2*bn],NXY[2*bn+1]]]}:{rings:p.ent.map(e=>[e[0],e[1]])};
    r.bad.push({t:bn>=0?'רשת האופניים הרגועה '+fmtM(Math.round(bd/10)*10)+' ממנו':'רשת האופניים הרגועה יותר מ-1.5 ק״מ ממנו',spot});
    if(bn>=0&&bd<=800)r.fix.push({t:'לחבר לרשת האופניים הרגועה',why:'הדרך הקצרה מהכניסה אל הרשת, '+fmtM(Math.round(bd/10)*10)+'. ההשפעה על הציון לא מוערכת.',spot});
    return r;}
  /* ---------- the number a way is coloured by ---------- */
  const scen=()=>S.scen&&!S.origin;
  function raw(p,i){const k=S.lens||'score';if(scen()){const v=analyse(i).after[k];return v==null?NaN:v/100;}return p[k]==null?NaN:p[k]/100;}
  const IX=new Map(L_.map((p,i)=>[p,i])),val=p=>raw(p,IX.get(p));
  const colOf=(p,i)=>{const v=raw(p,i);return v===v?colRG(v):GREY;};
  /* ---------- on the map ---------- */
  const big=p=>p.len>=600||p.pop10>=6000;
  const seen=p=>V.s>=0.3?true:V.s>=0.17?p.len>=150:big(p);
  const width=()=>Math.min(8,Math.max(V.s<0.17?1.7:3,(0.75+V.s*2.6)*1.6));
  function draw(c){if(S.origin)return;const O=own(),[X0,Y0,X1,Y1]=viewRect(30/V.s),by=new Map();
    for(let w=0;w<WAYS.n;w++){const i=O[w];if(i<0)continue;const p=L_[i];if(!seen(p)||p.bb[2]<X0||p.bb[0]>X1||p.bb[3]<Y0||p.bb[1]>Y1)continue;const col=colOf(p,i);let a=by.get(col);if(!a)by.set(col,a=[]);a.push(w);}
    const w_=width(),path=a=>{c.beginPath();for(const w of a){c.moveTo(sx(L.xy[L.st[w]]),sy(L.xy[L.st[w]+1]));for(let k=L.st[w]+2;k<L.st[w+1];k+=2)c.lineTo(sx(L.xy[k]),sy(L.xy[k+1]));}};
    c.save();c.lineCap='round';c.lineJoin='round';c.setLineDash([]);
    for(const a of by.values()){path(a);c.strokeStyle='#fbfaf7';c.lineWidth=w_+2.6;c.stroke();}
    for(const[col,a] of by){path(a);c.strokeStyle=col;c.lineWidth=w_;c.stroke();}
    /* a fine white stitch down the middle, close up only: a way without cars, not a street */
    if(V.s>=0.55){c.setLineDash([0.1,w_*2.8]);c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=Math.max(1,w_*0.28);for(const a of by.values()){path(a);c.stroke();}}
    c.restore();}
  function hit(x,y){if(S.origin)return null;const O=own(),tol=Math.max(7,HITPX)/V.s;let best=-1,bd=tol;
    for(let w=0;w<WAYS.n;w++){const i=O[w];if(i<0)continue;const p=L_[i];if(x<p.bb[0]-tol||x>p.bb[2]+tol||y<p.bb[1]-tol||y>p.bb[3]+tol||!seen(p))continue;for(let k=L.st[w];k<L.st[w+1]-2;k+=2){const d=segDistW(x,y,L.xy[k],L.xy[k+1],L.xy[k+2],L.xy[k+3]);if(d<bd){bd=d;best=i;}}}
    if(best<0||nearestEdgeAt(x,y,Math.max(0.5,bd-1.5/V.s))>=0)return null;return{t:'path',i:best};}
  /* ---------- the chosen point of a card, drawn ---------- */
  let SPOT=null;
  function overlay(c){if(!SPOT||!S.ent||S.ent.t!=='path'||S.ent.i!==SPOT.i)return;const p=L_[SPOT.i],s=SPOT.spot,col=colOf(p,SPOT.i),w=Math.max(5,width()+2);c.save();c.lineCap='round';c.lineJoin='round';c.setLineDash([]);
    if(s.ed&&s.ed.length)SCN.lit(c,s.ed,w);
    if(s.double){for(const[col_,lw] of[['#fff',w*2.6],[col,w*1.9],['#fff',Math.max(1.5,w*0.3)]]){c.beginPath();for(const xy of pieces(p)){c.moveTo(sx(xy[0]),sy(xy[1]));for(let k=2;k<xy.length;k+=2)c.lineTo(sx(xy[k]),sy(xy[k+1]));}c.strokeStyle=col_;c.lineWidth=lw;c.stroke();}}
    for(const q of s.conn||[]){c.beginPath();c.moveTo(sx(q[0]),sy(q[1]));c.lineTo(sx(q[2]),sy(q[3]));c.strokeStyle='#fff';c.lineWidth=w+4;c.stroke();c.setLineDash([w,w*1.4]);c.strokeStyle=colRG(0.9);c.lineWidth=w;c.stroke();c.setLineDash([]);}
    const step=Math.max(14,22/V.s);
    if(s.trees)for(const[x,y] of along(p,step)){c.beginPath();c.arc(sx(x),sy(y),Math.max(4,Math.min(11,V.s*5)),0,7);c.fillStyle='rgba(47,125,79,.55)';c.fill();c.strokeStyle='#fff';c.lineWidth=1.5;c.stroke();}
    if(s.lamps)for(const[x,y] of along(p,step)){c.beginPath();c.arc(sx(x),sy(y),4,0,7);c.fillStyle='#f2c14e';c.fill();c.strokeStyle='#fff';c.lineWidth=2;c.stroke();}
    for(const[x,y] of s.rings||[]){c.beginPath();c.arc(sx(x),sy(y),12,0,7);c.strokeStyle='#fff';c.lineWidth=7;c.stroke();c.strokeStyle=col;c.lineWidth=3.5;c.stroke();}
    c.restore();}
  function goSpot(p,s){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const add=(x,y)=>{x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);};
    for(const q of s.rings||[])add(q[0],q[1]);for(const q of s.conn||[]){add(q[0],q[1]);add(q[2],q[3]);}for(const e of s.ed||[]){add(EMX[e],EMY[e]);}
    if(x0>x1||s.trees||s.lamps||s.double){add(p.bb[0],p.bb[1]);add(p.bb[2],p.bb[3]);}
    if(isMobile()&&typeof MOB!=='undefined'&&MOB.on())MOB.peek(true);bump();const t=fitBB([x0-90,y0-90,x1+90,y1+90],30);flyTo(t.cx,t.cy,Math.min(t.s,2),500);}
  /* ---------- in the card of a way ---------- */
  const dot=v=>'<i style="background:'+colRG(v)+'"></i>';
  function section(i){const r=network(i),p=L_[i],rows=(list,k,v)=>list.map((o,j)=>'<button type="button" data-pf="'+k+j+'">'+dot(v)+'<span>'+esc(o.t)+(o.why?' <small>'+esc(o.why)+'</small>':'')+'</span></button>').join('');
    const a=r.after.score,gain=a!=null&&p.score!=null?a-p.score:0;
    return '<section class="pfix">'+lbl('מה טוב','')+'<div class="srank">'+rows(r.good,'g',0.92)+'</div>'+
      lbl('מה לא','')+(r.bad.length?'<div class="srank">'+rows(r.bad,'b',0.12)+'</div>':'<p class="note">לא נמצאה חולשה במה שנמדד.</p>')+
      lbl('איפה לשפר',gain>0?'ציון '+p.score+' ← '+a:'')+(r.fix.length?'<div class="srank">'+rows(r.fix,'f',0.62)+'</div>':'<p class="note">אין תיקון שהנתונים תומכים בו.</p>')+
      '<p class="note">'+(gain>0?'הציון אחרי התיקונים הוא הערכה, בנוסחאות של ציון השביל. הוא לא משנה ציוני רחובות. ':'')+(p.lit==null?'תאורה: אין נתון. ':'')+(p.width==null?'רוחב: אין נתון.':'')+'</p></section>';}
  function bind(root,i){const sec=root.querySelector('.pfix');if(!sec)return;const r=analyse(i);sec.querySelectorAll('[data-pf]').forEach(b=>b.onclick=()=>{const k=b.dataset.pf[0],o=(k==='g'?r.good:k==='b'?r.bad:r.fix)[+b.dataset.pf.slice(1)];
      sec.querySelectorAll('[data-pf]').forEach(x=>x.setAttribute('aria-pressed',x===b));SPOT={i,spot:o.spot};ARG.drop();S.arg=null;goSpot(L_[i],o.spot);});}
  /* ---------- the city's ways ---------- */
  const scored=()=>L_.map((p,i)=>({p,i,v:raw(p,i)})).filter(o=>o.v===o.v);
  function totals(q){let len=0,sum=0;const band=[0,0,0];for(const o of q){len+=o.p.len;sum+=o.v*o.p.len;band[o.v>=0.7?0:o.v>=0.45?1:2]+=o.p.len;}return{n:q.length,km:len/1000,avg:len?sum/len:NaN,band};}
  const worth=i=>{const r=analyse(i),p=L_[i];return r.after.score==null||p.score==null?0:(r.after.score-p.score)*p.pop10;};
  let NEARP=null;
  function near(){if(NEARP!=null)return NEARP;const seeds=[];for(const p of L_)if(p.score!=null)for(const e of p.ent)if(e[2]>=0)seeds.push(E[2*e[2]],E[2*e[2]+1]);
    const d=dijkstra(seeds,new Float32Array(seeds.length),400);let on=0,all=0;for(let j=0;j<NA;j++){all+=APOP[j];if(d[ANODE[j]]+AOFF[j]<=400)on+=APOP[j];}return NEARP=all?100*on/all:0;}
  const row=(o,sub)=>'<button type="button" data-pm="'+o.i+'"><i style="background:'+colRG(o.v)+'"></i><span>'+esc(o.p.n)+' <small>'+(sub||Math.round(o.v*100)+' · '+fmtM(o.p.len))+'</small></span></button>';
  const rowsBox=q=>'<div class="srank">'+q+'</div>';
  const open_=()=>{NAV.src='card';card(0);};
  function card(){S.ent={t:'paths',i:0};bump();const q=scored(),T=totals(q),list=q.filter(o=>o.p.len>=150&&o.p.pop10>=500),
      best=[...list].sort((a,b)=>b.v-a.v||b.p.pop10-a.p.pop10).slice(0,6),worst=[...list].sort((a,b)=>a.v-b.v||b.p.pop10-a.p.pop10).slice(0,6),fx=list.map(o=>({o,w:worth(o.i)})).filter(o=>o.w>0).sort((a,b)=>b.w-a.w).slice(0,6);
    const bar='<p class="pbands" aria-hidden="true">'+T.band.map((m,k)=>'<i style="flex:'+Math.max(1,Math.round(m))+';background:'+colRG([0.85,0.57,0.25][k])+'"></i>').join('')+'</p>';
    showCard(head('שבילים בלי מכוניות',(S.lens?'ציון '+lensName():'ציון משולב')+(scen()?' · אחרי התיקונים, בהערכה':''),T.avg===T.avg?colRG(T.avg):null)+
      '<section>'+tiles([[String(T.n),'שבילים עם ציון'],[Math.round(T.km)+' ק״מ','אורך כולל'],[Math.round(T.avg*100),'ציון ממוצע, לפי אורך'],[Math.round(near())+'%','מהתושבים עד 5 דקות משביל']])+bar+
      '<p class="note">'+['70 ומעלה','45 עד 70','מתחת ל-45'].map((t,k)=>t+': '+Math.round(T.band[k]/1000)+' ק״מ').join(' · ')+'</p></section>'+
      '<section>'+lbl('הטובים ביותר','')+rowsBox(best.map(o=>row(o)).join(''))+lbl('החלשים ביותר','')+rowsBox(worst.map(o=>row(o)).join(''))+
      lbl('הכי משתלם לתקן','שיפור בציון כפול תושבים')+rowsBox(fx.map(x=>{const p=x.o.p,r=analyse(x.o.i);return row(x.o,p.score+' ← '+r.after.score+' · '+nice(p.pop10)+' תושבים · '+esc(r.fix[0]?r.fix[0].t:''));}).join(''))+'</section>'+
      '<section class="foot">'+src('שבילים, גשרים ומעברים בלי מכוניות: שכבות עיריית תל אביב-יפו ו-OpenStreetMap. הציון מחושב כמו ברחוב, ממה שאפשר למדוד. "אחרי התיקונים" הוא הערכה ולא תחזית. קטעים קצרים שלא מתחברים לשביל עם ציון נשארים אפורים.')+'</section>',bindRows);}
  const bindRows=root=>{root.querySelectorAll('[data-pm]').forEach(b=>b.onclick=()=>{NAV.src='card';PATHS.go(+b.dataset.pm);});root.querySelectorAll('[data-pall]').forEach(b=>b.onclick=open_);};
  const all='<button type="button" class="ax-f" data-pall>כל השבילים: הטובים, החלשים ומה כדאי לתקן</button>';
  /* the block on the city card (h<0) and on a neighbourhood */
  function cityHTML(h){const q=scored().filter(o=>h<0||o.p.h.includes(h)),T=totals(q);if(!q.length)return '';
    const top=[...q].filter(o=>o.p.len>=100).sort((a,b)=>b.p.pop10-a.p.pop10).slice(0,h<0?0:4);
    return '<section class="stcity pcity">'+lbl('שבילים בלי מכוניות',h<0?'':'כאן')+'<div class="srank"><button type="button" data-pall><i style="background:'+colRG(T.avg)+'"></i><span>'+T.n+' שבילים, '+(T.km<10?T.km.toFixed(1):Math.round(T.km))+' ק״מ <small>ציון ממוצע '+Math.round(T.avg*100)+'</small></span></button>'+top.map(o=>row(o)).join('')+'</div>'+all+'</section>';}
  /* on a street: the ways that leave it */
  function attach(box){const e=S.ent;if(!e||e.t!=='road'&&e.t!=='seg')return;const sid=e.t==='road'?e.sid:ES[e.e];if(sid==null||!goodName(SNAMES[sid]))return;
    const q=scored().filter(o=>o.p.ent.some(n=>n[2]>=0&&ES[n[2]]===sid)).sort((a,b)=>b.p.pop10-a.p.pop10).slice(0,5);if(!q.length)return;
    const d=document.createElement('div');d.innerHTML='<section class="stcity pcity">'+lbl('שבילים שיוצאים מהרחוב','')+rowsBox(q.map(o=>row(o)).join(''))+'</section>';const s=d.firstChild,foot=box.querySelector('section.foot');
    if(foot)foot.parentNode.insertBefore(s,foot);else box.appendChild(s);bindRows(s);}
  return{own,covered,draw,hit,overlay,val,analyse,section,bind,card,open:open_,cityHTML,bindRows,attach,totals:()=>totals(scored()),reset:()=>{SPOT=null;}};})();
/* pathmap: end */
