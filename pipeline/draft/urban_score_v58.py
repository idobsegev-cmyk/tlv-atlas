import json,base64,numpy as np,sys,heapq
sys.path.insert(0,'/home/claude/tlv-atlas/pipeline')
from lens_v18 import load,dec,u8
R='/home/claude/tlv-atlas/data/'
Z=json.load(open(R+'lens.json'));C,X=load('core'),load('extra')
N=dec(C['nodes'],np.float32).reshape(-1,2).astype(float);E=dec(C['edges'],np.int32).reshape(-1,2);ew=dec(C['ew'],np.float32).astype(float)
n,m=len(N),len(ew);ES=dec(C['e_street'],np.uint16);SN=C['snames']
nh=dec(X['node_hood'],np.uint8);eh=nh[E[:,0]]
D=np.load('/tmp/u6/reach.npz');S,I,P=D['S'],D['I'],D['P']
# sea/park targets
hn=[h['name'] for h in X['hoods']]
park_h={i for i,nm in enumerate(hn) if nm.startswith('פארק')}
tgt=np.zeros(n,bool)
for e in range(m):
    nm=SN[ES[e]] or ''
    if 'טיילת' in nm or nm.startswith('חוף'):tgt[E[e,0]]=tgt[E[e,1]]=True
tgt|=np.isin(nh,list(park_h))
adj=[[] for _ in range(n)]
for (u,v),L in zip(E.tolist(),ew.tolist()):adj[u].append((v,L));adj[v].append((u,L))
dist=np.full(n,np.inf);pq=[(0.0,int(i)) for i in np.nonzero(tgt)[0]]
for _,i in pq:dist[i]=0
heapq.heapify(pq)
while pq:
    d,u=heapq.heappop(pq)
    if d>dist[u]:continue
    for v,L in adj[u]:
        nd=d+L
        if nd<dist[v] and nd<3000:dist[v]=nd;heapq.heappush(pq,(nd,v))
lin=lambda v,lo,hi:np.clip((v-lo)/(hi-lo),0,1)
e2=lambda a:(a[E[:,0]]+a[E[:,1]])/2
shops=e2(S[:,1:6].sum(1)+0.5*S[:,6])
mix=e2(((S[:,1:6]>=2).sum(1))/5.0)
inter=e2(I);pop=e2(P);sea=np.minimum(dist[E[:,0]],dist[E[:,1]])
np.savez('/tmp/u6/edge.npz',shops=shops,mix=mix,inter=inter,pop=pop,sea=sea)
def hq(v,names):
    for nm in names:
        h=hn.index(nm);i=eh==h
        print('%-28s'%nm,' '.join('%6.0f'%np.percentile(v[i],q) for q in (25,50,75)))
names=['לב תל-אביב','הצפון הישן-החלק הדרומי','פלורנטין','נופי ים','צוקי אביב',"'תכנית ל",'המשתלה','צהלה','רמת החייל','תל ברוך','יפו ג׳ ונוה גולן']
for k,v in []:#,shops),('mix',mix*100),('inter',inter),('pop',pop),('sea',sea)]:
    print('==',k,'city p10/50/90',np.percentile(v[np.isfinite(v)],[10,50,90]).round(0));hq(v,names)

# coastline: the westmost nodes in each 100 m band of y, and anything within 150 m of them
band=np.floor(N[:,1]/100).astype(int);minx={}
for b,x in zip(band,N[:,0]):
    if b not in minx or x<minx[b]:minx[b]=x
bs=sorted(minx);cx={b:min(minx[k] for k in bs if abs(k-b)<=15) for b in bs}
dist=np.full(n,np.inf);pq=[]
for i,(b,x) in enumerate(zip(band,N[:,0])):
    if x<=minx[b]+150:
        o=max(0.0,x-cx[b])
        if o<dist[i]:dist[i]=o;pq.append((o,i))
for i in np.nonzero(np.isin(nh,list(park_h)))[0]:
    dist[i]=0;pq.append((0.0,int(i)))
