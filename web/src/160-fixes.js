/* fixes: one list of what would fix a place, from small moves to big ones (spec section 31). Every fix has a data trigger and is
   proposed only where the data shows the problem. A record: {id,type,scale,lens,x,y,ed,lt,title,story,effect,basis,src,conf,visual,
   ops,rank,gain}. The chains-and-gateways work adds its gw- records with fixAdd(); this module owns FIXES, FIX_TYPES and the card */
/* internal references to the spec stay out of the card */
const noSec=t=>String(t||'').replace(/ ?\(?סעיף (20|27|29)\)?/g,'');
const FIXES=[],FIX_TYPES={},FIXID=new Map();
/* "a protected lane on X between Y and X" says less than "on X, near Y" */
const tidyT=t=>{const m=/^(.+? (?:ב|על ))(.+?),? בין (.+) ל(.+)$/.exec(t||'');if(!m||m[3]===m[4])return t;const o=m[3]===m[2]?m[4]:m[4]===m[2]?m[3]:null;return o?m[1]+m[2]+', ליד '+o:t;};
function fixAdd(recs){const d=s=>!s?new Int32Array(0):typeof s==='string'?dec(s,Int32Array):Int32Array.from(s);
  for(const o of recs||[]){if(!o||!o.id||FIXID.has(o.id))continue;const f={...o,ed:o.ed||d(o.edges),lt:o.lt||d(o.lights)};delete f.edges;delete f.lights;
    if(f.x==null&&f.ed.length){const m=f.ed[f.ed.length>>1];f.x=EMX[m];f.y=EMY[m];}f.title=tidyT(f.title);f.i=FIXES.length;FIXES.push(f);FIXID.set(f.id,f.i);}}
