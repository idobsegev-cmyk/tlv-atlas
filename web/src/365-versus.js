/* versus: begin */
/* versus (docs/ARCHITECTURE.md, section 49): one street beside another. The question of the door, "why is it pleasant to walk here and not there", for any
   two streets the reader picks: both from above, their scores, and what makes the difference, the largest first. It is built from the parts that every
   card has, and has an address like any other card: #c=vs.<first street * 10000 + second> */
const VS=(()=>{const K=1e4,box=()=>$('#pbody');let from=null;
  const rOf=sid=>{const r=IDEA.rOf(sid);return r&&r.edges&&r.edges.length?r:null;},title=(a,b)=>a.name+' מול '+b.name,inn=r=>inSt('ב'+r.name),pct=v=>Math.round(v)+'%',mins=v=>v<1.5?'דקה':Math.round(v)+' דק׳';
  const fold=q=>q>=2.75?'פי '+Math.round(q):q>=2.25?'פי שניים וחצי':q>=1.75?'פי שניים':'פי אחד וחצי';
  /* a measure: v, its value in a street; hi, whether more is better; one, the difference that counts as one step; by, the same measure on the map;
     say(A, B, a, b): the words, where A is the street that is better off */
  const M=[
    {k:'shade',v:F=>F.shade,hi:1,one:12,c:v=>v/60,f:pct,mx:100,by:e=>SH[e]/60,leg:['0% צל','60%+'],
      say:(A,B,a,b)=>[a>=45&&b<25?'בצל '+inn(A)+', בשמש '+inn(B):'יותר צל '+inn(A),'**'+pct(a)+' מהמדרכות** '+inn(A)+' בצל עצים, ו-'+pct(b)+' '+inn(B)+'. בכל העיר: '+pct(meanE(CITY.all,e=>SH[e]))+'.']},
    {k:'wall',v:F=>F.ped>.5?0:F.veh,hi:0,d:(a,b)=>Math.abs(Math.log((a+900)/(b+900)))/.45,c:v=>1-Math.min(1,v/18000),f:v=>nice(v),by:e=>EPED[e]===1?1:1-Math.min(1,EVEH[e]/180),leg:['18,000+','מעט מכוניות'],
      say:(A,B,a,b)=>[a<200?'בלי מכוניות '+inn(A):fold(b/a)+' מכוניות '+inn(B),a<200?inn(A).replace(/^ב/,'ב')+' אין תנועת רכב. '+inn(B)+' עוברים כ-**'+nice(b)+' כלי רכב ביום**.':'כ-**'+nice(b)+' כלי רכב ביום** '+inn(B)+', מול כ-'+nice(a)+' '+inn(A)+'.']},
    {k:'noise',v:F=>F.db,hi:0,one:3,c:v=>1-Math.min(1,Math.max(0,(v-54)/18)),f:v=>LRI(Math.round(v)+' dB'),b0:45,by:e=>1-Math.min(1,Math.max(0,(ENDB[e]-54)/18)),leg:[LRI('72 dB'),LRI('54 dB')],
      say:(A,B,a,b)=>['רועש יותר '+inn(B),'**'+LRI(Math.round(b)+' dB')+'** על המדרכה '+inn(B)+', מול '+LRI(Math.round(a)+' dB')+' '+inn(A)+'. כל '+LRI('10 dB')+' נשמעים כמו רעש כפול.']},
    {k:'life',v:F=>F.row,hi:1,one:4,c:v=>v/15,f:v=>v<10?(v<.05?'0':v.toFixed(1)):String(Math.round(v)),by:e=>LACT[e]/150,leg:['בלי עסקים','15 ל-100 מ׳'],
      say:(A,B,a,b,f)=>[a>=6&&b<2?'חנויות '+inn(A)+', וכמעט שום חנות '+inn(B):'יותר חנויות ובתי קפה '+inn(A),'**'+f(a)+' עסקים בכל 100 מ׳** '+inn(A)+', ו-'+f(b)+' '+inn(B)+'.']},
    {k:'net',v:F=>F.bpath*100,hi:1,one:30,c:v=>v/100,f:pct,mx:100,by:e=>EBK[e]?1:0,leg:['בלי שביל','שביל'],
      say:(A,B,a,b,f,fb)=>[a>=75&&b<20&&fb.veh>=3000?'שביל אופניים '+inn(A)+', מכוניות '+inn(B):'יותר שביל אופניים '+inn(A),'יש שביל אופניים ב-**'+pct(a)+' מהאורך** של '+A.name+(b<1?', ואין '+inn(B):', וב-'+pct(b)+' מזה של '+B.name)+'.']},
    {k:'cross',v:F=>F.c_xing*100,hi:1,one:20,c:v=>v/100,f:v=>String(Math.round(v)),mx:100,by:e=>CF.xing[e],leg:['קשה לחצות','קל לחצות'],unit:'ציון החצייה, מתוך 100',
      say:(A,B,a,b,f,fb)=>['קשה יותר לחצות את '+B.name,'החצייה נמדדת לפי רוחב הכביש, כמות הרכב והמרחק בין הרמזורים.'+(fb.block>=fb.std*1.5?' '+inn(B)+' יש **'+nice(fb.block)+' מ׳** בלי '+(fb.std===200?'רמזור או מעבר חצייה':'צומת')+'.':'')]},
    {k:'bus',v:F=>F.bus,hi:1,one:16,c:v=>v/40,f:v=>String(Math.round(v)),by:e=>EBUSP[e]/80,leg:['בלי אוטובוסים','40+ בשעה'],
      say:(A,B,a,b)=>['יותר אוטובוסים '+inn(A),'**'+Math.round(a)+' אוטובוסים בשעת שיא** לכל כיוון '+inn(A)+', ו'+(b<1?'אף אחד '+inn(B):'-'+Math.round(b)+' '+inn(B)).replace(/^-/,'-')+'.']},
    {k:'rail',v:F=>BORDER.of(F.ed,F.rail)?NaN:Math.min(5000,F.rail),hi:0,one:500,c:v=>1-Math.min(1,v/2000),f:v=>v>=5000?'5+ ק״מ':fmtM(v),by:e=>1-Math.min(1,(S.future?FRAILM:LRAILM)[e]/2000),leg:['2 ק״מ+','ליד תחנה'],
      say:(A,B,a,b,f)=>['קרוב יותר לרכבת '+inn(A),'עד תחנת הרכבת או הרק״ל הקרובה הולכים **'+f(a)+'** '+inn(A)+', ו-'+f(b)+' '+inn(B)+(S.future?', ב-2031':'')+'.']},
    {k:'needs',v:F=>BORDER.over(F.ed,F.dest*80)?NaN:F.dest,hi:0,one:2.2,c:v=>1-Math.min(1,Math.max(0,(v-3)/12)),f:mins,by:e=>1-Math.min(1,Math.max(0,(LDEST[e]/10-3)/12)),leg:['15 דק׳','3 דק׳'],
      say:(A,B,a,b)=>['הכול קרוב יותר '+inn(A),'ממכולת ועד קופת חולים: שבעת הצרכים היומיים נמצאים בממוצע במרחק **'+mins(a)+' הליכה** '+inn(A)+', ו-'+mins(b)+' '+inn(B)+'.']}];
  const mid=r=>r.edges[r.edges.length>>1],bbOf=(a,b)=>{const q=[1e9,1e9,-1e9,-1e9];for(const e of[...a.edges,...b.edges]){q[0]=Math.min(q[0],EMX[e]-160);q[1]=Math.min(q[1],EMY[e]-160);q[2]=Math.max(q[2],EMX[e]+160);q[3]=Math.max(q[3],EMY[e]+160);}return q;};
  const scene=(a,b,by,leg)=>({leg:[['ramp',leg]],layers:[{ed:Array.from(a.edges).concat(Array.from(b.edges)),by:e=>colRG(Math.max(0,Math.min(1,by(e)))),w:1.7}],labels:[a,b].map(r=>({x:EMX[mid(r)],y:EMY[mid(r)],t:r.name,dy:18})),bb:bbOf(a,b),wash:.45});
  function claims(a,b){const Fa=NARR.of(a),Fb=NARR.of(b),out=[];
    for(const m of M){const x=m.v(Fa),y=m.v(Fb);if(!(x===x&&y===y))continue;const w=m.d?m.d(x,y):Math.abs(x-y)/m.one;if(w<1)continue;const aw=(x>y)===!!m.hi,A=aw?a:b,B=aw?b:a,p=aw?x:y,q=aw?y:x,[t,s]=m.say(A,B,p,q,m.f,aw?Fb:Fa),z=m.b0||0;
      out.push({k:m.k,s:0,w,t,p:s,v:ARG.V_.bars([[a,x],[b,y]].map(([r,v])=>({l:r.name,v:Math.max(0,v-z),c:colRG(Math.max(0,Math.min(1,m.c(v))))})),m.mx||null,v=>m.f(v+z))+(m.unit?'<p class="v-n">'+m.unit+'</p>':''),src:null,m:()=>scene(a,b,m.by,m.leg)});}
    out.sort((p,q)=>q.w-p.w);out.length=Math.min(out.length,6);
    if(!out.length)out.push({k:'whole',s:0,w:0,t:'שני רחובות דומים מאוד',p:'בכל מה שהאתר מודד ההפרש ביניהם קטן: צל, מכוניות, רעש, חנויות, חצייה ותחבורה.',v:'',src:null,m:()=>scene(a,b,e=>LS.score[e],['0','100'])});
    /* what would help the one that is behind */
    const sc=r=>meanN(r.edges,e=>LS.score[e]),low=sc(a)<=sc(b)?a:b;try{const f=ARG.streetClaims(low).find(c=>c.fix&&(c.k==='idea'||c.k==='fix')&&!/פינות|קיצור/.test(c.t));if(f)out.push({...f,t:'מה היה עוזר '+inSt('ל'+low.name)});}catch(e){console.error(e);}
    return out;}
  /* one sentence on who is better at what: five points and up */
  const LN=[['walk','בהליכה'],['bike','באופניים'],['transit','בתחבורה ציבורית']];
  function verdictOf(a,b){const g=[[],[]];for(const[k,l]of LN){const x=meanN(a.edges,e=>LS[k][e])*100,y=meanN(b.edges,e=>LS[k][e])*100;if(x-y>=5)g[0].push(l);else if(y-x>=5)g[1].push(l);}
    const s=(r,L)=>L.length===3?'**'+r.name+'** טוב יותר בכל דרך: '+WAYTO.and(L)+'.':L.length?'**'+r.name+'** טוב יותר '+WAYTO.and(L)+'.':'';const t=[s(a,g[0]),s(b,g[1])].filter(Boolean).join(' ');return t||'הציונים של שני הרחובות כמעט זהים.';}
  const face=r=>{const p=IDEA.portrait(r),sc=meanN(r.edges,e=>LS.score[e]);return '<button type="button" class="gd-o vs-o" data-vs="'+r.sid+'" data-tip="לכרטיס של '+esc(r.name)+'"><span class="gd-d">'+(p?p.svg:'')+'</span><span class="gd-on"><b>'+esc(r.name)+'</b><small>'+LN.map(([k],i)=>['הליכה','אופניים','תח״צ'][i]+' '+Math.round(meanN(r.edges,e=>LS[k][e])*100)).join(' · ')+'</small><b class="gd-sc" style="'+onCol(colRG(sc))+'">'+Math.round(sc*100)+'</b></span></button>';};
  function card(sa,sb){const a=rOf(sa),b=rOf(sb);if(!a||!b||sa===sb){closeCard();return;}disarm();S.ent={t:'vs',i:sa*K+sb};bump();
    showCard(head(title(a,b),'השוואה בין שני רחובות')+'<section><div class="gd-2">'+face(a)+face(b)+'</div><p class="verdict">'+ARG.rich(verdictOf(a,b))+'</p></section>'+ARG.html('vs'+sa+'/'+sb+S.future,claims(a,b))+
      '<section class="vs-ask">'+lbl('להשוות את '+a.name+' לרחוב אחר')+chips(a,b.sid)+'</section><section class="foot">'+src('הציונים והמדידות: ממוצעים לפי אורך, מאותם נתונים שבכרטיס של כל רחוב. "ההבדל הגדול" הוא ההפרש ביחס למה שנחשב הבדל מורגש בכל מדד: למשל 12% צל, '+LRI('3 dB')+' או 4 עסקים ל-100 מ׳.')+'</section>',p=>{ARG.bind(p);});
    ARG.show(scene(a,b,e=>LS.score[e],['ציון 0','100']));}
  /* whom to compare with: the street beside it that runs the same way, and one that meets it, each time the one that differs most */
  function mates(r){const e0=mid(r),x=EMX[e0],y=EMY[e0],dir=ed=>{let u=0,v=0;for(const e of ed){const dx=NXY[2*E[2*e+1]]-NXY[2*E[2*e]],dy=NXY[2*E[2*e+1]+1]-NXY[2*E[2*e]+1],t=2*Math.atan2(dy,dx),w=EW[e];u+=w*Math.cos(t);v+=w*Math.sin(t);}return Math.atan2(v,u)/2;},A=dir(r.edges),mine=new Set(),G=new Map(),w0=meanN(r.edges,e=>LS.score[e]);
    for(const e of r.edges){mine.add(E[2*e]);mine.add(E[2*e+1]);}
    for(let e=0;e<M_;e++){if(Math.abs(EMX[e]-x)>520||Math.abs(EMY[e]-y)>520||ES[e]===r.sid||!goodName(SNAMES[ES[e]])||SNAMES[ES[e]]===r.name)continue;let g=G.get(ES[e]);if(!g)G.set(ES[e],g={sid:ES[e],ed:[],d:1e9,meet:false,len:0});g.ed.push(e);g.len+=EW[e];g.d=Math.min(g.d,Math.hypot(EMX[e]-x,EMY[e]-y));if(mine.has(E[2*e])||mine.has(E[2*e+1]))g.meet=true;}
    const L=[...G.values()].filter(g=>g.len>=260&&g.d<430).map(g=>{let t=Math.abs(dir(g.ed)-A);t=Math.min(t,Math.PI-t);return{...g,par:t<.38,diff:Math.abs(meanN(g.ed,e=>LS.score[e])-w0)*(.3+Math.min(1,SLEN[g.sid]/1000))*(ROADS.some(q=>q.sid===g.sid)?1.6:1)};})/* a long street, or a main one, is one that people know */.sort((p,q)=>q.diff-p.diff);
    const one=L.find(g=>g.par&&!g.meet)||L.find(g=>g.par),two=L.find(g=>g!==one&&g.meet)||L.find(g=>g!==one);return[one&&[one.sid,'לידו'],two&&[two.sid,two.meet?'חוצה אותו':'לידו']].filter(Boolean);}
  const M_=EW.length;
  const chips=(r,not)=>'<div class="gd-q">'+mates(r).filter(q=>q[0]!==not).map(([s,l])=>'<button type="button" data-vs="'+r.sid+'/'+s+'">'+esc(SNAMES[s])+' <small>'+l+'</small></button>').join('')+'<button type="button" data-vs="ask/'+r.sid+'">רחוב אחר…</button></div>';
  const ask=r=>r&&r.edges&&r.len>=120?'<section class="vs-ask">'+lbl('מול רחוב אחר','מה יש באחד וחסר בשני')+chips(r)+'</section>':'';
  /* waiting for the second street: from the search or from the map */
  const bar=document.createElement('div');bar.className='vs-bar';bar.hidden=true;$('.srch').after(bar);const q=$('#q'),ph=q.placeholder;
  function arm(sid){const r=rOf(sid);if(!r)return;from=r;closeCard();setTab('area');if(isMobile()&&sheetLevel()<1)setSheet(1);bar.innerHTML='<p><b>'+esc(r.name)+'</b> מול… כתבו רחוב, או לחצו עליו במפה</p><button type="button" class="x" aria-label="ביטול ההשוואה">×</button>';bar.hidden=false;bar.querySelector('button').onclick=()=>disarm();q.placeholder='מול איזה רחוב?';q.value='';ARG.show({layers:[{ed:Array.from(r.edges),col:'#121212',w:1.7}],labels:[{x:EMX[mid(r)],y:EMY[mid(r)],t:r.name,inv:1}],wash:.35});if(S.arg)S.arg.key='vs-wait';setTimeout(()=>q.focus({preventScroll:true}),60);}
  function disarm(){if(!from)return;from=null;bar.hidden=true;q.placeholder=ph;if(S.arg&&S.arg.key==='vs-wait')ARG.clear();}
  /* a street that opens while one is waiting becomes its pair */
  function take(r){if(!from||NAV.quiet)return false;const a=from;disarm();if(r.sid===a.sid)return false;card(a.sid,r.sid);return true;}
  document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-vs]');if(!b)return;ev.stopPropagation();const v=b.dataset.vs.split('/');if(v[0]==='ask')arm(+v[1]);else if(v.length===2)card(+v[0],+v[1]);else openStreetAt(mid(rOf(+v[0])));},true);
  addEventListener('keydown',e=>{if(e.key==='Escape'&&from){e.stopImmediatePropagation();disarm();}},true);
  return{card,open:i=>card(Math.floor(i/K),i%K),ask,arm,disarm,take,mates,claims,rOf,get waiting(){return from;}};})();
/* versus: end */
