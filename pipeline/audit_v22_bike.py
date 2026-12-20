"""Section 22 audit (20.12.2026, not applied): the bike lens as traffic stress per direction (LTS, Mekuria, Furth & Nixon 2012),
averaged over the two directions, with network 15 and comfort 25 as today. Prints city and benchmark numbers for two traffic
proxies: noise class + buses + road class, and buses + road class only. Read-only: writes nothing."""
import json,base64,sys,numpy as np
sys.path.insert(0, __import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from lens_v18 import load,dec,u8
Z=load('lens');C=load('core');V3=load('v3');MO=load('more');X=load('extra')
EW=dec(C['ew'],np.float32).astype(float);ES=dec(C['e_street'],np.uint16);SN=C['snames']
E=dec(C['edges'],np.int32).reshape(-1,2);N=dec(C['nodes'],np.float32).reshape(-1,2);mid=(N[E[:,0]]+N[E[:,1]])/2
et=dec(V3['edge_type'],np.uint8);ped=dec(V3['edge_ped'],np.uint8)>0;bph=dec(MO['gtfs']['edge_peak'],np.uint16)/2;en=dec(X['edge_noise'],np.uint8)
oneway=(et&8)>0;main=(et&1)>0
def cls(use_noise=True):
    c=np.full(len(EW),'quiet',object)
    med=(bph>=6)|((en==4) if use_noise else False)
    busy=main|(bph>=20)|((en>=5) if use_noise else False)
    c[med]='medium';c[busy]='busy';c[ped]='carfree';return c
v18bs=u8(Z['v18_b_street']);ref={1.0:'quiet2',0.83:'carfree',0.5:'medium',0.33:'quiet1',0.0:'busy'}
c=cls();ok=~np.isnan(v18bs)
r=np.array([ref.get(round(float(v),2),'?') for v in v18bs[ok]]);mine=c[ok].copy();mine[(mine=='quiet')&oneway[ok]]='quiet1';mine[mine=='quiet']='quiet2'
print('class agreement on no-path edges: %.1f%%'%(100*EW[ok][r==mine].sum()/EW[ok].sum()))
import collections;print(collections.Counter(zip(r[r!=mine],mine[r!=mine])).most_common(6))

cf=dec(Z['cf'],np.uint8);bd=dec(Z['bdirs'],np.uint8);bq=dec(Z['bq'],np.uint8)
net=np.nan_to_num(u8(Z['b_net']));comf=np.nan_to_num(u8(Z['b_comf']))
walk,transit,xing,bike0,score0=u8(Z['walk']),u8(Z['transit']),u8(Z['w_xing']),u8(Z['bike']),u8(Z['score'])
# stretch-mean crossing for the cap (section 21)
NB=[None]*len(EW)
for s in np.unique(ES):
    ii=np.where(ES==s)[0];P=mid[ii]
    for k,i in enumerate(ii): NB[i]=ii[np.hypot(*(P-P[k]).T)<=60]
xs=np.array([ (lambda v,w: (v[~np.isnan(v)]*w[~np.isnan(v)]).sum()/w[~np.isnan(v)].sum() if (~np.isnan(v)).any() else np.nan)(xing[NB[i]],EW[NB[i]]) for i in range(len(EW))])
DIR={'quiet':85,'carfree':85,'medium':40,'busy':0}
CFP={1:85,2:70,3:0,4:50,0:50}
Q={10:100,7:70,4:40}
def v22(use_noise=True,nopath_cap=0.65):
    c=cls(use_noise)
    withflow=np.array([DIR[k] for k in c],float)
    against=np.where(c=='quiet',np.array([CFP.get(int(k),50) for k in cf],float),withflow)
    q=np.array([Q.get(int(k),0) for k in bq],float)
    d1=np.where(bd>0,q,withflow)
    d2=np.where(bd==2,q,np.where(oneway,np.where(bd==1,withflow,against),withflow))
    stress=(d1+d2)/200
    b=0.6*stress+0.15*net+0.25*comf
    b=np.where(bd==0,np.minimum(b,nopath_cap),b)
    s=(walk+b+transit)/3;s=np.where(xs<0.30,np.minimum(s,xs+0.15),s)
    return b,s
sid=SN.index("המלך ג'ורג'")
GM=np.where((ES==sid)&(mid[:,1]<-1335)&(mid[:,1]>-1460))[0];KGS=np.where((ES==sid)&(mid[:,1]<-1250))[0]
BEN=[('גן מאיר',GM),('קג דרום',KGS)]+[(l,np.where(ES==SN.index(n))[0]) for l,n in [('רוטשילד','רוטשילד'),('שינקין','שינקין מנחם'),('שבזי','שבזי'),('בזל','בזל'),('ארנון','ארנון'),('דיזנגוף','דיזנגוף'),('נמיר','נמיר מרדכי'),('בגין','בגין מנחם'),('לוי אשכול','אשכול לוי')]]
def mm(v,sel):
    vv=v[sel];ww=EW[sel];ok=~np.isnan(vv);return 100*(vv[ok]*ww[ok]).sum()/ww[ok].sum()
def city(v):
    ok=~np.isnan(v);vv=v[ok];ww=EW[ok];o=np.argsort(vv);cw=np.cumsum(ww[o])/ww.sum();q=lambda p:100*vv[o][np.searchsorted(cw,p)]
    return 'mean %.1f p50 %.0f p90 %.0f p99 %.0f >=80 %.1f%% <40 %.1f%%'%(100*(vv*ww).sum()/ww.sum(),q(.5),q(.9),q(.99),100*ww[vv>=.795].sum()/ww.sum(),100*ww[vv<.395].sum()/ww.sum())
print('== now (after width fix) bike',city(bike0),'| combined',city(score0))
print('   '+'; '.join('%s %.0f/%.0f'%(l,mm(bike0,s),mm(score0,s)) for l,s in BEN))
for tag,kw in [('V22 LTS by direction, noise+bus',{}),('V22 LTS by direction, bus+road class only',{'use_noise':False})]:
    b,s=v22(**kw)
    print('==',tag,'bike',city(b),'| combined',city(s))
    print('   '+'; '.join('%s %.0f/%.0f'%(l,mm(b,sel),mm(s,sel)) for l,sel in BEN))
print('KG Gan Meir oneway flag share',oneway[GM].mean(),'classes',set(cls()[GM]),set(cls(False)[GM]),'bph',set(bph[GM]))
