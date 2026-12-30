/* model: app state (S), categories, street components, scoring, modes and icon set */
/* ---------- routing categories ---------- */
const CATS=[
 {k:'food',label:'מכולת / סופר',one:'מכולת'},{k:'pharmacy',label:'בית מרקחת',one:'בית מרקחת'},{k:'clinic',label:'קופת חולים',one:'קופת חולים'},
 {k:'kinder',label:'גן ילדים',one:'גן ילדים'},{k:'school',label:'בית ספר יסודי',one:'בית ספר יסודי'},{k:'park',label:'גינה או גן משחקים',one:'גינה'},
 {k:'cafe',label:'בית קפה או מסעדה',one:'בית קפה'},{k:'rail_now',label:'רכבת או רק״ל היום',one:'תחנת רכבת או רק״ל'},
 {k:'rail_future',label:'רכבת + סגול וירוק',one:'תחנה, כולל סגול וירוק'},{k:'bus',label:'תחנת אוטובוס',one:'תחנת אוטובוס'},
 {k:'bigpark',label:'פארק גדול',one:'פארק גדול'},{k:'shelter',label:'מקלט ציבורי',one:'מקלט ציבורי'}];
const CAT=Object.fromEntries(CATS.map(c=>[c.k,c]));
/* ---------- state ---------- */
const S={mode:'score',future:0,scen:0,svc:'basket',inspect:false,tilt:0,pois:new Set(),selHood:-1,origin:null,odist:null,nearest:null,road:-1,cursor:null,hover:null,ent:null,dest:-1,
  hoodLines:false,access:false,railIso:false,carView:'traffic',selRoutes:null,routeFocus:-1,weekend:false,build:new Set(['constr','permits','taba']),lens:null,urb:false,bnet:false,wnet:false,bscore:true,showNbr:true,showNwk:true};

/* ---------- street score: three lenses (walk · bike · transit) against fixed standards, precomputed by scripts/lenses.py ---------- */
const LENSES=[
 {k:'walk',label:'הליכה',short:'הליכה',tip:'כמה הרחוב משרת הולכי רגל: יעדים יומיים בהישג יד, מעברים קרובים, חזיתות פעילות, צל על המדרכה, שקט ורוחב חתך אנושי. חציית הרחוב וחזית חניון נכנסו ב-20.12.2026. רחוב בלי רכב מקבל לפחות 80 לפני נקודות הרעש, ושביל אופניים מופרד מוסיף 5.'},
 {k:'bike',label:'אופניים',short:'אופניים',tip:'רחוב מקבל ציון גבוה רק עם שביל. עם שביל: איכות השביל וכמה כיוונים הוא משרת (60), רציפות הרשת (15) ונוחות: צל, חזיתות, ירוק ושקט (25). בלי שביל: עד 65 לפי הלחץ ברחוב, ורחוב שקט דו-סטרי או רחוב בלי רכב עד 80, כי רחוב שקט בטוח לרכיבה לכל הגילים גם בלי שביל.'},
 {k:'transit',label:'תחבורה ציבורית',short:'תח״צ',tip:'כמה הרחוב משרת נוסעים: תדירות בשעת שיא, תחנה מרכזית קרובה, מהירות האוטובוס בפועל, נת״צ וגישה לרכבת או לרק״ל.'}];
const LENS=Object.fromEntries(LENSES.map(l=>[l.k,l]));
/* one plain sentence under a card's score: where the street is strong and where it is weak, by the three lenses */
const LPREP={walk:'בהליכה',bike:'באופניים',transit:'בתחבורה ציבורית'};
/* section 58: the combined score is a third the street itself and two thirds what one reaches from it on foot (pipeline/urban_v58.py) */
let LU_=null;const LUq=()=>LU_||(LU_=(()=>{const o={};for(const k of ['u_street','u_surr','f_u_surr','u_shop','u_pub','u_mix','u_net','u_tr','u_pop','u_sea'])o[k]=LZ[k]!=null?u8f(LZ[k]):null;return o;})());
const UPART=[['u_shop','הרבה עסקים ושירותים','מעט עסקים ושירותים'],['u_pub','מבני ציבור ופנאי קרובים','מעט מבני ציבור ופנאי'],['u_mix','מגוון סוגי עסקים','מעט סוגי עסקים'],['u_net','רשת רחובות צפופה','רשת רחובות דלילה'],['u_tr','תחבורה ציבורית טובה','מעט תחבורה ציבורית'],['u_pop','הרבה תושבים בסביבה','מעט תושבים בסביבה'],['u_sea','הים או פארק גדול קרובים','רחוק מהים ומפארק גדול']];
/* the eight parts of the surroundings score, with the weights and thresholds of urban_v58.py (a change there is mirrored here).
   'half' marks the parts counted along the walking network, where what lies past a road that is hard to cross counts half */
