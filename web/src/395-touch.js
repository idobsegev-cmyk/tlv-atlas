/* touch: what a finger picks on the map, and how little the phone's map carries */
/* A tap has a 44px target (HITPX = 22 px around the finger). What the screen highlights wins: changed streets and new links in the changes view,
   the open card's street, the markers of the open lens or layer. After that names and icons, then streets, and a neighbourhood only by its
   name, or by empty ground when the whole city is on the screen. The mouse keeps its own, narrower, rules. */
const TAPS=(()=>{
  const R=22;let touch=false;
  cv.addEventListener('pointerdown',e=>{touch=e.pointerType!=='mouse';},true);
  const rectD=(r,px,py)=>Math.hypot(Math.max(r[0]-px,0,px-r[2]),Math.max(r[1]-py,0,py-r[3]));
  const edgeD=(e,px,py)=>{const a=E[2*e],b=E[2*e+1],ax=sx(NXY[2*a]),ay=sy(NXY[2*a+1]),dx=sx(NXY[2*b])-ax,dy=sy(NXY[2*b+1])-ay,
    t=clamp(((px-ax)*dx+(py-ay)*dy)/(dx*dx+dy*dy||1),0,1);return Math.hypot(ax+t*dx-px,ay+t*dy-py);};
  /* icons and names drawn on the map */
  function marks(px,py){const out=[],st=P.rail_future.xy;
    const dot_=(h,x,y,r)=>{const d=Math.max(0,Math.hypot(sx(x)-px,sy(y)-py)-r);if(d<=R-r/2)out.push({h,d});};
    for(const c of CLUSTERS)dot_({t:'cluster',c},c.x,c.y,c.r);
    for(const i of PLACED.st)if(stationOn(i))dot_({t:'station',i},st[2*i],st[2*i+1],9);
    if(destOn())for(const i of PLACED.dest)dot_({t:'dest',i},DEST[i].x,DEST[i].y,10);
    for(const i of PLACED.place)dot_({t:'place',i},PLACES[i].x,PLACES[i].y,9);
    for(const i of PLACED.art)dot_({t:'art',i},ARTW[i].x,ARTW[i].y,7);
    const box=(h,r)=>{const d=rectD(r,px,py);if(d<=8)out.push({h,d});};
    for(const[r,t,i] of PLACED.lab)box({t,i},r);
    for(const[i,r] of PLACED.garden)box({t:'garden',i},r);
    if(!STRONG.holds())for(const[i,r] of PLACED.hood)box({t:'hood',i},r);
    return out.sort((a,b)=>a.d-b.d);}
  /* the markers of the open lens or layer, and the new things of the proposals */
  function layer(px,py){const x=wx(px),y=wy(py),out=[];
    if(S.mode==='bus'&&V.s>=0.42)for(let i=0;i<NSTOP;i++){const d=Math.hypot(sx(BUSSTOPS.xy[2*i])-px,sy(BUSSTOPS.xy[2*i+1])-py);if(d<=R)out.push({h:{t:'stop',i},d});}
    HITPX=R;let h;try{h=hitTest(px,py,{R,layer:true});}finally{HITPX=9;}
    if(h&&h.t!=='stop')out.push({h,d:10});
    return out.sort((a,b)=>a.d-b.d);}
  /* the nearest street that opens a card; "lit" looks only among the streets the screen highlights */
  function street(px,py,lit){let best=-1,bd=R;const openable=e=>EROAD[e]>=0||goodName(SNAMES[ES[e]]);
    const look=e=>{const d=edgeD(e,px,py);if(d<bd&&(lit||openable(e))){bd=d;best=e;}};
    if(lit)for(const e of lit)look(e);else for(let e=0;e<M;e++)if(V.s>=0.17||EROAD[e]>=0)look(e);
    return best<0?null:{e:best,d:bd};}
  const litEdges=()=>CHG.on()?CHG.edges():S.prof&&S.ent&&S.ent.t==='road'?S.prof.edges:null;
  function open(m,px,py){const h=m.h;
    if(h.t==='streetlab'){const sid=STANCH.sid[h.i];let best=-1,bd=1e9;for(let e=0;e<M;e++)if(ES[e]===sid){const d=edgeD(e,px,py);if(d<bd){bd=d;best=e;}}if(best>=0)openStreetAt(best);return;}
    openEntity(h);}
  /* returns true when the tap is dealt with; false leaves the rest (origin, check mode) to the click */
  function tap(px,py){if(!touch||S.origin||S.inspect)return false;
    const M_=marks(px,py),L=layer(px,py),streets=roadOn(),lit=streets&&litEdges(),hot=lit?street(px,py,lit):null;
    const name=M_[0],mark=L[0]||(hot&&{d:hot.d,e:hot.e});
    if(name&&name.d===0&&!(mark&&mark.d<=3)){open(name,px,py);return true;}
    if(mark){if(mark.e!=null)openStreetAt(mark.e);else open(mark,px,py);return true;}
    const near=M_.find(m=>m.h.t!=='hood'),road=streets&&V.s>=0.11?street(px,py):null;
    if(near&&(!road||near.d<=road.d+8)){open(near,px,py);return true;}
    if(road){if(S.mode==='bus'&&EBUSP[road.e]>0)segmentCard(road.e);else openStreetAt(road.e);return true;}
    if(name){open(name,px,py);return true;}
    if(macro()&&!STRONG.holds()){const h=hoodAt(wx(px),wy(py));if(h)pickHood(h.i);}
    return true;}
  return{tap,get touch(){return touch;}};})();