let FIX_READY=false;
function fixesFor(set){if(!FIX_READY){FIX_READY=true;FIX.fromLists();IDEA.add();}const out=[];for(const f of FIXES){for(const e of f.ed)if(set.has(e)){out.push(f);break;}}return out.sort((a,b)=>(b.rank||0)-(a.rank||0));}
const FIX=(()=>{
  /* the catalogue: label, size of the job (1 small: paint, signs, a stop, a fence; 2 medium: re-marking, a signal, a path; 3 large: a lane
     less, a street closed to cars), lenses, the trigger in words for the methods page, and what data is missing where there is none */
  Object.assign(FIX_TYPES,{
    crossing:{label:'מעבר חצייה',scale:2,lens:['walk'],when:'ברחוב עמוס (ציר ראשי, או 8,000 כלי רכב ביום): 220 מ׳ ומעלה בין שני מקומות לחצות. הנקודה היא זו שחוסכת הכי הרבה הליכה, לפי התושבים עד 250 מ׳ בכל צד ומה שיש בצד השני: תחנה, בית ספר, גינה, עסקים. כל נקודה נבדקה בתצלום אוויר.'},
    bus_lane:{label:'נת״צ',scale:1,lens:['transit'],when:'מקטעים עם 6+ אוטובוסים בשעה, בלי נת״צ, שבהם אוטובוס נוסע בשעת שיא לאט מבמוקדם בבוקר (Open Bus). איפה שיש שני נתיבים לכל כיוון לפי OpenStreetMap, צביעה של אחד מהם מספיקה.'},
    bike_link:{label:'חוליה בשביל',scale:1,lens:['bike'],when:'מקטע בלי שביל, עד 800 מ׳, שמחבר שני שבילים נפרדים. מדורג לפי השביל שמצטרף לרשת על כל מטר שנסלל.'},
    contraflow:{label:'רכיבה נגד הכיוון',scale:1,lens:['bike'],when:'רחוב חד-סטרי שקט שבו נמדד רוחב פנוי בין החונים (תצלום אוויר 2023), ושמחבר תושבים לרשת השבילים.'},
    bike_lane:{label:'נתיבי אופניים',scale:1,lens:['bike'],when:'רחוב דו-סטרי בלי שביל, שנתיב מסומן בכל כיוון שלו מחבר תושבים לרשת השבילים.'},
    path_upgrade:{label:'הורדת השביל מהמדרכה לכביש',scale:2,lens:['bike','walk'],when:'שביל ישן על המדרכה ברחוב שיש בו חניה, או שני נתיבים לכל כיוון לפי OpenStreetMap: השביל יורד לכביש, מופרד, והמדרכה חוזרת להולכי רגל.'},
    road_diet:{label:'נתיב פחות',scale:3,lens:['bike','walk'],when:'שני נתיבים לכל כיוון לפי OpenStreetMap ופחות מ-20,000 כלי רכב ביום, בלי רק״ל: נתיב אחד לכיוון מספיק (מדריך ה-Road Diet של מינהל הכבישים הפדרלי בארה״ב, FHWA 2014). הנתיב שמתפנה הופך לשביל מוגן, או למדרכה ועצים כשיש כבר שביל.'},
    bus_paint:{label:'נת״צ',scale:1,lens:['transit'],when:'30+ אוטובוסים בשעת שיא לכל כיוון, שני נתיבים לכל כיוון לפי OpenStreetMap ואין נת״צ: צביעת הנתיב הימני.'},
    pedestrian:{label:'רחוב בלי רכב',scale:3,lens:['walk'],when:'12+ עסקים פתוחים לרחוב בכל 100 מ׳ שלא מרוכזים בכתובת אחת, פחות מ-7,000 כלי רכב ביום ופחות מ-6 אוטובוסים בשעה, בלי רק״ל.'},
    trees:{label:'שורת עצים',scale:1,lens:['walk','bike'],when:'פחות מ-20% מהמדרכות בצל עצים. ברחוב עם חניה: עץ בכל שלישי ממקומות החניה; בלי חניה: רק כשהמדרכה המשוערת רחבה מ-3.5 מ׳.'},
    stop_move:{label:'הזזת תחנה',scale:1,lens:['transit','walk'],when:'תחנת אוטובוס בכביש שקשה לחצות, 50–250 מ׳ מהרמזור הקרוב: הזזה לצד הרמזור, כך שמי שיורד יכול לחצות שם.'},
    slow30:{label:'30 קמ״ש',scale:1,lens:['walk','bike'],when:'רחוב מקומי (לא ציר ראשי) שהמהירות המותרת ברובו 50 קמ״ש ומעלה לפי שכבת העירייה, עם 2,500–10,000 כלי רכב ביום ורעש של 63 dB ומעלה על המדרכה.'},
    calm30:{label:'הגבהות ברחוב של 30',scale:1,lens:['walk','bike'],when:'רחוב מקומי שהמהירות המותרת בו כבר 30 קמ״ש לפי שכבת העירייה, ובכל זאת עוברים בו 2,500–10,000 כלי רכב ביום והרעש על המדרכה 63 dB ומעלה: השלט קיים, והרחוב לא בנוי לו.'},
    coast_walk:{label:'דרך נעימה לחוף',scale:2,lens:['walk'],when:'קטע של עד 400 מ׳ מהחוף ברחוב עמוס (6,000+ כלי רכב ביום) שהולכים בו בשמש או בלי עסקים: מדרכה רחבה עם שורת עצים, וחזית פתוחה בקומת הקרקע.'},
    sidewalk:{label:'מדרכה רחבה',scale:2,lens:['walk'],when:'רחוב חד-סטרי עם חניה משני הצדדים ומדרכות צרות: ביטול החניה בצד אחד.'},
    lot_front:{label:'חזית במקום חניון',scale:3,lens:['walk'],when:'חניון פתוח לצד 20% ומעלה מהבלוק.'},
    noise_src:{label:'רעש מכביש סמוך',scale:2,lens:['walk'],when:'הרעש ברחוב מגיע מכביש ראשי עד 60 מ׳ ממנו, ולא מהרחוב עצמו.'},
    walk_link:{label:'חיבור שכונה להליכה',scale:2,lens:['walk'],when:'מקטעים שמחברים תושבים לסביבת הליכה נעימה.'},
    fence:{label:'הורדת גדר',scale:1,lens:['walk'],when:'',need:'אין שכבה פתוחה של גדרות ומעקות. OpenStreetMap (barrier=fence, מקור קהילתי) ייכנס אחרי מדידת הכיסוי במק.'},
    reroute:{label:'שינוי מסלול קו',scale:3,lens:['transit'],when:'',need:'דורש ספירות נוסעים לפי תחנה ומודל ביקושים. GTFS נותן רק תדירות ומסלול.'},
    speed_cam:{label:'אכיפת מהירות',scale:1,lens:['walk'],when:'',need:'אין נתון פתוח על המהירות בפועל. המהירות המותרת לפי רחוב ידועה משכבת העירייה (נטענה 6.12.2026).'}});
  const EASE={1:90,2:65,3:40};
  const resNear=(ed,R)=>{R=R||300;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const e of ed){x0=Math.min(x0,EMX[e]);x1=Math.max(x1,EMX[e]);y0=Math.min(y0,EMY[e]);y1=Math.max(y1,EMY[e]);}
    let s=0;for(let j=0;j<NA;j++){const x=AXY[2*j],y=AXY[2*j+1];if(x<x0-R||x>x1+R||y<y0-R||y>y1+R)continue;let ok=false;for(const e of ed){if(Math.abs(EMX[e]-x)>R+30||Math.abs(EMY[e]-y)>R+30)continue;if(segD(x,y,e)<=R){ok=true;break;}}if(ok)s+=APOP[j];}return s;};
  const rankOf=(scale,need,space)=>Math.round(((space==null?60:space)+EASE[scale]+2*need)/4);
  const lensDef=(ed,lens)=>{let d=0,n=0;for(const k of lens){const v=meanN(ed,e=>LS[k][e]);if(v===v){d+=1-v;n++;}}return n?d/n:0;};
  /* need: how far below the standard the very thing the fix mends is (its components, else its lenses), and how many people live by it */
  const COMPS={crossing:['xing','cross'],stop_move:['xing'],bus_lane:['speed','pri'],bus_paint:['speed','pri'],bike_link:['path','net'],contraflow:['street','net'],bike_lane:['street','net'],path_upgrade:['path'],road_diet:['path','wid','xing'],
    pedestrian:['noise','wid','xing'],trees:['shade'],slow30:['noise'],calm30:['noise'],sidewalk:['wid'],lot_front:['lot'],noise_src:['noise']};
  const compDef=(ed,type,lens)=>{const cs=COMPS[type];if(!cs)return lensDef(ed,lens);let d=0,n=0;for(const k of cs){const v=meanN(ed,e=>CF[k]?CF[k][e]:NaN);if(v===v){d+=1-v;n++;}}return n?d/n:lensDef(ed,lens);};
  const need=(ed,lens,res,type)=>clamp(Math.round(compDef(ed,type,lens)*60+Math.min(40,res/250)),0,100);
  const m=v=>nice(v)+' מ׳';
  /* the bike network a link joins: every edge of the path pieces it touches, so they light up together */
  const BCOMP=INT.edge_bcomp?dec(INT.edge_bcomp,Uint8Array):null;
  const joins=ed=>{if(!BCOMP)return new Int32Array(0);const cs=new Set();for(const e of ed)for(const n of [E[2*e],E[2*e+1]])for(let q=off[n];q<off[n+1];q++){const c=BCOMP[ade[q]];if(c<255&&EBIKE[ade[q]])cs.add(c);}
    const o=[];if(cs.size)for(let e=0;e<M;e++)if(cs.has(BCOMP[e])&&EBIKE[e])o.push(e);return Int32Array.from(o);};
  /* the lists the pipeline already ranked, in the one format */
  function fromLists(){const r=[];
    XCAND.forEach((k,i)=>r.push(XC.fix(k,i)));
    const BUSLN=(ln,ow)=>({two:'לפי OpenStreetMap יש כאן שני נתיבים'+(ow?' באותו כיוון':' לכל כיוון')+': צביעה של אחד מהם לאוטובוסים, בלי עבודות, יכולה להחזיר עד הזמן הזה.',one:'לפי OpenStreetMap ברוב הרחוב יש רק נתיב אחד'+(ow?'':' לכל כיוון')+', ולכן נת״צ כאן יבוא במקום חניה, או בשעות שבהן רק אוטובוסים נכנסים. הוא יכול להחזיר עד הזמן הזה.'}[ln]||'נת״צ יכול להחזיר עד הזמן הזה. אין נתון פתוח על מספר הנתיבים כאן: אם יש שניים'+(ow?'':' לכל כיוון')+', מספיק לצבוע אחד מהם.');
    CAND.forEach((k,i)=>{const ln=laneState(k.ed);r.push({id:'b-'+i,type:'bus_lane',scale:ln==='one'?2:1,lens:['transit'],x:k.x,y:k.y,ed:k.ed,lt:new Int32Array(0),visual:'xsec',ops:[ln==='one'?{op:'convert',strip:'park',side:1,to:'bus',w:3.25}:{op:'convert',strip:'lane',side:-1,to:'bus'}],conf:'measured',
      story:'בשעת שיא עוברים כאן '+k.bph+' אוטובוסים, וכל אחד מאבד '+'עד '+fmtSec(k.dps)+' לעומת הבוקר המוקדם, כשהכביש ריק: '+nice(k.bmh)+' דקות נסיעה אבודות בכל שעה. '+BUSLN(ln,shareE(k.ed,e=>ETYPE[e]&8)>50),
      effect:[['מהירות אוטובוס בשיא',Math.round(k.vp)+' קמ״ש','עד '+Math.round(k.v0)+' קמ״ש'],['דקות נסיעה אבודות בשעה',nice(k.bmh),'עד 0']],gain:{v:k.bmh,unit:'דקות',label:'נסיעה בכל שעה'},
      basis:'גבול עליון: המהירות מוקדם בבוקר, כשאין פקק. נת״צ לא מבטל רמזורים ועצירות.',src:'Open Bus, הסדנא לידע ציבורי: מיקומי אוטובוסים 14–17.12.2026',legacy:['cand',i],rk:1e6+k.bmh});});
    BCAND.forEach((k,i)=>{const lt=Int32Array.from(Array.from(joins(k.ed)).filter(e=>Math.hypot(EMX[e]-k.x,EMY[e]-k.y)<=600));r.push({id:'k-'+i,type:'bike_link',scale:1,lens:['bike'],x:k.x,y:k.y,ed:k.ed,lt,visual:'xsec',ops:[{op:'add',strip:'bike',side:1,two:true}],conf:'measured',
      story:'היום השביל נקטע כאן, ורוכבי האופניים יורדים לכביש או למדרכה. '+ML(m(k.len)+' של שביל',{ed:k.ed})+' יחברו '+fmtM(k.gain)+' של שבילים קיימים לרשת אחת.',
      effect:[['השביל','נקטע','רציף'],['שביל שמצטרף לרשת','—',fmtM(k.gain)]],gain:{v:k.gain,unit:'מ׳',label:'שביל מצטרף לרשת'},
      basis:'לפי שכבת השבילים העירונית. המחיר והתכנון של החוליה לא נבדקו.',src:'GIS עיריית תל אביב-יפו: שבילי אופניים',legacy:['bcand',i],rk:k.gain});});
    NBCAND.forEach((k,i)=>{const park=/park/.test(k.kind),two=!/^contraflow/.test(k.kind);r.push({id:'nb-'+i,type:two?'bike_lane':'contraflow',scale:park?2:1,lens:['bike'],x:k.x,y:k.y,ed:k.ed,lt:new Int32Array(0),visual:'xsec',
      ops:two?[{op:'add',strip:'bike',side:-1,w:1.5,paint:true},{op:'add',strip:'bike',side:1,w:1.5,paint:true}]:(park?[{op:'remove',strip:'park',side:-1}]:[]).concat(/lane/.test(k.kind)?[{op:'add',strip:'bike',side:-1,w:1.5,contra:true}]:[{op:'add',strip:'bike',side:-1,w:1.2,contra:true}]),conf:k.meas?'measured':'estimate',
      story:(two?'הרחוב דו-סטרי ואין בו שביל: נתיב אופניים מסומן בכל כיוון. ':NB_KIND[k.kind]+'. ')+nice(k.gain)+' תושבים יוכלו להגיע מהבית לרשת השבילים בלי לרכוב בכביש עמוס'+(two?'.':' או נגד התנועה בלי סימון.'),
      effect:[['תושבים שמתחברים לרשת','—',nice(k.gain)],two?['נתיב מסומן','אין','בשני הכיוונים']:['רוחב פנוי בין החונים',k.meas?'נמדד':'לא נמדד',k.meas?'מספיק':'לבדוק בשטח']],gain:{v:k.gain,unit:'תושבים',label:'מתחברים לרשת השבילים'},
      basis:two?'רוחב הכביש והחניה לא נמדדו: צריך לבדוק בשטח שיש מקום לנתיב בכל כיוון.':'3 מ׳ פנויים בין החונים מספיקים לרכיבה נגד הכיוון; 2.6 מ׳ מינימום חריג (התקן הבלגי, 1998).',src:'תצלום אוויר עירוני 2023 (מדידה), GIS עיריית תל אביב-יפו',legacy:['nbcand',i],rk:k.sc||0});});
    const NWT={wid:'sidewalk',shade:'trees',noise:'slow30',xing:'crossing',lot:'lot_front',noise_src:'noise_src'};
    NWCAND.forEach((k,i)=>{let t=NWT[k.fix]||'walk_link';if(t==='slow30'&&SPD&&k.ed&&k.ed.length&&SPD.of(ES[k.ed[0]]).share<0.5)t='calm30';const ops=t==='sidewalk'?[{op:'remove',strip:'park',side:-1}]:t==='trees'?[{op:'add',strip:'trees'}]:(t==='slow30'||t==='calm30')?[{op:'add',strip:'slow'}]:t==='crossing'?[{op:'add',strip:'crossing'}]:[];
      r.push({id:'nw-'+i,type:t,scale:FIX_TYPES[t].scale,lens:['walk'],x:k.x,y:k.y,ed:k.ed,lt:new Int32Array(0),visual:ops.length?'xsec':'path',ops,conf:'estimate',
      story:(t==='calm30'?'המהירות המותרת כאן כבר 30 קמ״ש לפי שכבת העירייה, והרחוב עדיין רועש: צמתים ומעברים מוגבהים':NW_FIX[k.fix])+'. '+nice(k.gain)+' תושבים יגורו קרוב יותר לסביבת הליכה נעימה.',effect:[['תושבים שמתקרבים לסביבת הליכה','—',nice(k.gain)]],gain:{v:k.gain,unit:'תושבים',label:'מתקרבים לסביבת הליכה'},
      basis:'חיבורי שכונה להליכה: מקום, קלות וצורך, הצורך פעמיים.',src:'GIS עיריית תל אביב-יפו; אוכלוסייה לפי אזורים סטטיסטיים 2022',legacy:['nwcand',i],rk:k.sc||0});});
    /* order inside each producer by its own score, then a common rank on the same three axes as section 20 */
    for(const f of r){const res=f.gain&&f.gain.unit==='תושבים'?f.gain.v:resNear(f.ed,300);f.rank=rankOf(f.scale,need(f.ed,f.lens,res,f.type),null);f.res=res;}
    fixAdd(r);}

  /* ---------- the catalogue on a street, block by block ---------- */
  const busyStop=(r,blk)=>{const out=[];const set=new Set(blk.ed);for(let i=0;i<NSTOP;i++){const x=BUSSTOPS.xy[2*i],y=BUSSTOPS.xy[2*i+1];let bd=1e9,be=-1;for(const e of blk.ed){if(Math.abs(EMX[e]-x)>60||Math.abs(EMY[e]-y)>60)continue;const d=segD(x,y,e);if(d<bd){bd=d;be=e;}}
      if(be<0||bd>25)continue;if(out.some(o=>BUSSTOPS.n[o.i]===BUSSTOPS.n[i]&&Math.hypot(BUSSTOPS.xy[2*o.i]-x,BUSSTOPS.xy[2*o.i+1]-y)<150))continue;let sd=1e9,sk=-1;for(let k=0;k<SIG.length/2;k++){const d=Math.hypot(SIG[2*k]-x,SIG[2*k+1]-y);if(d<sd){sd=d;sk=k;}}out.push({i,e:be,sd,sk});}return out;};
  function onStreet(r){const key='_fix'+S.future;if(r[key])return r[key];const B=SEC.blocks(r),out=[];
    const runs={};const push=(type,bi)=>{const q=runs[type];if(q&&q.b1===bi-1){q.b1=bi;q.list.push(bi);}else{if(q)out.push(build(r,B,type,q));runs[type]={b0:bi,b1:bi,list:[bi]};}};
    const have=new Set();for(const f of fixesFor(new Set(r.edges)))have.add(f.type+':'+f.ed[0]);const legacyEd=t=>{const s=new Set();for(const f of fixesFor(new Set(r.edges)))if(f.type===t)for(const e of f.ed)s.add(e);return s;};
    const candE=legacyEd('bus_lane'),xE=legacyEd('crossing');
    /* which end of the street meets the sea, if one does (Ido, 23.12.2026: a street from the beach into the city should be shaded and lively, not only crossable) */
    const seaEnd=(()=>{if(!SEAPTS){SEAPTS=[];for(let e=0;e<M;e++){const nm=SNAMES[ES[e]]||'';if(/טיילת|חוף /.test(nm))SEAPTS.push(EMX[e],EMY[e],150);}for(const g of GARDENS)if(/חוף/.test((g.n||'')+' '+(g.t||'')))SEAPTS.push(g.x,g.y,500);}
      const cnt=new Map();for(const e of r.edges)for(const n of [E[2*e],E[2*e+1]])cnt.set(n,(cnt.get(n)||0)+1);let best=-1,bd=1;
      r.edges.forEach((e,j)=>{for(const n of [E[2*e],E[2*e+1]]){if(cnt.get(n)!==1)continue;const x=NXY[2*n],y=NXY[2*n+1];for(let k=0;k<SEAPTS.length;k+=3){const d=Math.hypot(SEAPTS[k]-x,SEAPTS[k+1]-y)/SEAPTS[k+2];if(d<bd){bd=d;best=r.pos[j]<r.len/2?0:1;}}}});return best;})();
    /* a lane is taken only where OSM counts two of them in each direction, and the street has the room for four */
    const two_=twoLanes(r),wk=CLOSED.works(r);
    B.forEach((b,bi)=>{const Mo=SEC.model(r,b),F=Mo.F,two=two_&&Math.max(Mo.corr,Mo.rowW)>=18;const isMain=F.main>0.5||F.blvd>0.5;const sw=Mo.st.filter(q=>q.k==='sw'&&!q.flex);const swW=sw.length?Math.min(...sw.map(q=>q.w)):0;
      if(two&&Mo.lpd>=2&&!Mo.ow&&Mo.bus>=30&&!Mo.lane&&!b.ed.some(e=>candE.has(e)))push('bus_paint',bi);
      if(two&&Mo.lpd>=2&&!Mo.ow&&!Mo.rail&&F.veh>0&&F.veh<20000&&!(Mo.bus>=30))push('road_diet',bi);
      if(F.act>=12&&F.veh<7000&&Mo.bus<6&&!Mo.rail&&!Mo.ped&&!CLOSED.nearly(b.ed)&&!wk&&!inBuilding(b.ed))push('pedestrian',bi);
      if(Mo.bike&&!Mo.bike.road&&(Mo.park>=1||two&&Mo.lpd>=2)&&!Mo.blvd&&F.veh>0)push('path_upgrade',bi);
      if(F.shade<20&&!Mo.ped&&(Mo.park>=1||swW>=3.5))push('trees',bi);
      if(!isMain&&F.veh>=2500&&F.veh<=10000&&F.db>=63&&F.act<8)push(SPD&&SPD.of(r.sid).share<0.5?'calm30':'slow30',bi);
      if(Mo.ow&&Mo.park===2&&swW<2.2)push('sidewalk',bi);
      if(F.lot>=0.2)push('lot_front',bi);
      if(seaEnd>=0&&(seaEnd===0?b.a<=400:r.len-b.b<=400)&&F.veh>=6000&&!Mo.ped&&F.shade<35&&F.act<3)push('coast_walk',bi);
      if(isMain&&F.c_xing<0.4)for(const s of busyStop(r,b))if(s.sd>50&&s.sd<250&&!have.has('stop:'+BUSSTOPS.n[s.i])){have.add('stop:'+BUSSTOPS.n[s.i]);out.push(stopFix(r,b,s));}});
    for(const t in runs)out.push(build(r,B,t,runs[t]));
    const fx=out.filter(Boolean);fixAdd(fx);return r[key]=fx.map(f=>FIXES[FIXID.get(f.id)]);}
  /* one record for a run of neighbouring blocks with the same trigger */
  function build(r,B,type,q){const bs=q.list.map(i=>B[i]),ed=[].concat(...bs.map(b=>b.ed)),M0=SEC.model(r,bs[0]),F=NARR.facts(ed,null);
    const a=bs[0].a,b=bs[bs.length-1].b,where=NARR.where(r,a,b)||NARR.near(r,(a+b)/2),len=Math.round(b-a);if((type==='road_diet'||type==='bus_paint')&&len<150)return null;/* a lane that ends after one block helps nobody */const T=FIX_TYPES[type];const res=resNear(ed,300);
    const id='cat-'+type+'-'+r.sid+'-'+Math.round(a);const base={id,type,scale:T.scale,lens:T.lens,ed:Int32Array.from(ed),lt:new Int32Array(0),visual:'xsec',where,blk:bs[0],r,conf:'estimate',res};
    const LANESRC='לפי OpenStreetMap יש ברחוב שני נתיבים לכל כיוון ב-'+Math.round((osmLanes(r)||{two:0}).two*100)+'% מהאורך שמופו בו נתיבים.';
    const lanes=M0.lpd*2,sw=M0.st.filter(q=>q.k==='sw'&&!q.flex);const swNow=sw.reduce((s,q)=>s+q.w,0);let o;
    if(type==='bus_paint')o={ops:[{op:'convert',strip:'lane',side:-1,to:'bus'},{op:'convert',strip:'lane',side:1,to:'bus'}],
      story:Math.round(F.bus)+' אוטובוסים בכל כיוון בשעת שיא נוסעים כאן באותו נתיב עם כ-'+nice(F.veh)+' כלי רכב ביום. צביעת הנתיב הימני בכל כיוון לנת״צ, לאורך '+m(len)+', לא דורשת עבודות.',
      effect:[['נתיבים לאוטובוס','0','2'],['נתיבים לרכב פרטי',String(lanes),String(lanes-2)]],gain:{v:Math.round(F.bus)*2,unit:'אוטובוסים',label:'בשעת שיא, בשני הכיוונים'},
      basis:LANESRC,src:'GTFS משרד התחבורה; GIS עיריית תל אביב-יפו: נת״צים; OpenStreetMap: נתיבים'};
    else if(type==='road_diet'){const toBike=!M0.bike;o={ops:toBike?[{op:'convert',strip:'lane',side:-1,to:'bike',w:LANEW,two:false},{op:'convert',strip:'lane',side:1,to:'bike',w:LANEW}]:[{op:'remove',strip:'lane',side:-1},{op:'remove',strip:'lane',side:1},{op:'add',strip:'trees'}],
      story:'כ-'+nice(F.veh)+' כלי רכב ביום, '+(F.veh<15000?'הרבה ':'')+'פחות ממה שנתיב אחד לכל כיוון נושא. '+(toBike?'הנתיב השני בכל כיוון הופך לשביל מוגן, לאורך '+m(len)+', והרחוב מקבל שביל שאין בו היום.':'הנתיב השני בכל כיוון הופך למדרכה רחבה ולשורת עצים, לאורך '+m(len)+'.'),
      effect:toBike?[['נתיבי רכב',String(lanes),String(lanes-2)],['שביל מוגן','אין','בשני הכיוונים']]:[['נתיבי רכב',String(lanes),String(lanes-2)],['רוחב המדרכות יחד','כ-'+Math.round(swNow)+' מ׳','כ-'+Math.round(swNow+2*LANEW)+' מ׳']],
      gain:{v:res,unit:'תושבים',label:'גרים עד 300 מ׳'},basis:'נתיב אחד לכיוון נושא עד כ-20,000 כלי רכב ביום (FHWA, Road Diet Informational Guide, 2014). '+LANESRC,src:'ספירות תנועה, משרד התחבורה; OpenStreetMap: נתיבים'};}
    else if(type==='pedestrian'&&F.part>.5){const q=CLOSED.rule(ed);o={ops:[{op:'convert',strip:'lane',side:1,to:'paving'}],lbl:'רחוב בלי רכב כל היום',
      story:'הרחוב כבר סגור לרכב בחלק מהזמן'+(q?': '+q.w:'')+'. פתוחים אליו '+Math.round(F.act)+' עסקים בכל 100 מ׳. אפשר להשאיר אותו סגור כל היום, לאורך '+m(len)+', עם פריקה וטעינה בבוקר.',
      effect:[['בלי מכוניות','בחלק מהשעות','כל היום']],gain:{v:Math.round(F.act*len/100),unit:'עסקים',label:'לאורך הקטע'},
      basis:'שעות הסגירה לפי השלטים, מתוך השכבה העירונית של הרחובות מוטי ההליכה (24.12.2026).',src:'GIS עיריית תל אביב-יפו; רישוי עסקים עירוני'};}
    else if(type==='pedestrian')o={ops:[{op:'convert',strip:'lane',side:1,to:'paving'}],
      story:Math.round(F.act)+' עסקים פתוחים לרחוב בכל 100 מ׳, וכ-'+nice(F.veh)+' כלי רכב ביום בלבד. אם סוגרים את '+m(len)+' לרכב פרטי, כל הרוחב, '+Math.round(M0.tot)+' מ׳ מחזית לחזית, עובר להולכי רגל, עם פריקה וטעינה בשעות קבועות.',
      effect:[['מקום להולכי רגל','כ-'+Math.round(swNow)+' מ׳',Math.round(M0.tot)+' מ׳'],['כלי רכב ביום','כ-'+nice(F.veh),'פריקה וחירום בלבד']],gain:{v:Math.round(F.act*len/100),unit:'עסקים',label:'לאורך הקטע'},
      basis:'ברחובות מסחריים שנסגרו לרכב, כמו נחלת בנימין, המסחר נשאר. זו השוואה, לא תחזית.',src:'רישוי עסקים עירוני; ספירות תנועה, משרד התחבורה'};
    else if(type==='path_upgrade'){const fromPark=M0.park>=1;o={ops:(fromPark?[{op:'convert',strip:'park',side:1,to:'bike',w:2.2}]:[{op:'convert',strip:'lane',side:1,to:'bike',w:LANEW}]).concat([{op:'remove',strip:'swbike'}]),
      story:'השביל כאן '+(M0.bike.old?'ישן, משורטט על המדרכה':'על המדרכה')+', בין הולכי רגל לבין דלתות של מכוניות. '+(fromPark?'ביטול נתיב החניה בצד אחד':'נתיב רכב אחד')+' מפנה מקום לשביל מופרד בגובה הכביש, והמדרכה חוזרת להולכי רגל לאורך '+m(len)+'.',
      effect:[['שביל','על המדרכה','בכביש, מופרד'],fromPark?['מקומות חניה','צד אחד','—']:['נתיבי רכב',String(lanes),String(lanes-1)]],gain:{v:len,unit:'מ׳',label:'מדרכה שמתפנה'},
      basis:'מפלס השביל לפי שכבת השבילים העירונית; חניה '+(M0.psrc===2?'נמדדה בתצלום אוויר 2023':'נגזרה מהשכבות')+'.',src:'GIS עיריית תל אביב-יפו: שבילי אופניים'};}
    else if(type==='trees'){const inPark=M0.park>=1;o={ops:inPark?[{op:'convert',strip:'park',side:1,to:'trees'}]:[{op:'add',strip:'trees'}],
      story:(vr(id)?(F.shade<1?'אין עץ אחד שמצל על המדרכה':'רק '+Math.round(F.shade)+'% מהמדרכות בצל עצים')+' לאורך '+m(len)+'. ':'לאורך '+m(len)+' הולכים בשמש: '+(F.shade<1?'אף עץ לא מצל על המדרכה':'רק '+Math.round(F.shade)+'% מהמדרכות בצל')+'. ')+(inPark?'עץ בכל שלישי ממקומות החניה בצד אחד: כ-'+Math.round(len/16.5)+' עצים, על חשבון כ-'+Math.round(len/16.5)+' מקומות חניה.':'המדרכה רחבה מספיק לשורת עצים בלי לוותר על מקום.'),
      effect:[['עצים חדשים','—','כ-'+Math.round(len/(inPark?16.5:8))],inPark?['מקומות חניה בצד אחד','כ-'+Math.round(len/5.5),'כ-'+Math.round(len/5.5-len/16.5)]:['צל על המדרכה',Math.round(F.shade)+'%','יותר, תוך כמה שנים']],gain:{v:Math.round(len/(inPark?16.5:8)),unit:'עצים',label:'חדשים'},
      basis:'מקום חניה 5.5 מ׳; עץ בבור במקום חניה אחד מכל שלושה. הצל לפי סקר החופות 2024.',src:'סקר חופות העצים העירוני 2024; חניה '+(M0.psrc===2?'מתצלום אוויר 2023':'נגזרת מהשכבות')};}
    else if(type==='slow30')o={ops:[{op:'add',strip:'slow'}],
      story:vr(id)?'רחוב מקומי עם כ-'+nice(F.veh)+' כלי רכב ביום ו-'+Math.round(F.db)+' dB על המדרכה. הגבלה ל-30 קמ״ש עם הגבהות בצמתים מורידה רעש ומקצרת את מרחק העצירה.':'זה רחוב מגורים, אבל הוא נשמע כמו כביש: '+Math.round(F.db)+' dB על המדרכה מכ-'+nice(F.veh)+' כלי רכב ביום. 30 קמ״ש, עם הגבהות בצמתים, מורידים כ-2–3 dB ומקצרים את מרחק הבלימה.',
      effect:[['מהירות מותרת',SPD?SPD.of(r.sid).label:'לא ידוע','30 קמ״ש'],['רעש על המדרכה',Math.round(F.db)+' dB','כ-'+(Math.round(F.db)-2)+'–'+(Math.round(F.db)-3)+' dB']],gain:{v:res,unit:'תושבים',label:'גרים עד 300 מ׳'},
      basis:'ירידה מ-50 ל-30 קמ״ש מורידה את רעש התנועה בכ-2–3 dB (European Environment Agency, Noise in Europe 2020).',src:'מודל הרעש של האתר; המהירות המותרת: '+(SPD?SPD.src:'לא ידועה')};
    else if(type==='calm30')o={ops:[{op:'add',strip:'slow'}],
      story:vr(id)?'השלט כאן כבר אומר 30 קמ״ש, אבל הרחוב עדיין נשמע כמו כביש: כ-'+nice(F.veh)+' כלי רכב ביום ו-'+Math.round(F.db)+' dB על המדרכה. הגבהות בצמתים ובמעברי החצייה, לאורך '+m(len)+', הן מה שגורם ל-30 להיות 30.':'המהירות המותרת ברחוב הזה 30 קמ״ש כבר היום, ובכל זאת עוברים בו כ-'+nice(F.veh)+' כלי רכב ביום והרעש על המדרכה '+Math.round(F.db)+' dB. מה שחסר הוא לא שלט אלא רחוב שמאט: צמתים מוגבהים ומעברי חצייה מוגבהים לאורך '+m(len)+'.',
      effect:[['מהירות מותרת','30 קמ״ש','30 קמ״ש'],['צמתים ומעברים מוגבהים','לא ידוע','בכל צומת']],gain:{v:res,unit:'תושבים',label:'גרים עד 300 מ׳'},
      basis:'השלט לבדו לא מוריד את המהירות בפועל; הגבהה בצמתים כן. אין נתון פתוח על המהירות בפועל ועל הגבהות קיימות, ולכן הרעש אחרי השינוי לא מוערך כאן.',src:'מודל הרעש של האתר; '+(SPD?SPD.src:'')};
    else if(type==='sidewalk')o={ops:[{op:'remove',strip:'park',side:-1}],
      story:'רחוב חד-סטרי עם חניה משני הצדדים, והמדרכות כאן צרות. ביטול החניה בצד אחד, לאורך '+m(len)+', מוסיף כ-2 מ׳ למדרכות ומפנה מקום לעגלה, לכיסא גלגלים ולעצים.',
      effect:[['רוחב המדרכות יחד','כ-'+Math.round(swNow)+' מ׳','כ-'+Math.round(swNow+2.2)+' מ׳'],['מקומות חניה','שני צדדים','צד אחד']],gain:{v:res,unit:'תושבים',label:'גרים עד 300 מ׳'},
      basis:'רוחב המדרכה לא נמדד: הוא מה שנשאר מהרוחב בין החזיתות.',src:'חניה '+(M0.psrc===2?'מתצלום אוויר 2023':'נגזרת מהשכבות')};
    else if(type==='coast_walk'){const two=M0.lpd>=2,inPark=M0.park>=1;o={ops:two?[{op:'remove',strip:'lane',side:-1},{op:'add',strip:'trees'}]:inPark?[{op:'convert',strip:'park',side:1,to:'trees'}]:[{op:'add',strip:'trees'}],
      story:'הרחוב מוביל מהחוף אל העיר, אבל לאורך '+m(len)+' הולכים כאן בשמש ובלי עסקים, ליד כ-'+nice(F.veh)+' כלי רכב ביום. '+(two?'נתיב אחד פחות':inPark?'חניה בצד אחד פחות':'שורת עצים בשולי המדרכה')+' מפנה מקום למדרכה רחבה ומוצלת, וחזית פתוחה בקומת הקרקע של בניינים חדשים הופכת את הקטע לכניסה לחוף ולא רק לדרך אליו.',
      effect:[['צל על המדרכה',Math.round(F.shade)+'%','יותר, תוך כמה שנים'],two?['נתיבי רכב',String(lanes),String(lanes-1)]:inPark?['מקומות חניה','שני צדדים','צד אחד']:['עסקים פתוחים לרחוב',F.act<1?'כמעט אין':'מעט','חזית פתוחה בבנייה חדשה']],gain:{v:res,unit:'תושבים',label:'גרים עד 300 מ׳'},
      basis:'הקרבה לים לפי הטיילת והחופים שבשכבות העירוניות; הצל לפי סקר החופות 2024; עסקים לפי רישוי עסקים. חזית פתוחה תלויה בתוכנית ובבנייה, ולא רק בעירייה.',src:'סקר חופות העצים העירוני 2024; רישוי עסקים עירוני; ספירות תנועה, משרד התחבורה'};}
    else if(type==='lot_front')o={ops:[],visual:'path',story:'חניון פתוח לצד '+Math.round(F.lot*100)+'% מהבלוק: קיר של מכוניות במקום חזית. בנייה בחזית החניון, עם עסקים בקומת הקרקע, מחזירה את הרחוב להולכי רגל.',
      effect:[['חזית לצד חניון',Math.round(F.lot*100)+'%','0%']],gain:{v:len,unit:'מ׳',label:'חזית'},basis:'שכבת החניונים העירונית: חניונים מורשים לא מקורים, 500 מ״ר ומעלה.',src:'GIS עיריית תל אביב-יפו: חניונים'};
    if(!o)return null;const f={...base,...o};{const ph=m(len),k0=f.story?f.story.indexOf(ph):-1;if(k0>=0)f.story=f.story.slice(0,k0)+ML(ph,{ed:base.ed})+f.story.slice(k0+ph.length);}f.title=(o.lbl||T.label)+' '+where;f.rank=rankOf(f.scale,need(ed,f.lens,res,type),null);return f;}
  const LANEW=3.25;let SEAPTS=null;
  const vr=id=>{let h=7;for(const c of String(id))h=(h*31+c.charCodeAt(0))|0;return (h>>>3)%2===0;};
  function stopFix(r,b,s){const n=BUSSTOPS.n[s.i];const res=resNear([s.e],300);return{id:'cat-stop_move-'+s.i,type:'stop_move',scale:1,lens:['transit','walk'],ed:Int32Array.from([s.e]),lt:new Int32Array(0),x:BUSSTOPS.xy[2*s.i],y:BUSSTOPS.xy[2*s.i+1],visual:'plan',stop:s.i,sig:s.sk>=0?[SIG[2*s.sk],SIG[2*s.sk+1]]:null,where:NARR.near(r,(b.a+b.b)/2),
    title:'הזזת התחנה '+n,story:ML('התחנה '+n,{x:BUSSTOPS.xy[2*s.i],y:BUSSTOPS.xy[2*s.i+1]})+' רחוקה '+m(Math.round(s.sd))+' מהרמזור הקרוב, בכביש שקשה לחצות. נוסעים שיורדים כאן וגרים בצד השני הולכים אל הרמזור וחוזרים, או חוצים בלי מעבר. הזזת התחנה לצד הרמזור חוסכת את ההליכה הזו.',
    effect:[['הליכה לרמזור',m(Math.round(s.sd)),'פחות מ-30 מ׳'],['יציאות בשעת שיא',String(Math.round(BUSSTOPS.peak[s.i]/2)),String(Math.round(BUSSTOPS.peak[s.i]/2))]],gain:{v:Math.round(s.sd),unit:'מ׳',label:'פחות הליכה לכל נסיעה'},
    basis:'מיקום התחנות לפי GTFS; רמזורים לפי השכבה העירונית. לא נבדק אם יש מקום לתחנה ליד הרמזור.',src:'GTFS משרד התחבורה; GIS עיריית תל אביב-יפו: רמזורים',conf:'estimate',rank:rankOf(1,need([s.e],['transit','walk'],res,'stop_move'),null),res};}

  /* ---------- the fix card: what is there, what changes, drawn ---------- */
  const SCALE=['','שינוי קטן','שינוי בינוני','שינוי גדול'];const CONF={measured:'נמדד',estimate:'הערכה',community:'מקור קהילתי'};
  function where(f){if(f.where!=null)return f.where;const m=f.ed[f.ed.length>>1];const sid=ES[m];f.street=goodName(SNAMES[sid])?protoDisp(sid):'';if(!f.street)return f.where='';const r=EROAD[m]>=0?ROADS[EROAD[m]]:streetProfile(sid,m);if(!r)return f.where='';
    const ps=[];r.edges.forEach((e,j)=>{if(f.ed.includes(e))ps.push(r.pos[j]);});if(!ps.length)return f.where='';const a=Math.min(...ps),b=Math.max(...ps);return f.where=(b-a<60?NARR.near(r,(a+b)/2):NARR.where(r,a,b));}
  const streetOf=f=>{if(f.street==null){if(f.r){f.street=goodName(f.r.name)?f.r.name:'';}else where(f);}return f.street||'';};
  /* outside its own street a fix is named with the street it is on */
  const nameOf=f=>{const t=mlText(titleOf(f)),st=streetOf(f);return st&&FIX_TYPES[f.type]&&!t.includes('ב'+st)&&!t.includes('על '+st)?FIX_TYPES[f.type].label+' ב'+st:t;};
  const titleOf=f=>f.title||((FIX_TYPES[f.type]?FIX_TYPES[f.type].label:'הצעה')+(where(f)?' '+where(f):streetOf(f)?' ב'+streetOf(f):''));
  /* the block the drawing stands in: the fix's own block, or the block of its middle edge on its street */
  function blockOf(f){if(f.blk&&f.r)return[f.r,f.blk];const m=f.ed[f.ed.length>>1];const sid=ES[m];const r=EROAD[m]>=0?ROADS[EROAD[m]]:goodName(SNAMES[sid])?streetProfile(sid,m):null;if(!r)return[null,null];const B=SEC.blocks(r);const b=B.find(q=>q.ed.includes(m))||B[0];return[r,b];}
  /* one drawing with a line to drag across it: today on its right, the street after the fix on its left */
  const beforeAfter=(a,b)=>'<div class="ba"><div class="ba-a">'+a+'</div><div class="ba-b">'+b+'</div><i class="ba-l" aria-hidden="true"></i><span class="ba-t">היום</span><span class="ba-t to">אחרי</span><input type="range" min="0" max="100" value="50" dir="ltr" aria-label="הזזה בין היום לבין אחרי התיקון" oninput="this.parentNode.classList.add(\'held\');this.parentNode.style.setProperty(\'--x\',this.value+\'%\')"></div>';
  /* the street from above, today and after the change, in the same drawing as everywhere else on the site */
  function fromAbove(f){const[r,b]=blockOf(f);if(!r||!b)return '';const has=k=>(f.ops||[]).some(o=>o.strip===k||o.to===k),M0=SEC.model(r,b),M1=SEC.apply(M0,f.ops),n=Math.max(2,Math.min(6,Math.round(1+(M0.F.act||0)/4))),cr=has('crossing');
    if(has('trees'))M1.shade=Math.min(85,Math.max(45,(M0.shade||0)+30));const slim=M=>{const st=M.st.map(q=>q.k==='sw'&&!q.flex&&q.w>7+(q.bike?q.bike.w:0)?{...q,w:7+(q.bike?q.bike.w:0)}:q);return{...M,st,tot:st.reduce((s,q)=>s+q.w,0)};};
    return '<div class="ax-c in lv fxv">'+beforeAfter(IDEA.top(slim(M0),{people:n,cross:cr?0:null,sun:has('trees')&&(M0.shade||0)<15?1:0,label:'הרחוב מלמעלה, היום'}),IDEA.top(slim(M1),{people:has('paving')?n+3:has('trees')||has('sidewalk')?n+2:n,slow:has('slow')?1:0,slow30:has('slow')?1:0,cross:cr?1:null,label:'הרחוב מלמעלה, אחרי'}))+'<p class="v-n">'+esc(mlText(b.where))+', מלמעלה. הרוחב בין הבניינים, החניה והשביל לפי המדידה; מספר הנתיבים משוער.</p></div>';}
  /* the head of a card of a proposal that has a card of its own: the sentence, the two pictures, and a line that is being built there */
  function lead(id){fixesFor(new Set());const f=FIXES[FIXID.get(id)];return f?'<section><p class="verdict">'+mlHTML(f.story||'')+'</p>'+visual(f)+lrtNote(f.ed)+'</section>':'';}
  function visual(f){if(f.proof)return IDEA.vis(f);
    if(f.visual==='xsec')return fromAbove(f);
    if(f.visual==='plan')return planStop(f);
    if(f.type==='path_upgrade'&&f.gate!=null)return '<div class="ax-c in lv fxv">'+beforeAfter(IDEA.trail(0),IDEA.trail(1))+'<p class="v-n">שביל מלמעלה, איור. הרוחב כאן לא נמדד.</p></div>';
    return '<p class="note">על המפה: המקטעים שהתיקון משנה בשחור'+(f.lt&&f.lt.length?', והרשת שהוא מחבר מוארת':'')+'.</p>';}
  /* a bus stop moved to the signal: the street from above, the stop now and after, the signal and the walk between them */
  function planStop(f){const i=f.stop;const x=BUSSTOPS.xy[2*i],y=BUSSTOPS.xy[2*i+1];let sx_=0,sy_=0,bd=1e9;for(let k=0;k<SIG.length/2;k++){const d=Math.hypot(SIG[2*k]-x,SIG[2*k+1]-y);if(d<bd){bd=d;sx_=SIG[2*k];sy_=SIG[2*k+1];}}
    const W2=340,H2=120,d=Math.max(60,bd),k=(W2-80)/d,y0=58;const xs=40+0,xg=40+bd*k;
    return '<svg class="xsec" viewBox="0 0 '+W2+' '+H2+'" role="img" aria-label="התחנה היום ואחרי" style="direction:ltr"><rect x="0" y="'+(y0-18)+'" width="'+W2+'" height="36" fill="'+TOK.ill.road+'"/><rect x="0" y="'+(y0-28)+'" width="'+W2+'" height="10" fill="'+TOK.ill.side+'"/><rect x="0" y="'+(y0+18)+'" width="'+W2+'" height="10" fill="'+TOK.ill.side+'"/>'+
      '<g>'+[0,1,2,3,4].map(q=>'<rect x="'+(xg-14+q*6)+'" y="'+(y0-17)+'" width="3.5" height="34" fill="#f7f4ec"/>').join('')+'</g><use href="#tl" x="'+(xg-3)+'" y="'+(y0-44)+'" width="6" height="13"/>'+
      '<g opacity=".45"><use href="#stp" x="'+(xs-5)+'" y="'+(y0-34)+'" width="10" height="8"/></g><text x="'+xs+'" y="'+(y0-38)+'" font-size="12" text-anchor="middle" fill="#77746c">היום</text>'+
      '<use href="#stp" x="'+(xg-22)+'" y="'+(y0-34)+'" width="10" height="8"/><text x="'+(xg-17)+'" y="'+(y0-38)+'" font-size="12" text-anchor="middle" fill="#121212" font-weight="700">אחרי</text>'+
      '<path d="M'+xs+' '+(y0+34)+'H'+xg+'" stroke="#121212" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#fxa)"/><defs><marker id="fxa" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L8 4L0 8z" fill="#121212"/></marker></defs>'+
      '<text x="'+((xs+xg)/2)+'" y="'+(y0+50)+'" font-size="12" text-anchor="middle" fill="#121212">'+m(Math.round(bd))+' עד הרמזור</text>'+ILL_DEFS+'</svg>';}
  function card(i){const f=FIXES[i];if(!f)return;if(f.xc!=null){XC.card(f.xc);return;}/* a proposal that has a card of its own opens it: one card for one proposal */if(f.legacy){openEntity({t:f.legacy[0],i:f.legacy[1]});return;}S.ent={t:'fix',i};bump();const T=FIX_TYPES[f.type]||{label:'הצעה'};
    const eff=f.effect&&f.effect.length?'<table class="fx-eff"><thead><tr><th></th><th>היום</th><th>אחרי</th></tr></thead><tbody>'+f.effect.map(([l,a,b])=>'<tr><th>'+esc(l)+'</th><td>'+esc(a)+'</td><td><b>'+esc(b)+'</b></td></tr>').join('')+'</tbody></table>':'';
    showCard(head(titleOf(f),(streetOf(f)&&!mlText(titleOf(f)).includes(streetOf(f))?esc(streetOf(f))+' · ':'')+SCALE[f.scale||2]+' · '+(CONF[f.conf]||'הערכה'))+'<section><p class="verdict">'+(f.proof?ARG.rich(f.story||''):mlHTML(f.story||''))+'</p>'+(f.proof?'<div class="ax-c in lv fxv">'+visual(f)+'</div>':visual(f))+eff+(f.type==='shadeway'?'':CITYP.note(f.ed)+lrtNote(f.ed))+'</section>'+(f.proof?'<section>'+IDEA.proofHTML(f.proof)+'</section>':'')+
      '<section class="foot">'+(f.basis?'<p class="note">'+esc(noSec(f.basis))+'</p>':'')+src('מקור: '+esc(noSec(f.src)||'האתר'))+'</section>');
    if(f.proof){ARG.show(IDEA.scene(f));return;}
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const e of f.ed){x0=Math.min(x0,EMX[e]);x1=Math.max(x1,EMX[e]);y0=Math.min(y0,EMY[e]);y1=Math.max(y1,EMY[e]);}if(f.lt&&f.lt.length<4000)for(const e of f.lt){x0=Math.min(x0,EMX[e]);x1=Math.max(x1,EMX[e]);y0=Math.min(y0,EMY[e]);y1=Math.max(y1,EMY[e]);}
    if(isFinite(x0)){const t=fitBB([x0-150,y0-150,x1+150,y1+150],30);flyTo(t.cx,t.cy,Math.min(t.s,2.2));}dirty=true;}
  /* the street card's list: each fix as its place, a sentence and its size, opening the fix card */
  /* one row for a proposal, in every list: what and where, and how big a job it is (one to three blocks) */
  /* what is done to the street, as a sign that keeps doing it: a stripe is painted, a tree grows, a stop moves */
  const FXI=(()=>{const w=g=>'<svg class="fxi" viewBox="0 0 34 24" aria-hidden="true">'+g+'</svg>',road='<rect y="5" width="34" height="14" fill="#b8b3a9"/>',bar=(c,k)=>'<rect class="'+k+'" y="9" width="34" height="6" fill="'+c+'"/>',busS='<rect x="1" y="3" width="24" height="14" rx="2.5" fill="#2f7d5b"/><path d="M4 6h5v5H4zM11 6h5v5h-5zM18 6h5v5h-5z" fill="#e6f0f4"/><circle cx="7" cy="18" r="2.6" fill="#121212"/><circle cx="19" cy="18" r="2.6" fill="#121212"/>',tree='<g class="fgrow"><path d="M17 22V13" stroke="#7a6248" stroke-width="3"/><circle cx="17" cy="9" r="7.5" fill="#6fa563"/><circle cx="12" cy="12" r="4.5" fill="#7fb572"/><circle cx="22" cy="12" r="4.5" fill="#5f9657"/></g>';
    const zeb=road+[0,1,2,3,4].map(i=>'<rect class="fpop" style="--i:'+i+'" x="'+(5+i*5.2)+'" y="6.5" width="3" height="11" fill="#fff"/>').join(''),lane=road+bar('#7fbf97','fpaint'),buslane=road+bar('#e7a93f','fpaint'),I={crossing:zeb,passage:zeb,ramp:zeb,fence:'<g class="fdrop">'+[0,1,2,3,4].map(i=>'<path d="M'+(5+i*6)+' 5v14" stroke="#77746c" stroke-width="2"/>').join('')+'<path d="M2 8h30M2 15h30" stroke="#77746c" stroke-width="2"/></g>',
      bus_lane:buslane,bus_paint:buslane,bike_link:lane,bike_lane:lane,contraflow:lane+'<path class="fback" d="M22 12h-9M16 8.6L12.6 12L16 15.4" stroke="#fff" stroke-width="2" fill="none"/>',path_upgrade:lane,walk_link:'<rect y="5" width="34" height="14" fill="#ddd5c5"/>'+bar('#6fa563','fpaint'),coast_walk:'<path class="fwave" d="M-8 9q4-5 8 0t8 0 8 0 8 0 8 0 8 0M-8 17q4-5 8 0t8 0 8 0 8 0 8 0 8 0" stroke="#5a9bb8" stroke-width="2.6" fill="none"/>',
      road_diet:road+'<path d="M0 12H34" stroke="#fff" stroke-dasharray="4 3"/><rect class="fslim" y="5" width="34" height="7" fill="#e3d8c2"/>',sidewalk:road+'<rect class="fslim" y="5" width="34" height="7" fill="#e3d8c2"/>',pedestrian:'<rect y="5" width="34" height="14" fill="#e3d8c2"/><g class="fwalk"><circle cx="9" cy="12" r="3.4" fill="#121212"/><circle cx="20" cy="9.5" r="3.4" fill="#c8452f"/><circle cx="27" cy="15" r="3.4" fill="#33689c"/></g>',
      trees:tree,stop_move:'<g class="fslide"><path d="M17 22V3" stroke="#121212" stroke-width="2.2"/><rect x="11" y="2" width="12" height="10" rx="2" fill="#2f7d5b"/><path d="M14 5h6v3h-6z" fill="#fff"/></g>',reroute:'<g class="fslide">'+busS+'</g>',
      slow30:'<g class="fbeat"><circle cx="17" cy="12" r="10" fill="#fff" stroke="#c8452f" stroke-width="3"/><text x="17" y="16" text-anchor="middle" font-size="10.5" font-weight="800" fill="#121212">30</text></g>',speed_cam:'<path d="M17 22V12" stroke="#77746c" stroke-width="3"/><rect x="8" y="3" width="18" height="10" rx="2" fill="#44423d"/><circle class="zb" cx="14" cy="8" r="2.8" fill="#f0c75e"/>',
      lot_front:'<g class="fgrow"><rect x="5" y="5" width="24" height="17" fill="#fffaf0" stroke="#7a6248"/><path d="M3 9l3-6h22l3 6z" fill="#c8452f"/><rect x="9" y="12" width="9" height="6" fill="#bcd9e2"/><rect x="21" y="12" width="5" height="10" fill="#7a6248"/></g>',noise_src:[6,12,18,24].map((x,i)=>'<rect class="zn" style="--d:-'+i*.4+'s" x="'+x+'" y="'+[9,4,7,11][i]+'" width="4" height="'+[13,18,15,11][i]+'" fill="#d9705c"/>').join('')};const P=(x,y,c)=>'<circle cx="'+x+'" cy="'+y+'" r="3.2" fill="'+c+'"/>',pave='<rect y="5" width="34" height="14" fill="#e3d8c2"/>',gate='<path d="M4 4v16M30 4v16" stroke="#d4220f" stroke-width="2.6"/>',cross='<path d="M12 0h10v24H12zM0 7h34v10H0z" fill="#b8b3a9"/>',pots='<g class="fgrow"><rect x="14" y="4" width="6" height="5" fill="#7a6248"/><rect x="14" y="15" width="6" height="5" fill="#7a6248"/><circle cx="17" cy="5" r="3.6" fill="#6fa563"/><circle cx="17" cy="16" r="3.6" fill="#5f9657"/></g>';
    I.calm30=I.slow30;Object.assign(I,{cell:road+pots,school:road+gate+'<g class="fwalk">'+P(12,12,'#c8452f')+P(18,9,'#f0c75e')+P(23,15,'#33689c')+'</g>',busgate:road+'<g class="fslide">'+busS+'</g>',flex:road+'<rect class="fpop" style="--i:0" x="2" y="6" width="9" height="5" fill="#e7a93f"/><rect class="fpop" style="--i:2" x="13" y="6" width="9" height="5" fill="#fffaf0"/><rect class="fpop" style="--i:4" x="24" y="6" width="8" height="5" fill="#77746c"/>',
      weekend:pave+'<circle cx="11" cy="12" r="4" fill="#fffaf0" stroke="#121212"/><circle cx="24" cy="12" r="4" fill="#fffaf0" stroke="#121212"/><g class="fwalk">'+P(17.5,8,'#c8452f')+P(17.5,16,'#33689c')+'</g>',canopy:'<rect y="14" width="34" height="8" fill="#e3d8c2"/><path class="fdrop" d="M2 5q7 7 14 0q7 7 16 0v4q-9 6-16 0q-7 6-14 0z" fill="#e9c9a0" stroke="#a87b46"/>',bikestreet:road+'<use class="fpaint" href="#bk" x="6" y="5" width="22" height="14"/>',
      quiet:road+[6,12,18,24].map((x,i)=>'<rect class="zn" style="--d:-'+i*.4+'s" x="'+x+'" y="'+(10-i%2)+'" width="3" height="'+(5+i%2*2)+'" fill="#fff"/>').join(''),play:pave+'<g class="fbeat"><circle cx="17" cy="12" r="5" fill="#fff" stroke="#121212"/><path d="M14 9l6 6M20 9l-6 6" stroke="#121212"/></g>'+P(6,9,'#c8452f')+P(28,15,'#33689c'),shadeway:'<path d="M2 19h30" stroke="#121212" stroke-dasharray="3 3" stroke-width="2"/>'+tree,
      square:'<rect x="5" y="3" width="24" height="18" fill="#cfe3c3"/>'+tree,greenman:zeb+'<circle class="zb" cx="29" cy="5" r="3" fill="#2e8b57"/>',scramble:cross+'<g class="fbeat"><path d="M10 5l14 14M24 5L10 19" stroke="#fff" stroke-width="2.6" stroke-dasharray="2.6 2"/></g>',shadewait:cross+'<g class="fdrop"><circle cx="7" cy="4" r="4" fill="#e9c9a0" stroke="#a87b46"/><circle cx="27" cy="20" r="4" fill="#e9c9a0" stroke="#a87b46"/></g>',
      bulb:cross+'<g class="fgrow"><path d="M12 0v7H5q7 0 7-7M22 24v-7h7q-7 0-7 7" fill="#f0c98f"/></g>',contwalk:cross+'<rect class="fpaint" y="17" width="34" height="5" fill="#f0dcb4"/>',raised:cross+'<rect class="fbeat" x="11" y="6" width="12" height="12" fill="#d9a98c"/>',openc:cross+'<g class="fgrow"><rect x="24" y="2" width="8" height="4" fill="#7a6248"/><circle cx="28" cy="3" r="3" fill="#6fa563"/></g>'});
    return t=>w(I[t]||tree);})();
  const row=(f,nm)=>'<button type="button" class="pf-it fx-it" data-fix="'+f.i+'" data-tip="'+esc(mlText((f.story||'').split('. ')[0]).replace(/\*\*/g,'')+'.')+'">'+FXI(f.type)+'<b>'+esc(nm(f))+'</b><span class="szk" data-tip="'+esc(SCALE[f.scale||2])+'" role="img" aria-label="'+esc(SCALE[f.scale||2])+'">'+[1,2,3].map(k=>'<i'+(k<=(f.scale||2)?' class="on"':'')+'></i>').join('')+'</span></button>';
  function list(fx,max){fx=fx.filter(f=>f.type!=='trees').concat(fx.filter(f=>f.type==='trees').slice(0,1));if(S.lens){const a=fx.filter(f=>((FIX_TYPES[f.type]||{}).lens||[]).includes(S.lens));if(a.length)fx=a;}const c={},K=fx.filter(f=>(c[f.type]=(c[f.type]||0)+1)<=2).slice(0,max||8),n=5;
    /* on its own street an idea needs only its kind: the street's name is already the title of the card. Two of a kind also say where */
    const nm=f=>{if(!f.proof||['shadeway','cell','square'].includes(f.type))return titleOf(f);const l=FIX_TYPES[f.type].label;return K.some(q=>q!==f&&q.type===f.type)?(l+' '+IDEA.stretch(f)).trim():l;};
    return K.slice(0,n).map(f=>row(f,nm)).join('')+(K.length>n?fold('עוד הצעות ברחוב',K.slice(n).map(f=>row(f,nm)).join(''),K.length-n):'');}
  /* the neighbourhood's own ranked list: every named street that runs through it, run through onStreet in small slices
     so the panel never freezes, cached per neighbourhood and year */
  const HC={};
  function hoodFixes(h,done){const key=h+':'+S.future;const c=HC[key];if(c){if(c.fx)return c.fx;c.cb=done;return null;}
    const sids=new Set();for(let e=0;e<M;e++)if(EHOOD[e]===h&&ES[e]>=0)sids.add(ES[e]);const q=[...sids],got=new Map();HC[key]={cb:done};
    const inHood=f=>{let n=0;for(const e of f.ed)if(EHOOD[e]===h)n++;return n*2>=f.ed.length;};
    const step=()=>{const t=performance.now();while(q.length&&performance.now()-t<30){const sid=q.pop();let r=null;try{r=streetProfile(sid);}catch(e){r=null;}if(!r)continue;
        let fx=[];try{fx=onStreet(r);}catch(e){fx=[];}for(const f of fx)if(f&&/^cat-/.test(f.id)&&inHood(f))got.set(f.id,f);}
      if(q.length){setTimeout(step,0);return;}
      IDEA.ready();for(const f of FIXES)if(f.proof&&f.type!=='cell'&&inHood(f))got.set(f.id,f);const L=f=>{let s=0;for(const e of f.ed)s+=EW[e];return s;},K=f=>(f.rank||0)+Math.min(20,L(f)/50);const fx=[...got.values()].filter(f=>f.type==='stop_move'||f.proof||L(f)>=80).sort((a,b)=>K(b)-K(a));HC[key].fx=fx;const cb=HC[key].cb;if(cb)cb(fx);};
    setTimeout(step,0);return null;}
  function hoodHTML(fx){if(!fx)return '<p class="pf-none">בודק את הרחובות של השכונה…</p>';if(!fx.length)return '<p class="pf-none">אין ברחובות השכונה הצעה שהנתונים מצביעים עליה.</p>';
    fx=fx.filter(f=>f.type!=='trees').concat(fx.filter(f=>f.type==='trees').slice(0,1));if(S.lens)fx=fx.filter(f=>((FIX_TYPES[f.type]||{}).lens||[]).includes(S.lens));if(!fx.length)return '<p class="pf-none">אין בשכונה הצעה לעדשה הזו שהנתונים מצביעים עליה.</p>';const c={},K=fx.filter(f=>(c[f.type]=(c[f.type]||0)+1)<=(f.type==='trees'?1:2)).slice(0,6);
    /* two of one name are told apart by where along the street each one is */
    const pl=f=>mlText(nameOf(f)),nm=f=>{const t=nameOf(f);if(!K.some(q=>q!==f&&pl(q)===pl(f)))return t;const w=mlText((f.proof?IDEA.stretch(f):where(f))||'').trim();return w&&!pl(f).includes(w)?mlText(t)+', '+w:t;};
    return K.map(f=>row(f,nm)).join('')+how((fx.length>K.length?nice(fx.length)+' הצעות ברחובות השכונה; כאן המובילות, עד שתיים מכל סוג. ':'')+'הריבועים: שינוי קטן, בינוני או גדול. הדירוג: מקום, קלות ביצוע וצורך, כמו בחיבורי השכונה, וגם האורך; קטעים קצרים מ-80 מ׳ לא נכנסים. כל רחוב מראה את כל ההצעות שלו בכרטיס שלו.');}
  function hoodSection(mb){const el=mb.querySelector('#hfix');if(!el)return;const h=S.selHood,bind=()=>el.querySelectorAll('[data-fix]').forEach(b=>b.onclick=()=>card(+b.dataset.fix));
    const fx=hoodFixes(h,f=>{const x=document.querySelector('#hfix');if(x&&S.selHood===h){x.querySelector('.srank').innerHTML=hoodHTML(f);x.querySelectorAll('[data-fix]').forEach(b=>b.onclick=()=>card(+b.dataset.fix));}});
    el.querySelector('.srank').innerHTML=hoodHTML(fx);bind();}
  return {lead,fromLists,onStreet,card,list,titleOf,nameOf,hoodSection,beforeAfter};})();