const UHALF=' מה שנמצא מעבר לכביש שקשה לחצות (ציון חצייה מתחת ל-30) נספר בחצי.';
const URB=[
 {k:'u_shop',label:'עסקים ושירותים',w:20,tip:'עסקים במרחק 400 מ׳ הליכה: מזון, קפה ומסעדות, קמעונאות, שירותים, בילוי ותרבות, ומשרדים בחצי. 250 ומעלה = 100, 20 ומטה = 0, בסולם לוגריתמי. מקור: רישוי העסקים ושכבת הכתובות של העירייה.'+UHALF},
 {k:'u_pub',label:'מבני ציבור ופנאי',w:10,tip:'מוסדות תרבות וקהילה, בתי ספר, מגרשי משחקים, מגרשי ספורט ומתקני כושר במרחק 400 מ׳ הליכה. 13 ומעלה = 100, אחד ומטה = 0, בסולם לוגריתמי. מקור: שכבות ה-GIS של עיריית תל אביב-יפו.'+UHALF},
 {k:'u_mix',label:'מגוון העסקים',w:10,tip:'כמה מחמשת סוגי העסקים (מזון, קפה ומסעדות, קמעונאות, שירותים, בילוי ותרבות) נמצאים בכמות של 5 ומעלה במרחק 400 מ׳. כל סוג כזה שווה 20. מקור: רישוי העסקים של העירייה.'+UHALF},
 {k:'dest',label:'יעדים יומיים',w:15,tip:'דקות ההליכה ל-7 הצרכים היומיים: מכולת, בית מרקחת, קופת חולים, גן ילדים, בית ספר יסודי, גינה ובית קפה. 5 דק׳ = 100, 20 דק׳ = 0. אותו רכיב שבציון ההליכה.'},
 {k:'u_net',label:'רשת רחובות',w:15,tip:'צמתים (מפגש של שלושה קטעים ומעלה) במרחק 400 מ׳ הליכה: רשת מחוברת. 45 ומעלה = 100, 10 ומטה = 0. מקור: שכבת הרחובות של העירייה.'+UHALF},
 {k:'u_tr',label:'תחבורה ציבורית',w:15,tip:'תדירות בשעת שיא (40%: כל 5 דק׳ = 100, כל 30 דק׳ = 0), הליכה לרכבת או לרק״ל (40%: עד 500 מ׳ = 100, 1,000 מ׳ ומעלה = 0) ותחנות מטרופאן (לשעבר תל-אופן) בשכבה העירונית במרחק 400 מ׳ (20%: שתיים ומעלה = 100). לפי GTFS של משרד התחבורה ו-GIS העירוני. רשימת התחנות בשכבה לא נבדקה מול התחנות הפעילות היום.'},
 {k:'u_pop',label:'תושבים בסביבה',w:5,tip:'תושבים במרחק 800 מ׳ הליכה. 25,000 ומעלה = 100, 5,000 ומטה = 0. אומדן: אזורים סטטיסטיים 2022, מחולקים בין הבניינים לפי שטח הרצפה.'+UHALF},
 {k:'u_sea',label:'ים ופארקים',w:10,tip:'הליכה אל הים או הטיילת, פארק או גן של 30 דונם (3 הקטר) ומעלה, או פארק קווי. עד 400 מ׳ = 100, 1,500 מ׳ ומעלה = 0. קו החוף נאמד לפי הרחובות המערביים ביותר. מקור: שכבות ה-GIS של העירייה.'}];
const meanW=(a,ed)=>{let s=0,w=0;for(const e of ed){const v=a[e];if(v===v){s+=v*EW[e];w+=EW[e];}}return w?s/w:NaN;};
/* one part's value on these segments, 0-1. 2031 changes only the transit part (the light-rail lines): the stored part is today's, and the
   same two components that the pipeline reads are swapped in it */
function urbanVal(k,ed){const LU=LUq();if(k==='dest')return meanW(CF.dest,ed);const a=LU[k];if(!a)return NaN;if(k!=='u_tr'||!S.future)return meanW(a,ed);
  const z=v=>v===v?v:0;let s=0,w=0;for(const e of ed){if(a[e]!==a[e])continue;s+=clamp(a[e]+0.4*(z(CFF.freq[e])-z(CFT.freq[e]))+0.4*(z(CFF.rapid[e])-z(CFT.rapid[e])),0,1)*EW[e];w+=EW[e];}return w?s/w:NaN;}
/* a row in the card that opens the surroundings score into its parts: the same rows as a lens's components */
function urbanRows(ed){const LU=LUq();if(!LU.u_surr)return '';const su=meanW(S.future&&LU.f_u_surr?LU.f_u_surr:LU.u_surr,ed);if(su!==su)return '';const open=!!S.urb;
  const bar=v=>'<span class="cb"><i style="width:'+(v===v?Math.max(3,v*100):0).toFixed(0)+'%;background:'+(v===v?colRG(v):'#d8d3c8')+'"></i></span>',num=v=>'<span class="cv num">'+(v===v?Math.round(v*100):'—')+'</span>';
  return '<details class="urb"'+(open?' open':'')+'><summary class="cr n3 click" data-tip="'+esc('מה שמגיעים אליו ברגל, מתוך 100: שני שלישים מהציון המשולב. לחצו לפירוט שמונת החלקים')+'"><span class="cn">הסביבה ברגל</span>'+bar(su)+num(su)+'</summary>'+URB.map(p=>{const v=urbanVal(p.k,ed),tip=p.tip+(p.k==='dest'?' כאן: '+fmtMin(meanE(ed,e=>LDEST[e]/10))+' בממוצע.':'');return '<div class="cr sub n3" data-tip="'+esc(tip)+'"><span class="cn">'+p.label+' <small class="w">'+p.w+'</small></span>'+bar(v)+num(v)+'</div>';}).join('')+'</details>';}
