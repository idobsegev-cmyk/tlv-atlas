/* hood-profile: begin */
/* hood-profile (spec section 33): the neighbourhood told in free text at the top of the area panel, built from the atlas's own
   figures. What it is like, what works, what is missing and what would fix it, and a neighbour or look-alike only where the gap
   says something. Every phrase that names a place, a problem or a fix is a link: hover or tap shows it on the map (HPL below),
   and a fix opens its own card with the before and after. Reads only what the atlas already holds; no new data. */
const HP=(()=>{
  const NH=HOODS.length,RES=2000;
  const ED=(()=>{const a=HOODS.map(()=>[]);for(let e=0;e<M;e++){const h=EHOOD[e];if(h<NH)a[h].push(e);}return a.map(x=>Int32Array.from(x));})();
  /* the city splits some neighbourhoods into parts (הצפון הישן – החלק הצפוני / הדרומי, נאות אפקה א׳ / ב׳): one group per name */
  const base=n=>n.replace(/\s+–\s+(החלק|סביבת).*$/,'').replace(/\s+[אב]׳$/,'').trim();
  const GRP=HOODS.map(h=>base(h.name));
  /* neighbours: street edges that run from one neighbourhood into the other (at least two) */
  const ADJ=HOODS.map(()=>new Map());
  for(let e=0;e<M;e++){const a=NHOOD[E[2*e]],b=NHOOD[E[2*e+1]];if(a<NH&&b<NH&&a!==b){ADJ[a].set(b,(ADJ[a].get(b)||0)+1);ADJ[b].set(a,(ADJ[b].get(a)||0)+1);}}
  const inH=(x,y)=>{const h=hoodAt(x,y);return h?h.i:-1;};
  let PRE=null;
  function pre(){if(PRE)return PRE;
    const lots=HOODS.map(()=>[]),gard=HOODS.map(()=>[]),gates=HOODS.map(()=>[]),chain=HOODS.map(()=>new Map());
    LOTS.forEach(o=>{if(o.k!==0)return;const h=inH(o.x,o.y);if(h>=0)lots[h].push(o);});
    GARDENS.forEach(g=>{if(g.a<500)return;const h=inH(g.x,g.y);if(h>=0)gard[h].push(g);});
    GATES.forEach(g=>{const h=inH(g.mx,g.my);if(h>=0)gates[h].push(g);});
    for(const ch of GCH.walk){for(const e of ch.ed){const h=EHOOD[e];if(h<NH)chain[h].set(ch.i,(chain[h].get(ch.i)||0)+EW[e]);}}
    /* the farthest daily need for most residents (as in the walking panel) */
    const far=HOODS.map((H,h)=>{const w={};for(const j of hoodIdx[h]){let mk=null,mv=-1;for(const k of DAILY){const v=D[k][ANODE[j]];if(v>mv){mv=v;mk=k;}}if(mk)w[mk]=(w[mk]||0)+APOP[j];}
      const s=Object.entries(w).sort((a,b)=>b[1]-a[1]);return s.length?s[0][0]:null;});
    PRE={lots,gard,gates,chain,far};return PRE;}
  /* the figures, per neighbourhood and year */
  let ST=null,STF=-1;
  function stats(){if(ST&&STF===S.future)return ST;STF=S.future;const P_=pre(),rail=S.future?D.rail_future:D.rail_now;
    ST=HOODS.map((H,h)=>{const ed=ED[h],xh=X.hoods[h]||{},lz=LHOODS[h]||{},pop=HPOP[h],len=sumE(ed,()=>1),km=len/1000;
      let r10=0,n10=0,pt=0;for(const j of hoodIdx[h]){const w=APOP[j];pt+=w;if(rail&&(rail[ANODE[j]]+AOFF[j])/80<=10)r10+=w;if(BASKET&&(BASKET[ANODE[j]]+AOFF[j])/80<=10)n10+=w;}
      const act=(xh.biz||[]).slice(1,6).reduce((a,b)=>a+b,0);let ch=0;for(const v of P_.chain[h].values())ch+=v;let lot=0;for(const o of P_.lots[h])lot+=o.a;
      return{h,pop,area:xh.area_km2||NaN,dens:xh.area_km2?pop/xh.area_km2:NaN,km,
        score:meanN(ed,e=>LS.score[e]),walk:meanN(ed,e=>LS.walk[e]),bike:meanN(ed,e=>LS.bike[e]),transit:meanN(ed,e=>LS.transit[e]),
        good:shareE(ed,e=>LS.score[e]>=0.6),shade:meanE(ed,e=>SH[e]),xing:meanN(ed,e=>CF.xing[e]),loud:shareE(ed,e=>ENDB[e]>65&&EPED[e]!==1),busy:shareE(ed,e=>EVSRC[e]<3&&EVEH[e]>=100),
        bikep:shareE(ed,e=>EBK[e]),act:km?act/km:NaN,inter:xh.inter_km2,rail10:pt?r10/pt*100:NaN,need10:pt?n10/pt*100:NaN,
        g300:lz.res_green300_pct==null?NaN:lz.res_green300_pct,gpp:lz.green_m2_per_res==null?NaN:lz.green_m2_per_res,
        gppF:lz.green_m2_per_res_f,units:lz.units||0,popF:lz.pop_f||pop,lot,lotN:P_.lots[h].length,chainKm:ch/1000,chainShare:len?ch/len*100:0};});
    return ST;}
  const isRes=s=>s.pop>=RES;
  /* where a value stands among the residential neighbourhoods: 0 lowest, 1 highest */
  function pct(k,v){const a=stats().filter(isRes).map(s=>s[k]).filter(x=>x===x);if(!a.length||v!==v)return NaN;let lo=0,eq=0;for(const x of a){if(x<v)lo++;else if(x===v)eq++;}return(lo+eq/2)/a.length;}
  function med(k){const a=stats().filter(isRes).map(s=>s[k]).filter(x=>x===x).sort((p,q)=>p-q);return a.length?a[a.length>>1]:NaN;}
  
  const sr=(h,fn,min)=>streetRank(ED[h],fn,min||250);
  const top=(a,f)=>a.length?a.reduce((p,q)=>f(q)>f(p)?q:p):null;
  const pc=v=>Math.round(v)+'%';
  const and=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' ו'+a[a.length-1];
  /* "ב" before a name: the article falls (בצפון הישן), except where ה is part of the name */
  
  /* ---------- links: each phrase carries what it shows on the map ---------- */
  /* every phrase goes through the shared links of section 33 (ML): edges light up, a place is ringed, a fix or a gateway opens its card */
  const OPEN={nwc:i=>nbrCard('nwcand',i),nb:i=>nbrCard('nbcand',i),bcand:i=>bikeCandCard(i),xcand:i=>crossCard(i),cand:i=>candCard(i)};
  const L=(txt,spec)=>{if(!spec)return txt;let t=null;
    if(spec.open)t=spec.open.t==='gate'?{gate:spec.open.i}:{go:()=>OPEN[spec.open.t](spec.open.i)};
    else if(spec.hood!=null)t={go:()=>selectHood(spec.hood,true)};
    else if(spec.go)t={go:spec.go};
    else if(spec.ed&&spec.ed.length)t={ed:Array.from(spec.ed)};
    else if(spec.pts&&spec.pts.length){const p=spec.pts.reduce((a,b)=>b[2]>a[2]?b:a);t={x:p[0],y:p[1]};}
    return t?ML(txt,t):txt;};
  const stEd=(h,sid)=>ED[h].filter(e=>ES[e]===sid);
  const Ls=(h,o)=>L(o.nm,{ed:stEd(h,o.s)});
  const circ=a=>({pts:a.map(o=>[o.x,o.y,Math.max(12,Math.sqrt((o.a||300)/Math.PI))])});
  /* one fact per subject: where the neighbourhood stands among the residential ones (v: 0 weakest, 1 strongest), a sentence for
     a strength, a sentence for a weakness, and the fix the atlas's ranked lists point to */
  function facts(h){const s=stats()[h],P_=pre(),out=[];const add=(k,v,good,bad,fix)=>{if(v===v)out.push({k,v,good,bad,fix});};
    const comm=sr(h,e=>(NACT[E[2*e]]+NACT[E[2*e+1]])/2,200);
    add('need10',pct('need10',s.need10),
      ()=>(s.need10>=99?'הכל':'כמעט הכל')+' קרוב ברגל: '+pc(s.need10)+' מהתושבים מגיעים תוך 10 דקות לכל שבעת הצרכים היומיים, מהמכולת ועד בית הספר.',
      ()=>{const f=P_.far[h];return pc(100-s.need10)+' מהתושבים הולכים יותר מ-10 דקות לפחות לאחד הצרכים היומיים'+(f&&CAT[f]?', ולרובם הרחוק הוא '+CAT[f].label:'')+'.';},
      ()=>nwFix(h,['wid','xing','noise']));
    const mainC=top(comm.filter(o=>o.v>=8),o=>o.v*Math.min(o.len,800));
    add('act',pct('act',s.act),
      ()=>'הרחובות חיים: '+Math.round(s.act)+' עסקים פעילים לכל ק״מ רחוב'+(mainC?', והכי הרבה ב'+Ls(h,mainC):'')+'.',
      ()=>'רוב הרחובות הם מגורים בלבד, '+Math.round(s.act)+' עסקים לק״מ רחוב'+(mainC?', והמסחר מתכנס ל'+Ls(h,mainC):'')+'.',
      ()=>nwFix(h,['lot']));
    const shadeSt=top(sr(h,e=>SH[e],300),o=>o.v),sunEd=ED[h].filter(e=>SH[e]<15&&EPED[e]!==1),
      sunC=top(comm.filter(o=>o.v>=8).map(o=>({...o,sh:meanE(stEd(h,o.s),e=>SH[e])})).filter(o=>o.sh<20),o=>o.v);
    add('shade',pct('shade',s.shade),
      ()=>L('רוב המדרכות מוצלות',{ed:ED[h].filter(e=>SH[e]>=45)})+', '+pc(s.shade)+' מהן בצל עצים'+(shadeSt&&shadeSt.v>=45?', ו'+Ls(h,shadeSt)+' מוצל כמעט לכל אורכו':'')+'.',
      ()=>'רק '+pc(s.shade)+' מהמדרכות בצל, ו'+L('יש רחובות חשופים לגמרי לשמש',{ed:sunEd})+(sunC?', ביניהם '+Ls(h,sunC)+', שהוא רחוב מסחרי':'')+'.',
      ()=>null);
    if(s.pop>=RES){const big=top(P_.gard[h].filter(g=>g.n),g=>g.a);
      add('g300',(pct('g300',s.g300)+pct('gpp',s.gpp))/2,
        ()=>pc(s.g300)+' מהתושבים גרים עד 5 דקות הליכה מגן ציבורי'+(big?', והגדול שבהם '+L((big.t&&!big.n.startsWith(big.t)?big.t+' ':'')+big.n,circ([big])):'')+'.',
        ()=>L('מעט גנים',circ(P_.gard[h]))+': '+(s.gpp===s.gpp?(s.gpp<1?'פחות ממ״ר':Math.round(s.gpp)+' מ״ר')+' לתושב, ו-':'')+pc(100-s.g300)+' מהתושבים רחוקים מ-300 מ׳ מגן.',
        ()=>({none:'לגן חדש אין באתר הצעה, כי אין שכבה פתוחה של מגרשים שאפשר להפוך לגן.'}));}
    const bikeEd=ED[h].filter(e=>EBK[e]),bikeSt=top(sr(h,e=>EBK[e]?1:0,300).filter(o=>o.v>0.6),o=>o.len),
      noBikeC=top(comm.filter(o=>o.v>=8&&o.len>=300).map(o=>({...o,b:shareE(stEd(h,o.s),e=>EBK[e])})).filter(o=>o.b<20),o=>o.v);
    add('bikep',(pct('bikep',s.bikep)+pct('bike',s.bike))/2,
      ()=>'לאופניים יש כאן רשת: '+L(pc(s.bikep)+' מהרחובות',{ed:bikeEd})+' עם שביל'+(bikeSt?', ו'+Ls(h,bikeSt)+' הוא עמוד השדרה':'')+'.',
      ()=>'רק '+L(pc(s.bikep)+' מהרחובות',{ed:bikeEd})+' עם שביל אופניים'+(noBikeC?', ו'+Ls(h,noBikeC)+', הרחוב המסחרי, בלי':'')+'.',
      ()=>bikeFix(h));
    const st=nearSt(h);
    add('rail10',pct('rail10',s.rail10),
      ()=>{const nm=[...new Set(st.slice(0,3).map(o=>o.n.split(' · ').pop()))].slice(0,2);return pc(s.rail10)+' מהתושבים עד 10 דקות הליכה מ'+(nm.length?L((nm.length>1?'תחנות ':'תחנת ')+and(nm),{pts:st.slice(0,2).map(o=>[o.x,o.y,14])}):'תחנת רכבת או רק״ל')+'.';},
      ()=>{const f=futRail(h),fs=nearSt(h,true).filter(o=>o.fut);return 'הרכבת רחוקה: רק '+pc(s.rail10)+' מהתושבים עד 10 דקות הליכה מתחנה'+(BORDER.hood(h)?' בתוך העיר':'')+(!S.future&&f-s.rail10>=10?', ו'+L('הקו הסגול והירוק',{pts:fs.map(o=>[o.x,o.y,14])})+' יקרבו אותה ל-'+pc(f)+' ב-2031':'')+'.';},
      ()=>busFix(h));
    const bus=top(sr(h,e=>EVSRC[e]<3?EVEH[e]:0,300),o=>o.v),xg=xcandIn(h)[0];
    add('xing',pct('xing',s.xing),
      ()=>'רוב הרחובות צרים ושקטים, וקל לחצות אותם.',
      ()=>(bus&&bus.v>=80?Ls(h,bus)+', עם כ-'+nice(bus.v*100)+' כלי רכב ביום, קשה לחצייה':'הכבישים כאן קשים לחצייה')+(xg?', וב'+(xg.k.n)+' יש '+L('קטע של '+fmtM(xg.k.len)+' בלי איפה לחצות',{ed:xg.k.ed}):'')+'.',
      ()=>xg?{t:'xcand',i:xg.i,title:'מעבר חצייה ב'+xg.k.n,why:nice(xg.k.side)+' תושבים גרים בצד שלו שצריך לחצות'}:nwFix(h,['xing']));
    const loudEd=ED[h].filter(e=>ENDB[e]>65&&EPED[e]!==1),loudSt=top(sr(h,e=>EPED[e]===1?0:ENDB[e],200),o=>o.v);
    add('loud',1-pct('loud',s.loud),
      ()=>'הרחובות שקטים: רק '+L(pc(s.loud)+' מהם',{ed:loudEd})+' רועשים יותר מ-'+LRI('65 dB')+'.',
      ()=>L(pc(s.loud)+' מאורך הרחובות',{ed:loudEd})+' רועש יותר מ-'+LRI('65 dB')+(loudSt?', הכי הרבה '+Ls(h,loudSt)+' ('+LRI(Math.round(loudSt.v)+' dB')+')':'')+'.',
      ()=>nwFix(h,['noise','noise_src']));
    const chs=[...P_.chain[h].entries()].sort((a,b)=>b[1]-a[1]),ch0=chs[0]?GCH.walk[chs[0][0]]:null,chEd=ED[h].filter(e=>chs.some(([i])=>GCH.walk[i].ed.includes(e)));
    if(s.km>=3)add('chain',pct('chainShare',s.chainShare),
      ()=>'אפשר ללכת כאן ברצף: '+L(s.chainKm.toFixed(1)+' ק״מ מהרחובות',{ed:chEd})+' שייכים ל'+(ch0?(ch0.kind==='free'?'רצף בלי מכוניות של '+(ch0.name.slice(0,2).join(' ו')):'סביבת ההליכה של '+(ch0.name.slice(0,2).join(' ו'))):'רצף הליכה')+', בלי לצאת לרחוב חלש.',
      ()=>s.chainKm<0.3?L('הרחובות הטובים',{ed:ED[h].filter(e=>LS.walk[e]>=0.7)})+' מפוזרים ולא מתחברים לרצף שאפשר ללכת בו.':'רק '+L(pc(s.chainShare)+' מהרחובות',{ed:chEd})+' שייכים לרצף הליכה; השאר מפוזרים.',
      ()=>nwFix(h,['wid','noise','xing']));
    const gw=P_.gates[h].filter(g=>g.score<50).sort((a,b)=>a.score-b.score)[0];
    if(gw)out.push({k:'gate',v:0.26+gw.score/1000,good:()=>'',
      bad:()=>L('המעבר '+gateName(gw),gw.ed.length?{ed:gw.ed}:{pts:[[gw.mx,gw.my,1]]})+' '+GATE_HOW[gw.mode]+' שובר את הרצף: '+((gw.story.split(':').slice(1).join(':')||gw.story).split('.')[0].trim())+'.',
      fix:()=>{const f=(gw.fix||[]).map(id=>GFIX_BY.get(id)).filter(Boolean)[0];return{t:'gate',i:gw.i,title:f?f.title:'המעבר '+gateName(gw),why:'המעבר עולה מ-'+gw.score+(f&&f.effect&&f.effect[0]?' ל-'+f.effect[0][2]:'')};}});
    if(s.lot>=2000)out.push({k:'lot',v:1-pct('lot',s.lot),good:()=>'',
      bad:()=>{const f=s.lot/7140;return L((s.lotN>1?cnt(s.lotN,'חניונים פתוחים',1):'חניון פתוח'),circ(P_.lots[h]))+(s.lotN>1?' תופסים ':' תופס ')+nice(s.lot)+' מ״ר'+(f>=1.5?', כמו '+cnt(Math.round(f),'מגרשי כדורגל',1):f>=0.6?', כמעט מגרש כדורגל':'')+', בלי חזית לרחוב.';},fix:()=>nwFix(h,['lot'])});
    add('inter',pct('inter',s.inter),
      ()=>'הבלוקים קצרים, '+Math.round(s.inter)+' צמתים לקמ״ר, וקל לקצר בהם.',
      ()=>'הבלוקים גדולים, '+Math.round(s.inter)+' צמתים לקמ״ר, והדרך ברגל ארוכה מהקו הישר.',()=>null);
    return out;}
  /* fixes, from the lists the atlas already ranks */
  function nwFix(h,kinds){const o=NWCAND.map((k,i)=>({k,i})).filter(o=>o.k.hood===h&&goodName(o.k.n)&&o.k.n!=='רחוב בלי שם'&&(!kinds||kinds.includes(o.k.fix)))[0];
    return o?{t:'nwc',i:o.i,title:NW_FIX[o.k.fix]+' ב'+o.k.n,why:'זה יצרף '+nice(o.k.gain)+' תושבים לסביבת הליכה'}:null;}
  function bikeFix(h){const o=NBCAND.map((k,i)=>({k,i})).filter(o=>o.k.hood===h)[0];if(o)return{t:'nb',i:o.i,title:NB_KIND[o.k.kind]+' ב'+o.k.n,why:'זה יחבר '+nice(o.k.gain)+' תושבים לרשת השבילים'};
    const b=BCAND.map((k,i)=>({k,i})).filter(o=>inH(o.k.x,o.k.y)===h)[0];return b?{t:'bcand',i:b.i,title:((g=>g?WORDS.act(g):'הוספת שביל אופניים בקטע שחסר')(FIXES[FIXID.get('k-'+b.i)]))+' ב'+linkName(b.k.n),why:fmtM(b.k.len)+' של שביל יצרפו '+fmtM(b.k.gain)+' לרשת'}:null;}
  function busFix(h){const o=CAND.map((k,i)=>({k,i})).filter(o=>inH(o.k.x,o.k.y)===h).sort((a,b)=>(b.k.run||0)-(a.k.run||0))[0];
    return o?{t:'cand',i:o.i,title:'נת״צ ב'+o.k.n,why:o.k.bph+' אוטובוסים לשעה נוסעים שם בשיא '+o.k.vp+' קמ״ש, ומוקדם בבוקר '+o.k.v0+' קמ״ש'}:null;}
  function xcandIn(h){return XCAND.map((k,i)=>({k,i})).filter(o=>inH(o.k.x,o.k.y)===h);}
  /* rail stations within or near the neighbourhood (today's, or 2031's in the 2031 view; all with fut) */
  function nearSt(h,all){const st=P.rail_future,c=HOODS[h].c,out=[],seen=new Set();for(let i=0;i<st.n.length;i++){const l=st.l[i],fut=l==='סגול'||l==='ירוק';if(!all&&!S.future&&fut)continue;
      const x=st.xy[2*i],y=st.xy[2*i+1],d=Math.hypot(x-c[0],y-c[1]),ins=inH(x,y)===h;if(ins||d<900)out.push({n:st.n[i],x,y,d:ins?0:d,fut});}
    return out.sort((a,b)=>a.d-b.d).filter(o=>!seen.has(o.n)&&seen.add(o.n));}
  function futRail(h){let r=0,pt=0;for(const j of hoodIdx[h]){pt+=APOP[j];if((D.rail_future[ANODE[j]]+AOFF[j])/80<=10)r+=APOP[j];}return pt?r/pt*100:NaN;}
  /* peers: other parts of the same neighbourhood, then neighbours, then look-alikes; similarity on density, active frontage, intersections and busy roads */
  const FEAT=[['dens',v=>Math.log(1+v)],['act',v=>v],['inter',v=>v],['busy',v=>v]];
  function peers(h){const S_=stats(),me=S_[h],res=S_.filter(isRes);const z=FEAT.map(([k,f])=>{const a=res.map(s=>f(s[k])).filter(x=>x===x),m=a.reduce((p,q)=>p+q,0)/a.length,sd=Math.sqrt(a.reduce((p,q)=>p+(q-m)**2,0)/a.length)||1;return s=>(f(s[k])-m)/sd;});
    const dist=s=>Math.sqrt(z.reduce((p,f)=>{const d=f(s)-f(me);return p+(d===d?d*d:4);},0));
    const sib=S_.filter(s=>s.h!==h&&GRP[s.h]===GRP[h]&&s.pop>=500).map(s=>({s,why:'sib'}));
    const adj=[...ADJ[h].entries()].filter(([j,n])=>n>=2&&S_[j].pop>=(me.pop>=RES?RES:500)&&!sib.some(o=>o.s.h===j)).map(([j])=>S_[j]).sort((a,b)=>dist(a)-dist(b)).slice(0,2).map(s=>({s,why:'adj'}));
    const used=new Set([h,...sib.map(o=>o.s.h),...adj.map(o=>o.s.h)]);
    const like=me.pop>=RES?res.filter(s=>!used.has(s.h)).sort((a,b)=>dist(a)-dist(b)).slice(0,Math.max(0,4-sib.length-adj.length)).map(s=>({s,why:'like'})):[];
    return sib.concat(adj,like).slice(0,4);}
  /* a peer's lead in real units, said only where it is large: [measure, peer value, this value, sentence] */
  const GAP={rail10:[(p,b,a)=>p+' '+b+' מהתושבים גרים עד 10 דקות מרכבת או רק״ל, וכאן '+a,v=>pc(v),20],
    shade:[(p,b,a)=>p+' '+b+' מהמדרכות בצל, וכאן '+a,v=>pc(v),12],
    act:[(p,b,a)=>p+' יש '+b+' עסקים לק״מ רחוב, וכאן '+a,v=>Math.round(v),0.5],
    need10:[(p,b,a)=>p+' '+b+' מהתושבים מגיעים לכל הצרכים היומיים תוך 10 דקות, וכאן '+a,v=>pc(v),15],
    bikep:[(p,b,a)=>p+' '+b+' מהרחובות עם שביל, וכאן '+a,v=>pc(v),10],
    g300:[(p,b,a)=>p+' '+b+' מהתושבים עד 300 מ׳ מגן, וכאן '+a,v=>pc(v),15]};
  
  function gap(h,weakKeys){const me=stats()[h];let best=null;
    for(const o of peers(h))for(const k of weakKeys){const g=GAP[k];if(!g)continue;if(k==='rail10'&&o.why==='like')continue;/* distance to rail is about where, not what a place is like: only neighbours */const a=me[k],b=o.s[k];if(!(a===a&&b===b))continue;const d=k==='act'?(b-a)/Math.max(a,1):b-a;if(d<g[2])continue;
      const sc=k==='act'?d*20:d;if(!best||sc>best.sc)best={sc,o,k,a,b};}
    return best;}
  /* ---------- the neighbourhood as a whole: its sides, contrasts between measures, cut paths ---------- */
  /* sides: the border shared with residential neighbourhoods (sampled every 50 m, 80 m outwards) and the streets that cross it,
     split by compass quarter from the neighbourhood's centre */
  
  const sideOf=(dx,dy)=>{const a=Math.atan2(dy,dx)*180/Math.PI;return a>=-45&&a<45?0:a>=45&&a<135?1:a>=-135&&a<-45?3:2;};
  let SIDES=null;
  function sides(){if(SIDES)return SIDES;
    SIDES=HOODS.map((H,h)=>{const c=H.c,S4=[0,1,2,3].map(()=>({km:0,nb:new Map(),out:new Set(),ed:[]}));
      for(const r of H.rings)for(let k=0;k+3<r.length;k+=2){const x0=r[k],y0=r[k+1],x1=r[k+2],y1=r[k+3],L0=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.round(L0/50));
        for(let q=0;q<n;q++){const f=(q+0.5)/n,mx=x0+(x1-x0)*f,my=y0+(y1-y0)*f,dx=mx-c[0],dy=my-c[1],d=Math.hypot(dx,dy)||1;
          const j=inH(mx+dx/d*80,my+dy/d*80);if(j>=0&&j!==h&&HPOP[j]>=500){const s=S4[sideOf(dx,dy)];s.km+=L0/n/1000;s.nb.set(j,(s.nb.get(j)||0)+L0/n);}}}
      return S4;});
    for(let e=0;e<M;e++){const a=E[2*e],b=E[2*e+1],ha=NHOOD[a],hb=NHOOD[b];if(ha===hb)continue;
      for(const[hin,hout,nout] of [[ha,hb,b],[hb,ha,a]]){if(hin>=NH||hout>=NH||HPOP[hout]<500)continue;const c=HOODS[hin].c,s=SIDES[hin][sideOf(EMX[e]-c[0],EMY[e]-c[1])];s.out.add(nout);s.ed.push(e);}}
    return SIDES;}
  let SIDE_MED=null;
  function sideMed(){if(SIDE_MED!=null)return SIDE_MED;const a=[];stats().forEach((s,h)=>{if(!isRes(s))return;for(const q of sides()[h])if(q.km>=0.4)a.push(q.out.size/q.km);});a.sort((p,q)=>p-q);SIDE_MED=a.length?a[a.length>>1]:NaN;return SIDE_MED;}
  /* the roads that cut it off from a neighbour: the same finding as the street card (NARR.barriersOf, section 33), with the
     side it lies on and how many streets cross to that neighbour; and sides with too few crossings where no road is to blame */
  function barriers(h){const md=sideMed(),c=HOODS[h].c,S4=sides()[h],out=[];let bs=[];try{bs=NARR.barriersOf(h)||[];}catch(e){bs=[];}
    bs=[...bs].sort((p,q)=>q.veh*(1-q.xing)-p.veh*(1-p.xing));
    /* a stretch under 200 m does not cut a neighbourhood off */
    bs=bs.filter(b=>!/^רוקח נמיר$/.test(b.road||b.name||'')&&(b.weak||[]).reduce((a,e)=>a+EW[e],0)>=200);
    for(const b of bs.slice(0,3)){const ed=b.weak&&b.weak.length?b.weak:[];let x=0,y=0,n0=0;for(const e of ed){x+=EMX[e];y+=EMY[e];n0++;}if(!n0)continue;
      const side=sideOf(x/n0-c[0],y/n0-c[1]),q=S4[side],cross=new Set(),ced=[];for(const e of q.ed){const a=E[2*e],bb=E[2*e+1],o=NHOOD[a]===h?bb:a;if(NHOOD[o]===b.otherI){cross.add(o);ced.push(e);}}
      const km=(q.nb.get(b.otherI)||0)/1000;out.push({side,road:b,n:cross.size,ced,km,rate:km>0.2?cross.size/km:NaN});}
    const done=new Set(out.map(o=>o.side));
    S4.forEach((q,i)=>{if(done.has(i)||q.km<0.5)return;const r=q.out.size/q.km;if(r<0.45*md)out.push({side:i,n:q.out.size,ced:q.ed,km:q.km,rate:r,nb:[...q.nb.entries()].sort((a,b)=>b[1]-a[1]).map(([j])=>j).slice(0,2)});});
    return out;}
  /* ---------- the text ---------- */
  /* the one or two roads that cut the place off: the park next door first */
  function cutsOf(h){const nm=HOODS[h].name,bw=barriers(h).filter(w=>w.road).slice(0,2),PK=/פארק|גן |גני |הירקון|חוף|טיילת/;
      let cut=bw.map(w=>({road:NARR.stLink({sid:w.road.sid,name:w.road.name}),other:w.road.other,park:PK.test(w.road.other),side:w.side}));
      /* a busy road between this place and the park next to it: a barrier of the park whose far side is this neighbourhood */
      const pj=[...ADJ[h].keys()].filter(j=>j!==h&&PK.test(HOODS[j].name)&&HPOP[j]<2000);let pc0=null;
      for(const j of pj){let bs=[];try{bs=NARR.barriersOf(j)||[];}catch(e){}let bl=0;for(const b of bs){const r=streetProfile(b.sid);if(!r)continue;const sn=NARR.sides(r).n;if((sn[0].get(nm)||0)+(sn[1].get(nm)||0)>=2&&r.len>bl){bl=r.len;pc0={road:NARR.stLink({sid:b.sid,name:b.name}),other:HOODS[j].name,park:true,side:-1,veh:b.veh};}}if(pc0)break;}
      if(pc0)cut=[pc0].concat(cut.filter(c=>!c.park)).slice(0,2);
    return cut;}
  /* a park that the map counts as a neighbourhood (few residents, a park's name): the park itself, its paths and the way in from the city */
  function parkLead(h){const nm=HOODS[h].name;let path=0,bike=0,all=0;for(const e of ED[h]||[]){const l=EW[e]||0;all+=l;if(EPED[e]===1||EVSRC[e]>2)path+=l;if(EBIKE[e])bike+=l;}
    {let pk=null;try{pk=park(h);}catch(e){}if(pk){path=Math.max(path,pk.plen);bike=Math.max(bike,pk.kinds[1]||0);all=Math.max(all,path);}}
    const cut=cutsOf(h),P0=[nm+' '+pk0(h,['הוא פארק ולא שכונת מגורים','הוא פארק, ומעט מאוד אנשים גרים בו'])+', ולכן מה שחשוב כאן הוא השבילים שבתוכו והדרך להגיע אליו מהעיר.'];
    const good=[];const kmT=m=>m>=10000?Math.round(m/1000)+' ק״מ':(m/1000).toFixed(1)+' ק״מ';if(path>=1500)good.push('רשת של '+kmT(path)+' שבילים בלי מכוניות'+(bike>=path*0.6?', רובם שבילי אופניים':''));else if(bike>=1000)good.push('שבילי אופניים');
    if(good.length)P0.push('יש בו '+good.join(' ו')+'.');
    if(cut.length){const c0=cut[0],c1=cut[1];P0.push('החיסרון הוא הכניסה: '+(c1&&c1.road!==c0.road?c0.road+' ו'+c1.road+' מפרידים אותו מ'+NARR.hoodLink(c0.other)+(c1.other!==c0.other?' ומ'+NARR.hoodLink(c1.other):''):c0.road+' מפריד אותו מ'+NARR.hoodLink(c0.other))+', ומי שבא משם צריך לחצות כביש עמוס.');}
    return P0;}
  const pk0=(seed,arr)=>arr[Math.abs(seed)%arr.length];
  const isPark=h=>{const nm=HOODS[h].name;return HPOP[h]<800&&/^(פארק|גן |גני |חורשת|חורש )/.test(nm);};
  function lead(h){if(isPark(h))return parkLead(h);const s=stats()[h],nm=HOODS[h].name,res=s.pop>=RES;
    const comm=sr(h,e=>(NACT[E[2*e]]+NACT[E[2*e+1]])/2,200).filter(o=>o.v>=8).sort((a,b)=>b.v*Math.min(b.len,800)-a.v*Math.min(a.len,800)).slice(0,2);
    const ip=pct('inter',s.inter),ap=pct('act',s.act);
    /* section 36: the overview opens, with no figures: what the place has going for it, what holds it back, and what it is like.
       The figures follow, one subject to a paragraph */
    const pk=(seed,arr)=>arr[Math.abs(seed)%arr.length];const P0=[];if(s.pop>=0){const P_=pre(),PK=/פארק|גן |גני |הירקון|חוף|טיילת/;
      const parks=[...ADJ[h].keys()].filter(j=>j!==h&&PK.test(HOODS[j].name)&&HPOP[j]<2000).map(j=>NARR.hoodLink(HOODS[j].name));
      const bigG=top(P_.gard[h].filter(g=>g.n&&g.a>=30000),g=>g.a);if(bigG&&!parks.length)parks.push(L((bigG.t&&!bigG.n.startsWith(bigG.t)?bigG.t+' ':'')+bigG.n,circ([bigG])));
      const st0=nearSt(h).filter(o=>o.d<500).slice(0,1).map(o=>L('תחנת '+o.n.split(' · ').pop(),{pts:[[o.x,o.y,14]]}));
      const has=parks.slice(0,1).concat(st0);const comm0=comm.slice(0,1).map(o=>Ls(h,o));
      const cut=cutsOf(h);
      const sideW0=['ממזרח','מצפון','ממערב','מדרום'],sideW=new Proxy(sideW0,{get:(a,k)=>k==='-1'?'':a[k]});
      if(has.length&&cut.length){const c0=cut[0],c1=cut[1];
        P0.push(nm+' '+pk(h,['יושבת ליד ','צמודה ל','נמצאת ממש ליד '])+and(has)+', אבל '+(res?pk(h+1,['הפוטנציאל הזה לא ממומש','רוב התושבים לא נהנים מזה כמו שהיו יכולים']):'הפוטנציאל הזה לא ממומש')+': '+
          (c0.park?c0.road+' '+pk(h+3,['מנתק אותה מ','מפריד בינה לבין '])+NARR.hoodLink(c0.other)+(c1?', ו'+c1.road+' '+sideW[c1.side]+' מפריד '+(c1.park?'מ':'בינה לבין ')+NARR.hoodLink(c1.other):'')
            :c0.road+' '+sideW[c0.side]+(c1?' ו'+c1.road+' '+sideW[c1.side]:'')+' '+(c1?'מנתקים':'מנתק')+' אותה '+(c1&&c1.other!==c0.other?'מ'+NARR.hoodLink(c0.other)+' ומ'+NARR.hoodLink(c1.other):'מ'+NARR.hoodLink(c0.other)))+'.');}
      else if(cut.length){const c0=cut[0],c1=cut[1];
        if(c1&&c1.side===c0.side)P0.push(nm+' חסומה '+sideW[c0.side]+': '+c0.road+' ו'+c1.road+' מנתקים אותה מ'+NARR.hoodLink(c0.other)+(c1.other!==c0.other?' ומ'+NARR.hoodLink(c1.other):'')+'.');
        else P0.push(nm+' '+pk(h,['תחומה בכבישים: ','חסומה מצד אחד: '])+c0.road+' '+sideW[c0.side]+' '+pk(h+2,['מפריד בינה לבין ','מנתק אותה מ'])+NARR.hoodLink(c0.other)+(c1?', ו'+c1.road+' '+sideW[c1.side]+' עושה אותו דבר':'')+'.');}
      else if(has.length)P0.push(nm+' '+pk(h,['נהנית מ','קרובה ל'])+and(has)+'.');
      P0.push((ip>=0.6?'רשת צפופה של רחובות קצרים':ip<=0.35?'בלוקים גדולים, בלי רשת רחובות של ממש':'רשת רחובות רגילה')+(ap>=0.65&&comm0.length?', עם רחובות מסחר חיים כמו '+and(comm.map(o=>Ls(h,o))):ap<=0.35?', וכמעט בלי חזיתות מסחר':comm0.length?', והמסחר מתרכז ב'+and(comm.map(o=>Ls(h,o))):'')+'.');}
    if(s.pop<500){const b=(X.hoods[h]||{}).biz||[],off=b[6]||0,tot=b.reduce((a,c)=>a+c,0)||1;P0.push('כמעט לא גרים כאן אנשים'+(off/tot>0.3?': זה אזור של משרדים ותעסוקה':s.shade>35?', ורובו ירוק':'')+'.');}
    return P0;}
  /* how people move here other than on foot (Ido, 24.12: "תפרט גם על אופניים ותחבצ"): the bike paths and the streets that carry them,
     rail or light rail within walking distance today and in 2031, and the street that carries the most buses (GTFS, buses a weekday).
     One or two sentences, each fact a link that lights it on the map */
  const BUSDAY=(typeof GT!=='undefined'&&GT.edge_day)?dec(GT.edge_day,Uint16Array):null;
  function moveLine(h){const s=stats()[h];if(!isRes(s))return '';const ed=ED[h],nm=HOODS[h].name,v=Math.abs([...nm].reduce((a,c)=>a*31+c.charCodeAt(0)|0,7))%2;
    const bk=new Map();for(const e of ed)if(EBK[e]&&goodName(SNAMES[ES[e]]))bk.set(ES[e],(bk.get(ES[e])||0)+EW[e]);
    const bTop=[...bk].filter(q=>q[1]>=150).sort((a,b)=>b[1]-a[1]).slice(0,2).map(([sid])=>L(protoDisp(sid),{ed:stEd(h,sid)}));
    const bp=s.bikep,out=[];
    if(bp===bp){if(bp>=35&&bTop.length)out.push((v?'שבילי אופניים יש לאורך ':'באופניים יש כאן שבילים לאורך ')+Math.round(bp)+'% מהרחובות, בעיקר ב'+and(bTop)+'.');
      else if(bp>=12&&bTop.length)out.push((v?'שבילי אופניים יש רק ב':'באופניים יש כאן מעט: שבילים ב')+and(bTop)+', '+Math.round(bp)+'% מאורך הרחובות'+(v?'.':', ובשאר רוכבים בכביש.'));
      else out.push(v?'שבילי אופניים כמעט אין כאן, ורוכבים בכביש.':'באופניים רוכבים כאן בכביש: כמעט אין שבילים.');}
    const now=nearSt(h,true).filter(o=>!o.fut&&o.d<=600).slice(0,1),fut=nearSt(h,true).filter(o=>o.fut&&o.d<=600).slice(0,1);
    const st=o=>L('תחנת '+o.n.split(' · ').pop().replace(/^תחנת /,''),{pts:[[o.x,o.y,14]]});
    let bus='';if(BUSDAY){const m=new Map();for(const e of ed){const b=BUSDAY[e];if(b&&goodName(SNAMES[ES[e]])&&b>(m.get(ES[e])||0))m.set(ES[e],b);}const top=[...m].sort((a,b)=>b[1]-a[1])[0];
      if(top&&top[1]>=150)bus=L(protoDisp(top[0]),{ed:stEd(h,top[0])})+' (כ-'+nice(Math.round(top[1]/50)*50)+' אוטובוסים ביום)';}
    let t='';if(now.length)t=st(now[0])+' במרחק הליכה'+(bus?', והאוטובוסים העמוסים ביותר עוברים ב'+bus:'');
    else if(bus)t=(v?'אין כאן רכבת או רק״ל במרחק הליכה, והתחבורה הציבורית היא האוטובוסים, בעיקר ב':'בלי רכבת קרובה, התחבורה הציבורית כאן היא האוטובוסים, ובעיקר אלה שעוברים ב')+bus;
    else t='אין כאן רכבת או רק״ל במרחק הליכה, וגם מעט אוטובוסים';
    if(fut.length&&!now.length)t+='. ב-2031 תהיה '+st(fut[0])+' קרובה';
    out.push(t+'.');return out.join(' ');}
  /* after a hand-written opening: what cuts the place off today, in one short sentence */
  function cutLine(h){const c=cutsOf(h).slice(0,2);if(!c.length)return '';const to=c.map(o=>NARR.hoodLink(o.other)),two=c.length>1,one=two&&c[0].other===c[1].other,rd=c[0].road+(two?' ו'+c[1].road:'');
    return h%2?rd+(two?' מנתקים':' מנתק')+' אותה היום מ'+to[0]+(two&&!one?' ומ'+to[1]:'')+'.':'ברגל, '+rd+(two?' מפרידים':' מפריד')+' בינה לבין '+to[0]+(two&&!one?' ו'+to[1]:'')+'.';}
  /* the opening: the first sentence stands out, the rest explains */
  function text(h){const P0=lead(h),q=PLACE_H.get(HOODS[h].name);if(q){const T=placeTxt(q[0]),i=T.indexOf('. '),a=i>0?T.slice(0,i+1):T,b=i>0?T.slice(i+2):'';const cut=/סוגרות|משני צידי|מתנקזת|חוצות/.test(q[0])?'':cutLine(h);
      const mv=moveLine(h);
      return '<div class="hp-lead"><p><b class="k1">'+mlHTML(a)+'</b> '+mlHTML(b)+(cut?' '+mlHTML(cut):'')+'</p>'+(mv?'<p>'+mlHTML(mv)+'</p>':'')+placeSrc(q)+'</div>';}
    const mv=moveLine(h);return '<div class="hp-lead"><p><b class="k1">'+mlHTML(P0[0]||'')+'</b> '+mlHTML(P0.slice(1).join(' '))+'</p>'+(mv?'<p>'+mlHTML(mv)+'</p>':'')+'</div>';}
  function html(h){return h<0||h>=NH?'':'<section class="hp"><div class="hp-txt">'+text(h)+'</div></section>';}
  /* a park scored as a park (Ido, 23.12): the residential-street score says nothing about a park. Five parts, each 0..1, each with
     the ways, roads or points that make it good or bad, so the panel can light them on the map:
       paths      how much of the park is within 100 m of a way without cars (the city's bicycle-path and bridge layers, footpaths from OSM,
                  car-free edges): 90% and up = 1
       quiet      traffic noise along those ways, estimated from the nearest roads' measured sidewalk level, 3 dB less for every
                  doubling of distance: 55 dB and under = 1, 70 dB and up = 0
       shade      not measured: the city's 2024 canopy survey covers street sidewalks only, so the part is shown as missing and its
                  weight goes to the others
       entrances  the busy roads on the park's edge, by how often they let people cross into the park: a crossing every 250 m = 1
       business   kiosks, cafés, shops and places to go out inside the park (business registry): half for how many there are against
                  the length of its ways (one for every 700 m = full), half for the share that stands within 60 m of a way */
  const PARKW={paths:0.3,quiet:0.2,shade:0.15,entr:0.2,biz:0.15};
  /* Ido, 25.12: the park score is hidden until it is reworked (next week); the card keeps what was measured, without numbers */
  const PARK_HIDE=true;
  const PKC={};
  function park(h){if(!isPark(h))return null;if(PKC[h])return PKC[h];const cl=v=>Math.max(0,Math.min(1,v));const ed=ED[h];
    /* the ways: the separate way layer (a way counts when most of its points are in the park) and the car-free edges */
    const lines=[],kinds={};let wlen=0;
    if(typeof WAYS!=='undefined'&&WAYS){const L_=WAYS.L,D_=WAYS.D;for(let i=0;i<L_.n;i++){let a=0,t=0;for(let k=L_.st[i];k<L_.st[i+1];k+=2){t++;if(inH(L_.xy[k],L_.xy[k+1])===h)a++;}
      if(!t||a*2<t)continue;lines.push(Array.from(L_.xy.subarray(L_.st[i],L_.st[i+1])));wlen+=D_.len[i];kinds[D_.k[i]]=(kinds[D_.k[i]]||0)+D_.len[i];}}
    const cf=[];let clen=0;for(const e of ed)if(EPED[e]===1||EVSRC[e]>2){cf.push(e);clen+=EW[e];lines.push([NXY[2*E[2*e]],NXY[2*E[2*e]+1],NXY[2*E[2*e+1]],NXY[2*E[2*e+1]+1]]);}
    /* points every 25 m along every way, each with its length share */
    const P=[];for(const ln of lines)for(let k=2;k<ln.length;k+=2){const x0=ln[k-2],y0=ln[k-1],x1=ln[k],y1=ln[k+1],d=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.round(d/25));for(let q=0;q<n;q++){const f=(q+0.5)/n,fa=q/n,fb=(q+1)/n;P.push([x0+(x1-x0)*f,y0+(y1-y0)*f,d/n,x0+(x1-x0)*fa,y0+(y1-y0)*fa,x0+(x1-x0)*fb,y0+(y1-y0)*fb]);}}
    const plen=wlen+clen;
    /* paths: a 50 m grid over the park, the share of it within 100 m of a way */
    const bb=HOODS[h].bb;let g=0,gn=0;for(let x=bb[0]+25;x<bb[2];x+=50)for(let y=bb[1]+25;y<bb[3];y+=50){if(inH(x,y)!==h)continue;gn++;for(const p of P){if(Math.abs(p[0]-x)<=100&&Math.abs(p[1]-y)<=100&&Math.hypot(p[0]-x,p[1]-y)<=100){g++;break;}}}
    const cover=gn?g/gn:0,paths=P.length?cl(cover/0.9):0;
    /* quiet: the loudest road reaching each point */
    const loud=[];for(let e=0;e<M;e++){if(!(ENDB[e]>=58)||EPED[e]===1||EVSRC[e]>2)continue;if(EMX[e]<bb[0]-300||EMX[e]>bb[2]+300||EMY[e]<bb[1]-300||EMY[e]>bb[3]+300)continue;loud.push(e);}
    let qs=0,ql=0;const noisyP=[],quietP=[],by=new Map();
    for(const p of P){let L0=50,src=-1;for(const e of loud){if(Math.abs(EMX[e]-p[0])>320||Math.abs(EMY[e]-p[1])>320)continue;const d=Math.max(6,segD(p[0],p[1],e)),Lv=ENDB[e]-10*Math.log10(d/6);if(Lv>L0){L0=Lv;src=e;}}
      qs+=cl((70-L0)/15)*p[2];ql+=p[2];if(L0>=65){noisyP.push(p);if(src>=0){const k=ES[src];by.set(k,(by.get(k)||0)+p[2]);}}else if(L0<=57)quietP.push(p);}
    const loudBy=[...by.entries()].filter(([sid])=>goodName(SNAMES[sid])).sort((a,b)=>b[1]-a[1]).map(([sid,l])=>({sid,name:SNAMES[sid],l}));
    const quiet=ql?qs/ql:NaN;const nl=noisyP.reduce((a,p)=>a+p[2],0),qtl=quietP.reduce((a,p)=>a+p[2],0);
    /* the way in: each busy road on the edge, and the crossings it has into the park */
    let bw=[];try{bw=barriers(h).filter(w=>w.road&&w.km>0.2);}catch(e){bw=[];}
    let ek=0,es=0;const roads=[];for(const w of bw){const r=cl((w.rate===w.rate?w.rate:0)/4);ek+=w.km;es+=r*w.km;roads.push({name:w.road.name,sid:w.road.sid,n:w.n,km:w.km,rate:w.rate,v:r,ed:Array.from(ed).filter(e=>ES[e]===w.road.sid)});}
    roads.sort((a,b)=>a.v-b.v);const entr=ek?es/ek:1;
    /* businesses inside the park, and how many stand by one of its ways */
    const biz=[];let near=0;
    for(let i=0;i<BIZG.length;i++){const gI=BIZG[i];if(gI<1||gI>5)continue;const x=BIZXY[2*i],y=BIZXY[2*i+1];if(x<bb[0]||x>bb[2]||y<bb[1]||y>bb[3]||inH(x,y)!==h)continue;let ok=false;for(const p of P)if(Math.abs(p[0]-x)<=60&&Math.abs(p[1]-y)<=60&&Math.hypot(p[0]-x,p[1]-y)<=60){ok=true;break;}if(ok)near++;biz.push([x,y,ok,gI]);}
    const bizV=biz.length?0.5*cl(biz.length/Math.max(1,plen/700))+0.5*near/biz.length:0;
    const parts={paths,quiet,shade:NaN,entr,biz:bizV};let tot=0,wt=0;for(const k in PARKW){const v=parts[k];if(v===v){tot+=v*PARKW[k];wt+=PARKW[k];}}
    return PKC[h]={tot:wt?tot/wt:NaN,parts,cover,plen,wlen,clen,kinds,lines,noisyP,quietP,nl,qtl,ql,loudBy,roads,biz,near};}
  /* the park's own score in the panel, in place of the street score: the number, the five parts, and one sentence for each with
     the ways, roads or businesses it is about lit on the map */
  function parkHTML(h){const p=park(h);if(!p)return '';const n=v=>v===v?Math.round(v*100):'—',pc=v=>Math.round(v*100)+'%',km=m=>m>=1000?(m/1000).toFixed(m>=10000?0:1)+' ק״מ':nice(Math.round(m/10)*10)+' מ׳';
    const nm=HOODS[h].name,bar=v=>'<span class="cb"><i style="width:'+(v===v?Math.max(3,v*100):0).toFixed(0)+'%;background:'+(v===v?colRG(v):'#d8d3c8')+'"></i></span>';
    const seg=a=>a.map(q=>[q[3],q[4],q[5],q[6]]);
    const bike=p.kinds[1]||0,ft=p.kinds[5]||0,br=(p.kinds[2]||0)+(p.kinds[3]||0),un=(p.kinds[4]||0)+(p.kinds[6]||0);
    const T={};
    T.paths=pc(p.cover)+' מהפארק נמצא עד 100 מ׳ מ'+ML('שביל בלי מכוניות',{lines:p.lines})+'. '+(bike&&ft?'יש בו '+km(ft)+' של שבילי הליכה ו-'+km(bike)+' של שבילי אופניים':bike?'יש בו '+km(bike)+' של שבילי אופניים':(ft?'יש בו '+km(ft)+' של שבילי הליכה, ו':'')+'אין בו שביל אופניים')+(br&&un?', וגם גשרים להולכי רגל ומעברים תת-קרקעיים':br?', וגם גשרים להולכי רגל':un?', וגם מעברים תת-קרקעיים':'')+'. שבילי ההליכה לפי OpenStreetMap, ושבילי האופניים לפי העירייה.';
    const q0=p.ql?p.qtl/p.ql:0,lb=p.loudBy[0];
    T.quiet=(q0<0.05?'כמעט אף שביל כאן לא שקט (עד 57 dB)':pc(q0)+' מאורך השבילים שקט, עד 57 dB')+(p.nl>=100?', ו-'+ML(km(p.nl)+' מהם רועשים',{lines:seg(p.noisyP)})+(lb?' בגלל '+ML(lb.name,{ed:Array.from(ED[h]).filter(e=>ES[e]===lb.sid)}):''):'')+'. זו הערכה לפי הרעש שנמדד במדרכות של הכבישים הקרובים, פחות 3 dB על כל הכפלה של המרחק.';
    T.shade='לא נמדד. סקר החופות של העירייה מודד רק מדרכות של רחובות, ולא שבילים בפארקים'+(PARK_HIDE?'.':', ולכן החלק הזה לא נכנס לציון.');
    T.entr=p.roads.length?p.roads.map(r=>ML(r.name,{ed:r.ed})+': '+(r.n?(r.n===1?'מעבר אחד':r.n+' מעברים')+' לאורך '+km(r.km*1000):'אין מעבר לאורך '+km(r.km*1000))).join('; ')+(PARK_HIDE?'.':'. מעבר כל 250 מ׳ או פחות מקבל את מלוא הציון.'):'אין כביש עמוס לאורך הגבולות של הפארק, ואפשר להגיע אליו מהרחובות שמסביב בלי לחצות כביש כזה.';
    const B=p.biz.length;
    T.biz=B?ML(B===1?'עסק אחד':B+' עסקים',{pts:p.biz.map(b=>[b[0],b[1],8])})+(B===1?' רשום':' רשומים')+' בתוך הפארק'+(()=>{const c={};for(const b of p.biz)c[b[3]]=(c[b[3]]||0)+1;const G=(X&&X.grp)||[];const a=Object.entries(c).sort((x,y)=>y[1]-x[1]).map(([g,k])=>k+' '+(G[g]||'').replace(/^קפה ומסעדות$/,'בתי קפה ומסעדות').replace(/^מזון$/,'חנויות מזון').replace(/^קמעונאות$/,'חנויות').replace(/^שירותים$/,'עסקי שירותים').replace(/^בילוי ותרבות$/,'מקומות בילוי ותרבות'));return a.length>1?': '+a.slice(0,-1).join(', ')+' ו-'+a[a.length-1]:'';})()+'. '+(B===1?(p.near?'הוא נמצא':'הוא לא נמצא'):p.near===B?'כולם נמצאים':p.near===1?'רק אחד מהם נמצא':p.near?p.near+' מהם נמצאים':'אף אחד מהם לא נמצא')+' עד 60 מ׳ משביל.':'אין בפארק עסקים רשומים: לא קיוסק ולא בית קפה.';
    const RW=[['paths','שבילים'],['quiet','שקט'],['shade','צל'],['entr','כניסות מהעיר'],['biz','עסקים בפארק']];
    if(PARK_HIDE)return '<section class="pk pk-off"><div class="pk-h"><p class="note">ציון לפארקים עוד בעבודה. בינתיים כאן מה שנמדד בפארק: השבילים, השקט, הכניסות מהעיר והעסקים שבתוכו.</p></div>'+
      '<div class="crs">'+RW.filter(([k])=>k!=='shade').map(([k,lb_])=>'<p class="pk-t"><b>'+lb_+':</b> '+mlHTML(T[k])+'</p>').join('')+'</div></section>';
    return '<section class="pk"><div class="pk-h"><div class="sx-t" style="'+onCol(colRG(p.tot))+'" data-tip="'+esc('ציון של פארק, מתוך 100: שבילים 30, שקט 20, צל 15, כניסות מהעיר 20, עסקים 15. חלק שלא נמדד לא נספר, והמשקל שלו מתחלק בין האחרים.')+'"><b class="num">'+n(p.tot)+'</b><span>ציון הפארק</span></div>'+
      '<p class="note">לפארק יש ציון משלו, כי ציון השכונות מודד רחובות של מגורים. כאן נספרים השבילים, השקט, הכניסות מהעיר והעסקים שבתוך הפארק.</p></div>'+
      '<div class="crs">'+RW.map(([k,lb_])=>{const v=p.parts[k];return '<div class="cr sub n3"><span class="cn">'+lb_+' <small class="w">'+Math.round(PARKW[k]*100)+'</small></span>'+bar(v)+'<span class="cv num">'+n(v)+'</span></div><p class="pk-t">'+mlHTML(T[k])+'</p>';}).join('')+'</div></section>';}

  return{html,lead,park,parkHTML,isPark,parkHide:PARK_HIDE,stats,facts,peers,pct,med,barriers,kit:{ED,ADJ,RES,pre,inH,nearSt,futRail,nwFix,bikeFix,busFix,xcandIn,OPEN,gap,sideMed}};})();
function hoodProfileHTML(h){try{return HP.html(h);}catch(e){console.error(e);return '';}}
/* hood-profile: end */
