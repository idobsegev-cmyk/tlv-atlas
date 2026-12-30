/* solutions: begin */
/* "מה הפתרון" (Ido, 30.12.2026): wherever the site states a problem and something sensible can be done about it, a fold under it says what.
   (a) a proposal the atlas already has for that place and that problem (the FIXES list), with its drawing and a way to its card;
   (b) otherwise a short idea for that kind of problem, chosen by the facts of the street itself (lanes, width, parking, buses, shops, shade),
       labelled as an idea and not as data, and with a published source only where an effect is claimed.
   Where neither holds there is no button. This module only adds to what other modules draw: it wraps ARG.html, ARG.bind, focusComp, showCard
   and renderPanel, and watches the lists. No number is computed here, and no other module knows about it. */
const SOL=(()=>{
  /* which proposals of the atlas answer which problem */
  const PAIR={cross:['crossing','stop_move','raised','contwalk','bulb','greenman','scramble'],wall:['crossing','stop_move','road_diet','walk_link'],crash:['bulb','raised','contwalk','scramble','crossing'],
    noise:['road_diet','quiet','slow30','calm30','noise_src'],shade:['trees','canopy','shadeway','coast_walk','shadewait'],front:['lot_front','pedestrian','weekend','square'],lots:['lot_front'],
    bike:['bike_link','bike_lane','contraflow','path_upgrade','bikestreet','road_diet'],bus:['bus_lane','bus_paint','busgate','flex','stop_move'],wid:['road_diet','bus_paint','sidewalk'],sw:['sidewalk','road_diet'],
    rail:[],green:['square','play'],dest:[],grid:[]};
  /* the kind of problem a claim or a component is about; kinds that are not here (a climb, too few neighbours, how often a bus comes, a long
     way round) have no honest answer in the street, and get no button */
  const CLAIM={wall:'wall',cross:'cross',zebra:'cross',crash:'crash',noise:'noise',shade:'shade',sun:'shade',shadeb:'shade',shops:'front',life:'front',lots:'lots',green:'green',needs:'dest',
    bike:'bike',net:'bike',mix:'bike',nopath:'bike',dis:'bike',weak:'weak',bus:'bus',speed:'bus',lane:'bus',rail:'rail',wide:'wid',grid:'grid',street:'weakest',whole:'weakest'};
  const COMPK={dest:'dest',cross:'cross',front:'front',shade:'shade',comf:'shade',sw:'sw',wid:'wid',xing:'cross',lot:'lots',path:'bike',street:'bike',net:'bike',speed:'bus',pri:'bus',rapid:'rail',noise:'noise'};
  /* sources of the effects that the ideas claim. The others come from IDEA.PROOF, checked when the ideas were written */
  const SRC={
    island:['אי מפלט להולכי רגל באמצע הכביש נועד להקטין את הסיכון להולכי רגל בחצייה.','הרשות הפדרלית לכבישים בארה״ב (FHWA), Proven Safety Countermeasures','https://highways.dot.gov/safety/proven-safety-countermeasures/medians-and-pedestrian-refuge-islands-urban-and-suburban-areas','לפי ההנחיה האמריקנית, לא נמדד ברחוב הזה.'],
    diet:['הפיכת ארבעה נתיבים לשלושה עם שביל או מדרכה נועדה להקטין את מספר התאונות.','הרשות הפדרלית לכבישים בארה״ב (FHWA), Road Diet','https://highways.dot.gov/safety/proven-safety-countermeasures/road-diets-roadway-reconfiguration','לפי ההנחיה האמריקנית.'],
    calm:['בציריך, הורדת המהירות מ-50 ל-30 קמ״ש הפחיתה את הרעש בממוצע **ב-3 עד 5 dB**.','הסוכנות האירופית לאיכות הסביבה (EEA), מקרה ציריך','https://www.eea.europa.eu/en/analysis/publications/outlook-to-2030-can-the-number-of-people-affected-by-transport-noise-be-cut-by-30/reduction-of-speed-limits-in-zurich','ההשפעה תלויה במהירות שבה נוסעים בפועל, ואין עליה נתון כאן.']};
  const srcHTML=s=>{const q=SRC[s];return '<p class="ax-r">'+ARG.rich(q[0])+' <a href="'+q[2]+'" target="_blank" rel="noopener">'+esc(q[1])+'</a> '+q[3]+'</p>';};

  /* ---------- the facts of one street where the problem is ---------- */
  const roadOf=e=>{const sid=ES[e];if(!(sid>=0))return null;return EROAD[e]>=0?ROADS[EROAD[e]]:goodName(SNAMES[sid])?streetProfile(sid,e):null;};
  /* up to three named streets among the edges, the longest stretch of the problem first */
  function streetsOf(ed,max){const L=new Map();for(const e of ed){if(!(ES[e]>=0)||!goodName(SNAMES[ES[e]]))continue;const o=L.get(ES[e])||L.set(ES[e],{sid:ES[e],ed:[],len:0}).get(ES[e]);o.ed.push(e);o.len+=EW[e];}
    const out=[];for(const o of [...L.values()].sort((a,b)=>b.len-a.len)){let r=null;try{r=roadOf(o.ed[0]);}catch(x){}if(r&&!LINEP.has(r.name))out.push({r,ed:o.ed,len:o.len});if(out.length>=(max||3))break;}return out;}
  /* the block where most of the problem lies, as the street is drawn and as SEC models it */
  function facts(r,ed){const set=new Set(ed),B=SEC.blocks(r);let b=B[0],best=-1;for(const q of B){let s=0;for(const e of q.ed)if(set.has(e))s+=EW[e];if(s>best){best=s;b=q;}}
    const M=SEC.model(r,b),F=M.F,sw=M.st.filter(q=>q.k==='sw'&&!q.flex),two=twoLanes(r)&&Math.max(M.corr,M.rowW)>=18&&M.lpd>=2,sp=SPD?SPD.of(r.sid):null;
    return{r,b,M,F,two,ed,sw:sw.length?Math.min(...sw.map(q=>q.w)):0,park:M.park,bus:Math.max(M.bus,Math.round(F.bus||0)),lane:M.lane,rail:!!(M.rail||M.tunnel&&S.future),ped:M.ped||M.part,veh:F.veh||0,act:F.act||0,
      wide:Math.max(M.corr,M.rowW),main:r.i>=0||F.main>.5,fast:sp?sp.share>=.5:false,sig:(()=>{let n=0;for(let k=0;k<SIG.length/2;k++)for(const e of b.ed)if(Math.hypot(SIG[2*k]-EMX[e],SIG[2*k+1]-EMY[e])<45){n++;break;}return n;})()};}

  /* ---------- the ideas: each only where the street can take it ---------- */
  const idea=(t,p,o)=>Object.assign({t,p},o||{});
  const IDEAS={
    cross(f){const o=[];if(f.ped)return o;
      if(f.two&&!f.M.ow&&!f.M.rail)o.push(idea('מעבר חצייה עם אי באמצע','יש כאן שני נתיבים לכל כיוון. אי בין הכיוונים מחלק את החצייה לשתי חציות קצרות, ובכביש כזה הוא צריך להגיע עם רמזור.',{src:'island'}));
      else if(f.veh>=8000||f.M.lpd>=2||f.M.rail)o.push(idea('מעבר חצייה עם רמזור להולכי רגל','בכביש עם '+(f.M.rail?'מסילה':'תנועה כזו')+' לא מספיק לצבוע פסים: צריך רמזור, באמצע הקטע הארוך.'));
      else o.push(idea('מעבר חצייה מוגבה','ברחוב של נתיב אחד אפשר להגביה את המעבר לגובה המדרכה, כך שמכוניות מאטות כדי לעלות עליו.',{proof:'raised'}));
      if(f.park>=1&&f.act>=6)o.push(idea('להפוך את המעבר למקום','להרחיב את המדרכה בשתי פינות המעבר על חשבון מקום חניה, עם ספסל ועץ בפתח העסקים. מה שהיה נקודה שעוקפים הופך למקום שעוצרים בו.'));
      return o;},
    wall(f){const o=IDEAS.cross(f);if(f.two&&f.veh<20000&&!f.M.rail&&f.bus<30&&!f.ped)o.push(idea('פחות נתיבים, ושדרה בין השכונות','נתיב אחד פחות בכל כיוון משאיר מקום לעצים ולמדרכה רחבה. הכביש שמפריד הופך לקו שבו שתי השכונות נפגשות.',{src:'diet'}));return o;},
    crash(f){const o=[];if(f.ped)return o;if(f.two&&!f.M.ow&&!f.M.rail)o.push(idea('אי מפלט במעברי החצייה','שני נתיבים לכל כיוון: אי באמצע נותן מקום לעצור בין הכיוונים.',{src:'island'}));
      else if(f.M.lpd<=1)o.push(idea('להגביה את מעברי החצייה','מי שנוהגים חייבים להאט כדי לעלות על המעבר.',{proof:'raised'}));
      else o.push(idea('להרחיב את המדרכה בפינות','פינה בולטת מקצרת את החצייה ומאפשרת לראות זה את זה.',{proof:'bulb'}));return o;},
    noise(f){const o=[];if(f.ped)return o;
      if(f.veh>=20000)o.push(idea('אספלט שקט','כביש עם תנועה כזו ישאר כביש, אבל פני שטח שקטים מורידים את הרעש שלו.',{proof:'quiet'}));
      if(f.two&&f.veh<20000&&!f.M.rail&&f.bus<30)o.push(idea('נתיב אחד פחות','התנועה כאן נמוכה יחסית לשני נתיבים לכל כיוון. הנתיב שמתפנה מרחיק את הרעש מהבתים והופך למדרכה ולעצים.',{src:'diet'}));
      if(!f.main&&f.fast&&f.veh>=2500)o.push(idea('להוריד ל-30 קמ״ש','רחוב מקומי שהמהירות המותרת בו היא 50 קמ״ש: שלט והגבהות בצמתים.',{src:'calm'}));
      if(f.act>=12&&f.bus<6&&!f.M.rail&&f.veh>=2000&&f.veh<=16500)o.push(idea('להפוך את הקהל ליתרון','הרעש לא הבריח את העסקים: יש כאן '+Math.round(f.act)+' עסקים לכל 100 מ׳. בסופי שבוע אפשר לסגור את הקטע לרכב ולקבל רחוב קניות שקט.',{proof:'weekend'}));
      return o;},
    shade(f){const o=[];
      if(f.ped){o.push(idea('צל לרחוב בלי מכוניות',f.act>=8?'בדי צל בין החזיתות, מעל החנויות.':'עצים ואדניות לאורך הרחוב, איפה שאין תשתית מתחת.',f.act>=8?{proof:'canopy'}:{}));return o;}
      if(f.park>=1)o.push(idea('עצים בשורת החניה','עץ בבור במקום אחד מכל שלושה מקומות חניה, בלי לצמצם את המדרכה. תוך כמה שנים השמש של הרחוב הופכת לצמרת שמעל המדרכה.'));
      else if(f.sw>=3.5)o.push(idea('שורת עצים במדרכה','המדרכה כאן רחבה מספיק לעצים, ועדיין נשאר מעבר.'));
      else if(f.act>=8)o.push(idea('בדי צל מעל המדרכה','המדרכה צרה לעצים, ויש עסקים משני הצדדים שאפשר לתלות ביניהם בד.',{proof:'canopy'}));
      else if(f.M.rowW&&f.M.corr>f.M.rowW+4)o.push(idea('עצים בחצרות הקדמיות','יש מרווח בין המדרכה לבתים: עצים בחצרות יצלו על המדרכה גם בלי לגעת בכביש.'));
      else if(f.sig)o.push(idea('סככות צל ליד הרמזור','איפה שאין מקום לעצים, אפשר לתת צל בדיוק במקום שבו ממתינים.',{proof:'shadewait'}));
      return o;},
    front(f){const o=[];
      if(f.F.lot>=.1)o.push(idea('לבנות לאורך החניון','חלק מהרחוב פונה לחניון פתוח. שורת חנויות לאורך המדרכה, והחניה מאחור או מתחת, נותנת לרחוב חזית. הבעלות על המגרש לא נבדקה.'));
      if(f.ped)return o;
      if(f.act<3&&f.veh>=8000)o.push(idea('עסקים בקומת הקרקע בבנייה חדשה','רחוב עמוס בלי חזיתות הוא מעבר בלבד. כשבניין מתחדש, אפשר לדרוש בו חזית פתוחה לרחוב.'));
      else if(f.act<3&&f.veh<=1500&&!f.main)o.push(idea('היתרון הוא השקט','רחוב מגורים שקט לא צריך להיות רחוב קניות. אפשר לסגור אותו לכמה שעות בשבוע למשחק.',{proof:'play'}));
      else if(f.act<6&&!f.main&&f.veh<8000)o.push(idea('להתיר עסק קטן בפינות','קפה או מכולת בקומת הקרקע בפינה, בלי לשנות את המגורים סביב.'));
      return o;},
    lots(f){return[idea('חניון הוא קרקע לעתיד','לאורך המדרכה: שורת חנויות או מגורים, והחניה מאחור או מתחת. שטח שאין לו ביקוש לבנייה יכול להפוך לכיכר או לגינה. הבעלות על החניון לא נבדקה.')];},
    wid(f){const o=[];if(f.ped)return o;
      if(f.bus>=6&&!f.lane&&f.two&&!f.M.rail)o.push(idea('הרוחב מספיק לנתיב אוטובוס','כביש רחב עם '+f.bus+' אוטובוסים בשעת שיא לכל כיוון: הנתיב הימני יכול להיות שלהם.'));
      if(f.wide>=30&&!f.M.blvd&&!f.M.rail&&(f.two&&f.veh<20000))o.push(idea('הרוחב מספיק לשדרה','כ-'+Math.round(f.wide)+' מ׳ בין הצדדים: נתיב אחד פחות בכל כיוון משאיר מקום לרצועה עם שתי שורות עצים.',{src:'diet'}));
      else if(!f.M.bike&&f.two&&f.veh<20000&&!f.M.rail)o.push(idea('הרוחב מספיק לשביל אופניים','שביל מופרד בכל כיוון במקום נתיב אחד בכל כיוון.',{src:'diet'}));
      if(!o.length&&f.wide>=25&&(f.sw>=3.5||f.park>=1))o.push(idea('רוחב שאפשר לנטוע בו','שורת עצים '+(f.sw>=3.5?'במדרכה':'בשורת החניה')+' תצמצם את תחושת המרחק בין הצדדים ותיתן צל.'));
      return o;},
    sw(f){const o=[];if(f.ped)return o;
      if(f.park===2)o.push(idea('חניה בצד אחד, מדרכה רחבה','ביטול שורת חניה אחת משני הצדדים נותן למדרכה כ-2 מ׳ נוספים, ומקום לשבת מול העסקים.'));
      else if(f.two&&f.veh<20000&&!f.M.rail&&f.bus<30)o.push(idea('נתיב מכוניות אחד פחות','הנתיב שמתפנה מתחלק בין שתי המדרכות.',{src:'diet'}));
      else if(!f.main&&f.veh<3000&&f.M.lpd<=1&&f.bus<1)o.push(idea('רחוב משותף במפלס אחד','בלי מדרכה נפרדת: כל הרוחב בגובה אחד, ומכוניות נוסעות כאן בקצב הליכה. רחוב צר הופך למקום לשהות בו.'));
      return o;},
    bike(f){const o=[];if(f.ped||f.F.bpath>.9)return o;
      if(!f.main&&f.veh<=2500&&f.bus<6)o.push(idea('רחוב אופניים','התנועה כאן קלה: רוכבים על כל רוחב הכביש, ומכוניות מתאימות את עצמן.',{proof:'bikestreet'}));
      else if(f.two&&f.veh<20000&&!f.M.rail&&f.bus<30)o.push(idea('שביל מופרד במקום נתיב','נתיב אחד פחות בכל כיוון מפנה מקום לשביל מופרד.',{src:'diet'}));
      else if(f.park>=1&&!f.M.rail)o.push(idea('שביל במקום שורת חניה','שורת חניה אחת ברוחב כ-2 מ׳ מספיקה לשביל בכיוון אחד. את הכיוון השני צריך למצוא ברחוב מקביל.'));
      return o;},
    bus(f){const o=[];if(f.ped||f.M.rail||f.bus<6)return o;
      if(!f.lane&&f.two)o.push(idea('להפוך נתיב אחד לנת״צ','שני נתיבים לכל כיוון ו-'+f.bus+' אוטובוסים בשעת שיא לכל כיוון: צביעה של הנתיב הימני.'));
      else if(!f.lane&&f.park>=1&&f.bus>=12)o.push(idea('נת״צ בשעות העומס בלבד','אין מקום לנתיב נוסף, אבל שורת החניה יכולה להיות נתיב אוטובוס בבוקר ומקום פריקה בשאר היום.',{proof:'flex'}));
      else if(!f.lane&&f.bus>=20&&f.veh>=3000&&f.veh<=16000)o.push(idea('להעביר את הרכב הפרטי לרחוב אחר','בקטע שאין בו מקום לנתיב, אפשר להשאיר אותו לאוטובוסים בלבד.',{proof:'busgate'}));
      else if(f.sig>=1)o.push(idea('העדפה לאוטובוס ברמזורים','הרמזור מזהה אוטובוס שמתקרב ומאריך לו את הירוק. לא דורש שום שינוי ברוחב הרחוב.'));
      return o;},
    rail(f){return IDEAS.bus(f).map(q=>({...q,p:q.p+' זה גם מקצר את הדרך מכאן לתחנת הרכבת.'}));},
    green(f){const o=[];
      if(f.F.lot>=.1)o.push(idea('להפוך חלק מהחניון לגינה','ליד הרחוב יש חניון פתוח. חלק ממנו יכול להפוך לגינה, בהסדרה עם הבעלים. הבעלות לא נבדקה.'));
      if(!f.ped&&!f.main&&f.veh<=1500)o.push(idea('רחוב למשחק פעם בשבוע','אין צורך בקרקע חדשה: סוגרים את הרחוב השקט לכמה שעות.',{proof:'play'}));
      else if(f.park>=1&&!f.ped)o.push(idea('גינת כיס בשתי חניות','שני מקומות חניה הופכים לכ-20 מ״ר של עצים וספסלים.'));
      return o;},
    grid(f){return[idea('מעבר ציבורי דרך הבלוק','כשמגרש גדול מתחדש, אפשר לדרוש בו מעבר פתוח להולכי רגל. כל מעבר כזה מקצר את הדרך ומוסיף רשת.')];}};
  /* a need that is far on foot: a shop can open in a ground floor; a school or a clinic needs land */
  function destIdeas(f,cat){const o=[];if(cat==='park')return IDEAS.green(f);const l=cat&&CAT[cat]?CAT[cat].label:'';
    if(['super','pharm','cafe'].includes(cat)){if(!f.ped&&f.act<15)o.push(idea('להתיר '+l+' בקומת הקרקע','בשינוי ייעוד או בבנייה חדשה על הרחוב הזה, '+l+' נכנס למרחק הליכה של הרבה תושבים.'));}
    else if(cat&&f.F.lot>=.1)o.push(idea('עתודת קרקע לשימוש ציבורי','ליד הרחוב יש חניון פתוח, שיכול להפוך למקום ל'+l+' בקומת הקרקע של בניין חדש. הבעלות לא נבדקה.'));
    return o;}
  function ideasFor(kind,f,x){const o=kind==='dest'?destIdeas(f,x):IDEAS[kind]?IDEAS[kind](f):[];return o.slice(0,2);}

  /* ---------- one answer: proposals of the atlas first, else ideas street by street ---------- */
  const worstNeed=ed=>{let b=null,bv=10;for(const k of DAILY){let s=0,w=0;for(const e of ed){const v=(D[k][E[2*e]]+D[k][E[2*e+1]])/160;if(v<1e4){s+=v*EW[e];w+=EW[e];}}if(w&&s/w>bv){bv=s/w;b=k;}}return b;};
  const lotsOn=ed=>{for(const o of LOTS){if(o.k!==0||o.a<500)continue;const R=Math.sqrt(o.a/Math.PI)+20;for(const e of ed)if(Math.abs(EMX[e]-o.x)<R+200&&Math.abs(EMY[e]-o.y)<R+200&&segD(o.x,o.y,e)<=R)return true;}return false;};
  /* the edges where the problem really is, among the edges a claim marks */
  const BAD={cross:e=>CF.xing[e]<.5||CF.cross[e]<.6,wall:e=>CF.xing[e]<.4,noise:e=>ENDB[e]>=64,shade:e=>SH[e]<30,front:e=>LACT[e]<30,bike:e=>!EBK[e],bus:e=>EBUSP[e]>=12&&!EBL[e],sw:e=>CF.sw[e]<.5,wid:e=>CF.wid[e]<.5,lots:e=>LLOT[e]>0};
  function solve(kind,ed,opts){opts=opts||{};/* with every proposal carried out there is nothing left to offer as an answer: no button in that view */if(S.scen||!kind||!ed||!ed.length)return null;
    ed=Array.from(ed);let bad=ed;const pred=BAD[kind];if(pred){const q=ed.filter(e=>EPED[e]!==1&&pred(e));if(q.length)bad=q;else if(kind!=='grid'&&kind!=='lots')bad=ed;}
    const S_=streetsOf(bad,3);for(const q of S_){try{FIX.onStreet(q.r);}catch(x){console.error(x);}}
    if(kind==='lots'&&!lotsOn(bad))return null;
    const want=PAIR[kind]||[],set=new Set(bad),seen=new Set(),fx=[];
    if(want.length)for(const f of fixesFor(set)){if(!want.includes(f.type)||seen.has(f.type))continue;
      /* an idea that stands at one corner or one island answers a long street only if it lies on the stretch in question */
      seen.add(f.type);fx.push(f);if(fx.length>=2)break;}
    if(fx.length)return{fixes:fx,ed:bad};
    const cat=kind==='dest'?(opts.cat||worstNeed(bad)):null,got=[],used=new Set();
    for(const q of S_){const f=facts(q.r,q.ed),I=ideasFor(kind,f,cat).filter(i=>!used.has(i.t));if(!I.length)continue;I.forEach(i=>used.add(i.t));got.push({r:q.r,ideas:I,ed:q.ed});if(got.length>=(S_.length>1?2:1))break;}
    return got.length?{streets:got,ed:bad}:null;}
  /* the weakest thing about these edges, for a claim that only says "weak here" */
  function weakest(ed,lens,max){const out=[];for(const c of COMP){if(!COMPK[c.k]||c.lens!==(lens||c.lens)||!c.w||!CF[c.k])continue;const v=meanN(ed,e=>CF[c.k][e]);if(v===v&&v<.5)out.push({c,v,kind:COMPK[c.k]});}
    out.sort((a,b)=>(a.v-.5)*a.c.w-(b.v-.5)*b.c.w);const res=[],seen=new Set();for(const q of out){if(seen.has(q.kind))continue;seen.add(q.kind);const s=solve(q.kind,ed);if(s){res.push({label:q.c.label,sol:s});if(res.length>=(max||2))break;}}return res;}

  /* ---------- drawing the answer, from the parts of a card ---------- */
  const REG=new Map();let NEXT=0;
  const goBtn=(t,go)=>{const id='g'+(++NEXT);REG.set(id,{go});return '<button type="button" class="ax-f" data-solgo="'+id+'">'+esc(t)+'</button>';};
  function fixHTML(f){const st=FIX.titleOf(f);let v='';try{v=FIX.visual(f)||'';}catch(x){console.error(x);}
    return '<div class="sol-i">'+lbl('הצעה של האטלס')+'<h5>'+esc(mlText(st))+'</h5>'+(f.what||f.story?'<p>'+ARG.rich(f.what||String(f.story).split('. ')[0]+'.')+'</p>':'')+v+goBtn('להצעה המלאה ולמפה',()=>fixCard(f.i))+'</div>';}
  function ideaHTML(q,i){return '<div class="sol-i">'+(i?'':lbl('רעיון, לא נתון',q.st?esc(q.st):''))+'<h5>'+esc(q.t)+'</h5><p>'+esc(q.p)+'</p>'+(q.src?srcHTML(q.src):'')+(q.proof?IDEA.proofHTML(q.proof):'')+'</div>';}
  function solHTML(s){if(s.fixes)return s.fixes.map(fixHTML).join('');
    return s.streets.map(g=>{const nm=g.r.name;return '<div class="sol-s">'+g.ideas.map((q,i)=>ideaHTML({...q,st:nm},i)).join('')+goBtn('להראות את '+nm+' על המפה',()=>show(g.ed))+'</div>';}).join('');}
  function show(ed){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const e of ed){x0=Math.min(x0,EMX[e]);x1=Math.max(x1,EMX[e]);y0=Math.min(y0,EMY[e]);y1=Math.max(y1,EMY[e]);}
    if(!isFinite(x0))return;const draw=()=>ARG.show({layers:[{ed,col:'#121212',w:1.7}],bb:[x0-150,y0-150,x1+150,y1+150]},true);
    /* on the phone the story covers the map: it steps aside first */if(MOB.on()&&MOB.st){MOB.peek(true);setTimeout(draw,350);}else{draw();if(isMobile()&&sheetLevel()!==0)setSheet(0);}}
  /* parts: [{label, sol}] or one solution. The content is drawn when the fold is first opened */
  function fold_(parts,key){if(!parts)return null;const list=Array.isArray(parts)?parts:[{sol:parts}];if(!list.length)return null;const id='s'+(++NEXT);REG.set(id,{list,dup:false});
    const d=document.createElement('details');d.className='fold sol';d.dataset.sol=id;d.innerHTML='<summary><span>מה הפתרון</span></summary><div></div>';return d;}
  function fill(d){const box=d.querySelector(':scope>div'),q=REG.get(d.dataset.sol);if(!q||!box||d.dataset.full)return;d.dataset.full='1';
    let h='';for(const p of q.list){h+=(p.label?'<h5 class="sol-h">'+esc(p.label)+'</h5>':'')+solHTML(p.sol);}
    const ed=[].concat(...q.list.map(p=>p.sol.ed));const lrt=lrtNote(ed);if(lrt)h+=lrt;
    /* the claim's own proposal button waits in the box: the answer goes above it, and it leaves if the answer already shows that proposal */
    box.insertAdjacentHTML('afterbegin',h);if(q.dup)box.querySelectorAll(':scope>.ax-f[data-f]').forEach(x=>x.remove());box.querySelectorAll('.fxv,.ax-c').forEach(x=>x.classList.add('in','lv'));}
  document.addEventListener('toggle',ev=>{const d=ev.target;if(d&&d.matches&&d.matches('details.sol')&&d.open)fill(d);},true);
  document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-solgo]');if(!b)return;const q=REG.get(b.dataset.solgo);if(!q)return;ARG.drop();q.go();});

  /* ---------- claims ---------- */
  /* a card that is itself a proposal already says what to do */
  const isProposal=()=>!!(S.ent&&/^(fix|cand|nbcand|nwcand|bcand|xc|xcand)$/.test(S.ent.t));
  const edgesNear=(pts,R)=>{const out=[];for(let e=0;e<M;e++)for(const p of pts)if(Math.abs(EMX[e]-p.x)<R+150&&Math.abs(EMY[e]-p.y)<R+150&&segD(p.x,p.y,e)<=R){out.push(e);break;}return out;};
  function claimEdges(a){let m=null;try{m=a.m?a.m():null;}catch(x){}let ed=[];
    if(m){if(m.fitEd&&m.fitEd.length)ed=Array.from(m.fitEd);else if(m.layers){for(const l of m.layers)if(l.ed&&l.col!=='#a8a49a')ed=ed.concat(Array.from(l.ed));}
      if(!ed.length&&m.layers)for(const l of m.layers)if(l.ed)ed=ed.concat(Array.from(l.ed));
      if(!ed.length&&m.lines){const p=[];for(const l of m.lines)for(let i=0;i<l.xy.length;i+=8)p.push({x:l.xy[i],y:l.xy[i+1]});ed=edgesNear(p,30);}
      if(!ed.length&&m.rings)ed=edgesNear(m.rings.slice(0,6),90);}
    if(!ed.length&&a.see&&a.see.e!=null)ed=Array.from(streetEdges(ES[a.see.e]));
    const here=S.ent&&S.ent.t==='road'&&S.prof;
    if(here){const own=new Set(S.prof.edges);const q=ed.filter(e=>own.has(e));ed=q.length?q:Array.from(S.prof.edges);}
    else if(!ed.length&&S.selHood>=0&&!S.ent)ed=Array.from(CITY.all).filter(e=>EHOOD[e]===S.selHood);
    else if(S.selHood>=0&&!S.ent){const q=ed.filter(e=>EHOOD[e]===S.selHood);if(q.length)ed=q;}
    return ed;}
  function ofClaim(a){if(!(a.s<0))return null;let kind=CLAIM[a.k];if(!kind)return null;const ed=claimEdges(a);if(!ed.length)return null;
    if(kind==='weak'||kind==='weakest'){const w=weakest(ed,S.ent&&(S.ent.t==='chain'||S.ent.t==='gate'||S.ent.t==='way')?'walk':null,2);return w.length?w:null;}
    return solve(kind,ed);}
  /* one proposal under two titles: the street's name is in one and not in the other ("מעבר חצייה בדרך נמיר, בין …") */
  const same=(a,b)=>{const key=t=>{const i=t.indexOf(' בין ');return i<0?t:t.split(' ').slice(0,3).join(' ')+t.slice(i);};return key(a)===key(b);};
  const LISTS=new Map();
  const html0=ARG.html;ARG.html=function(key,list,o){LISTS.set(key,list);return html0.apply(this,arguments);};
  function claims(root){if(isProposal()||!root)return;const sec=root.querySelector('.ax[data-ax]');if(!sec)return;const list=LISTS.get(sec.dataset.ax);if(!list)return;
    const arts=[...sec.querySelectorAll('.ax-c')];
    arts.forEach((art,i)=>{const a=list[i];if(!a||art.querySelector(':scope>details.sol'))return;let s=null;try{s=ofClaim(a);}catch(x){console.error(x);}
      /* a proposal that the claim already offered moves inside the answer; when there is no other answer it stays where it was */
      const own=a.fix&&a._f&&!a._f.ck?art.querySelector(':scope>.ax-f[data-f]'):null;if(!s)return;const d=fold_(s);if(!d)return;
      if(own){const f=a._f;REG.get(d.dataset.sol).dup=(Array.isArray(s)?s:[{sol:s}]).some(p=>(p.sol.fixes||[]).some(q=>same(mlText(FIX.titleOf(q)),mlText(f.title))));d.querySelector(':scope>div').appendChild(own);}
      const at=art.querySelector(':scope>.pf-w,:scope>.ax-r');art.insertBefore(d,at);});}
  const bind0=ARG.bind;ARG.bind=function(root){const r=bind0.apply(this,arguments);try{claims(root);}catch(x){console.error(x);}return r;};

  /* ---------- a criterion opened along the street ---------- */
  function comp(r,k){const el=$('#cdet');if(!el||el.hidden||!S.cfocus||S.cfocus.k!==k||el.querySelector('details.sol'))return;const kind=COMPK[k];if(!kind)return;
    const v=k==='noise'?(meanE(r.edges,e=>ENDB[e])>=64?0:1):meanN(r.edges,e=>CF[k]?CF[k][e]:NaN);if(!(v<.5))return;
    const s=solve(kind,r.edges);const d=fold_(s);if(!d)return;const how_=el.querySelector('details.srcs');el.insertBefore(d,how_);}
  const fc0=focusComp;focusComp=function(r,k){const q=fc0.apply(this,arguments);try{comp(r,k);}catch(x){console.error(x);}return q;};

  /* ---------- the sentence on a weak lens, and what pulls the surroundings down ---------- */
  const PULL={u_shop:['מעט עסקים ושירותים בסביבה','front'],u_tr:['תחבורה ציבורית בסביבה','bus'],u_net:['רשת רחובות דלילה','grid']};
  function sentences(root){if(!root||isProposal())return;const t=S.ent&&S.ent.t;
    const ed=t==='road'&&S.prof?Array.from(S.prof.edges):t==='seg'?[S.ent.e]:null;
    const ls=root.querySelector('p.lsent');if(ls&&ed&&S.lens&&!ls.parentNode.querySelector('details.sol.lsol')&&meanN(ed,e=>LS[S.lens][e])<.45){const w=weakest(ed,S.lens,2),d=fold_(w.length?w:null);if(d){d.classList.add('lsol');ls.after(d);}}
    const ul=root.querySelector('p.uline');if(ul&&!ul.parentNode.querySelector('details.sol.usol')){
      const area=ed||(S.selHood>=0&&!S.ent?Array.from(CITY.all).filter(e=>EHOOD[e]===S.selHood):null);if(!area)return;const LU=LUq(),parts=[];
      for(const k in PULL){if(!LU[k])continue;const v=meanN(area,e=>LU[k][e]);if(!(v<=.35))continue;const s=solve(PULL[k][1],area);if(s)parts.push({label:PULL[k][0],sol:s,v});}
      const d=fold_(parts.length?parts.sort((a,b)=>a.v-b.v).slice(0,2):null);if(d){d.classList.add('usol');ul.after(d);}}}
  const show0=showCard;showCard=function(html,after){const q=show0.apply(this,arguments);try{sentences($('#card'));}catch(x){console.error(x);}return q;};
  const panel0=renderPanel;renderPanel=function(){const q=panel0.apply(this,arguments);try{sentences($('#mbody'));}catch(x){console.error(x);}return q;};

  /* ---------- the lists, at their weak end ---------- */
  const WEAK={all:[1,'weakest'],walk:[1,'walk'],bike:[1,'bike'],transit:[1,'transit'],cross:[1,'cross'],quiet:[1,'noise'],shade:[1,'shade'],life:[1,'front'],biz:[1,'weakest'],rwalk:[1,'walk'],rbike:[1,'bike'],stn:[0,'cross'],needs:[1,'dest']};
  function lists(box){const st=RANKS.st;if(!st||!box.querySelector('.rk-l')||box.querySelector('details.sol'))return;const w=WEAK[st.id];if(!w||st.end!==w[0])return;
    const parts=[];for(const o of RANKS.rows.slice(0,8)){let ed=o.ed;if(!ed&&o.stn!=null)ed=edgesNear([{x:o.x_,y:o.y_}],250);if(!ed||!ed.length)continue;
      let s=null;try{if(['walk','bike','transit','weakest'].includes(w[1])){const q=weakest(ed,w[1]==='weakest'?null:w[1],1);s=q.length?q[0].sol:null;}else s=solve(w[1],ed);}catch(x){console.error(x);}
      if(s)parts.push({label:o.n,sol:s});if(parts.length>=4)break;}
    const d=fold_(parts.length?parts:null);if(!d)return;d.classList.add('rsol');box.querySelector('.rk-l').closest('section').before(d);}
  {const b=$('#rkbody');if(b)new MutationObserver(()=>{try{lists(b);}catch(x){console.error(x);}}).observe(b,{childList:true});}

  {const c=document.createElement('style');c.textContent=
    'details.fold.sol{margin:14px 0 0;border:0}'+
    'details.fold.sol>summary{border:1px solid var(--ink);background:#fff;color:var(--ink);padding:0 14px;min-height:44px;align-items:center;font:600 14px/1.3 var(--sans)}'+
    'details.fold.sol>summary:hover{background:var(--paper-2)}details.fold.sol>summary:focus-visible{outline:2px solid var(--ink);outline-offset:2px}'+
    'details.fold.sol>div{border:1px solid var(--ink);border-top:0;background:#fff;padding:14px;color:var(--ink)}details.sol:not([open])>div{display:none}'+
    '.sol h5{margin:0 0 4px;font:700 16px/1.35 var(--sans);color:var(--ink)}.sol h5.sol-h{font-size:14px;margin:0 0 10px;border-bottom:2px solid var(--ink);padding-bottom:4px}'+
    '.sol-i+.sol-i,.sol-s+.sol-s,.sol-i+.sol-h,.sol-s+.sol-h{margin-top:16px;border-top:1px solid var(--rule);padding-top:12px}.sol-i p{margin:0 0 8px;font:400 14px/1.55 var(--sans);color:var(--ink-2)}'+
    '.sol .ax-r{font-size:12px}.sol .pf-w{margin:8px 0}.sol .fxv{margin:8px 0}.rsol{margin:14px 16px 0!important}.lsol{margin-bottom:8px}';
    document.head.appendChild(c);}
  return{solve,ofClaim,weakest,facts,streetsOf,CLAIM,COMPK,ideasFor,fold:fold_,REG,fill,claims};})();
window.__SOL=SOL;/* for the browser checks */
/* solutions: end */
