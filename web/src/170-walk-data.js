/* walk-data: begin */
/* the street in metres, for walking it (docs/ARCHITECTURE.md, street view): one smooth centre line, the strips of SEC.model laid along it, the real
   distance to the buildings on each side, and what stands beside it. Both views read this: the eye-level scene (street3d.js) and the
   plan under the map, so they always show the same street. u is metres from the centre line, right of the walking direction positive */
const WSTREET=(()=>{
  const STEP=4,GC=40;let BG=null;
  /* the ground as the city plans it (data/pub.json, tools/gis/merge_public.py): public ground, its edge (the property line), the edge that faces
     the sand, palms, zebra crossings and the names over shop doors. Loaded the first time someone goes down to a street */
  let PUB=null,pubP=null;
  function load(){return pubP||(pubP=fetch('pub.json').then(q=>{if(!q.ok)throw 0;return q.json();}).then(d=>{PUB=unpack(d);}).catch(()=>{pubP=null;}));}
  function unpack(d){const k=1/d.scale,I=s=>dec(s,Int16Array),cells=()=>new Map(),put=(G,x0,y0,x1,y1,v)=>{for(let gx=Math.floor(x0/GC);gx<=Math.floor(x1/GC);gx++)for(let gy=Math.floor(y0/GC);gy<=Math.floor(y1/GC);gy++){const c=gx+','+gy;let a=G.get(c);if(!a)G.set(c,a=[]);a.push(v);}};
    const rings=o=>{const n=dec(o.cnt,Uint16Array),q=I(o.xy),out=[];let at=0;for(let i=0;i<n.length;i++){const xy=Float32Array.from(q.subarray(at,at+n[i]*2),v=>v*k);at+=n[i]*2;out.push(xy);}return out;};
    const R=rings(d.pub),hole=dec(d.pub.hole,Uint8Array),pub=[],G=cells();
    R.forEach((xy,i)=>{if(hole[i]&&pub.length){pub[pub.length-1].holes.push(xy);return;}let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let j=0;j<xy.length;j+=2){x0=Math.min(x0,xy[j]);x1=Math.max(x1,xy[j]);y0=Math.min(y0,xy[j+1]);y1=Math.max(y1,xy[j+1]);}pub.push({i:pub.length,xy,holes:[],bb:[x0,y0,x1,y1]});});
    for(const o of pub)put(G,...o.bb,o.i);
    const segs=o=>{const S_=[],g=cells();for(const xy of rings(o))for(let j=0;j+3<xy.length;j+=2){const a=[xy[j],xy[j+1],xy[j+2],xy[j+3]];put(g,Math.min(a[0],a[2]),Math.min(a[1],a[3]),Math.max(a[0],a[2]),Math.max(a[1],a[3]),S_.length);S_.push(a);}return{S:S_,g};};
    const pts=s=>{const q=I(s),g=cells();for(let j=0;j<q.length;j+=2){const x=q[j]*k,y=q[j+1]*k;put(g,x,y,x,y,[x,y,j>>1]);}return g;};
    return{pub,G,line:segs(d.line),rail:segs(d.rail),palms:pts(d.palms),zebra:pts(d.zebra),shops:pts(d.shops.xy),names:d.shops.n};}
  function near(G,x0,y0,x1,y1){const s=new Set();for(let gx=Math.floor(x0/GC);gx<=Math.floor(x1/GC);gx++)for(let gy=Math.floor(y0/GC);gy<=Math.floor(y1/GC);gy++){const a=G.get(gx+','+gy);if(a)for(const v of a)s.add(v);}return s;}
  const within=(xy,x,y)=>{let c=false;for(let k=0,j=xy.length-2;k<xy.length;j=k,k+=2){const yi=xy[k+1],yj=xy[j+1];if((yi>y)!==(yj>y)&&x<(xy[j]-xy[k])*(y-yi)/(yj-yi)+xy[k])c=!c;}return c;};
  /* is this point public ground */
  function isPub(x,y){if(!PUB)return false;const a=PUB.G.get(Math.floor(x/GC)+','+Math.floor(y/GC));if(!a)return false;for(const i of a){const o=PUB.pub[i],b=o.bb;if(x<b[0]||x>b[2]||y<b[1]||y>b[3]||!within(o.xy,x,y))continue;if(!o.holes.some(h=>within(h,x,y)))return true;}return false;}
  /* distance along a ray to the edge of the public ground, up to lim */
  function edgeRay(x,y,dx,dy,lim){let best=lim;for(const L of [PUB.line,PUB.rail])for(const i of near(L.g,Math.min(x,x+dx*lim),Math.min(y,y+dy*lim),Math.max(x,x+dx*lim),Math.max(y,y+dy*lim))){const q=L.S[i],ax=q[0]-x,ay=q[1]-y,bx=q[2]-q[0],by=q[3]-q[1],den=dx*by-dy*bx;if(Math.abs(den)<1e-9)continue;const t=(ax*by-ay*bx)/den,u=(ax*dy-ay*dx)/den;if(t>0.05&&t<best&&u>=0&&u<=1)best=t;}return best;}
  /* buildings by 40 m cells */
  function bgrid(){if(BG)return BG;BG=new Map();const L=BL.bld;for(let i=0;i<L.n;i++){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let k=L.st[i];k<L.st[i+1];k+=2){const x=L.xy[k],y=L.xy[k+1];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
      for(let gx=Math.floor(x0/GC);gx<=Math.floor(x1/GC);gx++)for(let gy=Math.floor(y0/GC);gy<=Math.floor(y1/GC);gy++){const k=gx+','+gy;let a=BG.get(k);if(!a)BG.set(k,a=[]);a.push(i);}}return BG;}
  function bldNear(x0,y0,x1,y1){const g=bgrid(),s=new Set();for(let gx=Math.floor(x0/GC);gx<=Math.floor(x1/GC);gx++)for(let gy=Math.floor(y0/GC);gy<=Math.floor(y1/GC);gy++){const a=g.get(gx+','+gy);if(a)for(const i of a)s.add(i);}return s;}
  /* a kiosk: up to 220 m², one or two floors. In the middle of a boulevard or of a street without cars it is not the wall of the street */
  let KS=null;function kiosk(i){const L=BL.bld;if(!KS)KS=new Int8Array(L.n);if(!KS[i]){let A=0;for(let k=L.st[i],j=L.st[i+1]-2;k<L.st[i+1];j=k,k+=2)A+=L.xy[j]*L.xy[k+1]-L.xy[k]*L.xy[j+1];KS[i]=Math.abs(A)/2<=220&&(L.ex[i]||1)<=2?1:-1;}return KS[i]===1;}
  /* distance along a ray to the first building wall, up to lim */
  function ray(x,y,dx,dy,lim,skip){const L=BL.bld,ids=bldNear(Math.min(x,x+dx*lim),Math.min(y,y+dy*lim),Math.max(x,x+dx*lim),Math.max(y,y+dy*lim));let best=lim;
    for(const i of ids){if(skip&&skip(i))continue;const a=L.st[i],b=L.st[i+1];for(let k=a,j=b-2;k<b;j=k,k+=2){const ax=L.xy[j]-x,ay=L.xy[j+1]-y,bx=L.xy[k]-L.xy[j],by=L.xy[k+1]-L.xy[j+1];const den=dx*by-dy*bx;if(Math.abs(den)<1e-9)continue;const t=(ax*by-ay*bx)/den,q=(ax*dy-ay*dx)/den;if(t>0.05&&t<best&&q>=0&&q<=1)best=t;}}return best;}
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
  /* fx: the street after a proposal. {id, p0, p1: the stretch in metres of chainage, strips(M): its cross-section after, and what else changes: see FIXV}. Same line, same walls: only the
     strips of the stretch, and what stands on them, are others */
  function build(r,fx){load();const key='_ws'+S.future+(PUB?'p':'')+(fx?'~'+fx.id:'');if(r[key])return r[key];
    const C0=centre(r);/* arc length, then even samples of 4 m, each with its chainage */
    const cum=new Float64Array(C0.n);for(let i=1;i<C0.n;i++)cum[i]=cum[i-1]+Math.hypot(C0.X[i]-C0.X[i-1],C0.Y[i]-C0.Y[i-1]);const len=cum[C0.n-1],n=Math.max(3,Math.floor(len/STEP)+1);
    let X=new Float64Array(n),Y=new Float64Array(n);const CH=new Float64Array(n);for(let i=0,k=0;i<n;i++){const s=Math.min(len,i*STEP);while(k<C0.n-2&&cum[k+1]<s)k++;const f=cum[k+1]>cum[k]?(s-cum[k])/(cum[k+1]-cum[k]):0;X[i]=C0.X[k]+(C0.X[k+1]-C0.X[k])*f;Y[i]=C0.Y[k]+(C0.Y[k+1]-C0.Y[k])*f;CH[i]=C0.P[k]+(C0.P[k+1]-C0.P[k])*f;}
    const tang=()=>{const tx=new Float64Array(n),ty=new Float64Array(n);for(let i=0;i<n;i++){const a=Math.max(0,i-2),b=Math.min(n-1,i+2);let dx=X[b]-X[a],dy=Y[b]-Y[a];const l=Math.hypot(dx,dy)||1;tx[i]=dx/l;ty[i]=dy/l;}return[tx,ty];};
    let[TX,TY]=tang();const B=SEC.blocks(r);const sOfP=p=>{let lo=0,hi=n-1;while(lo<hi){const m=(lo+hi)>>1;if(CH[m]<p)lo=m+1;else hi=m;}return lo*STEP;};
    const block=(b,i,M,s0,s1,on)=>{const st=M.st.filter(q=>q.k!=='sw').map(q=>({...q}));let rw=st.reduce((s,q)=>s+q.w,0);const car=!(M.ped||M.part||M.st.some(q=>q.k==='sw'&&q.flex));let u=-rw/2;for(const q of st){q.u0=u;u+=q.w;q.u1=u;}
      const sw=M.st.filter(q=>q.k==='sw'),bk={'-1':null,'1':null};if(car)for(const q of sw)if(q.bike)bk[q.side]={w:q.bike.w,old:!!q.bike.old,two:!!q.bike.two,nodir:!!q.bike.nodir};
      return{i,b,M,rw:car?rw:0,car,st:car?st:[],bk,pedBike:!car&&M.bike?{w:M.bike.two||M.bike.both?3:1.8,old:M.bike.old,two:M.bike.two||M.bike.both}:null,s0,s1,fx:on?fx:null};};
    const F0=fx?clamp(sOfP(fx.p0),0,(n-1)*STEP):0,F1=fx?clamp(sOfP(fx.p1),0,(n-1)*STEP):0,blocks=[];
    B.forEach((b,i)=>{const M=SEC.model(r,b),s0=i?sOfP(b.a):0,s1=i<B.length-1?sOfP(b.b):(n-1)*STEP;if(!fx||F1<=s0+STEP||F0>=s1-STEP||F1-F0<STEP){blocks.push(block(b,i,M,s0,s1));return;}
      const a=F0>s0+STEP?F0:s0,z=F1<s1-STEP?F1:s1;if(a>s0)blocks.push(block(b,i,M,s0,a));blocks.push(block(b,i,fx.strips?fx.strips(M):M,a,z,true));if(z<s1)blocks.push(block(b,i,M,z,s1));});
    const bi=new Uint16Array(n);for(let i=0,k=0;i<n;i++){while(k<blocks.length-1&&i*STEP>=blocks[k].s1)k++;bi[i]=k;}
    /* the walls on both sides; where the drawn carriageway would run into them, the line moves to the middle of the real gap */
    const LIM=45,dl=new Float64Array(n),dr=new Float64Array(n),sh=new Float64Array(n);const cast=()=>{for(let i=0;i<n;i++){const nx=TY[i],ny=-TX[i],q=blocks[bi[i]],sk=!q.car||q.M.blvd?kiosk:null;dr[i]=ray(X[i],Y[i],nx,ny,LIM,sk);dl[i]=ray(X[i],Y[i],-nx,-ny,LIM,sk);}};
    cast();for(let i=0;i<n;i++){const need=blocks[bi[i]].rw/2+1.8;let d=0;if(dl[i]<need&&dr[i]<need)d=(dr[i]-dl[i])/2;else if(dl[i]<need)d=Math.min(need-dl[i],dr[i]-need);else if(dr[i]<need)d=-Math.min(need-dr[i],dl[i]-need);sh[i]=clamp(d,-7,7);}
    const sg=gauss(sh,14,STEP);if(sg.some(v=>Math.abs(v)>0.15)){for(let i=0;i<n;i++){X[i]+=TY[i]*sg[i];Y[i]-=TX[i]*sg[i];}[TX,TY]=tang();cast();}
    /* the property line on each side, where the line of the street runs on public ground: the cross-section fits between the two */
    const pl=new Float64Array(n).fill(LIM),pr=new Float64Array(n).fill(LIM);if(PUB)for(let i=0;i<n;i++){if(!isPub(X[i],Y[i]))continue;const nx=TY[i],ny=-TX[i];pr[i]=edgeRay(X[i],Y[i],nx,ny,LIM);pl[i]=edgeRay(X[i],Y[i],-nx,-ny,LIM);}
    /* a line closer than a lane is a gap between two parcels or a median, not the edge of the street */
    const room=(D,P_,i)=>P_[i]>3.5?Math.min(D[i],P_[i]):D[i];
    /* where the drawing is still wider than the gap between the walls, its strips narrow to fit */
    for(const q of blocks){if(!q.car)continue;const g=[];for(let i=Math.round(q.s0/STEP);i<=Math.round(q.s1/STEP)&&i<n;i++)if(Math.min(dl[i],dr[i])>1.2)g.push([room(dr,pr,i),room(dl,pl,i)]);if(!g.length)continue;const pc=f=>{const v=g.map(f).sort((a,b)=>a-b);return v[Math.floor(v.length*0.12)];};
      const w=sd=>q.bk[sd]?q.bk[sd].w+0.35:0,f=clamp(Math.min((pc(v=>v[0])-1.4)/(q.rw/2+w(1)),(pc(v=>v[1])-1.4)/(q.rw/2+w(-1))),0.5,1);if(f<0.995){q.rw*=f;for(const z of q.st){z.u0*=f;z.u1*=f;}for(const sd of [1,-1])if(q.bk[sd])q.bk[sd].w*=f;}}
    /* sidewalks: from the curb to the wall, at most 5 m (the rest is a front yard, or paved where there are shops) */
    const outer=(W_,side)=>{const raw=new Float64Array(n),P_=side>0?pr:pl,D=Float64Array.from(W_,(v,i)=>P_[i]>blocks[bi[i]].rw/2+1.4?Math.min(v,P_[i]):v);for(let i=0;i<n;i++){const q=blocks[bi[i]],bkw=q.bk[side]?q.bk[side].w:0;const w=q.car?Math.max(1.3,Math.min(D[i]-q.rw/2-0.1,(q.M.biz[side]>=2?6.5:4.6)+bkw)):clamp(D[i],2.5,Math.max(4,q.M.tot/2));raw[i]=q.rw/2+w;}
      const mn=new Float64Array(n);for(let i=0;i<n;i++){let v=1e9;for(let j=-1;j<=1;j++)v=Math.min(v,raw[clamp(i+j,0,n-1)]);mn[i]=v;}return gauss(mn,4,STEP);};
    const oR=outer(dr,1),oL=outer(dl,-1);
    const W={r,n,STEP,len:(n-1)*STEP,X,Y,TX,TY,CH,dl,dr,pl,pr,oL,oR,bi,blocks,sOfP,fx:fx||null,f0:F0,f1:F1};
    const at=(A,s)=>{const f=clamp(s/STEP,0,n-1),i=Math.min(n-2,Math.floor(f)),t=f-i;return A[i]+(A[i+1]-A[i])*t;};W.at=at;
    W.pos=(s,u)=>{const x=at(X,s),y=at(Y,s);let tx=at(TX,s),ty=at(TY,s);const l=Math.hypot(tx,ty)||1;tx/=l;ty/=l;/* past the two ends the line goes on straight */const o=s<0?s:s>W.len?s-W.len:0;return[x+tx*o+ty*u,y+ty*o-tx*u,tx,ty];};
    W.blockAt=s=>blocks[bi[clamp(Math.round(s/STEP),0,n-1)]];
    /* s and u of a map point near the street */
    const PC=32,PG=new Map();for(let i=0;i<n;i++){const k=Math.floor(X[i]/PC)*4096+Math.floor(Y[i]/PC);let a=PG.get(k);if(!a)PG.set(k,a=[]);a.push(i);}
    W.proj=(x,y,lim)=>{lim=lim||60;let bd=lim*lim,bi_=-1;const gx=Math.floor(x/PC),gy=Math.floor(y/PC),R=Math.ceil(lim/PC);for(let r=0;r<=R;r++){if(bi_>=0&&(r-1)*PC>Math.sqrt(bd))break;for(let i_=gx-r;i_<=gx+r;i_++)for(let j=gy-r;j<=gy+r;j+=Math.abs(i_-gx)===r?1:2*r||1){const a=PG.get(i_*4096+j);if(a)for(const i of a){const d=(X[i]-x)**2+(Y[i]-y)**2;if(d<bd||d===bd&&i<bi_){bd=d;bi_=i;}}}}if(bi_<0)return null;const dx=x-X[bi_],dy=y-Y[bi_];return[bi_*STEP+dx*TX[bi_]+dy*TY[bi_],dx*TY[bi_]-dy*TX[bi_]];};
    W.isl=islands(W);junctions(W);furniture(W);lines(W);if(fx)FIXV.dress(W,fx);return r[key]=W;}
  /* kiosks on a boulevard: the drawing narrows the real middle strip, so one that falls on the drawn road is moved with it, across the street only. {building: metres} */
  function islands(W){const o=new Map(),Q=BL.bld,seen=new Set();for(let k=0;k<W.n;k++){const b=W.blocks[W.bi[k]],m=b.car&&b.st.find(q=>q.k==='median');if(!m)continue;const h=b.rw/2+.6;for(const i of bldNear(W.X[k]-h,W.Y[k]-h,W.X[k]+h,W.Y[k]+h)){if(seen.has(i)||!kiosk(i))continue;let a=1e9,z=-1e9,far=false;for(let j=Q.st[i];j<Q.st[i+1];j+=2){const p=W.proj(Q.xy[j],Q.xy[j+1],40);if(!p){far=true;break;}a=Math.min(a,p[1]);z=Math.max(z,p[1]);}if(far||z<-h||a>h)continue;seen.add(i);
        const m0=m.u0+.4,m1=m.u1-.4,du=z-a>m1-m0?(m0+m1-a-z)/2:a<m0?m0-a:z>m1?m1-z:0;/* one that stands by the outer curb is on the sidewalk, not in the middle */if(Math.abs(du)<=5)o.set(i,du);}}return o;}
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
    /* and the zebra crossings the aerial photo shows, without a signal */
    if(PUB)for(const c of near(PUB.zebra,x0-20,y0-20,x1+20,y1+20)){const p=W.proj(c[0],c[1],20);if(!p||p[0]<2||p[0]>W.len-2||Math.abs(p[1])>W.blockAt(p[0]).rw/2+2||xs.some(z=>Math.abs(z.s-p[0])<14))continue;xs.push({s:p[0],sig:false});}
    W.zebra=xs.filter(z=>W.blockAt(z.s).car).sort((a,b)=>a.s-b.s);
    W.stops=[];for(let i=0;i<NSTOP;i++){const x=BUSSTOPS.xy[2*i],y=BUSSTOPS.xy[2*i+1];if(!inb(x,y,30))continue;const p=W.proj(x,y,30);if(!p||p[0]<0||p[0]>W.len)continue;const b=W.blockAt(p[0]);if(Math.abs(p[1])>b.rw/2+14||!b.car)continue;const side=p[1]>=0?1:-1;if(W.stops.some(q=>q.side===side&&Math.abs(q.s-p[0])<18))continue;W.stops.push({s:p[0],side,name:BUSSTOPS.n[i],i});}
    /* places beside the street, named on their side */
    W.names=[];const addN=(x,y,nm,kind)=>{if(!inb(x,y,70))return;const p=W.proj(x,y,70);if(!p||p[0]<0||p[0]>W.len||Math.abs(p[1])<W.blockAt(p[0]).rw/2)return;const side=p[1]>=0?1:-1;if(W.names.some(q=>q.name===nm||(q.side===side&&Math.abs(q.s-p[0])<28)))return;W.names.push({s:p[0],u:p[1],side,name:nm,kind});};
    DEST.forEach(o=>addN(o.x,o.y,o.n,1));PLACES.forEach(o=>addN(o.x,o.y,o.n,0));}
  /* trees with their real place; a big joined canopy becomes a few trees inside its circle. Trunks never stand on the carriageway */
  function treesIn(W,s0,s1,wide){const out=[],C_=CAN.cell;const a=W.pos(clamp((s0+s1)/2,0,W.len),0),R=(s1-s0)/2+wide;const gx0=Math.max(0,Math.floor((a[0]-R)/C_)-CAN.x0),gx1=Math.min(CAN.nx-1,Math.floor((a[0]+R)/C_)-CAN.x0),gy0=Math.max(0,Math.floor((a[1]-R)/C_)-CAN.y0),gy1=Math.min(CAN.ny-1,Math.floor((a[1]+R)/C_)-CAN.y0);
    /* a boulevard with a walkable middle: two even rows along it, a tree every ROW metres, only where a crown of the canopy survey
       covers the spot. The survey gives the crowns, not the trunks: the rows are how the drawing sets them down */
    const ROW=8,rows=b=>{const m=b.car&&b.M.blvd&&b.st.find(k=>k.k==='median'&&k.walk);return m&&m.u1-m.u0>=5?{m,u:[m.u0+(m.bike?.65:.8),m.u1-.8]}:null;};
    const spot=(s,u)=>{if(s<0||s>W.len||W.zebra.some(z=>Math.abs(z.s-s)<3.5))return 0;const p=W.pos(s,u);return crownAt(p[0],p[1]);};
    for(let k=Math.ceil((s0-ROW/2)/ROW),s=k*ROW+ROW/2;s<s1;k++,s+=ROW){const R_=s>=0&&s<=W.len&&rows(W.blockAt(s));if(!R_)continue;R_.u.forEach((u,j)=>{const d=Math.abs(u)<=wide&&spot(s,u);if(d)out.push({s,u,d:d>13?9:clamp(d,6.5,10),id:1e8+k*2+j});});}
    for(let gy=gy0;gy<=gy1;gy++)for(let gx=gx0;gx<=gx1;gx++){const cid=gy*CAN.nx+gx;for(let t=CAN.start[cid];t<CAN.start[cid+1];t++){const X=CAN.xy[2*t],Y=CAN.xy[2*t+1],d=CAN.r[t];if(d<3)continue;const m=d<=13?1:Math.min(26,Math.round((d/9.5)**2*0.62));
        for(let q=0;q<m;q++){const rr=m===1?0:Math.sqrt((q+.5)/m)*(d/2-3),an=q*2.39996+t;const x=X+rr*Math.cos(an),y=Y+rr*Math.sin(an);const p=W.proj(x,y,wide+20);if(!p)continue;let[s,u]=p;if(s<s0||s>=s1||Math.abs(u)>wide)continue;const b=W.blockAt(s);const dm=m===1?d:8+((t*7+q*13)%10)/4;
          /* in the middle of such a boulevard a crown joins its row, and where the row already has a tree it is that tree */
          const R_=rows(b);if(R_&&u>R_.m.u0-1&&u<R_.m.u1+1){u=R_.u[u<(R_.m.u0+R_.m.u1)/2?0:1];if(spot(Math.floor(s/ROW)*ROW+ROW/2,u))continue;}
          const eg=q_=>b.rw/2+(b.bk[q_]?b.bk[q_].w+0.35:0)+(b.bk[q_]?0.5:0.75);if(b.car&&Math.abs(u)<eg(u>=0?1:-1)){const md=b.st.find(k=>k.k==='median');if(md&&u>md.u0-1&&u<md.u1+1){u=Math.abs(u-(md.u0+md.u1)/2)<1.6?(u<(md.u0+md.u1)/2?md.u0+0.8:md.u1-0.8):clamp(u,md.u0+0.7,md.u1-0.7);}else{const sd=u>=0?1:-1;u=sd*eg(sd);if(inCut(W,sd,s,0.6))continue;}}
          const sd=u>=0?1:-1;const wall=(sd>0?W.at(W.dr,clamp(s,0,W.len)):W.at(W.dl,clamp(s,0,W.len)));if(wall<40&&Math.abs(Math.abs(u)-wall)<0.8)u=sd*Math.max(b.car?eg(sd):0,wall-0.9);
          out.push({s,u,d:clamp(dm,2.6,13),id:t*31+q});}}}
    return out;}
  /* the diameter of the widest crown of the canopy survey that covers a point, 0 where there is none */
  function crownAt(x,y){const C_=CAN.cell,gx=Math.floor(x/C_)-CAN.x0,gy=Math.floor(y/C_)-CAN.y0;let best=0;for(let j=Math.max(0,gy-1);j<=Math.min(CAN.ny-1,gy+1);j++)for(let i=Math.max(0,gx-1);i<=Math.min(CAN.nx-1,gx+1);i++){const c=j*CAN.nx+i;for(let t=CAN.start[c];t<CAN.start[c+1];t++){const d=CAN.r[t];if(d>=3&&d>best&&Math.hypot(CAN.xy[2*t]-x,CAN.xy[2*t+1]-y)<=d/2)best=d;}}return best;}
  /* where a person would like to walk: down the sidewalk, or the middle of a boulevard. The street view finds the way around trunks, poles, tables and people */
  function lines(W){const n=W.n,mk=f=>{const A=new Float64Array(n);for(let i=0;i<n;i++)A[i]=f(i,W.blocks[W.bi[i]]);return A;};
    W.T=treesIn(W,-20,W.len+20,24);
    const side=sd=>gauss(mk((i,b)=>{const o=sd>0?W.oR[i]:W.oL[i];if(!b.car)return sd*o*0.42;const bk=b.bk[sd]?b.bk[sd].w+0.35:0,a=b.rw/2+bk+0.55;return sd*(a+Math.max(0.35,Math.min(2,(o-a)*0.52)));}),9,W.STEP);
    W.walk={'1':side(1),'-1':side(-1)};
    const hasMed=W.blocks.some(b=>b.car&&b.M.blvd&&b.st.some(q=>q.k==='median'));W.med=hasMed;
    if(hasMed)W.walk['0']=gauss(mk((i,b)=>{const m=b.car&&b.st.find(q=>q.k==='median');return m?(m.u0+m.u1)/2+(m.bike?(m.u1-m.u0)*0.22:0):W.walk['1'][i];}),7,W.STEP);}
  /* the paths of a block in street coordinates: {u0, u1, two, serves}. A path of one direction serves whoever has it on the right */
  function paths(b){const o=[],h=b.rw/2;if(!b.car){if(b.pedBike)o.push({u0:-b.pedBike.w/2,u1:b.pedBike.w/2,two:true,serves:0,k:'ped'});return o;}
    for(const q of b.st)if(q.k==='bike')o.push({u0:q.u0,u1:q.u1,two:!!q.two,serves:q.two?0:q.side,k:'road'});else if(q.k==='median'&&q.bike){const m=(q.u0+q.u1)/2-(q.u1-q.u0)*.22;o.push({u0:m-1.2,u1:m+1.2,two:true,serves:0,k:'median',A:q.u0+.5,B:q.u1-.5});}
    for(const sd of [1,-1])if(b.bk[sd]){const a=h+.35,z=a+b.bk[sd].w;o.push({u0:sd>0?a:-z,u1:sd>0?z:-a,two:b.bk[sd].two,serves:b.bk[sd].two?0:sd,k:'walk'});}return o;}
  /* where one rides, going one way along the street (d: 1 with the chainage): on a path that serves that way, else on the road, in the lane that runs that way.
     why: 'path'; 'road' where there is no path; 'other' where the only path serves the other way; 'against' where the street is one-way, the other way, and no path helps;
     'allowed' where it is one-way for cars alone; 'free' where there are no cars. Against the traffic one gets off and walks the bicycle on the sidewalk (foot) */
  function rideAt(b,d){const P=paths(b),ok=P.filter(q=>q.two||q.serves===d).sort((x,y)=>(y.serves===d)-(x.serves===d)||d*((y.u0+y.u1)-(x.u0+x.u1)))[0];
    if(ok){const m=(ok.u0+ok.u1)/2,w=ok.u1-ok.u0;return{why:'path',A:ok.A,B:ok.B,u0:ok.u0+.3,u1:ok.u1-.3,u:ok.two&&w>=2.2?m+d*Math.min(.75,w*.25):m};}
    if(!b.car){const o=Math.max(2,b.M.tot/2);return{why:'free',A:-o+.5,B:o-.5,u0:-o+.8,u1:o-.8,u:d*Math.min(1.6,o*.25)};}
    const L=b.st.filter(q=>q.k==='lane'),D=L.filter(q=>q.dir===d),ln=D.length?(d>0?D[D.length-1]:D[0]):null;
    if(!ln){const q=d>0?L[L.length-1]:L[0];if(!q)return{why:'free',u0:-1,u1:1,u:0};if(!b.M.bw&&!(b.M.ow&&!b.M.tdir)){const h=b.rw/2+(b.bk[d]?b.bk[d].w+.35:0);return{why:'against',foot:true,u0:d*(h+1.4),u1:d*(h+1.4),u:d*(h+1.4)};}return{why:b.M.bw?'allowed':'road',u0:q.u0+.45,u1:q.u1-.45,u:d>0?q.u1-.6:q.u0+.6};}
    return{why:P.length?'other':'road',u0:ln.u0+.45,u1:ln.u1-.45,u:d>0?ln.u1-.62:ln.u0+.62};}
  /* what is built across the street, metre by metre: the stretches of the cross-line that lie inside a building, up to 26 m to each side. A building that
     spans the street above the traffic is not in the way */
  function solid(W){if(W.solid)return W.solid;const n=Math.floor(W.len)+1,out=new Array(n),Q=BL.bld,ov=new Map(),LIM=26,over=i=>{let v=ov.get(i);if(v==null)ov.set(i,v=!W.isl.has(i)&&spans(W,Q.xy,Q.st[i],Q.st[i+1]));return v;};
    for(let m=0;m<n;m++){const p=W.pos(m,0),x=p[0],y=p[1],dx=p[3],dy=-p[2],L=[],ex=Math.abs(dx)*LIM,ey=Math.abs(dy)*LIM;for(const i of bldNear(x-ex,y-ey,x+ex,y+ey)){const V=Q.xy,a=Q.st[i],b=Q.st[i+1],T=[];for(let k=a,j=b-2;k<b;j=k,k+=2){const ax=V[j]-x,ay=V[j+1]-y,bx=V[k]-V[j],by=V[k+1]-V[j+1],den=dx*by-dy*bx;if(Math.abs(den)<1e-9)continue;const q=(ax*dy-ay*dx)/den;if(q>=0&&q<1)T.push((ax*by-ay*bx)/den);}
        if(T.length<2||over(i))continue;T.sort((u,v)=>u-v);const du=W.isl.get(i);if(du)for(let k=0;k<T.length;k++)T[k]+=du;for(let k=0;k+1<T.length;k+=2)if(T[k+1]>-LIM&&T[k]<LIM&&T[k+1]-T[k]>.05)L.push([Math.max(-LIM,T[k]),Math.min(LIM,T[k+1])]);}
      L.sort((u,v)=>u[0]-v[0]);const o=[];for(const q of L){const l=o[o.length-1];if(l&&q[0]<=l[1]+.1)l[1]=Math.max(l[1],q[1]);else o.push(q);}out[m]=o;}
    return W.solid=out;}
  /* how far the first wall beyond the curb (or beyond a path on the sidewalk) is, on each side. A kiosk in the middle of a boulevard is not that wall */
  function walls(W){if(W.wall)return W.wall;const S_=solid(W),n=S_.length,o={'1':new Float32Array(n),'-1':new Float32Array(n)};
    for(let i=0;i<n;i++){const b=W.blockAt(i);for(const sd of [1,-1]){const a=b.car?b.rw/2+(b.bk[sd]?b.bk[sd].w+.35:0):0;let w=26;for(const q of S_[i]){const lo=sd>0?q[0]:-q[1],hi=sd>0?q[1]:-q[0];if(hi>a+.4&&lo<w)w=Math.max(lo,0);}o[sd][i]=w;}}
    /* a corner between two metres counts for both */
    for(const k in o){const A=o[k],B=Float32Array.from(A);for(let i=0;i<n;i++)A[i]=Math.min(B[Math.max(0,i-1)],B[i],B[Math.min(n-1,i+1)]);}return W.wall=o;}
  /* the open businesses along the street, at their distance from its line */
  function shops(W){if(W.shops)return W.shops;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<W.n;i++){x0=Math.min(x0,W.X[i]);x1=Math.max(x1,W.X[i]);y0=Math.min(y0,W.Y[i]);y1=Math.max(y1,W.Y[i]);}const o=[];
    for(let i=0;i<BIZG.length;i++){if(BIZG[i]<1||BIZG[i]>5)continue;const x=BIZXY[2*i],y=BIZXY[2*i+1];if(x<x0-45||x>x1+45||y<y0-45||y>y1+45)continue;const p=W.proj(x,y,45);if(!p||p[0]<0||p[0]>W.len)continue;const wl=W.at(p[1]>=0?W.dr:W.dl,clamp(p[0],0,W.len));if(Math.abs(p[1])>wl+12)continue;o.push({x,y,s:p[0],u:p[1],g:BIZG[i]});}return W.shops=o;}
  /* a building standing over the carriageway (a bridge between two wings): it starts above the traffic */
  function spans(W,Q,a,b){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let k=a;k<b;k+=2){x0=Math.min(x0,Q[k]);x1=Math.max(x1,Q[k]);y0=Math.min(y0,Q[k+1]);y1=Math.max(y1,Q[k+1]);}for(let i=0;i<W.n;i++){const x=W.X[i],y=W.Y[i];if(x<x0||x>x1||y<y0||y>y1)continue;let c=false;for(let k=a,j=b-2;k<b;j=k,k+=2){const yi=Q[k+1],yj=Q[j+1];if((yi>y)!==(yj>y)&&x<(Q[j]-Q[k])*(y-yi)/(yj-yi)+Q[k])c=!c;}if(c)return 1;}return 0;}
  function inGreen(x,y){const Q=BL.green;if(!GBB)GBB=polyBB(Q);for(let i=0;i<Q.n;i++){if(x<GBB[4*i]||x>GBB[4*i+2]||y<GBB[4*i+1]||y>GBB[4*i+3])continue;let c=false;for(let k=Q.st[i],j=Q.st[i+1]-2;k<Q.st[i+1];j=k,k+=2){const yi=Q.xy[k+1],yj=Q.xy[j+1];if((yi>y)!==(yj>y)&&x<(Q.xy[j]-Q.xy[k])*(y-yi)/(yj-yi)+Q.xy[k])c=!c;}if(c)return true;}return false;}
  /* everything within a stretch of the street, for the scene and the plan */
  function chunk(W,s0,s1,wide){wide=wide||110;const c=W.pos(clamp((s0+s1)/2,0,W.len),0),R=(s1-s0)/2+wide,x0=c[0]-R,y0=c[1]-R,x1=c[0]+R,y1=c[1]+R;const L=BL.bld,out={bld:[],roads:[],green:[],sand:[],sea:[],water:[]};const mid=(x,y)=>{const p=W.proj(x,y,wide+60);return p&&Math.abs(p[1])<=wide+30?p[0]:null;};
    const own=(s)=>s!=null&&(s>=s0||(s0<=0&&s<0))&&(s<s1||(s1>=W.len&&s>=s1));
    for(const i of bldNear(x0,y0,x1,y1)){const a=L.st[i],b=L.st[i+1];let mx=0,my=0;for(let k=a;k<b;k+=2){mx+=L.xy[k];my+=L.xy[k+1];}const m=(b-a)/2;if(!own(mid(mx/m,my/m)))continue;const isl=W.isl.has(i);let xy=L.xy.subarray(a,b);if(isl&&W.isl.get(i)){const p=W.proj(mx/m,my/m,60),q=W.pos(p?p[0]:0,0),du=W.isl.get(i);xy=Float32Array.from(xy);for(let k=0;k<xy.length;k+=2){xy[k]+=q[3]*du;xy[k+1]-=q[2]*du;}}out.bld.push({i,xy,fl:Math.max(1,L.ex[i]||1),over:!isl&&spans(W,L.xy,a,b)});}
    const mine=new Set([...W.r.edges,...W.r.link]);for(let e=0;e<M;e++){if(EMX[e]<x0||EMX[e]>x1||EMY[e]<y0||EMY[e]>y1||mine.has(e))continue;if(!own(mid(EMX[e],EMY[e])))continue;const a=E[2*e],b=E[2*e+1];/* a side street is no wider than its road parcel leaves beside two sidewalks */const path=EVSRC[e]>2||EPED[e]===1||(ETYPE[e]&4)>0,w=ROWM&&ROWM[e]<255&&ROWM[e]>=6?Math.min(roadW(e),Math.max(3.5,ROWM[e]-3.6)):roadW(e);out.roads.push([NXY[2*a],NXY[2*a+1],NXY[2*b],NXY[2*b+1],w,path?1:0]);}
    const pol=(Q,bb,to)=>{if(!Q)return;for(let i=0;i<Q.n;i++){if(bb[4*i+2]<x0||bb[4*i]>x1||bb[4*i+3]<y0||bb[4*i+1]>y1)continue;to.push({i,xy:Q.xy.subarray(Q.st[i],Q.st[i+1])});}};
    if(!GBB)GBB=polyBB(BL.green);pol(BL.green,GBB,out.green);if(!BL.beach._bb)BL.beach._bb=polyBB(BL.beach);pol(BL.beach,BL.beach._bb,out.sand);if(BL.sea&&!BL.sea._bb)BL.sea._bb=polyBB(BL.sea);pol(BL.sea,BL.sea&&BL.sea._bb,out.sea);if(BL.water&&!BL.water._bb)BL.water._bb=polyBB(BL.water);pol(BL.water,BL.water&&BL.water._bb,out.water);
    out.trees=treesIn(W,s0<=0?-60:s0,s1>=W.len?W.len+60:s1,Math.min(wide,70));if(W.newTrees)out.trees=out.trees.concat(W.newTrees.filter(t=>t.s>=s0&&t.s<s1));
    out.shops=[];for(let i=0;i<BIZG.length;i++){if(BIZG[i]<1||BIZG[i]>5)continue;const x=BIZXY[2*i],y=BIZXY[2*i+1];if(x<x0||x>x1||y<y0||y>y1)continue;const p=W.proj(x,y,45);if(!p||p[0]<s0||p[0]>=s1)continue;/* a business behind the front row belongs to another street */const wl=W.at(p[1]>=0?W.dr:W.dl,clamp(p[0],0,W.len));if(Math.abs(p[1])>wl+12)continue;out.shops.push({x,y,s:p[0],u:p[1],g:BIZG[i]});}
    ground(W,out,s0,s1,x0,y0,x1,y1,own,mid);
    return out;}
  /* the ground of a stretch: public parcels, the property line as a low wall where private land begins, the rail above the sand, palms and shop names */
  function ground(W,out,s0,s1,x0,y0,x1,y1,own,mid){out.pub=[];out.fence=[];out.rail=[];out.palms=[];out.signs=[];if(!PUB)return;
    for(const i of near(PUB.G,x0,y0,x1,y1)){const o=PUB.pub[i],b=o.bb;if(b[2]<x0||b[0]>x1||b[3]<y0||b[1]>y1)continue;out.pub.push(o);}
    /* nothing stands on a carriageway, of this street or of one that meets it */
    const onRoad=(x,y,m)=>{const p=W.proj(x,y,60);if(p){const b=W.blockAt(p[0]);if(b.car&&Math.abs(p[1])<b.rw/2+m)return true;}for(const q of out.roads){const vx=q[2]-q[0],vy=q[3]-q[1],l2=vx*vx+vy*vy||1,t=clamp(((x-q[0])*vx+(y-q[1])*vy)/l2,0,1);if(Math.hypot(x-q[0]-vx*t,y-q[1]-vy*t)<q[4]/2+m*.5)return true;}return false;};
    const L=BL.bld,built=(x,y)=>{for(const i of bldNear(x-1.5,y-1.5,x+1.5,y+1.5)){const a=L.st[i],b=L.st[i+1],xy=L.xy.subarray(a,b);if(within(xy,x,y))return true;for(let k=0,j=xy.length-2;k<xy.length;j=k,k+=2){const vx=xy[k]-xy[j],vy=xy[k+1]-xy[j+1],l2=vx*vx+vy*vy||1,t=clamp(((x-xy[j])*vx+(y-xy[j+1])*vy)/l2,0,1);if(Math.hypot(x-xy[j]-vx*t,y-xy[j+1]-vy*t)<1.2)return true;}}return false;};
    const pieces=(G,to,fence)=>{for(const i of near(G.g,x0,y0,x1,y1)){const q=G.S[i],l=Math.hypot(q[2]-q[0],q[3]-q[1]),n=Math.max(1,Math.ceil(l/3));for(let k=0;k<n;k++){const ax=q[0]+(q[2]-q[0])*k/n,ay=q[1]+(q[3]-q[1])*k/n,bx=q[0]+(q[2]-q[0])*(k+1)/n,by=q[1]+(q[3]-q[1])*(k+1)/n,x=(ax+bx)/2,y=(ay+by)/2,s=mid(x,y);if(s==null||!own(s)||onRoad(x,y,1.2))continue;const p=W.proj(x,y,70),b=p&&W.blockAt(p[0]);if(p&&p[0]>0&&p[0]<W.len&&Math.abs(p[1])<(p[1]>=0?W.at(W.oR,p[0]):W.at(W.oL,p[0]))-.3)continue;if(fence&&(!b||inGreen(x,y)||built(x,y)))continue;to.push([ax,ay,bx,by]);}}};
    pieces(PUB.line,out.fence,true);pieces(PUB.rail,out.rail,false);
    for(const c of near(PUB.palms,x0,y0,x1,y1)){const p=W.proj(c[0],c[1],70);if(!p)continue;const s=mid(c[0],c[1]);if(s==null||!own(s)||onRoad(c[0],c[1],.4)||built(c[0],c[1]))continue;out.palms.push({s:p[0],u:p[1],id:c[2]});}
    for(const c of near(PUB.shops,x0,y0,x1,y1))out.signs.push({x:c[0],y:c[1],n:PUB.names[c[2]]});}
  /* tall buildings on the skyline, by floors */
  function skyline(x,y,R,minFl){const L=BL.bld,o=[];for(let i=0;i<L.n;i++){if(L.ex[i]<minFl||Math.hypot(BLD_CX[i]-x,BLD_CY[i]-y)>R)continue;o.push({i,xy:L.xy.subarray(L.st[i],L.st[i+1]),fl:L.ex[i]});}return o;}
  return {build,chunk,skyline,inCut,inGreen,isPub,load,roadW,paths,rideAt,solid,walls,shops,get pub(){return !!PUB;}};})();
/* walk-data: end */
