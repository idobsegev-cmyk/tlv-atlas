"""Detail layers for the zoom-aware label engine: street-name anchors, named gardens, tree-canopy crowns (as circles)."""
import json, math, base64, collections, numpy as np, shapely
from shapely.geometry import shape
from scipy.spatial import cKDTree
LON0,LAT0=34.7818,32.0853;KX=111320.0*math.cos(math.radians(LAT0));KY=110574.0
b64=lambda a: base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
dec=lambda s,t: np.frombuffer(base64.b64decode(s),dtype=t)
core=json.load(open("out_core.json"))
NXY=dec(core["nodes"],np.float32).reshape(-1,2).astype(float);E=dec(core["edges"],np.int32).reshape(-1,2);EW=dec(core["ew"],np.float32).astype(float)
ES=dec(core["e_street"],np.uint16);SN=core["snames"]
out={}
# ---- street-name anchors along each street's chains
SID=[];AX=[];AY=[];AA=[];SL=[]
slen=collections.defaultdict(float)
for e in range(len(E)): slen[int(ES[e])]+=EW[e]
by=collections.defaultdict(list)
for e in range(len(E)): by[int(ES[e])].append(e)
for sid,ees in by.items():
    nm=SN[sid]
    if not nm or nm.isdigit() or nm=="0" or slen[sid]<80: continue
    adj=collections.defaultdict(list)
    for e in ees: a,b=int(E[e,0]),int(E[e,1]);adj[a].append((b,e));adj[b].append((a,e))
    used=set()
    starts=[n for n in adj if len(adj[n])!=2]+list(adj.keys())
    for s0 in starts:
        for nb,e0 in adj[s0]:
            if e0 in used: continue
            chain=[s0];cur=s0;e=e0;nxt=nb
            while True:
                used.add(e);chain.append(nxt)
                if len(adj[nxt])!=2: break
                (n1,e1),(n2,e2)=adj[nxt]
                ne,nn_=(e2,n2) if e1==e else (e1,n1)
                if ne in used: break
                e=ne;cur=nxt;nxt=nn_
            P=NXY[chain];seg=np.hypot(*np.diff(P,axis=0).T);cum=np.r_[0,np.cumsum(seg)];L=cum[-1]
            if L<60: continue
            pos=[L/2] if L<320 else list(np.arange(160,L-80,320))
            for q in pos:
                def at(t):
                    t=min(max(t,0),L);k=min(np.searchsorted(cum,t)-1,len(P)-2);k=max(k,0);u=(t-cum[k])/max(seg[k],1e-6);return P[k]+(P[k+1]-P[k])*u
                p0=at(q);pa=at(q-35);pb=at(q+35);ang=math.degrees(math.atan2(pb[1]-pa[1],pb[0]-pa[0]))
                if ang>90: ang-=180
                if ang<-90: ang+=180
                SID.append(sid);AX.append(p0[0]);AY.append(p0[1]);AA.append(round(ang/2));SL.append(min(65535,round(slen[sid])))
out["st_anchor"]={"sid":b64(np.array(SID,np.uint16)),"xy":b64(np.round(np.c_[AX,AY]).astype(np.int16).ravel()),"ang":b64(np.array(AA,np.int8)),"slen":b64(np.array(SL,np.uint16))}
print("street anchors",len(SID))
# ---- named gardens (parts with the same name within 300 m merged)
KEEP={"גן","גינה","חורשה","מגרש משחקים","מגרש משחקים בחורשה"}
parts=collections.defaultdict(list)
for f in json.load(open("raw/green_areas.geojson"))["features"]:
    p=f["properties"];t=(p.get("shem_gan_tazuga") or "").strip();nm=(p.get("shem_gan") or "").strip()
    if t not in KEEP or not nm or not f["geometry"]: continue
    g=shape(f["geometry"])
    if g.is_empty: continue
    c=g.representative_point();parts[nm].append(((c.x-LON0)*KX,(c.y-LAT0)*KY,float(p.get("ms_area") or 0),t,int(p.get("sw_nagish") or 0)))
