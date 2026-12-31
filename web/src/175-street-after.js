/* after: begin */
/* a proposal at eye level: the same street twice, as it is and after the change (docs/ARCHITECTURE.md, section 56). of(f) says which street, where one
   stands and what is different; WSTREET.build(r,fx) makes the street after it, and dress() adds what is not a strip of the cross-section. Everything that
   is not part of the proposal, the buildings, the trees, the shops, the traffic, stays as it was */
const FIXV=(()=>{
  const LANE=3.25,cap=(v,a,b)=>Math.max(a,Math.min(b,v)),mem=new Map();
  /* the street of a proposal: the one it names, else the street of its middle edge */
  const roadOf=f=>{if(f.r&&f.r.pos)return f.r;if(f.sid!=null&&f.visual!=='cell'){const r=IDEA.rOf(f.sid);if(r&&r.pos)return r;}const m=f.ed[f.ed.length>>1];if(m==null)return null;return EROAD[m]>=0?ROADS[EROAD[m]]:goodName(SNAMES[ES[m]])?IDEA.rOf(ES[m]):null;};
  /* its stretch, in metres along the street */
  function span(f,r){const st=new Set(f.ed);let a=1e9,b=-1;r.edges.forEach((e,j)=>{if(st.has(e)){a=Math.min(a,r.pos[j]-EW[e]/2);b=Math.max(b,r.pos[j]+EW[e]/2);}});return b<0?null:[Math.max(0,a),Math.min(r.len,b)];}
  const mids=(b,k,sd)=>{const q=b.st.find(z=>z.k===k&&(sd==null||((z.u0+z.u1)>0?1:-1)===sd));return q?(q.u0+q.u1)/2:null;};

  /* ---------- what each kind builds. p: {ops, dress(W, api), at: metres into the stretch, view, line: what one sees, in a sentence} ---------- */
  const KIND={
    bus_lane:f=>({ops:f.ops,want:'bus'}),bus_paint:f=>({ops:f.ops,want:'bus'}),
    bike_link:f=>({ops:room(f,3),want:'bike'}),bike_lane:f=>({ops:room(f,3),want:'bike'}),contraflow:f=>({ops:room(f,1.5),want:'bike'}),
    path_upgrade:f=>({ops:f.ops,want:'bike',dress:guard}),
    road_diet:f=>({ops:f.ops.filter(o=>o.strip!=='trees'),dress:(W,A)=>{if(f.ops.some(o=>o.strip==='trees'))A.row(8,1);if(f.ops.some(o=>o.to==='bike'))guard(W,A);}}),
    sidewalk:f=>({ops:f.ops,dress:(W,A)=>A.every(24,(s,i)=>A.side(s,i%2?1:-1,.8,{k:'bench',a:0},.9,.35))}),
    pedestrian:f=>({ops:f.ops,live:1.5,dress:(W,A)=>{A.every(15,(s,i)=>{A.put({k:i%3===1?'planter':'bench',s,u:(i%2?1:-1)*1.6,a:0,hs:.95,hu:.42});});}}),
    trees:f=>({hour:13,dress:(W,A)=>f.ops.some(o=>o.strip==='park')?A.bays(1):A.row(8)}),
    coast_walk:f=>({hour:13,ops:f.ops.filter(o=>o.strip==='lane'),dress:(W,A)=>f.ops.some(o=>o.strip==='park')?A.bays(1):A.row(8)}),
    slow30:f=>({turn:.06,pitch:-.17,dress:tables}),calm30:f=>({turn:.06,pitch:-.17,dress:tables}),
    crossing:f=>({point:1,back:9,turn:.04,pitch:-.17,dress:(W,A,s)=>A.cross(s,true)}),
    stop_move:f=>({point:1,view:'walk',off:2.3,turn:-.1,back:9,dress:(W,A,s,fx)=>{const old=W.stops.findIndex(q=>q.i===f.stop);if(old<0)return;const q=W.stops[old];W.stops.splice(old,1);const z=W.zebra.slice().sort((a,b)=>Math.abs(a.s-q.s)-Math.abs(b.s-q.s))[0];if(!z)return;const n=cap(z.s+(q.s>z.s?13:-13),6,W.len-6);W.stops.push({...q,s:n});fx.at=n;fx.side=q.side;}}),
    school:f=>({shut:.9,kids:.8,crowd:.36,view:'gate',dress:(W,A)=>{A.gates('סגור לרכב בשעת הכניסה');A.hop();}}),
    play:f=>({shut:.9,kids:.7,crowd:.3,view:'gate',dress:(W,A)=>{A.gates('רחוב משחק, עד 19:00');A.hop();}}),
    weekend:f=>({shut:1,kids:.2,crowd:.24,view:'gate',dress:(W,A)=>{W.noPark.push({s0:W.f0,s1:W.f1});A.gates('סגור לרכב עד מוצאי שבת');A.every(5.6,(s,i)=>{if(i%4===3)A.put({k:'planter',s,u:0,a:0,hs:.95,hu:.42});else for(const sd of [1,-1]){const b=W.blockAt(s);if((i+(sd>0?0:1))%2)A.put({k:'cafe',s,u:sd*(b.rw/2-1.1),a:0,hs:.95,hu:.45});}});}}),
    canopy:f=>({hour:13,view:'mid',pitch:.04,dress:(W,A)=>{W.sails=[{s0:W.f0,s1:W.f1}];}}),
    bikestreet:f=>({few:.7,bikes:9,want:'bike',view:'mid',pitch:-.17,dress:(W,A)=>{for(let s=W.f0+18;s<W.f1-4;s+=18){const b=W.blockAt(s),L=b.st.filter(q=>q.k==='lane');for(const q of L.length>1&&L[0].dir!==L[L.length-1].dir?[L[0],L[L.length-1]]:L.slice(-1))W.marks.push({s:s+(q.dir<0?-2:0),u:(q.u0+q.u1)/2,w:Math.min(2.7,q.w-.3),l:7,c:0,back:q.dir<0});}A.sign(W.f0+3,'30',30);A.sign(W.f0+24,'30',30);}}),
    busgate:f=>({ops:busOnly,want:'bus',noCars:1,bikes:2,dress:(W,A)=>A.plate(W.f0+4,'אוטובוסים ואופניים בלבד')}),
    flex:f=>({want:'bus',ops:M=>{const L=M.st.filter(q=>q.k==='park'),q=L[L.length-1];if(q){const sd=q.side||1,d=M.ow?(M.tdir||1):sd;Object.assign(q,{k:'lane',nodir:M.nodir,bus:true,isNew:true,dir:d,w:LANE});}},dress:(W,A)=>A.plate(W.f0+6,'7:00–9:00: נת״צ')}),
    cell:f=>({point:1,back:10,turn:.12,few:.12,bikes:3,dress:(W,A,s)=>{const b=W.blockAt(s),h=b.rw/2,n=Math.max(2,Math.round((b.rw-.6)/2.1));for(let i=0;i<n;i++)A.put({k:'planter',s,u:-h+(i+.5)*b.rw/n,a:Math.PI/2,hs:.4,hu:.88});W.noPark.push({s0:s-6,s1:s+6});}}),
    shadeway:f=>({hour:13,dress:(W,A)=>A.row(8)}),
    shadewait:f=>({corner:1,view:'walk',off:2.2,turn:-.1,back:18,hour:13,dress:(W,A,s)=>{for(const z of W.zebra)if(Math.abs(z.s-s)<26)for(const sd of [1,-1])A.side(z.s+(z.s>s?1.6:-1.6),sd,1.15,{k:'parasol',a:0},.3,.3);}}),
    bulb:f=>({corner:1,back:12,turn:.1,dress:(W,A,s)=>A.bulb(s)}),
    contwalk:f=>({corner:1,view:'walk',turn:-.3,back:10,dress:(W,A,s)=>A.flat(s)}),
    raised:f=>({corner:1,back:12,turn:.1,pitch:-.16,dress:(W,A,s)=>{const c=A.mouth(s),a=c?c[0]-2.6:s-5,b=c?c[1]+2.6:s+5;W.raised.push({s0:a,s1:b});W.zebra=W.zebra.filter(z=>z.s<a-4||z.s>b+4);for(const q of [a+2.1,b-2.1])W.zebra.push({s:q,sig:false});W.zebra.sort((x,y)=>x.s-y.s);W.noPark.push({s0:a-3,s1:b+3});}}),
    openc:f=>({corner:1,back:12,turn:.1,pitch:-.14,dress:(W,A,s)=>{const c=A.mouth(s)||[s-3,s+3];for(const[x,i] of [[c[0]-3.6,0],[c[1]+3.6,1]])for(const sd of [1,-1]){const u=mids(W.blockAt(x),'park',sd);if(u==null)continue;W.noPark.push({side:sd,s0:x-3,s1:x+3});A.put({k:(i+(sd>0?0:1))%2?'rack':'planter',s:x,u,a:0,hs:(i+(sd>0?0:1))%2?1.9:.95,hu:.8});}}})};
  /* a path that is added: from the parking lane where there is one, so that the sidewalk stays */
  function room(f,w){const q=blockOf(f);const M=q&&SEC.model(q[0],q[1]);const add=f.ops.filter(o=>o.op==='add'),rm=f.ops.filter(o=>o.op==='remove');if(rm.length||!M||!M.park)return f.ops;const sw=M.st.filter(z=>z.k==='sw'&&!z.flex),mn=sw.length?Math.min(...sw.map(z=>z.w)):0;const need=add.reduce((s,o)=>s+(o.w||(o.two?3:1.8)),0)/2;return mn-need>=2.2?f.ops:[{op:'remove',strip:'park',side:-1}].concat(f.ops);}
  const blockOf=f=>{const r=roadOf(f);if(!r)return null;const m=f.ed[f.ed.length>>1],B=SEC.blocks(r);return[r,B.find(b=>b.ed.includes(m))||B[0]];};
  /* every lane becomes a bus lane: private cars turn off at the first junction */
  const busOnly=M=>{for(const q of M.st)if(q.k==='lane'){q.bus=true;q.isNew=true;}};
  /* bollards between a path on the road and the cars beside it */
  function guard(W,A){A.every(3.2,s=>{const b=W.blockAt(s);if(!b.fx)return;for(const q of b.st)if(q.k==='bike'){const sd=q.u0+q.u1>0?1:-1;if(!WSTREET.inCut(W,sd,s,1.5)&&!W.zebra.some(z=>Math.abs(z.s-s)<3))A.put({k:'bollard',s,u:sd>0?q.u0+.1:q.u1-.1,a:0,hs:.1,hu:.1});}});}
  /* raised crossings where a side street meets, and the sign at the entrance */
  function tables(W,A){const C=[...W.cut['1'],...W.cut['-1']].filter(([a,b])=>b>W.f0+4&&a<W.f1-4).sort((a,b)=>a[0]-b[0]);let last=-1e9;for(const[a] of C){const s=a-3.4;if(s-last<34||s<4)continue;last=s;if(W.zebra.some(z=>Math.abs(z.s-s)<12))continue;A.table(s);}if(last<0)A.table((W.f0+W.f1)/2);A.sign(W.f0+3,'30',30);}

  /* what dress() may use: everything lands in the lists the scene draws from */
  function tools(W,fx){const e=(b,sd)=>b.rw/2+(b.car&&b.bk[sd]?b.bk[sd].w+.35:0),wall=sd=>WSTREET.walls(W)[sd],T=W.T;let id=9e6;
    const A={put:o=>W.more.push(o),mouth:s=>{let c=null,bd=14;for(const sd of [1,-1])for(const q of W.cut[sd]){const d=Math.max(0,q[0]-s,s-q[1]);if(d<bd){bd=d;c=q;}}return c;},
      every:(gap,f)=>{let i=0;for(let s=W.f0+Math.min(7,(W.f1-W.f0)/4);s<W.f1-3;s+=gap)f(s,i++);},
      /* a thing on the sidewalk, d metres from its inner edge */
      side:(s,sd,d,o,hs,hu)=>{const b=W.blockAt(s);if(WSTREET.inCut(W,sd,s,1))return;A.put({...o,s,u:sd*(e(b,sd)+d),hs,hu});},
      /* a row of young trees on both sidewalks, or on one, where nothing stands yet and people can still pass */
      row:(gap,only)=>{for(const sd of [1,-1]){for(let s=W.f0+4;s<W.f1-2;s+=gap){const b=W.blockAt(s),a=e(b,sd)+.8,w=wall(sd)[Math.round(s)]||0;if(b.car&&(w-a<1.9||WSTREET.inCut(W,sd,s,2.4)))continue;const u=b.car?sd*a:sd*Math.min(3.2,W.at(sd>0?W.oR:W.oL,s)*.6);if(T.concat(W.newTrees).some(t=>Math.hypot(t.s-s,t.u-u)<5.2)||W.zebra.some(z=>Math.abs(z.s-s)<4)||W.stops.some(q=>q.side===sd&&Math.abs(q.s-s)<5))continue;W.newTrees.push({s,u,d:5.4+((s*7)%10)/10,id:id++});}}},
      /* a tree in every third parking bay */
      bays:()=>{for(const sd of [1,-1]){let any=false;for(let s=W.f0+6;s<W.f1-4;s+=17.1){const b=W.blockAt(s),u=mids(b,'park',sd);if(u==null||WSTREET.inCut(W,sd,s,3.4)||W.zebra.some(z=>Math.abs(z.s-s)<8)||W.stops.some(q=>q.side===sd&&Math.abs(q.s-s)<11))continue;any=true;W.newTrees.push({s,u:u-sd*.1,d:6+((s*3)%10)/10,id:id++,pit:1});W.noPark.push({side:sd,s0:s-2.4,s1:s+2.4});for(const x of [-2.3,2.3])A.put({k:'curbstone',s:s+x,u,a:Math.PI/2,hs:.2,hu:.85});}if(any)return;}A.row(8);},
      cross:(s,sig)=>{W.zebra=W.zebra.filter(z=>Math.abs(z.s-s)>5);W.zebra.push({s,sig,isNew:true});W.zebra.sort((a,b)=>a.s-b.s);W.noPark.push({s0:s-6,s1:s+6});},
      table:s=>{W.raised.push({s0:s-2.6,s1:s+2.6});W.zebra=W.zebra.filter(z=>Math.abs(z.s-s)>7);W.zebra.push({s,sig:false,isNew:true});W.zebra.sort((a,b)=>a.s-b.s);W.noPark.push({s0:s-6,s1:s+6});},
      bulb:s=>{const c=A.mouth(s)||[s-3,s+3];for(const[x0,x1] of [[c[0]-8,c[0]+.4],[c[1]-.4,c[1]+8]])for(const sd of [1,-1]){const b=W.blockAt((x0+x1)/2),q=b.st.find(z=>z.k==='park'&&(z.u0+z.u1>0?1:-1)===sd),h=b.rw/2;if(!q)continue;W.bulbs.push({s0:x0,s1:x1,u0:sd>0?q.u0:q.u1,u1:sd*h});W.noPark.push({side:sd,s0:x0-1,s1:x1+1});A.put({k:'planter',s:x0<c[0]?x0+1.4:x1-1.4,u:(q.u0+q.u1)/2,a:0,hs:.95,hu:.42});}},
      flat:s=>{let best=null,bd=16;for(const sd of [1,-1])W.cut[sd].forEach((q,i)=>{const d=Math.max(0,q[0]-s,s-q[1]);if(d<bd){bd=d;best=[sd,i];}});if(!best)return;const[sd,i]=best,q=W.cut[sd][i];W.cut={...W.cut,[sd]:W.cut[sd].filter((z,k)=>k!==i)};W.flat.push({side:sd,c0:q[0],c1:q[1]});fx.side=sd;},
      gates:t=>{for(const[s,a] of [[W.f0+3,0],[W.f1-3,Math.PI]]){const b=W.blockAt(s),n=Math.max(1,Math.floor((b.rw-1.6)/3)),w=b.rw/n;for(let i=0;i<n;i++)A.put({k:'barrier',s:s+(i%2?1.2:0),u:-b.rw/2+(i+.5)*w,a,hs:.4,hu:1.35});const u=(a?-1:1)*(e(b,a?-1:1)+.45);A.put({k:'pole',s,u,a:0,hs:.07,hu:.07});W.plates.push({s,u,y:2.5,t,st:'red'});}W.noPark.push({s0:W.f0,s1:W.f0+8},{s0:W.f1-8,s1:W.f1});},
      hop:()=>{A.every(38,s=>{for(let i=0;i<6;i++)for(const u of i%2?[-.42,.42]:[0])W.marks.push({s:s+7+i*.86,u:u+.5,w:.8,l:.8,c:3});});},
      sign:(s,t,st)=>{const b=W.blockAt(s);for(const sd of [1]){const u=sd*(e(b,sd)+.5);A.put({k:'pole',s,u,a:0,hs:.07,hu:.07});W.plates.push({s,u,t,st,y:2.72});}},
      plate:(s,t)=>{const b=W.blockAt(s),u=e(b,1)+.5;A.put({k:'pole',s,u,a:0,hs:.07,hu:.07});W.plates.push({s,u,t});}};return A;}
  /* called by WSTREET.build for a street after a proposal */
  function dress(W,fx){const p=fx.spec;Object.assign(W,{newTrees:[],noPark:[],more:[],raised:[],bulbs:[],flat:[],marks:[],plates:[]});
    for(const b of W.blocks){const inside=b.fx||p.point&&Math.abs((b.s0+b.s1)/2-(W.f0+W.f1)/2)<(b.s1-b.s0)/2+1||p.corner;if(!inside)continue;if(p.live)b.live=p.live;if(p.crowd)b.crowd=p.crowd;if(p.few)b.few=p.few;if(p.bikes)b.bikes=p.bikes;if(p.kids)b.kids=p.kids;if(p.shut)b.shut=1;if(p.noCars)b.noCars=1;}
    if(p.dress)p.dress(W,tools(W,fx),fx.at,fx);W.zebra.sort((a,b)=>a.s-b.s);
    /* no car stands where something new was built */for(const q of W.more)if(q.hs)W.noPark.push({s0:q.s-q.hs-.4,s1:q.s+q.hs+.4,side:q.u>0?1:-1});}

  /* ---------- a proposal as a place to stand in ---------- */
  function of(f){const k=f.id+'|'+YK();if(mem.has(k))return mem.get(k);let o=null;try{o=make(f);}catch(e){o=null;}mem.set(k,o);return o;}
  function make(f){if(!KIND[f.type]||!WSTAGE.ok()||/^gw-pair/.test(f.id)||f.type==='path_upgrade'&&f.w&&f.w.gw)return null;let r=null,at=null;
    if(f.cn!=null){const L=IDEA.legs(f.cn).slice().sort((a,b)=>b.veh-a.veh);r=L.length?EROAD[L[0].e]>=0?ROADS[EROAD[L[0].e]]:goodName(SNAMES[L[0].sid])?IDEA.rOf(L[0].sid):null:null;}
    else if(f.type==='cell'){const c=IDEA.CELLS[f.cell].f[0];if(!c)return null;r=goodName(SNAMES[ES[c.e]])?IDEA.rOf(ES[c.e]):null;at=[c.x,c.y];}
    else if(f.type==='shadeway'){const n=new Map();for(const e of f.ed)if(goodName(SNAMES[ES[e]]))n.set(ES[e],(n.get(ES[e])||0)+EW[e]);const b=[...n].sort((a,z)=>z[1]-a[1])[0];r=b?IDEA.rOf(b[0]):null;}
    else r=roadOf(f);
    if(!r||!r.pos||!r.edges.length)return null;const p=KIND[f.type](f),W0=WSTREET.build(r);let a,b;if(p.point||p.corner){const xy=at||[f.x,f.y],q=W0.proj(xy[0],xy[1],70);if(!q)return null;const s=cap(q[0],4,W0.len-4);at=s;const c=W0.at(W0.CH,s);a=c-14;b=c+14;}else{const q=span(f,r);if(!q)return null;[a,b]=q;at=null;}
    const ops=p.ops,has=(M,sd)=>M.st.some(q=>q.k==='park'&&q.side===sd);/* the strips of a block after the change; a row of parking that is only on the other side is taken from there */const blk=ops?M=>{if(typeof ops==='function'){const c=JSON.parse(JSON.stringify({...M,F:null,blk:null}));c.F=M.F;c.blk=M.blk;ops(c);return c;}return SEC.apply(M,ops.map(o=>o.strip==='park'&&!has(M,o.side)&&has(M,-o.side)?{...o,side:-o.side}:o));}:null;
    const fx={id:f.id,p0:cap(a,0,r.len),p1:cap(b,0,r.len),at,spec:p,strips:blk};const W=WSTREET.build(r,fx);if(!W||W.f1-W.f0<6&&at==null)return null;
    /* a proposal that would look the same as today has no picture */const sig=b=>b.st.map(q=>q.k+(q.bus?'b':'')+(q.w||0).toFixed(1)).join()+JSON.stringify(b.bk),B0=W0.blocks,changed=W.blocks.some(b=>b.fx&&sig(b)!==sig(B0[b.i]))||['newTrees','more','raised','bulbs','flat','sails','marks'].some(k=>W[k]&&W[k].length)||p.point;if(!changed)return null;
    /* where to stand: a few metres before the change, on the sidewalk it is nearer to, looking along it. The street is seen the way one walks it: what changes is on the left of the picture */
    if(fx.at!=null)at=fx.at;else if(W.raised.length){at=(W.raised[0].s0+W.raised[0].s1)/2;}
    const ch=[];for(const b of W.blocks)if(b.fx)for(const q of b.st)if(q.isNew&&(q.k==='bike'||q.bus))ch.push((q.u0+q.u1)/2);const one=ch.length&&ch.every(u=>u<-.5)?-1:1,side=fx.side||one;let dir=side,back=p.back||(p.corner?16:14),s=at!=null?at-dir*back:dir>0?W.f0+Math.min(10,(W.f1-W.f0)*.2):W.f1-Math.min(10,(W.f1-W.f0)*.2);if(at!=null&&(s<5||s>W.len-5)){dir=-dir;s=at-dir*back;}if(p.view==='gate'){if(W.f0>9){s=W.f0-2.6;dir=1;}else if(W.len-W.f1>9){s=W.f1+2.6;dir=-1;}else{s=W.f0+8;dir=1;}}s=cap(s,4,W.len-4);
    return{f,r,fx,W,W0,s,dir,side:p.view&&p.view!=='walk'?dir:side,mid:at!=null?at:(W.f0+W.f1)/2};}

  /* ---------- the picture: today and after, with the line one drags between them ---------- */
  const CAMERA=v=>{const p=v.fx.spec;if(p.view==='walk'){const b=v.W0.blockAt(v.s),e=b.rw/2+(b.bk[v.side]?b.bk[v.side].w+.35:0);return{s:v.s,side:v.side,dir:v.dir,u:v.side*(e+(p.off||1.1)),up:2.1,yaw:(p.turn!=null?p.turn:.05)*v.side*v.dir,pitch:p.pitch!=null?p.pitch:-.12,hour:p.hour||16.5};}
    if(p.view){const b=v.W0.blockAt(v.s),l=b.st.filter(q=>q.k==='lane'),n=l.find(q=>q.dir===v.dir)||l[0];return{s:v.s,side:v.side,dir:v.dir,/* never past the barrier */...(p.view==='gate'?{lo:v.dir>0?v.s-6:v.s-.5,hi:v.dir>0?v.s+.5:v.s+6}:{}),u:p.view==='gate'||!n?0:(n.u0+n.u1)/2,up:p.view==='gate'?2.7:2.1,yaw:0,pitch:p.pitch!=null?p.pitch:-.06,hour:p.hour||16.5};}
    const b=v.W0.blockAt(v.s),sd=v.side,e=b.car?b.rw/2:1.2;return{s:v.s,side:sd,dir:v.dir,/* just over the curb, a little above the parked cars, turned toward the road */u:b.car?sd*(e+.15):null,up:b.car?2.5:1.8,yaw:(b.car?p.turn!=null?p.turn:.26:.0)*sd*v.dir,pitch:p.pitch!=null?p.pitch:-.1,hour:p.hour||16.5};};
  /* Hebrew reads from the right: today is on the right side of the picture */
  function pic(f){const v=of(f);if(!v)return '';return '<div class="fx3" data-fx3="'+f.i+'">'+FIX.beforeAfter('<canvas class="fx3-c" role="img" aria-label="הרחוב היום, מגובה העיניים"></canvas>','<canvas class="fx3-c" role="img" aria-label="הרחוב אחרי, מגובה העיניים"></canvas>')+'<span class="fx3-w" role="status">מצייר את הרחוב…</span></div>';}
  /* a card and its copy in the phone's story are two elements: each is drawn when it is the one on screen */
  /* where the line rests: most of what changed is on the side of "after", and enough of it on the side of "today" to compare */
  function rest(el,C){try{const w=80,h=50,px=c=>{const k=document.createElement('canvas');k.width=w;k.height=h;const g=k.getContext('2d',{willReadFrequently:true});g.drawImage(c,0,0,w,h);return g.getImageData(0,0,w,h).data;},a=px(C[0]),b=px(C[1]),col=new Float32Array(w);let n=0;
      for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=4*(y*w+x),d=Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]);if(d>54){/* what is new has a colour of its own: a path, a lane, a table. A car that moved a metre counts for little */const S_=c=>(Math.max(c[i],c[i+1],c[i+2])-Math.min(c[i],c[i+1],c[i+2]))/255,g=1+14*Math.max(0,S_(b)-S_(a));col[x]+=g;n+=g;}}
      if(n<14){el.classList.add('same');return;}let s=0,x=0;while(x<w&&s<n*.64)s+=col[x++];const v=Math.round(cap(x/w*100,38,82)),B=el.querySelector('.ba');B.style.setProperty('--rest',v+'%');B.querySelector('input').value=v;}catch(e){}}
  /* one picture of a street as it is, for the tour: q = {r, s, dir, side} */
  const SHOTS=new Map();function shot(k,q,label){if(!WSTAGE.ok())return '';SHOTS.set(k,q);return '<div class="fx3 one" data-shot="'+k+'"><canvas class="fx3-c" role="img" aria-label="'+esc(label)+'"></canvas><span class="fx3-w" role="status">מצייר את הרחוב…</span></div>';}
  function single(el,q){const W=WSTREET.build(q.r),b=W.blockAt(q.s),R=el.getBoundingClientRect(),k=Math.min(2,devicePixelRatio||1),w=Math.max(150,R.width||300),h=Math.max(90,R.height||w*.62),o={s:q.s,side:q.side,dir:q.dir,u:q.side*(b.rw/2+(b.bk[q.side]?b.bk[q.side].w+.35:0)+.9),up:2,yaw:.16*q.side*q.dir,pitch:-.08,hour:16.5,w:Math.round(w*k),h:Math.round(h*k),fov:72};
    o.s=STREET3D.spot([W],WSTREET,o);STREET3D.still(el.querySelector('canvas'),W,WSTREET,o);el.classList.add('ready');}
  const Q=[],done=new WeakSet(),seen=new WeakSet(),known=new WeakSet();let busy=false;
  const under=el=>document.documentElement.classList.contains('ms-on')&&!el.closest('.ms');
  function draw(el){if(done.has(el))return;done.add(el);Q.push(el);next();}
  function next(){if(busy)return;const el=Q.shift();if(!el)return;if(!el.isConnected||WSTAGE.view||under(el)){done.delete(el);next();return;}busy=true;
    WSTAGE.load().then(()=>new Promise(r=>setTimeout(r,60))).then(()=>{if(el.dataset.shot)return single(el,SHOTS.get(el.dataset.shot));const f=FIXES[+el.dataset.fx3],v=f&&of(f),C=el.querySelectorAll('canvas');if(!v||C.length<2||!STREET3D.still)throw new Error('fx3');const R=el.getBoundingClientRect(),k=Math.min(2,devicePixelRatio||1),w=Math.max(280,R.width||340),h=Math.max(150,R.height||w*.62),o={...CAMERA(v),w:Math.round(w*k),h:Math.round(h*k),fov:w<460?74:80};if(o.u!=null)o.s=STREET3D.spot([v.W0,v.W],WSTREET,o);
        const wt=v.fx.spec.want;STREET3D.still(C[0],WSTREET.build(v.r),WSTREET,wt==='bus'?{...o,want:wt}:o);return new Promise(r=>setTimeout(r,16)).then(()=>{if(!el.isConnected)return;STREET3D.still(C[1],v.W,WSTREET,wt?{...o,want:wt}:o);rest(el,C);el.classList.add('ready');});})
      .catch(()=>{el.classList.add('no');const b=el.closest('[data-look]');if(b)look(b,'top');}).then(()=>{busy=false;setTimeout(next,30);});}
  /* two ways to look at one proposal: from the sidewalk, and from above */
  function looks(f,top){const p=pic(f);if(!p)return top;if(!/<svg|tflex|<canvas/.test(top||''))return p+(top||'');return '<div class="fx-look" data-look="eye"><div class="seg2" role="group" aria-label="מאיפה מסתכלים"><button type="button" data-lk="eye" aria-pressed="true">מהמדרכה</button><button type="button" data-lk="top" aria-pressed="false">מלמעלה</button></div><div class="fx-l1">'+p+'</div><div class="fx-l2" hidden>'+top+'</div></div>';}
  function look(b,k){b.dataset.look=k;b.querySelectorAll('[data-lk]').forEach(q=>q.setAttribute('aria-pressed',String(q.dataset.lk===k)));b.querySelector('.fx-l1').hidden=k!=='eye';b.querySelector('.fx-l2').hidden=k!=='top';}
  document.addEventListener('click',ev=>{const t=ev.target.closest&&ev.target.closest('[data-lk]');if(t)look(t.closest('[data-look]'),t.dataset.lk);});
  /* a picture is drawn when it comes into view */
  const IO=window.IntersectionObserver?new IntersectionObserver(L=>{for(const q of L){if(q.isIntersecting){seen.add(q.target);draw(q.target);}else seen.delete(q.target);}},{rootMargin:'120px'}):null;
  const scan=()=>document.querySelectorAll('.fx3').forEach(el=>{if(done.has(el))return;if(!known.has(el)){known.add(el);/* a copy of a drawn picture is a blank canvas: it is drawn again */el.classList.remove('ready','no');if(IO)IO.observe(el);else draw(el);}else if(seen.has(el))draw(el);});
  if(window.MutationObserver)new MutationObserver(()=>{if(!scan.t)scan.t=requestAnimationFrame(()=>{scan.t=0;scan();});}).observe(document.body,{childList:true,subtree:true});
  /* down to the street itself, after the change; there one switches between today and after */
  function walk(f){const v=of(f);if(v)WALK.after(v);}
  /* the proposals one passes on the way along a street: one of each kind, the stronger first, none on top of another */
  function along(r,W){let L=[];try{FIX.onStreet(r);L=fixesFor(new Set(r.edges));}catch(e){}const o=[],kinds=new Set();for(const f of L){if(!KIND[f.type]||kinds.has(f.type)||f.visual==='cell')continue;let s0,s1;if(f.cn!=null||KIND[f.type](f).point){const q=W.proj(f.x,f.y,40);if(!q)continue;s0=q[0]-26;s1=q[0]+4;}else{if(roadOf(f)!==r)continue;const q=span(f,r);if(!q||q[1]-q[0]<40)continue;s0=W.sOfP(q[0]);s1=W.sOfP(q[1]);if(s0>s1)[s0,s1]=[s1,s0];s1=Math.min(s1,s0+160);}if(s1<8||s0>W.len-20||o.some(z=>s0<z.s1+45&&s1>z.s0-45))continue;kinds.add(f.type);o.push({f,s0,s1});}return o;}
  return{of,dress,pic,shot,looks,walk,along,CAMERA,KIND};})();
/* after: end */
