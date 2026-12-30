import numpy as np
from scipy.spatial import cKDTree
def match_lines_to_edges(lines_xy, A, B, perp=18.0, cosmin=0.8, step=5.0):
    """lines_xy: list of (n,2) arrays in local metres. A,B: edge endpoints (M,2).
    Marks every edge that runs parallel to a line and lies within `perp` metres of it."""
    MID=(A+B)/2; D=B-A; L=np.linalg.norm(D,axis=1); U=D/np.maximum(L,1e-9)[:,None]
    tree=cKDTree(MID); hit=np.zeros(len(A),bool); npts=0; nmatched=0
    for c in lines_xy:
        if len(c)<2: continue
        seg=np.diff(c,axis=0); sl=np.linalg.norm(seg,axis=1)
        for i in range(len(seg)):
            if sl[i]==0: continue
            u=seg[i]/sl[i]; n=max(1,int(sl[i]//step))
            for t in (np.arange(n)+0.5)/n:
                p=c[i]+seg[i]*t; npts+=1
                cand=tree.query_ball_point(p, perp+12)
                ok=False
                for e in cand:
                    if abs(U[e]@u)<cosmin: continue
                    w=p-A[e]; s=np.clip(w@U[e],0,L[e]); d=np.linalg.norm(w-U[e]*s)
                    if d<=perp: hit[e]=True; ok=True
                nmatched+=ok
    return hit, npts, nmatched
