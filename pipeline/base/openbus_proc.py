"""Observed bus speeds per street segment from Open Bus SIRI positions (weekday mornings 07:00-09:00, 14-17.12.2026).
Speed between consecutive pings of the same ride = change in distance-along-journey / time. Each pair is spread along the
straight line between the two pings and snapped to street segments that carry scheduled buses (direction-checked).
Per segment: speed = total distance / total time (time-weighted), crawl share = share of time below 10 km/h."""
import json, math, base64, glob, numpy as np, datetime as dt
from scipy.spatial import cKDTree
LON0,LAT0=34.7818,32.0853;KX=111320.0*math.cos(math.radians(LAT0));KY=110574.0
b64=lambda a: base64.b64encode(np.ascontiguousarray(a).tobytes()).decode()
dec=lambda s,t: np.frombuffer(base64.b64decode(s),dtype=t)
core=json.load(open("out_core.json"));NXY=dec(core["nodes"],np.float32).reshape(-1,2).astype(float)
E=dec(core["edges"],np.int32).reshape(-1,2);M=len(E);A,B=NXY[E[:,0]],NXY[E[:,1]];MID=(A+B)/2;U=(B-A)/np.maximum(np.linalg.norm(B-A,axis=1),1e-6)[:,None]
g=json.load(open("out_gtfs.json"));BUS=dec(g["edge_peak"],np.uint16)>0
bidx=np.where(BUS)[0];tree=cKDTree(MID[bidx])
def accumulate(files):
    D=np.zeros(M);T=np.zeros(M);TC=np.zeros(M);NOBS=np.zeros(M,np.int32)
    tot_pairs=0;days=[]
    for fn in files:
        d=json.load(open(fn));K=d["keys"];R=d["rows"];days.append(fn.split("/")[-1][:10])
        ix={k:i for i,k in enumerate(K)}
        t=np.array([dt.datetime.fromisoformat(r[ix["recorded_at_time"]]).timestamp() for r in R])
        lon=np.array([r[ix["lon"]] for r in R],float);lat=np.array([r[ix["lat"]] for r in R],float)
        dist=np.array([r[ix["distance_from_journey_start"]] if r[ix["distance_from_journey_start"]] is not None else np.nan for r in R],float)
        ride=np.array([r[ix["siri_ride__id"]] for r in R],np.int64)
        x=(lon-LON0)*KX;y=(lat-LAT0)*KY
        o=np.lexsort((t,ride));t,x,y,dist,ride=t[o],x[o],y[o],dist[o],ride[o]
        same=ride[1:]==ride[:-1];dT=np.diff(t);dD=np.diff(dist);sL=np.hypot(np.diff(x),np.diff(y))
        ok=same&(dT>=15)&(dT<=150)&np.isfinite(dD)&(dD>=0)&(dD<=dT*30)&(sL<=dD+40)
        i0=np.where(ok)[0];tot_pairs+=len(i0)
        v=dD[i0]/dT[i0]*3.6
        # samples every 12 m along the straight line between pings
        nS=np.maximum(1,np.ceil(sL[i0]/12)).astype(int)
        rep=np.repeat(np.arange(len(i0)),nS);k=np.concatenate([(np.arange(n)+0.5)/n for n in nS]) if len(nS) else np.array([])
        px=x[i0][rep]+(x[i0+1]-x[i0])[rep]*k;py=y[i0][rep]+(y[i0+1]-y[i0])[rep]*k
        dd,jj=tree.query(np.c_[px,py],distance_upper_bound=25)
        good=np.isfinite(dd);e=np.full(len(jj),-1);e[good]=bidx[jj[good]]
        # direction check where the pair moved
        ux=(x[i0+1]-x[i0])/np.maximum(sL[i0],1e-6);uy=(y[i0+1]-y[i0])/np.maximum(sL[i0],1e-6)
        mv=(sL[i0]>20)[rep];cosv=np.abs(U[np.maximum(e,0),0]*ux[rep]+U[np.maximum(e,0),1]*uy[rep])
        good&=(~mv)|(cosv>0.7)
        seg_d=(dD[i0]/nS)[rep];seg_t=(dT[i0]/nS)[rep];slow=(v<10)[rep]
        ee=e[good];np.add.at(D,ee,seg_d[good]);np.add.at(T,ee,seg_t[good]);np.add.at(TC,ee,seg_t[good]*slow[good])
        # count distinct pairs per edge
        pe=np.unique(np.c_[rep[good],ee],axis=0);np.add.at(NOBS,pe[:,1],1)
        print(fn,len(R),"pairs",len(i0),flush=True)
    
    return D,T,TC,NOBS,tot_pairs,days
