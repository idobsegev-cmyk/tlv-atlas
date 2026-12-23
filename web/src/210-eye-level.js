/* eyelevel: begin */
/* section 37: the street walk at eye level. While the drawer walks a street, the map becomes a pinhole camera 1.6 m above the
   ground (1.7 m on a bike) that moves along the street at walking pace (1.3 m/s) or riding pace (4.5 m/s), in either direction
   of the street, and the drawer shows the same block from above, with the area around it and what would improve it.
   Everything in the picture is read from the data that draws the map:
   - the ground is the block's section (SEC.model: measured width between the building fronts, sidewalks, bike path and its side,
     bus lane, light rail, boulevard, parking) swept along the street's centreline (edge midpoints averaged over ±7 m of chainage);
   - buildings are the municipal footprints raised by their storeys (3.2 m a storey); a ground floor is a shop front, with a sign
     and sometimes an awning, where a business point lies within 6 m of that wall, and a café puts tables out on the sidewalk;
   - trees are the crowns of the 2024 canopy survey at their measured diameter; signals and bus stops stand at their points;
   - moving traffic is spaced by the block's vehicles a day (16 daytime hours, 30 km/h) and its peak buses an hour;
   - junctions are the street's nodes where another street with cars meets it; at each one the picture names the cross streets,
     says whether they cross, branch off or whether this street ends or goes on under another name, and turns into any of them.
   Schematic, as in the drawing: the number of lanes, parked cars filling every parking strip, cross streets at a width taken from
   their building fronts, zebra crossings drawn only where a signal stands, people on the sidewalk (more where there are more
   shops), riders on bike paths, and light-rail trains every 6 minutes each way. */
