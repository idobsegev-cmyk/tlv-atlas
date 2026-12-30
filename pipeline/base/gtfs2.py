"""Bus/rail route geometries + stop->route index for the transit view (MOT GTFS feed 17.12.2026, Tuesday 22.12.2026)."""
import json, math, base64, sys, time, collections, re
import numpy as np, pandas as pd
from shapely.geometry import LineString, box
t0=time.time()
def log(*a): print(f"[{time.time()-t0:5.1f}s]",*a,file=sys.stderr,flush=True)
DAY,DOW=20261222,"tuesday"; LON0,LAT0=34.7818,32.0853
KX=111320.0*math.cos(math.radians(LAT0)); KY=110574.0; G="gtfs/"
b64=lambda a: base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
dec=lambda s,t: np.frombuffer(base64.b64decode(s),dtype=t)
core=json.load(open("out_core.json")); NXY=dec(core["nodes"],np.float32).reshape(-1,2).astype(float)
x0,y0=NXY.min(0)-300; x1,y1=NXY.max(0)+300; BOX=box(x0,y0,x1,y1)
cal=pd.read_csv(G+"calendar.txt",encoding="utf-8-sig")
active=set(cal[(cal[DOW]==1)&(cal.start_date<=DAY)&(cal.end_date>=DAY)].service_id)
routes=pd.read_csv(G+"routes.txt",encoding="utf-8-sig",usecols=["route_id","agency_id","route_short_name","route_long_name","route_type"])
agency=pd.read_csv(G+"agency.txt",encoding="utf-8-sig",usecols=["agency_id","agency_name"])
routes=routes.merge(agency,on="agency_id",how="left")
trips=pd.read_csv(G+"trips.txt",encoding="utf-8-sig",usecols=["route_id","service_id","trip_id","shape_id"])
trips=trips[trips.service_id.isin(active)].merge(routes,on="route_id")
stops=pd.read_csv(G+"stops.txt",encoding="utf-8-sig",usecols=["stop_id","stop_code","stop_name","stop_lat","stop_lon","location_type"])
stops["x"]=(stops.stop_lon-LON0)*KX; stops["y"]=(stops.stop_lat-LAT0)*KY
st_in=stops[(stops.x>x0)&(stops.x<x1)&(stops.y>y0)&(stops.y<y1)].copy()
keep_trips=set(trips.trip_id); keep_stops=set(st_in.stop_id); parts=[]
for ch in pd.read_csv(G+"stop_times.txt",encoding="utf-8-sig",usecols=["trip_id","arrival_time","stop_id"],chunksize=4_000_000,dtype={"trip_id":str,"arrival_time":str}):
    ch=ch[ch.stop_id.isin(keep_stops)]; ch=ch[ch.trip_id.isin(keep_trips)]; parts.append(ch)
stt=pd.concat(parts); log("stop_times",len(stt))
stt["h"]=stt.arrival_time.str.slice(0,2).astype(int)
stt=stt.merge(trips[["trip_id","route_id","route_type"]],on="trip_id")
PEAK=(stt.h>=7)&(stt.h<9)
# routes serving bbox
rt_day=stt.groupby("route_id").trip_id.nunique()
rt_peak=stt[PEAK].groupby("route_id").trip_id.nunique()
R=routes[routes.route_id.isin(rt_day.index)].copy()
R["day"]=R.route_id.map(rt_day).astype(int); R["peak"]=R.route_id.map(rt_peak).fillna(0).astype(int)
shp=trips[trips.route_id.isin(R.route_id)].groupby("route_id").shape_id.agg(lambda s:(s.dropna().value_counts().index[0] if s.notna().any() else None))
R["shape_id"]=R.route_id.map(shp)
R=R[R.route_type.isin([0,2,3])].sort_values(["route_type","peak"],ascending=[True,False]).reset_index(drop=True)
log("routes",len(R),R.route_type.value_counts().to_dict())
need=set(R.shape_id.dropna()); sp=[]
for ch in pd.read_csv(G+"shapes.txt",encoding="utf-8-sig",chunksize=5_000_000):
    sp.append(ch[ch.shape_id.isin(need)])
sp=pd.concat(sp).sort_values(["shape_id","shape_pt_sequence"]); shapes={}
for sid,df in sp.groupby("shape_id",sort=False):
    P=np.c_[(df.shape_pt_lon.values-LON0)*KX,(df.shape_pt_lat.values-LAT0)*KY]
    if len(P)<2: continue
    g=LineString(P).intersection(BOX)
    if g.is_empty: continue
    gs=list(g.geoms) if hasattr(g,"geoms") else [g]
    out=[]
    for ln in gs:
        if ln.geom_type!="LineString" or ln.length<30: continue
        c=np.round(np.asarray(ln.simplify(6).coords)).astype(np.int16); out.append(c)
    shapes[sid]=out
log("shapes",len(shapes))
def dest(ln):
    s=str(ln).split("<->"); d=s[-1] if len(s)>1 else s[0]; d=re.sub(r"-\d+#?$","",d).strip(); d=re.sub(r"#$","",d).strip()
    parts=d.split("-"); return (parts[0].strip()+(" · "+parts[-1].strip() if len(parts)>1 and parts[-1].strip()!="תל אביב יפו" else "")) if parts else d
cnt=[];xy=[];rinfo=[]
for r in R.itertuples():
    segs=shapes.get(r.shape_id,[])
    if not segs: continue
    rinfo.append({"s":str(r.route_short_name),"d":dest(r.route_long_name),"a":str(r.agency_name),"t":int(r.route_type),"day":int(r.day),"pk":int(r.peak),"np":len(segs),"id":str(r.route_id)})
    for c in segs: cnt.append(len(c)); xy.append(c.ravel())
xy=np.concatenate(xy); log("route pts",len(xy)//2,"routes kept",len(rinfo))
ridx={o["id"]:i for i,o in enumerate(rinfo)}
# per stop route lists (bus only, location_type 0 with service)
bus=stt[stt.route_type==3]
day_s=bus.groupby("stop_id").trip_id.nunique(); peak_s=bus[PEAK.loc[bus.index]].groupby("stop_id").trip_id.nunique()
rl=bus.groupby("stop_id").route_id.apply(lambda s: sorted({ridx[str(r)] for r in set(s) if str(r) in ridx}, key=lambda i:-rinfo[i]["pk"]))
sel=st_in[st_in.stop_id.isin(day_s.index)&(st_in.location_type==0)].copy()
sel["day"]=sel.stop_id.map(day_s).astype(int); sel["peak"]=sel.stop_id.map(peak_s).fillna(0).astype(int)
ri_off=[0]; ri=[]
for sid in sel.stop_id:
    l=rl.get(sid,[]); ri.extend(l); ri_off.append(len(ri))
for o in rinfo: del o["id"]
out={"routes":rinfo,"cnt":b64(np.array(cnt,np.uint16)),"xy":b64(xy.astype(np.int16)),
     "stops":{"xy":b64(np.round(sel[["x","y"]].values).astype(np.int16).ravel()),"n":sel.stop_name.str.strip().tolist(),"code":sel.stop_code.astype(int).tolist(),
              "day":sel.day.tolist(),"peak":sel.peak.tolist(),"ri_off":b64(np.array(ri_off,np.uint32)),"ri":b64(np.array(ri,np.uint16))}}
json.dump(out,open("out_routes.json","w"),ensure_ascii=False,separators=(",",":"))
import os; log("done",os.path.getsize("out_routes.json"),"stops",len(sel))