G=[]
for nm,ps in parts.items():
    ps=sorted(ps,key=lambda q:-q[2]);groups=[]
    for q in ps:
        for gr in groups:
            if math.hypot(gr[0][0]-q[0],gr[0][1]-q[1])<300: gr.append(q);break
        else: groups.append([q])
    for gr in groups:
        a=sum(q[2] for q in gr)
        if a<300: continue
        G.append({"x":round(gr[0][0]),"y":round(gr[0][1]),"n":nm,"a":round(a),"t":gr[0][3],"acc":int(any(q[4] for q in gr))})
out["gardens"]=G;print("gardens",len(G),"over 1 dunam",sum(1 for g in G if g["a"]>=1000))
# ---- tree canopy crowns as equal-area circles, bucketed by 250 m cells for culling
geoms=shapely.from_geojson([json.dumps(f["geometry"]) for f in json.load(open("raw/canopy.geojson"))["features"] if f["geometry"]])
c=shapely.centroid(geoms);cx=(shapely.get_x(c)-LON0)*KX;cy=(shapely.get_y(c)-LAT0)*KY
# area in m2: project roughly
area=shapely.area(geoms)*KX*KY;r=np.sqrt(np.maximum(area,1)/math.pi)
ok=np.isfinite(cx)&(r>=0.8)
cx,cy,r=cx[ok],cy[ok],np.minimum(r[ok],120)
CELL=250;gx=np.floor(cx/CELL).astype(int);gy=np.floor(cy/CELL).astype(int)
x0,y0=gx.min(),gy.min();nx=gx.max()-x0+1;ny=gy.max()-y0+1;cid=(gy-y0)*nx+(gx-x0)
o=np.argsort(cid,kind="stable");cid=cid[o];cx,cy,r=cx[o],cy[o],r[o]
start=np.searchsorted(cid,np.arange(nx*ny+1))
out["canopy"]={"xy":b64(np.round(np.c_[cx,cy]).astype(np.int16).ravel()),"r":b64(np.clip(np.round(r*2),1,255).astype(np.uint8)),"cell":CELL,"x0":int(x0),"y0":int(y0),"nx":int(nx),"ny":int(ny),"start":b64(start.astype(np.uint32))}
print("canopy crowns",len(r),"cells",nx*ny)
# ---- named places (municipal place-names layer) with an icon category; destinations already on the map are skipped
import re
dest=json.load(open("out_more.json"))["dest"]
CATS=[("stadium",r"אצטדיון|היכל ספורט|היכל הספורט|מרכז ספורט|בריכ|קאנטרי"),("hospital",r"בית חולים|בי\"ח|מרכז רפואי|איכילוב|אסותא|הדסה"),("uni",r"אוניברסיט|מכללה|טכניון|סמינר"),("culture",r"מוזיאון|תיאטרון|תאטרון|היכל התרבות|אופרה|מרכז גולדה|סינמטק|ספרי|גלריה|בית אריאלה|צוותא|קאמרי|הבימה|גשר|מרכז סוזן"),
      ("shop",r"קניון|סנטר|מרקט|עזריאלי"),("gov",r"עיריי|הקריה|משרד|בית משפט|לשכ|רשות"),("relig",r"בית כנסת|כנסיי|מסגד|כנסיה"),("port",r"נמל|מרינה|מגדלור"),("park",r"פארק|גן |גני |חורש"),("square",r"כיכר|ככר")]
PL=[]
for q in json.load(open("raw/places.json")):
    nm=q["shem"].strip();x=(q["lon"]-LON0)*KX;y=(q["lat"]-LAT0)*KY
    if any(math.hypot(d["x"]-x,d["y"]-y)<250 for d in dest): continue
    cat=next((k for k,rx in CATS if re.search(rx,nm)),None)
    if cat in (None,"park","square"): continue
    if re.search(r"תחנת רכבת|תחנה מרכזית|צומת|מחלף|גשר |עלמין|עתידים|כיכר|פארק|חולון|^רמת גן",nm): continue
    PL.append({"x":round(x),"y":round(y),"n":nm,"c":cat})
out["places"]=PL;print("places",len(PL),collections.Counter(p["c"] for p in PL))
json.dump(out,open("out_lbl.json","w"),ensure_ascii=False,separators=(",",":"))
import os;print("size",os.path.getsize("out_lbl.json"))
