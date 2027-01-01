/* strong: begin */
/* ---------- the strong networks, and how every card connects to them (Ido, 31.12.2026: "I still don't see the emphasis on connectivity and on the strong
   networks"; "as with every path, station or site, show how it connects to its surroundings"; "on every screen, prioritise taps on the things highlighted
   on it"). Computed here from the arrays on screen, so the proposals view, which swaps them, gets the city after the change with nothing added to it.
   No score is moved by anything here ---------- */
const STRONG=(()=>{
  const KEYS=['walk','bike','transit'];
  const NET_={walk:{l:'רצף הליכה',t:0.70,min:1000,rule:'רצף הליכה: רחובות ושבילים בציון הליכה 70 ומעלה, ברצף של קילומטר לפחות.'},
    bike:{l:'רשת אופניים רגועה',t:0.60,min:2000,rule:'רשת אופניים רגועה: רחובות ושבילים בציון אופניים 60 ומעלה, ברצף של 2 ק״מ לפחות.'},
    transit:{l:'תחבורה ציבורית תכופה',t:24,min:1000,rule:'תחבורה תכופה: רחובות עם 12 אוטובוסים בשעת שיא או יותר (שני הכיוונים יחד) ברצף של קילומטר לפחות, ותחנות רכבת ורק״ל.'}};
  const CENTRES=[28847,7703,39639,36966,4942];/* the five employment centres of the proposals (pipeline/data/network_proposals.json) */
  const GAP=600,NEAR=200;
  const alt=()=>S.scen&&typeof SCN!=='undefined'?SCN.alt:'';
  const stateKey=()=>YK()+':'+(S.scen?alt():'today');
  const scoreArr=(k,today)=>(today&&(S.scen||S.future)?LST:LS)[k];
  /* ---------- membership ---------- */
  const CA=new Map();
  function links_(){if(!S.scen||typeof SCN==='undefined')return[];const out=[];for(const l of SCN.extra().links){const n_=l.xy.length,a=nearestNode(l.xy[0],l.xy[1],90),b=nearestNode(l.xy[n_-2],l.xy[n_-1],90);if(a&&b&&a.n!==b.n)out.push({u:a.n,v:b.n,kind:l.kind,xy:l.xy});}return out;}
  function net(k,today){const key=k+':'+(today?YK()+':today':stateKey());let r=CA.get(key);if(r)return r;const Q=NET_[k],mask=new Uint8Array(M);
    if(k==='transit')for(let e=0;e<M;e++)mask[e]=EBUSP[e]>=Q.t?1:0;else{const a=scoreArr(k,today);for(let e=0;e<M;e++)mask[e]=a[e]>=Q.t-0.005?1:0;/* Float32: 0.7 is stored a hair under */}
    const up=new Int32Array(N);for(let i=0;i<N;i++)up[i]=i;const root=i=>{while(up[i]!==i){up[i]=up[up[i]];i=up[i];}return i;},join=(a,b)=>{a=root(a);b=root(b);if(a!==b)up[a]=b;};
    for(let e=0;e<M;e++)if(mask[e])join(E[2*e],E[2*e+1]);
    /* a way without cars that is good enough joins what its entrances touch, and so do the new paths and bridges of a proposal */
    const ways=[],extra=[];
    if(k!=='transit'&&PATHS)PATHS.list.forEach((p,i)=>{const v=p[k];if(v==null||v<Q.t*100)return;const ns=[];for(const en of p.ent){const e=en[2];if(e>=0&&e<M&&mask[e])ns.push(E[2*e]);}
      if(ns.length>1){ways.push({i,n:ns[0]});for(let j=1;j<ns.length;j++)join(ns[0],ns[j]);}});
    if(k!=='transit'&&!today)for(const l of links_()){if(k==='bike'&&l.kind!=='bike')continue;join(l.u,l.v);extra.push(l);}
    const len=new Float64Array(N);for(let e=0;e<M;e++)if(mask[e])len[root(E[2*e])]+=EW[e];
    const comp=new Int32Array(M).fill(-1),ids=new Map(),C=[];for(let e=0;e<M;e++){if(!mask[e])continue;const q=root(E[2*e]);if(len[q]<Q.min)continue;let c=ids.get(q);if(c===undefined){c=C.length;ids.set(q,c);C.push({len:len[q],ed:[]});}comp[e]=c;C[c].ed.push(e);}
    const order=C.map((c,i)=>i).sort((a,b)=>C[b].len-C[a].len),rank=new Int32Array(C.length);order.forEach((c,i)=>rank[c]=i);
    const comps=order.map(i=>C[i]);for(let e=0;e<M;e++)if(comp[e]>=0)comp[e]=rank[comp[e]];
    const node=new Int32Array(N).fill(-1);for(let e=0;e<M;e++)if(comp[e]>=0){node[E[2*e]]=comp[e];node[E[2*e+1]]=comp[e];}
    if(k==='transit'){const R=P.rail_now;for(let j=0;j<R.node.length;j++){const n=R.node[j];if(n>=0&&node[n]<0)node[n]=comps.length;}}
    const km=comps.reduce((s,c)=>s+c.len,0)/1000,seeds=[];for(let n=0;n<N;n++)if(node[n]>=0)seeds.push(n);
    const lim=k==='transit'?400:NEAR,d=dijkstra(seeds,new Float32Array(seeds.length),lim);
    let on=0,all=0;for(let j=0;j<NA;j++){all+=APOP[j];if(d[ANODE[j]]+AOFF[j]<=lim)on+=APOP[j];}
    r={k,mask,comp,node,comps,ways,extra,km,n:comps.length,big:comps.length?comps[0].len/1000:0,pop:all?100*on/all:0,lim};CA.set(key,r);return r;}
  /* ---------- shortest ways with their route ---------- */
  function walk_(seeds,limit){const dist=new Float64Array(N).fill(Infinity),pe=new Int32Array(N).fill(-1),pn=new Int32Array(N).fill(-1),from=new Int32Array(N).fill(-1),h=[];
    const push=(n,d)=>{let i=h.length;h.push(0);while(i>0){const p=(i-1)>>1;if(h[p][1]<=d)break;h[i]=h[p];i=p;}h[i]=[n,d];},
      pop=()=>{const t=h[0],l=h.pop();if(h.length){let i=0;for(;;){let c=2*i+1;if(c>=h.length)break;if(c+1<h.length&&h[c+1][1]<h[c][1])c++;if(h[c][1]>=l[1])break;h[i]=h[c];i=c;}h[i]=l;}return t;};
    for(const q of seeds){const n=q[0],d=q[1];if(n>=0&&d<dist[n]){dist[n]=d;from[n]=n;push(n,d);}}
    while(h.length){const t=pop(),n=t[0],d=t[1];if(d>dist[n])continue;if(d>limit)break;for(let k=off[n];k<off[n+1];k++){const v=adj[k],nd=d+adw[k];if(nd<dist[v]){dist[v]=nd;pe[v]=ade[k];pn[v]=n;from[v]=from[n];push(v,nd);}}}
    return{dist,pe,pn,from};}
  const trace=(T,n)=>{const ed=[];while(T.pn[n]>=0){ed.push(T.pe[n]);n=T.pn[n];}return ed.reverse();};
  const rootOf=(T,n)=>{while(T.pn[n]>=0)n=T.pn[n];return n;};
  const nameOf=e=>{const n=SNAMES[ES[e]];return goodName(n)?n:'';};
  const names=ed=>{const by=new Map();for(const e of ed){const n=nameOf(e);if(n)by.set(n,(by.get(n)||0)+EW[e]);}return[...by].sort((a,b)=>b[1]-a[1]).map(q=>q[0]);};
  const meanOf=(ed,k)=>{let s=0,w=0;for(const e of ed){const v=LS[k][e];if(v===v){s+=v*EW[e];w+=EW[e];}}return w?s/w:NaN;};
  /* ---------- where a network breaks: the shortest way through streets that are not in it, between two of its large parts ---------- */
  const BR=new Map();
  function breaks(k){const key=k+':'+stateKey();let out=BR.get(key);if(out)return out;const R=net(k),seeds=[];
    for(let n=0;n<N;n++){const c=R.node[n];if(c>=0&&c<Math.min(R.comps.length,36))seeds.push([n,0]);}
    const T=walk_(seeds,GAP),best=new Map();
    for(let e=0;e<M;e++){if(R.comp[e]>=0)continue;const a=E[2*e],b=E[2*e+1];if(T.from[a]<0||T.from[b]<0)continue;const ca=R.node[T.from[a]],cb=R.node[T.from[b]];if(ca===cb)continue;
      const d=T.dist[a]+EW[e]+T.dist[b];if(d>GAP)continue;const q=Math.min(ca,cb)*1000+Math.max(ca,cb),o=best.get(q);if(!o||d<o.d)best.set(q,{d,e,a,b,ca,cb});}
    out=[...best.values()].map(o=>{const ed=trace(T,o.a).concat([o.e],trace(T,o.b).reverse());return{d:o.d,ed,gain:Math.min(R.comps[o.ca].len,R.comps[o.cb].len),v:meanOf(ed,k),names:names(ed).slice(0,2),x:EMX[o.e],y:EMY[o.e]};})
      .filter(o=>o.d>=15).sort((a,b)=>b.gain/(b.d+100)-a.gain/(a.d+100)).slice(0,8);
    BR.set(key,out);return out;}
  const scoreCol=e=>e>=0&&SCORE[e]===SCORE[e]?colRG(scoreT(SCORE[e])):'#8d8980';
  /* ---------- on the map ---------- */
  let SHOW=null,ROUTE=null;/* a network drawn over the dimmed map {k, gap}; one connection of the open card */
  const entKey=()=>{const e=S.ent;return e?e.t+':'+(e.i!=null?e.i:e.e!=null?e.e:''):'h'+S.selHood;};
  const cardOpen=()=>!!S.ent&&S.ent.t==='strong';
  /* what is highlighted right now: also forgets a highlight whose card is gone */
  function lit(){if(ROUTE&&ROUTE.key!==entKey())ROUTE=null;if(SHOW&&!cardOpen()&&SHOW.key!==entKey())SHOW=null;return{k:cardOpen()?KEYS[S.ent.i]:SHOW&&SHOW.k,route:ROUTE};}
  const bbOf=ed=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const e of ed)for(const n of[E[2*e],E[2*e+1]]){x0=Math.min(x0,NXY[2*n]);y0=Math.min(y0,NXY[2*n+1]);x1=Math.max(x1,NXY[2*n]);y1=Math.max(y1,NXY[2*n+1]);}return[x0,y0,x1,y1];};
  const flyBB=(bb,pad)=>{const g=pad||150,t=fitBB([bb[0]-g,bb[1]-g,bb[2]+g,bb[3]+g],26);flyTo(t.cx,t.cy,Math.min(t.s,1.6),600);};
  /* on a phone the card covers the map: a press that shows something turns to the map, then frames it */
  const showMap=f=>{if(typeof MOB!=='undefined'&&MOB.on()&&MOB.st){MOB.peek(true);setTimeout(f,60);}else f();};
  function draw(c){const{k,route}=lit();if(!k&&!route)return;
    const w=clamp(2+V.s*5,2.8,8);c.save();c.lineCap='round';c.lineJoin='round';c.setLineDash([]);
    c.fillStyle='rgba(251,250,247,.88)';c.fillRect(0,0,W,H);
    if(k){const R=net(k),[X0,Y0,X1,Y1]=viewRect(60/V.s),vis=e=>!(EMX[e]<X0||EMX[e]>X1||EMY[e]<Y0||EMY[e]>Y1);
      if(k==='transit'){for(const comp of R.comps){c.beginPath();edgesPath(c,comp.ed.filter(vis));c.strokeStyle=colRG(0.85);c.lineWidth=w;c.stroke();}
        const xy=P.rail_now.xy;for(let j=0;j<xy.length;j+=2){c.beginPath();c.arc(sx(xy[j]),sy(xy[j+1]),Math.max(3,w*0.8),0,7);c.fillStyle='#fff';c.fill();c.lineWidth=2;c.strokeStyle=colRG(0.85);c.stroke();}}
      else{const by=new Map();for(const comp of R.comps)for(const e of comp.ed)if(vis(e)){const col=colRG(LS[k][e]);let a=by.get(col);if(!a)by.set(col,a=[]);a.push(e);}
        for(const[col,a] of by){c.beginPath();edgesPath(c,a);c.strokeStyle=col;c.lineWidth=w;c.stroke();}
        for(const o of R.ways)PATHS.mark(c,o.i,false);
        for(const l of R.extra){c.beginPath();c.moveTo(sx(l.xy[0]),sy(l.xy[1]));for(let j=2;j<l.xy.length;j+=2)c.lineTo(sx(l.xy[j]),sy(l.xy[j+1]));c.strokeStyle=colRG(0.9);c.lineWidth=w+1;c.stroke();}}
      if(cardOpen())breaks(k).forEach((g,i)=>{const col=g.v===g.v?colRG(g.v):'#77746c',on=SHOW&&SHOW.gap===i;c.beginPath();edgesPath(c,g.ed);c.strokeStyle='#fff';c.lineWidth=w+(on?7:4);c.stroke();
        c.setLineDash([w*1.6,w*1.1]);c.lineCap='butt';c.strokeStyle=col;c.lineWidth=w+(on?2:0);c.stroke();c.setLineDash([]);c.lineCap='round';
        const x=sx(g.x),y=sy(g.y),r=on?13:10;c.beginPath();c.arc(x,y,r,0,7);c.fillStyle='#fff';c.fill();c.lineWidth=on?3:2;c.strokeStyle=col;c.stroke();c.fillStyle='#121212';c.font='700 '+(on?13:11)+'px '+SANS();c.textAlign='center';c.textBaseline='middle';c.fillText(String(i+1),x,y+0.5);});}
    if(route){c.beginPath();edgesPath(c,route.ed);c.strokeStyle='#fff';c.lineWidth=w+6;c.stroke();for(const e of route.ed){c.beginPath();edgesPath(c,[e]);c.strokeStyle=colRG(LS[route.k][e]);c.lineWidth=w+1;c.stroke();}
      for(const q of route.ends){c.beginPath();c.arc(sx(q[0]),sy(q[1]),7,0,7);c.fillStyle='#fff';c.fill();c.lineWidth=3.5;c.strokeStyle=scoreCol(route.ed[q===route.ends[0]?0:route.ed.length-1]);c.stroke();}
      if(route.label){const x=sx(route.ends[1][0]),y=sy(route.ends[1][1])-20;c.font='700 12px '+SANS();c.textAlign='center';c.textBaseline='middle';const tw=c.measureText(route.label).width+14;c.fillStyle='#fff';c.fillRect(x-tw/2,y-10,tw,20);c.fillStyle='#121212';c.fillText(route.label,x,y);}}
    names_(c);c.restore();}
  /* the neighbourhoods stay readable over the wash */
  function names_(c){const f='600 '+(W<560?12:14)+'px '+getComputedStyle(document.body).getPropertyValue('--serif');c.font=f;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
    for(const i of PLACED.hood.keys()){const h=HOODS[i],x=sx(h.c[0]),y=sy(h.c[1]);c.lineWidth=3.5;c.strokeStyle='rgba(251,250,247,.92)';c.strokeText(h.name,x,y);c.fillStyle='#57534e';c.fillText(h.name,x,y);}}
  /* the key of the map while a network is what it shows */
  function legend(){const{k}=lit();if(!k)return '';return '<div class="lg-a"><b>'+NET_[k].l+'</b><div class="lg-bar" style="background:linear-gradient(to left,'+[0,.2,.4,.55,.7,.85,1].map(colRG).join(',')+')"></div><div class="lg-t"><span>0</span><span>ציון הרחוב</span><span>100</span></div>'+(cardOpen()?'<span>קו מקווקו וממוספר: איפה היא נקטעת</span>':'')+'</div>';}
  /* the network on its own, as the picture at the head of its card (a phone, where the card covers the map) */
  function figure(k){const R=net(k),X=e=>[NXY[2*E[2*e]],NXY[2*E[2*e]+1],NXY[2*E[2*e+1]],NXY[2*E[2*e+1]+1]];let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let n=0;n<N;n++){const x=NXY[2*n],y=NXY[2*n+1];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
    const s=1000/(y1-y0),Wd=Math.ceil((x1-x0)*s),path=ed=>ed.map(e=>{const q=X(e);return 'M'+Math.round((q[0]-x0)*s)+' '+Math.round((y1-q[1])*s)+'L'+Math.round((q[2]-x0)*s)+' '+Math.round((y1-q[3])*s);}).join('');
    const rest=[],by=new Map();for(let e=0;e<M;e++){if(R.comp[e]<0){rest.push(e);continue;}const col=colRG(k==='transit'?0.85:Math.round(LS[k][e]*10)/10);if(!by.has(col))by.set(col,[]);by.get(col).push(e);}
    return '<figure class="st-map"><svg viewBox="0 0 '+Wd+' 1000" role="img" aria-label="'+NET_[k].l+' על פני העיר"><path d="'+path(rest)+'" stroke="#e1ded6" stroke-width="2" fill="none"/>'+[...by].map(([col,a])=>'<path d="'+path(a)+'" stroke="'+col+'" stroke-width="6" stroke-linecap="round" fill="none"/>').join('')+'</svg></figure>';}
  /* ---------- taps: what is highlighted is picked first, before a dimmed street or a neighbourhood's name ---------- */
  const edgeDist=(px,py,ed)=>{let best=-1,bd=Infinity;for(const e of ed){const a=E[2*e],b=E[2*e+1],d=segDistW(px,py,sx(NXY[2*a]),sy(NXY[2*a+1]),sx(NXY[2*b]),sy(NXY[2*b+1]));if(d<bd){bd=d;best=e;}}return{e:best,d:bd};};
  const R_=()=>isMobile()?24:14;/* a finger is wider than a pointer */
  const street=(e,tip)=>({t:'hl',i:0,e,label:[nameOf(e)||'קטע בלי שם',tip||'לחצו לכרטיס הרחוב']});
  function hit(px,py){const{k,route}=lit(),R=R_();
    if(cardOpen()){let gi=-1,gd=R+4;breaks(k).forEach((g,i)=>{const d=Math.min(Math.hypot(sx(g.x)-px,sy(g.y)-py),edgeDist(px,py,g.ed).d);if(d<gd){gd=d;gi=i;}});
      if(gi>=0)return{t:'hl',i:gi,gap:gi,label:['נתק '+(gi+1)+': '+(breaks(k)[gi].names.join(' · ')||'קטע בלי שם'),'לחצו להתמקד בו']};}
    if(route){for(const q of route.ends)if(Math.hypot(sx(q[0])-px,sy(q[1])-py)<R)return{t:'hl',i:0,keep:true,label:[route.label||'קצה המסלול','']};const o=edgeDist(px,py,route.ed);if(o.d<R)return street(o.e);}
    if(k){const net_=net(k);let best={e:-1,d:R};const x=wx(px),y=wy(py),tol=R/V.s*2;for(const comp of net_.comps){const near=comp.ed.filter(e=>Math.abs(EMX[e]-x)<tol+120&&Math.abs(EMY[e]-y)<tol+120);const o=edgeDist(px,py,near);if(o.d<best.d)best=o;}if(best.e>=0)return street(best.e);}
    const e=S.ent;if(!e)return null;
    if(e.t==='path'&&PATHS){const p=PATHS.list[e.i],L=WAYS.L;for(const w of p.w){for(let j=L.st[w];j<L.st[w+1]-2;j+=2)if(segDistW(px,py,sx(L.xy[j]),sy(L.xy[j+1]),sx(L.xy[j+2]),sy(L.xy[j+3]))<R)return{t:'hl',i:e.i,keep:true,label:[p.n,'']};}
      for(const q of p.ent)if(Math.hypot(sx(q[0])-px,sy(q[1])-py)<R)return{t:'hl',i:e.i,keep:true,label:[p.n,'כניסה']};}
    /* the card's own lines take the press first: a path of the open group, a bus line of the open stop (another stop beside it still wins) */
    if(e.t==='pgroup'){const L=WAYS.L;for(const i of PGROUPS.list[e.i].ids){const p=PATHS.list[i];for(const w of p.w)for(let j=L.st[w];j<L.st[w+1]-2;j+=2)if(segDistW(px,py,sx(L.xy[j]),sy(L.xy[j+1]),sx(L.xy[j+2]),sy(L.xy[j+3]))<R)return{t:'path',i};}}
    if(e.t==='stop'&&S.selRoutes&&!isMobile()){for(let i=0;i<NSTOP;i++)if(i!==e.i&&V.s>=0.42&&Math.hypot(sx(BUSSTOPS.xy[2*i])-px,sy(BUSSTOPS.xy[2*i+1])-py)<9)return null;
      let ri=-1,bd=10;for(const r of S.selRoutes)for(let p=RFIRST[r];p<RFIRST[r+1];p++)for(let k=RPST[p];k<RPST[p+1]-2;k+=2){const d=segDistW(px,py,sx(RXY[k]),sy(RXY[k+1]),sx(RXY[k+2]),sy(RXY[k+3]));if(d<bd){bd=d;ri=r;}}
      if(ri>=0)return{t:'hl',i:0,ri,label:['קו '+RT.routes[ri].s+' אל '+RT.routes[ri].d,'לחצו להבליט את הקו']};}
    if(e.t==='road'&&S.prof){const o=edgeDist(px,py,S.prof.edges);if(o.d<R){const n=sname(ES[o.e]);return{t:'hl',i:0,keep:true,label:[n||'הרחוב הפתוח','']};}}
    return null;}
  function tap(h){if(h.keep)return;if(h.ri!=null){const s=RT.routes[h.ri].s,b=[...document.querySelectorAll('#card .bn-l')].find(z=>+z.dataset.ri===h.ri||RT.routes[+z.dataset.ri].s===s);if(b){b.click();b.scrollIntoView({block:'nearest'});}return;}if(h.gap!=null){const b=$('#card [data-gap="'+h.gap+'"]');if(b)b.click();return;}openStreetAt(h.e);}
  /* with a highlight on the map, a tap beside it does not jump to a neighbourhood */
  const holds=()=>{const o=lit();return !!(o.k||o.route);};
  /* ---------- the card of one network: #c=strong.0 walk, .1 bike, .2 transit ---------- */
  const km=v=>v<10?v.toFixed(1):nice(Math.round(v));
  const delta=(a,b)=>Math.abs(b-a)<0.05?km(b):km(a)+' ← '+km(b);
  function altTable(){const D_=typeof SCN!=='undefined'&&SCN.data;if(!D_||!D_.connectivity_today)return'';const T=D_.connectivity_today.all,
      A=['careful','balanced','ideal'].map(a=>{const q=D_.alternatives[a];return{a,l:q.label,c:a==='balanced'?(q.city.connectivity||D_.city.connectivity).all:q.city.connectivity.all};}),
      rows=[['bike15_rail','לרכבת, 15 דק׳ באופניים'],['bike15_park','לפארק או לים, באופניים'],['bike15_centre','למוקד תעסוקה, באופניים'],['walk15_rail','לרכבת, 15 דק׳ הליכה'],['walk15_park','לפארק או לים, בהליכה'],['low_stress_main_network','על הרשת הרגועה הראשית']],
      on=a=>S.scen&&alt()===a?' on':'';
    return '<section>'+lbl('איך כל חלופה מחברת','% מהתושבים')+'<table class="stt"><tr><th></th><th>היום</th>'+A.map(q=>'<th class="'+on(q.a)+'">'+esc(q.l)+'</th>').join('')+'</tr>'+
      rows.map(([k,l])=>'<tr><td>'+l+'</td><td class="num">'+Math.round(T[k])+'</td>'+A.map(q=>'<td class="num'+on(q.a)+'">'+Math.round(q.c[k])+'</td>').join('')+'</tr>').join('')+'</table></section>';}
  function card(i){const k=KEYS[i]||'walk';i=KEYS.indexOf(k);S.ent={t:'strong',i};bump();ROUTE=null;SHOW={k,key:'strong:'+i};
    const R=net(k),T0=S.scen?net(k,true):null,br=breaks(k),Q=NET_[k];
    const v=(a,b,u)=>(T0?delta(a,b):km(b))+(u||'');
    const lead=k==='transit'?'איפה האוטובוס מגיע כל כמה דקות, ואיפה הוא חדל להגיע.':'איפה אפשר לעבור את העיר '+(k==='walk'?'ברגל':'באופניים')+' בלי לצאת מרחובות טובים, ואיפה הרצף נקטע.';
    showCard(head('הרשתות החזקות',Q.l+(S.scen?' · עם ההצעות':''))+
      '<section class="tight"><div class="stseg">'+KEYS.map((q,n)=>'<button type="button" data-stk="'+n+'" aria-pressed="'+(q===k)+'">'+{walk:'הליכה',bike:'אופניים',transit:'תח״צ'}[q]+'</button>').join('')+'</div></section>'+
      '<section class="st-lead">'+(isMobile()?figure(k):'')+'<p class="pl-lead">'+lead+'</p>'+tiles([[v(T0&&T0.km,R.km),'ק״מ ברשת',Q.rule],[v(T0&&T0.big,R.big),'ק״מ בחלק הגדול','החלק הגדול ביותר שאפשר לעבור בו בלי לצאת מהרשת'],[v(T0&&T0.n,R.n),'חלקים נפרדים','כמה שפחות חלקים, הרשת טובה יותר'],[v(T0&&T0.pop,R.pop,'%'),'מהתושבים לידה','גרים עד '+R.lim+' מ׳ הליכה מהרשת']])+'</section>'+
      '<section>'+lbl('איפה היא נקטעת','לחצו לראות')+(br.length?'<div class="srank">'+br.map((g,n)=>{const col=g.v===g.v?colRG(g.v):'#77746c';return '<button type="button" data-gap="'+n+'"><i style="background:'+col+'"></i><span>'+(n+1)+'. '+esc(g.names.join(' · ')||'קטע בלי שם')+' <small>'+fmtM(Math.max(10,Math.round(g.d/10)*10))+(k==='transit'||g.v!==g.v?'':' בציון '+Math.round(g.v*100))+' · מחבר עוד '+km(g.gain/1000)+' ק״מ</small></span></button>';}).join('')+'</div><div class="stfix"></div>':'<p class="note">אין קטעים קצרים מ-'+GAP+' מ׳ שמפרידים בין החלקים הגדולים.</p>')+'</section>'+
      altTable()+'<section class="foot">'+src(Q.rule+' תושבים: אומדן לפי אזורים סטטיסטיים 2022. '+(k==='transit'?'תדירות: GTFS של משרד התחבורה; נמדדת לרחוב ולא לקו בודד.':'אותם ציוני רחוב שבמפה, ודרכים בלי מכוניות שעוברות את הסף.'))+'</section>',
      p=>{p.querySelectorAll('[data-stk]').forEach(b=>b.onclick=()=>card(+b.dataset.stk));
        p.querySelectorAll('[data-gap]').forEach(b=>b.onclick=()=>{const n=+b.dataset.gap,g=br[n];SHOW={k,key:'strong:'+i,gap:n};p.querySelectorAll('[data-gap]').forEach(x=>x.setAttribute('aria-pressed',x===b));bump();showMap(()=>flyBB(bbOf(g.ed),220));
          const box=p.querySelector('.stfix'),nm=g.names[0];box.innerHTML=nm?'<button type="button" class="lk">מה אפשר לשפר ברחוב '+esc(nm)+'</button>':'';if(nm)box.firstChild.onclick=()=>openStreetAt(g.ed.find(e=>nameOf(e)===nm));});});
    if(!NAV.quiet&&V.s>FITS*1.3)flyBB(FIT,1);}
  const open=k=>{NAV.src='card';card(KEYS.indexOf(k));};
  /* ---------- the rows on the city card and on a neighbourhood ---------- */
  const barRow=(attr,label,v,num,tip)=>'<button type="button" '+attr+(tip?' data-tip="'+esc(tip)+'"':'')+'><span>'+label+'</span><span class="cb"><i style="width:'+Math.max(3,100*clamp(v,0,1)).toFixed(0)+'%;background:'+colRG(clamp(v,0,1))+'"></i></span><b class="num">'+num+'</b></button>';
  function cityHTML(ed){const rows=KEYS.map((k,n)=>{const R=net(k),T0=S.scen?net(k,true):null;let share=0;if(ed){let s=0,w=0;for(const e of ed){w+=EW[e];if(R.comp[e]>=0)s+=EW[e];}share=w?100*s/w:0;}
      const v=ed?share:R.pop;return barRow('data-strong="'+n+'"',NET_[k].l,v/100,Math.round(v)+'%',(ed?Math.round(share)+'% מהרחובות כאן ברשת':(T0?delta(T0.km,R.km):km(R.km))+' ק״מ · '+Math.round(R.pop)+'% מהתושבים לידה')+'. '+NET_[k].rule);}).join('');
    return '<div class="stcity">'+lbl('הרשתות החזקות',ed?'% מהרחובות כאן':'% מהתושבים לידן')+'<div class="stbars">'+rows+'</div></div>';}
  const bind=root=>{root.querySelectorAll('[data-strong]').forEach(b=>b.onclick=()=>{NAV.src='card';card(+b.dataset.strong);});};
  /* ---------- every card: how the thing is connected to what is around it ---------- */
  function where(){const e=S.ent;if(!e)return null;const at=(x,y)=>{const q=nearestNode(x,y,500);return q?{seeds:[[q.n,q.d]],pts:[[x,y]]}:null;};
    const t=e.t,i=e.i;
    if(t==='path'){const p=PATHS.list[i],seeds=[],pts=[];for(const q of p.ent){const g=q[2];if(g<0||g>=M)continue;seeds.push([E[2*g],Math.hypot(NXY[2*E[2*g]]-q[0],NXY[2*E[2*g]+1]-q[1])]);pts.push([q[0],q[1]]);}return seeds.length?{seeds,pts}:null;}
    if(t==='road'&&e.sid!=null){const ed=Array.from(streetEdges(e.sid));if(!ed.length)return null;const seeds=[];for(const g of ed)seeds.push([E[2*g],0],[E[2*g+1],0]);return{seeds,ed,pts:[[EMX[ed[0]],EMY[ed[0]]]]};}
    if(t==='seg')return{seeds:[[E[2*e.e],0],[E[2*e.e+1],0]],ed:[e.e],pts:[[EMX[e.e],EMY[e.e]]]};
    if(t==='station')return at(P.rail_future.xy[2*i],P.rail_future.xy[2*i+1]);if(t==='stop')return at(BUSSTOPS.xy[2*i],BUSSTOPS.xy[2*i+1]);
    if(t==='dest')return DEST[i]?at(DEST[i].x,DEST[i].y):null;if(t==='garden')return at(GARDENS[i].x,GARDENS[i].y);if(t==='place')return at(PLACES[i].x,PLACES[i].y);if(t==='art')return at(ARTW[i].x,ARTW[i].y);
    if(t==='point'&&S.origin)return at(S.origin.x,S.origin.y);
    return null;}
  const stn=j=>P.rail_now.n[j].split(' · ').pop().replace('ארלוזרוב','ארלוזורוב');
  let AN=null;
  function anchors(){if(AN)return AN;
    const pois=k=>{const o=P[k],out=[];for(let j=0;j<o.node.length;j++)if(o.node[j]>=0)out.push({n:o.node[j],x:o.xy[2*j],y:o.xy[2*j+1],t:o.n&&o.n[j]||'',j});return out;};
    const near=(o,t,r)=>{const q=nearestNode(o.x,o.y,r);return q?{n:q.n,x:o.x,y:o.y,t}:null;};
    return AN=[{l:'רכבת או רק״ל',L:pois('rail_now').map(q=>({...q,t:'תחנת '+stn(q.j)}))},
      {l:'פארק גדול',L:GARDENS.filter(g=>g.a>=30000).map(g=>near(g,g.n,400)).filter(Boolean)},
      {l:'מוקד תעסוקה',L:CENTRES.map(n=>{const h=hoodAt(NXY[2*n],NXY[2*n+1]);return{n,x:NXY[2*n],y:NXY[2*n+1],t:'מוקד תעסוקה'+(h?' ב'+h.name:'')};})},
      {l:'בית ספר',L:pois('school').map(q=>({...q,t:q.t||'בית ספר'}))},
      {l:'יעד מרכזי',L:DEST.map(o=>near(o,o.n,300)).filter(Boolean)}];}
  /* the weakest 100 m of a route: a connection is as good as that */
  function weakest(ed,k){let a=0,len=0,sum=0,best={v:NaN,ed:[]};const val=e=>{const v=LS[k][e];return v===v?v:0.5;};
    for(let b=0;b<ed.length;b++){len+=EW[ed[b]];sum+=val(ed[b])*EW[ed[b]];while(a<b&&len-EW[ed[a]]>=100){len-=EW[ed[a]];sum-=val(ed[a])*EW[ed[a]];a++;}
      if(len>=100||b===ed.length-1){const m=sum/len;if(!(m>=best.v))best={v:m,ed:ed.slice(a,b+1)};}}return best;}
  const verdict=(d,det,w,k)=>d>1200||det>1.7||w<0.3?['חולשה',0.15]:d<=800&&det<=1.4&&w>=(k==='bike'?0.45:0.55)?['חוזקה',0.85]:['בינוני',0.5];
  /* what pulls the weak stretch down: the component of the lens with the lowest mean along it (only those that weigh something) */
  function why(ed,k){let low=0.6,name='';for(const c of lensComps(k)){if(c.w<9||!CF[c.k])continue;let s=0,n=0;for(const e of ed){const v=CF[c.k][e];if(v===v){s+=v*EW[e];n+=EW[e];}}if(n&&s/n<low){low=s/n;name=c.label;}}return name;}
  function connections(O){const k=S.lens==='bike'?'bike':'walk',T=walk_(O.seeds,3000);
    return anchors().map(A=>{let best=null,bd=Infinity;for(const q of A.L){const d=T.dist[q.n];if(d<bd){bd=d;best=q;}}
      if(!best||bd>3000)return{A,none:true};
      const ed=trace(T,best.n),n=rootOf(T,best.n),s=[NXY[2*n],NXY[2*n+1]],line=Math.hypot(best.x-s[0],best.y-s[1]),det=line>150?Math.max(1,bd/line):1,w=weakest(ed,k);
      return{A,q:best,d:bd,det,w,ed,s,vd:verdict(bd,det,w.v===w.v?w.v:1,k),k};});}
  function netRows(O){const k0=S.lens==='bike'?'bike':'walk';return KEYS.map(k=>{const R=net(k);
      if(O.ed){let s=0,w=0;for(const g of O.ed){w+=EW[g];if(R.comp[g]>=0)s+=EW[g];}const share=w?100*s/w:0;if(share>=15)return{k,txt:share>=85?'כולו ברשת':Math.round(share)+'% ברשת',v:share>=60?0.85:0.5};}
      if(!R._T){const seeds=[];for(let n=0;n<N;n++)if(R.node[n]>=0)seeds.push([n,0]);R._T=walk_(seeds,2000);}
      let bn=-1,bd=Infinity;for(const q of O.seeds){const d=R._T.dist[q[0]]+q[1];if(d<bd){bd=d;bn=q[0];}}
      if(bn<0||!isFinite(bd))return{k,txt:'יותר מ-2 ק״מ ממנה',v:0.1};
      const ed=trace(R._T,bn).reverse(),n=rootOf(R._T,bn),route=ed.length?{ed,k:k==='bike'?'bike':k0,ends:[[NXY[2*bn],NXY[2*bn+1]],[NXY[2*n],NXY[2*n+1]]],label:NET_[k].l}:null;
      return{k,txt:bd<=40?'מחובר':fmtM(Math.round(bd/10)*10)+' ממנה',v:bd<=40?0.85:bd<=R.lim?0.75:bd<=600?0.45:0.15,route};});}
  function sectionFor(O){const nets=netRows(O),con=connections(O),weak=con.filter(c=>c.vd&&c.vd[0]==='חולשה').length,strong=con.filter(c=>c.vd&&c.vd[0]==='חוזקה').length,lk=S.lens==='bike'?'אופניים':'הליכה';
    const count=(n,one,many)=>n===1?one+' אחת':n+' '+many;
    return{nets,con,html:'<section class="stcon">'+lbl('החיבור לסביבה',count(strong,'חוזקה','חוזקות')+' · '+count(weak,'חולשה','חולשות'))+'<div class="stbars">'+nets.map((r,n)=>barRow('data-stc="n'+n+'"',NET_[r.k].l,r.v,r.txt)).join('')+'</div><div class="srank">'+
      con.map((c,n)=>c.none?'<button type="button" disabled><i style="background:'+colRG(0.1)+'"></i><span>'+c.A.l+' <small>אין עד 3 ק״מ הליכה</small></span></button>':
        '<button type="button" data-stc="a'+n+'"><i style="background:'+colRG(c.vd[1])+'"></i><span>'+esc(c.q.t)+' <small>'+c.vd[0]+' · '+fmtM(Math.max(10,Math.round(c.d/10)*10))+(c.det>=1.2?' · עיקוף פי '+c.det.toFixed(1):'')+(c.w.v===c.w.v?' · הקטע החלש '+Math.round(c.w.v*100)+(c.w.v<0.55&&why(c.w.ed,c.k)?', בגלל '+why(c.w.ed,c.k):''):'')+'</small></span></button>').join('')+
      '</div><div class="stfix"></div>'+how('מסלול ההליכה הקצר ברשת הרחובות. איכות החיבור היא 100 המטרים החלשים ביותר בדרך (ציון '+lk+'). חוזקה: עד 800 מ׳, עיקוף עד פי 1.4 וקטע חלש מעל '+(S.lens==='bike'?45:55)+'. חולשה: מעל 1.2 ק״מ, עיקוף מעל פי 1.7 או קטע מתחת ל-30. '+KEYS.map(k=>NET_[k].rule).join(' '))+'</section>'};}
  function bindCon(sec,O,Z){sec.querySelectorAll('[data-stc]').forEach(b=>b.onclick=()=>{const id=b.dataset.stc,j=+id.slice(1),box=sec.querySelector('.stfix');box.innerHTML='';sec.querySelectorAll('[data-stc]').forEach(x=>x.setAttribute('aria-pressed',x===b));
      if(id[0]==='n'){const r=Z.nets[j];SHOW={k:r.k,key:entKey()};ROUTE=r.route?{...r.route,key:entKey()}:null;
        box.innerHTML='<button type="button" class="lk">לכרטיס של הרשת: '+NET_[r.k].l+'</button>';box.firstChild.onclick=()=>open(r.k);
        const p=O.pts[0];bump();showMap(()=>flyBB(r.route?bbOf(r.route.ed):[p[0]-500,p[1]-500,p[0]+500,p[1]+500],r.route?200:50));return;}
      const c=Z.con[j];SHOW=null;ROUTE={ed:c.ed,k:c.k,ends:[c.s,[c.q.x,c.q.y]],label:c.q.t,key:entKey()};bump();showMap(()=>flyBB(c.ed.length?bbOf(c.ed):[c.q.x,c.q.y,c.q.x,c.q.y],200));
      box.innerHTML=STRIP.route(c.ed,'מכאן',c.q.t);
      const g=c.w.ed.find(e=>nameOf(e));if(g!=null&&c.vd[0]!=='חוזקה'){const nm=nameOf(g);box.insertAdjacentHTML('beforeend','<p class="note">'+(c.det>1.7?'הדרך מתעקלת מאוד: מעבר חדש היה מקצר אותה. ':'')+(c.w.v<0.55?'הקטע החלש הוא ב'+esc(nm)+'.':'')+'</p><button type="button" class="lk">מה אפשר לשפר ברחוב '+esc(nm)+'</button>');box.lastElementChild.onclick=()=>openStreetAt(g);}});}
  /* appended to whatever card was just opened; a card with no place (a layer, a proposal) gets nothing */
  function attach(p){try{const O=where();if(!O||!O.seeds.length)return;const Z=sectionFor(O),d=document.createElement('div');d.innerHTML=Z.html;const sec=d.firstChild,foot=p.querySelector('section.foot');
      const early=p.querySelector('section.pf-fix, section.st-main'); /* connectivity comes right after the overview, not at the end of the story */
      if(early)early.parentNode.insertBefore(sec,early);else if(foot)foot.parentNode.insertBefore(sec,foot);else p.appendChild(sec);bindCon(sec,O,Z);if(S.ent.t==='path'){const q=document.createElement('section');q.innerHTML=lbl('איך הדרך מרגישה','לא נכנס לציון')+STRIP.path(PATHS.list[S.ent.i]);sec.parentNode.insertBefore(q,sec);}}catch(e){console.error(e);}}
  const label=i=>[NET_[KEYS[i]].l,'לחצו לכרטיס'];
  return{legend,net,walk:walk_,trace,breaks,card,open,draw,hit,tap,holds,attach,cityHTML,bind,label,KEYS,NET:NET_,connections,where};})();
/* strong: end */
