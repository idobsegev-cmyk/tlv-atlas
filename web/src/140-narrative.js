/* story: a street told the way a walker meets it (spec section 30). Every sentence is built from that street's own data:
   crossings, width between the buildings, traffic, noise, shade, shops, the bike path, buses and rail. No figure is invented.
   The arithmetic of the score (points, thresholds, caps) stays in the hover text; the sentence says what is there and where */
const NARR=(()=>{
  const hash=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h);};
  const pick=(seed,arr)=>arr[seed%arr.length];
  const me=n=>(/^[א-ת]/.test(n)?'מ':'מ-')+n;
  const veh=v=>v>=1000?'כ-'+nice(v):'פחות מאלף';
  const m=v=>nice(v)+' מ׳';
  const railM=(ed,A)=>{const ok=ed.filter(e=>A[e]<60000);return ok.length?meanE(ok,e=>A[e]):65000;};
  const median=a=>{if(!a.length)return 0;const s=[...a].sort((x,y)=>x-y);return s[s.length>>1];};
  /* how much of the street, in words */
  const part=f=>f>=0.95?'לכל אורכו':f>=0.8?'כמעט לכל אורכו':f>=0.6?'ברוב הרחוב':f>=0.4?'בכמחצית הרחוב':f>=0.3?'בכשליש מהרחוב':f>=0.2?'בכרבע מהרחוב':'בקטעים קצרים';
  const partF=(F,f)=>F.seg?(f>=0.5?'':'בחלק מהמקטע'):part(f);
  const times=(a,b)=>{const k=a/b;return k>=1.35?xW(k):'יותר';};

  /* every named street that meets this one, by chainage: the landmarks a walker counts */
  function crossings(r){if(r._xa)return r._xa;const own=new Set();for(const e of r.edges)own.add(ES[e]);const at=new Map();
    r.edges.forEach((e,j)=>{for(const n of [E[2*e],E[2*e+1]])if(!at.has(n))at.set(n,r.pos[j]);});
    const raw=[];for(const[n,p] of at)for(let q=off[n];q<off[n+1];q++){const e2=ade[q],s2=ES[e2];if(own.has(s2)||!goodName(SNAMES[s2])||SLEN[s2]<80)continue;raw.push([p,protoDisp(s2),n]);}
    raw.sort((a,b)=>a[0]-b[0]);const out=[];for(const x of raw){if(out.some(o=>o[1]===x[1]&&Math.abs(o[0]-x[0])<120))continue;out.push(x);}
    return r._xa=out;}
  const ends=r=>r.dir==='ns'?['הדרומי','הצפוני']:['המערבי','המזרחי'];
  /* "between X and Y" for a stretch [a,b] of chainage; a stretch with no named street on one side runs to that end */
  function where(r,a,b){const xs=crossings(r);let p=null,n=null;for(const x of xs){if(x[0]<=a+15)p=x;}for(const x of xs){if(x[0]>=b-15&&(!p||x[1]!==p[1])){n=x;break;}}
    const E2=ends(r);const L=p&&n?'בין '+p[1]+' '+toSt(n[1]):p?me(p[1])+' ועד הקצה '+E2[1]:n?'מהקצה '+E2[0]+' ועד '+n[1]:'';return L?ML(L,{ed:mlSpan(r,a,b)}):'';}
  function near(r,a){const xs=crossings(r);let b=null,bd=1e9;for(const x of xs){const d=Math.abs(x[0]-a);if(d<bd){bd=d;b=x;}}const L=b&&bd<160?'ליד '+b[1]:a<r.len*0.25?'בקצה '+ends(r)[0]:a>r.len*0.75?'בקצה '+ends(r)[1]:'באמצע הרחוב';return ML(L,{ed:mlSpan(r,a-60,a+60)});}

  /* the block is measured from one place to cross to the next, and may go on into the next street ('out'), or be one of several along the
     part of the street that carries its length ('more'). Said with its place only when the two are the same ('in') */
  function blockFit(F){if(!F.blockAt||!F.block)return '';const q=(F.blockAt[1]-F.blockAt[0])/F.block;return q<.8?'out':q>1.2?'more':'in';}
  /* the facts of a street (or of one block of it): length-weighted, from the same arrays that draw the map */
  function facts(ed,r){const L=ed.reduce((s,e)=>s+EW[e],0)||1;const car=ed.filter(e=>EPED[e]!==1&&EVSRC[e]<3);
    const F={ed,L,r,seg:!r,
      ped:shareE(ed,e=>EPED[e]===1)/100,part:shareE(ed,e=>EPED[e]===2)/100,
      veh:car.length?meanE(car,e=>EVEH[e]*100):0,counted:car.length?shareE(car,e=>EVSRC[e]>0)/100:0,
      quiet:shareE(ed,e=>ENDB[e]<=60)/100,db:meanE(ed,e=>ENDB[e]),shade:meanE(ed,e=>SH[e]),act:meanE(ed,e=>LACT[e]/10),
      corr:median(ed.filter(e=>LCORR[e]>0&&EPED[e]!==1).map(e=>LCORR[e])),
      main:shareE(ed,e=>PROTO_MAIN[e])/100,blvd:shareE(ed,e=>EWBLVD[e])/100,ow:shareE(ed,e=>ETYPE[e]&8)/100,
      /* the share with a bike path is bpath: F.bike is the cycling score, set below with the other lenses */
      bpath:shareE(ed,e=>EBK[e])/100,two:shareE(ed,e=>EBK[e]&&BDK[e]===2)/100,road:shareE(ed,e=>EBK[e]&&BQK[e]>=10)/100,old:shareE(ed,e=>EBK[e]&&BQK[e]<7)/100,
      bus:protoBusMed(ed),dest:meanE(ed,e=>LDEST[e]/10),lot:shareE(ed,e=>LLOT[e]>0)/100,
      rail:railM(ed,S.future?FRAILM:LRAILM),maj:meanE(ed,e=>(S.future?FMAJ:LMAJ)[e])};
    /* row: businesses per 100 m that line the street. Those of one address (a mall, a tower) are left out */
    F.one=r&&r.edges?oneAddress(ES[r.edges[0]]):null;F.row=F.one?(F.one.all-F.one.n)/Math.max(100,L)*100:F.act;
    {const busy=ed.filter(e=>EBUSP[e]/2>=6);F.busy=busy.length?busy.reduce((s,e)=>s+EW[e],0)/L:0;F.lane=busy.length?shareE(busy,e=>EBL[e])/100:0;
     const ok=ed.filter(e=>obOK(e));F.speed=ok.length>2?ok.reduce((a,e)=>a+EW[e],0)/ok.reduce((a,e)=>a+EW[e]/OBV[e],0):0;}
    for(const k of ['score','walk','bike','transit'])F[k]=meanN(ed,e=>LS[k][e]);
    for(const c of COMP)F['c_'+c.k]=meanN(ed,e=>CF[c.k][e]);
    {const n=ed.filter(e=>EPED[e]!==1);let mx=0;for(const e of n)if(LBLOCK[e]>mx)mx=LBLOCK[e];F.block=mx;F.std=F.main>0.5||F.blvd>0.5||F.veh>=15000?200:100;F.etb=shareE(ed,e=>ETYPE[e]===1)/100;
     if(r&&mx){const ps=[];r.edges.forEach((e,j)=>{if(LBLOCK[e]===mx&&EPED[e]!==1)ps.push(r.pos[j]);});ps.sort((a,b)=>a-b);let a=ps[0],b=ps[0];for(const p of ps){if(p-b<=60)b=p;}F.blockAt=[Math.max(0,a-25),b+25];}}
    F.needs=DAILY.map(q=>[q,meanE(ed,e=>(D[q][E[2*e]]+D[q][E[2*e+1]])/160)]).sort((a,b)=>b[1]-a[1]);
    return F;}

  /* the longest run of 50 m bins that meet a test, as [from,to] chainage */
  function run(r,test){let best=[0,-1],a=-1;r.bins.forEach((b,k)=>{const ok=b&&test(b,k);if(ok&&a<0)a=k;if((!ok||k===r.bins.length-1)&&a>=0){const z=ok?k:k-1;if(z-a>best[1]-best[0])best=[a,z];a=-1;}});
    return best[1]>=best[0]?[best[0]*50,best[1]*50+50]:null;}

  /* ---------- phrases: each returns the sentence and how much it moves the street, so the strongest point leads ---------- */
  const WHO=(db,sd)=>pick(sd+5,[(Math.round(db)-55)+' dB מעל סף המטרד של ארגון הבריאות העולמי',(Math.round(db)-55)+' dB יותר ממה שארגון הבריאות העולמי מגדיר כמטרד','הרבה מעל 55 dB, הסף של ארגון הבריאות העולמי']);
  const XW=F=>F.std===200?'בלי רמזור או מעבר חצייה':'בלי צומת באמצע';
  const GEHL=25;
  function walkBits(F,said){said=said||new Set();const r=F.r,out=[];const sd=hash(r&&r.name||'');
    if(F.ped>0.5){out.push({k:'ped',s:+1,w:3,t:pick(sd,['אין בו תנועת רכב, והמדרכה היא כל הרחוב','הרחוב סגור לרכב: הולכים באמצע, לא בשוליים'])});}
    /* crossing */
    if(F.ped<0.5&&F.block&&F.c_cross===F.c_cross){const x=F.block;
      const cw=Math.min(3,x/F.std-1);
      if(x>=F.std*1.5){const wh=r&&F.blockAt?where(r,F.blockAt[0],F.blockAt[1]):'';
        const ft=blockFit(F);out.push({k:'cross',s:-1,w:cw,t:(ft==='out'?'הרחוב הוא חלק מרצף של ':(wh?wh+' יש ':'יש כאן ')+(ft==='more'?'קטע של ':''))+m(x)+' '+XW(F)+', '+times(x,F.std)+' מהתקן ל'+(F.std===200?'כביש ראשי':'רחוב מקומי')});}
      else if(F.c_cross>=0.9&&F.c_xing>=0.6)out.push({k:'cross',s:+1,w:0.5,t:'יש צומת לחצות בו כל '+m(Math.max(60,Math.round(x/10)*10))+' לכל היותר'});}
    /* the road between the buildings */
    if(F.ped<0.5&&F.corr&&!said.has('corr')){if(F.corr>=45)out.push({k:'wid',s:-1,w:(1-(F.c_wid||0))*1.1,t:F.corr+' מ׳ מחזית לחזית, '+times(F.corr,GEHL)+' מהמרחק שבו עוד מזהים פנים מצד לצד'});
      else if(F.corr<=22&&F.veh<8000)out.push({k:'wid',s:+1,w:0.6,t:pick(sd+1,['רחוב צר, '+F.corr+' מ׳ מחזית לחזית: מזהים פנים מצד לצד','רק '+F.corr+' מ׳ בין הבניינים, רחוב בקנה מידה של הולכי רגל'])});}
    /* traffic and noise */
    if(F.ped<0.5&&F.db>=66)out.push({k:'noise',s:-1,w:(F.db-60)/8,t:'על המדרכה '+LRI(Math.round(F.db)+' dB')+', '+(F.bus>=30?'מהמכוניות ומהאוטובוסים':F.veh<1500?'מהרחובות שמסביב':'בעיקר מהמכוניות')});
    else if(F.db<=57&&F.ped<0.5)out.push({k:'noise',s:+1,w:0.7,t:'שקט: '+(F.veh?veh(F.veh)+' כלי רכב ביום ו-':'')+LRI(Math.round(F.db)+' dB')+' על המדרכה'});
    /* shade */
    if(F.shade<=25){const ex=r?run(r,b=>b[2]<10):null;out.push({k:'shade',s:-1,w:(30-F.shade)/22,t:(F.shade<1?'אין עץ אחד שמצל על המדרכה':'רק '+Math.round(F.shade)+'% מהמדרכות בצל עצים')+(F.shade>=1&&ex&&ex[1]-ex[0]>=150?'; '+where(r,ex[0],ex[1])+', '+m(ex[1]-ex[0])+', אין עץ אחד שמצל':'')});}
    else if(F.shade>=55)out.push({k:'shade',s:+1,w:(F.shade-45)/25,t:pick(sd+3,['עצים מצלים על '+Math.round(F.shade)+'% מהמדרכות','הולכים בצל: '+Math.round(F.shade)+'% מהמדרכות מתחת לחופות עצים'])});
    /* shops */
    if(F.row>=8&&!said.has('act')){const best=r?run(r,b=>b[3]>=6):null;out.push({k:'front',s:+1,w:Math.min(1.4,F.act/12),t:Math.round(F.act)+' עסקים פתוחים לרחוב בכל 100 מ׳'+(best&&best[1]-best[0]>=150?', והרצף הצפוף ביותר '+where(r,best[0],best[1]):'')});}
    else if(F.main>0.5&&F.act<2){const dead=r?run(r,b=>b[3]===0):null;out.push({k:'front',s:-1,w:0.9,t:dead&&dead[1]-dead[0]>=200?where(r,dead[0],dead[1])+', '+m(dead[1]-dead[0])+', אין עסק אחד שפתוח לרחוב':'כמעט אין עסקים שפתוחים לרחוב: קירות, גדרות וחניות'});}
    /* daily needs */
    if(F.dest>=11&&F.needs){const far=F.needs[0];out.push({k:'dest',s:-1,w:(F.dest-8)/6,t:'הצרכים היומיים רחוקים'+(BORDER.over(F.ed,far[1]*80)?', לפחות בתוך העיר':'')+': '+CAT[far[0]].label+' '+fmtMin(far[1])+' הליכה'+(F.needs[1]&&F.needs[1][1]>=12?', '+CAT[F.needs[1][0]].label+' '+fmtMin(F.needs[1][1]):'')});}
    else if(F.needs){const far=F.needs[0][1],n5=F.needs.filter(x=>x[1]<=5).length;if(far<=7)out.push({k:'dest',s:+1,w:0.6,t:pick(sd+7,['כל שבעת הצרכים היומיים, ממכולת ועד גן ילדים, עד '+fmtMin(far)+' הליכה','מכולת, מרפאה, בית ספר וגן ילדים: הכול עד '+fmtMin(far)+' ברגל','אפשר לחיות כאן בלי רכב: כל הצרכים היומיים עד '+fmtMin(far)+' הליכה'])});else if(n5>=5)out.push({k:'dest',s:+1,w:0.4,t:n5+' משבעת הצרכים היומיים עד 5 דק׳ הליכה'});}
    /* open-air parking */
    if(F.lot>=0.2){out.push({k:'lot',s:-1,w:F.lot*1.5,t:'חניון פתוח לצד '+Math.round(F.lot*100)+'% מהרחוב'});}
    return out;}
  function bikeBit(F){const r=F.r;if(F.ped>0.5&&F.bpath<0.3)return {s:+1,t:'בלי מכוניות: רוכבים בנחת, גם בלי שביל'};
    if(F.bpath>=0.6){const kind=F.road>=0.5?'ברמת הכביש':F.old>=0.5?'ישן, משורטט על המדרכה':'על המדרכה';const dirs=F.two>=F.bpath*0.6?'דו-כיווני':'לכיוון אחד';
      const gap=r?run(r,(b,k)=>{const a=binAgg(r)[k];return a&&!a.bike;}):null;
      const net=F.c_net===F.c_net?(F.c_net>=0.9?', מחובר לרשת השבילים הגדולה בעיר':F.c_net<0.4?', אבל מנותק משאר הרשת':''):'';
      const gw=gap&&gap[1]-gap[0]>=150&&F.bpath<0.95?where(r,gap[0],gap[1]):'';
      return {s:F.road>=0.5&&F.two>=F.bpath*0.6?+1:0,t:('שביל '+dirs+' '+kind+' '+partF(F,F.bpath)).trim()+net+(gw?'. '+gw+' הוא נקטע':'')};}
    if(F.bpath>=0.2&&!F.seg)return {s:-1,t:'שביל רק '+part(F.bpath)+'. בשאר הרחוב רוכבים בכביש, עם '+veh(F.veh)+' כלי רכב ביום'};
    if(F.veh>=6000||F.bus>=20)return {s:-1,t:'אין שביל, ורוכבים בין '+veh(F.veh)+' כלי רכב ביום'+(F.bus>=6?' ו-'+Math.round(F.bus)+' אוטובוסים בשעת שיא':'')};
    if(F.ow>=0.5){const ed=F.ed.filter(e=>!EBK[e]&&CFW&&CFW[e]>0&&CFW[e]<4);const c=ed.length?Math.round(median(ed.map(e=>CFW[e]))):0;const fr=ed.filter(e=>CFREE&&CFREE[e]<255).map(e=>CFREE[e]/10);
      const fw=fr.length?median(fr).toFixed(1):null;
      return {s:c===1?+1:0,t:'רחוב חד-סטרי בלי שביל, עם '+veh(F.veh)+' כלי רכב ביום. '+(c===1?'בין המכוניות החונות נשארים '+(fw?fw+' מ׳':'מספיק מקום')+', אפשר לפתוח אותו לרכיבה נגד הכיוון':c===3?'החניה משני הצדדים משאירה '+(fw?fw+' מ׳':'מעט מקום')+', צר מדי לרכיבה נגד הכיוון':c===2?'בין החונים נשארים '+(fw?fw+' מ׳':'כ-3 מ׳')+': גבולי לרכיבה נגד הכיוון':'הרוחב בין החונים לא נמדד, ולא ידוע אם אפשר לרכוב נגד הכיוון')};}
    return F.veh<3000?{s:+1,t:'אין שביל, אבל התנועה דלילה: '+veh(F.veh)+' כלי רכב ביום, ואפשר לרכוב בכביש'}:{s:0,t:'אין שביל, והתנועה בינונית: '+veh(F.veh)+' כלי רכב ביום'};}
  function transitBit(F){const b=Math.round(F.bus),rail=F.rail,parts=[],more=[];let s=0;
    if(b>=20){parts.push(b+' אוטובוסים בשעת שיא לכל כיוון');if(F.lane>=0.8){parts.push(('עם נת״צ '+partF(F,F.lane).replace('לכל אורכו','לכל האורך')).trim());s=+1;}else if(F.lane>=0.2)parts.push((F.lane>=0.6?'עם נת״צ ':'נת״צ רק ')+partF(F,F.lane));else{parts.push('בלי נת״צ');s=-1;}
      if(F.speed)parts.push((F.speed<12?'וזוחלים ':'ונוסעים ')+Math.round(F.speed)+' קמ״ש בממוצע בבוקר');}
    else if(b>=6)parts.push(b+' אוטובוסים בשעת שיא לכל כיוון');
    else if(F.c_freq>=0.9)parts.push('אוטובוס כל כמה דקות בתחנה סמוכה');
    else{parts.push('מעט אוטובוסים');s=-1;}
    const fr=railM(F.ed,FRAILM),ot=S.future?null:BORDER.of(F.ed,rail);
    if(rail<=500){more.push((S.future?'ב-2031 ':'')+'תחנת רכבת או רק״ל '+(rail<=150?'ממש כאן':'עד '+m(rail)+' הליכה'));s=Math.max(s,0)+1;}
    else if(ot&&(ot.d<=2500||fr<=500))more.push('תחנת '+ot.n+', מעבר לגבול העיר, נמצאת כ-'+m(Math.round(ot.d/50)*50)+' מכאן בקו אוויר'+(fr<=500?'; עם הקו הסגול והירוק תהיה תחנה '+(fr<=150?'ממש כאן':'במרחק כ-'+m(Math.round(fr/10)*10)):''));
    else if(!S.future&&fr<=500&&rail>5000)more.push('היום אין תחנת רכבת או רק״ל בטווח הליכה; עם הקו הסגול והירוק תהיה תחנה '+(fr<=150?'ממש כאן':'במרחק כ-'+m(Math.round(fr/10)*10)));
    else if(!S.future&&fr<=500&&rail-fr>=300){const sd=hash(F.r?F.r.name:'');more.push(pick(sd,['התחנה הקרובה של רכבת או רק״ל רחוקה היום כ-'+m(Math.round(rail/100)*100)+' הליכה; עם הקו הסגול והירוק היא תהיה '+(fr<=150?'ממש כאן':'כ-'+m(Math.round(fr/10)*10)),'הרק״ל תשנה כאן הרבה: מכ-'+m(Math.round(rail/100)*100)+' הליכה לתחנה היום ל'+(fr<=150?'תחנה ממש כאן':'כ-'+m(Math.round(fr/10)*10))+' עם הקו הסגול והירוק']));}
    else if(rail>=1200)more.push('הרכבת או הרק״ל הקרובה '+(rail>=2000?'רחוקה, יותר מ-2 ק״מ הליכה':'כ-'+m(rail)+' הליכה'));
    return {s,t:parts.join(', ')+(more.length?'. '+more.join('. '):'')};}

  /* the lead under the score. No fixed template: the strongest observations lead, two or three of them,
     joined by what they are to each other; the kind of street opens only when it adds something */
  
  
  function said(F){const k=new Set();if(F.ped<=0.5&&(F.blvd>0.5||F.veh>=15000||F.row<10))k.add('veh');if(F.row>=10||F.ped>0.5&&F.row>=8)k.add('act');if(F.veh>=15000&&F.corr&&F.blvd<=0.5)k.add('corr');return k;}
  /* neighbourhoods on each side of a street: points 90 m off its edges */
  function sides(r){if(r._sides)return r._sides;const L=new Map(),Rt=new Map(),n=r.edges.length,st=Math.max(1,Math.floor(n/16));
    for(let j=0;j<n;j+=st){const e=r.edges[j],a=E[2*e],b=E[2*e+1];let dx=NXY[2*b]-NXY[2*a],dy=NXY[2*b+1]-NXY[2*a+1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
      for(const[sg,Mp]of[[1,L],[-1,Rt]])for(const d of [70,160]){const h=hoodAt(EMX[e]-dy*d*sg,EMY[e]+dx*d*sg);if(h)Mp.set(h.name,(Mp.get(h.name)||0)+1);}}
    const top=Mp=>[...Mp.entries()].sort((a,b)=>b[1]-a[1]).map(x=>x[0]);const o=[top(L),top(Rt)];o.n=[L,Rt];return r._sides=o;}
  /* bike paths of other streets that meet this one */
  function bikeCross(r){const own=new Set(r.edges),sid=r.sid!=null?r.sid:ES[r.edges[0]],got=new Map();
    for(const e of r.edges)for(const n of [E[2*e],E[2*e+1]])for(let q=off[n];q<off[n+1];q++){const e2=ade[q];if(own.has(e2)||!EBK[e2]||ES[e2]===sid)continue;const nm=SNAMES[ES[e2]];if(!goodName(nm))continue;if(!got.has(nm))got.set(nm,[]);got.get(nm).push(e2);}
    return [...got.entries()].slice(0,3);}
  /* the names that open with the article lose it after ב and ל: "במשתלה", "לצפון הישן" */
  const HART=/^ה(?=משתלה|צפון ה|תקוה)/,le0=n=>(/^[א-ת]/.test(n)?'ל':'ל-')+hoodLink(n,1),be0=n=>'ב'+hoodLink(n,1);
  function hoodLink(name,bare){const i=HOODS.findIndex(h=>h.name===name),t=bare===1?name.replace(HART,''):name;return i<0?t:ML(t,{go:()=>selectHood(i)});}
  function stLink(o){return ML(o.name,{go:()=>{const p=streetProfile(o.sid);if(p)openProfile(p,true);}});}
  /* one pass over the network: every named street with its traffic, crossing, longest gap, length and centre */
  let ST=null;function streets(){if(ST)return ST;const A=new Map();
    for(let e=0;e<M;e++){const sid=ES[e];if(sid==null||sid>=SNAMES.length||EPED[e]===1)continue;let a=A.get(sid);if(!a)A.set(sid,a={sid,name:SNAMES[sid],L:0,v:0,vl:0,x:0,xl:0,cx:0,cy:0,blk:0,bl:0,et:0});
      const w=EW[e];a.L+=w;if(EVSRC[e]<3){a.v+=EVEH[e]*100*w;a.vl+=w;}const cx=CF.xing[e];if(cx===cx){a.x+=cx*w;a.xl+=w;}a.cx+=EMX[e]*w;a.cy+=EMY[e]*w;if(LBLOCK[e]>a.blk)a.blk=LBLOCK[e];a.bl+=EWBLVD[e]*w;if(ETYPE[e]===1)a.et+=w;}
    ST=[...A.values()].filter(a=>a.L>=500).map(a=>({sid:a.sid,name:a.name,len:a.L,veh:a.vl?a.v/a.vl:0,xing:a.xl?a.x/a.xl:NaN,x:a.cx/a.L,y:a.cy/a.L,blk:a.blk,blvd:a.bl/a.L,etb:a.et/a.L}));return ST;}
  const cen=r=>{let x=0,y=0,L=0;for(const e of r.edges){x+=EMX[e]*EW[e];y+=EMY[e]*EW[e];L+=EW[e];}return [x/L,y/L];};
  /* the shared finding: a busy road that is hard to cross, with a different neighbourhood on each side */
  function barrier(r,F){if(r._bar!==undefined)return r._bar;F=F||NARR.of(r);r._bar=null;if(F.ped>=0.5||!(F.veh>=15000||F.main>0.5)||!(F.c_xing<0.45))return null;
    const sd0=sides(r),[L,Rt]=sd0.n;let A=null,B=null,da=1,db=1;for(const[k,v]of L){const d=v-(Rt.get(k)||0);if(d>da){da=d;A=k;}}for(const[k,v]of Rt){const d=v-(L.get(k)||0);if(d>db&&k!==A){db=d;B=k;}}
    const weak=Array.from(r.edges).filter(e=>CF.xing[e]<0.3&&EPED[e]!==1);if(!A||!B)return null;
    return r._bar={a:A,b:B,ai:HOODS.findIndex(h=>h.name===A),bi:HOODS.findIndex(h=>h.name===B),weak,xing:F.c_xing,veh:F.veh,block:F.block};}
  /* a comparable road nearby that is easy to cross */
  /* a street close to the loudest place of this one, that runs the same way and is quiet: where to walk instead */
  function quieter(r){let l=r.edges[0];for(const e of r.edges)if(ENDB[e]>ENDB[l])l=e;const x=EMX[l],y=EMY[l],D=e=>{const a=E[2*e],b=E[2*e+1],dx=NXY[2*b]-NXY[2*a],dy=NXY[2*b+1]-NXY[2*a+1],n=Math.hypot(dx,dy)||1;return[dx/n,dy/n];},[ux,uy]=D(l),own=new Set(r.edges),T=new Map();
    for(let e=0;e<M;e++){if(own.has(e)||ENDB[e]>61||EPED[e]===3)continue;const dx=EMX[e]-x,dy=EMY[e]-y;if(Math.abs(dx)>300||Math.abs(dy)>300||!goodName(SNAMES[ES[e]])||ES[e]===r.sid)continue;const q=D(e);if(Math.abs(q[0]*ux+q[1]*uy)<.86)continue;const off=Math.abs(dx*uy-dy*ux),al=Math.abs(dx*ux+dy*uy);if(off<45||off>260||al>220)continue;const o=T.get(ES[e])||{sid:ES[e],w:0,db:0,off:0};o.w+=EW[e];o.db+=EW[e]*ENDB[e];o.off+=EW[e]*off;T.set(ES[e],o);}
    let b=null;for(const o of T.values()){if(o.w<120)continue;o.db/=o.w;o.off/=o.w;if(!b||o.off+o.db*4<b.off+b.db*4)b=o;}return b?{sid:b.sid,name:protoDisp(b.sid),db:Math.round(b.db),d:Math.round(b.off/10)*10}:null;}
  function better(r,F){const[x,y]=cen(r),sid=r.sid!=null?r.sid:ES[r.edges[0]];let best=null,bd=1e9;
    const need=Math.max(0.5,F.c_xing+0.25);for(const o of streets()){if(o.sid===sid||o.len<600||!(o.xing>=need)||o.veh<F.veh*0.6||o.veh>F.veh*1.8)continue;const d=Math.hypot(o.x-x,o.y-y);if(d<4500&&d<bd){bd=d;best=o;}}return best;}
  /* the nearest street that works as a boulevard: a walkable median along most of it */
  function realBlvd(r){const[x,y]=cen(r),sid=r.sid!=null?r.sid:ES[r.edges[0]];let best=null,bd=1e9;for(const o of streets()){if(o.sid===sid||o.blvd<0.6||o.len<500)continue;const d=Math.hypot(o.x-x,o.y-y);if(d<bd){bd=d;best=o;}}return best;}
  /* every busy road that cuts a neighbourhood off from its neighbour, for the neighbourhood card */
  const BOF=new Map();function barriersOf(h){if(BOF.has(h))return BOF.get(h);const name=HOODS[h]&&HOODS[h].name,sids=new Set();
    for(let e=0;e<M;e++)if(EHOOD[e]===h&&EPED[e]!==1&&EVEH[e]*100>=12000&&goodName(SNAMES[ES[e]]))sids.add(ES[e]);
    const out=[];for(const sid of sids){const r=streetProfile(sid);if(!r)continue;const b=barrier(r);if(b&&(b.a===name||b.b===name))out.push({sid,name:SNAMES[sid],other:b.a===name?b.b:b.a,otherI:b.a===name?b.bi:b.ai,weak:b.weak,veh:b.veh,block:b.block,xing:b.xing});}
    out.sort((p,q)=>p.xing-q.xing);BOF.set(h,out);return out;}
  function more(F){const r=F.r,sd=hash(r&&r.name||''),o=[];if(F.ped>0.5)return o;
    if(F.shade>=55&&F.db>=66)o.push({k:'gn',s:-1,w:1.3,cover:['shade','noise'],l:'walk',t:pick(sd,['ירוק ורועש: עצים מצלים על '+Math.round(F.shade)+'% מהמדרכות, ועדיין '+LRI(Math.round(F.db)+' dB')+' על המדרכה','הצל כאן טוב, '+Math.round(F.shade)+'% מהמדרכות, אבל הרעש לא: '+LRI(Math.round(F.db)+' dB')+', '+WHO(F.db,sd)])});
    const bar=r?barrier(r,F):null;
    if(bar)o.push({k:'barrier',s:-1,w:1.6+(0.45-F.c_xing),cover:[],l:'walk',t:pick(sd+2,['הוא '+ML('חוצץ',{ed:bar.weak})+' בין '+hoodLink(bar.a)+' '+le0(bar.b),hoodLink(bar.a)+' ו'+hoodLink(bar.b)+' יושבות משני צדדיו, ו'+ML('המעבר ביניהן קשה',{ed:bar.weak}),'בין '+hoodLink(bar.a)+' '+le0(bar.b)+' עובר כאן כביש ש'+ML('קשה לחצות',{ed:bar.weak})+', וההליכה בין שתי השכונות נפגעת'])});
    if(r&&bar){const alt=better(r,F);if(alt)o.push({k:'alt',s:0,w:0.85,with:'barrier',cover:[],l:'walk',t:pick(sd+3,['לעומתו, ב'+stLink(alt)+' עוברים כ-'+nice(Math.round(alt.veh/100)*100)+' כלי רכב ביום, ועדיין יש שם מקום לחצות כל '+m(alt.blk)+' לכל היותר',stLink(alt)+', לא רחוק מכאן, מראה שאפשר אחרת: כ-'+nice(Math.round(alt.veh/100)*100)+' כלי רכב ביום, ומקום לחצות כל '+m(alt.blk)+' לכל היותר'])});}
    if(F.etb>=0.5&&F.blvd<0.3&&F.ped<0.5){const bv=realBlvd(r);o.push({k:'blvdx',s:-1,w:1.5,cover:[],l:'walk',t:pick(sd+5,['בשכבת הרחובות העירונית הוא רשום כשדרה, אבל אין בו שביל הליכה באמצע: '+veh(F.veh)+' כלי רכב ביום'+(F.corr?' ו-'+F.corr+' מ׳ מחזית לחזית':''),'שדרה רק בשם: העירייה מסווגת אותו כשדרה, אבל אין בו שביל הליכה באמצע, והוא מתפקד ככביש של '+veh(F.veh)+' כלי רכב ביום'])+(bv?'. '+pick(sd+6,['שדרה שעובדת נראית כמו ','להשוואה: ','כך נראית שדרה: '])+stLink(bv):'')});}
    if(r&&F.bpath<0.3){const xs=bikeCross(r);if(xs.length)o.push({k:'bikex',s:-1,w:0.75,cover:[],l:'bike',t:(xs.length>1?'שבילי ':'השביל של ')+xs.map((x,i)=>(i&&i===xs.length-1?' ו':i?', ':'')+ML(x[0],{ed:x[1]})).join('')+(xs.length>1?' חוצים':' חוצה')+' אותו, אבל לאורכו אין שביל שיחבר ביניהם'});}
    return o;}
  
  

  /* section 36: the opening is an overview, not a table in words (Ido's feedback, 23.12.2026). What the street is and does in
     the city, what it is like to be in it, and what would change it most, in plain words and with no figures; the figures go
     down to the lens lines and the crossing and noise boxes, where each one is explained. docs/profile-taste.md has the rules */
  const PARKY=/פארק|גן |גני |הירקון|חוף|טיילת/;
  function lead(F){const r=F.r,sd=hash(r?r.name:(F.ed[0]+''));F._kind=false;F._used=new Set();
    const O=LB.osm||{lanes:{},sq:[],ped:{}},pdO=r?O.ped[r.name]:null;
    const busy=F.veh>=15000||F.main>0.5,ped=F.ped>0.5||!!(pdO&&pdO[0]>=r.len*0.6&&F.veh<4000),blvd=F.blvd>0.5;
    const rn=r?(()=>{const s=new Set();for(const e of r.edges){s.add(E[2*e]);s.add(E[2*e+1]);}return [...s];})():[];
    const dTo=(x,y)=>{let d=1e9;for(const n of rn)d=Math.min(d,Math.hypot(NXY[2*n]-x,NXY[2*n+1]-y));return d;};
    const central=r&&(blvd?r.len>=1200&&(F.bus>=30||F.veh>=10000):r.len>=1500&&F.row>=10&&(F.row>=15||F.bus>=30));
    /* closed all day along most of it, along a part, or only in some of the hours */const cl_=r&&CLOSED.of(r),pf=Math.max(F.ped,cl_?cl_.full/r.len:0),pp=Math.max(F.part,cl_?cl_.part/r.len:0),pw=pf>=.85?'רחוב בלי מכוניות':pf+pp>.5?pf>=pp?'רחוב שרובו בלי מכוניות':'רחוב שנסגר למכוניות בחלק מהיום':'רחוב בלי מכוניות',word=ped?pw:blvd?(central?'אחת השדרות המרכזיות בעיר':'שדרה'):F.veh>=40000?'כביש עמוס מאוד':busy?'כביש עמוס':F.row>=10?(central?'אחד הרחובות המסחריים המרכזיים בעיר':'רחוב מסחרי'):F.veh<3000?'רחוב מגורים שקט':'רחוב עירוני';
    const fem=!ped&&blvd;const bar=r&&!ped?barrier(r,F):null;let s1;
    if(bar){F._used.add('barrier');const pa=PARKY.test(bar.a),pb=PARKY.test(bar.b);
      if(pa!==pb){const park=pa?bar.a:bar.b,other=pa?bar.b:bar.a;s1=word+' ש'+ML(fem?'מנתקת':'מנתק',{ed:bar.weak})+' את '+hoodLink(other)+' מ'+hoodLink(park);}
      else s1=pick(sd,[word+' ש'+ML(fem?'חוצצת':'חוצץ',{ed:bar.weak})+' בין '+hoodLink(bar.a)+' '+le0(bar.b),word+' שעובר'+(fem?'ת':'')+' בין '+hoodLink(bar.a)+' '+le0(bar.b)+' ו'+ML(fem?'מפרידה':'מפריד',{ed:bar.weak})+' ביניהן']);}
    else if(r&&!ped&&busy&&F.c_xing<0.45&&(()=>{const[L0,R0]=sides(r).n;F._thru=[...L0.keys()].filter(k=>Math.min(L0.get(k),R0.get(k)||0)>=3).sort((a,b)=>Math.min(R0.get(b),L0.get(b))-Math.min(R0.get(a),L0.get(a))).slice(0,2);return F._thru.length;})()){
      const wk=Array.from(r.edges).filter(e=>CF.xing[e]<0.3&&EPED[e]!==1);F._used.add('barrier');
      s1=word+' '+pick(sd,['שעובר באמצע ','שחוצה את '])+and2(F._thru.map(hoodLink))+' ו'+ML(F._thru.length>1?'מפריד בין חלקיהן':'מפריד בין שני חלקיה',{ed:wk});}
    else if(r&&LINEP.has(r.name))s1='פארק צר וארוך, בלי מכוניות'+(shareE(r.edges,e=>EBK[e])>=90?', עם שביל אופניים לכל אורכו. באים לכאן גם לטייל ולשבת, ולא רק לעבור':'');/* section 44 */
    else if(ped)s1=F.row>=8?pw+', מלא עסקים פתוחים לרחוב':pw;
    else if(blvd)s1=(central?'אחת השדרות המרכזיות בעיר, ':'שדרה ')+'עם שביל הליכה באמצע'+(F.row>=6?' וחנויות לאורכה':'');
    else if(F.row>=10)s1=central?pick(sd,['אחד הרחובות המסחריים המרכזיים בעיר, מלא חנויות ובתי קפה','רחוב מסחר מרכזי של העיר, עם חנויות ובתי קפה לאורכו']):pick(sd,['רחוב מסחרי חי','רחוב של חנויות ובתי קפה']);
    else if(F.veh<3000&&F.act<4)s1=F.quiet>=0.5?pick(sd,['רחוב מגורים שקט','רחוב מגורים קטן ושקט']):'רחוב מגורים';
    else s1=word;
    let half='';if(r&&r.len>=1500&&r.pos&&!F._noHalf){const xs0=crossings(r).filter(x=>x[0]>r.len*0.3&&x[0]<r.len*0.7).sort((p,q)=>Math.abs(p[0]-r.len/2)-Math.abs(q[0]-r.len/2));const cx0=xs0[0]||null,mid=cx0?cx0[0]:r.len/2,A0=[],B0=[];r.edges.forEach((e,j)=>(r.pos[j]<mid?A0:B0).push(e));
      const Fa=facts(A0,null),Fb=facts(B0,null),en=ends(r);
      const kw=f=>f.blvd>0.5?'שדרה של ממש, עם שביל הליכה באמצע':f.veh>=15000?'כביש עמוס':f.act>=10?'רחוב מסחרי חי':f.veh<4000&&f.quiet>=0.5?'רחוב שקט':'רחוב עירוני';
      let ka=kw(Fa),kb=kw(Fb);const BL='שדרה של ממש, עם שביל הליכה באמצע';
      if(pdO&&/^שדרות/.test(r.name)&&pdO[0]>=300){const dd=ed=>{let d=1e9;for(const e of ed)d=Math.min(d,Math.hypot(EMX[e]-pdO[1],EMY[e]-pdO[2]));return d;};if(dd(A0)<dd(B0))ka=BL;else kb=BL;F._prom=true;}
      if(ka!==kb){const TO={'הצפוני':'צפונה','הדרומי':'דרומה','המזרחי':'מזרחה','המערבי':'מערבה'};const pr=fem?'היא ':'הוא ';
        const la=cx0?ML('מהקצה '+en[0]+' ועד '+cx0[1],{ed:A0}):ML('בחלק '+en[0],{ed:A0}),lb=cx0?ML('מ'+cx0[1]+' '+TO[en[1]],{ed:B0}):ML('בחלק '+en[1],{ed:B0});
        half=la+' '+pr+ka+', ו'+lb+' '+pr+kb+'.';
        F._half=true;}}
    if(F._half&&!bar&&(s1===word||half.includes(s1)))s1='';
    if(F.etb>=0.5&&F.blvd<0.3&&!ped&&!F._half)s1=pick(sd+1,['שדרה רק בשם: ','רשום כשדרה, אבל בפועל '])+s1;
    
    /* transit, only where it says something about the street: a main bus axis, or a future line along it */
    let s4='';if(r&&!ped){const st=P.rail_future,L={},al=lineAlong(r);for(let i=0;i<st.n.length;i++){const l=st.l[i];if(l!=='סגול'&&l!=='ירוק')continue;const n=st.node[i];if(dTo(NXY[2*n],NXY[2*n+1])<=200)L[l]=(L[l]||0)+1;}
      const fl=al?al.l:Object.keys(L).sort((a,b)=>L[b]-L[a])[0],axis=F.bus>=40,ax_=axis?(fem?'זו':'זה')+' ציר אוטובוסים ראשי, ו':'';
      if(fl&&F.rail>700&&(F.veh>=6000||F.bus>=10))s4=ax_+(al?al.f>=.5?'הקו ה'+fl+' שיעבור לאורכו צפוי לשנות את התחבורה בו.':'הקו ה'+fl+' יעבור בחלק ממנו.':L[fl]>=2?'תחנות של הקו ה'+fl+' יהיו ממש ליד.':'תחנה של הקו ה'+fl+' תהיה ממש ליד.');
      else if(axis&&!F.lane)s4=(fem?'זו':'זה')+' ציר אוטובוסים ראשי, ואין בו נת״צ.';}
    /* what it is like: the good and the bad, as things, without figures */
    const good=[],bad=[];
    if(!ped&&(F.block>=F.std*3||F.c_xing<0.3))bad.push({w:3,t:pick(sd+2,['כמעט אין איפה לחצות','אין כמעט מקום בטוח לחצות'])});
    else if(!ped&&F.c_xing>=0.45&&F.veh<3000&&F.block>=F.std*1.8)bad.push({w:1.2,t:pick(sd+2,['קטע ארוך בלי רחוב שחוצה אותו','קטע ארוך בלי פנייה לרחוב אחר'])});
    else if(!ped&&(F.c_xing<0.45||F.block>=F.std*1.8))bad.push({w:2,t:'קשה לחצות'});
    else if(!ped&&F.veh>=6000&&F.c_xing>=0.7)good.push({w:1,t:'מעברים נוחים למרות התנועה'});
    /* a boulevard whose shops stand in its middle walk, not in the houses: kiosks and cafés within 10 m of the centre line */
    const midB=r&&r.pos&&F.blvd>0.5&&!ped?nearStreet(r,BIZG.length,(i,a)=>BIZXY[2*i+a],10).filter(([i])=>BIZG[i]>=1&&BIZG[i]<=5):[];
    const mall=r&&!ped?PLACES.find(o=>o.c==='shop'&&dTo(o.x,o.y)<=180):null;
    if(mall&&(F.act<4||F.one))bad.push({w:2.4,t:'העסקים מרוכזים ב'+ML(mall.n,{x:mall.x,y:mall.y})+' ולא פתוחים לרחוב'});
    else if(midB.length>=4&&F.act<4)good.push({w:1.6,t:ML('קיוסקים ובתי קפה',{pts:midB.map(([i])=>[BIZXY[2*i],BIZXY[2*i+1],14])})+' במרכז השדרה'});
    else if(!ped&&F.act<1.5&&(busy||F.veh>=6000))bad.push({w:2.2,t:pick(sd+3,['אין לאורכו עסקים שפתוחים לרחוב','אין חנויות או משהו שמזמין לעצור'])});
    else if(F.one&&!ped)bad.push({w:2,t:(F.one.n>=F.one.all*0.9?'כמעט כל העסקים מרוכזים ב':F.one.n>F.one.all/2?'רוב העסקים מרוכזים ב':'חצי מהעסקים מרוכזים ב')+ML('כתובת אחת',{pts:[[F.one.x,F.one.y,18]]})+' ולא לאורך הרחוב'});
    else if(F.row>=10&&!ped&&!(!half&&/חנויות|מסחרי|מסחר /.test(s1||'')))good.push({w:1.4,t:'הרבה עסקים פתוחים לרחוב'});/* the opening said it already */
    if(F.lot>=0.2)bad.push({w:1.6,t:'חניונים פתוחים במקום חזית'});
    if(F.db>=66.5&&!ped)bad.push({w:1.4,k:'noise',t:F.bus>=30?pick(sd+4,['הרעש של המכוניות והאוטובוסים מעיק על ההולכים','הרבה רעש ממכוניות ומאוטובוסים']):F.veh<1500?'רעש חזק מהרחובות שמסביב':pick(sd+4,['רעש חזק של תנועה','הרעש מהמכוניות חזק'])});else if(F.db<=57&&!ped&&!/שקט/.test(s1||''))good.push({w:0.8,t:'שקט'});
    if(F.shade>=55)good.push({w:1.2,t:pick(sd+5,['צל טוב','מדרכות מוצלות','צל לאורך הדרך'])});else if(F.shade<=15)bad.push({w:1.1,k:'shade',t:pick(sd+5,['כמעט אין צל','המדרכות חשופות לשמש'])});
    /* OSM (Geofabrik 22.12.2026): squares and pedestrian areas that the street reaches, and lanes where they are tagged */
    let place='';if(r&&!ped&&!F._prom&&pdO&&pdO[0]>=150&&pdO[0]<=r.len*0.6&&dTo(pdO[1],pdO[2])<=60){let act=0;for(const n of rn)if(Math.hypot(NXY[2*n]-pdO[1],NXY[2*n+1]-pdO[2])<=150)act=Math.max(act,NACT[n]);
      place='חלק מ'+(fem?'השדרה':'הרחוב')+' הוא '+ML('מדרחוב',{x:pdO[1],y:pdO[2]})+(act>=10?', עם עסקים לאורכו':'')+'.';}
    if(!place&&r&&!ped&&LB.osm){let best=null;
      for(const q of O.sq){if(q[3]<800)continue;const rad=Math.sqrt(q[3])/2+35;let dm=1e9,act=0;
        for(const e of r.edges)for(const n of [E[2*e],E[2*e+1]]){const d=Math.hypot(NXY[2*n]-q[1],NXY[2*n+1]-q[2]);if(d<dm)dm=d;if(d<=rad+40)act=Math.max(act,NACT[n]);}
        if(dm<=rad&&(!best||q[3]>best.q[3]))best={q,act,dm};}
      if(best&&/^(כיכר|ככר|רחבת)/.test(best.q[0])){const q=best.q,nm=q[0];const L0=ML(nm||(q[3]>=1500?'כיכר רחבה בלי מכוניות':'רחבה בלי מכוניות'),{x:q[1],y:q[2]});
        /* a street that runs around the square (its nodes near the square on most sides) circles it, it does not open onto it */
        const rad=Math.sqrt(q[3])/2+60,secs=new Set();for(const e of r.edges)for(const n of [E[2*e],E[2*e+1]]){const dx=NXY[2*n]-q[1],dy=NXY[2*n+1]-q[2];if(Math.hypot(dx,dy)<=rad)secs.add(Math.floor((Math.atan2(dy,dx)+Math.PI)/(Math.PI/6))%12);}
        const around=secs.size>=9;
        place=(around?(fem?'השדרה מקיפה את ':'הרחוב מקיף את ')+L0+(best.act>=10?', ועסקים פתוחים אליה':''):pick(sd+9,['הרחוב נפתח אל '+L0,'ברחוב יש גם '+L0])+(best.act>=10?', עם עסקים סביבה':''))+'.';}
      else{const pd=O.ped[r.name];if(pd&&F.ped<0.2&&F.veh<5000&&pd[0]>=40&&pd[0]<=r.len*0.4){let dm=1e9,end=false,act=0;
        for(const e of r.edges)for(const n of [E[2*e],E[2*e+1]]){const d=Math.hypot(NXY[2*n]-pd[1],NXY[2*n+1]-pd[2]);if(d<dm)dm=d;if(d<=120)act=Math.max(act,NACT[n]);}
        const cnt=new Map();for(const e of r.edges)for(const n of [E[2*e],E[2*e+1]])cnt.set(n,(cnt.get(n)||0)+1);const eds=[...cnt].filter(x=>x[1]===1).map(x=>Math.hypot(NXY[2*x[0]]-pd[1],NXY[2*x[0]+1]-pd[2]));end=eds.length>0&&Math.min(...eds)<=90;
        if(dm<=60)place=(end?'בקצה הרחוב יש ':'ברחוב יש ')+ML('קטע בלי מכוניות',{x:pd[1],y:pd[2]})+(act>=10?', עם עסקים סביבו':'')+'.';}}
      const L=O.lanes[r.name];if(L&&!blvd&&L[0]>=r.len*0.4&&L[3]>=0.6&&F.veh<8000&&!busy)bad.push({w:1.8,k:'wide',t:(F.ow>0.5?'שני נתיבים או יותר בכיוון אחד':'שני נתיבים לכל כיוון')+', ומעט תנועה שצריכה אותם'});}
    if(F.bpath>=0.7){const al=F.bpath>=0.95?'לכל אורכו':'כמעט לכל אורכו';if(F.c_path>=0.7)good.push({w:1.1,t:'שביל אופניים טוב '+al});else if(F.old>=0.5)bad.push({w:1,t:'שביל אופניים ישן, על המדרכה'});}else if(busy&&F.bpath<0.3)bad.push({w:1,t:'אין שביל אופניים'});
    if(F.rail<=500){const st=P.rail_future;let best=-1,bd=1e9;for(let i=0;i<st.n.length;i++){if(!S.future&&(st.l[i]==='סגול'||st.l[i]==='ירוק'))continue;const n=st.node[i],d=dTo(NXY[2*n],NXY[2*n+1]);if(d<bd){bd=d;best=i;}}
      good.push({w:1,t:best>=0&&st.l[best]!=='rail'?'תחנת רק״ל קרובה':'תחנת רכבת קרובה'});}
    if(F.transit>=0.8&&F.bus>=10&&!/ציר אוטובוסים/.test(s4))good.push({w:0.9,t:'אוטובוסים תכופים'});
    good.sort((a,b)=>b.w-a.w);bad.sort((a,b)=>b.w-a.w);const G=good.slice(0,r&&r.len>=1500?3:2).map(x=>x.t),B=bad.slice(0,bar?2:3).map(x=>x.t);
    let s2='';if(G.length&&B.length)s2=pick(sd+6,['יש בו '+and2(G)+', אבל '+and2(B)+'.','יש כאן '+and2(G)+'; מנגד, '+and2(B)+'.']);
    else if(B.length)s2=cap1(and2(B))+'.';else if(G.length)s2='יש בו '+and2(G)+'.';
    if(fem)s2=s2.replace('יש בו ','יש בה ').replace('אין לאורכו','אין לאורכה').replace('לכל אורכו','לכל אורכה');
    if(place)s2+=(s2?' ':'')+(fem?place.replace('ברחוב יש','בשדרה יש').replace('הרחוב נפתח','השדרה נפתחת').replace('בקצה הרחוב','בקצה השדרה'):place);
    if(s1&&!half&&!s2&&!s4&&r&&!bar){const hc=new Map();for(const e of r.edges){const h=EHOOD[e];if(h<HOODS.length)hc.set(h,(hc.get(h)||0)+EW[e]);}const h=[...hc].sort((p,q)=>q[1]-p[1])[0];if(h)s1+=(s1.includes(',')?', ':' ')+be0(HOODS[h[0]].name);}
    return ((s1?cap1(s1)+'. ':'')+(half?half+' ':'')+s2+(s4?' '+s4:'')).replace(/\s+/g,' ').trim();}
  /* the light-rail line that is being built along a street, by the line itself (GIS) and not by its stations: a street beside it does not count.
     f: the share of the street's length that lies on it; less than a fifth, or less than 200 m, is a crossing and not a line along the street */
  function lineAlong(r){if(r._la!==undefined)return r._la;let best=null;for(const[l,B]of[['סגול',BL.purple],['ירוק',BL.greenl]]){let on=0,all=0;for(const e of r.edges){const x=EMX[e],y=EMY[e];all+=EW[e];let hit=false;
        for(let k=0;k<B.n&&!hit;k++)for(let j=B.st[k];j<B.st[k+1]-2;j+=2)if(segDistW(x,y,B.xy[j],B.xy[j+1],B.xy[j+2],B.xy[j+3])<28){hit=true;break;}
        if(hit)on+=EW[e];}
      const f=all?on/all:0;if(on>=200&&f>=.2&&(!best||f>best.f))best={l,f,m:on};}return r._la=best;}
  const and2=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' ו'+a[a.length-1];
  const cap1=t=>t;
  /* one line under each lens row: what the lead did not already say */
  function lensLine(F,k){if(!F._used)lead(F);const u=F._used;const rest=t=>t.split('. ').slice(1).join('. ');
    if(k==='bike'){const bx=more(F).find(x=>x.k==='bikex');const bt=bikeBit(F).t;if(bx&&!u.has('bikex'))return bx.t+'.';if(u.has('bike')){const r0=rest(bt);return r0?r0+'.':'';}return bt+'.';}
    if(k==='transit'){const t=transitBit(F).t;if(u.has('transit')){const r0=rest(t);return r0?r0+'.':'';}return t+'.';}
    const w0=walkBits(F,F._kind?said(F):new Set()).concat(more(F).filter(x=>x.l==='walk'&&!x.with)),w=w0.filter(x=>!u.has(x.k)&&x.k!=='cross'&&!(u.has('gn')&&(x.k==='shade'||x.k==='noise')));
    const g=w.filter(x=>x.s>0).sort((a,b)=>b.w-a.w)[0],b=w.filter(x=>x.s<0).sort((a,b)=>b.w-a.w)[0];
    if(b&&b.k==='gn')return b.t+'.';
    if(!g&&!b){const c=lensComps('walk').filter(q=>['dest','cross','shade','xing'].includes(q.k)).map(q=>[q.label,F['c_'+q.k]]).filter(q=>q[1]===q[1]).sort((p,q)=>q[1]-p[1]);return c.length>2?'הכי חזק כאן: '+c[0][0]+' ('+Math.round(c[0][1]*100)+' מתוך 100). הכי חלש: '+c[c.length-1][0]+' ('+Math.round(c[c.length-1][1]*100)+').':'';}
    if(g&&b)return g.t+'. '+(/(^| )אבל /.test(b.t)?'':pick(hash(F.r?F.r.name:'')+9,['אבל ','מנגד, ']))+b.t+'.';if(b)return b.t+'.';if(g)return g.t+'.';return '';}

  /* the crossing box: what crossing here takes, in metres, cars and the gaps between safe places to cross */
  
  
  /* "what would fix it": the place, what is there today, and what changes for whom */
  
  return {quieter,lineAlong,blockFit,le0,be0,sides,barrier,barriersOf,better,stLink,hoodLink,facts,lead,lensLine,where,near,crossings,bikeBit,run};})();
