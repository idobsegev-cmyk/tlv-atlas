/* fix-network: begin */
/* where a proposal sits in its street and in the network around it (Ido, 24.12.2026: "why this stretch, and how does it join the network").
   For a stretch of a street it says which part of the street it is, how many buses pass there in a day, and whether the bus lane or
   bike path it adds continues one that is already there, on the same street or on a street it meets. Each such phrase is a link that
   lights the existing lane or path on the map. Nothing here is guessed: a fact the data lacks is left out */
const NETX=(()=>{
  const EDAY=GT.edge_day?dec(GT.edge_day,Uint16Array):null;
  const BUSK=/^(bus_lane|bus_paint|busgate|flex)$/,BIKEK=/^(bike_lane|contraflow|bikestreet)$/;
  const road=f=>{if(f.r)return f.r;if(!f.ed||!f.ed.length)return null;const m=f.ed[f.ed.length>>1],sid=ES[m];if(!goodName(SNAMES[sid]))return null;
    return EROAD[m]>=0?ROADS[EROAD[m]]:streetProfile(sid,m);};
  const order=r=>r._ord||(r._ord=r.edges.map((e,j)=>j).sort((i,j)=>r.pos[i]-r.pos[j]));
  function span(f,r){const set=new Set(f.ed);let a=1e9,b=-1e9;r.edges.forEach((e,j)=>{if(set.has(e)){a=Math.min(a,r.pos[j]-EW[e]/2);b=Math.max(b,r.pos[j]+EW[e]/2);}});return b>a?[Math.max(0,a),Math.min(r.len,b)]:null;}
  function at(r,p){let bj=0,bd=1e9;r.edges.forEach((e,j)=>{const d=Math.abs(r.pos[j]-p);if(d<bd){bd=d;bj=j;}});const e=r.edges[bj];return[EMX[e],EMY[e]];}
  /* the way the street runs from its start to its end: north-south or east-west, and the word for each way */
  function axis(r){const p0=at(r,0),p1=at(r,r.len),dx=p1[0]-p0[0],dy=p1[1]-p0[1],ns=Math.abs(dy)>=Math.abs(dx);
    return ns?{up:dy>=0?'צפונה':'דרומה',dn:dy>=0?'דרומה':'צפונה',hi:dy>=0?'הצפוני':'הדרומי',lo:dy>=0?'הדרומי':'הצפוני'}:{up:dx>=0?'מזרחה':'מערבה',dn:dx>=0?'מערבה':'מזרחה',hi:dx>=0?'המזרחי':'המערבי',lo:dx>=0?'המערבי':'המזרחי'};}
  /* "in the southern part of Dizengoff": only on a street long enough to have parts, and only when the stretch is not most of it */
  function part(f){const r=road(f);if(!r||r.len<600)return '';const s=span(f,r);if(!s||s[1]-s[0]>r.len*.7)return '';const mid=(s[0]+s[1])/2/r.len,A=axis(r),nm=protoDisp(ES[f.ed[f.ed.length>>1]]);
    return mid<.36?'בחלק '+A.lo+' של '+nm:mid>.64?'בחלק '+A.hi+' של '+nm:'באמצע '+nm;}
  /* the run of edges that pass `test` going on from the stretch, along the same street: [metres, edges]. A gap of up to 40 m is crossed first */
  function run(r,s,dir,test){const ix=order(r),out=[];let len=0,gap=0,on=false;const seq=dir>0?ix:ix.slice().reverse();
    for(const j of seq){const e=r.edges[j],p0=r.pos[j]-EW[e]/2,p1=r.pos[j]+EW[e]/2;if(dir>0?p0<s[1]-5:p1>s[0]+5)continue;
      if(test(e)){len+=EW[e];out.push(e);on=true;}else if(on)break;else{gap+=EW[e];if(gap>40)break;}}return[len,out];}
  /* streets that meet the stretch at its two ends and already carry the same thing there: their names and their edges near the end */
  function meets(f,r,test){const own=new Set(r.edges),cnt=new Map();for(const e of f.ed)for(const n of [E[2*e],E[2*e+1]])cnt.set(n,(cnt.get(n)||0)+1);const ends=[...cnt].filter(x=>x[1]===1).map(x=>x[0]);
    const out=new Map();for(const n of ends)for(let q=off[n];q<off[n+1];q++){const e=ade[q];if(own.has(e)||!test(e))continue;const sid=ES[e];if(!goodName(SNAMES[sid]))continue;const nm=protoDisp(sid);
      if(!out.has(nm)){/* the lane on that street near the meeting point, so the link shows it */const ed=[];for(const e2 of streetEdges(sid))if(test(e2)&&Math.hypot(EMX[e2]-NXY[2*n],EMY[e2]-NXY[2*n+1])<400)ed.push(e2);out.set(nm,ed);}}return out;}
  /* who a bus lane serves and where it takes them (Ido, 25.12, Haim Levanon: "too general"): the residential neighbourhoods within
     300 m of the stretch, by population, and the busiest bus street it meets at either end, by buses a weekday */
  function serves(f,r){const smp=f.ed.filter((e,i)=>i%Math.max(1,Math.floor(f.ed.length/24))===0),H=new Map();
    for(let e=0;e<M;e++){const h=EHOOD[e];if(h>=HOODS.length||HPOP[h]<2000||H.has(h))continue;for(const q of smp)if(Math.abs(EMX[e]-EMX[q])<300&&Math.abs(EMY[e]-EMY[q])<300&&Math.hypot(EMX[e]-EMX[q],EMY[e]-EMY[q])<300){H.set(h,HPOP[h]);break;}}
    const hs=[...H].sort((a,b)=>b[1]-a[1]).slice(0,2).map(q=>HOODS[q[0]].name).filter(n=>!/^(פארק|גן )/.test(n));
    let tr=null;if(EDAY){const own=new Set(r.edges);let mine=0;for(const e of f.ed)mine=Math.max(mine,EDAY[e]);
      const nodes=new Set();for(const e of r.edges){nodes.add(E[2*e]);nodes.add(E[2*e+1]);}const sid0=ES[f.ed[0]];for(const n of nodes){for(let q=off[n];q<off[n+1];q++){const e=ade[q];if(own.has(e)||ES[e]===sid0||!goodName(SNAMES[ES[e]]))continue;const d=EDAY[e];if(d>=300&&d>=mine*0.6&&(!tr||d>tr.d))tr={d,sid:ES[e],n};}}}
    if(!hs.length&&!tr)return '';const lk=n=>NARR.hoodLink(n,1);
    const sb=/^(bus_lane|bus_paint)$/.test(f.type)?'הנת״צ':'ההצעה';let t=hs.length?sb+' משרת'+(sb==='ההצעה'?'ת':'')+' בעיקר את מי שגרים ב'+lk(hs[0])+(hs[1]?' וב'+lk(hs[1]):''):'';
    if(tr){const ed=[];for(const e2 of streetEdges(tr.sid))if(Math.hypot(EMX[e2]-NXY[2*tr.n],EMY[e2]-NXY[2*tr.n+1])<500)ed.push(e2);
      t+=(t?(sb==='ההצעה'?', ומובילה אותם אל ':', ומוביל אותם אל '):sb+(sb==='ההצעה'?' מובילה':' מוביל')+' את האוטובוסים אל ')+ML(protoDisp(tr.sid),{ed})+', ציר שעוברים בו כ-'+nice(Math.round(tr.d/50)*50)+' אוטובוסים ביום';}
    return t+'.';}
  const len=m=>m>=950?(m/1000).toFixed(1)+' ק״מ':nice(Math.round(m/10)*10)+' מ׳';
  /* the sentences, for a bus lane or a bike path */
  function text(f){if(!f||!f.ed||!f.ed.length||f.cn!=null)return '';const bus=BUSK.test(f.type),bike=BIKEK.test(f.type)||f.type==='road_diet'&&f.w&&f.w.bike;if(!bus&&!bike)return '';
    const r=road(f);if(!r)return '';const s=span(f,r);if(!s)return '';const A=axis(r);
    const test=bus?(e=>!!EBL[e]):(e=>!!EBK[e]),what=bus?'נת״צ':'שביל',it=bus?'הנת״צ':'השביל';
    const[aU,eU]=run(r,s,1,test),[aD,eD]=run(r,s,-1,test),X=meets(f,r,test),out=[];
    if(aU>=80&&aD>=80)out.push(ML('משני הצדדים כבר יש '+what+', '+len(aU)+' '+A.up+' ו-'+len(aD)+' '+A.dn,{ed:eU.concat(eD)})+', וההצעה סוגרת את הפער ביניהם.');
    else if(aU>=80||aD>=80){const[m,ed,w]=aU>=80?[aU,eU,A.up]:[aD,eD,A.dn];out.push('ההצעה ממשיכה '+ML('את ה'+what+' הקיים, שנמשך מכאן עוד '+len(m)+' '+w,{ed})+'.');}
    if(X.size){const nm=[...X.keys()].slice(0,2);out.push((out.length?'בקצה הקטע היא גם פוגשת ':'בקצה הקטע ההצעה פוגשת ')+nm.map(n=>ML('את ה'+what+' של '+n,{ed:X.get(n)})).join(' ו')+'.');}
    if(!out.length)out.push('ברחוב עצמו אין היום '+what+' שממשיך אותה, ולכן '+it+' הזה יעמוד לבד עד שיתווסף לו המשך.');
    if(bus&&EDAY){let d=0;for(const e of f.ed)d=Math.max(d,EDAY[e]);if(d>=20)out.unshift('ביום חול עוברים כאן כ-'+nice(Math.round(d/10)*10)+' אוטובוסים, בשני הכיוונים.');}
    return ' '+out.join(' ');}
  /* the sentence for the opening of a bus proposal: who it serves and where it takes them */
  function who(f){if(!f||!f.ed||!f.ed.length||f.cn!=null||!BUSK.test(f.type))return '';const r=road(f);if(!r)return '';try{return serves(f,r);}catch(e){console.error(e);return '';}}
  return{part,text,who};})();
/* fix-network: end */
