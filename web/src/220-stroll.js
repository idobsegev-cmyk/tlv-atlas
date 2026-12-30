/* stroll: begin */
/* the story of a walk, told where you stand (street view). One sentence at a time over the street, a line for the noise that grows longer, thicker
   and redder with it, a crossing drawn at its real width with cars at their real rate, and the edges of the picture warm or calm by the score of the place.
   The drawer keeps the story so far. At the end of a street the walk goes on: straight on where there is such a street, otherwise the most pleasant
   turn. A trip is a whole way (a way of the lists, a bicycle ride): its streets one after the other, to its end. */
const STROLL=(()=>{let box=null,nar=null,mood=null,pill=null,on=false,q0=null,B=null,fired=null,last=0,lastC=0,cur=null,LOG=[],trip=null,been=[],raf=0,X=null,nz=0,nzT=0,said='',quietC=0;
  const still=()=>calmUI(),NUM=['','אחד','שני','שלושה','ארבעה','חמישה','שישה','שבעה','שמונה','תשעה','עשרה'],num=n=>NUM[n]||String(n);
  const m5=v=>Math.max(5,Math.round(v/5)*5);
  /* a street in a sentence: with the word street, unless its name has a word of its own */
  const st_=n=>!n?'רחוב בלי שם':/^(דרך|שדרות|שד׳|כיכר|ככר|כביש|נתיבי|מעלה|סמטת|סמטה|ה?טיילת|רחבת|מדרחוב|רחוב|משעול|מבוא|גשר)/.test(n)?n:'רחוב '+n;
  /* ---------- the street as a run of 10 m bins: noise, shade, lens scores, cars, path ---------- */
  function prof(r){const k='_strl'+S.future;if(r[k])return r[k];const n=Math.ceil(r.len/10)+1,o={n,db:new Float32Array(n),sh:new Float32Array(n),walk:new Float32Array(n),bike:new Float32Array(n),veh:new Float32Array(n),path:new Float32Array(n)},w=new Float32Array(n);
    r.edges.forEach((e,j)=>{const a=Math.max(0,Math.floor((r.pos[j]-26)/10)),b=Math.min(n-1,Math.ceil((r.pos[j]+26)/10));for(let i=a;i<=b;i++){const g=EW[e]*Math.exp(-0.5*((i*10-r.pos[j])/11)**2);w[i]+=g;o.db[i]+=g*ENDB[e];o.sh[i]+=g*SH[e];const s=LS.walk[e],t=LS.bike[e];o.walk[i]+=g*(s===s?s:.5);o.bike[i]+=g*(t===t?t:.5);o.veh[i]+=g*(EPED[e]===1?0:EVEH[e]*100);o.path[i]+=g*(EBK[e]?1:0);}});
    for(let i=0;i<n;i++){let j=i;if(!w[j]){let d=1;while(d<n&&!w[Math.max(0,i-d)]&&!w[Math.min(n-1,i+d)])d++;j=w[Math.max(0,i-d)]?Math.max(0,i-d):Math.min(n-1,i+d);}if(j!==i&&w[j]>0)for(const a of [o.db,o.sh,o.walk,o.bike,o.veh,o.path])a[i]=j<i?a[j]:a[j]/w[j];else if(w[i])for(const a of [o.db,o.sh,o.walk,o.bike,o.veh,o.path])a[i]/=w[i];}
    return r[k]=o;}
  const val=(P_,k,c)=>P_[k][clamp(Math.round(c/10),0,P_.n-1)];
  /* cars: a day's count is spread over 06:00-22:00 */
  /* the first sentence of a ride, where there is no path to ride on */
  const startOn=(r,c,dw)=>{const q=rideRun(r,dw).filter(z=>(z.c-c)*dw<=6).pop();return q&&/other|against|allowed/.test(q.why)?ON(q,null,0):'';};
  const every=v=>{const s=57600/Math.max(1,v);return s>=90?'כל '+(s>=170?Math.round(s/60)+' דקות':'שתי דקות'):s>=7?'כל '+(s>=20?m5(s):Math.round(s))+' שניות':'';};
  const cars=v=>v<700?'כמעט אין כאן מכוניות':every(v)?'מכונית עוברת כאן '+every(v):'עוברות כאן כ-'+Math.round(v/960)+' מכוניות בדקה';
  const loud=d=>d<=55?'שקט':d<=60?'רחוב רגוע':d<=65?'המיה של תנועה':d<=70?'רועש':'רועש מאוד';
  /* ---------- the story of one street, one way, by place ---------- */
  function beats(r,dw,md){const P_=prof(r),out=[],L=EYE.X.centre(r),at=(c,t,k,pr,o)=>out.push({c,t,k,pr:pr||1,...o});const hand=s=>s*dw>0?'מימינך':'משמאלך';
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<L.nb;i++){x0=Math.min(x0,L.X[i]);x1=Math.max(x1,L.X[i]);y0=Math.min(y0,L.Y[i]);y1=Math.max(y1,L.Y[i]);}
    const near=(x,y,R)=>{if(x<x0-R||x>x1+R||y<y0-R||y>y1+R)return null;let b=-1,bd=R*R;for(let i=0;i<L.nb;i++){const d=(L.X[i]-x)**2+(L.Y[i]-y)**2;if(d<bd){bd=d;b=i;}}return b<0?null:{c:b*EYE.X.ST,side:((x-L.X[b])*L.DY[b]-(y-L.Y[b])*L.DX[b])>0?1:-1,d:Math.sqrt(bd)};};
    const pts=(k,R)=>{const s=P[k],o=[];for(let i=0;i<s.xy.length/2;i++){const p=near(s.xy[2*i],s.xy[2*i+1],R);if(p)o.push({...p,i});}return o.sort((a,b)=>(a.c-b.c)*dw);};
    /* places to sit: groups with no more than 24 m between one and the next */
    {const C=pts('cafe',30);let g=[];const flush=()=>{if(!g.length)return;const a=g.filter(p=>p.side*dw>0).length,b=g.length-a,n=g.length,sp=Math.abs(g[n-1].c-g[0].c);const c=g[0].c;
        if(n===1)at(c,hand(g[0].side)+' בית קפה או מסעדה.','cafe',1);
        else if(n<=4)at(c,a&&b?'לצידך '+num(n)+' בתי קפה ומסעדות, משני צדי הרחוב.':hand(g[0].side)+' '+num(n)+' בתי קפה ומסעדות.','cafe',2);
        else if(sp<22)at(c,hand(g[0].side)+', בכתובת אחת, '+n+' בתי קפה ומסעדות.','cafe',2);
        else at(c,'מכאן מתחיל רצף: '+n+' בתי קפה ומסעדות ב-'+m5(sp+10)+' המטרים הבאים.','cafe',3);g=[];};
      for(const p of C){if(g.length&&(Math.abs(p.c-g[g.length-1].c)>24||Math.abs(p.c-g[0].c)>140))flush();g.push(p);}flush();}
    /* stations: one line on the way, and one at the door */
    {const s=P.rail_now,seen=new Set();for(let i=0;i<s.n.length;i++){const p=near(s.xy[2*i],s.xy[2*i+1],95);if(!p||seen.has(s.n[i]))continue;seen.add(s.n[i]);const nm=s.l[i]==='rail'?'תחנת הרכבת '+s.n[i]:'תחנת הרק״ל '+s.n[i];at(p.c,nm+(p.d<45?' ממש כאן, '+hand(p.side)+'.':' '+m5(p.d)+' מ׳ מכאן, '+hand(p.side)+'.'),'rail',5);if(p.c*dw+(dw<0?r.len:0)>190)at(p.c-dw*130,'עוד כ-130 מ׳: '+nm+'.','rail1',2);}}
    if(S.future){const s=P.rail_future;for(let i=0;i<s.n.length;i++){if(s.l[i]!=='סגול'&&s.l[i]!=='ירוק')continue;const p=near(s.xy[2*i],s.xy[2*i+1],80);if(p)at(p.c,'כאן תעמוד תחנת '+s.n[i]+' של הקו ה'+s.l[i]+'.','rail',4);}}
    /* buses: how long one waits at rush hour */
    {const seen=new Set();for(let i=0;i<NSTOP;i++){const h=BUSSTOPS.peak[i]/2;if(h<8)continue;const p=near(BUSSTOPS.xy[2*i],BUSSTOPS.xy[2*i+1],24);if(!p||(p.side*dw<0))continue;const k=Math.round(p.c/60);if(seen.has(k))continue;seen.add(k);const w=60/h;at(p.c,'תחנת אוטובוס. בשעת שיא '+(w<1.5?'עוצר כאן אוטובוס כמעט כל דקה.':'עוצר כאן אוטובוס כל '+(w<2.5?'שתי':Math.round(w))+' דקות.'),'bus',h>=20?2:1);}}
    /* gardens, squares and landmarks beside the street */
    {const gov=new Set(PLACES.filter(p=>p.c==='gov').map(p=>p.n)),nm=l=>l.replace(/^חורשה (?=[^ ])/,'חורשת ').replace(/^גינה (?=[^ ])/,'גינת ').replace(/^פארק גדול /,'פארק ');
      for(const o of EYE.X.passList()){if(o.k==='g')at(o.s,hand(o.side)+' '+nm(/^(גן|גינ|פארק|כיכר|חורש|בוסתן|טיילת)/.test(o.label)?o.label:'גינה '+o.label)+'.','green',3);else if(o.k==='q')at(o.s,o.label+' '+hand(o.side)+'.','green',3);else if(o.k==='p'&&!gov.has(o.label))at(o.s,hand(o.side)+' '+o.label+'.','place',2);}
      for(const o of DEST){const p=near(o.x,o.y,110);if(p)at(p.c,p.d<45?'הגעת אל '+o.n+'.':hand(p.side)+' '+o.n+'.','dest',4);}}
    /* what changes along the way: shade, noise, the bicycle path */
    {const n=P_.n,st=dw>0?1:-1,i0=dw>0?0:n-1,go=md==='bike'?'רוכבים':'הולכים',V=(A,k)=>A[k%A.length];let inS=null,db=null,ls=-99,ld=-99,a_=0,b_=0,c_=0,d_=0;
      for(let q=0,i=i0;q<n;q++,i+=st){const a=P_.sh[i],d=P_.db[i];if(inS==null){inS=a>=45;db=d;continue;}
        if(!inS&&a>=52&&q-ls>7){at(i*10,V(['נכנסים לצל. העצים סוגרים מעל המדרכה.','שוב צל, ונעים יותר ללכת.'.replace('ללכת',md==='bike'?'לרכוב':'ללכת'),'עצים גדולים משני צדי הדרך, ורוב המדרכה בצל.'],a_++),'shade',3);inS=true;ls=q;}
        else if(inS&&a<=22&&q-ls>7){at(i*10,V(['הצל נגמר. מכאן '+go+' בשמש.','יוצאים מהצל.','כאן אין עצים שיסתירו את השמש.'],b_++),'sun',3);inS=false;ls=q;}
        if(d-db>=5&&q-ld>12){at(i*10,V(['נהיה רועש יותר','הרעש חוזר','מכאן צריך להרים את הקול'],c_++)+why(r,i*10,P_),'loud',3);db=d;ld=q;}else if(db-d>=5&&q-ld>12){at(i*10,V(d<=60?['הרעש נשאר מאחור.','נהיה שקט. אפשר לדבר בלי להרים את הקול.']:['קצת פחות רועש.','הרעש יורד.'],d_++),'calm',3);db=d;ld=q;}
}}
    /* a rider: what one rides on this way, and every place where it changes: a path may serve only the other direction, and then one is brought down to the road */
    if(md==='bike'){const R_=rideRun(r,dw);let was=null;for(const q of R_){if(was&&q.len>=45&&(q.why!==was.why||q.sd!==was.sd))at(q.c,ON(q,was,val(P_,'veh',q.c)),q.why==='path'?'path':'nopath',5);if(!was||q.len>=45)was=q;}}
    /* stretches with nothing to tell get what is most felt there */
    {const have=out.map(b=>b.c).sort((a,b)=>a-b),used=new Set();const step=95;for(let c=dw>0?45:r.len-45;c>20&&c<r.len-20;c+=dw*step){if(have.some(v=>Math.abs(v-c)<42))continue;const T=feelAt(r,P_,c,md);const t=T.find(z=>!used.has(z[0]));if(!t)continue;used.add(t[0]);if(used.size>5)used.clear();at(c,t[1],'feel',1);}}
    /* one thing at a time: of two that fall together the stronger is told, and small things keep quiet beside big ones */
    out.sort((a,b)=>b.pr-a.pr);const keep=[];for(const b of out)if(!keep.some(o=>Math.abs(o.c-b.c)<(b.pr===1?34:b.k===o.k?30:13)))keep.push(b);return keep.sort((a,b)=>(a.c-b.c)*dw);}
  /* the way along the street in the direction one faces, as runs of one kind of riding (WSTREET.rideAt), in the order they are met */
  function rideRun(r,dw){const W=WALK.cur&&WALK.cur.r===r&&WALK.cur.W||WSTAGE.W,o=[];if(!W||!W.sOfP)return o;const n=Math.ceil(r.len/10);for(let q=0;q<=n;q++){const c=dw>0?q*10:r.len-q*10;if(c<0||c>r.len)continue;let k='',sd=null;try{const b=W.blockAt(W.sOfP(c)),z=WSTREET.rideAt(b,dw);k=z.why;/* a path may go on beside the other sidewalk, or in the middle */if(k==='path'&&b.car)sd=Math.abs(z.u)<b.rw/2-2.6?0:Math.sign(z.u);}catch(e){continue;}const l=o[o.length-1];if(l&&l.why===k&&(l.sd===sd||l.sd==null||sd==null)){l.len+=10;if(l.sd==null)l.sd=sd;}else o.push({why:k,sd,c,len:10});}return o;}
  /* the sentence at a change; was: what one rode on until here */
  function ON(q,was,v){const p=was&&was.why==='path';return q.why==='path'?(p?(q.sd?'השביל עובר כאן '+(was.sd?'לצד השני של הרחוב, וחוצים את הכביש.':'מאמצע הרחוב אל הצד.'):'השביל עובר כאן אל אמצע הרחוב.'):was&&was.why==='other'?'מכאן השביל הוא גם לכיוון שלכם.':'מתחיל כאן שביל אופניים.'):q.why==='other'?'השביל כאן הוא רק לכיוון השני. בכיוון שלכם '+(p?'יורדים לכביש, ורוכבים עם המכוניות.':'רוכבים בכביש, עם המכוניות.'):q.why==='against'?'מכאן הרחוב חד-סטרי לכיוון השני. אסור לרכוב נגד המכוניות, אז הולכים ליד האופניים על המדרכה.':q.why==='allowed'?'חד-סטרי למכוניות. לאופניים מותר לרכוב גם בכיוון הזה.':
    (p?'השביל נגמר כאן. ':'')+(v>=8000?'ממשיכים בכביש, ויש בו הרבה מכוניות.':v<1500?'ממשיכים בכביש. כמעט אין בו מכוניות.':'ממשיכים בכביש, בין המכוניות.');}
  /* why it is loud: the cars of this street, or a road close by */
  function why(r,c,P_){const v=val(P_,'veh',c);if(v>=9000)return '. '+cars(v)+'.';const L=EYE.X.centre(r),p=EYE.X.at(L,c);let best=null;for(let e=0;e<M;e++){if(EVEH[e]<150||EPED[e]===1)continue;const d=Math.hypot(EMX[e]-p.x,EMY[e]-p.y);if(d>170||r.edges.includes(e))continue;const w=EVEH[e]/(d+20);if(!best||w>best.w)best={w,e};}
    const n=best&&(EROAD[best.e]>=0?ROADS[EROAD[best.e]].name:goodName(SNAMES[ES[best.e]])?protoDisp(ES[best.e]):'');return n?', בגלל '+st_(n)+'.':'. '+cars(v)+'.';}
  function feelAt(r,P_,c,md){const v=val(P_,'veh',c),sh=val(P_,'sh',c),db=val(P_,'db',c),s=val(P_,md==='bike'?'bike':'walk',c),bi=EYE.X.blockOf(r,c);let M_=null;try{M_=SEC.model(r,SEC.blocks(r)[bi]);}catch(e){}const T=[];
    if(v>0)T.push(['cars',cars(v)+'.',Math.abs(Math.log10(Math.max(300,v)/3000))]);else T.push(['cars','אין כאן מכוניות בכלל.',1.2]);
    if(sh>=55)T.push(['shade','רוב המדרכה כאן בצל עצים.',.8]);else if(sh<8)T.push(['shade','אין כאן כמעט צל. בצהרי קיץ זה מורגש.',.7]);
    if(M_&&!M_.ped){const f=Math.max(M_.fl['-1'],M_.fl['1']);if(M_.corr&&M_.corr<=14)T.push(['wide','רחוב צר: '+M_.corr+' מ׳ מבניין לבניין.',.5]);else if(M_.corr>=38)T.push(['wide','הרחוב רחב מאוד: '+M_.corr+' מ׳ מבניין לבניין.',.6]);if(f>=12)T.push(['tall','הבניינים כאן גבוהים, עד '+f+' קומות.',.4]);}
    const a=M_&&M_.F?M_.F.act:0;if(a>=12)T.push(['shops','חלון ראווה כמעט בכל כמה צעדים.',.8]);else if(M_&&a<1&&v>=8000)T.push(['shops','אין כאן אף חנות, רק תנועה.',.6]);
    if(s>=.75)T.push(['mood',md==='bike'?'נעים לרכוב כאן.':'נעים ללכת כאן.',.45]);else if(s<=.3)T.push(['mood',md==='bike'?'לא נעים לרכוב כאן.':'לא נעים ללכת כאן.',.55]);
    return T.sort((x,y)=>y[2]-x[2]);}

  /* ---------- the crossing ahead: how wide, how long on the road, how many cars ---------- */
  const recOf=e=>EROAD[e]>=0?ROADS[EROAD[e]]:streetProfile(ES[e],e);
  /* does a street carry traffic both ways: two-way edges, or two carriageways that run against each other */
  function bothWays(r){if(r._2w!=null)return r._2w;let one=0,all=0,f=0,b=0;const L=EYE.X.centre(r);r.edges.forEach((e,j)=>{if(EPED[e]===1)return;all+=EW[e];if(!(ETYPE[e]&8))return;one+=EW[e];if(EDIR[e]!==1&&EDIR[e]!==2)return;const p=EYE.X.at(L,r.pos[j]),a=E[2*e],c=E[2*e+1],d=((NXY[2*c]-NXY[2*a])*p.dx+(NXY[2*c+1]-NXY[2*a+1])*p.dy)*(EDIR[e]===1?1:-1);if(d>0)f+=EW[e];else b+=EW[e];});return r._2w=one<all*.5||Math.min(f,b)>.25*Math.max(f,b);}
  /* the road one crosses: lanes and metres. Lanes by OSM where at least 40% of the street is tagged (3.25 m each), otherwise the drawing's own estimate */
  function roadOf(e){const k=e+'|'+S.future;if(roadOf.m.has(k))return roadOf.m.get(k);let w=0,n=0;try{const r=recOf(e),j=r.edges.indexOf(e),B_=SEC.blocks(r),c=j>=0?r.pos[j]:0;const b=B_.find(z=>c<z.b)||B_[B_.length-1],M_=SEC.model(r,b);w=M_.ped?0:M_.st.filter(z=>z.k!=='sw').reduce((s,z)=>s+z.w,0);
      const O=LB.osm&&LB.osm.lanes&&LB.osm.lanes[r.name];if(w&&O&&O[0]>=r.len*.4){n=Math.max(1,Math.round(O[1]*(bothWays(r)?2:1)));w=n*3.25+(n>=5?2:0);}}catch(x){w=0;}
    if(!w)w=EPED[e]===1?0:EVEH[e]>=80?10:6;const o={w,n:n||Math.max(1,Math.round(w/3.3)),osm:!!n};roadOf.m.set(k,o);return o;}roadOf.m=new Map();
  function crossing(q){const J=EYE.X.nextJ();if(!J||J.rel>(q.ride?48:30)||J.rel<-1)return null;const h=q.side*(q.dir||1);const A=q.ride||!h?J.R.concat(J.L):h>0?J.R:J.L;const C=A.filter(a=>EPED[a.e]!==1&&EVSRC[a.e]!==3);if(!C.length)return null;const a=C.reduce((x,y)=>EVEH[y.e]>EVEH[x.e]?y:x),v=EVEH[a.e]*100,rd=roadOf(a.e),w=Math.round(rd.w);if(!w)return null;
    const x=CF.xing[a.e];let g=x===x?x:v<3000?.9:.5;/* a light makes a crossing possible, not easy: four lanes among 8,000 vehicles a day are never called easy */if(v>=8000&&w>=12)g=Math.min(g,.6);return{a,v,w,n:rd.n,osm:rd.osm,ride:q.ride,s:Math.max(1,Math.round(w/(q.ride?3.2:1.2))),sig:J.j.sig,nosig:!J.j.sig&&(J.j.n==null||WAYTO.sigFar(NXY[2*J.j.n],NXY[2*J.j.n+1])),g:v<1500?Math.max(g,.85):g,key:a.name+'|'+Math.round(J.j.c)+'|'+q.ride+'|'+(q.dir||1)};}
  function crossText(z,ride){const n=z.a.name,r=z.sig?', יש רמזור':z.nosig?', בלי רמזור':'',wd=(z.osm&&z.n>=3?z.n+' נתיבים, ':'')+'כ-'+z.w+' מ׳',flow=z.v<1500?'כמעט אין מכוניות':every(z.v)?'מכונית '+every(z.v):'כ-'+Math.round(z.v/960)+' מכוניות בדקה';
    const sec=ride?'':', '+(z.s===1?'שנייה אחת':z.s===2?'שתי שניות':z.s+' שניות')+(z.g>=.75||z.v<1500?'':' מצד לצד');
    if(z.g>=.75||z.v<1500)return n+': '+(ride?'צומת קל. ':'חצייה קלה. ')+wd+' של כביש'+sec+', ו'+flow+(z.sig?', ויש רמזור.':'.');
    if(z.g>=.45)return n+': '+wd+' של כביש'+sec+r+'. '+flow+'.';
    return (ride?'צומת קשה. ':'כאן קשה לחצות. ')+n+': '+wd+' של כביש'+sec+', '+flow+r+'.';}
  function drawCross(z,dt){const c=nar.querySelector('.nar-x'),W_=c.clientWidth,H_=c.clientHeight;if(!W_)return;const dp=Math.min(2,devicePixelRatio||1);if(c.width!==Math.round(W_*dp)){c.width=Math.round(W_*dp);c.height=Math.round(H_*dp);}const g=c.getContext('2d');g.setTransform(dp,0,0,dp,0,0);g.clearRect(0,0,W_,H_);
    const k=Math.min(9.5,(W_-64)/Math.max(8,z.w)),rw=z.w*k,xr=W_/2+rw/2,xl=xr-rw,n=z.n,lw=rw/n;
    g.fillStyle='#e9e4d8';g.fillRect(0,0,W_,H_);g.fillStyle='#8f8b83';g.fillRect(xl,0,rw,H_);g.strokeStyle='#cfcabf';g.lineWidth=2;g.beginPath();g.moveTo(xl,0);g.lineTo(xl,H_);g.moveTo(xr,0);g.lineTo(xr,H_);g.stroke();
    g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=1.4;g.setLineDash([7,8]);g.beginPath();for(let i=1;i<n;i++){g.moveTo(xl+i*lw,0);g.lineTo(xl+i*lw,H_);}g.stroke();g.setLineDash([]);
    const y0=H_/2-9,y1=H_/2+9;g.fillStyle='#f4f1ea';for(let x=xl+3;x<xr-2;x+=Math.max(5,k*.95))g.fillRect(x,y0,Math.max(2.6,k*.48),18);
    /* the walker: at the curb until the road is clear for the time it takes (with a signal, the cars stop) */
    const rate=z.v/57600,cl=Math.max(14,k*4.3),cw=Math.max(6,Math.min(lw*.62,k*1.8)),sp=k*11;z.t=(z.t||0)+dt;z.cars=z.cars||[];const busy=z.p>0&&z.p<1;
    const hold=z.sig&&busy;if(!still()&&!hold&&Math.random()<Math.min(.9,rate*dt)){const i=Math.floor(Math.random()*n);if(!z.cars.some(q=>q.i===i&&q.y<cl*1.4))z.cars.push({i,y:-cl,c:['#f4f1ea','#2c2a27','#9a3a2c','#3f5f86','#b9b4a8','#d8c48a'][Math.floor(Math.random()*6)]});}
    for(const q of z.cars){const stop=z.sig&&busy&&q.y+cl<(H_/2-11)&&q.y+cl+sp*dt*3>=(H_/2-13);if(!stop)q.y+=sp*dt;const x=xl+(q.i+.5)*lw-cw/2,up=q.i<n/2,y=up?H_-q.y-cl:q.y;g.fillStyle=q.c;g.beginPath();g.roundRect?g.roundRect(x,y,cw,cl,2.5):g.rect(x,y,cw,cl);g.fill();g.fillStyle='rgba(30,30,30,.55)';g.fillRect(x+1.5,y+cl*(up?.24:.58),cw-3,cl*.18);}
    z.cars=z.cars.filter(q=>q.y<H_+cl);
    if(z.p==null){z.p=0;z.w8=1.2;}if(z.p===0){z.w8-=dt;const clear=z.sig?z.cars.every(q=>q.y>H_*.5||q.y+cl<H_/2-12):z.cars.length===0&&(z.v<6000||Math.random()<dt*.6);if(z.w8<=0&&clear)z.p=1e-4;}else{z.p+=dt/Math.max(2,z.s);if(z.p>=1){z.p=0;z.w8=1.6;}}
    if(still())z.p=.5;const px=xr+11-(rw+22)*z.p,py=H_/2+(z.p>0?Math.sin(z.t*9)*1.1:0);g.fillStyle='#fff';g.beginPath();g.arc(px,py,8.5,0,7);g.fill();g.fillStyle='#121212';g.beginPath();g.arc(px,py-2.4,2.7,0,7);g.fill();g.beginPath();g.ellipse(px,py+3.2,4,2.8,0,0,7);g.fill();}

  /* ---------- the noise: a line as long, as thick and as red as it is loud ---------- */
  function drawNoise(dt){const c=nar.querySelector('.nar-n'),W_=c.clientWidth,H_=c.clientHeight;if(!W_)return;nz+=(nzT-nz)*Math.min(1,dt*1.8);const dp=Math.min(2,devicePixelRatio||1);if(c.width!==Math.round(W_*dp)){c.width=Math.round(W_*dp);c.height=Math.round(H_*dp);}const g=c.getContext('2d');g.setTransform(dp,0,0,dp,0,0);g.clearRect(0,0,W_,H_);
    const u=clamp((nz-48)/28,0,1),L=W_*(.12+.88*Math.pow(u,1.15)),th=1.6+u*u*13,am=still()?0:u*u*(H_/2-th/2-1),t=performance.now()/1000,col=colRG(clamp(1-(nz-52)/20,0,1));
    g.strokeStyle='#e6e2d8';g.lineWidth=1.5;g.lineCap='round';g.beginPath();g.moveTo(2,H_/2);g.lineTo(W_-2,H_/2);g.stroke();
    g.strokeStyle=col;g.lineWidth=th;g.lineJoin='round';g.beginPath();const x1=W_-2-th/2;for(let i=0;i<=60;i++){const f=i/60,x=x1-(L-th)*f,e=Math.sin(Math.PI*Math.min(1,f*1.02));const y=H_/2+am*e*(Math.sin(f*L/13+t*9)*.55+Math.sin(f*L/7.3-t*13)*.45);i?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}

  /* ---------- the frame ---------- */
  function build(b){box=b;if(!nar){nar=document.createElement('div');nar.className='w3-nar';nar.innerHTML='<canvas class="nar-x" role="img" aria-label="החצייה שלפניך"></canvas><p class="nar-t" aria-live="polite"></p><div class="nar-z" data-tip="הרעש על המדרכה כאן: ככל שרועש יותר, הקו ארוך, עבה ואדום יותר. חישוב מנפחי התנועה, 06:00–20:00"><canvas class="nar-n" aria-hidden="true"></canvas><span></span></div>';
      mood=document.createElement('div');mood.className='w3-mood';pill=document.createElement('div');pill.className='w3-trip';pill.hidden=true;pill.addEventListener('click',e=>{const b_=e.target.closest('button');if(!b_)return;if(b_.dataset.t==='x')endTrip();else if(b_.dataset.t==='back')leg(trip.i,false);else if(b_.dataset.t==='list')home();});}
    for(const n of [mood,nar,pill])if(n.parentNode!==box)box.appendChild(n);}
  function tick(){if(!on)return;raf=requestAnimationFrame(tick);const n=performance.now(),dt=Math.min(.08,(n-(tick.t||n))/1000);tick.t=n;/* a sentence that had time to be read steps off the street; the noise line stays */const hush=!X&&n-last>Math.max(5500,said.length*85);if(nar.classList.contains('quiet')!==hush)nar.classList.toggle('quiet',hush);drawNoise(dt);if(X)drawCross(X,dt);}
  function start(b,r,md){build(b);on=true;B=null;q0=null;X=null;cur=null;nar.classList.remove('xing');if(!hold)nar.querySelector('.nar-t').textContent='';said='';cancelAnimationFrame(raf);tick.t=0;raf=requestAnimationFrame(tick);
    if(!trip&&!hold){been=[];LOG=[];}hold=false;been.push(r);if(been.length>8)been.shift();pilled();}
  /* a line from outside the walk: what a proposal changed here */
  const tell=t=>say(t,'sys',5);
  let hold=false;
  function stop(){on=false;cancelAnimationFrame(raf);X=null;q0=null;B=null;if(!hold){trip=null;been=[];if(pill)pill.hidden=true;}}
  function say(t,k,pr){if(!t||t===said)return;said=t;const p=nar.querySelector('.nar-t');p.classList.remove('in');void p.offsetWidth;p.textContent=t;p.classList.add('in');last=performance.now();cur={k,pr:pr||1};if(k!=='x'&&k!=='sys')LOG.unshift(t);else if(k==='sys')LOG.unshift(t);if(LOG.length>40)LOG.length=40;paint();}
  /* the story so far, in the drawer */
  function paint(){const el=document.querySelector('.wk-story');if(el)el.innerHTML=html();}
  const html=()=>LOG.length?LOG.slice(0,7).map((t,i)=>'<li'+(i?' style="opacity:'+Math.max(.35,1-.16*i).toFixed(2)+'"':'')+'>'+esc(t)+'</li>').join(''):'<li>הסיפור נכתב תוך כדי הליכה.</li>';

  /* ---------- every step ---------- */
  function move(q){if(!on||!EYE.X.r)return;const r=EYE.X.r,c=EYE.X.c,dw=EYE.X.dw,md=q.ride?'bike':'walk',P_=prof(r);const key=(r.i>=0?'r'+r.i:'s'+r.sid+'/'+r.edges[0])+dw+md+S.future;
    if(!B||B.key!==key){const first=!B;B={key,L:beats(r,dw,md)};fired=new Set();for(const b of B.L)if((b.c-c)*dw<-3)fired.add(b);lastC=c;
      if(first){const w=EYE.X.way(r,c,dw);say(cont?cont:trip&&trip.i===0?'יוצאים לדרך, '+trip.t+'. '+(trip.len/1000).toFixed(1)+' ק״מ, כ-'+Math.round(trip.len/(md==='bike'?250:80))+' דקות.':(md==='bike'?'רוכבים ב':'הולכים ב')+st_(r.name)+', '+w+'. '+((md==='bike'&&startOn(r,c,dw))||(feelAt(r,P_,c,md)[0]||['',''])[1]),'sys',3);cont='';}}
    nzT=val(P_,'db',c);if(!nz)nz=nzT;const lb=nar.querySelector('.nar-z span'),l=loud(nzT);if(lb.textContent!==l)lb.textContent=l;
    const s=val(P_,md,c);mood.style.setProperty('--m',colRG(s));mood.style.opacity=clamp(Math.abs(s-.5)*1.7,0,.8).toFixed(2);mood.classList.toggle('hot',s<.32);
    const now=performance.now(),idle=now-last;
    /* a crossing takes the stage from 30 m before it until the far curb */
    const z=crossing(q);if(z){if(!X||X.key!==z.key){X=z;nar.classList.add('xing');nar.style.setProperty('--cr',colRG(z.g));nar.classList.toggle('low',box.clientHeight<480);say(crossText(z,q.ride),'x',4);if(z.g<.45)LOG.unshift('קשה לחצות את '+z.a.name+'.');paint();}}else if(X){X=null;nar.classList.remove('xing');}
    /* the beats one passes; a stronger one may cut in, the rest wait their turn */
    if(!z){let b=null;for(const o of B.L){if(fired.has(o))continue;const rel=(o.c-c)*dw;if(rel>(q.ride?14:7))break;if(rel<-(q.ride?40:18)){fired.add(o);continue;}if(!b||o.pr>b.pr)b=o;}
      if(b&&(idle>Math.max(4200,said.length*62)||cur&&b.pr>cur.pr+1&&idle>1500||cur&&cur.k==='x')){fired.add(b);say(b.t,b.k,b.pr);}}
    if(trip)along(q);}

  /* ---------- going on: at the end of a street ---------- */
  let cont='';/* what the walk opens with, when it is opened from a claim */const first=t=>{cont=t||'';};
  function onward(){const r=EYE.X.r;if(!r)return false;const W_=WALK.cur&&WALK.cur.W,q=WSTAGE.view&&WSTAGE.view.state();if(!W_||!q)return false;const dir=q.dir||1,E_=W_.pos(dir>0?W_.len:0,0),hx=E_[2]*dir,hy=E_[3]*dir,md=q.ride?'bike':'walk';
    const own=new Set(r.edges),nd=new Set();let seed=-1,bd=60;for(const e of r.edges)for(const v of [E[2*e],E[2*e+1]]){const d=Math.hypot(NXY[2*v]-E_[0],NXY[2*v+1]-E_[1]);if(d<bd){bd=d;seed=v;}}if(seed<0)return false;
    /* the junction may be a few nodes wide */
    const Q=[[seed,0]];nd.add(seed);while(Q.length){const[v,d]=Q.pop();for(let k=off[v];k<off[v+1];k++){const e=ade[k],w=adj[k];if(d+EW[e]<=32&&!nd.has(w)&&(own.has(e)||!goodName(SNAMES[ES[e]]))){nd.add(w);Q.push([w,d+EW[e]]);}}}
    const O=[];for(const v of nd)for(let k=off[v];k<off[v+1];k++){const e=ade[k],w=adj[k];if(own.has(e)||ES[e]===r.sid||nd.has(w))continue;const l=Math.hypot(NXY[2*w]-NXY[2*v],NXY[2*w+1]-NXY[2*v+1])||1,ux=(NXY[2*w]-NXY[2*v])/l,uy=(NXY[2*w+1]-NXY[2*v+1])/l,a={e,v,w,ux,uy};a.dot=ux*hx+uy*hy;a.cr=ux*hy-uy*hx;if(a.dot<-.6)continue;if(q.ride&&!EYE.X.rideArm(a))continue;const nm=EROAD[e]>=0?ROADS[EROAD[e]].name:goodName(SNAMES[ES[e]])?protoDisp(ES[e]):'';if(!nm)continue;let r2;try{r2=recOf(e);}catch(x){continue;}if(!r2||r2.len<50)continue;
      /* how pleasant it is: the lens over the first 200 m that way */
      let t=0,s=0,p=w,pe=e;const seen=new Set([e]);for(let g=0;g<18&&t<200;g++){const z=LS[md][pe];s+=(z===z?z:.4)*EW[pe];t+=EW[pe];let bx=-1,bdot=.3;for(let j=off[p];j<off[p+1];j++){const f=ade[j];if(seen.has(f)||ES[f]!==ES[e])continue;const x=NXY[2*adj[j]]-NXY[2*p],y=NXY[2*adj[j]+1]-NXY[2*p+1],h=Math.hypot(x,y)||1,dd=(x*ux+y*uy)/h;if(dd>bdot){bdot=dd;bx=j;}}if(bx<0)break;pe=ade[bx];seen.add(pe);p=adj[bx];}
      a.s=s/Math.max(1,t);a.name=nm;a.r=r2;a.old=been.includes(r2);O.push(a);}
    if(!O.length)return false;const fresh=O.filter(a=>!a.old),L=fresh.length?fresh:O;const str=L.filter(a=>a.dot>.75).sort((a,b)=>(b.dot+(EROAD[b.e]>=0?.12:0))-(a.dot+(EROAD[a.e]>=0?.12:0)))[0];const pick=str||L.sort((a,b)=>(b.s+.25*b.dot)-(a.s+.25*a.dot))[0];
    cont=str?'ממשיכים ישר, ומכאן הרחוב נקרא '+pick.name+'.':r.name+' נגמר. ממשיכים '+(pick.cr>0?'ימינה':'שמאלה')+' ל'+st_(pick.name)+(L.length>1?', הדרך הנעימה יותר מכאן.':'.');hold=true;const ok=EYE.X.turn(pick);if(!ok){hold=false;cont='';}return ok;}
  /* the 3D view reached an end: true when the walk goes on */
  function end(){if(trip){if(trip.off)return onward();if(trip.i<trip.L.length-1)return leg(trip.i+1,true);arrive();return false;}if(onward())return true;say('כאן הרחוב נגמר, ואין לאן להמשיך. אפשר להסתובב.','sys',5);return false;}
  /* a turn that was chosen by hand */
  function turned(a){if(trip){const n=trip.L[trip.i+1];let r2=null;try{r2=recOf(a.e);}catch(e){}if(n&&r2===n.r&&!trip.off){hold=true;leg(trip.i+1,true);return true;}trip.off=true;}hold=true;cont='פונים ל'+st_(a.name)+'.';return false;}

  /* ---------- a trip: a whole way, street after street ---------- */
  /* edges in any order become one path from end to end; from: the node it starts at, when known */
  function order(ed,from){const G=new Map(),add=(a,b,e)=>{let l=G.get(a);if(!l)G.set(a,l=[]);l.push([b,e]);};for(const e of ed){add(E[2*e],E[2*e+1],e);add(E[2*e+1],E[2*e],e);}
    const far=src=>{const D_=new Map([[src,0]]),pr=new Map(),Q=[src];while(Q.length){let k=0;for(let i=1;i<Q.length;i++)if(D_.get(Q[i])<D_.get(Q[k]))k=i;const v=Q.splice(k,1)[0];for(const[w,e]of G.get(v)){const d=D_.get(v)+EW[e];if(!D_.has(w)||d<D_.get(w)-1e-6){if(!D_.has(w))Q.push(w);D_.set(w,d);pr.set(w,[v,e]);}}}let f=src,m=0;for(const[v,d]of D_)if(d>m){m=d;f=v;}return{f,m,pr};};
    let a=from;if(a==null||!G.has(a)){let best=null;const seen=new Set();for(const v of G.keys()){if(seen.has(v))continue;const x=far(v);seen.add(v);for(const k of x.pr.keys())seen.add(k);const y=far(x.f);if(!best||y.m>best.m)best={m:y.m,a:x.f};}a=best.a;}
    const t=far(a),N_=[t.f],P_=[];let v=t.f;while(v!==a){const[p,e]=t.pr.get(v);P_.push(e);N_.push(p);v=p;}return{nd:N_.reverse(),ed:P_.reverse()};}
  function legs(o,md){const L=[];let k=null;o.ed.forEach((e,i)=>{let r=null;try{r=recOf(e);}catch(x){}if(!r)return;if(!k||k.r!==r){k={r,a:o.nd[i],b:o.nd[i+1],len:0};L.push(k);}k.b=o.nd[i+1];k.len+=EW[e];});
    /* a few metres of another street at a junction are not a leg */
    for(let i=L.length-1;i>=0;i--)if(L[i].len<36&&L.length>1){if(i<L.length-1)L[i+1].a=L[i].a;else L[i-1].b=L[i].b;L.splice(i,1);}for(let i=L.length-1;i>0;i--)if(L[i].r===L[i-1].r){L[i-1].b=L[i].b;L[i-1].len+=L[i].len;L.splice(i,1);}
    return L;}
  const nameOf=r=>st_(goodName(r.name)||r.i>=0?r.name:'');
  /* o: {ed, from, t (what it is called), mode, back (function: where the button at its end leads)} */
  function go(o){const p=order(o.ed,o.from);if(o.mode==='ride'&&o.from==null){let w=0,g=0;p.ed.forEach((e,i)=>{if(rideOut(e,p.nd[i]))w+=EW[e];if(rideOut(e,p.nd[i+1]))g+=EW[e];});if(g>w){p.nd.reverse();p.ed.reverse();}}
    const L=legs(p,o.mode);if(!L.length)return false;const len=L.reduce((s,l)=>s+l.len,0);/* a way that ends on a bit of a ring one cannot walk along ends at the street before it */while(L.length>1&&!walkable(L[L.length-1]))L.pop();trip={L,i:0,t:o.t,to:o.to||'',mode:o.mode,len,done:0,off:false,back:o.back||null};been=[];LOG=[];return leg(0,false,true);}
  function leg(i,auto,first){while(i<trip.L.length&&!walkable(trip.L[i]))i++;if(i>=trip.L.length){arrive();return false;}
    trip.i=i;trip.off=false;trip.done=trip.L.slice(0,i).reduce((s,l)=>s+l.len,0);const l=trip.L[i],B_=SEC.blocks(l.r);let k=0;if(auto)cont='ממשיכים ל'+nameOf(l.r)+'.';hold=true;openProfile(l.r,false);WALK.open(l.r,k,{x:NXY[2*l.a],y:NXY[2*l.a+1],tx:NXY[2*l.b],ty:NXY[2*l.b+1],mode:trip.mode,fly:!!first});return true;}
  function walkable(l){const W_=WSTREET.build(l.r),a=pr(W_,l.a),b=pr(W_,l.b);return a!=null&&b!=null&&Math.abs(b-a)>=8;}
  const pr=(W_,v)=>{const p=W_.proj(NXY[2*v],NXY[2*v+1],90);return p?clamp(p[0],0,W_.len):null;};
  function along(q){const l=trip.L[trip.i],W_=WALK.cur&&WALK.cur.W;if(!l||!W_||WALK.cur.r!==l.r){pilled();return;}if(l.W!==W_){l.W=W_;l.s0=pr(W_,l.a);l.s1=pr(W_,l.b);l.dir=l.s1>=l.s0?1:-1;}
    const f=clamp((q.s-l.s0)/((l.s1-l.s0)||1),0,1);trip.at=trip.done+f*l.len;pilled();if(trip.off||trip.over)return;
    if(!X&&!trip.half&&trip.at>trip.len/2){trip.half=1;say('חצי הדרך מאחוריך.','sys',4);}if(!X&&!trip.near&&trip.len-trip.at<260&&trip.len>900){trip.near=1;say('עוד '+Math.round((trip.len-trip.at)/50)*50+' מ׳'+(trip.to?' עד '+trip.to:' לסוף המסלול')+'.','sys',4);}
    if(q.play&&q.dir===l.dir&&(l.s1-q.s)*l.dir<=3.5){if(trip.i<trip.L.length-1)WSTAGE.then(()=>leg(trip.i+1,true));else arrive();}}
  function arrive(){trip.over=true;trip.at=trip.len;WSTAGE.toggle(false);say((trip.to?'הגעת אל '+trip.to:'הגעת לסוף המסלול')+'. '+(trip.len/1000).toFixed(1)+' ק״מ, '+trip.L.length+' רחובות.','sys',6);pilled();}
  function endTrip(){trip=null;pilled();}
  function home(){const f=trip&&trip.back;setDrawer(false);if(f)f();}
  let pk='';function pilled(){if(!pill)return;pill.hidden=!trip;if(!trip){pk='';return;}const d=trip.at||0,k=trip.i+'|'+Math.round(d/50)+'|'+trip.off+'|'+!!trip.over;if(k===pk)return;pk=k;
    pill.innerHTML='<span class="tr-t"><b>'+esc(trip.t)+'</b><small>'+(trip.off?'יצאת מהמסלול':(d/1000).toFixed(1)+' מתוך '+(trip.len/1000).toFixed(1)+' ק״מ')+'</small></span>'+(trip.over&&trip.back?'<button type="button" data-t="list">חזרה למסלול</button>':trip.off?'<button type="button" data-t="back">חזרה למסלול</button>':'')+'<button type="button" class="tr-x" data-t="x" aria-label="לא לעקוב אחרי המסלול" data-tip="להמשיך ללכת בלי המסלול">×</button><i style="width:'+(100*d/trip.len).toFixed(1)+'%"></i>';}
  /* the arm of a junction that the trip takes */
  const next=()=>{if(!trip||trip.off||trip.over)return null;const n=trip.L[trip.i+1],l=trip.L[trip.i];return n&&l&&WALK.cur&&WALK.cur.r===l.r&&l.s1!=null&&Math.abs(l.s1-(WSTAGE.view?WSTAGE.view.state().s:0))<130?n.r:null;};
  return{tell,first,start,stop,move,end,turned,go,leg,order,legs,beats,prof,crossText,roadOf,html,next,onward,get trip(){return trip;},get log(){return LOG;},get on(){return on;},get going(){return hold;},set hold(v){hold=v;},recOf};})();
/* stroll: end */