/* whether it is open holds across the panel's redraws */
document.addEventListener('toggle',e=>{if(e.target.classList&&e.target.classList.contains('urb'))S.urb=e.target.open;},true);
function urbanLine(ed){const LU=LUq();if(!ed||!LU.u_surr||!LU.u_street)return '';const mean=a=>{let s=0,w=0;for(const e of ed){const v=a[e];if(v===v){s+=v*EW[e];w+=EW[e];}}return w?s/w:NaN;};
  const su=mean(S.future&&LU.f_u_surr?LU.f_u_surr:LU.u_surr),st=mean(LU.u_street),sc=mean(LS.score);if(su!==su||st!==st)return '';
  const P=UPART.filter(q=>LU[q[0]]).map(q=>[q,urbanVal(q[0],ed)]).filter(q=>q[1]===q[1]),hi=P.filter(q=>q[1]>=.7).sort((a,b)=>b[1]-a[1]).slice(0,2).map(q=>[q[0][1]]),lo=P.filter(q=>q[1]<=.35).sort((a,b)=>a[1]-b[1]).slice(0,2).map(q=>[q[0][2]]);
  const nm=a=>a.map(q=>q[0]).join(', ');
  /* the street part is stored for today only */
  return ' בציון המשולב הרחוב עצמו'+(S.future?'':' ('+Math.round(st*100)+')')+' שוקל שליש, ומה שמגיעים אליו ברגל ('+Math.round(su*100)+') שני שלישים, בהכפלה ולא בממוצע.'+(hi.length?' מה שמרים את הסביבה: '+nm(hi)+'.':'')+(lo.length?' מה שמוריד אותה: '+nm(lo)+'.':'')+(sc===sc&&sc>=su+.13&&(S.future||st>su+.15)?' הסביבה מגבילה את הציון: רחוב נעים לא מפצה על סביבה שאין בה הרבה.':'');}
function verdict(val,tot,ed){const g={hi:[],mid:[],lo:[]};let sum=0,n=0;for(const l of LENSES){const v=val(l.k);if(v!==v)continue;sum+=v;n++;const t=LPREP[l.k];(v>=0.75?g.hi:v>=0.5?g.mid:g.lo).push(t);}
  const and=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' ו'+a[a.length-1];const parts=[];if(g.hi.length)parts.push('חזק '+and(g.hi));if(g.mid.length)parts.push('בינוני '+and(g.mid));if(g.lo.length)parts.push('חלש '+and(g.lo));
  const why=urbanLine(ed);
  /* the score's make-up gets its own line: the opening paragraph is rewritten by the narrative (NARR.dress) */
  return (parts.length?'<p class="verdict">'+parts.join('; ')+'.</p>':'')+(why?'<p class="uline">'+why.trim()+'</p>':'');}
