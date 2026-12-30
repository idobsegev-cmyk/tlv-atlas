"""Port this workspace's additions onto the version of the atlas that is live (another session's build, 20.12.2026).
The live artifact has no module sources here, only its built files; every edit below is an exact, asserted replacement in them.

  served/  — the live files (list_files + read_file of version 1797800265-7fb6)
  patched/ — the files to publish; patched/single.html — the one-file copy for the Desktop

Edits: (1) terms — מקטע for a piece of street, מקטע שביל, חוליה חסרה only for a connecting piece, "הצורך הרחוק ביותר";
(2) walking connectors — out_conn.json (scripts/connectors.py) as conn.json, a faint green edge under walking-only edges and a
slightly deeper green for gardens that connect streets, inside the walking and cycling lenses, one quiet legend line, a "קיצור הליכה"
tile on the garden card. usage: python3 scripts/patch_served.py /home/claude/served /home/claude/patched"""
import sys, os, re, json, shutil

SRC, DST = sys.argv[1], sys.argv[2]
os.makedirs(DST, exist_ok=True)
for f in os.listdir(SRC): shutil.copy(os.path.join(SRC, f), os.path.join(DST, f))
shutil.copy("out_conn.json", os.path.join(DST, "conn.json"))
rd = lambda f: open(os.path.join(DST, f), encoding="utf-8").read()
def wr(f, s): open(os.path.join(DST, f), "w", encoding="utf-8").write(s)
def sub(s, o, n, cnt=1, tag=""):
    c = s.count(o)
    assert c == cnt, f"{tag}: expected {cnt}, found {c}: {o[:90]}"
    return s.replace(o, n)

# ---------- (1) terms ----------
TOK = re.compile(r'(?<![א-ת])([ובלמהשכ]*)קטע(ים|י|ו|ה)?(?![א-ת])')
def sweep(s):
    n = 0
    def f(m):
        nonlocal n
        pre = m.group(1)
        if pre.endswith("מ"): return m.group(0)   # already מקטע (with or without a prefix)
        n += 1; return pre + "מקטע" + (m.group(2) or "")
    return TOK.sub(f, s), n

js = rd("app.js"); html = rd("index.html")
js, n1 = sweep(js); html, n2 = sweep(html)
print("terms: קטע → מקטע in app.js", n1, "and index.html", n2)
js = sub(js, "החוליה החלשה כאן: <b>'+CAT[w[0][0]].label+'</b>, הרחוק ביותר עבור '+Math.round(w[0][1]/pt*100)+'% מהתושבים.",
         "הצורך הרחוק ביותר כאן: <b>'+CAT[w[0][0]].label+'</b>, עבור '+Math.round(w[0][1]/pt*100)+'% מהתושבים.", tag="worst need")
html = sub(html, 'content:"החוליה החלשה"', 'content:"הרחוק ביותר"', tag="badge")
js = sub(js, "'השלמות קצרות שיחברו מקטעי שביל נפרדים'", "'מקטעים בלי שביל, עד 800 מ׳, שיחברו בין שני שבילים נפרדים'", tag="toggle 1")
js = sub(js, "'השלמות קצרות שיחברו מקטעי שביל נפרדים, מדורגות לפי כמה שביל יצטרף לרשת'",
         "'מקטעים בלי שביל, עד 800 מ׳, שיחברו בין שני שבילים נפרדים, מדורגים לפי כמה שביל יצטרף לרשת'", tag="toggle 2")
js = sub(js, "<li><b>חוליות חסרות בשבילי האופניים:</b> הדרך הקצרה (עד 800 מ׳) בין מקטעי שביל נפרדים, מדורגת לפי כמה שביל מצטרף לרשת על כל מטר של השלמה.</li>",
         "<li><b>חוליות חסרות באופניים:</b> מקטע בלי שביל, עד 800 מ׳, שמחבר בין שני שבילים נפרדים. מדורגות לפי כמה שביל מצטרף לרשת על כל מטר שנסלל.</li>", tag="method links")
