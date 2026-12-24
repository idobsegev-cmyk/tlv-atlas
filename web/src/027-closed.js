/* closed: begin */
/* What is already closed to cars, and when (docs/ARCHITECTURE.md, section 53): the sign on each block of the city's layer of walking streets, matched to the network by
   pipeline/closures_v53.py. EPED says that a block is closed, all day (1) or in part (2); a row here says at what hours, since when, and whether it is only for the works
   of a line that is being built */
const CLOSED=(()=>{const D=J('d-conn').closed||{rows:[],ed:''},R=new Map(),a=D.ed?dec(D.ed,Int32Array):[];for(let i=0;i<a.length;i+=2)R.set(a[i],a[i+1]);
  const row=e=>{const q=D.rows[R.get(e)];return q?{t:q[0],w:q[1],y:q[2],works:!!q[3]}:null;};
  /* the stretches of a street closed in one way (k: 1 all day, 2 in part), joined over the corners between them: [from, to, edges], the longest first */
  function runs(r,k){const L=[];r.edges.forEach((e,j)=>{if(EPED[e]===k)L.push([r.pos[j]-EW[e]/2,r.pos[j]+EW[e]/2,[e]]);});L.sort((p,q)=>p[0]-q[0]);const out=[];for(const q of L){const l=out[out.length-1];if(l&&q[0]-l[1]<30){l[1]=Math.max(l[1],q[1]);l[2].push(...q[2]);}else out.push([q[0],q[1],q[2].slice()]);}
    return out.sort((p,q)=>q[1]-q[0]-p[1]+p[0]);}
  /* the rule that covers most of some blocks */
  function rule(ed){const w=new Map();for(const e of ed)if(R.has(e))w.set(R.get(e),(w.get(R.get(e))||0)+EW[e]);const b=[...w].sort((p,q)=>q[1]-p[1])[0];return b?row(ed.find(e=>R.get(e)===b[0])):null;}
  /* of a street: metres closed all day and in part, the longest stretch of each, and its rule. Null where nothing is closed */
  function of(r){const F=runs(r,1),P_=runs(r,2),m=L=>L.reduce((s,q)=>s+q[1]-q[0],0),f=m(F),p=m(P_);if(f<40&&p<40)return null;const at=L=>L.length?{a:L[0][0],b:L[0][1],ed:L[0][2],n:L.length,q:rule(L[0][2])}:null;
    /* a park or a square that is no street has no sign on it */
    if(![...F,...P_].some(q=>rule(q[2])))return null;return{full:f>=40?f:0,part:p>=40?p:0,F:f>=40?at(F):null,P:p>=40?at(P_):null,ed:[].concat(...F.map(q=>q[2]),...P_.map(q=>q[2])),runs:[F,P_]};}
  /* "between X and Y": the crossings that stand at the two ends, and of several at one corner the longest street. Where nothing crosses there, what NARR says */
  let LEN=null;const lenOf=n=>{if(!LEN){LEN=new Map();for(let i=0;i<SNAMES.length;i++)if(SNAMES[i])LEN.set(protoDisp(i),SLEN[i]);}return LEN.get(n)||0;};
  function where(r,q){const X=NARR.crossings(r),end=p=>{let d=36;for(const x of X)d=Math.min(d,Math.abs(x[0]-p));return d>35?null:X.filter(x=>Math.abs(x[0]-p)<=d+12).sort((u,v)=>lenOf(v[1])-lenOf(u[1]))[0][1];},p=end(q.a),n=end(q.b);
    return(p&&n&&p!==n?ML('בין '+p+' '+toSt(n),{ed:q.ed}):NARR.where(r,q.a,q.b))+(q.n>1?', ובעוד '+(q.n===2?'קטע אחד':cnt(q.n-1,'קטעים',1))+',':'');}
  /* closed only for the works of a line: the street that will be there is planned already */
  const works=r=>{const c=of(r);return!!(c&&c.F&&c.F.q&&c.F.q.works);};
  /* closed to everyone but the people who live there: nothing is left to propose */
  const nearly=ed=>{const q=rule(ed);return!!q&&/^כמעט/.test(q.t);};
  return{row,rule,of,where,works,nearly,any:R.size>0};})();
/* closed: end */