const COMP=[
 {k:'dest',lens:'walk',w:24,label:'יעדים יומיים',tip:'ממוצע דקות ההליכה ל-7 הצרכים היומיים: מכולת, בית מרקחת, קופת חולים, גן ילדים, בית ספר יסודי, גינה ובית קפה. 5 דק׳ = 100, 20 דק׳ = 0.'},
 {k:'cross',lens:'walk',w:9.5,label:'מעברים',tip:'אורך הבלוק בין נקודות חצייה. ברחוב מקומי כל צומת; בכביש ראשי רק רמזור, צומת מלא או מעבר חצייה מסומן. תקן: 100 מ׳ ברחוב מקומי, 200 מ׳ בכביש ראשי או בשדרה. פי שניים מהתקן = 0. מעברים מסומנים: OpenStreetMap (קהילתי, 5,367 בעיר), ובכבישים עמוסים גם 879 מעברים שנראים בתצלום האוויר העירוני מאוגוסט 2022. מעבר שמסתתר תחת עץ או שנצבע מאז יכול להיות חסר.'},
 {k:'front',lens:'walk',w:14,label:'חזיתות פעילות',tip:'עסקים פעילים (מזון, קפה ומסעדות, קמעונאות, שירותים, בילוי) לכל 100 מ׳ של בלוק. כל עסק נספר ברחוב של הכתובת שלו, גם כשהוא בפינה. 15 = 100, 6 ומטה = 0. בציר ראשי ובשדרה חזית מתה מורידה את הציון; ברחוב מקומי עסקים רק מוסיפים, והרכיב נספר רק כשהוא מעלה את הציון. מעל 50 ל-100 מ׳ נספרים 50: היתר נמצאים בתוך בניין, כמו בתחנה המרכזית. לפי רישוי העסקים ושכבת הכתובות של העירייה.'},
 {k:'shade',lens:'walk',w:9.5,label:'צל',tip:'אחוז מהמקטע שהמדרכות בו בצל חופת עצים: נמדד 3 ו-6 מ׳ לפני קו הבניין משני הצדדים, לפי סקר החופות 2024. עצים באי תנועה שאי אפשר ללכת בו לא נספרים. 60% = 100, 15% = 0. צל של בניינים וקולונדות לא נכלל: אין לו שכבה פתוחה.'},
 {k:'noise',lens:'street',w:0,label:'רעש ברחוב',tip:'רעש התנועה על המדרכה ביום (6:00–20:00). מחושב מספירות תנועה של משרד התחבורה 2015–2026, ממודל שנלמד מהן לרחובות בלי ספירה, ומחסימה של בניינים, כולל נתיבי איילון ובלי רכבות. ברחוב של נתיב אחד או של 30 קמ״ש: לפי המהירות המותרת והמכוניות החונות. מוסיף או מוריד נקודות מציון ההליכה ומציון האופניים אחרי הממוצע של הרכיבים. בהליכה: עד 50 dB עוד 10, בין 55 ל-60 dB בלי שינוי, ומשם פחות 2 נקודות על כל dB, עד 30 ב-75 dB. באופניים שלושה רבעים מזה. 50 ו-55 dB הם ספי המטרד של ארגון הבריאות העולמי (1999).'},
 {k:'wid',lens:'walk',w:9.5,label:'רוחב החתך',tip:'המרחק בין חזיתות הבניינים משני צדי הרחוב, כאומדן למרחב שהכביש תופס. עד 25 מ׳ = 100: מרחק שבו עוד מזהים פנים מצד לצד (יאן גל, "ערים לאנשים"). 70 מ׳ ומעלה = 0. נמדד כחציון לאורך 120 מ׳ של אותו רחוב, כדי שפתח של צומת, גן או רווח בין בניינים לא ייחשב כרוחב הרחוב. הערכה: אין שכבה פתוחה של רוחב כביש ומדרכות. לא נמדד ברחוב בלי רכב ובשביל.'},
  {k:'sw',lens:'walk',w:9.5,label:'רוחב המדרכה',tip:'המדרכה הצרה מבין השתיים. 1.5 מ׳ ומטה = 0: שני אנשים לא עוברים זה את זה עם עגלה. 3.5 מ׳ ומעלה = 100: מקום ללכת שניים זה לצד זה, עם עצים וריהוט רחוב. הרוחב הכולל הוא מגרש הדרך בתוכנית העירונית, מקו מגרש לקו מגרש, בלי הגינות שלפני הבניינים; ממנו יורד הכביש לפי כלל האיור (נתיבים, חניה, שביל, מפרדה). הערכה: מול 315 נקודות שבהן הכביש נמדד בתצלום האוויר 2023, הסטייה הממוצעת היא כמטר. רחוב בלי רכב = 100.'},
 {k:'xing',lens:'walk',w:14,label:'חציית הרחוב',tip:'כמה קשה לחצות את הרחוב: ממוצע של רוחב החתך (25 מ׳ = 100, 60 מ׳ = 0), כמות הרכב (עד 8,000 ביום = 100, 16,000 ומעלה = 0; ספי הניתוק של המדריך הבריטי DMRB) ומרווח הרמזורים והצמתים מול התקן (פי 2 מהתקן = 0). בשדרה שאפשר ללכת באמצעה ולאורך רק״ל במפלס הרחוב חוצים בשני שלבים, ולכן נספר חצי מהרוחב, ותחנת רק״ל במפלס הרחוב נחשבת מעבר. כשהממוצע של הרכיב לאורך 120 מ׳ של הרחוב מתחת ל-30, הציון המשולב לא עולה על הממוצע הזה ועוד 15 (כשממוצע שלוש העדשות גבוה מכך). היכן שמספר הנתיבים ידוע מ-OpenStreetMap (מקור קהילתי), מספר הנתיבים שחוצים בבת אחת מחליף את רוחב החתך: 2 נתיבים = 100, 6 = 0 (לפי מדריך STEP של FHWA, 2018). הנתיבים נספרים לכל מקטע לפי הדרך שעוברת בו, בכביש מחולק משני המסלולים, ולאורך 120 מ׳ של הרחוב. מקטע בלי תג משלו מקבל את הערך של הרחוב כולו, כשרוב הרחוב מתויג. כשאין נתון, או כש-OpenStreetMap מראה רק מסלול חד-סטרי אחד ברחוב שאצלנו הוא דו-סטרי, נשאר רוחב החתך. לא נמדד ברחוב בלי רכב. כשהכביש מחולק לשני מסלולים עם אי של 1.8 מ׳ לפחות ביניהם (לפי OSM), חוצים בשני שלבים ונספרים רק הנתיבים של כיוון אחד. ברחוב שאפשר לחצות בו גם בלי מעבר (30 קמ״ש לפי שכבת העירייה, מעט נתיבים ופחות מ-15,000 כלי רכב ביום, ובלי גדר במפרדה או מעקה במדרכה) המרחק בין המעברים פחות חשוב.'},
 {k:'lot',lens:'walk',w:9.5,label:'חזית חניון',tip:'אחוז מאורך הבלוק שנמצא עד 20 מ׳ מחניון לא מקורה של 500 מ״ר ומעלה. 0% = 100, 30% ומעלה = 0. החניון נמדד כעיגול בשטח שלו, כי השכבה העירונית נותנת נקודה ושטח ולא את קווי המתאר. חניונים פרטיים וקטנים לא מופיעים בשכבה.'},
 {k:'path',lens:'bike',w:60,label:'השביל',tip:'רק במקטע עם שביל. איכות: ברמת הכביש ורחב מספיק = 100; על המדרכה, או שנבנה מ-2016 בלי רישום מפלס = 70; ישן מלפני 2016 בלי רישום מפלס, לרוב משורטט על המדרכה = 40 (הערכה). בשביל שמשרת כיוון אחד, הכיוון השני נמדד כרכיבה עם התנועה: רחוב שקט 85, עומס בינוני 40, ציר עמוס 0, והשביל מקבל את הממוצע של שני הכיוונים. לפי שכבת השבילים העירונית: כיוון, מפלס, רוחב ושנת ביצוע.'},
 {k:'street',lens:'bike',w:0,label:'רחוב בלי שביל',tip:'רק במקטע בלי שביל, והציון כולו עד 65 (ברחוב שקט ודו-סטרי או בלי רכב עד 80): רחוב שקט ודו-סטרי 55, רחוב או שביל בלי רכב 55, רחוב חד-סטרי שקט 40, ואם נמדד: 55 כשאפשר לרכוב נגד הכיוון (3 מ׳ פנויים בין החונים), 45 גבולי (2.6–3 מ׳), 30 צר מדי, רחוב בינוני (יותר מ-3,000 כלי רכב ביום או 6+ אוטובוסים בשעה) 15, רחוב עמוס (יותר מ-6,000 כלי רכב ביום או 20+ אוטובוסים בשעה) = 0. ועוד עד 10 לפי הנוחות. רחוב שקט ודו-סטרי או רחוב בלי רכב מקבל עוד 15, עד 80 (20.12.2026). 100 כאן = 55 נקודות. חניה ברחוב: אין שכבה עירונית. היא נגזרת מהשכבות (נת״צ, שביל בכביש, רק״ל) או נמדדה בתצלום האוויר 2023 רק במקטעי בדיקה. רוחב המדרכה לא נמדד.'},
 {k:'net',lens:'bike',w:15,label:'רציפות הרשת',tip:'אורך רשת השבילים הרציפה שהמקטע מחובר אליה, בסולם לוגריתמי. הרשת הגדולה בעיר = 100, מקטע מבודד = 0.'},
 {k:'comf',lens:'bike',w:25,label:'נוחות',tip:'ממוצע של צל על המדרכות, חזיתות מסחריות וירוק לצד הרחוב (גן או חורשה עד 20 מ׳).'},
 {k:'freq',lens:'transit',w:29,label:'תדירות',tip:'ברחוב עם 30+ אוטובוסים בשעת שיא המשקל שלה יורד והמשקל של מהירות האוטובוס עולה. המרווח המשולב בשעת שיא בתחנה הטובה עד 400 מ׳ הליכה: אוטובוס, רכבת או רק״ל, לפי לוח הזמנים הרשמי. כל 5 דק׳ = 100, כל 30 דק׳ = 0.'},
 {k:'acc',lens:'transit',w:21,label:'תחנה מרכזית',tip:'הליכה לתחנת רכבת או רק״ל, או לתחנה עם 10+ אוטובוסים בשעת שיא. 400 מ׳ = 100, 800 מ׳ = 0.'},
 {k:'speed',lens:'transit',w:21,label:'מהירות האוטובוס',tip:'ברחוב עם 30+ אוטובוסים בשעת שיא המשקל שלה כפול מהרגיל, על חשבון התדירות. מהירות ממוצעת בפועל בבוקר, Open Bus 14–17.12.2026. 20 קמ״ש = 100, 8 קמ״ש = 0. רק ברחובות עם מספיק מדידות.'},
 {k:'pri',lens:'transit',w:12,label:'נת״צ',tip:'ברחוב עם 6+ אוטובוסים בשעת שיא: יש נת״צ = 100, אין = 0. ברחוב שקט יותר הרכיב לא נבדק.'},
 {k:'rapid',lens:'transit',w:17,label:'תחבורה מהירה',tip:'הליכה ברשת הרחובות לתחנת רכבת או רק״ל, לפי לוח הזמנים הרשמי (תקן ה-TOD של ITDP). עד 500 מ׳ = 100, 1,000 מ׳ ומעלה = 0. ב-2031 נכנסים גם הקו הסגול והירוק.'}];
