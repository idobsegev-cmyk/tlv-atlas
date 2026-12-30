import json, math, base64, numpy as np
from shapely.geometry import shape, Polygon, MultiPolygon, LineString, MultiLineString
LON0, LAT0 = 34.7818, 32.0853
KX = 111320.0 * math.cos(math.radians(LAT0)); KY = 110574.0
def P(c): c=np.asarray(c)[:, :2]; return np.c_[(c[:,0]-LON0)*KX,(c[:,1]-LAT0)*KY]
def L(n): return json.load(open(f"raw/{n}.geojson"))["features"]
def b64(a): return base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
def polys_of(g):
    g=shape(g); return list(g.geoms) if isinstance(g, MultiPolygon) else [g]
def pack_polys(feats, tol, minarea=0, extra=None):
    cnt=[]; xy=[]; ex=[]
    for f in feats:
        if not f["geometry"]: continue
        for p in polys_of(f["geometry"]):
            if p.is_empty: continue
            c=P(p.exterior.coords)
            pp=Polygon(c).simplify(tol)
            if pp.is_empty or pp.area<minarea: continue
            c=np.round(np.asarray(pp.exterior.coords)[:-1]).astype(np.int16)
            if len(c)<3: continue
            cnt.append(len(c)); xy.append(c.ravel())
            if extra: ex.append(extra(f["properties"]))
    return {"cnt": b64(np.array(cnt,np.uint16)), "xy": b64(np.concatenate(xy)), "ex": b64(np.array(ex,np.uint8)) if extra else None, "n": len(cnt)}
def pack_lines(feats, tol, attr=None):
    cnt=[]; xy=[]; ex=[]
    for f in feats:
        g=f["geometry"]
        if not g: continue
        gs=shape(g)
        if isinstance(gs,(Polygon,MultiPolygon)):  # rail alignments delivered as polygons -> use outline
            parts=[LineString(p.exterior.coords) for p in (gs.geoms if isinstance(gs,MultiPolygon) else [gs])]
        else:
            parts=list(gs.geoms) if isinstance(gs,MultiLineString) else [gs]
        for ln in parts:
            c=P(ln.coords); l2=LineString(c).simplify(tol)
            c=np.round(np.asarray(l2.coords)).astype(np.int16)
            if len(c)<2: continue
            cnt.append(len(c)); xy.append(c.ravel())
            if attr: ex.append(attr(f["properties"]))
    return {"cnt": b64(np.array(cnt,np.uint16)), "xy": b64(np.concatenate(xy)), "ex": ex, "n": len(cnt)}
out={}
def fl(p):
    k=p.get("ms_komot") or 0
    return int(min(max(k,0),60))
bf=[f for f in L("buildings") if (f["properties"].get("t_sug_mivne") or "") not in ("אנטנה","תחנת אוטובוס")]
out["bld"]=pack_polys(bf, 0.6, 6, fl)
out["green"]=pack_polys([f for f in L("green_areas")], 1.5, 30)
out["beach"]=pack_polys(L("beaches"), 2)
out["city"]=pack_polys(L("boundary"), 2)
out["bike"]=pack_lines(L("bike"), 1.5)
# street centerlines for the base (all, incl. Ayalon) as thin lines
out["roads"]=pack_lines(L("streets"), 1.0, lambda p: 1 if p["t_sug"] in ("כביש",) else (2 if p["t_sug"] in ("שדרות","דרך") else 0))
out["walkst"]=pack_lines(L("walk_streets"), 1.0)
for k,n in [("rl_red","red_line"),("rl_purple","purple_line"),("rl_green","green_line")]:
    out[k]=pack_polys(L(n), 1.0)
json.dump(out, open("out_base.json","w"), separators=(",",":"))
import os; print({k:(v["n"]) for k,v in out.items()}, os.path.getsize("out_base.json"))
