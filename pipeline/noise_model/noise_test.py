exec(open('/home/claude/tlv/scripts/noise_model.py').read().split('if __name__')[0])
from scipy.stats import spearmanr
F=np.load(R+'out/folds.npz');e=Z['e'];ay=sources(np.full(M,-99.0));eay=run(ay)
db=per_edge(run(sources(emission(Z['vol']),ay=False))+eay);t=np.zeros(len(e))
for k in range(10):
    d_=per_edge(run(sources(emission(F['F'][k].astype(float)),ay=False))+eay);t[F['fid']==k]=d_[e[F['fid']==k]]
EN=dec(X["edge_noise"],np.uint8);old=np.array([np.nan,52.5,57.5,62.5,67.5,72.5,77.5])[EN]
def rep(nm,p,m=None):
    m=np.ones(len(e),bool) if m is None else m;m=m&~np.isnan(p);d=(p-db[e])[m];Y=db[e][m];print(f"{nm:40s} n {m.sum()} MAE {np.abs(d).mean():.2f} RMSE {np.sqrt((d**2).mean()):.2f} ≤3dB {(np.abs(d)<=3).mean()*100:.0f}% ≤5 {(np.abs(d)<=5).mean()*100:.0f}% R2 {1-(d**2).sum()/((Y-Y.mean())**2).sum():.3f} rho {spearmanr(p[m],Y)[0]:.3f} bias {d.mean():.2f}")
rep('new, blocks held out',t);rep('  counts 2022-26',t,Z['yr']>=2022);rep('  local streets',t,~MAIN[e]);rep('  main',t,MAIN[e])
ok=~np.isnan(old[e]);c=np.polyfit(old[e][ok],db[e][ok],1);rep('old map, as is',old[e]);rep('old map, best rescale',np.polyval(c,old[e]));rep('  old rescaled 2022-26',np.polyval(c,old[e]),Z['yr']>=2022)
np.savez(R+'out/noise.npz',db=db,old=old,vol=Z['vol'],src=Z['src'],lw=emission(Z['vol']),t=t)
o=np.argsort(db);cw=np.cumsum(EW[o])/EW.sum();print('distribution (share of length ≤):',{q:round(float(cw[np.searchsorted(db[o],q)]),3) for q in (50,52,53,55,57,60,62,65,67,70,72,75)})