js = sub(js, "השאר מתחלק ל-'+(INT.bike_comps-1)+' מקטעים נפרדים.", "השאר מתחלק ל-'+(INT.bike_comps-1)+' מקטעי שביל נפרדים.", tag="comps")
js = sub(js, "'מחבר שני מקטעים שעדיין לא מחוברים לרשת הרציפה.'", "'מחבר שני מקטעי שביל שעדיין לא מחוברים לרשת הרציפה.'", tag="cand 1")
js = sub(js, "'מחבר מקטע מבודד לרשת השבילים הרציפה של העיר.'", "'מחבר מקטע שביל מבודד לרשת השבילים הרציפה של העיר.'", tag="cand 2")
js = sub(js, "   LENSES.map(l=>'<li><b>'+l.label+':</b> '",
         "   '<li><b>מונחים:</b> <b>מקטע</b> הוא חלק קצר של רחוב, בדרך כלל פחות מ-20 מ׳; בגרף לאורך רחוב כל פס הוא 50 מ׳. <b>שביל</b> הוא שביל אופניים לפי השכבה העירונית, ו<b>מקטע שביל</b> הוא שביל, או כמה שבילים שנוגעים זה בזה, שלא מחובר לשאר הרשת. מקטע רחוב בלי שביל מסומן \"אין שביל\". <b>חוליה חסרה</b> היא רק מקטע בלי שביל שמחבר בין שני שבילים נפרדים.</li>'+\n   LENSES.map(l=>'<li><b>'+l.label+':</b> '", tag="glossary")
for f in ("int.json", "net.json"):
    s = rd(f); k = s.count("קטע ללא שם") - s.count("מקטע ללא שם")
    s = s.replace("מקטע ללא שם", "\0").replace("קטע ללא שם", "מקטע ללא שם").replace("\0", "מקטע ללא שם"); wr(f, s); print(f, "unnamed pieces renamed:", k)

# ---------- (2) walking connectors ----------
CONN_JS = r"""/* ---------- walking connectors: paths, stairs, plazas and car-free streets, and gardens that shorten a walk between streets ----------
   For someone on foot a path is a street, only quieter and greener. Part of the walking and cycling lenses, not a layer of its own:
   walking-only edges get a faint green edge and connecting gardens (scripts/connectors.py, conn.json) a slightly deeper green; in the
   cycling lens only the gardens a bike path runs through. One quiet line in the legend. */
const CONN=J('d-conn').gardens,CONN_RULE=J('d-conn').rule;
const WALKONLY=dec(J('d-conn').walkonly,Uint8Array);
for(const g of CONN){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const r of g.r)for(let k=0;k<r.length;k+=2){x0=Math.min(x0,r[k]);x1=Math.max(x1,r[k]);y0=Math.min(y0,r[k+1]);y1=Math.max(y1,r[k+1]);}g.bb=[x0,y0,x1,y1];}
const GCONN=new Map();CONN.forEach((g,i)=>{if(g.gi>=0)GCONN.set(g.gi,i);});
const CONN_FILL='#d9e5cc',WALK_HALO='rgba(60,140,85,.22)';
const connWalk=()=>!S.origin&&(S.mode==='walk'||(S.lens==='walk'&&(S.mode==='score'||S.mode==='shade')));
const connBike=()=>!S.origin&&!connWalk()&&(S.mode==='bike'||(S.lens==='bike'&&S.mode==='score'));
const connOn=()=>connWalk()||connBike();
function drawConnGardens(c){if(!connOn())return;const bike=connBike();const[X0,Y0,X1,Y1]=viewRect(20/V.s);c.beginPath();let n=0;
  for(const g of CONN){if(bike&&!g.bike)continue;if(g.bb[2]<X0||g.bb[0]>X1||g.bb[3]<Y0||g.bb[1]>Y1)continue;n++;
    for(const r of g.r){c.moveTo(sx(r[0]),sy(r[1]));for(let k=2;k<r.length;k+=2)c.lineTo(sx(r[k]),sy(r[k+1]));c.closePath();}}
  if(!n)return;c.fillStyle=CONN_FILL;c.fill();}
function drawWalkHalo(c,lw){if(!connWalk())return;strokeEdges(c,e=>WALKONLY[e]===1,WALK_HALO,lw+Math.min(3.5,Math.max(1.5,V.s*6)));}
function connLegend(){if(!connOn())return '';
  return '<div class="lg-t" style="display:block;font-size:12px" data-tip="'+esc(connTip())+'">'+(connBike()?'ירוק עדין: גינה ששביל אופניים עובר בה ומחבר רחובות':'ירוק עדין: שבילים, רחובות בלי רכב וגינות שמקצרות הליכה')+'</div>';}
function connTip(){const R=CONN_RULE;return 'גן, גינה או חורשה ציבוריים ('+nice(R.min_area)+' מ״ר ומעלה) שהליכה דרכם בין שני רחובות קצרה לפחות ב-'+R.min_save+' מ׳ מהדרך מסביב ברחובות, ולפחות פי '+R.min_ratio+'. גדרות ושעות פתיחה לא מופיעים בשום שכבה פתוחה, ולכן גינה שננעלת בלילה נספרת.';}
function connText(i){const g=CONN[GCONN.get(i)];if(!g)return null;const pair=g.s[0]&&g.s[1]&&g.s[0]!==g.s[1]?'בין '+g.s[0]+' ל'+g.s[1]:g.s[0]||g.s[1]?'ליד '+(g.s[0]||g.s[1]):'';
  return{save:g.save,line:(pair?pair+': ':'')+nice(g.d)+' מ׳ דרך הגינה, '+(g.net>=2000?'יותר מ-2 ק״מ':nice(g.net)+' מ׳')+' מסביב ברחובות'+(g.bike?'. שביל אופניים עובר בגינה.':'.')};}
"""
js = sub(js, "/* cards: hit testing, card shell and helpers, every entity card */", CONN_JS + "/* cards: hit testing, card shell and helpers, every entity card */", tag="conn block")
js = sub(js, "trace(c,BL.green,null,true,'fill');c.fill();", "trace(c,BL.green,null,true,'fill');c.fill();\n  drawConnGardens(c);", tag="garden hook")
js = sub(js, "  const[X0,Y0,X1,Y1]=viewRect(40/V.s);\n  if(muted){strokeEdges(c,()=>true,MUTED,Math.max(0.8,lw*0.7));}",
         "  const[X0,Y0,X1,Y1]=viewRect(40/V.s);\n  drawWalkHalo(c,lw);\n  if(muted){strokeEdges(c,()=>true,MUTED,Math.max(0.8,lw*0.7));}", tag="halo hook")
