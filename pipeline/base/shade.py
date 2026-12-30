import json, math, base64, numpy as np, shapely, sys, time
from shapely import STRtree
t0=time.time()
LON0, LAT0 = 34.7818, 32.0853
KX = 111320.0 * math.cos(math.radians(LAT0)); KY = 110574.0
core=json.load(open("out_core.json"))
dec=lambda s,t: np.frombuffer(base64.b64decode(s),dtype=t)
nxy=dec(core["nodes"],np.float32).reshape(-1,2).astype(np.float64); E=dec(core["edges"],np.int32).reshape(-1,2); EW=dec(core["ew"],np.float32)
feats=json.load(open("raw/canopy.geojson"))["features"]
geoms=shapely.from_geojson([json.dumps(f["geometry"]) for f in feats if f["geometry"]])
geoms=shapely.transform(geoms, lambda c: np.c_[(c[:,0]-LON0)*KX,(c[:,1]-LAT0)*KY])
geoms=geoms[~shapely.is_empty(geoms)]
geoms=shapely.make_valid(geoms)
tree=STRtree(geoms)
print("canopy polys",len(geoms),"area km2",shapely.area(geoms).sum()/1e6, time.time()-t0, file=sys.stderr)
# sample points every 2 m along each edge, at centerline and +-6 m offsets
A=nxy[E[:,0]]; B=nxy[E[:,1]]; L=np.hypot(*(B-A).T)
ns=np.maximum(1,np.ceil(L/2).astype(int))
eid=np.repeat(np.arange(len(E)),ns)
k=np.concatenate([ (np.arange(n)+0.5)/n for n in ns])
P=A[eid]+(B[eid]-A[eid])*k[:,None]
d=(B-A)/np.maximum(L,1e-9)[:,None]; nrm=np.c_[-d[:,1],d[:,0]][eid]
shaded=np.zeros(len(P),bool)
for off in (0,6,-6):
    Q=P+nrm*off
    pts=shapely.points(Q)
    hit=tree.query(pts,predicate="within")
    shaded[np.unique(hit[0])]=True
frac=np.bincount(eid,weights=shaded,minlength=len(E))/ns
print("points",len(P),"shaded len %",(frac*L).sum()/L.sum()*100, time.time()-t0, file=sys.stderr)
# neighborhoods: assign edge midpoints
hoods=core["hoods"]
mid=(A+B)/2
from shapely.geometry import Polygon
hid=np.full(len(E),-1)
for i,h in enumerate(hoods):
    polys=[Polygon(np.array(r).reshape(-1,2)) for r in h["rings"]]
    g=shapely.union_all(polys); shapely.prepare(g)
    m=shapely.contains_xy(g,mid[:,0],mid[:,1]) & (hid<0)
    hid[m]=i
hs=[]
for i,h in enumerate(hoods):
    m=hid==i
    if L[m].sum()<2000: continue
    hs.append({"name":h["name"],"km":round(L[m].sum()/1000,1),"shade":round(float((frac[m]*L[m]).sum()/L[m].sum()*100),1)})
hs.sort(key=lambda r:-r["shade"])
print("TOP",hs[:6]); print("BOTTOM",hs[-6:])
hood_sh={str(i):{"km":round(float(L[hid==i].sum()/1000),2),"shade":round(float((frac[hid==i]*L[hid==i]).sum()/max(L[hid==i].sum(),1)*100),1)} for i in range(len(hoods))}
out={"hoods":hood_sh,"edge":base64.b64encode((np.round(frac*100)).astype(np.uint8).tobytes()).decode(),"city":round(float((frac*L).sum()/L.sum()*100),1),
     "le25":round(float(L[frac<0.25].sum()/L.sum()*100),1),"ge75":round(float(L[frac>=0.75].sum()/L.sum()*100),1),"canopy_n":int(len(geoms))}
json.dump(out,open("out_shade.json","w"))
print({k:v for k,v in out.items() if k!="edge"}, time.time()-t0)
