import json,base64,numpy as np,sys,time,heapq
sys.path.insert(0,'/home/claude/tlv-atlas/pipeline')
from lens_v18 import load,dec,u8
R='/home/claude/tlv-atlas/data/'
Z=json.load(open(R+'lens.json'));C,X=load('core'),load('extra')
N=dec(C['nodes'],np.float32).reshape(-1,2).astype(float);E=dec(C['edges'],np.int32).reshape(-1,2);ew=dec(C['ew'],np.float32).astype(float)
n,m=len(N),len(ew)
xing=u8(Z['w_xing']);veh=None
hard=(np.nan_to_num(xing,nan=1)<0.30)
deg=np.bincount(E.ravel(),minlength=n)
hdeg=np.bincount(E[hard].ravel(),minlength=n)
through=hdeg>=2
# businesses to nearest node (grid)
B=dec(X['biz_xy'],np.int16).reshape(-1,2).astype(float);BG=dec(X['biz_g'],np.uint8)
cell=60;key=lambda P:(np.floor(P[:,0]/cell).astype(np.int64)*100000+np.floor(P[:,1]/cell).astype(np.int64))
from collections import defaultdict
G=defaultdict(list)
for i,k in enumerate(key(N)):G[k].append(i)
bn=np.full(len(B),-1)
for i,(x,y) in enumerate(B):
    cx,cy=int(np.floor(x/cell)),int(np.floor(y/cell));best=-1;bd=1e18
    for dx in(-1,0,1):
        for dy in(-1,0,1):
            for j in G.get((cx+dx)*100000+cy+dy,()):
                d=(N[j,0]-x)**2+(N[j,1]-y)**2
                if d<bd:bd=d;best=j
    if bd<=120**2:bn[i]=best
w=np.zeros((n,7))
ok=bn>=0
np.add.at(w,(bn[ok],BG[ok]),1)
an=dec(C['a_node'],np.int32);ap=dec(X['a_pop'],np.float32).astype(float)
pop=np.zeros(n);okk=(an>=0)&(an<n);np.add.at(pop,an[okk],ap[okk])
inter=(deg>=3).astype(float)
adj=[[] for _ in range(n)]
for idx,((u,v),L) in enumerate(zip(E.tolist(),ew.tolist())):
    h=bool(hard[idx]);adj[u].append((v,L,h));adj[v].append((u,L,h))
thr=through.tolist()
def one(s):
    # states: (dist,node,crossed,cameHard)
    best={}
    pq=[(0.0,s,0,0)];shops=np.zeros(7);ints=0.0;pp=0.0;seen={}
    while pq:
        d,u,c,h=heapq.heappop(pq)
        k=(u,c,h)
        if k in best:continue
        best[k]=d
        # count node once at its best state (lowest c, then)
        prev=seen.get(u)
        if prev is None or c<prev:
            wgt=0.5 if c else 1.0
            if prev is not None: wgt-=0.5  # upgrade from crossed to direct
            if d<=400: shops+=w[u]*wgt; ints+=inter[u]*wgt
            pp+=pop[u]*wgt
            seen[u]=c
        for v,L,eh in adj[u]:
            nd=d+L
            if nd>800:continue
            nc=c
            if thr[u] and not eh and not h and d>0: nc=1
            nk=(v,nc,1 if eh else 0)
            if nk in best:continue
            heapq.heappush(pq,(nd,v,nc,1 if eh else 0))
    return shops,ints,pp
t=time.time()
S=np.zeros((n,7));I=np.zeros(n);P=np.zeros(n)
lim=int(sys.argv[1]) if len(sys.argv)>1 else n
for s in range(lim):
    a,b,c=one(s);S[s]=a;I[s]=b;P[s]=c
print('time',time.time()-t,lim)
np.savez('/tmp/u6/reach.npz',S=S,I=I,P=P,through=through,hard=hard)