js = sub(js, "L.innerHTML=h;L.style.display=h?'block':'none';}", "h+=connLegend();\n  L.innerHTML=h;L.style.display=h?'block':'none';}", tag="legend")
js = sub(js, "if(t==='garden'){const g=GARDENS[i];return[g.n,g.t+' · '+nice(g.a)+' מ״ר · לחצו לפרטים'];}",
         "if(t==='garden'){const g=GARDENS[i],cn=connOn()&&connText(i);return[g.n,g.t+' · '+nice(g.a)+' מ״ר'+(cn?' · מקצרת הליכה ב-'+nice(cn.save)+' מ׳':'')+' · לחצו לפרטים'];}", tag="garden hover")
js = sub(js, "  walkPlaceCard(g.n,esc(g.t),'#2f7d4f',g.x,g.y,[[nice(g.a),'מ״ר','שטח הגינה לפי השכבה העירונית'+(g.acc?'. מסומנת כנגישה.':'')]],",
         "  const cn=connText(i);walkPlaceCard(g.n,esc(g.t),'#2f7d4f',g.x,g.y,[[nice(g.a),'מ״ר','שטח הגינה לפי השכבה העירונית'+(g.acc?'. מסומנת כנגישה.':'')]].concat(cn?[[nice(cn.save)+' מ׳','קיצור הליכה',cn.line+' '+connTip()]]:[]),", tag="garden card")
js = sub(js, "window.__T={", "window.__T={flyTo,gardenCard,GARDENS,", tag="test hook")
html = sub(html, '<script type="application/json" id="d-net"></script>', '<script type="application/json" id="d-net"></script><script type="application/json" id="d-conn"></script>', tag="data tag")
html = sub(html, "'fut', 'net'];", "'fut', 'net', 'conn'];", tag="loader keys")
wr("app.js", js); wr("index.html", html)

# ---------- one-file copy ----------
s = html
s = sub(s, '<link rel="stylesheet" href="fonts.css">', "<style>" + rd("fonts.css") + "</style>", tag="single fonts")
for k in re.findall(r'<script type="application/json" id="d-(\w+)"></script>', s):
    s = s.replace(f'<script type="application/json" id="d-{k}"></script>', f'<script type="application/json" id="d-{k}">' + rd(k + ".json").replace("</", "<\\/") + "</script>")
j = s.index("<script>(async()=>{const el=document.querySelector('#loading div:last-child');"); k = s.index("</script>", j) + 9
s = s[:j] + "<script>" + js.replace("</script", "<\\/script") + "</script>" + s[k:]
open(os.path.join(DST, "single.html"), "w", encoding="utf-8").write(s)
print("patched:", DST, "| single", round(len(s.encode()) / 1e6, 1), "MB")
