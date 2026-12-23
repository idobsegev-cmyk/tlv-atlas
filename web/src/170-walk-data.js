/* walk-data: begin */
/* the street in metres, for walking it (docs/ARCHITECTURE.md, street view): one smooth centre line, the strips of SEC.model laid along it, the real
   distance to the buildings on each side, and what stands beside it. Both views read this: the eye-level scene (street3d.js) and the
   plan under the map, so they always show the same street. u is metres from the centre line, right of the walking direction positive */
const WSTREET=(()=>{
  const STEP=4,GC=40;let BG=null;
  /* buildings by 40 m cells */
  function bgrid(){if(BG)return BG;BG=new Map();const L=BL.bld;for(let i=0;i<L.n;i++){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let k=L.st[i];k<L.st[i+1];k+=2){const x=L.xy[k],y=L.xy[k+1];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
      for(let gx=Math.floor(x0/GC);gx<=Math.floor(x1/GC);gx++)for(let gy=Math.floor(y0/GC);gy<=Math.floor(y1/GC);gy++){const k=gx+','+gy;let a=BG.get(k);if(!a)BG.set(k,a=[]);a.push(i);}}return BG;}
  function bldNear(x0,y0,x1,y1){const g=bgrid(),s=new Set();for(let gx=Math.floor(x0/GC);gx<=Math.floor(x1/GC);gx++)for(let gy=Math.floor(y0/GC);gy<=Math.floor(y1/GC);gy++){const a=g.get(gx+','+gy);if(a)for(const i of a)s.add(i);}return s;}
  /* distance along a ray to the first building wall, up to lim */
  function ray(x,y,dx,dy,lim){const L=BL.bld,ids=bldNear(Math.min(x,x+dx*lim),Math.min(y,y+dy*lim),Math.max(x,x+dx*lim),Math.max(y,y+dy*lim));let best=lim;
    for(const i of ids){const a=L.st[i],b=L.st[i+1];for(let k=a,j=b-2;k<b;j=k,k+=2){const ax=L.xy[j]-x,ay=L.xy[j+1]-y,bx=L.xy[k]-L.xy[j],by=L.xy[k+1]-L.xy[j+1];const den=dx*by-dy*bx;if(Math.abs(den)<1e-9)continue;const t=(ax*by-ay*bx)/den,q=(ax*dy-ay*dx)/den;if(t>0.05&&t<best&&q>=0&&q<=1)best=t;}}return best;}
  const gauss=(A,sg,st)=>{const n=A.length,R=Math.max(1,Math.ceil(3*sg/st)),w=[];for(let i=0;i<=R;i++)w.push(Math.exp(-0.5*(i*st/sg)**2));const o=new Float64Array(n);for(let i=0;i<n;i++){let s=0,t=0;for(let j=-R;j<=R;j++){const k=i+j;if(k<0||k>=n)continue;s+=A[k]*w[Math.abs(j)];t+=w[Math.abs(j)];}o[i]=s/t;}return o;};
  /* the centre line: chainage-weighted means of the street's own edges, twice: once to learn the direction, once with every edge laid along it */
  function centre(r){const P0=[];const all=Array.from(r.edges);const st=10,n=Math.max(2,Math.ceil(r.len/st)+1);
    const fit=(pts,sg)=>{const X=new Float64Array(n).fill(NaN),Y=new Float64Array(n).fill(NaN);pts.sort((a,b)=>a[0]-b[0]);let lo=0;
      for(let i=0;i<n;i++){const p=i*st;while(lo<pts.length&&pts[lo][0]<p-3*sg)lo++;let sx_=0,sy_=0,w=0;const loc=[];for(let k=lo;k<pts.length&&pts[k][0]<=p+3*sg;k++){const q=pts[k];const g=q[3]*Math.exp(-0.5*((q[0]-p)/sg)**2);loc.push([q[1],q[2],g]);sx_+=q[1]*g;sy_+=q[2]*g;w+=g;}
        if(w<1e-6)continue;let mx=sx_/w,my=sy_/w;/* a side spur of the same name should not pull the line: the far points count less */
        for(let it=0;it<2;it++){sx_=sy_=w=0;for(const q of loc){const d=Math.hypot(q[0]-mx,q[1]-my),g=q[2]/(1+(d/(sg+12))**4);sx_+=q[0]*g;sy_+=q[1]*g;w+=g;}mx=sx_/w;my=sy_/w;}X[i]=mx;Y[i]=my;}
      for(const A of [X,Y]){let a=-1;for(let i=0;i<n;i++)if(A[i]===A[i]){if(a>=0&&i-a>1)for(let k=a+1;k<i;k++)A[k]=A[a]+(A[i]-A[a])*(k-a)/(i-a);else if(a<0)for(let k=0;k<i;k++)A[k]=A[i];a=i;}if(a<0)A.fill(0);else for(let k=a+1;k<n;k++)A[k]=A[a];}
      return[X,Y];};
    all.forEach((e,j)=>P0.push([r.pos[j],EMX[e],EMY[e],EW[e]]));let[X,Y]=fit(P0,30);
    const P1=[];all.forEach((e,j)=>{const i=clamp(Math.round(r.pos[j]/st),1,n-2),tx=X[i+1]-X[i-1],ty=Y[i+1]-Y[i-1];let a=E[2*e],b=E[2*e+1];if((NXY[2*b]-NXY[2*a])*tx+(NXY[2*b+1]-NXY[2*a+1])*ty<0)[a,b]=[b,a];
      const m=Math.max(2,Math.ceil(EW[e]/5));for(let q=0;q<m;q++){const f=(q+.5)/m;P1.push([r.pos[j]+(f-.5)*EW[e],NXY[2*a]+(NXY[2*b]-NXY[2*a])*f,NXY[2*a+1]+(NXY[2*b+1]-NXY[2*a+1])*f,EW[e]/m]);}});
    [X,Y]=fit(P1,9);
    /* two carriageways, a loop or a spur of the same name can send the line back on itself: cut the detour, then ease what is still sharp */
    let L=[];for(let i=0;i<n;i++)L.push([X[i],Y[i],i*st]);
    for(let i=0;i<L.length-2;i++){let arc=0,cut=0;for(let j=i+1;j<L.length&&arc<700;j++){arc+=Math.hypot(L[j][0]-L[j-1][0],L[j][1]-L[j-1][1]);const d=Math.hypot(L[j][0]-L[i][0],L[j][1]-L[i][1]);if(arc>30&&(d<18&&d<arc*0.6||arc<120&&d<arc*0.3))cut=j;}if(cut)L.splice(i+1,cut-i-1);}
    /* even 5 m steps again, chainage carried along */
    {const o=[L[0]];for(let i=1;i<L.length;i++){const p=L[i-1],q=L[i],d=Math.hypot(q[0]-p[0],q[1]-p[1]),m=Math.max(1,Math.round(d/5));for(let k=1;k<=m;k++)o.push([p[0]+(q[0]-p[0])*k/m,p[1]+(q[1]-p[1])*k/m,p[2]+(q[2]-p[2])*k/m]);}L=o;}
    for(let it=0;it<400;it++){let bad=0;const mv=[];for(let i=1;i<L.length-1;i++){const ax=L[i][0]-L[i-1][0],ay=L[i][1]-L[i-1][1],bx=L[i+1][0]-L[i][0],by=L[i+1][1]-L[i][1],la=Math.hypot(ax,ay),lb=Math.hypot(bx,by);if(la<1e-6||lb<1e-6||Math.acos(clamp((ax*bx+ay*by)/la/lb,-1,1))>0.26){bad++;for(let k=Math.max(1,i-2);k<=Math.min(L.length-2,i+2);k++)mv.push([k,(L[k-1][0]+L[k+1][0])/2,(L[k-1][1]+L[k+1][1])/2]);}}if(!bad)break;for(const[k,x,y] of mv){L[k][0]=(L[k][0]+x)/2;L[k][1]=(L[k][1]+y)/2;}}
    /* a small street that forks or loops has no single chainage: walk its longest way through instead */
    if(!ROADS.includes(r)){let far=0,tot=0;for(const e of all){let d=1e9;for(const q of L)d=Math.min(d,Math.hypot(q[0]-EMX[e],q[1]-EMY[e]));tot+=EW[e];if(d>12)far+=EW[e];}if(far>tot*0.2){const Q=longest(r,all);if(Q)L=Q;}}
    return{X:L.map(q=>q[0]),Y:L.map(q=>q[1]),P:L.map(q=>q[2]),n:L.length};}
  function longest(r,all){const G=new Map(),add=(a,b,w)=>{if(!G.has(a))G.set(a,[]);G.get(a).push([b,w]);};let s0=-1,pm=1e9;all.forEach((e,j)=>{const a=E[2*e],b=E[2*e+1];add(a,b,EW[e]);add(b,a,EW[e]);if(r.pos[j]<pm){pm=r.pos[j];s0=a;}});
    const run=src=>{const D=new Map([[src,0]]),pr=new Map(),Q=new Set([src]);while(Q.size){let u=null,m=1e9;for(const v of Q)if(D.get(v)<m){m=D.get(v);u=v;}Q.delete(u);for(const[v,w] of G.get(u))if(!D.has(v)||D.get(v)>m+w){D.set(v,m+w);pr.set(v,u);Q.add(v);}}let f=src,m=0;for(const[v,d] of D)if(d>m){m=d;f=v;}return{f,m,pr};};
    const A=run(s0),B=run(A.f);if(B.m<12)return null;const path=[B.f];while(path[path.length-1]!==A.f)path.push(B.pr.get(path[path.length-1]));const near=n=>{let v=1e9;all.forEach((e,j)=>{if(E[2*e]===n||E[2*e+1]===n)v=Math.min(v,r.pos[j]);});return v;};if(near(path[0])>near(path[path.length-1]))path.reverse();
    const o=[[NXY[2*path[0]],NXY[2*path[0]+1]]];for(let i=1;i<path.length;i++){const x0=NXY[2*path[i-1]],y0=NXY[2*path[i-1]+1],x1=NXY[2*path[i]],y1=NXY[2*path[i]+1],m=Math.max(1,Math.round(Math.hypot(x1-x0,y1-y0)/5));for(let k=1;k<=m;k++)o.push([x0+(x1-x0)*k/m,y0+(y1-y0)*k/m]);}
    for(let it=0;it<3;it++)for(let i=1;i<o.length-1;i++){o[i][0]=(o[i-1][0]+2*o[i][0]+o[i+1][0])/4;o[i][1]=(o[i-1][1]+2*o[i][1]+o[i+1][1])/4;}return o.map((q,i)=>[q[0],q[1],r.len*i/(o.length-1)]);}
  function build(r){const key='_ws'+S.future;if(r[key])return r[key];
    const C0=centre(r);/* arc length, then even samples of 4 m, each with its chainage */
    const cum=new Float64Array(C0.n);for(let i=1;i<C0.n;i++)cum[i]=cum[i-1]+Math.hypot(C0.X[i]-C0.X[i-1],C0.Y[i]-C0.Y[i-1]);const len=cum[C0.n-1],n=Math.max(3,Math.floor(len/STEP)+1);
    let X=new Float64Array(n),Y=new Float64Array(n);const CH=new Float64Array(n);for(let i=0,k=0;i<n;i++){const s=Math.min(len,i*STEP);while(k<C0.n-2&&cum[k+1]<s)k++;const f=cum[k+1]>cum[k]?(s-cum[k])/(cum[k+1]-cum[k]):0;X[i]=C0.X[k]+(C0.X[k+1]-C0.X[k])*f;Y[i]=C0.Y[k]+(C0.Y[k+1]-C0.Y[k])*f;CH[i]=C0.P[k]+(C0.P[k+1]-C0.P[k])*f;}
    const tang=()=>{const tx=new Float64Array(n),ty=new Float64Array(n);for(let i=0;i<n;i++){const a=Math.max(0,i-2),b=Math.min(n-1,i+2);let dx=X[b]-X[a],dy=Y[b]-Y[a];const l=Math.hypot(dx,dy)||1;tx[i]=dx/l;ty[i]=dy/l;}return[tx,ty];};
    let[TX,TY]=tang();const B=SEC.blocks(r);const sOfP=p=>{let lo=0,hi=n-1;while(lo<hi){const m=(lo+hi)>>1;if(CH[m]<p)lo=m+1;else hi=m;}return lo*STEP;};
    const blocks=B.map((b,i)=>{const M=SEC.model(r,b);const st=M.st.filter(q=>q.k!=='sw').map(q=>({...q}));let rw=st.reduce((s,q)=>s+q.w,0);const car=!(M.ped||M.part);let u=-rw/2;for(const q of st){q.u0=u;u+=q.w;q.u1=u;}
      const sw=M.st.filter(q=>q.k==='sw'),bk={'-1':null,'1':null};if(car)for(const q of sw)if(q.bike)bk[q.side]={w:q.bike.w,old:!!q.bike.old,two:!!(M.bike&&M.bike.two)};
      return{i,b,M,rw:car?rw:0,car,st:car?st:[],bk,pedBike:!car&&M.bike?{w:M.bike.two?3:1.8,old:M.bike.old,two:M.bike.two}:null,s0:i?sOfP(b.a):0,s1:i<B.length-1?sOfP(b.b):(n-1)*STEP};});
    const bi=new Uint16Array(n);for(let i=0,k=0;i<n;i++){while(k<blocks.length-1&&i*STEP>=blocks[k].s1)k++;bi[i]=k;}
    /* the walls on both sides; where the drawn carriageway would run into them, the line moves to the middle of the real gap */
    const LIM=45,dl=new Float64Array(n),dr=new Float64Array(n),sh=new Float64Array(n);const cast=()=>{for(let i=0;i<n;i++){const nx=TY[i],ny=-TX[i];dr[i]=ray(X[i],Y[i],nx,ny,LIM);dl[i]=ray(X[i],Y[i],-nx,-ny,LIM);}};
    cast();for(let i=0;i<n;i++){const need=blocks[bi[i]].rw/2+1.8;let d=0;if(dl[i]<need&&dr[i]<need)d=(dr[i]-dl[i])/2;else if(dl[i]<need)d=Math.min(need-dl[i],dr[i]-need);else if(dr[i]<need)d=-Math.min(need-dr[i],dl[i]-need);sh[i]=clamp(d,-7,7);}
    const sg=gauss(sh,14,STEP);if(sg.some(v=>Math.abs(v)>0.15)){for(let i=0;i<n;i++){X[i]+=TY[i]*sg[i];Y[i]-=TX[i]*sg[i];}[TX,TY]=tang();cast();}
    /* where the drawing is still wider than the gap between the walls, its strips narrow to fit */
    for(const q of blocks){if(!q.car)continue;const g=[];for(let i=Math.round(q.s0/STEP);i<=Math.round(q.s1/STEP)&&i<n;i++)if(Math.min(dl[i],dr[i])>1.2)g.push([dr[i],dl[i]]);if(!g.length)continue;const pc=f=>{const v=g.map(f).sort((a,b)=>a-b);return v[Math.floor(v.length*0.12)];};
      const w=sd=>q.bk[sd]?q.bk[sd].w+0.35:0,f=clamp(Math.min((pc(v=>v[0])-1.4)/(q.rw/2+w(1)),(pc(v=>v[1])-1.4)/(q.rw/2+w(-1))),0.5,1);if(f<0.995){q.rw*=f;for(const z of q.st){z.u0*=f;z.u1*=f;}for(const sd of [1,-1])if(q.bk[sd])q.bk[sd].w*=f;}}
    /* sidewalks: from the curb to the wall, at most 5 m (the rest is a front yard, or paved where there are shops) */
    const outer=(D,side)=>{const raw=new Float64Array(n);for(let i=0;i<n;i++){const q=blocks[bi[i]],bkw=q.bk[side]?q.bk[side].w:0;const w=q.car?Math.max(1.3,Math.min(D[i]-q.rw/2-0.1,(q.M.biz[side]>=2?6.5:4.6)+bkw)):clamp(D[i],2.5,Math.max(4,q.M.tot/2));raw[i]=q.rw/2+w;}
      const mn=new Float64Array(n);for(let i=0;i<n;i++){let v=1e9;for(let j=-1;j<=1;j++)v=Math.min(v,raw[clamp(i+j,0,n-1)]);mn[i]=v;}return gauss(mn,4,STEP);};
    const oR=outer(dr,1),oL=outer(dl,-1);
    const W={r,n,STEP,len:(n-1)*STEP,X,Y,TX,TY,CH,dl,dr,oL,oR,bi,blocks,sOfP};
    const at=(A,s)=>{const f=clamp(s/STEP,0,n-1),i=Math.min(n-2,Math.floor(f)),t=f-i;return A[i]+(A[i+1]-A[i])*t;};W.at=at;
    W.pos=(s,u)=>{const x=at(X,s),y=at(Y,s);let tx=at(TX,s),ty=at(TY,s);const l=Math.hypot(tx,ty)||1;tx/=l;ty/=l;/* past the two ends the line goes on straight */const o=s<0?s:s>W.len?s-W.len:0;return[x+tx*o+ty*u,y+ty*o-tx*u,tx,ty];};
    W.blockAt=s=>blocks[bi[clamp(Math.round(s/STEP),0,n-1)]];
    /* s and u of a map point near the street */
    W.proj=(x,y,lim)=>{let bd=(lim||60)**2,bi_=-1;for(let i=0;i<n;i++){const d=(X[i]-x)**2+(Y[i]-y)**2;if(d<bd){bd=d;bi_=i;}}if(bi_<0)return null;const dx=x-X[bi_],dy=y-Y[bi_];return[bi_*STEP+dx*TX[bi_]+dy*TY[bi_],dx*TY[bi_]-dy*TX[bi_]];};
    junctions(W);furniture(W);lines(W);return r[key]=W;}
  /* where other streets meet this one: the curb is cut there, on the side they come from */
  function roadW(e){if(EVSRC[e]>2||EPED[e]===1)return 2.6;if(ETYPE[e]&8)return PROTO_MAIN[e]?7:4.6;return PROTO_MAIN[e]?10:6;}
  function junctions(W){const own=new Set([...W.r.edges,...W.r.link]);const nodes=new Set();for(const e of W.r.edges){nodes.add(E[2*e]);nodes.add(E[2*e+1]);}const J=[];
    for(const nd of nodes)for(let q=off[nd];q<off[nd+1];q++){const e=ade[q];if(own.has(e)||ES[e]===W.r.sid)continue;const p=W.proj(NXY[2*nd],NXY[2*nd+1],30);if(!p)continue;const m=adj[q];const ux=NXY[2*m]-NXY[2*nd],uy=NXY[2*m+1]-NXY[2*nd+1],l=Math.hypot(ux,uy)||1;const i=clamp(Math.round(p[0]/W.STEP),0,W.n-1);const c=(ux*W.TY[i]-uy*W.TX[i])/l;if(Math.abs(c)<0.35)continue;
      const path=EVSRC[e]>2||EPED[e]===1,w=roadW(e);J.push({s:p[0]+(ux*W.TX[i]+uy*W.TY[i])/l/Math.max(0.35,Math.abs(c))*W.blockAt(p[0]).rw/2,side:c>0?1:-1,w:Math.min(18,w/Math.max(0.5,Math.abs(c))),path,e,name:goodName(SNAMES[ES[e]])?protoDisp(ES[e]):''});}
    J.sort((a,b)=>a.s-b.s);W.J=J;
    const cut=side=>{const o=[];for(const j of J){if(j.side!==side||j.path)continue;const a=j.s-j.w/2-1.4,b=j.s+j.w/2+1.4;const l=o[o.length-1];if(l&&a<=l[1]+3)l[1]=Math.max(l[1],b);else o.push([a,b]);}return o;};W.cut={'1':cut(1),'-1':cut(-1)};
    /* one pole per named cross street at a corner */
    const seen=[];W.signs=[];for(const j of J){if(!j.name||j.path)continue;if(seen.some(q=>q[0]===j.name&&Math.abs(q[1]-j.s)<90))continue;seen.push([j.name,j.s]);W.signs.push({s:j.s-j.w/2-2,side:j.side,name:j.name});}}
  const inCut=(W,side,s,m)=>W.cut[side].some(([a,b])=>s>a-(m||0)&&s<b+(m||0));
  /* signals and stops, brought to the curb of this street */
  function furniture(W){const xs=[];const n=SIG.length/2;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<W.n;i++){x0=Math.min(x0,W.X[i]);x1=Math.max(x1,W.X[i]);y0=Math.min(y0,W.Y[i]);y1=Math.max(y1,W.Y[i]);}const inb=(x,y,m)=>x>x0-m&&x<x1+m&&y>y0-m&&y<y1+m;
    const sg=[];for(let i=0;i<n;i++){if(!inb(SIG[2*i],SIG[2*i+1],40))continue;const p=W.proj(SIG[2*i],SIG[2*i+1],32);if(p&&Math.abs(p[1])<W.blockAt(p[0]).rw/2+14)sg.push(p[0]);}sg.sort((a,b)=>a-b);
    let last=-1e9;for(const s of sg){if(s-last<22)continue;last=s;const near=[...W.cut['1'],...W.cut['-1']].filter(([a,b])=>s>a-16&&s<b+16);if(near.length){const a=Math.min(...near.map(q=>q[0])),b=Math.max(...near.map(q=>q[1]));for(const q of [a-2.4,b+2.4])if(q>2&&q<W.len-2&&xs.every(z=>Math.abs(z.s-q)>9))xs.push({s:q,sig:true});}else if(xs.every(z=>Math.abs(z.s-s)>9))xs.push({s,sig:true});}
    W.zebra=xs.filter(z=>W.blockAt(z.s).car).sort((a,b)=>a.s-b.s);
    W.stops=[];for(let i=0;i<NSTOP;i++){const x=BUSSTOPS.xy[2*i],y=BUSSTOPS.xy[2*i+1];if(!inb(x,y,30))continue;const p=W.proj(x,y,30);if(!p||p[0]<0||p[0]>W.len)continue;const b=W.blockAt(p[0]);if(Math.abs(p[1])>b.rw/2+14||!b.car)continue;const side=p[1]>=0?1:-1;if(W.stops.some(q=>q.side===side&&Math.abs(q.s-p[0])<18))continue;W.stops.push({s:p[0],side,name:BUSSTOPS.n[i],i});}
    /* places beside the street, named on their side */
    W.names=[];const addN=(x,y,nm,kind)=>{if(!inb(x,y,70))return;const p=W.proj(x,y,70);if(!p||p[0]<0||p[0]>W.len||Math.abs(p[1])<W.blockAt(p[0]).rw/2)return;const side=p[1]>=0?1:-1;if(W.names.some(q=>q.name===nm||(q.side===side&&Math.abs(q.s-p[0])<28)))return;W.names.push({s:p[0],u:p[1],side,name:nm,kind});};
    DEST.forEach(o=>addN(o.x,o.y,o.n,1));PLACES.forEach(o=>addN(o.x,o.y,o.n,0));}
  /* trees with their real place; a big joined canopy becomes a few trees inside its circle. Trunks never stand on the carriageway */
  function treesIn(W,s0,s1,wide){const out=[],C_=CAN.cell;const a=W.pos(clamp((s0+s1)/2,0,W.len),0),R=(s1-s0)/2+wide;const gx0=Math.max(0,Math.floor((a[0]-R)/C_)-CAN.x0),gx1=Math.min(CAN.nx-1,Math.floor((a[0]+R)/C_)-CAN.x0),gy0=Math.max(0,Math.floor((a[1]-R)/C_)-CAN.y0),gy1=Math.min(CAN.ny-1,Math.floor((a[1]+R)/C_)-CAN.y0);
    for(let gy=gy0;gy<=gy1;gy++)for(let gx=gx0;gx<=gx1;gx++){const cid=gy*CAN.nx+gx;for(let t=CAN.start[cid];t<CAN.start[cid+1];t++){const X=CAN.xy[2*t],Y=CAN.xy[2*t+1],d=CAN.r[t];if(d<3)continue;const m=d<=13?1:Math.min(26,Math.round((d/9.5)**2*0.62));
        for(let q=0;q<m;q++){const rr=m===1?0:Math.sqrt((q+.5)/m)*(d/2-3),an=q*2.39996+t;const x=X+rr*Math.cos(an),y=Y+rr*Math.sin(an);const p=W.proj(x,y,wide+20);if(!p)continue;let[s,u]=p;if(s<s0||s>=s1||Math.abs(u)>wide)continue;const b=W.blockAt(s);const dm=m===1?d:8+((t*7+q*13)%10)/4;
          if(b.car&&Math.abs(u)<b.rw/2+0.75){const md=b.st.find(k=>k.k==='median');if(md&&u>md.u0-1&&u<md.u1+1){u=Math.abs(u-(md.u0+md.u1)/2)<1.6?(u<(md.u0+md.u1)/2?md.u0+0.8:md.u1-0.8):clamp(u,md.u0+0.7,md.u1-0.7);}else{const sd=u>=0?1:-1;u=sd*(b.rw/2+0.75);if(inCut(W,sd,s,0.6))continue;}}
          const sd=u>=0?1:-1;const wall=(sd>0?W.at(W.dr,clamp(s,0,W.len)):W.at(W.dl,clamp(s,0,W.len)));if(wall<40&&Math.abs(Math.abs(u)-wall)<0.8)u=sd*Math.max(b.rw/2+0.75,wall-0.9);
          out.push({s,u,d:clamp(dm,2.6,13),id:t*31+q});}}}
    return out;}
  /* where a person walks or rides: down the sidewalk, around trunks and poles; the middle of a boulevard; the bike path, or the lane when there is none */
  function lines(W){const n=W.n,mk=f=>{const A=new Float64Array(n);for(let i=0;i<n;i++)A[i]=f(i,W.blocks[W.bi[i]]);return A;};
    const T=treesIn(W,-20,W.len+20,24);W.T=T;
    const side=sd=>{const A=mk((i,b)=>{const o=sd>0?W.oR[i]:W.oL[i];if(!b.car)return sd*o*0.42;const bk=b.bk[sd]?b.bk[sd].w:0,a=b.rw/2+bk+0.55;return sd*(a+Math.max(0.35,Math.min(2,(o-a)*0.52)));});let G=gauss(A,9,W.STEP);
      const ob=T.filter(t=>t.u*sd>0).map(t=>[t.s,t.u]).concat(W.stops.filter(q=>q.side===sd).map(q=>[q.s,sd*(W.blockAt(q.s).rw/2+1.5),1.5]));const D=new Float64Array(n);
      for(const[s,u,ex] of ob){const i=Math.round(s/W.STEP);if(i<0||i>=n)continue;const g=G[i]-u,need=1.25+(ex||0),o=sd>0?W.oR[i]:W.oL[i];if(Math.abs(g)>=need)continue;let dir=g>=0?1:-1;/* outward when there is room, else toward the curb */if(sd*(u+dir*need)>o-0.35&&!ex)dir=-dir;const v=u+dir*need-G[i];if(Math.abs(v)>Math.abs(D[i]))D[i]=v;}
      for(let i=0;i<n;i++)if(D[i])for(let j=-2;j<=2;j++){const k=i+j;if(k<0||k>=n)continue;const v=D[i]*Math.exp(-0.5*(j/1)**2);if(Math.abs(v)>Math.abs(D[k])&&j)D[k]=v;}
      const O=new Float64Array(n);for(let i=0;i<n;i++)O[i]=G[i]+D[i];
      /* never through a wall: where the sidewalk closes, the way steps off the curb, as it does in the street */
      const wl=sd>0?W.dr:W.dl,cp=new Float64Array(n);for(let i=0;i<n;i++){let v=1e9;for(let j=-2;j<=2;j++)v=Math.min(v,wl[clamp(i+j,0,n-1)]);cp[i]=Math.max(0.6,v-0.6);}
      const lim=()=>{for(let i=0;i<n;i++)if(O[i]*sd>cp[i])O[i]=sd*cp[i];};lim();const Z=gauss(O,3,W.STEP);for(let i=0;i<n;i++)O[i]=Z[i];lim();return O;};
    W.walk={'1':side(1),'-1':side(-1)};
    const hasMed=W.blocks.some(b=>b.car&&b.M.blvd&&b.st.some(q=>q.k==='median'));W.med=hasMed;
    if(hasMed)W.walk['0']=gauss(mk((i,b)=>{const m=b.car&&b.st.find(q=>q.k==='median');return m?(m.u0+m.u1)/2+(m.bike?(m.u1-m.u0)*0.22:0):W.walk['1'][i];}),7,W.STEP);
    /* riding: with a path, on it; without one, in the right-hand lane with the cars */
    W.ride=new Float64Array(n);W.onPath=new Uint8Array(n);for(let i=0;i<n;i++){const b=W.blocks[W.bi[i]];let u=0,p=0;
      if(!b.car){u=b.pedBike?0:W.oR[i]*0.2;p=b.pedBike?1:0;}
      else{const rd=b.st.find(q=>q.k==='bike'),md=b.st.find(q=>q.k==='median'&&q.bike);if(rd){u=(rd.u0+rd.u1)/2+(rd.two?0.7:0);p=1;}else if(md){u=(md.u0+md.u1)/2-(md.u1-md.u0)*0.22;p=1;}
        else if(b.bk['1']){u=b.rw/2+b.bk['1'].w/2+(b.bk['1'].two?0.7:0);p=1;}else if(b.bk['-1']){u=-(b.rw/2+b.bk['-1'].w/2)+(b.bk['-1'].two?0.7:0);p=1;}
        else{const ln=b.st.filter(q=>q.k==='lane'&&q.dir===1).pop()||b.st.filter(q=>q.k==='lane').pop();u=ln?ln.u1-(b.M.park>=1?1.05:0.8):0;}}
      W.ride[i]=u;W.onPath[i]=p;}
    W.ride=gauss(W.ride,5,W.STEP);}
  /* a building standing over the carriageway (a bridge between two wings): it starts above the traffic */
  function spans(W,Q,a,b){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let k=a;k<b;k+=2){x0=Math.min(x0,Q[k]);x1=Math.max(x1,Q[k]);y0=Math.min(y0,Q[k+1]);y1=Math.max(y1,Q[k+1]);}for(let i=0;i<W.n;i++){const x=W.X[i],y=W.Y[i];if(x<x0||x>x1||y<y0||y>y1)continue;let c=false;for(let k=a,j=b-2;k<b;j=k,k+=2){const yi=Q[k+1],yj=Q[j+1];if((yi>y)!==(yj>y)&&x<(Q[j]-Q[k])*(y-yi)/(yj-yi)+Q[k])c=!c;}if(c)return 1;}return 0;}
  function inGreen(x,y){const Q=BL.green;if(!GBB)GBB=polyBB(Q);for(let i=0;i<Q.n;i++){if(x<GBB[4*i]||x>GBB[4*i+2]||y<GBB[4*i+1]||y>GBB[4*i+3])continue;let c=false;for(let k=Q.st[i],j=Q.st[i+1]-2;k<Q.st[i+1];j=k,k+=2){const yi=Q.xy[k+1],yj=Q.xy[j+1];if((yi>y)!==(yj>y)&&x<(Q.xy[j]-Q.xy[k])*(y-yi)/(yj-yi)+Q.xy[k])c=!c;}if(c)return true;}return false;}
  /* everything within a stretch of the street, for the scene and the plan */
  function chunk(W,s0,s1,wide){wide=wide||110;const c=W.pos(clamp((s0+s1)/2,0,W.len),0),R=(s1-s0)/2+wide,x0=c[0]-R,y0=c[1]-R,x1=c[0]+R,y1=c[1]+R;const L=BL.bld,out={bld:[],roads:[],green:[],sand:[],sea:[],water:[]};const mid=(x,y)=>{const p=W.proj(x,y,wide+60);return p&&Math.abs(p[1])<=wide+30?p[0]:null;};
    const own=(s)=>s!=null&&(s>=s0||(s0<=0&&s<0))&&(s<s1||(s1>=W.len&&s>=s1));
    for(const i of bldNear(x0,y0,x1,y1)){const a=L.st[i],b=L.st[i+1];let mx=0,my=0;for(let k=a;k<b;k+=2){mx+=L.xy[k];my+=L.xy[k+1];}const m=(b-a)/2;if(!own(mid(mx/m,my/m)))continue;out.bld.push({i,xy:L.xy.subarray(a,b),fl:Math.max(1,L.ex[i]||1),over:spans(W,L.xy,a,b)});}
    const mine=new Set([...W.r.edges,...W.r.link]);for(let e=0;e<M;e++){if(EMX[e]<x0||EMX[e]>x1||EMY[e]<y0||EMY[e]>y1||mine.has(e))continue;if(!own(mid(EMX[e],EMY[e])))continue;const a=E[2*e],b=E[2*e+1];out.roads.push([NXY[2*a],NXY[2*a+1],NXY[2*b],NXY[2*b+1],roadW(e),EVSRC[e]>2||EPED[e]===1?1:0]);}
    const pol=(Q,bb,to)=>{if(!Q)return;for(let i=0;i<Q.n;i++){if(bb[4*i+2]<x0||bb[4*i]>x1||bb[4*i+3]<y0||bb[4*i+1]>y1)continue;to.push({i,xy:Q.xy.subarray(Q.st[i],Q.st[i+1])});}};
    if(!GBB)GBB=polyBB(BL.green);pol(BL.green,GBB,out.green);if(!BL.beach._bb)BL.beach._bb=polyBB(BL.beach);pol(BL.beach,BL.beach._bb,out.sand);if(BL.sea&&!BL.sea._bb)BL.sea._bb=polyBB(BL.sea);pol(BL.sea,BL.sea&&BL.sea._bb,out.sea);if(BL.water&&!BL.water._bb)BL.water._bb=polyBB(BL.water);pol(BL.water,BL.water&&BL.water._bb,out.water);
    out.trees=treesIn(W,s0<=0?-60:s0,s1>=W.len?W.len+60:s1,Math.min(wide,70));
    out.shops=[];for(let i=0;i<BIZG.length;i++){if(BIZG[i]<1||BIZG[i]>5)continue;const x=BIZXY[2*i],y=BIZXY[2*i+1];if(x<x0||x>x1||y<y0||y>y1)continue;const p=W.proj(x,y,45);if(!p||p[0]<s0||p[0]>=s1)continue;/* a business behind the front row belongs to another street */const wl=W.at(p[1]>=0?W.dr:W.dl,clamp(p[0],0,W.len));if(Math.abs(p[1])>wl+12)continue;out.shops.push({x,y,s:p[0],u:p[1],g:BIZG[i]});}
    return out;}
  /* tall buildings on the skyline, by floors */
  function skyline(x,y,R,minFl){const L=BL.bld,o=[];for(let i=0;i<L.n;i++){if(L.ex[i]<minFl||Math.hypot(BLD_CX[i]-x,BLD_CY[i]-y)>R)continue;o.push({i,xy:L.xy.subarray(L.st[i],L.st[i+1]),fl:L.ex[i]});}return o;}
  return {build,chunk,skyline,inCut,inGreen,roadW};})();
/* walk-data: end */