/* the street card and the segment card read the story: the lead replaces the lens-by-lens verdict (kept as its hover), a line under each lens */
NARR.of=r=>{const k=S.future?'_nf1':'_nf0';return r[k]||(r[k]=NARR.facts(Array.from(r.edges),r));};
NARR.dress=(card,F)=>{const vp=card.querySelector('p.verdict');if(vp&&!vp.dataset.narr){vp.dataset.tip=vp.textContent;vp.dataset.narr='1';{const q=F.r&&PLACE_S.get(F.r.name);/* a hand-written line that already tells the two ends apart */if(q&&/במערב|במזרח/.test(q[0]))F._noHalf=true;const t=NARR.lead(F),i=t.indexOf('. ');if(q){vp.innerHTML='<b class="k1">'+mlHTML(placeTxt(q[0]))+'</b> '+mlHTML(t);vp.insertAdjacentHTML('afterend',placeSrc(q));}else vp.innerHTML=i>0?'<b class="k1">'+mlHTML(t.slice(0,i+1))+'</b> '+mlHTML(t.slice(i+2)):'<b class="k1">'+mlHTML(t)+'</b>';}}
};
new MutationObserver(()=>{if(!(S.ent&&S.ent.t==='seg'))return;const card=document.getElementById('card');if(card.querySelector('p.verdict[data-narr]'))return;NARR.dress(card,NARR.facts([S.ent.e],null));}).observe(document.getElementById('card'),{childList:true});