PEAKF=[f for f in sorted(glob.glob("raw/openbus/*.json")) if "_early" not in f]
EARLYF=[f for f in sorted(glob.glob("raw/openbus/*_early.json"))]
D,T,TC,NOBS,tot_pairs,days=accumulate(PEAKF)
D0,T0,TC0,NOBS0,tot0,_=accumulate(EARLYF) if EARLYF else (np.zeros(M),np.zeros(M),np.zeros(M),np.zeros(M,np.int32),0,[])
spd=np.where(T>0,D/np.maximum(T,1e-9)*3.6,0);crawl=np.where(T>0,TC/np.maximum(T,1e-9)*100,0)
MIN=12;cov=(NOBS>=MIN)
EW=np.linalg.norm(B-A,axis=1);BL=dec(g["edge_buslane"],np.uint8)>0;PK=dec(g["edge_peak"],np.uint16)/2
print("coverage of bus street length %",round(EW[cov].sum()/EW[BUS].sum()*100,1))
busy=cov&(PK>=60)
def wmean(m):
    m=m&(spd>0)
    return float(EW[m].sum()/(EW[m]/spd[m]).sum()) if m.any() else float('nan')  # time-weighted (harmonic) mean speed
summ={"days":days,"pairs":int(tot_pairs),"cov_pct":round(EW[cov].sum()/EW[BUS].sum()*100,1),
      "busy_lane_kmh":round(wmean(busy&BL),1),"busy_nolane_kmh":round(wmean(busy&~BL),1),"all_kmh":round(wmean(cov),1),
      "crawl_busy":round(float((crawl[busy]*EW[busy]).sum()/EW[busy].sum()),1),
      "slow_busy_km":round(float(EW[busy&(spd<10)].sum()/1000),1),"busy_km":round(float(EW[busy].sum()/1000),1)}
print(summ)
spd0=np.where(T0>0,D0/np.maximum(T0,1e-9)*3.6,0);MIN0=8
# ---- bus-lane candidates: congestion delay = peak travel time minus early-morning (05:00-06:30) travel time, on busy streets without a lane
ES_=dec(core["e_street"],np.uint16);SN_=core["snames"]
ok=cov&(NOBS0>=MIN0)&(spd>0)&(spd0>0)
dl=np.where(ok,np.maximum(0,EW/ (spd/3.6) - EW/(spd0/3.6)),0)   # seconds lost per bus on the segment
def stretches(mask):
    idx=np.where(mask)[0];res=[]
    if not len(idx): return res
    by={}
    for e in idx: by.setdefault(int(ES_[e]),[]).append(e)
    for sid,ees in by.items():
        ees=np.array(ees);P=MID[ees]
        pairs=cKDTree(P).query_pairs(70,output_type="ndarray")
        from scipy.sparse import coo_matrix
        from scipy.sparse.csgraph import connected_components
        g=coo_matrix((np.ones(len(pairs)),(pairs[:,0],pairs[:,1])),shape=(len(P),len(P)));nc,lab=connected_components(g,directed=False)
        for c in range(nc):
            ee=ees[lab==c];L=float(EW[ee].sum())
            if L<300: continue
            okc=ok[ee]
            if EW[ee][okc].sum()<0.6*L: continue
            e2=ee[okc];tp=float((EW[e2]/(spd[e2]/3.6)).sum());t0=float((EW[e2]/(spd0[e2]/3.6)).sum());L2=float(EW[e2].sum())
            bph=float(np.median(PK[ee]))
            dps=float(dl[e2].sum());bmh=float((dl[e2]*PK[e2]).sum()/60)
            nm=SN_[sid]
            res.append({"n":nm,"edges":b64(ee.astype(np.int32)),"len":round(L),"bph":round(bph),"vp":round(L2/tp*3.6,1),"v0":round(L2/t0*3.6,1),"dps":round(dps),"bmh":round(bmh),
                        "x":round(float(MID[ee][:,0].mean())),"y":round(float(MID[ee][:,1].mean()))})
    return sorted(res,key=lambda r:-r["bmh"])
CAND=[r for r in stretches((PK>=60)&~BL&BUS) if not r["n"].isdigit()]
LANES=[r for r in stretches((PK>=60)&BL&BUS) if not r["n"].isdigit()]
print("candidates",len(CAND),[(r["n"],r["len"],r["bph"],r["vp"],r["v0"],r["dps"],r["bmh"]) for r in CAND[:12]])
print("lanes",len(LANES),[(r["n"],r["len"],r["vp"],r["v0"]) for r in LANES[:8]])
def ratio(m):
    m=m&ok
    return round(float((EW[m]/(spd0[m]/3.6)).sum()/(EW[m]/(spd[m]/3.6)).sum()),3) if m.any() else None
summ["early_days"]=len(EARLYF);summ["early_pairs"]=int(tot0)
summ["ratio_lane"]=ratio(busy&BL);summ["ratio_nolane"]=ratio(busy&~BL)
summ["ok_busy_km"]=round(float(EW[busy&ok].sum()/1000),1)
print("peak/early time ratio lane",summ["ratio_lane"],"no lane",summ["ratio_nolane"])
out={"v0":b64(np.clip(np.round(spd0),0,255).astype(np.uint8)),"n0":b64(np.minimum(NOBS0,65535).astype(np.uint16)),"min0":MIN0,"cand":CAND[:25],"lanes":LANES[:25],
     "v":b64(np.clip(np.round(spd),0,255).astype(np.uint8)),"c":b64(np.clip(np.round(crawl),0,100).astype(np.uint8)),"n":b64(np.minimum(NOBS,65535).astype(np.uint16)),"min":MIN,"sum":summ}
json.dump(out,open("out_obus.json","w"),separators=(",",":"))
