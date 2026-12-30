"""Section 27: the current noise measure in the UI. Exact, asserted replacements on the live files.
usage: python3 scripts/patch_noise27.py /home/claude/patched3 /home/claude/patched4 /tmp/l27.json"""
import sys, os, shutil
SRC, DST, LENS = sys.argv[1:4]
os.makedirs(DST, exist_ok=True)
for f in os.listdir(SRC):
    if f != "single.html": shutil.copy(os.path.join(SRC, f), os.path.join(DST, f))
shutil.copy(LENS, os.path.join(DST, "lens.json"))
p = os.path.join(DST, "app.js"); s = open(p, encoding="utf-8").read()
def r(o, n, c=1):
    global s
    k = s.count(o); assert k == c, (k, o[:110]); s = s.replace(o, n)
# ---- data: dB on the sidewalk, vehicles a day and their source; the six classes are read from the dB
r("const ENOISE=dec(X.edge_noise,Uint8Array),EBIKE=", """/* section 27: daytime noise on the sidewalk (dB), vehicles a day (hundreds) and where the traffic figure comes from: 2 counted here, 1 counted on the street, 0 estimate, 3 no cars */
const ENDB=dec(LZ.noise_db,Uint8Array),EVEH=dec(LZ.veh,Uint16Array),EVSRC=dec(LZ.veh_src,Uint8Array);
const ENOISE=Uint8Array.from(ENDB,d=>d<=55?1:d<=60?2:d<=65?3:d<=70?4:d<=75?5:6),EBIKE=""")
r("const STALE=LZ.stale?dec(LZ.stale,Uint8Array):new Uint8Array(0);\n", "")
r("/* section 23: edges of a street renovated after the noise map (2005-07 traffic): noise is left out there */\n", "")
# ---- components
for k, a, b in (("cross", 10, "10.5"), ("shade", 10, "10.5"), ("wid", 10, "10.5"), ("lot", 10, "10.5")): r("{k:'%s',lens:'walk',w:%d," % (k, a), "{k:'%s',lens:'walk',w:%s," % (k, b))
r("{k:'front',lens:'walk',w:15,", "{k:'front',lens:'walk',w:16,")
i = s.index(" {k:'noise',lens:'walk',w:3,"); j = s.index("\n", i)
SRC_T = "רעש התנועה על המדרכה ביום (6:00–20:00). מחושב מספירות תנועה של משרד התחבורה 2015–2026, ממודל שנלמד מהן לרחובות בלי ספירה, ומחסימה של בניינים, כולל נתיבי איילון ובלי רכבות. "
NEW = " {k:'noise',lens:'walk',w:0,pts:[10,-30],label:'שקט',tip:'" + SRC_T + "לא נכנס לממוצע: מוסיף או מוריד נקודות מציון ההליכה. 50 dB ומטה: עוד 10. 55–60 dB: בלי שינוי. מ-60 dB יורדות 2 נקודות על כל dB, עד 30 ב-75 dB. 50 ו-55 dB הם ספי המטרד של ארגון הבריאות העולמי (1999).'},"
s = s[:i] + NEW + s[j:]
r("רעש התחבורה (60 dB = 100, 70 dB = 0) ומרווח", "כמות הרכב (עד 8,000 ביום = 100, 16,000 ומעלה = 0; ספי הניתוק של המדריך הבריטי DMRB) ומרווח")
r("רחוב בינוני (65–70 dB או 6+ אוטובוסים בשעה) 15, כביש ראשי, 20+ אוטובוסים בשעה או 70+ dB = 0.", "רחוב בינוני (יותר מ-3,000 כלי רכב ביום או 6+ אוטובוסים בשעה) 15, רחוב עמוס (יותר מ-6,000 כלי רכב ביום או 20+ אוטובוסים בשעה) = 0.")
r("tip:'ממוצע של צל על המדרכות, חזיתות מסחריות, ירוק לצד הרחוב (גן או חורשה עד 20 מ׳), ושקט במשקל נמוך.'},", "tip:'ממוצע של צל על המדרכות, חזיתות מסחריות וירוק לצד הרחוב (גן או חורשה עד 20 מ׳).'},\n {k:'bnoise',lens:'bike',w:0,pts:[7.5,-22.5],label:'שקט',tip:'" + SRC_T + "לא נכנס לממוצע: מוסיף או מוריד נקודות מציון האופניים, שלושה רבעים מהמשקל שבהליכה: 50 dB ומטה עוד 7.5, 55–60 dB בלי שינוי, 75 dB ומעלה פחות 22.5. ברחוב בלי שביל התקרה (65, או 80 ברחוב שקט) נשארת.'},")
r("shade:'w_shade',noise:'w_noise',", "shade:'w_shade',noise:'w_noise',bnoise:'w_noise',")
r("const SCORE=new Float32Array(M);\n", """const SCORE=new Float32Array(M);
/* noise points on a lens (pipeline/noise_v27.py): 50 dB +10, 55-60 dB 0, 75 dB -30; cycling takes 0.75 of it */
const noisePts=(d,k)=>(d<=50?10:d<55?(55-d)*2:d<=60?0:d<75?(60-d)*2:-30)*(k==='bnoise'?0.75:1);
const ptsTxt=v=>{const q=Math.round(v);return q?LRI((q>0?'+':'−')+Math.abs(q))+' נק׳':'בלי שינוי בציון';};
const VSRC_T=['אומדן','לפי ספירות ברחוב','נספרו כאן'];
const vehTxt=e=>EVSRC[e]>2?'בלי רכב':'כ-'+nice(EVEH[e]*100)+' כלי רכב ביום ('+VSRC_T[EVSRC[e]]+')';
""")
# ---- texts of a stretch
i = s.index("  if(k==='noise'){if(STALE[e])"); j = s.index("\n", i)
s = s[:i] + "  if(k==='noise'||k==='bnoise')return LRI(ENDB[e]+' dB')+' · '+ptsTxt(noisePts(ENDB[e],k))+(k==='noise'?' · '+(EPED[e]===1?'רחוב הולכי רגל':vehTxt(e)):'');" + s[j:]
r("'דו-סטרי · '+NOISE_DB[ENOISE[e]]+(EBUSP[e]/2>=6", "'דו-סטרי · '+vehTxt(e)+(EBUSP[e]/2>=6")
r("+' עסקים ל-100 מ׳ · '+NOISE_DB[ENOISE[e]];", "+' עסקים ל-100 מ׳';")
r("(LCORR[e]?LCORR[e]+' מ׳ · ':'')+NOISE_DB[ENOISE[e]]+' · בלוק של '", "(LCORR[e]?LCORR[e]+' מ׳ · ':'')+vehTxt(e)+' · בלוק של '")
r("kv([['רעש תחבורה',NOISE_DB[ENOISE[e]]],", "kv([['רעש תנועה על המדרכה',LRI(ENDB[e]+' dB')],['תנועה',vehTxt(e)],")
# ---- a whole street
r("  if(k==='noise')return Math.round(shareE(ed,e=>ENOISE[e]>=5&&EPED[e]!==1))+'% מהרחוב מעל '+LRI('70 dB');", "  if(k==='noise'||k==='bnoise')return LRI(Math.round(meanE(ed,e=>ENDB[e]))+' dB')+' בממוצע · '+ptsTxt(meanE(ed,e=>noisePts(ENDB[e],k)));")
r("c.label+(c.w?' <small class=\"w\">'+c.w+'</small>':'')+(v0!=null", "c.label+(c.w?' <small class=\"w\">'+c.w+'</small>':c.pts?' <small class=\"w\">±</small>':'')+(v0!=null")
r("c.label+(c.w?' <small class=\"w\">'+c.w+'</small>':'')+(S.future", "c.label+(c.w?' <small class=\"w\">'+c.w+'</small>':c.pts?' <small class=\"w\">±</small>':'')+(S.future")
r("  else if(k==='noise'){const dist=", "  else if(k==='noise'||k==='bnoise'){const cr=ed.filter(e=>EVSRC[e]<3),vv=cr.length?meanE(cr,e=>EVEH[e]*100):0,ct=q=>Math.round(shareE(cr,e=>EVSRC[e]===q));const dist=")
r("    h=lbl('אורך הרחוב לפי עוצמת רעש התחבורה')+", "    h=tiles([[LRI(Math.round(meanE(ed,e=>ENDB[e]))+' dB'),'על המדרכה, ביום'],[ptsTxt(meanE(ed,e=>noisePts(ENDB[e],k))),k==='noise'?'לציון ההליכה':'לציון האופניים'],[vv?nice(Math.round(vv/100)*100):'0','כלי רכב ביום',!cr.length?'רחוב בלי רכב':ct(2)+ct(1)>=50?'לפי ספירות של משרד התחבורה':'אומדן, בלי ספירה ברוב הרחוב']])+'<div style=\"height:14px\"></div>'+lbl('אורך הרחוב לפי עוצמת הרעש')+")
r("<p class=\"note\">לפי מפת רעש התחבורה העירונית בגובה 4 מ׳.</p>", "<p class=\"note\">חישוב, לא מדידה במיקרופון. טעות אופיינית: כ-1 dB ליד ספירה, ועד 3 dB ברחוב קטן בלי ספירה.</p>")
# ---- legends, sources, methods
r("<b data-tip=\"מפת רעש התחבורה העירונית בגובה 4 מ׳, שמשקפת את עוצמת התנועה\">תנועת רכב (רעש תחבורה)</b>", "<b data-tip=\"רעש התנועה המחושב על המדרכה ביום, לפי ספירות תנועה 2015–2026\">תנועת רכב (רעש על המדרכה)</b>")
r("' מתוך 100, לפי מפת הרעש')", "' מתוך 100, לפי מפת הרעש הישנה')")
r("חופות עצים, שבילי אופניים, רעש, רחובות הולכי רגל); GTFS משרד התחבורה;", "חופות עצים, שבילי אופניים, רחובות הולכי רגל); משרד התחבורה (ספירות תנועה, GTFS);")
r("שבילי אופניים, נת״צים, מפת רעש, חניונים,", "שבילי אופניים, נת״צים, חניונים,")
r("<li>Open Bus של הסדנא לידע ציבורי: מיקומי", "<li>ספירות תנועה מזדמנות של משרד התחבורה, מאגר data.gov.il, עודכן 5.5.2026: 1,601 מקטעי רחוב עם ספירה מ-2015 ואילך. ספירות נתיבי איילון 2021.</li><li>Open Bus של הסדנא לידע ציבורי: מיקומי")
r("ממוצע של רוחב החתך, הרעש והמרווח בין רמזורים", "ממוצע של רוחב החתך, כמות הרכב והמרווח בין רמזורים")
r("c.label+' ('+(c.w||'בלי שביל: עד 65, ורחוב שקט עד 80')+')'", "c.label+' ('+(c.w||(c.pts?'אחרי הממוצע: '+LRI('+'+c.pts[0])+' עד '+LRI('−'+-c.pts[1]):'בלי שביל: עד 65, ורחוב שקט עד 80'))+')'")
r("   '<li>רכיב שלא נמדד במקטע", """   '<li><b>רעש:</b> מפת הרעש העירונית (תנועה של 2005–07) הוחלפה. התנועה בכל רחוב באה מספירות של משרד התחבורה, וברחוב בלי ספירה ממודל שנלמד מהן: אוטובוסים, זרימה משוערת ברשת, כיוון הרחוב, אורך ורוחב. ממנה מחושב הרעש על המדרכה לפי השיטה האירופית CNOSSOS-EU, עם חסימה של בניינים. במבחן על אזורים שהוסתרו מהמודל הטעות הממוצעת היא 1 dB מול חישוב מאותן ספירות. זה לא מבחן מול מיקרופון: אין מדידות רעש פתוחות ומכוילות בתל אביב. ברחוב קטן בלי ספירה הטעות יכולה להגיע ל-3 dB. לא נכללים רעש מסעדות, בנייה, מטוסים ורכבות.</li>'+
   '<li><b>עומס הרחוב</b> (חצייה ואופניים) נקבע לפי כלי רכב ביום. ברחוב בלי ספירה הסיווג הקודם נשאר, אלא אם האומדן סותר אותו ביותר מהטעות שלו: פי 1.5 כשיש ספירה באותו רחוב, פי 2 כשאין.</li>'+
   '<li>רכיב שלא נמדד במקטע""")
r("רחוב בלי רכב מקבל לפחות 80, ושביל", "רחוב בלי רכב מקבל לפחות 80 לפני נקודות הרעש, ושביל", 2)
assert "STALE" not in s
open(p, "w", encoding="utf-8").write(s)
print("ok", len(s))
