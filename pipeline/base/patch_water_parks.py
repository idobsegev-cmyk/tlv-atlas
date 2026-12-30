"""Patch the live (served) atlas with water and the missing parks — on top of patch_served.py's edits, which are already live.
Usage: python3 scripts/patch_water_parks.py SRC_DIR DST_DIR   (SRC = the live files, conn.json included; run from /home/claude/tlv)
Copies SRC to DST, puts out_conn.json (with water, parks, muza; scripts/water_parks.py) in as conn.json and edits app.js."""
import sys, os, shutil, json
SRC, DST = sys.argv[1], sys.argv[2]
os.makedirs(DST, exist_ok=True)
for f in os.listdir(SRC):
    if f != "single.html": shutil.copy(os.path.join(SRC, f), os.path.join(DST, f))
shutil.copy("out_conn.json", os.path.join(DST, "conn.json"))
js = open(os.path.join(SRC, "app.js"), encoding="utf-8").read()
def sub(s, old, new, tag):
    n = s.count(old); assert n == 1, (tag, n); return s.replace(old, new)
assert "drawWater" not in js, "already patched"

BLOCK = r"""/* ---------- water and parks the green layer misses (scripts/water_parks.py, conn.json) ----------
   water: the municipal streams layer (504) — the Yarkon, the Yarkon and Ayalon channel, the Yarkon lake — in the sea's colour.
   parks: land-use parcels typed public open space or park (layer 514) that the green layer (551) misses, kept where most of the
   parcel is park on Google Maps (a check, not a tracing), and the western garden of MUZA; they join the green fill. ---------- */
{const CJ=J('d-conn');BL.water=CJ.water?polys(CJ.water):null;
  if(CJ.parks){const P2=polys(CJ.parks),G0=BL.green;const cnt=new Uint16Array(G0.n+P2.n);cnt.set(G0.cnt);cnt.set(P2.cnt,G0.n);
    const xy=new Int16Array(G0.xy.length+P2.xy.length);xy.set(G0.xy);xy.set(P2.xy,G0.xy.length);const st=new Int32Array(cnt.length+1);
    for(let i=0;i<cnt.length;i++)st[i+1]=st[i]+cnt[i]*2;BL.green={cnt,xy,ex:null,st,n:cnt.length};}
  if(CJ.muza)GARDENS.push(CJ.muza);}
const WATER_EDGE='#b9cfdc';
function drawWater(c){const L=BL.water;if(!L)return;c.beginPath();trace(c,L,null,true,null,false);c.fillStyle=TOK.sea;c.fill('evenodd');c.strokeStyle=WATER_EDGE;c.lineWidth=0.8;c.stroke();}
"""
js = sub(js, "/* cards: hit testing, card shell and helpers, every entity card */", BLOCK + "/* cards: hit testing, card shell and helpers, every entity card */", "block")
# map: water above the green, under the streets
js = sub(js, "drawConnGardens(c);\n  c.beginPath();for(let i=0;i<BL.roads.n;i++)", "drawConnGardens(c);drawWater(c);\n  c.beginPath();for(let i=0;i<BL.roads.n;i++)", "scene")
# the walking-catchment mini map in place cards
js = sub(js, "c.closePath();}c.fill();\n  c.lineCap='round';const bands=",
         "c.closePath();}c.fill();\n  if(BL.water){const W_=BL.water;c.fillStyle=TOK.sea;c.beginPath();for(let i=0;i<W_.n;i++){const a=W_.st[i];c.moveTo(X(W_.xy[a]),Y(W_.xy[a+1]));for(let k=a+2;k<W_.st[i+1];k+=2)c.lineTo(X(W_.xy[k]),Y(W_.xy[k+1]));c.closePath();}c.fill('evenodd');}\n  c.lineCap='round';const bands=", "mini map")
# the street illustration
js = sub(js, "gp+=poly(BL.green,i);}h+='<path d=\"'+gp+'\" fill=\"'+cGreen+'\"/>';",
         "gp+=poly(BL.green,i);}h+='<path d=\"'+gp+'\" fill=\"'+cGreen+'\"/>';\n    if(BL.water){let wp='';for(let i=0;i<BL.water.n;i++)wp+=poly(BL.water,i);h+='<path d=\"'+wp+'\" fill=\"'+TOK.sea+'\" fill-rule=\"evenodd\"/>';}", "illustration")
# MUZA: its own card text and opening hours on hover
js = sub(js, "function gardenCard(i){const g=GARDENS[i];S.ent={t:'garden',i};bump();",
         "function gardenCard(i){const g=GARDENS[i];S.ent={t:'garden',i};bump();\n  if(g.muza){walkPlaceCard(g.n,esc(g.t)+' · '+esc(g.hrs),'#2f7d4f',g.x,g.y,g.tiles,g.src);return;}", "garden card")
js = sub(js, "return[g.n,g.t+' · '+nice(g.a)+' מ״ר'+(cn?", "return[g.n,g.t+' · '+nice(g.a)+' מ״ר'+(g.hrs?' · '+g.hrs:'')+(cn?", "garden hover")
# method: one line on what the base map draws
js = sub(js, "<b>חוליה חסרה</b> היא רק מקטע בלי שביל שמחבר בין שני שבילים נפרדים.</li>'+",
         "<b>חוליה חסרה</b> היא רק מקטע בלי שביל שמחבר בין שני שבילים נפרדים.</li>'+\n   '<li><b>מפת הבסיס:</b> כחול: הים, הירקון, תעלת האילון ואגם הירקון, לפי שכבת הנחלים העירונית. ירוק: שכבת השטחים הירוקים והגנים הציבוריים, ועוד מגרשים שייעודם בשכבת ייעודי הקרקע שטח ציבורי פתוח או פארק ושרובם (60% ומעלה) מסומנים כפארק בגוגל מפות, ובוסתן מוז״א. גוגל שימש לבדיקה בלבד, לא לשרטוט. האגם של פארק דרום (בגין) לא מסומן: אין לו קו מתאר בשכבה עירונית.</li>'+", "method")
open(os.path.join(DST, "app.js"), "w", encoding="utf-8").write(js)

# single file for the Desktop: inline fonts, data and app.js (same recipe as patch_served.py)
html = open(os.path.join(DST, "index.html"), encoding="utf-8").read()
import re
def fill(h, k):
    data = open(os.path.join(DST, k + ".json"), encoding="utf-8").read().replace("</", "<\\/")
    tag = f'<script type="application/json" id="d-{k}"></script>'
    assert h.count(tag) == 1, k
    return h.replace(tag, f'<script type="application/json" id="d-{k}">{data}</script>')
keys = re.findall(r'id="d-([a-z0-9]+)"></script>', html)
single = html
for k in keys: single = fill(single, k)
css = open(os.path.join(DST, "fonts.css"), encoding="utf-8").read()
single = re.sub(r'<link[^>]+fonts\.css[^>]*>', lambda m: "<style>" + css + "</style>", single, count=1)
j = single.index("<script>(async()=>{const el=document.querySelector('#loading div:last-child');"); k = single.index("</script>", j) + 9
single = single[:j] + "<script>" + js.replace("</script", "<\\/script") + "</script>" + single[k:]
open(os.path.join(DST, "single.html"), "w", encoding="utf-8").write(single)
print("ok", len(js), "| single", round(os.path.getsize(os.path.join(DST, "single.html")) / 1e6, 1), "MB | data keys", keys)