heapq.heapify(pq)
while pq:
    d,u=heapq.heappop(pq)
    if d>dist[u]:continue
    for v,L in adj[u]:
        nd=d+L
        if nd<dist[v] and nd<3000:dist[v]=nd;heapq.heappush(pq,(nd,v))
sea=np.minimum(dist[E[:,0]],dist[E[:,1]])
lg=lambda v,lo,hi:np.clip(np.log(np.maximum(v,1e-9)/lo)/np.log(hi/lo),0,1)
c_shop=lg(shops,20,250);c_mix=e2(((S[:,1:6]>=5).sum(1))/5.0);c_int=lin(inter,10,45);c_pop=lin(pop,5000,25000);c_sea=lin(-np.nan_to_num(sea,nan=1e9,posinf=1e9),-1500,-400)
c_dest=np.nan_to_num(u8(Z['w_dest']));civ=e2(S[:,7]);bsh=e2(S[:,8])
c_civ=lg(civ+1,2,14);c_bs=lin(bsh,0,2)
c_tr=0.4*np.nan_to_num(u8(Z['t_freq']))+0.4*np.nan_to_num(u8(Z['t_rapid']))+0.2*c_bs
W=dict(shop=20,civ=10,mix=10,dest=15,int=15,tr=15,pop=5,sea=10)
surr=(W['shop']*c_shop+W['civ']*c_civ+W['mix']*c_mix+W['dest']*c_dest+W['int']*c_int+W['tr']*c_tr+W['pop']*c_pop+W['sea']*c_sea)/100
walk,bike,tr=u8(Z['walk']),u8(Z['bike']),u8(Z['transit'])
wd=u8(Z['w_dest']);walkS=np.clip((walk-0.24*np.nan_to_num(wd))/0.76,0,1)
bp=u8(Z['b_path']);bn=np.nan_to_num(u8(Z['b_net']))
bikeS=np.where(np.isnan(bp),bike*(0.75+0.25*bn),bike)
ts=np.nanmean(np.vstack([u8(Z['t_speed']),u8(Z['t_pri'])]),0)
blvd=dec(Z['edge_wblvd'],np.uint8)>0
walkS=np.where(blvd,np.clip(walkS+0.10,0,1),walkS)  # a boulevard's shaded, car-free middle walk (Ido 24.12: strengths the model misses)
Wst=np.vstack([0.5*np.ones(m),0.3*np.ones(m),0.2*np.ones(m)]);Vst=np.vstack([walkS,bikeS,ts]);okst=~np.isnan(Vst)
street=(np.where(okst,Vst,0)*Wst*okst).sum(0)/np.maximum((Wst*okst).sum(0),1e-9)
old=u8(Z['score']);avg3=(walk+bike+tr)/3
new=np.cbrt(street)*np.power(surr,2/3)
new=np.minimum(new,surr+0.15)
weak=old<avg3-0.005
new=np.where(weak,np.minimum(new,old),new)
np.savez('/tmp/u6/new.npz',new=new,surr=surr,street=street,sea=sea,civ=civ,bsh=bsh)
print('civ pct',np.percentile(civ,[10,25,50,75,90]).round(1),'bsh',np.percentile(bsh,[50,75,90]).round(1))
def hav(v):
    out={}
    for h,x in enumerate(X['hoods']):
        i=(eh==h)&~np.isnan(v)&~np.isnan(old)
        if i.sum() and x.get('pop',0)>300:out[x['name']]=(v[i]*ew[i]).sum()/ew[i].sum()*100
    return out
o,nn,s,st,sa=hav(old),hav(new),hav(surr),hav(street),hav(np.where(np.isfinite(sea),sea,3000)/100)
rows=sorted(o,key=lambda k:-nn[k])
for k in rows:print('%5.1f -> %5.1f  surr %5.1f street %5.1f  %s'%(o[k],nn[k],s[k],st[k],k))