const lensComps=k=>COMP.filter(c=>c.lens===k);
const LINEP=new Set((LZ.v44||{}).line||[]);/* parks drawn as a street: scored on walking and cycling alone (section 44) */
const u8f=s=>{const a=dec(s,Uint8Array),o=new Float32Array(a.length);for(let i=0;i<a.length;i++)o[i]=a[i]===255?NaN:a[i]/100;return o;};
const CF={},LS={};
{const CK={sw:'w_sw',wid:'w_wid',dest:'w_dest',cross:'w_cross',front:'w_front',shade:'w_shade',noise:'w_noise',path:'b_path',street:'b_street',net:'b_net',comf:'b_comf',freq:'t_freq',acc:'t_acc',speed:'t_speed',pri:'t_pri',xing:'w_xing',lot:'w_lot',rapid:'t_rapid'};
  for(const c of COMP)CF[c.k]=LZ[CK[c.k]]!=null?u8f(LZ[CK[c.k]]):new Float32Array(dec(LZ.walk,Uint8Array).length).fill(NaN);/* a component the data has not reached yet (sidewalk before section 38 ran) reads as not measured */for(const k of ['score','walk','bike','transit'])LS[k]=u8f(LZ[k]);}
/* the same lenses five years ahead: only what changes is swapped (bike: committed paths; transit: the Purple and Green lines) */
const LST={...LS},CFT={...CF},LSF={score:u8f(LZ.f_score),walk:LS.walk,bike:u8f(LZ.f_bike),transit:u8f(LZ.f_transit)},
  CFF={path:u8f(LZ.f_b_path),street:u8f(LZ.f_b_street),net:u8f(LZ.f_b_net),freq:u8f(LZ.f_t_freq),acc:u8f(LZ.f_t_acc),rapid:u8f(LZ.f_t_rapid)};
/* one threshold for "this street improves by 2031", used by the map, legend, toggle, tiles and ranking */
const DIMP=3;
function setFuture(on){/* the view with every proposal is a state of its own: a press on the year leaves it */if(S.scen)SCN.off(true);wipe();S.future=on?1:0;for(const k in LSF)LS[k]=on?LSF[k]:LST[k];if(typeof STRT!=='undefined')STRT.sync();for(const k in CFF)CF[k]=on?CFF[k]:CFT[k];if(!on)S.showDelta=false;
  if(S.ent&&(S.ent.t==='bnet'||S.ent.t==='bnw'))closeCard(true);
  EBK=on?EBIKE_F:EBIKE;BQK=on?LBQ_F:LBQ;BDK=on?LBDIRS_F:LBDIRS;for(const r of [...ROADS,S.prof])if(r){delete r._pl;delete r._pl0;delete r._agg;delete r._ill;delete r._rail;}if(S.prof&&drawerOpen())renderDrawer();
  computeScore();cityRef();recolor();updateLegend();$$('#yr button').forEach(b=>b.setAttribute('aria-pressed',(+b.dataset.y)===YK()));
  if($('#panel').dataset.tab==='area')renderPanel();if(S.ent&&S.ent.t==='road'&&S.prof)profileCard(S.prof);else if(S.ent&&S.ent.t==='seg')segmentCard(S.ent.e);else if(S.ent&&(S.ent.t==='station'||S.ent.t==='garden'||S.ent.t==='place'||S.ent.t==='point'))cardLens();updateHint();}
