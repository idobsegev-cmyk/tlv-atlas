"""v3 indicators: pedestrian streets per edge, bus departures within 300 m walk, open-air parking, car-access, accessibility, weekend buses."""
import json, math, base64, sys, collections
import numpy as np, shapely
from shapely.geometry import shape, LineString, MultiLineString, Polygon, MultiPolygon
from scipy.spatial import cKDTree
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import dijkstra
sys.path.insert(0,"scripts"); from linematch import match_lines_to_edges
LON0,LAT0=34.7818,32.0853; KX=111320.0*math.cos(math.radians(LAT0)); KY=110574.0
PT=lambda c: np.c_[(c[:,0]-LON0)*KX,(c[:,1]-LAT0)*KY]
L=lambda n: json.load(open(f"raw/{n}.geojson"))["features"]
b64=lambda a: base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
dec=lambda s,t: np.frombuffer(base64.b64decode(s),dtype=t)
core=json.load(open("out_core.json")); NXY=dec(core["nodes"],np.float32).reshape(-1,2).astype(float); N=len(NXY)
E=dec(core["edges"],np.int32).reshape(-1,2); EW=dec(core["ew"],np.float32).astype(float); M=len(E)
A,B=NXY[E[:,0]],NXY[E[:,1]]
G=csr_matrix((np.r_[EW,EW],(np.r_[E[:,0],E[:,1]],np.r_[E[:,1],E[:,0]])),shape=(N,N))
ntree=cKDTree(NXY)
def xy_of(f):
    g=shape(f["geometry"]); c=g.representative_point() if g.geom_type!="Point" else g
    return (c.x-LON0)*KX,(c.y-LAT0)*KY
out={}
# ---- pedestrian streets (659): 1 = full closure, 2 = partial (by sign)
full,part=[],[]
for f in L("walk_streets"):
    if not f["geometry"]: continue
    g=shape(f["geometry"]); parts=list(g.geoms) if g.geom_type.startswith("Multi") else [g]
    for ln in parts: (full if f["properties"].get("t_sug")=="סגירה מלאה" else part).append(PT(np.asarray(ln.coords)[:,:2]))
hf,_,_=match_lines_to_edges(full,A,B,perp=9.0); hp,_,_=match_lines_to_edges(part,A,B,perp=9.0)
ped=np.zeros(M,np.uint8); ped[hp]=2; ped[hf]=1
out["edge_ped"]=b64(ped); print("ped edges full km",round(EW[ped==1].sum()/1000,1),"partial km",round(EW[ped==2].sum()/1000,1))
# ---- bus departures within 300 m walk (peak hour avg 7-9, from GTFS stops)
gt=json.load(open("out_gtfs.json"))["stops"]
sxy=dec(gt["xy"],np.int16).reshape(-1,2).astype(float); spk=np.array(gt["peak"],float)/2
d,sn=ntree.query(sxy); ok=(d<=60)&(spk>0)
src=sn[ok]; off=d[ok]; val=spk[ok]; busdep=np.zeros(N)
for i in range(0,len(src),300):
    D=dijkstra(G,indices=src[i:i+300],limit=300.0)
    D+=off[i:i+300,None]
    busdep+=((D<=300)*val[i:i+300,None]).sum(0)
out["node_busdep"]=b64(np.minimum(np.round(busdep),65535).astype(np.uint16))
print("busdep pct",np.percentile(busdep,[10,25,50,75,90]))
# ---- licensed parking lots (556): kind 0 = not covered (8.6ב), 1 = covered/underground (8.6ז)
lots=[]
for f in L("publots"):
    p=f["properties"]; x,y=xy_of(f); ds=p.get("description") or ""
    kind=1 if ds.startswith("8.6 ז") else 0
    sub="open" if "בשטח פתוח" in ds else ("paid" if "בתשלום" in ds else "")
    lots.append({"x":round(x),"y":round(y),"k":kind,"sub":sub,"a":round(p.get("lot_area") or 0),"v":int(p.get("num_vehicles") or 0),"n":(p.get("name") or "").strip()})
