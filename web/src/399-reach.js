/* where a station or a stop is useful for (desktop; Ido, 31.12.2026: green where a short walk gets you, red where even transit does not,
   the hard cases between). One direct ride only, no changes, and no timetable: distances, so the classes say how hard, not how many minutes */
var REACH=(()=>{const card=$('#card'),COL=[colRG(.93),colRG(.8),colRG(.65),colRG(.46),colRG(.12)];
  const NAME=['עד 10 דקות ברגל','10 עד 20 דקות ברגל, או רכיבה קצרה','קו ישיר ועוד עד 5 דקות ברגל','רחוק: נסיעה ארוכה, הליכה ארוכה בסופה, או 3 עד 4 ק״מ באופניים','קשה להגיע: צריך להחליף או לנסוע ברכב'];
  let cur=null,ON=null;
  let ROF=null;const stopsOf=()=>{if(ROF)return ROF;ROF=new Map();for(let i=0;i<NSTOP;i++)for(const r of stopRoutes(i)){if(!ROF.has(r))ROF.set(r,[]);ROF.get(r).push(i);}return ROF;};
  const along=(r,x,y)=>{let best=1e18,at=0,n=0;for(let p=RFIRST[r];p<RFIRST[r+1];p++)for(let k=RPST[p];k<RPST[p+1];k+=2,n++){const d=(RXY[k]-x)**2+(RXY[k+1]-y)**2;if(d<best){best=d;at=k;}}return at;};
  const dist=(r,a,b)=>{let s=0;for(let k=a;k<b;k+=2){const d=Math.hypot(RXY[k+2]-RXY[k],RXY[k+3]-RXY[k+1]);if(d<900)s+=d;}return s;};

  function compute(x,y){const key=Math.round(x)+','+Math.round(y);if(cur&&cur.key===key)return cur;
    const nn=nearestNode(x,y,400),walk=nn?WAYTO.dist(nn.n,nn.d,1600):null;
    /* where a ride that starts here lets you off: stops further along the lines that call within 300 m, and the stations of the same rail */
    const off=new Map(),put=(px,py,far)=>{const k=Math.floor(px/400)+','+Math.floor(py/400);if(!off.has(k))off.set(k,[]);off.get(k).push([px,py,far]);};
    const rs=new Set();for(let i=0;i<NSTOP;i++)if(Math.hypot(BUSSTOPS.xy[2*i]-x,BUSSTOPS.xy[2*i+1]-y)<=300)for(const r of stopRoutes(i))rs.add(r);
    const by=stopsOf();for(const r of rs){const from=along(r,x,y);for(const i of by.get(r)||[]){const sx_=BUSSTOPS.xy[2*i],sy_=BUSSTOPS.xy[2*i+1],to=along(r,sx_,sy_);if(to>from)put(sx_,sy_,dist(r,from,to)>8000);}}
    const R=P.rail_now,N=CORE.pois.rail_now.n;for(const heavy of[true,false]){const q=N.map((n,i)=>i).filter(i=>/רכבת ישראל/.test(N[i])===heavy);
      if(q.some(i=>Math.hypot(R.xy[2*i]-x,R.xy[2*i+1]-y)<=400))for(const i of q)put(R.xy[2*i],R.xy[2*i+1],false);}
    const ride=(px,py)=>{let near=1e9,far=1e9;const gx=Math.floor(px/400),gy=Math.floor(py/400);for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)for(const o of off.get((gx+a)+','+(gy+b))||[]){const d=Math.hypot(o[0]-px,o[1]-py)*1.25;if(o[2])far=Math.min(far,d);else near=Math.min(near,d);}return[near,far];};
    const cls=new Uint8Array(M);for(let e=0;e<M;e++){const a=E[2*e],b=E[2*e+1],px=EMX[e],py=EMY[e],w=walk?Math.min(walk[a],walk[b]):1e9,d=Math.hypot(px-x,py-y)*1.3;
      let k=4;if(w<=800)k=0;else if(w<=1600||d<=2000)k=1;else{const[n,f]=ride(px,py);if(n<=400)k=2;else if(n<=900||f<=900||d<=4000)k=3;}cls[e]=k;}
    const share=[0,0,0,0,0];let all=0;for(let j=0;j<APOP.length;j++){if(!APOP[j])continue;const nd=ANODE[j],px=NXY[2*nd],py=NXY[2*nd+1],w=walk?walk[nd]:1e9,d=Math.hypot(px-x,py-y)*1.3;
      let k=4;if(w<=800)k=0;else if(w<=1600||d<=2000)k=1;else{const[n,f]=ride(px,py);if(n<=400)k=2;else if(n<=900||f<=900||d<=4000)k=3;}share[k]+=APOP[j];all+=APOP[j];}
    cur={key,x,y,cls,share:share.map(v=>v/(all||1)*100),lines:rs.size};return cur;}

  const live=()=>ON&&S.ent&&S.ent.t+':'+S.ent.i===ON;
  const leg=()=>{const l=$('#legend');if(l)l.style.visibility=live()?'hidden':'';};
  function draw(c){if(!live())return false;c.fillStyle='rgba(251,250,247,.9)';c.fillRect(0,0,W,H);const lw=clamp(V.s*9,1.7,6);
    for(const k of[4,3,2,1,0])strokeEdges(c,e=>cur.cls[e]===k,COL[k],k===4?lw*0.8:lw);
    const x=sx(cur.x),y=sy(cur.y);c.beginPath();c.arc(x,y,9,0,7);c.fillStyle='#121212';c.fill();c.lineWidth=3.5;c.strokeStyle='#fff';c.stroke();return true;}

  function section(){const t=S.ent&&S.ent.t;if(isMobile()||(t!=='station'&&t!=='stop')||card.querySelector('.rch'))return;
    const at=entXY(S.ent);if(!at)return;const key=t+':'+S.ent.i,sec=document.createElement('section');sec.className='rch';
    const paint=()=>{const open=ON===key;sec.innerHTML=lbl('לאן זה שימושי','')+'<button type="button" class="br-rest rch-go" aria-pressed="'+open+'">'+(open?'להסתיר מהמפה':'להראות על המפה')+'</button>'+
      (open?'<div class="rch-k">'+NAME.map((n,k)=>'<span><i style="background:'+COL[k]+'"></i>'+n+'<b class="num">'+Math.round(cur.share[k])+'%</b></span>').join('')+'</div><p class="src">אחוז מתושבי העיר. קו ישיר בלבד, בלי החלפות. לפי מרחקים ומסלולי הקווים, לא לפי לוח זמנים.</p>':'');
      sec.querySelector('.rch-go').onclick=()=>{if(ON===key)ON=null;else{compute(at[0],at[1]);ON=key;if(V.s>0.3){const q=fitBB([at[0]-4500,at[1]-4500,at[0]+4500,at[1]+4500],10);flyTo(q.cx,q.cy,q.s,500);}}leg();paint();bump();};};
    paint();const first=card.querySelector(':scope>section');if(first)first.after(sec);else card.append(sec);}
  new MutationObserver(()=>{if(ON&&!live()){ON=null;leg();bump();}section();}).observe(card,{childList:true});
  return{draw,compute};})();
