/* wayto: begin */
/* How one gets there (docs/ARCHITECTURE.md, section 35). Wherever the atlas says that a station, a garden or anything else is so many minutes
   away, the map shows the way itself: on foot the shortest one, footbridges and underpasses included; by bicycle the easiest one. The same way
   says what is hard about it (a road that is hard to cross, a stretch without shade, a stretch among cars), and what shortens it: a path the
   street network does not know, seen in the city's aerial photo (conn.json `pass`), or a bicycle link the atlas proposes */
const PASS=(()=>{const q=J('d-conn').pass;if(!q)return null;const L=polys(q);return{L,n:L.n,ea:dec(q.ea,Int32Array),eb:dec(q.eb,Int32Array),len:dec(q.len,Float32Array),net:dec(q.net,Float32Array),plan:q.plan};})();
const LINES=J('d-conn').lines||null;
const WAYTO=(()=>{
  const WALK_V=80,BIKE_V=250,X_HARD=.45;let forced=null;const cache=new Map();
  const auto=()=>S.mode==='bike'||(S.mode==='score'&&S.lens==='bike')?'bike':'walk',mode=()=>forced||auto();
  const mins=(m,md)=>fmtMin(m/(md==='bike'?BIKE_V:WALK_V)),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
  /* what a metre costs a rider: 1 on a bicycle path or without cars, up to 3.6 among heavy traffic. The easiest way is the cheapest one */
  const BW={};function bikeW(){const k=S.future?1:0;if(BW[k])return BW[k];const W_=new Float32Array(M);for(let e=0;e<M;e++){const v=EVEH[e]*100;W_[e]=EW[e]*(EBK[e]?(BQK[e]>=10?1:1.15):EPED[e]===1||EVSRC[e]===3?1.1:v<=1500?1.2:v<=3000?1.45:v<=6000?1.9:v<=10000?2.7:3.6);}return BW[k]=W_;}
  let OPEN_=null;const openSet=()=>OPEN_||(OPEN_=(()=>{const m=new Map();NBCAND.forEach((k,i)=>k.ed.forEach(e=>{if(!m.has(e))m.set(e,{t:'nbcand',i,k});}));BCAND.forEach((k,i)=>k.ed.forEach(e=>{if(!m.has(e))m.set(e,{t:'bcand',i,k});}));return m;})());
  let BWO={};function bikeWO(){const k=S.future?1:0;if(BWO[k])return BWO[k];const W_=Float32Array.from(bikeW());for(const e of openSet().keys())W_[e]=Math.min(W_[e],EW[e]*1.05);return BWO[k]=W_;}
  /* a station's own footbridge ends at the platforms and at the place it leads to, far from any street (Hashalom station and Azrieli). It ties the two:
     v its points from the place to the station, st the station, d the place (DEST), pn the street junction nearest to the place */
  let OB_=null;function ownBridges(){if(OB_)return OB_;OB_=[];const st=P.rail_future,near=(q,n,f)=>{let b=-1,bd=130;for(let j=0;j<n;j++){const[x,y]=f(j),d=Math.hypot(x-q[0],y-q[1]);if(d<bd){bd=d;b=j;}}return{j:b,d:bd};},ns=q=>near(q,st.n.length,j=>[st.xy[2*j],st.xy[2*j+1]]);
    if(WAYS)for(let i=0;i<WAYS.n;i++){if(!WAYS.bridge(WAYS.D.k[i])||!/תחנת/.test(WAYS.D.n[i]))continue;const L=WAYS.L,v=[];for(let k=L.st[i];k<L.st[i+1];k+=2)v.push([L.xy[k],L.xy[k+1]]);let a=ns(v[0]),b=ns(v[v.length-1]);if(a.d<b.d){v.reverse();b=a;}if(b.j<0)continue;
      const p=near(v[0],DEST.length,j=>[DEST[j].x,DEST[j].y]);if(p.j<0)continue;const pn=nearestNode(DEST[p.j].x,DEST[p.j].y,400);if(pn)OB_.push({i,v,st:b.j,d:p.j,pn:pn.n});}
    return OB_;}
  /* the way over it, from the platforms to the place and back, never touches a street */
  function overOwn(o,d){for(const z of ownBridges()){const q=DEST[z.d],is=p=>Math.abs(p.x-q.x)<2&&Math.abs(p.y-q.y)<2,bk=d.st===z.st&&is(o);if(!bk&&!(o.st===z.st&&is(d)))continue;const V_=bk?z.v:z.v.slice().reverse(),xy=[[o.x,o.y],...V_,[d.x,d.y]],segs=[];let len=0;
      for(let k=1;k<xy.length;k++){const A=xy[k-1],B=xy[k],w=Math.hypot(A[0]-B[0],A[1]-B[1]);segs.push({e:-1,a:N,b:N,A,B,w,at:len,ps:-1});len+=w;}
      return{o,d,md:'walk',x:{},segs,len,used:[],ed:[],xy:Float32Array.from([].concat(...xy)),cost:len,hard:[],sun:[],shade:NaN,path:0,mix:0,off:len,min:len/WALK_V,via:[],br:[z.i]};}return null;}
  /* the network with the ways that are not streets, and on request with the short cuts as well */
  /* and with the joins that the street layer misses near stations: two nodes a few metres apart, seen in the aerial photo (conn.json `join`) */
  const JOIN=J('d-conn').join||[],JL=20,BG={};function base(md){if(BG[md])return BG[md];const G=RANKS.offPaths(md==='bike',1),X=G.X.slice(),Y=G.Y.slice(),to=G.to.slice(),ln=G.ln.slice(),link=new Map(G.link),j0=X.length;
    for(const[a,b,w]of JOIN){const q=X.length;X.push(NXY[2*a]);Y.push(NXY[2*a+1]);to.push([-1-a,-1-b]);ln.push([.1,w]);link.set(a,(link.get(a)||[]).concat([[q,.1]]));link.set(b,(link.get(b)||[]).concat([[q,w]]));}
    const j1=X.length;
    if(md==='walk')for(const z of ownBridges()){const q0=X.length;z.v.forEach((v,j)=>{X.push(v[0]);Y.push(v[1]);to.push([]);ln.push([]);if(j){const w=Math.hypot(v[0]-z.v[j-1][0],v[1]-z.v[j-1][1]);to[q0+j].push(q0+j-1);ln[q0+j].push(w);to[q0+j-1].push(q0+j);ln[q0+j-1].push(w);}});
      for(const[q,v]of[[q0,z.pn],[X.length-1,P.rail_future.node[z.st]]]){const w=Math.hypot(X[q]-NXY[2*v],Y[q]-NXY[2*v+1]);to[q].push(-1-v);ln[q].push(w);link.set(v,(link.get(v)||[]).concat([[q,w]]));}}
    return BG[md]={n:X.length,j0,j1,X,Y,to,ln,link};}
  const joinAt=(G,v)=>v>=N+G.j0&&v<N+G.j1?v-N-G.j0:-1;
  /* the road that a join of more than 20 m crosses, if it is hard to cross */
  const JH=[];function joinHard(j){if(JH[j]!==undefined)return JH[j];const[a,b,w,sid]=JOIN[j];if(w<=JL)return JH[j]=null;let h=null;for(const n of[a,b])for(let q=off[n];q<off[n+1];q++){const f=ade[q];if(EPED[f]===1||EVSRC[f]===3||EVEH[f]*100<1500||ease_(f)>=X_HARD||(sid!=null&&ES[f]!==sid))continue;if(!h||ease_(f)<ease_(h.f))h={n,f};}return JH[j]=h;}
  let GP=null;function graph(md,pass){const G=base(md);if(!pass||!PASS||md==='bike')return G;if(GP)return GP;const n0=G.n,X=G.X.slice(),Y=G.Y.slice(),to=G.to.slice(),ln=G.ln.slice(),link=new Map(G.link);
    const tie=(q,e,x,y)=>{for(const v of[E[2*e],E[2*e+1]]){const w=Math.hypot(NXY[2*v]-x,NXY[2*v+1]-y);to[q].push(-1-v);ln[q].push(w);link.set(v,(link.get(v)||[]).concat([[q,w]]));}};
    for(let i=0;i<PASS.n;i++){const a=PASS.L.st[i],b=PASS.L.st[i+1]-2,xy=PASS.L.xy,qa=X.length,qb=qa+1;X.push(xy[a],xy[b]);Y.push(xy[a+1],xy[b+1]);to.push([qb],[qa]);ln.push([PASS.len[i]],[PASS.len[i]]);tie(qa,PASS.ea[i],xy[a],xy[a+1]);tie(qb,PASS.eb[i],xy[b],xy[b+1]);}
    return GP={n:X.length,n0,j0:G.j0,j1:G.j1,X,Y,to,ln,link};}
  const gxy=(G,n)=>n<N?[NXY[2*n],NXY[2*n+1]]:[G.X[n-N],G.Y[n-N]];
  /* walking distances from a node to every node of the street network, over the footbridges too */
  function dist(n,o,lim){const D_=RANKS.ways(n,EW,(lim||1e9)-(o||0),false,graph('walk')).D,r=new Float32Array(N);for(let i=0;i<N;i++)r[i]=D_[i]+(o||0);return r;}

  /* ---------- a crossing that cannot be avoided: going on through a junction one crosses the road on the left or the one on the right,
     and the easier of the two is the one that counts. A rider in the road crosses both ---------- */
  function armsAt(n,e1,e2,a,b){const x=NXY[2*n],y=NXY[2*n+1],ta=Math.atan2(a[1]-y,a[0]-x),span=(Math.atan2(b[1]-y,b[0]-x)-ta+4*Math.PI)%(2*Math.PI),L=[],R=[];
    for(let q=off[n];q<off[n+1];q++){const f=ade[q];if(f===e1||f===e2||EPED[f]===1||EVSRC[f]===3)continue;const m=adj[q],t=(Math.atan2(NXY[2*m+1]-y,NXY[2*m]-x)-ta+4*Math.PI)%(2*Math.PI);(t<span?L:R).push(f);}return[L,R];}
  const ease_=e=>{const v=EVEH[e]*100,x=CF.xing[e],g=x===x?x:v<3000?.9:.5;return v<1500?Math.max(g,.85):g;};
  const worst=A=>A.reduce((p,f)=>p<0||ease_(f)<ease_(p)?f:p,-1);
  function hardAt(n,e1,e2,a,b,md){const[L,R]=armsAt(n,e1,e2,a,b),l=worst(L),r=worst(R);let f;if(md==='bike'){f=l<0?r:r<0?l:ease_(l)<ease_(r)?l:r;}else{if(l<0||r<0)return -1;f=ease_(l)>=ease_(r)?l:r;}return f>=0&&ease_(f)<X_HARD&&EVEH[f]*100>=1500?f:-1;}
  const sigNear=(x,y)=>{for(let k=0;k<SIG.length;k+=2)if(Math.abs(SIG[k]-x)<30&&Math.abs(SIG[k+1]-y)<30&&Math.hypot(SIG[k]-x,SIG[k+1]-y)<=30)return true;return false;};
  const disp=i=>{const n=protoDisp(i);return /^\d+$/.test(n)?'רחוב '+n:n;},nameOf=e=>{const n=SNAMES[ES[e]]||'';return goodName(n)?disp(ES[e]):'';};
  /* the signals layer has one point for a whole junction, so only a crossing with no signal within 75 m is said to have none */
  const sigFar=(x,y)=>{for(let k=0;k<SIG.length;k+=2)if(Math.hypot(SIG[k]-x,SIG[k+1]-y)<=75)return false;return true;};
  /* the name of the road one crosses: a nameless piece of a junction takes the name of the busiest road it runs into */
  function namedBy(f){if(nameOf(f))return f;let g=-1;for(const v of[E[2*f],E[2*f+1]])for(let q=off[v];q<off[v+1];q++){const e=ade[q];if(e!==f&&nameOf(e)&&EPED[e]!==1&&EVSRC[e]!==3&&EVEH[e]>=.4*EVEH[f]&&(g<0||EVEH[e]>EVEH[g]))g=e;}return g;}
  function crossOf(n,f){const x=NXY[2*n],y=NXY[2*n+1],rd=STROLL.roadOf(f),g=namedBy(f);return{x,y,e:f,sid:g<0?ES[f]:ES[g],n:g<0?'כביש בלי שם':nameOf(g),un:g<0,v:EVEH[f]*100,w:Math.round(rd.w),lanes:rd.n,osm:rd.osm,sig:sigNear(x,y),nosig:sigFar(x,y),g:ease_(f)};}

  /* ---------- one way ---------- */
  const at=(x,y)=>{const q=nearestNode(x,y,400);return q?{x,y,n:q.n,o:q.d}:null;};
  const ofStation=i=>{const s=P.rail_future;return{x:s.xy[2*i],y:s.xy[2*i+1],n:s.node[i],o:s.off[i],st:i,l:'תחנת '+s.n[i].split(' · ').pop()};};
  const ofPoi=(k,i,l)=>{const p=P[k];return{x:p.xy[2*i],y:p.xy[2*i+1],n:p.node[i],o:p.off[i],l:l||p.n[i]||CAT[k].one};};
  function run(o,d,md,x){x=x||{};const own=md==='bike'?null:overOwn(o,d);if(own)return own;const bk=md==='bike',G=graph(md,x.pass),W_=bk?(x.open?bikeWO():bikeW()):EW,q=RANKS.ways(o.n,W_,bk?16000:7000,bk,G,x.open?{open:openSet()}:null);if(!(q.D[d.n]<1e9))return null;
    const nd=[d.n],ed=[];let v=d.n,g=0;while(v!==o.n&&g++<9000){ed.push(q.pe[v]);v=q.pn[v];if(v<0)return null;nd.push(v);}nd.reverse();ed.reverse();
    const pts=[[o.x,o.y]],segs=[],put=(x_,y_)=>{const p=pts[pts.length-1];if(Math.hypot(p[0]-x_,p[1]-y_)>1)pts.push([x_,y_]);};let len=o.o||0;const p0=gxy(G,nd[0]);put(p0[0],p0[1]);
    const used=[];ed.forEach((e,i)=>{const a=nd[i],b=nd[i+1],A=gxy(G,a),B_=gxy(G,b);let w=e>=0?EW[e]:Math.hypot(A[0]-B_[0],A[1]-B_[1]),ps=-1;
      if(e<0&&G.n0!=null&&a>=N+G.n0&&b>=N+G.n0){ps=(a-N-G.n0)>>1;const s=PASS.L.st[ps],t=PASS.L.st[ps+1],K=[];for(let k=s;k<t;k+=2)K.push([PASS.L.xy[k],PASS.L.xy[k+1]]);if((a-N-G.n0)%2)K.reverse();K.forEach(p=>put(p[0],p[1]));w=PASS.len[ps];used.push(ps);}else put(B_[0],B_[1]);
      segs.push({e,a,b,A,B:B_,w,at:len,ps});len+=w;});
    if(Math.hypot(d.x-pts[pts.length-1][0],d.y-pts[pts.length-1][1])>1)pts.push([d.x,d.y]);len+=d.o||0;
    const R={o,d,md,x,segs,len,used,ed:segs.filter(s=>s.e>=0).map(s=>s.e),xy:Float32Array.from([].concat(...pts)),cost:q.D[d.n]};
    /* what is hard on the way */
    R.hard=[];for(let i=1;i<segs.length;i++){const p=segs[i-1],s=segs[i],jn=joinAt(G,s.a);if(jn>=0){const h=joinHard(jn);if(h){const c=crossOf(h.n,h.f);c.at=s.at;R.hard.push(c);}continue;}if(p.e<0||s.e<0||s.a>=N)continue;const f=hardAt(s.a,p.e,s.e,p.A,s.B,md);if(f<0)continue;const c=crossOf(s.a,f);c.at=s.at;const k=R.hard.find(z=>z.sid===c.sid&&Math.hypot(z.x-c.x,z.y-c.y)<60);if(k){if(c.v>k.v)Object.assign(k,c);}else R.hard.push(c);}
    let sh=0,sl=0,pt=0,mix=0;R.sun=[];let u=null;const cut=()=>{if(u&&u.len>=80)R.sun.push(u);u=null;};
    for(const s of segs){const e=s.e;if(e<0){cut();if(bk)pt+=s.w;continue;}sh+=SH[e]*s.w;sl+=s.w;if(SH[e]<20){if(!u)u={ed:[],len:0,at:s.at};u.ed.push(e);u.len+=s.w;}else cut();if(bk){if(EBK[e]||EPED[e]===1||EVSRC[e]===3)pt+=s.w;else if(EVEH[e]*100>3000)mix+=s.w;}}cut();
    R.shade=sl?sh/sl:NaN;R.path=pt/Math.max(1,len);R.mix=mix;R.off=segs.filter(s=>s.e<0&&s.ps<0).reduce((t,s)=>t+s.w,0);R.min=len/(bk?BIKE_V:WALK_V);
    const nm=new Map();segs.forEach(s=>{if(s.e>=0&&nameOf(s.e))nm.set(ES[s.e],(nm.get(ES[s.e])||0)+s.w);});R.via=[...nm.entries()].filter(z=>z[1]>=Math.max(70,.12*len)).slice(0,3).map(z=>z[0]);
    /* the footbridge or underpass it uses, by name */
    R.br=[];if(WAYS)for(const s of segs)if(s.e<0&&s.ps<0&&s.a>=N&&s.b>=N){const mx=(s.A[0]+s.B[0])/2,my=(s.A[1]+s.B[1])/2;for(let i=0;i<WAYS.n;i++){const k=WAYS.D.k[i];if(k===1||k===5||R.br.includes(i))continue;const m=WAYS.mid(i);if(Math.abs(m[0]-mx)<14&&Math.abs(m[1]-my)<14)R.br.push(i);}}
    return R;}
  const key=(o,d,md)=>md+S.future+'|'+[o.x,o.y,d.x,d.y].map(Math.round);
  function find(o,d,md){md=md||mode();if(!o||!d||o.n==null||o.n<0||d.n<0)return null;const k=key(o,d,md);if(!cache.has(k)){if(cache.size>240)cache.clear();let R=run(o,d,md);
      /* a place round the corner: one-way streets can send a rider on a long loop, and one simply walks */
      if(md==='bike'){const w=find(o,d,'walk');if(w&&w.len<=800&&(!R||R.len>w.len*1.6))R={...w,ride:R?R.len:null,near:1};}
      cache.set(k,R);}return cache.get(k);}
  /* what makes it easier: a short cut that saves a minute or more on foot, or the proposed bicycle links */
  function better(R){if(!R||R.near)return null;if(R.bt!==undefined)return R.bt;R.bt=null;
    if(R.md==='walk'){if(!PASS)return null;const Q=run(R.o,R.d,'walk',{pass:1});if(Q&&Q.used.length&&R.len-Q.len>=60)R.bt={R:Q,save:R.len-Q.len,k:'pass',i:Q.used};return R.bt;}
    const Q=run(R.o,R.d,'bike',{open:1});if(!Q)return null;const O=openSet(),use=new Map();for(const e of Q.ed){const o=O.get(e);if(o&&bikeW()[e]>EW[e]*1.05){const k=o.t+o.i;use.set(k,{...o,len:(use.get(k)||{len:0}).len+EW[e]});}}
    const L=[...use.values()].filter(o=>o.len>=40).sort((a,b)=>b.len-a.len);if(L.length&&R.cost-Q.cost>=Math.max(80,.06*R.cost))R.bt={R:Q,save:R.len-Q.len,k:'bike',L,mix:R.mix-Q.mix};return R.bt;}

  /* ---------- on the map ---------- */
  const DK='#121212',GOOD=()=>colRG(.95),BAD=()=>colRG(.05);
  const bbOf=(L,p)=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const xy of L)for(let k=0;k<xy.length;k+=2){a=Math.min(a,xy[k]);c=Math.max(c,xy[k]);b=Math.min(b,xy[k+1]);d=Math.max(d,xy[k+1]);}return[a-p,b-p,c+p,d+p];};
  const mid=u=>{const e=u.ed[u.ed.length>>1];return[EMX[e],EMY[e]];};
  const passLine=i=>PASS.L.xy.subarray(PASS.L.st[i],PASS.L.st[i+1]);
  function scene(R,o){o=o||{};if(!R)return null;const T=better(R),lk=R.md==='bike'?LS.bike:LS.walk,rings=[],labels=[],lines=[{xy:R.xy,col:DK,w:1.5,ms:1300}];
    for(const h of R.hard.slice(0,4)){rings.push({x:h.x,y:h.y,r:22,fill:'rgba(255,255,255,.75)',col:BAD(),delay:900});labels.push({x:h.x,y:h.y,t:'קשה לחצות: '+h.n,dy:26});}
    if(R.md==='walk')for(const u of R.sun.slice().sort((a,b)=>b.len-a.len).slice(0,2)){const m=mid(u);labels.push({x:m[0],y:m[1],t:fmtM(u.len)+' בלי צל',dy:20});}
    if(T){lines.push({xy:T.R.xy,col:GOOD(),w:.9,dash:1,delay:1300,ms:1000});if(T.k==='pass')for(const i of T.i.slice(0,2)){const q=passLine(i),k=(q.length>>2)*2;lines.push({xy:Float32Array.from(q),col:GOOD(),w:1.9,delay:2100,ms:500});labels.push({x:q[k],y:q[k+1],t:'הקיצור',dy:22,inv:1});}}
    rings.push({x:R.o.x,y:R.o.y,r:10,fill:'#fff'},{x:R.d.x,y:R.d.y,r:12,fill:DK,delay:1100});if(R.d.l)labels.unshift({x:R.d.x,y:R.d.y,t:R.d.l,dy:26,inv:1});
    return{leg:[['ramp',[(R.md==='bike'?'ציון רכיבה ':'ציון הליכה ')+'0','100']],...(T?[[GOOD(),T.k==='pass'?'הדרך עם הקיצור':'הדרך עם השבילים המוצעים']]:[])],lines,layers:[{ed:R.ed,by:e=>colRG(lk[e]),w:.85,from:[R.o.x,R.o.y],ms:1500,delay:250}],over:1,flow:[{xy:R.xy,kind:R.md==='bike'?'bike':'walk',gap:R.md==='bike'?70:44,v:R.md==='bike'?64:30,two:false}],rings,labels,bb:bbOf([R.xy].concat(T?[T.R.xy]:[]),110)};}

  /* ---------- in the card: the way as a strip, read from right to left ---------- */
  function strip(R){const Wd=312,X=m=>Wd-10-(Wd-20)*cl(m/R.len,0,1),lk=R.md==='bike'?LS.bike:LS.walk,y=46,h=13;let g='';
    g+='<rect x="10" y="'+(y-1.5)+'" width="'+(Wd-20)+'" height="'+(h+3)+'" rx="4" fill="#121212"/>';
    const bit=s=>s.e>=0?colRG(Math.round(lk[s.e]*20)/20):s.ps>=0?colRG(.95):'#8fbf78';for(let i=0,j;i<R.segs.length;i=j){const c=bit(R.segs[i]);j=i+1;while(j<R.segs.length&&bit(R.segs[j])===c)j++;const a=X(R.segs[i].at),b=X(R.segs[j-1].at+R.segs[j-1].w);g+='<rect x="'+b.toFixed(1)+'" y="'+y+'" width="'+Math.max(.8,a-b+.3).toFixed(1)+'" height="'+h+'" fill="'+c+'"/>';}
    /* trees stand where the pavement is shaded, a sun where it is bare */
    for(let x=24,i=0;x<Wd-20;x+=15,i++){const m=(Wd-10-x)/(Wd-20)*R.len,s=R.segs.find(q=>q.at<=m&&q.at+q.w>m);if(!s||s.e<0)continue;if(SH[s.e]>=45)g+='<use href="#tr'+(i%3)+'" x="'+(x-7)+'" y="'+(y-19)+'" width="14" height="14"/>';}
    for(const u of R.sun.slice().sort((a,b)=>b.len-a.len).slice(0,3)){const x=X(u.at+u.len/2);g+='<g transform="translate('+x.toFixed(1)+' '+(y-13)+')"><circle r="4.2" fill="#e9a92f"/><path d="M0 -8.4V-6.2M0 8.4V6.2M-8.4 0H-6.2M8.4 0H6.2M-6 -6l1.5 1.5M6 6l-1.5 -1.5M-6 6l1.5 -1.5M6 -6l-1.5 1.5" stroke="#e9a92f" stroke-width="1.6"/></g>';}
    let px=1e9;for(const c of R.hard.slice(0,5)){const x=X(c.at);g+='<g transform="translate('+x.toFixed(1)+' '+(y+h/2)+')"><rect x="-7" y="-11" width="14" height="22" rx="2" fill="#fff" stroke="'+colRG(.03)+'" stroke-width="2"/><path d="M-4 -6.6H4M-4 -2.2H4M-4 2.2H4M-4 6.6H4" stroke="#121212" stroke-width="2"/></g>';if(px-x>74){g+='<text x="'+cl(x,38,Wd-38).toFixed(1)+'" y="'+(y+h+22)+'" text-anchor="middle" font-size="12" fill="#121212" style="direction:rtl">'+esc(c.n)+'</text>';px=x;}}
    g+='<circle cx="'+(Wd-10)+'" cy="'+(y+h/2)+'" r="8" fill="#fff" stroke="#121212" stroke-width="2.4"/><circle cx="10" cy="'+(y+h/2)+'" r="9" fill="#121212"/><circle cx="10" cy="'+(y+h/2)+'" r="3.4" fill="#fff"/>';
    if(!calmUI())g+='<circle class="wt-go" cx="0" cy="'+(y+h/2)+'" r="4.6" fill="#fff" stroke="#121212" stroke-width="2"><animateMotion dur="'+(R.md==='bike'?4.5:8)+'s" repeatCount="indefinite" path="M'+(Wd-10)+' 0H10"/></circle>';
    const lab=R.hard.length?28:8;return '<svg class="v-s wt-s" viewBox="0 18 '+Wd+' '+(y+h+lab-18)+'" role="img" aria-label="'+esc((R.md==='bike'?'הדרך באופניים: ':'הדרך ברגל: ')+fmtM(R.len))+'">'+g+'</svg>';}
  const and=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' ו'+(/^[*"״]*[א-ת]/.test(mlText(a[a.length-1]))?'':'-')+a[a.length-1];
  const stL=s=>NARR.stLink({sid:s,name:disp(s)}),rdL=h=>h.un?h.n:stL(h.sid);
  function words(R){const T=better(R),bk=R.md==='bike',p=[];
    p.push('**'+fmtM(R.len)+', '+mins(R.len,R.md)+(bk?' רכיבה':' הליכה')+'**'+(R.via.length?(/^דרך /.test(disp(R.via[0]))?' לאורך ':' דרך ')+and(R.via.map(stL)):'')+(R.br.length&&WAYS.D.n[R.br[0]]?', על '+WAYS.D.n[R.br[0]]:R.br.length?', על '+(WAYS.D.k[R.br[0]]===4||WAYS.D.k[R.br[0]]===6?'מעבר תת-קרקעי':'גשר להולכי רגל'):'')+'.');
    if(R.hard.length){const u=[...new Map(R.hard.map(h=>[h.sid,h])).values()].slice(0,3);p.push((bk?'צומת קשה: ':'קשה לחצות בדרך את ')+and(u.map(rdL))+'.');}
    if(bk){p.push(R.path>=.95?'כל הדרך בשבילים או ברחובות בלי מכוניות.':Math.round(R.path*100)+'% מהדרך בשבילים או בלי מכוניות'+(R.mix>=100?', ו'+(/^\d/.test(fmtM(R.mix))?'-':'')+fmtM(R.mix)+' בין מכוניות רבות':'')+'.');}
    else if(R.shade===R.shade){const s=R.sun.reduce((t,u)=>t+u.len,0);p.push(R.shade>=50?'רוב הדרך בצל.':s>=150?fmtM(s)+' מהדרך כמעט בלי צל.':'צל חלקי.');}
    return p.join(' ');}
  /* what is known about a short cut, and what is not (pipeline/passages_v35.py) */
  const SEEN='הוא לא ברשת הרחובות, אבל רואים אותו בתצלום האוויר של העירייה מאוגוסט 2022. האתר לא יודע אם יש בו שער.';
  function gain(R){const T=better(R);if(!T)return '';if(T.k==='pass'){const i=T.i[0],a=nameOf(PASS.ea[i]),b=nameOf(PASS.eb[i]);
      return '**יש קיצור: '+mins(T.R.len,'walk')+'.** שביל'+(a&&b&&a!==b?' בין '+ML(a,{lines:[passLine(i)]})+' ל'+(/^[א-ת]/.test(b)?'':'-')+ML(b,{lines:[passLine(i)]}):'')+' חוסך '+fmtM(T.save)+'. '+SEEN+' שילוט ותאורה יהפכו אותו לדרך של כולם.';}
    const o=T.L[0],nm=linkName(o.k.n),w=T.save>=100?'מקצר את הדרך ב-'+fmtM(T.save):T.mix>=100?'חוסך '+fmtM(T.mix)+' בין מכוניות רבות':'נותן דרך רציפה ושקטה יותר';
    return '**אפשר להקל.** שביל מוצע ב'+ML(nm,{ed:Array.from(o.k.ed)})+(T.L.length>1?' ועוד '+(T.L.length===2?'קטע אחד':(T.L.length-1)+' קטעים'):'')+' '+w+'.';}
  /* the figure. It keeps its two ends, so the choice between walking and riding redraws it in place */
  const FIG=new Map();let fid=0;
  function inner(q){const md=q.only||mode(),R=find(q.o,q.d,md);if(!R)return '<p class="v-n">לא נמצאה דרך '+(md==='bike'?'לרכיבה':'להליכה')+' ברשת הרחובות.</p>';const gn=R.near?'':gain(R);
    return (q.only?'':'<div class="seg2 wt-md" role="group" aria-label="איך מגיעים"><button type="button" data-md="walk" aria-pressed="'+(md==='walk')+'">ברגל</button><button type="button" data-md="bike" aria-pressed="'+(md==='bike')+'">באופניים</button></div>')+strip(R)+'<p class="wt-p">'+ARG.rich((R.near?'קרוב מספיק ללכת'+(R.ride?', והרכיבה לשם ארוכה יותר: '+fmtM(R.ride)+', בגלל רחובות חד-סטריים':'')+'. ':'')+words(R))+'</p>'+(gn?'<p class="wt-p wt-g">'+ARG.rich(gn)+'</p>':'')+(q.link?'<p class="wt-p">'+mlHTML(q.link)+'</p>':'');}
  function fig(o,d,x){const id=++fid;if(FIG.size>60)FIG.delete(FIG.keys().next().value);const q={o,d,...(x||{})};FIG.set(id,q);return '<div class="wt" data-wt="'+id+'">'+inner(q)+'</div>';}
  function sceneOf(o,d,md){return scene(find(o,d,md||mode()));}
  document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('.wt-md [data-md]');if(!b)return;ev.stopPropagation();const k=b.dataset.md;forced=k===auto()?null:k;const me=b.closest('.wt');document.querySelectorAll('.wt[data-wt]').forEach(el=>{const q=FIG.get(+el.dataset.wt);if(q)el.innerHTML=inner(q);});const q=me&&FIG.get(+me.dataset.wt);if(q)ARG.show(sceneOf(q.o,q.d,q.only));const f=me&&me.querySelector('[data-md="'+k+'"]');if(f)f.focus();},true);

  /* ---------- a list of stations near a place: a press shows the way under the row, with a link to the station ---------- */
  /* on the phone the card is told from a copy (MOB): the way opens there too, under the same button */
  function twin(sel,html,box){document.querySelectorAll('.ms-s '+sel).forEach(b=>{const x=box?b.closest(box):b;x.parentNode.querySelectorAll(':scope>.wt-row').forEach(q=>q.remove());if(html){const el=document.createElement('div');el.className='wt-row';el.innerHTML=html;x.after(el);el.scrollIntoView({block:'nearest'});}});}
  function rows(root,o){root.querySelectorAll('.xfer [data-st]').forEach(b=>{const i=+b.dataset.st,d=ofStation(i);b.setAttribute('aria-expanded','false');b.dataset.tip='לחצו לראות את הדרך';
    b.onclick=()=>{const x=b.closest('.xfer'),old=x.parentNode.querySelector('.wt-row'),was=b.classList.contains('on');if(old)old.remove();x.querySelectorAll('.on').forEach(q=>{q.classList.remove('on');q.setAttribute('aria-expanded','false');});if(was){twin('.xfer [data-st="'+i+'"]','','.xfer');ARG.clear();return;}
      b.classList.add('on');b.setAttribute('aria-expanded','true');const el=document.createElement('div');el.className='wt-row';el.innerHTML=fig(o,d,{link:ML('לכרטיס התחנה',{go:()=>{stationCard(i);flyTo(d.x,d.y,Math.max(V.s,.6));}})});x.after(el);twin('.xfer [data-st="'+i+'"]',el.innerHTML,'.xfer');ARG.show(sceneOf(o,d));};});}

  function pois(root,o){root.querySelectorAll('.row[data-poi]').forEach(b=>{const go=()=>{const[k,i]=b.dataset.poi.split('|'),d=ofPoi(k,+i),old=b.parentNode.querySelector('.wt-row'),was=b.getAttribute('aria-expanded')==='true';if(old)old.remove();b.parentNode.querySelectorAll('.row[aria-expanded="true"]').forEach(q=>q.setAttribute('aria-expanded','false'));if(was){twin('.row[data-poi="'+k+'|'+i+'"]','');ARG.clear();return;}
      b.setAttribute('aria-expanded','true');const el=document.createElement('div');el.className='wt-row';el.innerHTML=fig(o,d);b.after(el);twin('.row[data-poi="'+k+'|'+i+'"]',el.innerHTML);ARG.show(sceneOf(o,d));};b.onclick=go;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}};});}

  /* ---------- a station and everyone who walks to it: every resident's shortest way, added up along the streets ---------- */
  const AC=new Map();
  function access(i,md){md=md||mode();const k=i+md+S.future;if(AC.has(k))return AC.get(k);const s=ofStation(i),bk=md==='bike',lim=bk?2500:800,G=graph(md),W_=bk?bikeW():EW,q=RANKS.ways(s.n,W_,bk?lim*3.6:lim,bk,G,{rev:1}),Z=N+G.n;
    /* metres along the way (the cost of a rider's metre is not its length) */
    const ord=[];for(let v=0;v<Z;v++)if(q.D[v]<1e9)ord.push(v);ord.sort((a,b)=>q.D[a]-q.D[b]);const len=new Float32Array(Z).fill(Infinity);len[s.n]=s.o||0;for(const v of ord){if(v===s.n)continue;const p=q.pn[v],e=q.pe[v];len[v]=len[p]+(e>=0?EW[e]:Math.hypot(...gxy(G,v).map((z,j)=>z-gxy(G,p)[j])));}
    {let k=0;for(const v of ord)if(len[v]<=lim+60)ord[k++]=v;ord.length=k;}
    const fl=new Float64Array(Z);let pop=0,air=0;for(let j=0;j<NA;j++){const n=ANODE[j],d=len[n]+AOFF[j];if(d<=lim){fl[n]+=APOP[j];pop+=APOP[j];}if(Math.hypot(AXY[2*j]-s.x,AXY[2*j+1]-s.y)<=lim)air+=APOP[j];}
    /* how many of them have a hard crossing on their way: carried from the station outwards */
    const hd=new Uint8Array(Z),X=[];for(const v of ord){if(v===s.n)continue;const p=q.pn[v];hd[v]=hd[p];}
    const self=Float64Array.from(fl);for(let z=ord.length-1;z>0;z--){const v=ord[z];fl[q.pn[v]]+=fl[v];}
    const oe=worst(Array.from({length:off[s.n+1]-off[s.n]},(_,q)=>ade[off[s.n]+q]).filter(f=>EPED[f]!==1&&EVSRC[f]!==3));let own=oe>=0&&ease_(oe)<X_HARD&&EVEH[oe]*100>=8000?ES[oe]:-1;
    /* a road within 90 m of the station's point is not counted: the data do not say on which side each entrance is. The busiest of them is named */
    const OW=new Map(),atOwn=(f,n,k)=>{if(Math.hypot(NXY[2*n]-s.x,NXY[2*n+1]-s.y)>90)return false;OW.set(ES[f],(OW.get(ES[f])||0)+k);return true;};
    const he=new Map();for(const v of ord){if(v===s.n)continue;const p=q.pn[v],e=q.pe[v];hd[v]=hd[p]||0;if(v>=N)continue;const jn=p>=N?joinAt(G,p):-1;if(jn>=0){const h=joinHard(jn);if(h&&!atOwn(h.f,h.n,fl[v])){hd[v]=1;if(fl[v]>=1){const k2=ES[h.f]+'|'+h.n,o=he.get(k2)||{n:h.n,f:h.f,ppl:0};o.ppl+=fl[v];he.set(k2,o);}}continue;}if(p===s.n||p>=N||e<0)continue;const e2=q.pe[p];if(e2<0)continue;const f=hardAt(p,e,e2,gxy(G,v),gxy(G,q.pn[p]),md);if(f>=0&&!atOwn(f,p,fl[v])){hd[v]=1;if(fl[v]>=1){const k2=ES[f]+'|'+p,o=he.get(k2)||{n:p,f,ppl:0};o.ppl+=fl[v];if(ease_(f)<ease_(o.f))o.f=f;he.set(k2,o);}}}
    {const w=[...OW].filter(z=>z[1]>=.03*pop).sort((a,b)=>b[1]-a[1])[0];if(w)own=w[0];}
    let bad=0;for(const v of ord)if(hd[v])bad+=self[v];
    for(const o of[...he.values()].sort((a,b)=>b.ppl-a.ppl)){const c=crossOf(o.n,o.f),m=X.find(z=>z.sid===c.sid&&Math.hypot(z.x-c.x,z.y-c.y)<60);if(!m)X.push({...c,ppl:o.ppl});}
    /* streets without shade, and for a rider streets full of cars without a path, by metres walked in them by all */
    const by=new Map();let shp=0,shl=0;const tree=[];for(const v of ord){if(v===s.n)continue;const e=q.pe[v];if(e<0||fl[v]<1)continue;tree.push([e,fl[v]]);const w=EW[e]*fl[v];shp+=SH[e]*w;shl+=w;if(fl[v]<Math.max(40,.02*pop))continue;const no=bk?!EBK[e]&&EPED[e]!==1&&EVSRC[e]!==3&&EVEH[e]*100>=6000:SH[e]<20;if(!no||!nameOf(e))continue;const o=by.get(ES[e])||{sid:ES[e],n:nameOf(e),ed:[],len:0,ppl:0,w:0};o.ed.push(e);o.len+=EW[e];o.ppl=Math.max(o.ppl,fl[v]);o.w+=w;by.set(ES[e],o);}
    const bare=[...by.values()].filter(o=>o.len>=80).sort((a,b)=>b.w-a.w);
    /* the short cut that brings the most residents nearer */
    let gate=null;if(!bk&&PASS){const Q=RANKS.ways(s.n,EW,lim,false,graph('walk',1),{rev:1}),G2=graph('walk',1);let sv=0,nw=0,cnt=0;const ps=new Map(),pa=(n)=>{let v=n,g=0,r=[];while(v!==s.n&&v>=0&&g++<3000){const p=Q.pn[v];if(v>=N+G2.n0&&p>=N+G2.n0)r.push((v-N-G2.n0)>>1);v=p;}return r;};
      for(let j=0;j<NA;j++){const n=ANODE[j],d1=Q.D[n]+(s.o||0)+AOFF[j];if(!(d1<=lim)||!APOP[j])continue;const d0=len[n]+AOFF[j],g=(isFinite(d0)?d0:d1+200)-d1;if(g<30)continue;for(const z of pa(n)){const o=ps.get(z)||{i:z,ppl:0,nw:0,m:0};o.ppl+=APOP[j];o.m+=g*APOP[j];if(!(d0<=lim))o.nw+=APOP[j];ps.set(z,o);}}
      gate=[...ps.values()].filter(o=>o.ppl>=60).sort((a,b)=>b.m-a.m);}
    /* every hard road right around the station (Ido, 24.12.2026: Arlozorov sits between Begin and Namir, and the card said nobody crosses a hard road).
       Within 170 m of its point, named streets only, busiest first: their crossings are not counted, so the card has to name them instead of saying there are none */
    const around=(()=>{if(md==='bike')return[];const m_=new Map();for(let e=0;e<M;e++){if(Math.abs(EMX[e]-s.x)>170||Math.abs(EMY[e]-s.y)>170)continue;if(Math.hypot(EMX[e]-s.x,EMY[e]-s.y)>170||EPED[e]===1||EVSRC[e]===3||!goodName(SNAMES[ES[e]]))continue;
      if(!(ease_(e)<X_HARD&&EVEH[e]*100>=8000))continue;const sid=ES[e],v=EVEH[e]*100;if(!m_.has(sid)||m_.get(sid).v<v)m_.set(sid,{sid,v,ed:[]});m_.get(sid).ed.push(e);}return[...m_.values()].sort((a,b)=>b.v-a.v);})();
    const r={s,md,lim,pop,air,bad,own,X,bare,shade:shl?shp/shl:NaN,tree,gate,around};AC.set(k,r);return r;}
  /* the stations near a place, with the one that has a footbridge of its own to it counted over the bridge */
  function withOwn(x,y,L){for(const z of ownBridges()){const q=DEST[z.d];if(Math.abs(q.x-x)>2||Math.abs(q.y-y)>2)continue;const R=find(ofStation(z.st),at(x,y),'walk'),t=R?R.len/WALK_V:1e9,o=L.find(k=>k.i===z.st);if(!o)L.push({i:z.st,t});else if(t<o.t)o.t=t;L.sort((a,b)=>a.t-b.t);}return L;}
  return{withOwn,SEEN,rdL,sigFar,find,better,scene,sceneOf,fig,rows,pois,at,ofStation,ofPoi,access,dist,mode,mins,passLine,nameOf,stL,and,words,gain,graph,run,reset(){cache.clear();AC.clear();},get forced(){return forced;},set forced(v){forced=v;}};})();
/* the two networks take a third of a second each to join up, so they are made while nothing else happens */
if(!/jsdom/i.test(navigator.userAgent)){const idle=window.requestIdleCallback||(f=>setTimeout(f,200));setTimeout(()=>idle(()=>{try{WAYTO.graph('walk',1);}catch(e){}idle(()=>{try{WAYTO.graph('bike');}catch(e){}});}),3500);}
/* wayto: end */
/* eyelevel: end */