out["lots"]=lots
op=np.array([[o["x"],o["y"],o["a"]] for o in lots if o["k"]==0],float)
ot=cKDTree(op[:,:2]); surf=np.zeros(N)
for i,nb in enumerate(ot.query_ball_point(NXY,200)): surf[i]=op[nb,2].sum() if nb else 0
out["node_surf"]=b64(np.minimum(np.round(surf/10),65535).astype(np.uint16))
print("open lots",len(op),"area m2",op[:,2].sum(),"nodes with open lot within 200m %",round((surf>0).mean()*100,1))
# ---- public parking spaces within 400 m (Ahuzot/resident lots 488 + licensed lots with stated capacity)
more=json.load(open("out_more.json")); ah=more["park_ahuzot"]
pp=np.array([[o["x"],o["y"],o["v"]] for o in ah if o["v"]]+[[o["x"],o["y"],o["v"]] for o in lots if o["v"]],float)
pt_=cKDTree(pp[:,:2]); spaces=np.zeros(N)
for i,nb in enumerate(pt_.query_ball_point(NXY,400)): spaces[i]=pp[nb,2].sum() if nb else 0
out["node_pspaces"]=b64(np.minimum(np.round(spaces),65535).astype(np.uint16))
print("spaces within 400 pct",np.percentile(spaces,[10,50,90]))
# ---- signalized junctions
out["signals"]=b64(np.round(np.array([xy_of(f) for f in L("signals") if f["properties"].get("sw_pail")==1 and not f["properties"].get("sw_ir_acheret")])).astype(np.int16).ravel())
# ---- accessibility
acc={}
acc["toilets"]=[{"x":round(x),"y":round(y),"d":int(p.get("nehim_ms_taim") or 0),"t":(p.get("t_negishut") or "").strip(),"m":(p.get("mekum") or "").strip(),"h":(p.get("shout_pticha") or "").strip()} for f in L("toilets") for p in [f["properties"]] for x,y in [xy_of(f)]]
acc["play"]=[{"x":round(x),"y":round(y),"n":(p.get("shem_atar") or "").strip()} for f in L("playgrounds_acc") for p in [f["properties"]] if p.get("negishut")==1 for x,y in [xy_of(f)]]
acc["parks"]=[{"x":round(x),"y":round(y),"n":(p.get("shem_gan_tazuga") or p.get("shem_gan") or "").strip(),"a":round(p.get("ms_area") or 0)} for f in L("green_areas") for p in [f["properties"]] if p.get("sw_nagish")==1 and f["geometry"] for x,y in [xy_of(f)]]
acc["beaches"]=[{"x":round(x),"y":round(y),"n":p["beach_name"].strip(),"t":(p.get("accessibility_desc") or "").strip()} for f in L("beaches") for p in [f["properties"]] for x,y in [xy_of(f)]]
acc["lots_disabled"]=sum(int(f["properties"].get("num_disabled") or 0) for f in json.load(open("raw/publots.geojson"))["features"]) if "num_disabled" in L("publots")[0]["properties"] else None
out["acc"]=acc
print({k:len(v) if isinstance(v,list) else v for k,v in acc.items()})
# ---- weekend buses ("נעים בסופ״ש")
wl=[]
for f in L("weekend_lines"):
    p=f["properties"]; g=shape(f["geometry"]); parts=list(g.geoms) if g.geom_type.startswith("Multi") else [g]
    segs=[np.round(np.asarray(LineString(PT(np.asarray(ln.coords)[:,:2])).simplify(6).coords)).astype(int).ravel().tolist() for ln in parts]
    wl.append({"l":p.get("Line"),"n":(p.get("Name") or "").strip(),"c":"#"+(p.get("route_color") or "666666"),"s":segs})
ws=[{"x":round(x),"y":round(y),"n":(p.get("Name") or "").strip(),"l":p.get("Line"),"code":p.get("stop_code")} for f in L("weekend_stops") for p in [f["properties"]] for x,y in [xy_of(f)]]
out["weekend"]={"lines":wl,"stops":ws}
json.dump(out,open("out_v3.json","w"),ensure_ascii=False,separators=(",",":"))
import os; print("size",os.path.getsize("out_v3.json"))