const SCORE=new Float32Array(M);
/* noise points on a lens (pipeline/noise_v27.py): 50 dB +10, 55-60 dB 0, 75 dB -30; cycling takes 0.75 of it */
const noisePts=(d,bike)=>(d<=50?10:d<55?(55-d)*2:d<=60?0:d<75?(60-d)*2:-30)*(bike?0.75:1);

const VSRC_T=['אומדן','לפי ספירות ברחוב','נספרו כאן'];
const vehTxt=e=>EVSRC[e]>2?'בלי רכב':'כ-'+nice(EVEH[e]*100)+' כלי רכב ביום ('+VSRC_T[EVSRC[e]]+')';
const CALM=[0.7,1,0.8,0.55,0.3,0.1,0];
const NOISE_DB=['אין נתון','עד '+LRI('55 dB'),LRI('55–60 dB'),LRI('60–65 dB'),LRI('65–70 dB'),LRI('70–75 dB'),'מעל '+LRI('75 dB')];
/* the map shows the open lens, or the combined score (street and surroundings, urban_v58.py) when none is open */
function computeComps(){computeScore();}
function computeScore(){const src=LS[S.lens||'score'];for(let e=0;e<M;e++){const v=src[e];SCORE[e]=v===v?v:0.5;}}
/* a change of lens or year sweeps across the map: the old picture is held above the new one and wiped away */
function wipe(){if(typeof calmUI!=='function'||calmUI()||!cv.width||document.hidden)return;mapEl.querySelectorAll('.wipe').forEach(x=>x.remove());const w=document.createElement('canvas');w.className='wipe';w.width=cv.width;w.height=cv.height;w.getContext('2d').drawImage(cv,0,0);cv.after(w);const f=()=>w.remove();w.onanimationend=f;setTimeout(f,1400);}
function setLens(k){wipe();WAYTO.forced=null;S.lens=S.lens===k?null:k;computeScore();recolor();updateLegend();if(typeof protoLensSync==='function')protoLensSync();}
const lensName=()=>S.lens?LENS[S.lens].label:'משולב';
/* scores are measured against fixed standards (0 poor, 100 good), so colours are absolute, not stretched across the city */
const scoreT=v=>clamp(v,0,1);
/* a sidewalk estimate is road parcel less carriageway: above 6 m it also counts verges and interchange land, so no number is given */
const swText=(v,pre)=>v>6?'מדרכה צרה מעל 6 מ׳: אי אפשר להעריך במדויק':(pre||'')+v.toFixed(1)+' מ׳ במדרכה הצרה (הערכה)';
function compText(k,e){const a=E[2*e],b=E[2*e+1];
  if(k==='dest')return fmtMin(LDEST[e]/10)+' בממוצע ל-7 הצרכים';
  if(k==='cross')return EPED[e]===1?'רחוב הולכי רגל':'בלוק של '+nice(LBLOCK[e])+' מ׳ בין מעברים'+(XOSMX&&XOSMX[e]?' (כולל '+(XOSMX[e]===1?'מעבר מסומן':XOSMX[e]+' מעברים מסומנים')+' לפי OSM ותצלום אוויר)':' (הערכה)');
  if(k==='front')return (LACT[e]/10).toFixed(1)+' עסקים פעילים ל-100 מ׳';
  if(k==='shade')return SH[e]+'% מהמקטע בצל עצים';
  if(k==='noise')return LRI(ENDB[e]+' dB')+' על המדרכה · '+vehTxt(e);
  if(k==='path'){if(!EBK[e])return 'אין שביל';const q=BQK[e];return (S.future&&FYEAR[e]?'חדש · '+(FYEAR[e]===1?'בביצוע':FYEAR[e])+' · ':'')+(BDK[e]===2?'שני כיוונים':'כיוון אחד בשביל, השני עם התנועה ולפי עומס הרחוב')+' · '+(q>=10?'ברמת הכביש':q>=7?'על המדרכה או חדש בלי רישום מפלס':'ישן, לרוב משורטט על המדרכה');}
  if(k==='street')return EBK[e]?'יש שביל':EPED[e]===1?'בלי רכב':(ETYPE[e]&8)?'רחוב חד-סטרי'+(CFW&&CFW[e]>0&&CFW[e]<4?' · נגד הכיוון: '+['','אפשרי','גבולי','צר מדי'][CFW[e]]:''):'דו-סטרי · '+vehTxt(e)+(EBUSP[e]/2>=6?' · '+Math.round(EBUSP[e]/2)+' אוטובוסים בשעה':'');
  if(k==='net'){const v=CF.net[e];return v>=0.9?'מחובר לרשת השבילים הגדולה':v>=0.4?'מחובר לרשת בינונית':v>0?'רשת קטנה ומקוטעת':'רחוק מכל שביל';}
  if(k==='comf')return 'צל '+SH[e]+'% · '+(LACT[e]/10).toFixed(1)+' עסקים ל-100 מ׳';
  if(k==='freq'){const v=CF.freq[e];if(!(v>0))return 'פחות מאוטובוס כל 20 דק׳ בשעת שיא';const h=30-25*v;return 'אוטובוס או רכבת כל '+(h<=5.01?'5':h.toFixed(h%1?1:0))+' דק׳ לכל היותר בשעת שיא';}
  if(k==='sw')return !LSWD||LSWD[e]===255?'לא נמדד':LSWD[e]===254||EPED[e]===1?'רחוב בלי רכב':swText(LSWD[e]/10);
  if(k==='wid')return EPED[e]===1?'רחוב בלי רכב':LCORR[e]?LCORR[e]+' מ׳ בין חזיתות הבניינים (הערכה)':'לא נמדד';
  if(k==='acc'){const d=(S.future?FMAJ:LMAJ)[e];return d>=65000?'אין תחנה מרכזית בטווח הליכה':d<=40?'תחנה מרכזית ממש כאן':nice(d)+' מ׳ לתחנה מרכזית';}
  if(k==='speed')return obOK(e)?OBV[e]+' קמ״ש בפועל בבוקר':'אין מספיק מדידות';
  if(k==='pri')return EBUSP[e]/2<6?'לא נבדק: פחות מ-6 אוטובוסים בשעה':EBL[e]?'יש נת״צ':'אין נת״צ ('+Math.round(EBUSP[e]/2)+' אוטובוסים בשעה)';
  if(k==='xing'){if(EPED[e]===1)return 'רחוב בלי רכב';const v=CF.xing[e];return (v===v&&v<0.3?'קשה לחצות · ':'')+(LLANES[e]?(Math.round(LLANES[e]/10)===1?'נתיב אחד':Math.round(LLANES[e]/10)+' נתיבים')+' לחצות (OSM, קהילתי) · ':LCORR[e]?LCORR[e]+' מ׳ · ':'')+vehTxt(e)+' · בלוק של '+nice(LBLOCK[e])+' מ׳'+xingMore(e);}
function xingMore(e){let t='';
  if(XMED&&XMED[e]>0&&XMED[e]<255)t+=' · אי באמצע, כ-'+Math.round(XMED[e]/4)+' מ׳: חוצים בשני שלבים (OSM, קהילתי)';
  if(XBAR&&XBAR[e])t+=' · '+(XBAR[e]&1?'גדר במפרדה':'מעקה לאורך המדרכה')+' (OSM)';
  if(XSPD&&XSPD[e]<255)t+=' · '+XSPD[e]+' קמ״ש מותר';
  const a=XANY?XANY[e]:NaN;if(a===a)t+=a>=0.67?' · אפשר לחצות גם בלי מעבר':a<0.2?' · חוצים רק במעבר':'';
  return t;}
  if(k==='lot')return LLOT[e]?LLOT[e]+'% מהבלוק לצד חניון לא מקורה':'אין חניון פתוח לצד הבלוק';
  if(k==='rapid'){const d=(S.future?FRAILM:LRAILM)[e],ot=d>500?BORDER.nearer(EMX[e],EMY[e],d):null;if(ot)return(d>=65000?'אין תחנה בתוך העיר בטווח הליכה':nice(d)+' מ׳ הליכה לתחנה הקרובה בתוך העיר')+'. תחנת '+ot.n+', מעבר לגבול: כ-'+nice(ot.d)+' מ׳ בקו אוויר';return d>=65000?'אין תחנת רכבת או רק״ל בטווח הליכה':d<=40?'תחנת רכבת או רק״ל ממש כאן':nice(d)+' מ׳ הליכה לתחנת רכבת או רק״ל';}
  return '';}
