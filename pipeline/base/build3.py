import base64, os, sys, shutil
F="fonts/node_modules/@fontsource"
HEB="U+0307-0308, U+0590-05FF, U+200C-2010, U+20AA, U+25CC, U+FB1D-FB4F"
LAT="U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"
css=[]
def face(fam,path,w,rng):
    b=base64.b64encode(open(path,"rb").read()).decode()
    css.append(f"@font-face{{font-family:'{fam}';font-style:normal;font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{b}) format('woff2');unicode-range:{rng}}}")
for w in (500,700,800,900):
    face("Frank Ruhl Libre",f"{F}/frank-ruhl-libre/files/frank-ruhl-libre-hebrew-{w}-normal.woff2",w,HEB)
    face("Frank Ruhl Libre",f"{F}/frank-ruhl-libre/files/frank-ruhl-libre-latin-{w}-normal.woff2",w,LAT)
for w in (400,500,600,700):
    face("IBM Plex Sans Hebrew",f"{F}/ibm-plex-sans-hebrew/files/ibm-plex-sans-hebrew-hebrew-{w}-normal.woff2",w,HEB)
    face("IBM Plex Sans Hebrew",f"{F}/ibm-plex-sans-hebrew/files/ibm-plex-sans-hebrew-latin-{w}-normal.woff2",w,LAT)
t=open("web/template.html").read()
parts=[m.strip()+".js" for m in open("web/modules.txt") if m.strip()]
js="(function(){\n"+"\n".join(open("web/src/"+p).read() for p in parts)+"\n})();"
files={"core":"out_core.json","base":"out_base.json","shade":"out_shade.json","extra":"out_extra.json","more":"out_more.json","v3":"out_v3.json","routes":"out_routes.json","obus":"out_obus.json","lbl":"out_lbl.json","lens":"out_lens.json","int":"out_int.json","ctx":"out_ctx.json","fut":"out_fut.json","net":"out_net.json","conn":"out_conn.json"}
files={k:v for k,v in files.items() if os.path.exists(v)}
mode=sys.argv[1] if len(sys.argv)>1 else "single"
os.makedirs("dist3",exist_ok=True); os.makedirs("dist3_art",exist_ok=True)
if mode=="single":
    data="\n".join(f'<script type="application/json" id="d-{k}">'+open(v).read().replace("</","<\\/")+'</script>' for k,v in files.items())
    out=t.replace("/*__FONTS__*/","\n".join(css)).replace("<!--__FONTLINK__-->","").replace("<!--__DATA__-->",data).replace("/*__JS__*/",js)
    open("dist3/index.html","w").write(out); print("single",len(out.encode()))
else:
    data="\n".join(f'<script type="application/json" id="d-{k}"></script>' for k in files)
    loader="(async()=>{const el=document.querySelector('#loading div:last-child');const ks="+str(list(files))+";let bytes=0;try{const txt=await Promise.all(ks.map(k=>fetch(k+'.json').then(r=>r.text()).then(x=>{bytes+=x.length;el.textContent='טוען נתונים עירוניים… '+(bytes/1048576).toFixed(1)+' MB';return x;})));ks.forEach((k,i)=>{document.getElementById('d-'+k).textContent=txt[i];});const s=document.createElement('script');s.src='app.js';document.body.appendChild(s);}catch(e){el.textContent='טעינת הנתונים נכשלה. רעננו את הדף.';}})();"
    out=t.replace("/*__FONTS__*/","").replace("<!--__FONTLINK__-->",'<link rel="stylesheet" href="fonts.css">').replace("<!--__DATA__-->",data).replace("/*__JS__*/",loader)
    for f in os.listdir("dist3_art"): os.remove("dist3_art/"+f)
    open("dist3_art/index.html","w").write(out); open("dist3_art/app.js","w").write(js); open("dist3_art/fonts.css","w").write("\n".join(css))
    for k,v in files.items(): shutil.copy(v,f"dist3_art/{k}.json")
    print("art", {f:os.path.getsize("dist3_art/"+f) for f in os.listdir("dist3_art")})