function fixCard(i){FIX.card(i);}
/* the map: the open fix bold, and what it connects lit in the strong end of the scale */
function fixOverlay(c){if(!(S.ent&&S.ent.t==='fix')||S.story)return;const f=FIXES[S.ent.i];if(!f||f.proof)return;const lw=Math.max(5,V.s*12);
  const path=(ed)=>{c.beginPath();for(const e of ed){const a=E[2*e],b=E[2*e+1];c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));}};
  if(f.lt&&f.lt.length){path(f.lt);c.strokeStyle='#fff';c.lineWidth=lw*0.7+3;c.stroke();c.strokeStyle=colRG(0.95);c.lineWidth=lw*0.7;c.stroke();}
  path(f.ed);c.strokeStyle='#fff';c.lineWidth=lw+5;c.stroke();c.strokeStyle='#121212';c.lineWidth=lw;c.stroke();
  /* a stop that moves: where it is today in red, the signal, and the place beside the signal in green, with the walk saved between them */
  if(f.stop!=null){const X0=BUSSTOPS.xy[2*f.stop],Y0=BUSSTOPS.xy[2*f.stop+1],x=sx(X0),y=sy(Y0);
    if(f.sig){const[SX,SY]=f.sig,dl=Math.hypot(X0-SX,Y0-SY)||1,NX=SX+(X0-SX)/dl*18,NY=SY+(Y0-SY)/dl*18,nx=sx(NX),ny=sy(NY),gx=sx(SX),gy=sy(SY);
      c.save();c.setLineDash([6,5]);c.beginPath();c.moveTo(x,y);c.lineTo(nx,ny);c.strokeStyle='#121212';c.lineWidth=2;c.stroke();c.restore();
      dot(c,gx,gy,5,'#121212','#fff',2);dot(c,x,y,8,'#d4220f','#fff',2.5);dot(c,nx,ny,8,'#2e8b57','#fff',2.5);
      const lab=(t,px,py,col)=>{c.font='700 12px '+SANS();c.textAlign='center';c.textBaseline='bottom';c.lineWidth=3.5;c.strokeStyle='#fff';c.strokeText(t,px,py-11);c.fillStyle=col;c.fillText(t,px,py-11);};
      lab('התחנה היום',x,y,'#b01c0c');lab('המקום המוצע',nx,ny,'#1f6b40');c.font='600 11px '+SANS();c.textBaseline='top';c.lineWidth=3;c.strokeStyle='#fff';c.strokeText('רמזור',gx,gy+8);c.fillStyle='#121212';c.fillText('רמזור',gx,gy+8);}
    else dot(c,x,y,7,'#fff','#121212',2.5);}}