const colScore=v=>colRG(scoreT(v));

/* ---------- modes ---------- */


/* ---------- key destinations: an icon per function (24×24 stroke paths, used on the map and in the panel) ---------- */
const DICON={
 port:{l:'נמל',d:'M12 2.6a1.6 1.6 0 1 1 0 3.2a1.6 1.6 0 1 1 0-3.2M12 5.8V20M8 9h8M5 13.5c0 3.8 3.2 6.5 7 6.5s7-2.7 7-6.5'},
 historic:{l:'אתר היסטורי',d:'M9 21V9.5l3-4.5 3 4.5V21M6.5 21h11M11 13h2M11 16.5h2'},
 market:{l:'שוק',d:'M4 9.5 6 5h12l2 4.5M4 9.5h16M5.5 9.5V19h13V9.5M10 19v-5h4v5'},
 walk:{l:'מדרחוב',d:'M13 3.2a1.6 1.6 0 1 1 0 3.2a1.6 1.6 0 1 1 0-3.2M12 8.5l-2 5 2.5 2.5V21M12 8.5l3 3.5h3M10 13.5 8 21'},
 shop:{l:'קניות',d:'M5.5 8h13l-1 12.5h-11zM9 8V6.5a3 3 0 0 1 6 0V8'},
 square:{l:'כיכר',d:'M12 4v6M9 7.5c1.2-2 4.8-2 6 0M5 14h14l-1.5 5h-11z'},
 culture:{l:'תרבות ומוזיאונים',d:'M3.5 9.5 12 4.5l8.5 5M5 9.5h14M6.5 9.5V18M10.2 9.5V18M13.8 9.5V18M17.5 9.5V18M4 20.5h16'},
 park:{l:'פארק',d:'M12 21v-7M7 9.5a5 5 0 1 0 10 0a5 5 0 1 0-10 0'},
 beach:{l:'חוף',d:'M3 19.5c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0M12 7v9M5 10a7 7 0 0 1 14 0z'},
 uni:{l:'אוניברסיטה',d:'M2.5 9.5 12 5.5l9.5 4-9.5 4zM6.5 11.5v4c3 2 8 2 11 0v-4M21.5 9.5v5'},
 hospital:{l:'בית חולים',d:'M4.5 4.5h15v15h-15zM12 8v8M8 12h8'},
 gov:{l:'מוסד ציבורי',d:'M6 21V3.5M6 4h11l-2.2 3.5L17 11H6'},
 relig:{l:'מבנה דת',d:'M12 2.5v4M10 4.5h4M6 21v-9l6-4.5 6 4.5v9zM10 21v-4.5h4V21'},
 art:{l:'פסל או אנדרטה',d:'M7 21h10M9 21v-3h6v3M12 18v-4M8.5 9.5a3.5 3.5 0 0 1 7 0a3.5 3.5 0 0 1-7 0M12 6v-2'},
 train:{l:'רכבת ישראל',d:'M7.5 3h9a2.5 2.5 0 0 1 2.5 2.5V14a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V5.5A2.5 2.5 0 0 1 7.5 3zM5 10h14M8.5 13.6h.01M15.5 13.6h.01M8.5 17l-2 4M15.5 17l2 4'},
 tram:{l:'רכבת קלה',d:'M8 6.5h8a3 3 0 0 1 3 3V15a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9.5a3 3 0 0 1 3-3zM5 12h14M9 3h6M12 3v3.5M8.5 17l-2 4M15.5 17l2 4'},
 stadium:{l:'אצטדיון והיכל ספורט',d:'M3 12c0-3.3 4-6 9-6s9 2.7 9 6-4 6-9 6-9-2.7-9-6zM7.5 12c0-1.6 2-2.8 4.5-2.8s4.5 1.2 4.5 2.8-2 2.8-4.5 2.8-4.5-1.2-4.5-2.8z'}};