const EYE=(()=>{
  const FL=3.2,EYEW=1.6,EYEB=1.7,VW=1.3,VB=4.5,NEAR=0.25,FAR=340,ST=2,TRAM_V=6.5,TRAM_HW=360;
  const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
  const SKY=hx('#f6f4ef'),GRND=hx('#e4dfd3'),HAZE=hx('#f2efe8');
  const SC={...TOK.ill,asph:'#8f8a82',asph2:'#a39e95',curb:'#c9c1b0',mark:'#f7f4ec',rail:'#9b968c',track:'#5d5850',glass:'#bccbd2',sand:'#efe6d2',sea:TOK.sea};
  const COL={};const rgb=k=>COL[k]||(COL[k]=hx(SC[k]||k));
  const CARS=['#e6e5e1','#dcdad5','#c2bfb9','#a29f99','#7f7c77','#5c5a56','#3d3c3a','#2c2c2e','#aab0b4','#8a9095','#4d5866','#7d4a44'];
  const TOPS=['#3d4a5c','#7a6f62','#c9c2b6','#5b6b5e','#8a5650','#2f2f33','#d9d4c9','#6f7f91','#a58f6c','#4a4440'],BOTS=['#2e3440','#4c4f55','#7b6f5f','#9aa0a6','#3b3a38','#5d5346'],SKIN=['#c99f86','#a77c62','#e0bfa6','#7d5a46','#b88b6f'],HAIR=['#2b2522','#4a3b30','#6b5a48','#1d1c1b','#8c8178'];
  const AWN=['#cfc6b4','#a9a091','#7e776d','#d8d0c0','#5f5b55'];
  let FF=null;const fontF=()=>FF||(FF=(getComputedStyle(document.body).fontFamily||'sans-serif'));
  const h1=n=>{const s=Math.sin(n*12.9898+78.233)*43758.5453;return s-Math.floor(s);};
  const pick=(a,v)=>a[Math.floor(v*a.length)%a.length];
  let on=false,want=true,r=null,mode='walk',c=0,u=null,dw=1,play=true,spd=2,yawOff=0,t=0,last=0,raf=0,cv=null,cx=null,hud=null,jel=null,Wc=0,Hc=0,DPR=1,dirty=true,drag=null,G=null,gKey='',hint=true,pend=null,NEARV=0,snd=false,AU=null,vk=0,spin=false,CU={k:'',v:0},jKey='',jArms=[];

  /* ---------- the street's centreline and its junctions ---------- */
  const armName=e=>EROAD[e]>=0&&ROADS[EROAD[e]]?ROADS[EROAD[e]].name:SNAMES[ES[e]];
  const armOk=e=>EROAD[e]>=0||goodName(SNAMES[ES[e]]);
  function centre(r){if(r._ecl)return r._ecl;const ed=r.edges,pos=r.pos,n=ed.length,at=new Map();
    for(let j=0;j<n;j++){const e=ed[j];for(const v of [E[2*e],E[2*e+1]]){let a=at.get(v);if(!a){a=[];at.set(v,a);}a.push(j);}}
    const nb=Math.ceil(r.len/ST)+2,X=new Float64Array(nb),Y=new Float64Array(nb),cn=new Float64Array(nb);
    const nodeC=(v,j)=>{let s=0,k=0;for(const q of at.get(v))if(q!==j){s+=pos[q];k++;}return k?s/k:null;};
    for(let j=0;j<n;j++){const e=ed[j],a=E[2*e],b=E[2*e+1],ca=nodeC(a,j),cb=nodeC(b,j);
      const sg=ca!=null&&cb!=null?(ca<=cb?1:-1):ca!=null?(ca<=pos[j]?1:-1):cb!=null?(cb>=pos[j]?1:-1):1;
      const L=EW[e],ax=NXY[2*a],ay=NXY[2*a+1],bx=NXY[2*b],by=NXY[2*b+1],ns=Math.max(1,Math.ceil(L/ST));
      for(let k=0;k<=ns;k++){const f=k/ns,ch=pos[j]+(f-0.5)*L*sg,x=ax+(bx-ax)*f,y=ay+(by-ay)*f;
        const i0=Math.max(0,Math.floor((ch-7)/ST)),i1=Math.min(nb-1,Math.ceil((ch+7)/ST));for(let i=i0;i<=i1;i++){X[i]+=x;Y[i]+=y;cn[i]++;}}}
    const ok=[];for(let i=0;i<nb;i++)if(cn[i]){X[i]/=cn[i];Y[i]/=cn[i];ok.push(i);}
    if(!ok.length){const e=ed[0];ok.push(0);X[0]=EMX[e];Y[0]=EMY[e];}
    for(let i=0,q=0;i<nb;i++){if(cn[i])continue;while(q+1<ok.length&&ok[q+1]<i)q++;const p=ok[q],nx=ok[Math.min(ok.length-1,q+1)];
      if(i<p||nx===p){X[i]=X[p];Y[i]=Y[p];}else if(i>nx){X[i]=X[nx];Y[i]=Y[nx];}else{const f=(i-p)/(nx-p);X[i]=X[p]+(X[nx]-X[p])*f;Y[i]=Y[p]+(Y[nx]-Y[p])*f;}}
    const sm=(A,w)=>{const o=new Float64Array(nb);for(let i=0;i<nb;i++){let s=0,k=0;for(let q=Math.max(0,i-w);q<=Math.min(nb-1,i+w);q++){s+=A[q];k++;}o[i]=s/k;}return o;};
    const XS=sm(X,5),YS=sm(Y,5),DX=new Float64Array(nb),DY=new Float64Array(nb);
    for(let i=0;i<nb;i++){const p=Math.max(0,i-3),q=Math.min(nb-1,i+3);let dx=XS[q]-XS[p],dy=YS[q]-YS[p];const l=Math.hypot(dx,dy);if(l<1e-6){dx=i?DX[i-1]:1;dy=i?DY[i-1]:0;}else{dx/=l;dy/=l;}DX[i]=dx;DY[i]=dy;}
    /* junctions: street nodes where a road with cars meets it, the side(s) it comes from, its half carriageway, a signal, and its
       arms (each road leaving the node, with its direction, for the names and the turns). A road that goes on in line with this
       one counts only at the street's two ends: that is where this street ends and goes on under another name */
    const own=new Set(ed),J=[];
    for(const[v,a] of at){let cv=0;for(const q of a)cv+=pos[q];cv/=a.length;const i=clamp(Math.round(cv/ST),0,nb-1);
      for(let q=off[v];q<off[v+1];q++){const e2=ade[q];if(own.has(e2)||ES[e2]===r.sid||EPED[e2]===1||EVSRC[e2]===3)continue;const w=E[2*e2]===v?E[2*e2+1]:E[2*e2];
        const vx=NXY[2*w]-NXY[2*v],vy=NXY[2*w+1]-NXY[2*v+1],vl=Math.hypot(vx,vy)||1,cs=(vx*DX[i]+vy*DY[i])/vl,par=Math.abs(cs)>0.8;
        if(par&&!((cv<20&&cs<0)||(cv>r.len-20&&cs>0)))continue;
        const side=(vx*DY[i]-vy*DX[i])>0?1:-1,hw=clamp((LCORR[e2]||14)/2-3.5,3,10);
        let j=J.find(o=>Math.abs(o.c-cv)<8);if(!j){j={c:cv,hw:par?3:hw,sides:new Set(),sig:false,n:v,arms:[]};J.push(j);}
        if(!par){j.sides.add(side);j.hw=Math.max(j.hw,hw);}j.arms.push({e:e2,v,w,ux:vx/vl,uy:vy/vl});}}
    for(const j of J){const px=NXY[2*j.n],py=NXY[2*j.n+1];for(let k=0;k<SIG.length/2;k++)if(Math.abs(SIG[2*k]-px)<30&&Math.abs(SIG[2*k+1]-py)<30&&Math.hypot(SIG[2*k]-px,SIG[2*k+1]-py)<=30){j.sig=true;break;}}
    J.sort((a,b)=>a.c-b.c);return r._ecl={X:XS,Y:YS,DX,DY,nb,J,JX:J.filter(j=>j.sides.size)};}
  function at(L,s){const f=clamp(s/ST,0,L.nb-1),i=Math.min(L.nb-2,Math.floor(f)),g=f-i,j=i+1;let dx=L.DX[i]*(1-g)+L.DX[j]*g,dy=L.DY[i]*(1-g)+L.DY[j]*g;const l=Math.hypot(dx,dy)||1;
    return{x:L.X[i]*(1-g)+L.X[j]*g,y:L.Y[i]*(1-g)+L.Y[j]*g,dx:dx/l,dy:dy/l};}
  const pt=(L,s,u)=>{const p=at(L,s);return[p.x+u*p.dy,p.y-u*p.dx];};
  /* the block's strips from left to right of the chainage, centred on the line */
  function lay(M){if(M._lay)return M._lay;const tot=M.st.reduce((s,q)=>s+q.w,0)||M.tot||14;let x=-tot/2;const o=[];for(const q of M.st){o.push({q,u0:x,u1:x+q.w});x+=q.w;}o.tot=tot;return M._lay=o;}
  /* the same block seen walking the other way: strips in reverse order, directions and sides flipped */
  function mir(M){if(M._mir)return M._mir;const st=M.st.slice().reverse().map(q=>{const o={...q};if(o.dir)o.dir=-o.dir;if(o.side)o.side=-o.side;return o;});return M._mir={...M,st,_lay:null,_mir:null};}
  function blockAt(s){const B=SEC.blocks(r);for(let i=0;i<B.length;i++)if(s<B[i].b||i===B.length-1)return i;return 0;}
  const bEnd=(B,i)=>i===B.length-1?r.len:B[i+1].a;
  /* where the camera stands across the street, walking with the chainage */
  function standAt(M){const Ls=lay(M),tot=Ls.tot;
    if(M.ped||M.part)return tot*(mode==='bike'?0.05:0.2);
    const med=Ls.find(o=>o.q.k==='median');
    if(mode==='walk'){if(med&&med.q.walk)return(med.u0+med.u1)/2;const s=Ls[Ls.length-1];if(s.q.k==='sw'){const kb=s.u0+(s.q.bike?s.q.bike.w:0);return kb+clamp((s.u1-kb)*0.45,0.9,3.2);}return tot/2-1.5;}
    let b=Ls.find(o=>o.q.k==='bike'&&(o.q.side===1||o.q.two));if(!b)b=Ls.find(o=>o.q.k==='bike');if(b)return(b.u0+b.u1)/2;
    const sb=Ls.find(o=>o.q.k==='sw'&&o.q.bike&&(o.q.side===1||o.q.bike.two));if(sb)return sb.q.side===1?sb.u0+sb.q.bike.w/2:sb.u1-sb.q.bike.w/2;
    if(med&&med.q.bike)return(med.u0+med.u1)/2;
    const ln=Ls.filter(o=>o.q.k==='lane'&&o.q.dir===1);if(ln.length)return ln[ln.length-1].u1-1.0;return tot/2-2;}
  const stand=M=>dw>0?standAt(M):-standAt(mir(M));

  /* ---------- spatial grids, built once ---------- */
  let BG=null,EG=null,ZG=null;const GC=80;
  const gk=(x,y)=>(Math.floor(x/GC)+2000)*8192+(Math.floor(y/GC)+2000);
  function grid(n,fx,fy){const m=new Map();for(let i=0;i<n;i++){const k=gk(fx(i),fy(i));let a=m.get(k);if(!a){a=[];m.set(k,a);}a.push(i);}return m;}
  function near(Gm,x,y,R,cb){const g0=Math.floor((x-R)/GC),g1=Math.floor((x+R)/GC),h0=Math.floor((y-R)/GC),h1_=Math.floor((y+R)/GC);
    for(let gx=g0;gx<=g1;gx++)for(let gy=h0;gy<=h1_;gy++){const a=Gm.get((gx+2000)*8192+(gy+2000));if(a)for(const i of a)cb(i);}}
  function grids(){if(BG)return;BG=grid(BL.bld.n,i=>BLD_CX[i],i=>BLD_CY[i]);EG=grid(M,e=>EMX[e],e=>EMY[e]);
    const zi=[];for(let i=0;i<BIZG.length;i++)if(BIZG[i]>=1&&BIZG[i]<=5)zi.push(i);const zg=grid(zi.length,k=>BIZXY[2*zi[k]],k=>BIZXY[2*zi[k]+1]);ZG={g:zg,i:zi};}
  /* the business group in front of a wall (0: none; 2: café or restaurant) */
  function shopNear(x,y){let g=0,bd=6.01;near(ZG.g,x,y,8,k=>{const i=ZG.i[k],d=Math.hypot(BIZXY[2*i]-x,BIZXY[2*i+1]-y);if(d<bd){bd=d;g=BIZG[i];}});return g;}

  /* ---------- the ground: polygons in world metres, in drawing order ---------- */
  function ground(r,s0,s1,cxW,cyW,R){const L=centre(r),out=[],stat=[];s0=Math.max(0,s0);s1=Math.min(r.len,s1);
    const add=(layer,col,pts,alpha)=>{let mx=0,my=0;const n=pts.length/2;for(let i=0;i<pts.length;i+=2){mx+=pts[i];my+=pts[i+1];}out.push({layer,col:rgb(col),pts,mx:mx/n,my:my/n,a:alpha||1});};
    const rib=(layer,col,a,b,u0,u1,alpha)=>{if(b-a<0.05)return;for(let p=a;p<b-0.01;p+=30){const q=Math.min(b,p+30),n=Math.max(1,Math.ceil((q-p)/3)),A=[],Bk=[];
      for(let k=0;k<=n;k++){const s=p+(q-p)*k/n,P=at(L,s);A.push(P.x+u0*P.dy,P.y-u0*P.dx);Bk.push(P.x+u1*P.dy,P.y-u1*P.dx);}
      const pts=A.slice();for(let k=Bk.length-2;k>=0;k-=2)pts.push(Bk[k],Bk[k+1]);add(layer,col,pts,alpha);}};
    const runs=(a,b,side,pad)=>{let iv=[[a,b]];for(const j of L.JX){const hit=side===0?true:side===2?j.sides.size>1:j.sides.has(side);if(!hit)continue;const x0=j.c-j.hw-(pad==null?1.5:pad),x1=j.c+j.hw+(pad==null?1.5:pad);
      const nx=[];for(const[p,q] of iv){if(x1<=p||x0>=q){nx.push([p,q]);continue;}if(x0>p)nx.push([p,x0]);if(x1<q)nx.push([x1,q]);}iv=nx;}return iv.filter(([p,q])=>q-p>0.4);};
    const sgn=v=>v<0?-1:1;
    /* green, water, sand */
    const bbH=(Lp,BBx,i)=>BBx[4*i+2]<cxW-R||BBx[4*i]>cxW+R||BBx[4*i+3]<cyW-R||BBx[4*i+1]>cyW+R;
    const polyL=(Lp,i)=>{const a=Lp.st[i],b=Lp.st[i+1],p=[];for(let k=a;k<b;k++)p.push(Lp.xy[k]);return p;};
    if(!GBB)GBB=polyBB(BL.green);for(let i=0;i<BL.green.n;i++)if(!bbH(BL.green,GBB,i))add(1,'green',polyL(BL.green,i));
    for(const[k,col] of [['beach','sand'],['sea','sea'],['water','sea']]){const Lp=BL[k];if(!Lp)continue;if(!Lp._bb)Lp._bb=polyBB(Lp);for(let i=0;i<Lp.n;i++)if(!bbH(Lp,Lp._bb,i))add(1,col,polyL(Lp,i));}
    /* other streets: a sidewalk band and the carriageway, extended into the junction */
    const own=new Set(r.edges);near(EG,cxW,cyW,R,e=>{if(own.has(e)||ES[e]===r.sid)return;if(Math.hypot(EMX[e]-cxW,EMY[e]-cyW)>R)return;const a=E[2*e],b=E[2*e+1];
      const ax=NXY[2*a],ay=NXY[2*a+1],bx=NXY[2*b],by=NXY[2*b+1];let dx=bx-ax,dy=by-ay;const l=Math.hypot(dx,dy);if(l<0.5)return;dx/=l;dy/=l;
      const quad=(layer,col,w,ext)=>add(layer,col,[ax-dx*ext+dy*w,ay-dy*ext-dx*w,bx+dx*ext+dy*w,by+dy*ext-dx*w,bx+dx*ext-dy*w,by+dy*ext+dx*w,ax-dx*ext-dy*w,ay-dy*ext+dx*w]);
      if(EPED[e]===1||EVSRC[e]===3){quad(2,'walkway',1.3,1.2);return;}const hw=clamp((LCORR[e]||14)/2-3.5,3,10);quad(2,'side',hw+2.8,hw*0.6);quad(4,'asph',hw,hw*0.9);});
    /* this street: each block's section swept along the centreline */
    const B=SEC.blocks(r);B.forEach((blk,bi)=>{if(blk.b<s0||blk.a>s1)return;const a=Math.max(s0,blk.a),b=Math.min(s1,bi===B.length-1?r.len:B[bi+1].a);const Mo=SEC.model(r,blk),Ls=lay(Mo);
      for(let k=0;k<Ls.length;k++){const{q,u0,u1}=Ls[k],mid=(u0+u1)/2,sd=q.side||sgn(mid);
        if(q.k==='sw'||q.k==='paving'||q.k==='treepits'){const col=q.paved||q.k==='paving'?'walkway':'side';for(const[p,z] of runs(a,b,q.flex?0:sd))rib(3,col,p,z,u0,u1);
          if(q.bike){const bw=q.bike.w,bu0=q.flex?-bw/2:q.side<0?u1-bw:u0,bu1=bu0+bw;for(const[p,z] of runs(a,b,q.flex?0:sd))rib(3,'bike',p,z,bu0,bu1,q.bike.old?0.5:0.85);}
          if(!q.flex){const cu=q.side<0?u1:u0;for(const[p,z] of runs(a,b,sd))rib(6,'curb',p,z,cu-0.12,cu+0.12);}}
        else if(q.k==='median'){for(const[p,z] of runs(a,b,2)){rib(3,'median',p,z,u0,u1);if(q.walk){const w=Math.min(4,(u1-u0)*0.4);rib(3,'walkway',p,z,mid-w/2,mid+w/2);}if(q.bike){const w=Math.min(3,(u1-u0)*0.25);rib(3,'bike',p,z,mid+2.2,mid+2.2+w,0.85);}
          rib(6,'curb',p,z,u0-0.1,u0+0.14);rib(6,'curb',p,z,u1-0.14,u1+0.1);}}
        else if(q.k==='park'){for(const[p,z] of runs(a,b,sd)){rib(5,'asph2',p,z,u0,u1);for(let s=p+1.2;s+4.6<z;s+=6.1){const hh=h1(Math.round(s*7)+bi*131+k);if(hh<0.13)continue;const[x,y]=pt(L,s+2.2,mid),P=at(L,s+2.2),fl=h1(hh*31)<0.5?1:-1;stat.push({k:'car',x,y,hx:P.dx*fl,hy:P.dy*fl,col:CARS[Math.floor(h1(hh*97)*CARS.length)]});}}}
        else if(q.k==='bike'){rib(5,'bike',a,b,u0,u1,0.9);if(q.prot){const cu=q.side<0?u0:u1;rib(6,'curb',a,b,cu-0.15,cu+0.15);}}
        else if(q.k==='rail'){rib(5,'rail',a,b,u0,u1);for(const tc of [mid-1.9,mid+1.9])for(const d of [-0.72,0.72])rib(6,'track',a,b,tc+d-0.05,tc+d+0.05);
          /* poles on both edges every 45 m, a cross arm, and the contact wire over each track from pole to pole */
          let prev=null;for(let s=Math.ceil(a/45)*45;s<b;s+=45){const A_=pt(L,s,u0+0.4),B_=pt(L,s,u1-0.4);stat.push({k:'pole',x:A_[0],y:A_[1],h:6.6,w:0.22,col:'#6d6962'},{k:'pole',x:B_[0],y:B_[1],h:6.6,w:0.22,col:'#6d6962'});
            stat.push({k:'wire',a:[A_[0],A_[1],6.3],b:[B_[0],B_[1],6.3],w:0.12,col:'#6d6962'});const T1=pt(L,s,mid-1.9),T2=pt(L,s,mid+1.9);
            if(prev)for(const[P0,P1] of [[prev[0],T1],[prev[1],T2]])stat.push({k:'wire',a:[P0[0],P0[1],5.9],b:[P1[0],P1[1],5.9],w:0.03,col:'#4a4844'});prev=[T1,T2];}}
        else{rib(5,'asph',a,b,u0,u1);}
        /* street lamps along each sidewalk's kerb, benches along a boulevard's walkway */
        if(q.k==='sw'&&!q.flex&&u1-u0>=2.2){const cu=q.side<0?u1-0.45:u0+0.45;for(const[p,z] of runs(a,b,sd))for(let s=Math.ceil((p+4)/32)*32+(sd>0?0:16);s<z-2;s+=32){const[x,y]=pt(L,s,cu),P=at(L,s);stat.push({k:'lamp',x,y,ax:-P.dy*sd,ay:P.dx*sd});}}
        if(q.k==='median'&&q.walk&&u1-u0>=6){const w=Math.min(4,(u1-u0)*0.4);for(const[p,z] of runs(a,b,2))for(let s=Math.ceil((p+6)/26)*26;s<z-3;s+=26)for(const sd2 of [-1,1]){const[x,y]=pt(L,s+sd2*4,mid+sd2*(w/2+0.6)),P=at(L,s);stat.push({k:'bench',x,y,hx:P.dx,hy:P.dy,nx:-P.dy*sd2,ny:P.dx*sd2});}}
        /* lane lines */
        if(q.k==='lane'&&k+1<Ls.length&&Ls[k+1].q.k==='lane'){const nq=Ls[k+1].q,cu=u1;
          if(nq.dir!==q.dir)for(const[p,z] of runs(a,b,0,0.5))rib(6,'mark',p,z,cu-0.08,cu+0.08);
          else for(const[p,z] of runs(a,b,0,0.5))for(let s=Math.ceil(p/9)*9;s<z;s+=9)rib(6,'mark',s,Math.min(z,s+3),cu-0.06,cu+0.06);}
        if(q.k==='lane'&&q.bus){for(const cu of [u0+0.25,u1-0.25])for(const[p,z] of runs(a,b,0,0.5))rib(6,'yel',p,z,cu-0.1,cu+0.1);}}
      /* zebra crossings where a signal stands: across this street on both sides of the junction, and across the side street */
      const road=Ls.filter(o=>o.q.k!=='sw'),ru0=road.length?road[0].u0:0,ru1=road.length?road[road.length-1].u1:0,swL=Ls[0],swR=Ls[Ls.length-1];
      for(const j of L.JX){if(!j.sig||j.c<a-8||j.c>b+8||Mo.ped)continue;
        for(const zc of [j.c-j.hw-3.2,j.c+j.hw+3.2]){if(zc<a||zc>b)continue;for(let x=ru0+0.3;x+0.5<ru1;x+=1.0)rib(6,'mark',zc-1.8,zc+1.8,x,x+0.5);}
        for(const sd of j.sides){const sw=sd>0?swR:swL;if(!sw||sw.q.k!=='sw')continue;const uu0=sd>0?sw.u0+0.5:Math.max(sw.u0,sw.u1-4.5),uu1=sd>0?Math.min(sw.u1,sw.u0+4.5):sw.u1-0.5;if(uu1-uu0<1.5)continue;
          for(let s=j.c-j.hw+0.3;s+0.5<j.c+j.hw;s+=1.0)rib(6,'mark',s,s+0.5,uu0,uu1);}}});
    out.sort((p,q)=>p.layer-q.layer);return{polys:out,stat};}

  /* ---------- camera ---------- */
  let cam={x:0,y:0,z:EYEW,fx:1,fy:0,rx:0,ry:-1,f:600,hor:200};
  function place(){const L=centre(r),bi=blockAt(c),blk=SEC.blocks(r)[bi],Mo=SEC.model(r,blk),tu=clearU(stand(Mo));if(u==null)u=tu;
    const P=at(L,c),A=at(L,clamp(c+10*dw,0,r.len));let hx_=(P.dx+A.dx)*dw,hy_=(P.dy+A.dy)*dw;const hl=Math.hypot(hx_,hy_)||1;hx_/=hl;hy_/=hl;
    const yaw=Math.atan2(hy_,hx_)+yawOff,fx=Math.cos(yaw),fy=Math.sin(yaw);
    const ph=c/0.75*Math.PI,uu=u+(mode==='bike'?0:0.022*vk*Math.sin(ph/2));cam.x=P.x+uu*P.dy;cam.y=P.y-uu*P.dx;cam.z=mode==='bike'?EYEB+0.01*vk*Math.sin(t*1.7):EYEW+0.032*vk*Math.sin(ph);cam.fx=fx;cam.fy=fy;cam.rx=fy;cam.ry=-fx;
    cam.f=0.5*Math.max(Wc,Hc*1.25)/Math.tan(37*Math.PI/180);cam.hor=Hc*0.46;cam.tu=tu;return bi;}
  /* nothing to walk into: a point inside a footprint, within 0.9 m of a wall, or at a trunk is blocked, and the walker steps
     aside toward the road (or away from it) until clear, looking 1.5 m ahead so the swerve starts before the obstacle */
  function blockedAt(x,y){let hit=false;const{xy,st}=BL.bld;near(BG,x,y,40,i=>{if(hit||Math.abs(BLD_CX[i]-x)>70||Math.abs(BLD_CY[i]-y)>70)return;const a=st[i],n=(st[i+1]-a)/2;let ins=false;
      for(let q=0,w=n-1;q<n;w=q++){const xi=xy[a+2*q],yi=xy[a+2*q+1],xj=xy[a+2*w],yj=xy[a+2*w+1];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/((yj-yi)||1e-9)+xi))ins=!ins;
        const ex=xj-xi,ey=yj-yi,f=clamp(((x-xi)*ex+(y-yi)*ey)/((ex*ex+ey*ey)||1),0,1);if(Math.hypot(xi+ex*f-x,yi+ey*f-y)<0.9){hit=true;return;}}if(ins)hit=true;});
    if(hit)return true;const g0=CAN.cell,gx=Math.floor(x/g0)-CAN.x0,gy=Math.floor(y/g0)-CAN.y0;
    for(let yy=gy-1;yy<=gy+1;yy++)for(let xx=gx-1;xx<=gx+1;xx++){if(xx<0||yy<0||xx>=CAN.nx||yy>=CAN.ny)continue;const cid=yy*CAN.nx+xx;for(let k=CAN.start[cid];k<CAN.start[cid+1];k++)if(Math.hypot(CAN.xy[2*k]-x,CAN.xy[2*k+1]-y)<0.75)return true;}
    return false;}
  function clearU(tu){const cc=clamp(c+dw*1.5,0,r.len),key=Math.round(cc*2)+'|'+dw+'|'+mode+'|'+tu.toFixed(1);if(CU.k===key)return CU.v;const P=at(centre(r),cc);let v=tu;
    const ok=w=>!blockedAt(P.x+w*P.dy,P.y-w*P.dx);
    if(!ok(tu)){const tw=tu>0?-1:1;v=null;for(let k=1;k<=16&&v==null;k++)for(const sg of [tw,-tw]){const w=tu+sg*k*0.3;if(ok(w)){v=w;break;}}if(v==null)v=tu;}
    CU={k:key,v};return v;}
  /* camera space: l right, d ahead, h up */
  const toC=(x,y,z)=>{const dx=x-cam.x,dy=y-cam.y;return[dx*cam.rx+dy*cam.ry,dx*cam.fx+dy*cam.fy,z-cam.z];};
  function clipNear(P){const o=[];const n=P.length;for(let i=0;i<n;i++){const A=P[i],B=P[(i+1)%n],ia=A[1]>=NEAR,ib=B[1]>=NEAR;if(ia)o.push(A);if(ia!==ib){const f=(NEAR-A[1])/(B[1]-A[1]);o.push([A[0]+(B[0]-A[0])*f,NEAR,A[2]+(B[2]-A[2])*f]);}}return o;}
  function path(P){if(P.length<3)return false;const W2=Wc/2,f=cam.f,hr=cam.hor;cx.beginPath();
    for(let i=0;i<P.length;i++){const q=P[i],X=W2+q[0]/q[1]*f,Y=hr-q[2]/q[1]*f;i?cx.lineTo(X,Y):cx.moveTo(X,Y);}cx.closePath();return true;}
  const fogK=d=>{const f=clamp((d-50)/(FAR-50),0,1);return Math.pow(f,1.25)*0.9;};
  const mix=(c3,d,sh)=>{const k=fogK(d),s=sh==null?1:sh;return 'rgb('+Math.round(c3[0]*s*(1-k)+HAZE[0]*k)+','+Math.round(c3[1]*s*(1-k)+HAZE[1]*k)+','+Math.round(c3[2]*s*(1-k)+HAZE[2]*k)+')';};
  function poly3(pts3,col){const C=clipNear(pts3.map(p=>toC(p[0],p[1],p[2])));if(!path(C))return;cx.fillStyle=col;cx.fill();}
  /* a line in the world, its width in metres at its own distance */
  function line3(A,B,wm,col){let a=toC(A[0],A[1],A[2]),b=toC(B[0],B[1],B[2]);if(a[1]<NEAR&&b[1]<NEAR)return;
    if(a[1]<NEAR||b[1]<NEAR){const f=(NEAR-a[1])/(b[1]-a[1]),m=[a[0]+(b[0]-a[0])*f,NEAR,a[2]+(b[2]-a[2])*f];if(a[1]<NEAR)a=m;else b=m;}
    const W2=Wc/2,f=cam.f,hr=cam.hor;cx.beginPath();cx.moveTo(W2+a[0]/a[1]*f,hr-a[2]/a[1]*f);cx.lineTo(W2+b[0]/b[1]*f,hr-b[2]/b[1]*f);
    cx.lineWidth=Math.max(0.6,wm*f/((a[1]+b[1])/2));cx.strokeStyle=col;cx.lineCap='round';cx.stroke();}

  /* ---------- objects standing on the ground ---------- */
  const PLA=['#f2eee6','#ede7db','#e9e2d3','#f4f1ea','#e4dccd','#efe8dc'],MIDC=['#e0d8c9','#d6cdbd','#cfc6b6','#dcd6cc','#c9c3b8'],CONC=['#c8c3ba','#bdb8af','#b3aea6','#cfcac2'],STONE=['#dcc9a6','#d2bd97','#e2d2b3','#c9b48d'];
  /* a building's look from its storeys and where it stands: low plastered houses (often with the city's long balconies, some on
     columns), mid-rise blocks, concrete slabs from ten storeys, glass towers from twenty, and stone in Jaffa and the old quarters */
  const STY=new Map();
  function bStyle(i,fl){let o=STY.get(i);if(o)return o;const z=h1(i*1.37+0.5),h=hoodAt(BLD_CX[i],BLD_CY[i]),old=!!h&&/יפו|עג.מי|נווה צדק|כרם התימנים|מנשי/.test(h.name);
    const kind=fl>=20?3:fl>=10?2:old&&fl<=4?4:fl<=5?0:1,pal=[PLA,MIDC,CONC,null,STONE][kind];
    o={kind,base:kind===3?hx('#aab8c0'):hx(pick(pal,h1(i*2.1))),balc:(kind===0&&z<0.7)||(kind===1&&z<0.45),pil:(kind===0||kind===1)&&fl>=3&&h1(i*3.3)<0.3};STY.set(i,o);return o;}
  
  /* oriented box: centre x,y, heading hx,hy, len, w, z0..z1, colour; bands on the long sides [z0,z1,colour]; a panel on the
     front face (face 1) and on the back face (face 3): {z0,z1,col,in} inset from the corners, or lights {z0,z1,col,lights:1} */
  function box(o,d,items){const{x,y,hx:ax,hy:ay,len,w,z0,z1,col}=o,lx=ax*len/2,ly=ay*len/2,wx=ay*w/2,wy=-ax*w/2;
    const C=[[x-lx-wx,y-ly-wy],[x+lx-wx,y+ly-wy],[x+lx+wx,y+ly+wy],[x-lx+wx,y-ly+wy]];const base=hx(col);
    items.push({d,draw:()=>{const faces=[];for(let i=0;i<4;i++){const A=C[i],B=C[(i+1)%4],ex=B[0]-A[0],ey=B[1]-A[1],nx=-ey,ny=ex;
        const mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;if((cam.x-mx)*nx+(cam.y-my)*ny<=0)continue;const nl=Math.hypot(nx,ny)||1;faces.push([A,B,Math.hypot(cam.x-mx,cam.y-my),0.8+0.2*((nx*-0.6+ny*-0.8)/nl),i]);}
      faces.sort((p,q)=>q[2]-p[2]);if(o.alpha)cx.globalAlpha=o.alpha;
      const quad=(A,B,f0,f1,za,zb,c3,sh)=>{const P=(f)=>[A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f];const p=P(f0),q=P(f1);poly3([[p[0],p[1],za],[q[0],q[1],za],[q[0],q[1],zb],[p[0],p[1],zb]],mix(c3,d,sh));};
      for(const[A,B,dd,sh,i] of faces){quad(A,B,0,1,z0,z1,base,sh);if(d>140)continue;
        if(o.bands&&(i===0||i===2))for(const b of o.bands)quad(A,B,b[3]||0.03,1-(b[3]||0.03),b[0],b[1],hx(b[2]),sh);
        const pn=i===1?o.front:i===3?o.back:null;if(pn){if(pn.lights){quad(A,B,0.08,0.24,pn.z0,pn.z1,hx(pn.col),1);quad(A,B,0.76,0.92,pn.z0,pn.z1,hx(pn.col),1);}else quad(A,B,pn.in||0.06,1-(pn.in||0.06),pn.z0,pn.z1,hx(pn.col),sh);}}
      if(z1<cam.z)poly3(C.map(p=>[p[0],p[1],z1]),mix(o.roof?hx(o.roof):base,d,1.06));cx.globalAlpha=1;}});}
  /* a frustum: two rectangles one over the other (a car's cabin), sides in glass, the roof in the body colour */
  function cabin(o,d,items){const mk=(len,w,off)=>{const cx_=o.x+o.hx*off,cy_=o.y+o.hy*off,lx=o.hx*len/2,ly=o.hy*len/2,wx=o.hy*w/2,wy=-o.hx*w/2;return[[cx_-lx-wx,cy_-ly-wy],[cx_+lx-wx,cy_+ly-wy],[cx_+lx+wx,cy_+ly+wy],[cx_-lx+wx,cy_-ly+wy]];};
    const Bt=mk(o.l0,o.w0,o.off0),Tp=mk(o.l1,o.w1,o.off1),za=o.z0,zb=o.z1,body=hx(o.col),gl=hx(o.glass||'#4d555b');
    items.push({d,draw:()=>{const mxc=(Bt[0][0]+Bt[2][0])/2,myc=(Bt[0][1]+Bt[2][1])/2,fs=[];
      for(let i=0;i<4;i++){const a=Bt[i],b=Bt[(i+1)%4],a2=Tp[i],b2=Tp[(i+1)%4];const ux=b[0]-a[0],uy=b[1]-a[1],vx=a2[0]-a[0],vy=a2[1]-a[1],vz=zb-za;
        let nx=uy*vz,ny=-ux*vz,nz=ux*vy-uy*vx;const fx_=(a[0]+b[0])/2-mxc,fy_=(a[1]+b[1])/2-myc;if(nx*fx_+ny*fy_<0){nx=-nx;ny=-ny;nz=-nz;}
        const px=(a[0]+b[0]+a2[0]+b2[0])/4,py=(a[1]+b[1]+a2[1]+b2[1])/4,pz=(za+zb)/2;if((cam.x-px)*nx+(cam.y-py)*ny+(cam.z-pz)*nz<=0)continue;
        const nl=Math.hypot(nx,ny,nz)||1;fs.push([i,Math.hypot(cam.x-px,cam.y-py),0.78+0.22*((nx*-0.6+ny*-0.8)/nl)+0.1*nz/nl,a,b,a2,b2]);}
      fs.sort((p,q)=>q[1]-p[1]);for(const[i,dd,sh,a,b,a2,b2] of fs)poly3([[a[0],a[1],za],[b[0],b[1],za],[b2[0],b2[1],zb],[a2[0],a2[1],zb]],mix(gl,d,sh));
      if(zb<cam.z)poly3(Tp.map(p=>[p[0],p[1],zb]),mix(body,d,1.04));}});}
  function car(o,items){const d=Math.hypot(o.x-cam.x,o.y-cam.y);if(o.moving&&d<60)NEARV+=(o.bus?3.5:1)/Math.max(9,d*d);if(d>FAR*0.75)return;if(o.moving&&d<(o.bus?9:5))return;
    if(o.bus){bus(o,d,items);return;}
    items.push({d:d+0.02,draw:()=>{const C=clipNear([[-1,-2.4],[1,-2.4],[1,2.4],[-1,2.4]].map(([a,b])=>toC(o.x+o.hx*b+o.hy*a,o.y+o.hy*b-o.hx*a,0.02)));if(path(C)){cx.fillStyle='rgba(40,36,30,.22)';cx.fill();}}});
    if(d<70)for(const[a,b] of [[1.35,0.8],[1.35,-0.8],[-1.35,0.8],[-1.35,-0.8]])box({x:o.x+o.hx*a+o.hy*b,y:o.y+o.hy*a-o.hx*b,hx:o.hx,hy:o.hy,len:0.64,w:0.24,z0:0,z1:0.64,col:'#2a2826'},d+0.01,items);
    box({...o,len:4.4,w:1.78,z0:0.3,z1:0.96,front:d<60?{z0:0.66,z1:0.8,col:'#efe9d8',lights:1}:null,back:d<60?{z0:0.74,z1:0.84,col:'#9c2f27',lights:1}:null},d,items);
    cabin({x:o.x,y:o.y,hx:o.hx,hy:o.hy,col:o.col,l0:2.6,w0:1.66,off0:-0.2,l1:1.6,w1:1.36,off1:-0.38,z0:0.96,z1:1.46},d-0.01,items);}
  function bus(o,d,items){items.push({d:d+0.02,draw:()=>{const C=clipNear([[-1.4,-6.2],[1.4,-6.2],[1.4,6.2],[-1.4,6.2]].map(([a,b])=>toC(o.x+o.hx*b+o.hy*a,o.y+o.hy*b-o.hx*a,0.02)));if(path(C)){cx.fillStyle='rgba(40,36,30,.24)';cx.fill();}}});
    if(d<90)for(const[a,b] of [[4.1,1.15],[4.1,-1.15],[-3.0,1.15],[-3.0,-1.15]])box({x:o.x+o.hx*a+o.hy*b,y:o.y+o.hy*a-o.hx*b,hx:o.hx,hy:o.hy,len:1.0,w:0.32,z0:0,z1:1.0,col:'#2a2826'},d+0.01,items);
    box({...o,len:12,w:2.55,z0:0.32,z1:3.1,col:'#ecebe6',roof:'#d6d4ce',bands:[[0.36,0.95,SC.bus,0.01],[1.2,2.55,'#46505a',0.04]],front:{z0:0.95,z1:2.8,col:'#3c454d',in:0.05},back:{z0:0.7,z1:0.95,col:'#9c2f27',lights:1}},d,items);}
  /* a light-rail train: three sections that follow the track's curve, the line's colour as a stripe under the windows */
  function tram(o,items){const L=centre(r),d=Math.hypot(o.x-cam.x,o.y-cam.y);if(d>FAR*0.8)return;
    for(let k=0;k<3;k++){const s=o.s-o.dir*k*10.9;if(s<0||s>r.len)continue;const P=at(L,s),x=P.x+o.u*P.dy,y=P.y-o.u*P.dx,dd=Math.hypot(x-cam.x,y-cam.y);if(dd<6)continue;
      box({x,y,hx:P.dx*o.dir,hy:P.dy*o.dir,len:10.5,w:2.65,z0:0.35,z1:3.5,col:'#efeeea',roof:'#cfcdc7',bands:[[0.75,0.98,o.col,0.02],[1.25,2.75,'#3f4850',0.05]],front:k===0?{z0:1.0,z1:3.0,col:'#353d44',in:0.06}:null,back:k===2?{z0:1.0,z1:3.0,col:'#353d44',in:0.06}:null},dd,items);
      if(dd<120)box({x,y,hx:P.dx,hy:P.dy,len:1.6,w:1.2,z0:3.5,z1:3.9,col:'#55524d'},dd-0.05,items);}}
  function pole(o,d,items){items.push({d,draw:()=>{const rx=cam.rx*o.w/2,ry=cam.ry*o.w/2;poly3([[o.x-rx,o.y-ry,0],[o.x+rx,o.y+ry,0],[o.x+rx,o.y+ry,o.h],[o.x-rx,o.y-ry,o.h]],mix(hx(o.col),d));
    if(o.head){const hw=0.18;poly3([[o.x-cam.rx*hw,o.y-cam.ry*hw,o.h-0.95],[o.x+cam.rx*hw,o.y+cam.ry*hw,o.h-0.95],[o.x+cam.rx*hw,o.y+cam.ry*hw,o.h],[o.x-cam.rx*hw,o.y-cam.ry*hw,o.h]],mix([42,41,39],d));}}});}
  let SHD=[],OVER=0;
  function tree(t,items){const x=CAN.xy[2*t],y=CAN.xy[2*t+1],d=Math.hypot(x-cam.x,y-cam.y);if(d>FAR*0.8)return;const R=Math.max(1.2,CAN.r[t]/2),th=clamp(R*0.75,1.9,4.2),zc=th+R*0.85;
    if(d<R*1.05){OVER=Math.max(OVER,1-d/(R*1.05));}
    if(d<110)SHD.push([x+R*0.25,y+R*0.35,R*0.92,d]);
    const q=toC(x,y,0);if(q[1]<NEAR+0.5)return;if(Math.abs(q[0]/q[1])*cam.f>Wc/2+cam.f*CAN.r[t]/q[1]+40)return;
    items.push({d,draw:()=>{const W2=Wc/2,f=cam.f,X=W2+q[0]/q[1]*f,tw=Math.max(1,0.34*f/q[1]),yb=cam.hor-(0-cam.z)/q[1]*f,yt=cam.hor-(th+R*0.3-cam.z)/q[1]*f;
      if(d>1.4){cx.fillStyle=mix([104,92,77],d);cx.fillRect(X-tw/2,yt,tw,yb-yt);}
      if(q[1]<R*0.9)return;const Yc=cam.hor-(zc-cam.z)/q[1]*f,Rp=R*f/q[1],sw=Math.sin(t*0.8+x*0.05)*Rp*0.018;
      if(Rp<5){cx.fillStyle=mix([79,138,70],d);cx.beginPath();cx.ellipse(X+sw,Yc,Rp,Rp*0.9,0,0,7);cx.fill();return;}
      const blob=(ox,oy,rr,c3)=>{cx.fillStyle=mix(c3,d);cx.beginPath();cx.ellipse(X+sw*(1+oy)+ox*Rp,Yc+oy*Rp,rr*Rp,rr*Rp*0.86,0,0,7);cx.fill();};
      const k=h1(t*0.71);blob(0,0.05,0.95,[70,126,62]);for(let m=0;m<5;m++){const a=k*6.28+m*1.256;blob(Math.cos(a)*0.45,Math.sin(a)*0.32-0.05,0.55,m%2?[78,140,69]:[66,120,60]);}
      blob(-0.25,-0.32,0.48,[104,164,88]);blob(0.18,-0.42,0.32,[124,180,102]);}});}
  /* a person, drawn facing the camera: shadow, legs that swing when walking, body, arms, head with hair */
  function person(o,items){const d=Math.hypot(o.x-cam.x,o.y-cam.y);if(d>130||d<1.3)return;const q=toC(o.x,o.y,0);if(q[1]<NEAR+0.8)return;const sc=cam.f/q[1],X=Wc/2+q[0]*sc;if(X<-40||X>Wc+40)return;
    items.push({d,draw:()=>{const H=o.h,Y=z=>cam.hor-(z-cam.z)*sc,m=v=>v*sc;const vx=(o.x-cam.x)/d,vy=(o.y-cam.y)/d,sid=o.mv?Math.abs(o.hx*vy-o.hy*vx):0,ph=o.ph,sw=o.mv?Math.sin(ph):0;
      cx.fillStyle='rgba(40,36,30,'+(0.2*(1-fogK(d))).toFixed(3)+')';cx.beginPath();cx.ellipse(X,Y(0),m(0.3),Math.max(0.5,m(0.3)*cam.z/q[1]),0,0,7);cx.fill();
      const hip=H*0.5,sh=H*0.81,lw=Math.max(0.8,m(0.12)),bot=mix(hx(o.bot),d),top=mix(hx(o.top),d),skin=mix(hx(o.skin),d);
      cx.lineCap='round';cx.strokeStyle=bot;cx.lineWidth=lw;
      for(const k of [-1,1]){const fx=m(0.07*k+0.2*sw*k*sid),lift=o.mv?Math.max(0,0.06*sw*k):0;cx.beginPath();cx.moveTo(X+m(0.07*k),Y(hip));cx.lineTo(X+fx,Y(0.04+lift));cx.stroke();}
      cx.fillStyle=top;cx.beginPath();cx.moveTo(X-m(0.17),Y(hip-0.02));cx.lineTo(X+m(0.17),Y(hip-0.02));cx.lineTo(X+m(0.21),Y(sh));cx.quadraticCurveTo(X,Y(sh+0.05),X-m(0.21),Y(sh));cx.closePath();cx.fill();
      cx.strokeStyle=top;cx.lineWidth=Math.max(0.7,m(0.09));for(const k of [-1,1]){cx.beginPath();cx.moveTo(X+m(0.2*k),Y(sh-0.03));cx.lineTo(X+m(0.23*k-0.14*sw*k*sid),Y(hip+0.02));cx.stroke();}
      const hr=Math.max(0.8,m(0.105)),hy_=Y(H*0.915);cx.fillStyle=mix(hx(o.hair),d);cx.beginPath();cx.ellipse(X,hy_-hr*0.12,hr*1.02,hr*1.02,0,0,7);cx.fill();
      cx.fillStyle=skin;cx.beginPath();cx.ellipse(X,hy_+hr*0.1,hr*0.9,hr*0.92,0,0,7);cx.fill();
      if(o.bag&&sc>12){cx.fillStyle=mix([70,64,58],d);cx.fillRect(X+m(0.18),Y(hip+0.05),m(0.14),m(0.22));}}});}
  /* a rider: two wheels seen at their angle to the camera, the frame, and a rider leaning over the bars */
  function rider(o,items){const d=Math.hypot(o.x-cam.x,o.y-cam.y);if(d>140||d<2.2)return;const q=toC(o.x,o.y,0);if(q[1]<NEAR+1)return;if(Math.abs(q[0]/q[1])*cam.f>Wc/2+60)return;
    items.push({d,draw:()=>{const P=(a,z)=>[o.x+o.hx*a,o.y+o.hy*a,z],R=0.34,ink=mix([50,48,46],d),vx=(o.x-cam.x)/d,vy=(o.y-cam.y)/d,si=Math.max(0.08,Math.abs(o.hx*vy-o.hy*vx));
      cx.fillStyle='rgba(40,36,30,'+(0.18*(1-fogK(d))).toFixed(3)+')';const g=toC(o.x,o.y,0.01);if(g[1]>NEAR){const s0=cam.f/g[1];cx.beginPath();cx.ellipse(Wc/2+g[0]*s0,cam.hor-(0.01-cam.z)*s0,Math.max(1,s0*0.6*si+s0*0.2),Math.max(0.5,s0*0.2*cam.z/g[1]),0,0,7);cx.fill();}
      for(const a of [0.55,-0.55]){const w=toC(...P(a,R));if(w[1]<NEAR)continue;const s=cam.f/w[1];cx.beginPath();cx.ellipse(Wc/2+w[0]*s,cam.hor-(R-cam.z)*s,Math.max(0.6,R*s*si),R*s,0,0,7);cx.strokeStyle=ink;cx.lineWidth=Math.max(0.7,0.05*s);cx.stroke();}
      line3(P(-0.55,R),P(-0.12,0.95),0.04,ink);line3(P(-0.12,0.95),P(0.45,1.02),0.04,ink);line3(P(0.45,1.02),P(0.55,R),0.04,ink);line3(P(-0.12,0.95),P(0.05,R),0.04,ink);
      const top=mix(hx(o.top),d),bot=mix(hx(o.bot),d);line3(P(-0.1,1.0),P(0.12,0.38+0.12*Math.sin(o.ph)),0.12,bot);line3(P(-0.05,1.0),P(0.2,1.5),0.3,top);line3(P(0.2,1.48),P(0.44,1.05),0.08,top);
      const hd=toC(...P(0.27,1.68));if(hd[1]>NEAR){const s=cam.f/hd[1];cx.fillStyle=mix(hx(o.hair),d);cx.beginPath();cx.ellipse(Wc/2+hd[0]*s,cam.hor-(1.68-cam.z)*s,Math.max(0.8,0.11*s),Math.max(0.8,0.11*s),0,0,7);cx.fill();}}});}
  function buildings(items){const R=FAR*0.85;const{xy,st,ex}=BL.bld;
    near(BG,cam.x,cam.y,R,i=>{const d0=Math.hypot(BLD_CX[i]-cam.x,BLD_CY[i]-cam.y);if(d0>R)return;const a=st[i],b=st[i+1],n=(b-a)/2;if(n<3)return;
      let area=0;for(let q=0;q<n;q++){const p=a+2*q,s=a+2*((q+1)%n);area+=xy[p]*xy[s+1]-xy[s]*xy[p+1];}const sg=area>0?1:-1;const fl=Math.max(1,ex[i]||1),h=fl*FL,Sy=bStyle(i,fl),base=Sy.base;
      for(let q=0;q<n;q++){const p=a+2*q,s=a+2*((q+1)%n);const x0=xy[p],y0=xy[p+1],x1=xy[s],y1=xy[s+1];let nx=(y1-y0)*sg,ny=-(x1-x0)*sg;const wl=Math.hypot(nx,ny);if(wl<0.6)continue;nx/=wl;ny/=wl;
        if((cam.x-x0)*nx+(cam.y-y0)*ny<=0.05)continue;const dm=Math.hypot((x0+x1)/2-cam.x,(y0+y1)/2-cam.y);const pieces=dm<90?Math.max(1,Math.ceil(wl/7)):dm<180?Math.max(1,Math.ceil(wl/20)):1;
        const sh=0.8+0.2*(nx*-0.6+ny*-0.8);
        for(let k=0;k<pieces;k++){const f0=k/pieces,f1=(k+1)/pieces,ax=x0+(x1-x0)*f0,ay=y0+(y1-y0)*f0,bx=x0+(x1-x0)*f1,by=y0+(y1-y0)*f1,mx=(ax+bx)/2,my=(ay+by)/2,d=Math.hypot(mx-cam.x,my-cam.y);
          const C0=toC(ax,ay,0),C1=toC(bx,by,0);if(C0[1]<NEAR&&C1[1]<NEAR)continue;
          if(C0[1]>NEAR&&C1[1]>NEAR){const X0=C0[0]/C0[1],X1=C1[0]/C1[1],lim=Wc/2/cam.f+0.2;if((X0>lim&&X1>lim)||(X0<-lim&&X1<-lim))continue;}
          const shop=d<120?shopNear(mx+nx*3,my+ny*3):0,pl=Math.hypot(bx-ax,by-ay),sd=h1(i*7.3+q*1.7+k);
          /* café tables out on the sidewalk, close up */
          if(shop===2&&d<50&&pl>3)for(let m=0;m<Math.min(2,Math.floor(pl/3.5));m++){const f=(m+0.5)/Math.max(1,Math.min(2,Math.floor(pl/3.5))),tx=ax+(bx-ax)*f+nx*1.7,ty=ay+(by-ay)*f+ny*1.7,dd=Math.hypot(tx-cam.x,ty-cam.y);
            box({x:tx,y:ty,hx:nx,hy:ny,len:0.7,w:0.7,z0:0.7,z1:0.75,col:'#6a645b'},dd,items);box({x:tx,y:ty,hx:nx,hy:ny,len:0.08,w:0.08,z0:0,z1:0.7,col:'#4a4640'},dd+0.01,items);
            for(const e2 of [-0.62,0.62])box({x:tx+(by-ay)/pl*e2,y:ty-(bx-ax)/pl*e2,hx:nx,hy:ny,len:0.42,w:0.42,z0:0.42,z1:0.46,col:'#8a8378'},dd+0.02,items);}
          items.push({d,draw:()=>{const col=mix(base,d,sh);poly3([[ax,ay,0],[bx,by,0],[bx,by,h],[ax,ay,h]],col);
            const band=(z0,z1,c3,f0,f1)=>{const p=f=>[ax+(bx-ax)*f,ay+(by-ay)*f],P0=p(f0==null?0:f0),P1=p(f1==null?1:f1);poly3([[P0[0],P0[1],z0],[P1[0],P1[1],z0],[P1[0],P1[1],z1],[P0[0],P0[1],z1]],c3);};
            if(d<80)band(0,0.32,mix(base,d,sh*0.8));
            if(Sy.kind===3&&d<170){const lc=mix([118,132,140],d,sh);for(let fz=1;fz<Math.min(fl,45);fz++)band(fz*FL-0.1,fz*FL+0.12,lc);}
            if(d>95)return;
            if(!shop&&Sy.pil&&d<85){band(0,2.7,mix(base,d,sh*0.42));const nc=Math.max(1,Math.round(pl/3.6));for(let m=0;m<=nc;m++){const f=m/nc;band(0,2.7,mix(base,d,sh),Math.max(0,f-0.18/pl),Math.min(1,f+0.18/pl));}}
            if(shop){poly3([[ax,ay,0],[bx,by,0],[bx,by,3.0],[ax,ay,3.0]],mix(rgb('glass'),d,sh*0.95));
              if(d<55){const nm=Math.max(1,Math.round(pl/2.4));for(let m=1;m<nm;m++){const f=m/nm,px=ax+(bx-ax)*f,py=ay+(by-ay)*f,ux=(bx-ax)/pl*0.05,uy=(by-ay)/pl*0.05;poly3([[px-ux,py-uy,0],[px+ux,py+uy,0],[px+ux,py+uy,3.0],[px-ux,py-uy,3.0]],mix([111,107,100],d,sh));}}
              poly3([[ax,ay,3.0],[bx,by,3.0],[bx,by,3.6],[ax,ay,3.6]],mix([63,61,57],d,sh));
              if(pl>2.5){const g0=0.5-Math.min(0.32,1.6/pl),g1=1-g0,p0x=ax+(bx-ax)*g0,p0y=ay+(by-ay)*g0,p1x=ax+(bx-ax)*g1,p1y=ay+(by-ay)*g1;poly3([[p0x,p0y,3.18],[p1x,p1y,3.18],[p1x,p1y,3.42],[p0x,p0y,3.42]],mix([233,228,217],d,sh));}
              if(sd<0.55&&d<80)poly3([[ax,ay,2.95],[bx,by,2.95],[bx+nx*1.3,by+ny*1.3,2.45],[ax+nx*1.3,ay+ny*1.3,2.45]],mix(hx(pick(AWN,sd*1.8)),d,0.92));}
            if(d<75&&Sy.kind!==3){const f0=shop||Sy.pil?1:0,top=Math.min(fl,14);
              if(Sy.balc){const glass=mix([93,98,102],d,sh),lite=mix(base,d,Math.min(1.14,sh*1.1)),shd=mix(base,d,sh*0.66),ox=nx*0.9,oy=ny*0.9;
                for(let fz=Math.max(1,f0);fz<top;fz++){const z=fz*FL;band(z+1.15,z+2.6,glass,0.06,0.94);
                  if(cam.z<z+0.05)poly3([[ax,ay,z+0.05],[bx,by,z+0.05],[bx+ox,by+oy,z+0.05],[ax+ox,ay+oy,z+0.05]],shd);
                  poly3([[ax+ox,ay+oy,z+0.05],[bx+ox,by+oy,z+0.05],[bx+ox,by+oy,z+1.05],[ax+ox,ay+oy,z+1.05]],lite);}}
              else{const wc=Sy.kind===2?mix([104,110,115],d,sh):Sy.kind===4?mix(base,d,sh*0.6):mix(base,d,sh*0.74),ww=Sy.kind===4?0.9:Sy.kind===2?1.6:1.2;const nw=Math.floor(pl/3);if(nw>=1){const off0=(pl-nw*3)/2;
                for(let fz=f0;fz<top;fz++){const z0=fz*FL+(Sy.kind===4?0.8:0.95),z1=z0+(Sy.kind===4?1.6:1.35);for(let w=0;w<nw;w++){const t0=(off0+w*3+1.5-ww/2)/pl,t1=(off0+w*3+1.5+ww/2)/pl;band(z0,z1,wc,t0,t1);}}}}}}});}}});}
  /* moving traffic, by lane: cars and buses; trains on the light-rail strip */
  function traffic(items,bi0){const B=SEC.blocks(r),L=centre(r);for(let bi=Math.max(0,bi0-2);bi<B.length;bi++){const blk=B[bi];if(blk.a>c+FAR*0.75)break;if(blk.b<c-FAR*0.6)continue;
    const Mo=SEC.model(r,blk);if(Mo.ped||Mo.part)continue;const Ls=lay(Mo),span=Math.max(20,bEnd(B,bi)-blk.a);const F=Mo.F;
    for(const dir of Mo.ow?[1]:[-1,1]){const lanes=Ls.filter(o=>o.q.k==='lane'&&o.q.dir===dir);if(!lanes.length)continue;
      const busL=lanes.find(o=>o.q.bus),gen=lanes.filter(o=>!o.q.bus),flow=(F.veh||0)/16*(Mo.ow?1:0.5),vC=8.3,vB=6.5;
      const put=(lane,dens,v,bus,seed)=>{if(dens<=0)return;const n=Math.floor(span*dens+h1(seed));for(let k=0;k<n;k++){const jit=h1(seed*7+k)*0.6;let s=((k+jit)/n*span+dir*v*t)%span;if(s<0)s+=span;s+=blk.a;
        const mid=(lane.u0+lane.u1)/2,P=at(L,s);car({x:P.x+mid*P.dy,y:P.y-mid*P.dx,hx:P.dx*dir,hy:P.dy*dir,col:CARS[Math.floor(h1(seed+k*3.1)*CARS.length)],bus,moving:true},items);}};
      gen.forEach((ln,li)=>put(ln,flow/3600/vC/gen.length,vC,false,bi*101+li*13+(dir+2)*7));
      const pk=Mo.pk||0;if(pk>0){const ln=busL||(dir===1?gen[gen.length-1]:gen[0]);if(ln)put(ln,pk/3600/vB,vB,true,bi*53+(dir+2)*29+5);}}}
    /* trains: every TRAM_HW seconds each way along the whole street, drawn where the block under them has the rail strip */
    const per=TRAM_V*TRAM_HW;for(const dir of [1,-1]){let s0=(h1(r.sid*3.7+dir)*per+dir*TRAM_V*t)%per;if(s0<0)s0+=per;
      for(let s=s0-per*Math.ceil((c+FAR)/per+1);s<c+FAR;s+=per){if(s<c-FAR*0.5||s<0||s>r.len)continue;const bi=blockAt(s),Mo=SEC.model(r,B[bi]),rs=lay(Mo).find(o=>o.q.k==='rail');if(!rs)continue;
        const mid=(rs.u0+rs.u1)/2,P=at(L,s);tram({s,dir,u:mid+1.9*dir,x:P.x+(mid+1.9*dir)*P.dy,y:P.y-(mid+1.9*dir)*P.dx,col:LINECOL[rs.q.line]||'#77746c'},items);}}}
  /* people on the sidewalks and the boulevard walkway (more where there are more shops), riders on bike paths, people at stops */
  function crowd(items){const B=SEC.blocks(r),L=centre(r),R=125;
    for(let bi=0;bi<B.length;bi++){const blk=B[bi],a=blk.a,b=bEnd(B,bi);if(b<c-R||a>c+R)continue;const Mo=SEC.model(r,blk),Ls=lay(Mo),F=Mo.F||{},span=Math.max(10,b-a),act=Math.min(20,F.act||0);
      const strips=[];for(const o of Ls){const q=o.q;
        if(q.k==='sw'){const bw=q.bike?q.bike.w:0;let p0=o.u0,p1=o.u1;if(q.flex){p0+=0.6;p1-=0.6;}else if(q.side<0){p1-=bw+0.55;p0+=0.4;}else{p0+=bw+0.55;p1-=0.4;}if(p1-p0>0.4)strips.push([p0,p1,1]);
          if(q.bike)strips.push(q.flex?[-q.bike.w/2+0.4,q.bike.w/2-0.4,2,q.bike.two]:q.side<0?[o.u1-bw+0.35,o.u1-0.35,2,q.bike.two,-1]:[o.u0+0.35,o.u0+bw-0.35,2,q.bike.two,1]);}
        else if(q.k==='median'&&q.walk){const mid=(o.u0+o.u1)/2,w=Math.min(4,(o.u1-o.u0)*0.4);strips.push([mid-w/2+0.4,mid+w/2-0.4,1]);}
        else if(q.k==='paving')strips.push([o.u0+0.5,o.u1-0.5,1]);
        else if(q.k==='bike')strips.push([o.u0+0.35,o.u1-0.35,2,q.two,q.side||1]);}
      strips.forEach((sp,si)=>{const[p0,p1,kind]=sp,seedB=bi*977+si*131;
        const dens=kind===1?(Mo.ped?2.6:1)*(1.2+0.95*act):0.8;const n=Math.min(48,Math.floor(span/100*dens+h1(seedB)));
        for(let k=0;k<n;k++){const z=seedB*13+k*7.1,mv=kind===2||h1(z)<0.72,v=kind===2?3.6+h1(z+5)*1.6:1.1+h1(z+1)*0.45,dr=kind===2?(sp[3]?(h1(z+2)<0.5?1:-1):(sp[4]||1)):(h1(z+2)<0.5?1:-1);
          let s=h1(z+3)*span;if(mv){s=(s+dr*v*t)%span;if(s<0)s+=span;}s+=a;if(Math.abs(s-c)>R)continue;if(L.JX.some(j=>Math.abs(s-j.c)<j.hw+1.2))continue;let uu=p0+(p1-p0)*h1(z+4);
          const P=at(L,s);let x=P.x+uu*P.dy,y=P.y-uu*P.dx;if(Math.hypot(x-cam.x,y-cam.y)<1.6)continue;
          const o={x,y,hx:P.dx*dr,hy:P.dy*dr,mv,ph:(s*(kind===2?1.4:2.3))%(Math.PI*2),h:1.56+h1(z+6)*0.3,top:pick(TOPS,h1(z+7)),bot:pick(BOTS,h1(z+8)),skin:pick(SKIN,h1(z+9)),hair:pick(HAIR,h1(z+10)),bag:h1(z+11)<0.25};
          if(kind===2)rider(o,items);else person(o,items);}});}
    for(let i=0;i<NSTOP;i++){const x=BUSSTOPS.xy[2*i],y=BUSSTOPS.xy[2*i+1];if(Math.abs(x-cam.x)>120||Math.abs(y-cam.y)>120)continue;const P=at(L,c),n=1+Math.floor(h1(i*5.3)*3);
      for(let k=0;k<n;k++){const z=i*31+k*3.3,o_=(k-n/2)*0.8+h1(z)*0.4;person({x:x+P.dx*o_+P.dy*(h1(z+1)-0.5)*0.8,y:y+P.dy*o_-P.dx*(h1(z+1)-0.5)*0.8,hx:P.dx,hy:P.dy,mv:false,ph:0,h:1.55+h1(z+2)*0.3,top:pick(TOPS,h1(z+3)),bot:pick(BOTS,h1(z+4)),skin:pick(SKIN,h1(z+5)),hair:pick(HAIR,h1(z+6)),bag:h1(z+7)<0.4},items);}}}

  /* ---------- one frame ---------- */
  function render(){if(!on||!cx||Wc<10||Hc<10)return;const bi=place();
    const key=r.sid+'|'+Math.round(c/40)+'|'+S.future+'|'+dw;if(key!==gKey){gKey=key;const P=at(centre(r),clamp(c+dw*FAR*0.4,0,r.len));G=ground(r,c-FAR-40,c+FAR+40,P.x,P.y,FAR*0.95);}
    cx.setTransform(DPR,0,0,DPR,0,0);const hr=cam.hor;{const sk=cx.createLinearGradient(0,0,0,hr);sk.addColorStop(0,'rgb(214,224,230)');sk.addColorStop(0.7,'rgb(236,238,236)');sk.addColorStop(1,'rgb('+HAZE.join(',')+')');cx.fillStyle=sk;}cx.fillRect(0,0,Wc,hr+1);cx.fillStyle='rgb('+GRND.join(',')+')';cx.fillRect(0,hr,Wc,Hc-hr);
    for(const g of G.polys){const d=Math.hypot(g.mx-cam.x,g.my-cam.y);if(d>FAR*1.4&&g.layer>1)continue;const P=[];for(let i=0;i<g.pts.length;i+=2)P.push(toC(g.pts[i],g.pts[i+1],0));const C=clipNear(P);if(!path(C))continue;
      cx.globalAlpha=g.a;cx.fillStyle=mix(g.col,g.layer===1?Math.max(60,d*0.5):d);cx.fill();}cx.globalAlpha=1;
    const hz=cx.createLinearGradient(0,hr-2,0,hr+Math.max(24,Hc*0.06));hz.addColorStop(0,'rgba('+HAZE.join(',')+',.95)');hz.addColorStop(1,'rgba('+HAZE.join(',')+',0)');cx.fillStyle=hz;cx.fillRect(0,hr-2,Wc,Math.max(26,Hc*0.06)+2);
    const items=[];SHD=[];OVER=0;buildings(items);
    const R=FAR*0.8,g0=CAN.cell;{const gx0=Math.max(0,Math.floor((cam.x-R)/g0)-CAN.x0),gx1=Math.min(CAN.nx-1,Math.floor((cam.x+R)/g0)-CAN.x0),gy0=Math.max(0,Math.floor((cam.y-R)/g0)-CAN.y0),gy1=Math.min(CAN.ny-1,Math.floor((cam.y+R)/g0)-CAN.y0);
      for(let gy=gy0;gy<=gy1;gy++)for(let gx=gx0;gx<=gx1;gx++){const cid=gy*CAN.nx+gx;for(let k=CAN.start[cid];k<CAN.start[cid+1];k++)tree(k,items);}}
    for(const o of G.stat){if(o.k==='wire'){const mx=(o.a[0]+o.b[0])/2,my=(o.a[1]+o.b[1])/2,d=Math.hypot(mx-cam.x,my-cam.y);if(d>FAR*0.7)continue;items.push({d:d-0.2,draw:()=>line3(o.a,o.b,o.w,mix(hx(o.col),d))});continue;}
      const d=Math.hypot(o.x-cam.x,o.y-cam.y);if(d>FAR*0.8)continue;if(o.k==='car')car(o,items);
      else if(o.k==='lamp'){if(d>160)continue;pole({x:o.x,y:o.y,h:6.2,w:0.13,col:'#5f5c57'},d,items);items.push({d:d-0.01,draw:()=>{const col=mix([95,92,87],d);line3([o.x,o.y,6.1],[o.x+o.ax*1.5,o.y+o.ay*1.5,6.35],0.07,col);line3([o.x+o.ax*1.3,o.y+o.ay*1.3,6.3],[o.x+o.ax*1.8,o.y+o.ay*1.8,6.3],0.16,mix([70,68,64],d));}});}
      else if(o.k==='bench'){if(d>70)continue;box({x:o.x,y:o.y,hx:o.hx,hy:o.hy,len:1.8,w:0.45,z0:0.4,z1:0.46,col:'#8a7458'},d,items);box({x:o.x-o.nx*0.22,y:o.y-o.ny*0.22,hx:o.hx,hy:o.hy,len:1.8,w:0.06,z0:0.5,z1:0.85,col:'#7d684f'},d+0.01,items);
        for(const e of [-0.75,0.75])box({x:o.x+o.hx*e,y:o.y+o.hy*e,hx:o.hx,hy:o.hy,len:0.08,w:0.4,z0:0,z1:0.4,col:'#4a4640'},d+0.02,items);}
      else pole(o,d,items);}
    signs(items);
    for(let k=0;k<SIG.length/2;k++){const x=SIG[2*k],y=SIG[2*k+1];if(Math.abs(x-cam.x)>180||Math.abs(y-cam.y)>180)continue;pole({x,y,h:3.9,w:0.14,col:'#4a4844',head:true},Math.hypot(x-cam.x,y-cam.y),items);}
    for(let i=0;i<NSTOP;i++){const x=BUSSTOPS.xy[2*i],y=BUSSTOPS.xy[2*i+1];if(Math.abs(x-cam.x)>180||Math.abs(y-cam.y)>180)continue;const d=Math.hypot(x-cam.x,y-cam.y);const P=at(centre(r),c);
      box({x,y,hx:P.dx,hy:P.dy,len:3.4,w:1.4,z0:0.05,z1:2.5,col:'#b9c6cc',alpha:0.5},d,items);pole({x:x+P.dx*2.2,y:y+P.dy*2.2,h:2.9,w:0.1,col:SC.bus,head:false},d-0.05,items);}
    NEARV=0;traffic(items,bi);crowd(items);
    for(const[x,y,R_,d] of SHD){const P=[];for(let k=0;k<14;k++){const a=k/14*6.2832;P.push(toC(x+Math.cos(a)*R_,y+Math.sin(a)*R_*0.9,0.015));}const C=clipNear(P);if(!path(C))continue;cx.fillStyle='rgba(38,48,30,'+(0.17*(1-fogK(d))).toFixed(3)+')';cx.fill();}
    items.sort((p,q)=>q.d-p.d);for(const it of items)it.draw();
    if(OVER>0.02){const g=cx.createLinearGradient(0,0,0,Hc*0.42);g.addColorStop(0,'rgba(62,112,56,'+(0.85*Math.min(1,OVER*1.6)).toFixed(2)+')');g.addColorStop(1,'rgba(62,112,56,0)');cx.fillStyle=g;cx.fillRect(0,0,Wc,Hc*0.42);}
    planMark();hudTick(bi);sound(bi);}

  /* ---------- the sound of the street: off until asked for. Traffic is a low rumble at the block's noise level (CNOSSOS dB on
     the sidewalk), tyres hiss louder as cars and buses pass close, birds sing where the street is quiet and shaded, and footsteps
     (or wind, riding) follow your pace. Built from noise and tones in the browser; nothing is recorded */
  function auInit(){if(AU)return AU;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;const a=new AC(),sr=a.sampleRate,buf=a.createBuffer(1,sr*2,sr),dd=buf.getChannelData(0);let l=0;
    for(let i=0;i<dd.length;i++){const w=Math.random()*2-1;l=(l+0.02*w)/1.02;dd[i]=l*3.5;}
    const wb=a.createBuffer(1,sr*2,sr),wd=wb.getChannelData(0);for(let i=0;i<wd.length;i++)wd[i]=Math.random()*2-1;
    const mk=(b,type,f,q)=>{const s0=a.createBufferSource();s0.buffer=b;s0.loop=true;const fl=a.createBiquadFilter();fl.type=type;fl.frequency.value=f;if(q)fl.Q.value=q;const g=a.createGain();g.gain.value=0;s0.connect(fl);fl.connect(g);s0.start();return{fl,g};};
    const master=a.createGain();master.gain.value=0.7;master.connect(a.destination);const rum=mk(buf,'lowpass',520),hiss=mk(wb,'bandpass',2400,0.7),wind=mk(wb,'lowpass',900);
    rum.g.connect(master);hiss.g.connect(master);wind.g.connect(master);AU={a,master,rum,hiss,wind,nextBird:0,wb};return AU;}
  function chirp(A,when,f0,f1,dur,vol){const o=A.a.createOscillator(),g=A.a.createGain();o.type='sine';o.frequency.setValueAtTime(f0,when);o.frequency.exponentialRampToValueAtTime(f1,when+dur);
    g.gain.setValueAtTime(0,when);g.gain.linearRampToValueAtTime(vol,when+dur*0.2);g.gain.exponentialRampToValueAtTime(0.0001,when+dur);o.connect(g);g.connect(A.master);o.start(when);o.stop(when+dur+0.02);}
  function stepSound(A,when,vol){const s0=A.a.createBufferSource();s0.buffer=A.wb;const fl=A.a.createBiquadFilter();fl.type='lowpass';fl.frequency.value=700;const g=A.a.createGain();
    g.gain.setValueAtTime(vol,when);g.gain.exponentialRampToValueAtTime(0.0001,when+0.09);s0.connect(fl);fl.connect(g);g.connect(A.master);s0.start(when,Math.random()*1.5,0.1);}
  function sound(bi){if(!snd||!AU)return;const A=AU,now=A.a.currentTime,Mo=SEC.model(r,SEC.blocks(r)[bi]),F=Mo.F||{},db=F.db||55;
    const base=clamp((db-50)/26,0,1),near=clamp(NEARV*6,0,1);
    A.rum.g.gain.setTargetAtTime(0.05+0.5*base*base+0.25*near,now,0.4);A.rum.fl.frequency.setTargetAtTime(380+500*base+500*near,now,0.4);
    A.hiss.g.gain.setTargetAtTime(0.012+0.11*near+0.03*base,now,0.15);
    A.wind.g.gain.setTargetAtTime(mode==='bike'?0.06*vk*spd/2:0,now,0.3);
    const quiet=db<60&&(F.shade||0)>=35;if(quiet&&now>A.nextBird){const f=2600+Math.random()*1800,n=2+Math.floor(Math.random()*4);for(let k=0;k<n;k++)chirp(A,now+k*0.13,f*(1+0.08*Math.sin(k)),f*1.25,0.09,0.035*(1-base));A.nextBird=now+1.2+Math.random()*(db<55?2.5:5);}}
  function soundOn(v){snd=v;if(v){const A=auInit();if(!A){snd=false;return;}if(A.a.state==='suspended')A.a.resume();A.master.gain.setTargetAtTime(0.7,A.a.currentTime,0.2);}
    else if(AU)AU.master.gain.setTargetAtTime(0,AU.a.currentTime,0.15);}
  let lastStep=0;
  /* ---------- loop, input ---------- */
  const atEnd=()=>dw>0?c>=r.len-0.01:c<=0.01;
  function loop(ts){raf=0;if(!on)return;const dt=last?Math.min(0.1,(ts-last)/1000):0;last=ts;const vmax=(mode==='bike'?VB:VW)*spd;
    vk+=((play?1:0)-vk)*Math.min(1,dt*2.6);if(vk<0.002&&!play)vk=0;
    if(vk>0){c=clamp(c+dw*vmax*vk*dt,0,r.len);const bi=blockAt(c);if(WALK.cur&&WALK.cur.r===r&&WALK.cur.i!==bi)WALK.follow(bi);if(atEnd()){play=false;vk=0;hudSync();}}
    if(snd&&AU&&mode==='walk'&&vk>0.25&&Math.abs(c-lastStep)>=0.74){lastStep=c;stepSound(AU,AU.a.currentTime+0.01,0.05*vk);}
    t+=dt;if(!drag&&(play||spin)&&Math.abs(yawOff)>0.001){yawOff*=Math.pow(spin?0.18:0.35,dt);if(spin&&Math.abs(yawOff)<0.01){spin=false;yawOff=0;}}
    if(u!=null){const tu=cam.tu==null?u:cam.tu,stp=vmax*vk*dt*0.45+0.6*dt;u+=clamp(tu-u,-stp,stp);}
    render();raf=requestAnimationFrame(loop);}
  const kick=()=>{dirty=true;if(!raf&&on)raf=requestAnimationFrame(loop);};
  function size(){if(!cv)return;const mr=mapEl.getBoundingClientRect();let h=mr.height;if(drawerOpen()&&drawerEl.offsetHeight){const top=drawerEl.offsetTop;if(top>40&&top<h)h=top;}
    h=Math.max(120,h);DPR=Math.min(window.devicePixelRatio||1,1.5);Wc=mr.width;Hc=h;cv.style.height=h+'px';cv.width=Math.round(Wc*DPR);cv.height=Math.round(Hc*DPR);
    hud.style.maxWidth=(Wc-24)+'px';hud.style.bottom=Math.max(8,mr.height-h+10)+'px';if(jel){jel.style.height=h+'px';}jKey='';kick();}
  function build(){if(cv)return;cv=document.createElement('canvas');cv.id='eye';cv.setAttribute('role','img');cv.setAttribute('aria-label','הרחוב בגובה העיניים');cx=cv.getContext('2d');
    hud=document.createElement('div');hud.id='eyehud';jel=document.createElement('div');jel.id='eyej';mapEl.appendChild(cv);mapEl.appendChild(jel);mapEl.appendChild(hud);
    cv.addEventListener('pointerdown',ev=>{drag={x:ev.clientX,y0:yawOff};try{cv.setPointerCapture(ev.pointerId);}catch(e){}hint=false;hudSync();kick();});
    cv.addEventListener('pointermove',ev=>{if(!drag)return;yawOff=clamp(drag.y0-(ev.clientX-drag.x)/Math.max(200,Wc)*2.2,-Math.PI,Math.PI);kick();});
    const up=()=>{drag=null;kick();};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
    cv.addEventListener('wheel',ev=>{ev.preventDefault();if(Math.abs(ev.deltaY)<2)return;step(ev.deltaY>0?3:-3);hint=false;},{passive:false});
    jel.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-arm]');if(!b)return;ev.preventDefault();const a=jArms[+b.dataset.arm];if(a)turn(a);});
    window.addEventListener('resize',()=>{if(on)size();});
    if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>{if(on)size();}).observe(drawerEl);}
  function step(ds){c=clamp(c+ds*dw,0,r.len);const bi=blockAt(c);if(WALK.cur&&WALK.cur.i!==bi)WALK.follow(bi);kick();}

  /* ---------- junctions: the cross street named over the picture, a turn button on each side ---------- */
  /* the next junction ahead, from 90 m (120 m on a bike) until the far side of it, with its arms sorted to right, left and ahead */
  function nextJ(){const L=centre(r),look=mode==='bike'?130:90;let best=null;
    for(const j of L.J){const rel=(j.c-c)*dw;if(rel<-(j.hw+1.5)||rel>look)continue;if(!best||rel<best.rel)best={j,rel};}if(!best)return null;
    const j=best.j,o=armsOf(j);return{j,rel:best.rel,...o,end:dw>0?j.c>r.len-20:j.c<20};}
  /* a junction's named arms, as the walker sees them: to the right, to the left, straight ahead (behind ones are dropped) */
  function armsOf(j){const L=centre(r),P=at(L,j.c),hx_=P.dx*dw,hy_=P.dy*dw,R=[],Lf=[],A=[];const seen=new Map();
    /* straight on is one arm only: of those within about 40 degrees, the most aligned, a main street first when two are nearly even, and
       on a bike one that may be ridden into before one that may not. The others there are slight turns to their side */
    const cand=[];for(const a of j.arms){if(!armOk(a.e)||(r.i>=0&&EROAD[a.e]===r.i))continue;const nm=armName(a.e);if(nm===r.name)continue;const dot=a.ux*hx_+a.uy*hy_,cr=a.ux*hy_-a.uy*hx_;if(dot<-0.75)continue;cand.push({...a,name:nm,dot,cr,no:mode==='bike'&&!rideArm(a)});}
    const rank=a=>a.dot+(EROAD[a.e]>=0?0.12:0)-(a.no?1:0);let best=null;for(const a of cand)if(a.dot>0.75&&(!best||rank(a)>rank(best)))best=a;
    /* a street met twice on one side is named once, by the arm that is open */
    for(const a of cand){const k=a===best?'A':a.cr>0?'R':'L',was=seen.get(k+a.name);a.soft=k!=='A'&&a.dot>0.5;if(was){if(was.no&&!a.no)Object.assign(was,a);continue;}seen.set(k+a.name,a);(k==='R'?R:k==='L'?Lf:A).push(a);}
    return{R,L:Lf,A};}
  /* a junction arm one may ride into: along the traffic, or on the street's other carriageway when that one runs this way */
  function rideArm(a){if(rideOut(a.e,a.v))return true;const vx=NXY[2*a.v],vy=NXY[2*a.v+1];for(const q of streetEdges(ES[a.e])){if(q===a.e)continue;const x=EMX[q]-vx,y=EMY[q]-vy,al=x*a.ux+y*a.uy,ac=Math.abs(x*a.uy-y*a.ux);if(ac<4||ac>28||al<-12||al>45)continue;
      const n0=E[2*q],n1=E[2*q+1],dx=NXY[2*n1]-NXY[2*n0],dy=NXY[2*n1+1]-NXY[2*n0+1],c=(dx*a.ux+dy*a.uy)/(Math.hypot(dx,dy)||1);if(Math.abs(c)>0.8&&rideOut(q,c>0?n0:n1))return true;}return false;}
  /* how far off the line a street ahead leaves: straight on, or a slight right or left */
  const veer=a=>a.dot>0.94?'ישר':a.cr>0?'קצת ימינה':'קצת שמאלה';
  /* street-name plates at the near corner of each junction ahead, on the side the street leaves to */
  function signs(items){const L=centre(r);for(const j of L.JX){const rel=(j.c-c)*dw;if(rel<0||rel>75)continue;const o=armsOf(j);
    for(const[sd,list] of [[1,o.R],[-1,o.L]]){if(!list.length)continue;const s=j.c-dw*(j.hw+1.2),Mo=SEC.model(r,SEC.blocks(r)[blockAt(s)]),Ls=lay(Mo),road=Ls.filter(q=>q.q.k!=='sw');if(!road.length)continue;
      const ue=sd*dw>0?road[road.length-1].u1+0.5:road[0].u0-0.5,[x,y]=pt(L,s,ue),d=Math.hypot(x-cam.x,y-cam.y),nm=list[0].name;
      items.push({d,draw:()=>{const q=toC(x,y,0);if(q[1]<1)return;const sc=cam.f/q[1],X=Wc/2+q[0]*sc,Y=z=>cam.hor-(z-cam.z)*sc;
        cx.fillStyle=mix([80,78,74],d);cx.fillRect(X-Math.max(0.6,0.04*sc),Y(2.75),Math.max(1.2,0.08*sc),Y(0)-Y(2.75));const fs=0.2*sc;if(fs<4)return;
        cx.font='700 '+fs.toFixed(1)+'px '+fontF();const mt=cx.measureText?cx.measureText(nm):null,tw=((mt&&mt.width)||nm.length*fs*0.55)+fs*0.9;
        cx.fillStyle='rgba(255,255,255,'+(1-fogK(d)).toFixed(2)+')';cx.fillRect(X-tw/2,Y(3.15),tw,Y(2.75)-Y(3.15));cx.strokeStyle=mix([40,40,40],d);cx.lineWidth=Math.max(0.6,0.012*sc);cx.strokeRect(X-tw/2,Y(3.15),tw,Y(2.75)-Y(3.15));
        cx.fillStyle=mix([20,20,20],d);cx.textAlign='center';cx.textBaseline='middle';cx.fillText(nm,X,(Y(3.15)+Y(2.75))/2);}});}}}
  /* the compass way a direction points (map y is north): the way a turn leads, and the way you are going */
  const WAYS=['מזרחה','צפון-מזרחה','צפונה','צפון-מערבה','מערבה','דרום-מערבה','דרומה','דרום-מזרחה'];
  const way=(dx,dy)=>WAYS[((Math.round(Math.atan2(dy,dx)/(Math.PI/4))%8)+8)%8];
  const ARW={R:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 20V12a3 3 0 0 1 3-3h8M14 5l4 4-4 4"/></svg>',L:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 20V12a3 3 0 0 0-3-3H6M10 5 6 9l4 4"/></svg>',A:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M7 10l5-5 5 5"/></svg>',
    AR:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 20v-6l8.5-8.5M10 5h7v7"/></svg>',AL:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 20v-6L7.5 5.5M14 5H7v7"/></svg>',no:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M7.5 12h9"/></svg>'};
  function jTick(){if(!jel)return;const J=on?nextJ():null;const key=J?J.j.c+'|'+dw+'|'+mode+'|'+(J.rel>J.j.hw+2?Math.round(J.rel/5):'in')+'|'+Hc:'none|'+Hc;if(key===jKey)return;jKey=key;
    if(!J||(!J.R.length&&!J.L.length&&!J.A.length&&!J.end)){jel.innerHTML='';jArms=[];return;}
    const nm=r.name,same=J.R.length&&J.L.length&&J.R.some(a=>J.L.some(b=>b.name===a.name)),and=a=>a.length<2?a[0]:a.slice(0,-1).join(', ')+' ו'+a[a.length-1];
    const rN=J.R.map(a=>a.name),lN=J.L.map(a=>a.name),cross=[...new Set(rN.concat(lN))];
    /* the terms, exactly: a street that goes on both sides crosses; one that starts at this street branches off to one side;
       this street either goes on through the junction, ends at it, or goes on in line under another name */
    const parts=[];
    if(same)parts.push(J.R.find(a=>lN.includes(a.name)).name+' חוצה את '+nm);
    else{if(rN.length&&lN.length)parts.push(and(rN)+' יוצא ימינה, '+and(lN)+' שמאלה');else if(rN.length)parts.push(and(rN)+' יוצא ימינה');else if(lN.length)parts.push(and(lN)+' יוצא שמאלה');}
    const on_=J.A[0];
    if(J.end)parts.push(!on_?nm+' מסתיים כאן':on_.no?nm+' מסתיים כאן, ואין המשך ישר ברכיבה':nm+' ממשיך '+(on_.dot>0.94?'ישר ':'')+'בשם '+on_.name);else if(cross.length)parts.push(nm+' ממשיך ישר');
    const title=cross.length?cross.slice(0,2).join(' · '):J.A.length?J.A[0].name:'סוף '+nm,dist=J.rel>J.j.hw+2?'בעוד '+nice(Math.max(5,Math.round(J.rel/5)*5))+' מ׳':'בצומת';
    jArms=[];const btn=(a,k)=>{if(a.no)return '<span class="ej-t ej-no ej-'+k+'" data-tip="'+esc(a.name+' חד-סטרי לכיוון השני, ואין בו שביל דו-כיווני')+'">'+ARW.no+'<span><small>נגד כיוון הנסיעה</small><b>'+esc(a.name)+'</b></span></span>';const vr=k==='A'?veer(a):'',ar=(k==='A'?vr!=='ישר':a.soft)?(a.cr>0?ARW.AR:ARW.AL):ARW[k];const go=ext&&STROLL.next()&&STROLL.recOf(a.e)===STROLL.next();jArms.push(a);return '<button type="button" class="ej-t ej-'+k+(go?' ej-go':'')+'" data-arm="'+(jArms.length-1)+'" aria-label="'+esc((k==='R'?'לפנות ימינה ל':k==='L'?'לפנות שמאלה ל':'להמשיך '+vr+' ל')+a.name+', '+way(a.ux,a.uy))+'">'+ar+'<span><small>'+(k==='A'?vr:(a.soft?'קצת ':'')+(k==='R'?'ימינה':'שמאלה'))+', '+(go?'המסלול':way(a.ux,a.uy))+'</small><b>'+esc(a.name)+'</b></span></button>';};
    jel.innerHTML='<div class="ej-top"><div class="ej-b"><b>'+esc(title)+'</b><small>'+esc(dist+(J.j.sig?' · רמזור':'')+(J.end?' · '+parts[parts.length-1]:''))+'</small></div>'+(J.A.length?'<div class="ej-a">'+J.A.map(a=>btn(a,'A')).join('')+'</div>':'')+'</div>'+
      (J.R.length?'<div class="ej-side ej-sr">'+J.R.slice(0,3).map(a=>btn(a,'R')).join('')+'</div>':'')+(J.L.length?'<div class="ej-side ej-sl">'+J.L.slice(0,3).map(a=>btn(a,'L')).join('')+'</div>':'');}
  /* turn: open the cross street's own walk where the arm leaves this street, heading away from the junction */
  function turn(a){const e=a.e;let r2=null;try{r2=EROAD[e]>=0?ROADS[EROAD[e]]:streetProfile(ES[e],e);}catch(err){r2=null;}if(!r2||!r2.edges||!r2.edges.length)return false;
    const L2=centre(r2),vx=NXY[2*a.v],vy=NXY[2*a.v+1];let bi=0,bd=1e18;for(let i=0;i<L2.nb;i++){const d=(L2.X[i]-vx)**2+(L2.Y[i]-vy)**2;if(d<bd){bd=d;bi=i;}}
    const sv=clamp(bi*ST,0,r2.len),P=at(L2,sv);let d2=(P.dx*a.ux+P.dy*a.uy)>=0?1:-1;if(sv<4)d2=1;else if(sv>r2.len-4)d2=-1;
    const half=lay(SEC.model(r,SEC.blocks(r)[blockAt(c)])).tot/2,c2=clamp(sv+d2*(half+2),0,r2.len);
    const B2=SEC.blocks(r2);let i2=0;for(let k=0;k<B2.length;k++)if(c2>=B2[k].a)i2=k;
    if(ext){const P2=at(L2,c2),m=mode==='bike'?'ride':'walk';jKey='';openProfile(r2,false);WALK.open(r2,i2,{x:P2.x,y:P2.y,dx:P2.dx*d2,dy:P2.dy*d2,mode:m});return true;}
    pend={r:r2,c:c2,dir:d2,mode,yaw0:Math.atan2(cam.fy,cam.fx)};jKey='';openProfile(r2,false);WALK.open(r2,i2);return true;}

  /* ---------- what you pass: gardens, squares, landmarks, stations and stops near the street, by chainage ---------- */
  function passList(){if(r._epass)return r._epass;const L=centre(r),out=[];let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<L.nb;i++){x0=Math.min(x0,L.X[i]);x1=Math.max(x1,L.X[i]);y0=Math.min(y0,L.Y[i]);y1=Math.max(y1,L.Y[i]);}
    const near_=(x,y,R)=>{if(x<x0-R||x>x1+R||y<y0-R||y>y1+R)return null;let b=-1,bd=R*R;for(let i=0;i<L.nb;i+=2){const d=(L.X[i]-x)**2+(L.Y[i]-y)**2;if(d<bd){bd=d;b=i;}}return b<0?null:{s:b*ST,side:((x-L.X[b])*L.DY[b]-(y-L.Y[b])*L.DX[b])>0?1:-1};};
    const add=(x,y,R,label,k)=>{const q=near_(x,y,R);if(q)out.push({s:q.s,side:q.side,label,k});};
    for(const g of GARDENS||[]){if(!g.n||!goodName(g.n))continue;const rr=Math.sqrt((g.a||0)/Math.PI);add(g.x,g.y,rr+30,(g.t&&!g.n.startsWith(g.t)&&!/^(כיכר|גן|גינ|פארק|שדר|חורש|טיילת|רחבת)/.test(g.n)?g.t+' ':'')+g.n,'g');}
    const O=(typeof LB!=='undefined'&&LB.osm)||null;if(O&&O.sq)for(const[n,x,y,a] of O.sq)if(n&&!(GARDENS||[]).some(g=>g.n&&n.includes(g.n)))add(x,y,Math.sqrt(a/Math.PI)+25,n,'q');
    for(const o of PLACES||[])add(o.x,o.y,60,o.n,'p');
    const RN=P.rail_now;if(RN)for(let i=0;i<RN.n.length;i++)add(RN.xy[2*i],RN.xy[2*i+1],90,'תחנת '+(RN.l[i]==='rail'?'רכבת':'רק״ל')+' '+RN.n[i],'r');
    for(let i=0;i<NSTOP;i++){const n=BUSSTOPS.n[i]||'';add(BUSSTOPS.xy[2*i],BUSSTOPS.xy[2*i+1],22,/^תחנת /.test(n)?'אוטובוס ב'+n:'תחנת אוטובוס '+n,'b');}
    const seen=new Set();return r._epass=out.sort((a,b)=>a.s-b.s).filter(o=>{const k=o.label;if(seen.has(k))return false;seen.add(k);return true;});}
  /* the line over the buttons: where you are, what you pass, and the street you just crossed */
  function passing(){const L=centre(r),here=[];for(const o of passList()){const rel=(o.s-c)*dw;if(rel<-25||rel>45)continue;here.push(o);}
    here.sort((a,b)=>(a.k==='b')-(b.k==='b')||Math.abs(a.s-c)-Math.abs(b.s-c));const side=o=>o.side*dw>0?'מימין ':'משמאל ';
    const bits=here.slice(0,2).map(o=>side(o)+o.label);
    let crossed=null;for(const j of L.J){const rel=(j.c-c)*dw;if(rel<-(j.hw+1.5)&&rel>-(j.hw+40)){const o=armsOf(j),n=[...new Set(o.R.concat(o.L).map(a=>a.name))];if(n.length)crossed=n[0];}}
    return{bits,crossed};}
  /* ---------- the controls: one small row under the picture ---------- */
  const IC={play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/></svg>',pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" stroke="none"/></svg>',
    again:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/></svg>',walk:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="13" cy="4.5" r="1.8" fill="currentColor" stroke="none"/><path d="M12 8l-2.5 5 3 2.5 1 5M9.5 13l-2.5 6M12 8l3.5 2.5L17 9"/></svg>',
    bike:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-7h5l3 7M10 9l2 7h-6M14 6h2.5"/></svg>',
    back:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7H5V3M5 7a8 8 0 1 1-1 7"/></svg>',snd:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4zM15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>',mute:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4zM16 9.5l5 5M21 9.5l-5 5"/></svg>',up:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/></svg>'};
  function hudSync(){if(!hud)return;const end=atEnd();stKey='';
    hud.innerHTML='<div class="eh-st" aria-live="polite"></div><div class="eh-row" role="toolbar" aria-label="ההליכה">'+
      '<button type="button" class="eh-b eh-play" aria-label="'+(play?'לעצור':end?'מההתחלה':(mode==='bike'?'לרכוב':'ללכת'))+'" data-tip="'+(play?'לעצור (רווח)':end?'מההתחלה':'להמשיך (רווח)')+'">'+(play?IC.pause:end?IC.again:IC.play)+'</button>'+
      '<button type="button" class="eh-b eh-mode" aria-label="'+(mode==='bike'?'לעבור להליכה':'לעבור לרכיבה')+'" data-tip="'+(mode==='bike'?'רכיבה בשביל, ובלי שביל בשולי הנתיב הימני. לחיצה: הליכה':'הליכה על המדרכה. לחיצה: רכיבה')+'">'+(mode==='bike'?IC.bike:IC.walk)+'</button>'+
      '<button type="button" class="eh-b eh-spd" aria-label="מהירות פי '+spd+'" data-tip="'+(spd===1?'בזמן אמת':'פי '+spd+' מהזמן האמיתי')+'. לחיצה משנה">'+(spd===1?'×1':'×'+spd)+'</button>'+
      '<button type="button" class="eh-b eh-snd" aria-pressed="'+snd+'" aria-label="'+(snd?'להשתיק':'להשמיע את הרחוב')+'" data-tip="'+(snd?'להשתיק':'להשמיע את הרחוב: רעש התנועה לפי הנתונים, רכבים שעוברים, ציפורים ברחוב שקט')+'">'+(snd?IC.snd:IC.mute)+'</button>'+
      '<button type="button" class="eh-b eh-back" aria-label="להסתובב" data-tip="להסתובב וללכת לכיוון השני">'+IC.back+'</button>'+
      '<button type="button" class="eh-b eh-up" aria-label="המפה מלמעלה" data-tip="חזרה למפה מלמעלה (Esc)">'+IC.up+'</button></div>'+
      (hint?'<div class="eh-h">גוררים את התמונה כדי להסתכל לצדדים. בצומת, לוחצים על שם הרחוב כדי לפנות אליו</div>':'');
    hud.querySelector('.eh-play').onclick=()=>{if(atEnd()){c=dw>0?0:r.len;u=null;WALK.follow(blockAt(c));}play=!play;hint=false;hudSync();kick();};
    hud.querySelector('.eh-mode').onclick=()=>{mode=mode==='bike'?'walk':'bike';u=null;CU.k='';hudSync();kick();WALK.render();};
    hud.querySelector('.eh-spd').onclick=()=>{spd=spd===1?2:spd===2?4:1;hudSync();};
    hud.querySelector('.eh-back').onclick=()=>uturn();hud.querySelector('.eh-snd').onclick=()=>{soundOn(!snd);hudSync();};
    hud.querySelector('.eh-up').onclick=()=>{want=false;stop();WALK.render();WALK.frame();};
    hudTick(blockAt(c));}
  function uturn(){dw=-dw;u=null;yawOff=Math.PI*0.999;spin=true;gKey='';jKey='';CU.k='';hudSync();WALK.render();kick();}
  /* the block in a line, as you would feel it: how loud, how shaded, how many shops, and for a rider whether there is a path */
  function feel(bi){const B=SEC.blocks(r),Mo=SEC.model(r,B[bi]),F=Mo.F||{},db=Math.round(F.db||0),out=[];
    if(db)out.push(LRI(db+' dB')+', '+(db>=70?'רועש מאוד':db>=65?'רועש':db>=58?'המיה של תנועה':'שקט'));
    const sh=Math.round(F.shade||0);out.push(sh>=60?'מוצל':sh>=30?'צל חלקי, '+sh+'%':sh<10?'בלי צל':'מעט צל');
    const a=Math.round(F.act||0);if(a>=12)out.push('חנויות ובתי קפה בכל הדרך');else if(a>=5)out.push(a+' עסקים ב-100 מ׳');else if(!Mo.ped)out.push('כמעט בלי עסקים');
    if(mode==='bike'){const Ls=lay(Mo);out.push(Ls.some(o=>o.q.k==='bike')?'שביל בגובה הכביש':Ls.some(o=>o.q.k==='sw'&&o.q.bike)?'שביל על המדרכה':Ls.some(o=>o.q.k==='median'&&o.q.bike)?'שביל באמצע השדרה':Mo.ped?'בלי מכוניות':'בלי שביל, בין '+(F.veh>=1000?'כ-'+nice(Math.round(F.veh/1000)*1000):'מעט')+' כלי רכב ביום');}
    return out.join(' · ');}
  function ahead(bi){const B=SEC.blocks(r),nx=bi+dw;if(nx<0||nx>=B.length)return '';const rel=dw>0?bEnd(B,bi)-c:c-B[bi].a;if(rel>45)return '';
    if(dw<0||!WALK.cur||WALK.cur.r!==r)return '';let s='';try{s=mlText(WALK.story(r,nx)||'');}catch(e){s='';}const f=s.split('. ')[0];if(!f||/דומה|בלי שינוי|באותו אופי/.test(f))return '';return 'בבלוק הבא: '+f.replace(/\.$/,'');}
  let stKey='';
  function hudTick(bi){jTick();const el=hud&&hud.querySelector('.eh-st');if(!el)return;const p=passing(),done=dw>0?c:r.len-c;
    const txt=(p.crossed?'חציתם את '+p.crossed+(p.bits.length?' · ':''):'')+p.bits.join(' · '),fe=feel(bi),nx=ahead(bi);const k=r.name+'|'+txt+'|'+fe+'|'+nx+'|'+Math.round(done/25)+'|'+dw+'|'+Math.round(c/20);if(k===stKey)return;stKey=k;
    const Ph=at(centre(r),c),wy=way(Ph.dx*dw,Ph.dy*dw);
    el.innerHTML='<b>'+esc(r.name)+' '+wy+'</b> <span>'+nice(Math.round(done/5)*5)+' מ׳ מתוך '+nice(Math.round(r.len/10)*10)+'</span><em>'+esc(fe)+'</em>'+(txt?'<i>'+esc(txt)+'</i>':'')+(nx?'<i class="eh-nx">'+esc(nx)+'</i>':'');}
  /* ---------- the drawer: the same block from above, the area around it, and what would improve it ---------- */
  let PT=null;
  
  function planMark(){const g=document.getElementById('eyeme');if(!g||!PT||PT.r!==r)return;const[X,Y]=PT.T(cam.x,cam.y);
    const fl=Math.atan2(cam.fy,cam.fx),hf=Math.atan(Wc/2/cam.f);const pnt=a=>{const[x2,y2]=PT.T(cam.x+Math.cos(a)*70,cam.y+Math.sin(a)*70);return x2.toFixed(1)+' '+y2.toFixed(1);};
    g.querySelector('circle').setAttribute('cx',X.toFixed(1));g.querySelector('circle').setAttribute('cy',Y.toFixed(1));
    g.querySelector('.cone').setAttribute('d','M'+X.toFixed(1)+' '+Y.toFixed(1)+'L'+pnt(fl+hf)+'L'+pnt(fl-hf)+'Z');}
  /* the area: the neighbourhood on each side where you stand, with the opening of its profile (its links work on the map), and
     the fixes the catalogue proposes on this block */
  const LEAD=new Map();
  function leadOf(h){if(LEAD.has(h))return LEAD.get(h);let t='';try{t=HP.text(h)||'';}catch(e){t='';}const m=t.match(/<div class="hp-lead">([\s\S]*?)<\/div>/)||t.match(/<p>[\s\S]*?<\/p>/);const v=m?(m[1]||m[0]):'';LEAD.set(h,v);return v;}
  function panel(r_,b){if(!on||r_!==r)return '';const L=centre(r),hs=[];for(const sd of [dw,-dw]){const[x,y]=pt(L,c,sd*45);const h=hoodAt(x,y);if(h&&!hs.includes(h))hs.push(h);}
    let s='';if(hs.length){const nm=hs.map(h=>h.name),ld=leadOf(HOODS.indexOf(hs[0]));
      s+='<section class="eyx"><h6>'+(hs.length>1?'מימין '+esc(nm[0])+', משמאל '+esc(nm[1]):esc(nm[0]))+'</h6>'+(ld?'<div class="eyx-t">'+ld+'</div>':'')+'</section>';}
    let fx=[];try{if(FIX.onStreet)FIX.onStreet(r);fx=fixesFor(new Set(b.ed)).slice(0,3);}catch(e){fx=[];}
    if(fx.length)s+='<section class="eyx"><h6>מה ישפר את הקטע הזה</h6><div class="eyfx">'+fx.map(f=>'<button type="button" class="eyfx-it" data-fix="'+f.i+'"><b>'+esc(mlText(FIX.titleOf(f)))+'</b><span>'+esc(mlText((f.story||'').split('. ')[0]).replace(/\.$/,''))+'.</span></button>').join('')+'</div></section>';
    return s;}
  

  /* ---------- over the 3D street: the same junction names and turns, what you pass, and the drawer's area, following the 3D walker ---------- */
  let ext=false,xst=null,xW=null,xKey='',xC=-1e9,xD=0;
  function extAttach(box,r_,W,m){grids();if(!jel){jel=document.createElement('div');jel.id='eyej';jel.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-arm]');if(!b)return;ev.preventDefault();const a=jArms[+b.dataset.arm];if(a)WSTAGE.then(()=>{if(!STROLL.turned(a))turn(a);});});}
    if(jel.parentNode!==box)box.appendChild(jel);if(!xst){xst=document.createElement('div');xst.className='eh-st w3-st';xst.setAttribute('aria-live','polite');}if(xst.parentNode!==box)box.appendChild(xst);
    xW=W;r=r_;mode=m==='ride'?'bike':'walk';ext=true;on=true;dw=1;c=0;jel.style.display='block';jel.innerHTML='';xst.innerHTML='';jKey='';xKey='';xC=-1e9;xD=0;}
  /* q: the 3D walker's state. Its place and its way along this street's own centre line */
  function extMove(q){if(!ext||!r||!xW)return;const L=centre(r);let bi=0,bd=1e18;for(let i=0;i<L.nb;i++){const d=(L.X[i]-q.x)**2+(L.Y[i]-q.y)**2;if(d<bd){bd=d;bi=i;}}
    c=clamp(bi*ST+(q.x-L.X[bi])*L.DX[bi]+(q.y-L.Y[bi])*L.DY[bi],0,r.len);const P=xW.pos(clamp(q.s,0,xW.len),0),P2=at(L,c);dw=(P[2]*P2.dx+P[3]*P2.dy)*(q.dir||1)>=0?1:-1;mode=q.ride?'bike':'walk';
    if(Math.abs(c-xC)<1.5&&dw===xD)return;xC=c;xD=dw;jTick();}
  function extStatus(){if(!xst)return;const bi=blockAt(c),p=passing(),done=dw>0?c:r.len-c,txt=(p.crossed?'חציתם את '+p.crossed+(p.bits.length?' · ':''):'')+p.bits.join(' · '),fe=feel(bi),nx=ahead(bi);
    const Ph=at(centre(r),c),wy=way(Ph.dx*dw,Ph.dy*dw),k=r.name+'|'+wy+'|'+txt+'|'+fe+'|'+nx+'|'+Math.round(done/10);if(k===xKey)return;xKey=k;
    /* only what one passes right now; the block's own figures are in the drawer below */
    xst.innerHTML=txt?'<i>'+esc(txt)+'</i>':'';}
  function extDetach(){if(!ext)return;ext=false;on=false;xW=null;if(jel){jel.innerHTML='';jel.style.display='none';}if(xst)xst.innerHTML='';jKey='';xKey='';}

  /* ---------- on and off ---------- */
  function start(r_,i,keep){grids();build();const B=SEC.blocks(r_);const same=r===r_;r=r_;
    if(pend&&pend.r===r_){c=pend.c;dw=pend.dir;mode=pend.mode;u=null;const L2=centre(r_),P=at(L2,c),A=at(L2,clamp(c+10*dw,0,r_.len)),ny=Math.atan2((P.dy+A.dy)*dw,(P.dx+A.dx)*dw);let dy_=pend.yaw0-ny;while(dy_>Math.PI)dy_-=2*Math.PI;while(dy_<-Math.PI)dy_+=2*Math.PI;yawOff=dy_;spin=true;vk=0.6;pend=null;stKey='';CU.k='';}
    else if(!keep||!same){c=B[i||0]?B[i||0].a+(i?2:6):0;dw=1;u=null;yawOff=0;vk=0;spin=false;stKey='';CU.k='';mode=S.lens==='bike'?'bike':'walk';t=0;}
    on=true;want=true;gKey='';jKey='';if(snd&&AU)soundOn(true);mapEl.classList.add('eyeon');cv.style.display='block';hud.style.display='flex';stKey='';jel.style.display='block';play=true;last=0;hudSync();WALK.render();size();setTimeout(()=>{if(on)size();},380);kick();if(hint)setTimeout(()=>{if(on&&hint){hint=false;hudSync();}},8000);}
  function stop(){if(!on)return;on=false;if(AU)AU.master.gain.setTargetAtTime(0,AU.a.currentTime,0.1);if(raf)cancelAnimationFrame(raf);raf=0;last=0;mapEl.classList.remove('eyeon');if(cv){cv.style.display='none';hud.style.display='none';jel.style.display='none';jel.innerHTML='';}jKey='';if(typeof bump==='function')bump();}
  /* the walk drawer moved to block i (buttons, ribbon, keys): stand at its start, in the direction of the walk */
  
  function sync(){const ok=S.dview==='walk'&&drawerOpen()&&WALK.cur&&WALK.cur.r===S.prof;if(!ok){stop();return;}if(on&&r!==WALK.cur.r)start(WALK.cur.r,WALK.cur.i);}
  window.__eyeSync=sync;
  window.addEventListener('keydown',ev=>{if(!on||ext)return;const tg=ev.target;if(tg&&(tg.tagName==='INPUT'||tg.tagName==='TEXTAREA'))return;
    if(ev.key==='Escape'){ev.preventDefault();ev.stopImmediatePropagation();want=false;stop();WALK.render();WALK.frame();}
    else if(ev.key==='ArrowUp'){ev.preventDefault();step(4);}else if(ev.key==='ArrowDown'){ev.preventDefault();step(-4);}
    else if(ev.key===' '&&tg===document.body){ev.preventDefault();play=!play;last=0;hudSync();kick();}},true);
  /* a link in the drawer's text shows its place on the map: leave the picture first */
  window.addEventListener('click',ev=>{if(!on||ext)return;const a=ev.target&&ev.target.closest?ev.target.closest('a.ml'):null;if(!a||!drawerEl.contains(a))return;want=false;stop();},true);
  function bindPanel(root){root.querySelectorAll('.eyfx-it').forEach(b=>b.onclick=()=>{WALK.aside();FIX.card(+b.dataset.fix);});}
  const X_={ST,centre,at,passList,nextJ,rideArm,turn,way:(r_,s,d)=>{const p=at(centre(r_),s);return way(p.dx*d,p.dy*d);},blockOf:(r_,s)=>{const B=SEC.blocks(r_);for(let i=0;i<B.length;i++)if(s<B[i].b||i===B.length-1)return i;return 0;},get r(){return r;},get c(){return c;},get dw(){return dw;}};
  return{X:X_,panel,bindPanel,extAttach,extMove,extDetach};})();