function destCat(n){if(/נמל/.test(n))return 'port';if(/שוק/.test(n))return 'market';if(/מדרחוב/.test(n))return 'walk';if(/חוף/.test(n))return 'beach';if(/אצטדיון|מנורה/.test(n))return 'stadium';if(/אוניברסיט/.test(n))return 'uni';
  if(/פארק|^גן |גני יהושע/.test(n))return 'park';if(/סנטר|עזריאלי|שרונה/.test(n))return 'shop';if(/^כיכר/.test(n))return 'square';if(/מוזיאון|היכל התרבות|תערוכה|דלל/.test(n))return 'culture';return 'historic';}
/* the word for a place's kind. The city's layer has one kind for universities and colleges */
const kindOf=(k,n)=>k==='uni'&&!/אוניברסיט/.test(n)?'מכללה':DICON[k].l;
const DPATH={};for(const k in DICON)DPATH[k]=new Path2D(DICON[k].d);
const dIconSVG=k=>'<svg class="di" viewBox="0 0 24 24" aria-hidden="true"><path d="'+DICON[k].d+'"/></svg>';

/* places: one ink symbol to a kind, no hue of its own (colour belongs to the score) */
const PCATS=[
 {k:'food',label:'מכולות וסופרים',src:'P',d:'M4 9.5h16l-1.6 9.5H5.6zM8.5 9.5l3-5M15.5 9.5l-3-5'},{k:'cafe',label:'קפה ומסעדות',src:'P',d:'M5 9h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10h1.4a2.4 2.4 0 0 1 0 4.8H16M8.5 3.5V6M12 3.5V6'},{k:'pharmacy',label:'בתי מרקחת',src:'P',d:'M12 5v14M5 12h14'},
 {k:'clinic',label:'קופות חולים',src:'P',d:'M12 19.5C5 14.5 4 11 4.6 8.6 5.4 5.6 9.6 5 12 8.6c2.4-3.6 6.6-3 7.4 0 .6 2.4-.4 5.9-7.4 10.9z'},{k:'kinder',label:'גני ילדים',src:'P',d:'M5 13h6v6H5zM13 13h6v6h-6zM9 5h6v6H9z'},{k:'school_all',label:'בתי ספר',src:'L',d:'M12 7c-2-1.6-5-1.8-8-1.5V18c3-.3 6 0 8 1.5 2-1.5 5-1.8 8-1.5V5.5C17 5.2 14 5.4 12 7zM12 7v12.5'},
 {k:'playground',label:'גני משחקים',src:'L',d:'M5 20 8 4h8l3 16M10 4v8.5M14 4v8.5M9 12.5h6'},{k:'fountain',label:'ברזיות',src:'L',d:'M12 4c3.5 4.4 5.5 7.2 5.5 9.8a5.5 5.5 0 0 1-11 0C6.5 11.2 8.5 8.4 12 4z'},{k:'culture',label:'מוסדות תרבות',src:'L',d:'M3.5 9.5 12 4.5l8.5 5M5 9.5h14M6.5 9.5V18M10.2 9.5V18M13.8 9.5V18M17.5 9.5V18M4 20.5h16'},
 {k:'shelter',label:'מקלטים',src:'P',d:'M12 4l7 2.5V12c0 4-3 6.6-7 8-4-1.4-7-4-7-8V6.5z'},{k:'dest',label:'יעדים מרכזיים',src:'M'}].map(p=>({...p,col:'#121212'}));
const poiIcon=p=>'<svg class="pi" viewBox="0 0 24 24" aria-hidden="true"><path d="'+p.d+'"/></svg>';
function poiMark(c,x,y,r,p,strong){dot(c,x,y,r,strong?'#121212':'#fff','#121212',1.2);if(r<6||!p.d)return;if(!p.p2)p.p2=new Path2D(p.d);const k=r*1.25/24;c.save();c.translate(x-12*k,y-12*k);c.scale(k,k);c.strokeStyle=strong?'#fff':'#121212';c.lineWidth=1.9;c.lineCap='round';c.lineJoin='round';c.stroke(p.p2);c.restore();}
const PC=Object.fromEntries(PCATS.map(c=>[c.k,c]));
const DCAT=DEST.map(o=>destCat(o.n));
function poiSet(k){const c=PC[k];if(c.src==='P'){const p=P[k];return{xy:p.xy,n:p.n,a:p.a,g:p.g};}if(c.src==='M')return DESTSET;const l=LYR[k];return{xy:l.xy,n:l.n||[],sp:l.sp,splist:l.splist};}
const PITCH=7140;

