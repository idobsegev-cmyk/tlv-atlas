/* walk-view: begin */
/* the block seen from straight above, for the drawer while the map area shows the street at eye level. It is the same street record
   (WSTREET), so a tree, a stop or a wall stands in the same place in both. The start of the walk is on the right and the right-hand
   side of the street on top, as in the big illustration */
const WPLAN=(()=>{
  /* bicycle paths in a muted brick, as at eye level (street3d/src/world.js): green would compete with the score ramp. An old path is paler */
  const BIKE='#a2604f',BIKE_OLD='#c6a597';
  function draw(W,i,w,h){const b=W.blocks[i],p0=W.pos(b.s0,0),p1=W.pos(b.s1,0);let dx=p1[0]-p0[0],dy=p1[1]-p0[1];const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;
    const mx=(p0[0]+p1[0])/2,my=(p0[1]+p1[1])/2,k=clamp((w-36)/(L+8),h/96,h/44);const T=(x,y)=>[w/2-((x-mx)*dx+(y-my)*dy)*k,h/2-((x-mx)*dy-(y-my)*dx)*k],P=(s,u)=>{const q=W.pos(s,u);return T(q[0],q[1]);};
    const vis=s=>{const x=P(s,0)[0];return x>-30&&x<w+30;};let a=b.s0,z=b.s1;while(a>0&&vis(a))a-=4;while(z<W.len&&vis(z))z+=4;a=Math.max(0,a);z=Math.min(W.len,z);
    const f1=v=>v.toFixed(1),pt=q=>f1(q[0])+' '+f1(q[1]),val=(f,s)=>typeof f==='function'?f(s):f;
    const band=(s0,s1,uA,uB)=>{const n=Math.max(1,Math.ceil((s1-s0)/4));let d='';for(let q=0;q<=n;q++){const s=s0+(s1-s0)*q/n;d+=(q?'L':'M')+pt(P(s,val(uA,s)));}for(let q=n;q>=0;q--){const s=s0+(s1-s0)*q/n;d+='L'+pt(P(s,val(uB,s)));}return d+'Z';};
    const line=(s0,s1,u)=>{const n=Math.max(1,Math.ceil((s1-s0)/4));let d='';for(let q=0;q<=n;q++)d+=(q?'L':'M')+pt(P(s0+(s1-s0)*q/n,u));return d;};
    const poly=xy=>{let d='';for(let q=0;q<xy.length;q+=2)d+=(q?'L':'M')+pt(T(xy[q],xy[q+1]));return d+'Z';};
    const C=TOK.ill,D=WSTREET.chunk(W,a,z,Math.max(60,h/k/2+20));const pth=(d,fill,o)=>d?'<path d="'+d+'" fill="'+fill+'"'+(o||'')+'/>':'';let g='';
    /* private and other land in a muted tone, the public ground of the parcels over it */
    if(D.pub.length)g+='<rect width="'+w+'" height="'+h+'" fill="#d3cec0"/>'+pth(D.pub.map(o=>poly(o.xy)+o.holes.map(poly).join('')).join(''),C.side,' fill-rule="nonzero"');
    g+=pth(D.sea.concat(D.water).map(o=>poly(o.xy)).join(''),TOK.sea)+pth(D.sand.map(o=>poly(o.xy)).join(''),'#efe3c6')+pth(D.green.map(o=>poly(o.xy)).join(''),C.green);
    /* cross streets under the sidewalk line of this one */
    let r1='',r2='';for(const q of D.roads){const s0=T(q[0],q[1]),s1=T(q[2],q[3]);const d='<path d="M'+pt(s0)+'L'+pt(s1)+'" stroke-width="';if(q[5])r1+=d+f1(2.6*k)+'" stroke="'+C.walkway+'"/>';else{r1+=d+f1((q[4]+4.4)*k)+'" stroke="'+C.side+'"/>';r2+=d+f1(q[4]*k)+'" stroke="'+C.road+'"/>';}}
    g+='<g fill="none" stroke-linecap="round">'+r1+r2+'</g>';
    g+=D.bld.map(o=>'<path d="'+poly(o.xy)+'"><title>'+(o.fl===1?'מבנה של קומה אחת':'בניין של '+o.fl+' קומות')+'</title></path>').join('').replace(/^/,'<g fill="'+C.bld+'" stroke="'+C.bldEdge+'" stroke-width="1">')+'</g>';
    const oR=s=>W.at(W.oR,s),oL=s=>-W.at(W.oL,s);
    for(const q of W.blocks){const s0=Math.max(q.s0,a),s1=Math.min(q.s1,z);if(s1-s0<0.5)continue;const hw=q.rw/2;g+=pth(band(s0,s1,oL,oR),q.car?C.side:C.walkway);
      if(q.pedBike)g+=pth(band(s0,s1,-q.pedBike.w/2,q.pedBike.w/2),q.pedBike.old?BIKE_OLD:BIKE);if(!q.car)continue;
      for(const sd of [1,-1]){const o=sd>0?oR:oL;for(const[c0,c1] of W.cut[sd]){const x=Math.max(c0,s0),y=Math.min(c1,s1);if(y>x)g+=pth(band(x,y,sd*(hw-0.2),s=>sd*(Math.abs(o(s))+0.6)),C.road);}
        if(q.bk[sd]){let x=s0;const put=(x0,x1)=>{if(x1-x0>0.5)g+=pth(band(x0,x1,sd*(hw+0.35),sd*(hw+0.35+q.bk[sd].w)),q.bk[sd].old?BIKE_OLD:BIKE);};for(const[c0,c1] of W.cut[sd]){if(c1<=s0||c0>=s1)continue;put(x,Math.min(c0,s1));x=Math.max(x,c1);}put(x,s1);}}
      g+=pth(band(s0,s1,-hw,hw),C.road);
      q.st.forEach((t,j)=>{const m=(t.u0+t.u1)/2,pv=q.st[j-1];
        if(t.k==='park')g+=pth(band(s0,s1,t.u0,t.u1),'#c9c4ba');else if(t.k==='bike')g+=pth(band(s0,s1,t.u0,t.u1),BIKE);
        else if(t.k==='median'){g+=pth(band(s0,s1,t.u0,t.u1),C.green);const v=Math.min(2.6,(t.u1-t.u0)*0.3);if(t.walk)g+=pth(band(s0,s1,m-v,m+v),C.walkway);if(t.bike)g+=pth(band(s0,s1,m-(t.u1-t.u0)*0.22-1.2,m-(t.u1-t.u0)*0.22+1.2),BIKE);}
        else if(t.k==='rail'){g+=pth(band(s0,s1,t.u0,t.u1),'#c4bdb0');for(const c of [m-1.85,m+1.85])for(const e of [-0.72,0.72])g+='<path d="'+line(s0,s1,c+e)+'" fill="none" stroke="#7c776f" stroke-width="1"/>';}
        if(pv&&pv.k==='lane'&&t.k==='lane'){const bus=pv.bus!==t.bus&&pv.dir===t.dir;g+='<path d="'+line(s0,s1,t.u0)+'" fill="none" stroke="'+(bus?C.yel:'#fff')+'" stroke-width="'+(bus?1.6:1.2)+'"'+(bus?'':' stroke-dasharray="'+f1(3*k)+' '+f1(4*k)+'"')+'/>';}});
      /* which way each lane runs; a two-way path gets a pair. Nothing where it is not known */
      for(const t of q.st){if(t.nodir||t.k!=='lane'&&t.k!=='bike')continue;const m=(t.u0+t.u1)/2,w_=t.u1-t.u0,l=clamp(w_*k*1.6,9,18);
        const put=(x,u,d)=>{const c=P(x,u),n=P(x+d,u);g+=svgArrow(c[0],c[1],l,Math.atan2(n[1]-c[1],n[0]-c[0])*180/Math.PI,'#fff');};
        for(let x=Math.ceil((s0-9)/34)*34+9;x<s1-3;x+=34){if(x<s0+3)continue;if(t.k==='bike'&&t.two){put(x,m+w_*.2,1);put(x+6,m-w_*.2,-1);}else put(x,m,t.k==='lane'?t.dir:t.side||1);}}
      for(const sd of [1,-1]){const b_=q.bk[sd];if(!b_||b_.nodir)continue;const m=sd*(hw+0.35+b_.w/2),put=(x,u,d)=>{const c=P(x,u),n=P(x+d,u);g+=svgArrow(c[0],c[1],clamp(b_.w*k*1.4,8,14),Math.atan2(n[1]-c[1],n[0]-c[0])*180/Math.PI,'#fff');};
        for(let x=Math.ceil((s0-22)/46)*46+22;x<s1-3;x+=46){if(x<s0+3||WSTREET.inCut(W,sd,x,1))continue;if(b_.two){put(x,m+b_.w*.2,1);put(x+6,m-b_.w*.2,-1);}else put(x,m,sd);}}
      /* parked cars and one bus in its lane, so the strips explain themselves */
      for(const t of q.st){const m=(t.u0+t.u1)/2,sd=m>0?1:-1;if(t.k==='park')for(let x=Math.ceil(s0/5.7)*5.7+2.8;x<s1-2;x+=5.7){if((Math.round(x*7)%9)<1||WSTREET.inCut(W,sd,x,3.2)||W.zebra.some(o=>Math.abs(o.s-x)<7)||W.stops.some(o=>o.side===sd&&Math.abs(o.s-x)<10))continue;const c=P(x,m),n=P(x+1,m),an=Math.atan2(n[1]-c[1],n[0]-c[0])*180/Math.PI;g+='<rect x="'+f1(-2.1*k)+'" y="'+f1(-0.85*k)+'" width="'+f1(4.2*k)+'" height="'+f1(1.7*k)+'" rx="'+f1(0.5*k)+'" fill="#8d8a84" transform="translate('+pt(c)+') rotate('+f1(an)+')"/>';}
        if(t.k==='bike'||t.k==='lane'&&t.bus){for(let x=s0+18;x<s1-8;x+=t.k==='bike'?46:70){const c=P(x,m),sz=t.k==='bike'?Math.min(16,(t.u1-t.u0)*k*1.1):Math.min(34,11*k);g+='<use href="#'+(t.k==='bike'?'bk':'bus')+'" x="'+f1(c[0]-sz/2)+'" y="'+f1(c[1]-sz*(t.k==='bike'?0.31:0.22))+'" width="'+f1(sz)+'" height="'+f1(sz*(t.k==='bike'?0.625:0.444))+'"/>';}}}}
    g+='<path d="'+D.fence.map(q=>'M'+pt(T(q[0],q[1]))+'L'+pt(T(q[2],q[3]))).join('')+'" fill="none" stroke="#8f8a7c" stroke-width="1.2"/><path d="'+D.rail.map(q=>'M'+pt(T(q[0],q[1]))+'L'+pt(T(q[2],q[3]))).join('')+'" fill="none" stroke="#44423d" stroke-width="1.6"/>';
    g+=D.palms.map(t=>{const c=P(t.s,t.u);return treeUse(c[0],c[1],Math.max(2.4,1.8*k),t.id);}).join('');
    /* crossings: at signals, and where the aerial photo shows a zebra */
    for(const q of W.zebra){if(q.s<a||q.s>z)continue;const t=W.blockAt(q.s),hw=t.rw/2,md=t.st.find(o=>o.k==='median');for(let u=-hw+0.4;u<hw-0.4;u+=1.1){if(md&&u>md.u0-0.4&&u<md.u1)continue;g+=pth(band(q.s-1.8,q.s+1.8,u,u+0.55),'#fff');}}
    /* open businesses at street level: a dot where the licensing register puts them */
    g+='<g fill="#44423d">'+D.shops.map(q=>{const c=T(q.x,q.y);return '<circle cx="'+f1(c[0])+'" cy="'+f1(c[1])+'" r="1.8"/>';}).join('')+'</g>';
    for(const t of D.trees){const c=P(t.s,t.u);g+=treeUse(c[0],c[1],Math.max(2.4,t.d/2*k),t.id);}
    for(const q of W.stops){if(q.s<a||q.s>z)continue;const t=W.blockAt(q.s),c=P(q.s,q.side*(t.rw/2+1.4+(t.bk[q.side]?t.bk[q.side].w:0)));g+='<g><title>'+esc('תחנת אוטובוס: '+q.name)+'</title><use href="#stp" x="'+f1(c[0]-7)+'" y="'+f1(c[1]-5.6)+'" width="14" height="11.2"/></g>';}
    for(const q of W.zebra){if(q.s<a||q.s>z)continue;const t=W.blockAt(q.s),c=P(q.s,t.rw/2+1);g+='<use href="#tl" x="'+f1(c[0]-3.5)+'" y="'+f1(c[1]-8)+'" width="7" height="15"/>';}
    /* the neighbouring blocks step back */
    const xa=P(b.s0,0)[0],xz=P(b.s1,0)[0];g+='<g fill="#fff" opacity=".62">'+(b.s0>1?'<rect x="'+f1(xa)+'" y="0" width="'+f1(Math.max(0,w-xa))+'" height="'+h+'"/>':'')+(b.s1<W.len-1?'<rect x="0" y="0" width="'+f1(Math.max(0,xz))+'" height="'+h+'"/>':'')+'</g>';
    /* names of the cross streets, each on its own side */
    const seen=[];for(const j of W.J){if(!j.name||j.path||j.s<a||j.s>z)continue;const c=P(j.s,0);const y=j.side>0?14:h-7,tw=j.name.length*6.6+10;if(c[0]<tw/2||c[0]>w-tw/2||(y>20&&c[0]-tw/2<20*k+22)||seen.some(q=>q[1]===y&&Math.abs(q[0]-c[0])<(q[2]+tw)/2))continue;seen.push([c[0],y,tw]);g+='<text x="'+f1(c[0])+'" y="'+y+'" font-size="12" font-weight="600" fill="#44423d" text-anchor="middle" stroke="#fff" stroke-width="3.5" paint-order="stroke">'+esc(j.name)+'</text>';}
    /* north and scale */
    const na=Math.atan2(dx,-dy)*180/Math.PI+90,m20=20*k;
    g+='<g transform="translate(16 '+(h/2)+')"><circle r="11" fill="#fff" stroke="#dad7cf"/><path d="M0 -8 4 5 0 2.4 -4 5Z" fill="#57534e" transform="rotate('+f1(na)+')"><title>צפון</title></path></g>';
    g+='<g transform="translate(10 '+(h-10)+')"><rect x="-4" y="-16" width="'+f1(m20+8)+'" height="21" fill="#fff" opacity=".85"/><path d="M0 0H'+f1(m20)+'M0 -3V3M'+f1(m20)+' -3V3" stroke="#44423d" fill="none"/><text x="'+f1(m20/2)+'" y="-5" font-size="12" text-anchor="middle" fill="#44423d" style="direction:rtl">20 מ׳</text></g>';
    g+='<g id="wk-you" style="display:none"><path d="M0 0 50 -29A58 58 0 0 1 50 29Z" fill="#57534e" opacity=".2"/><circle r="7" fill="#57534e" stroke="#fff" stroke-width="2.5"/></g>';
    return{svg:'<svg class="wk-plan" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+esc('הבלוק '+b.b.where+' במבט מלמעלה. לחיצה מעבירה לנקודה')+'" style="direction:ltr">'+ILL_DEFS+'<rect width="'+w+'" height="'+h+'" fill="'+C.paper+'"/>'+g+'</svg>',
      /* a point of the drawing back to a place along the street */
      sAt:(px,py)=>{let bs=b.s0,bd=1e9;for(let s=a;s<=z;s+=2){const c=P(s,0),d=Math.abs(c[0]-px)+Math.abs(c[1]-py)*0.1;if(d<bd){bd=d;bs=s;}}return bs;},
      you:(x,y,hx,hy)=>{const c=T(x,y),e=T(x+hx,y+hy);return 'translate('+pt(c)+') rotate('+f1(Math.atan2(e[1]-c[1],e[0]-c[0])*180/Math.PI)+')';}};}
  return {draw};})();
/* the eye-level view over the map area. The 3D engine is its own file, loaded the first time someone goes down to the street */
const WSTAGE=(()=>{let view=null,box=null,W=null,r=null,loading=null,onMove=null,tk=0;
  const ok=()=>{if(ok.v==null){try{const c=document.createElement('canvas');ok.v=!!(window.WebGL2RenderingContext&&c.getContext('webgl2'));}catch(e){ok.v=false;}}return ok.v;};
  const calm=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  const load=()=>Promise.all([loading||(loading=new Promise((res,rej)=>{if(window.STREET3D)return res();const s=document.createElement('script');s.src='street3d.js';s.onload=()=>res();s.onerror=()=>{loading=null;rej(new Error('street3d'));};document.body.appendChild(s);})),WSTREET.load()]);
  const TIP='מהנתונים: קווי הבניינים ומספר הקומות, רוחב הרחוב, שבילי אופניים, נת״צ, חניה, עצים וגודל הצמרת, תחנות, רמזורים, עסקים פתוחים ושמות. משוער: מספר הנתיבים, לפי סוג הרחוב. חץ על נתיב מראה את כיוון הנסיעה לפי שכבת הרחובות העירונית, OpenStreetMap ו-GTFS; במקום שאין חץ הכיוון לא ידוע, והמכוניות נוסעות בכיוון להמחשה בלבד. בשדרה עם טיילת באמצע העצים מסודרים בשתי שורות, רק היכן שסקר הצמרות מראה עצים; מקומו המדויק של כל גזע משוער. מדרכה וחלקות: ייעודי הקרקע של העירייה; הגדר הנמוכה מציירת את קו המגרש, לא גדר שנמדדה. דקלים: סקר העצים העירוני. שמות על חנויות: מאגר העסקים ברישוי. מעברי חציה בלי רמזור: תצלום האוויר של אוגוסט 2022. להמחשה בלבד: המעקה מול החוף, מראה החזיתות והעצים, עמודי התאורה, הספסלים, צבע אבני השפה, פתחי הניקוז והביוב, המכוניות והאנשים. רוחב הכביש בחצייה: לפי מספר הנתיבים (OpenStreetMap, או אומדן), בהליכה של 1.2 מ׳ בשנייה. קצב המכוניות: הכמות היומית מחולקת על פני 06:00–22:00. אין נתון פתוח על זמני הרמזורים. כמות התנועה לפי כלי רכב ביום ואוטובוסים בשעה, וכמות ההולכים לפי העסקים הפתוחים. השמש עומדת במקום שבו היא נמצאת מעל תל אביב ב-21 ביוני, בשעה שבחרתם.';
  const IC={play:'<path d="M4 2.5v11l9-5.5z" fill="currentColor"/>',pause:'<path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor"/>',walk:'<g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="8.6" cy="2.6" r="1.3" fill="currentColor" stroke="none"/><path d="M8.4 5.4 7.6 9.6l2.4 2 .6 3M7.6 9.6 5.4 14.4M8.4 5.6 5.6 7v2.2M8.6 5.8l2 2.2h1.8"/></g>',bike:'<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="3.6" cy="10.6" r="2.7"/><circle cx="12.4" cy="10.6" r="2.7"/><path d="M3.6 10.6 6.4 5.6h4.4l1.6 5M6.4 5.6l1.8 5 2.6-5M5.4 4.4h2M10.8 5.6l-.6-2h1.8"/></g>',side:'<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5h11M10 2.2 13 5l-3 2.8M14 11H3M6 8.2 3 11l3 2.8"/></g>',turn:'<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 14V6.5a3.5 3.5 0 0 1 7 0V10M9.5 7.6 12 10.2l2.5-2.6"/></g>',back:'<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M1.8 3.6 6 2l4 1.6L14.2 2v10.4L10 14l-4-1.6L1.8 14zM6 2v10.4M10 3.6V14"/></g>'};
  const ic=k=>'<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">'+IC[k]+'</svg>';
  function build(){if(box)return;box=document.createElement('div');box.className='w3';box.id='w3';box.innerHTML='<div class="w3-c"></div><p class="w3-load" role="status">יורדים לרחוב…</p>'+
      '<button type="button" class="w3-back" id="w3-back" aria-label="חזרה למפה">'+ic('back')+'<span>חזרה למפה</span></button>'+
      '<div class="w3-bar" role="toolbar" aria-label="הליכה ברחוב"><button type="button" class="w3-play" id="w3-play" data-tip="רווח עוצר וממשיך, ↑ ↓ מתקדמות ונסוגות, ← → עוברות בלוק. גרירה מסתכלת סביב">'+ic('pause')+'<span></span></button>'+
      '<div class="seg2" role="group" aria-label="איך מתקדמים"><button type="button" data-m="walk" aria-label="הליכה">'+ic('walk')+'<span>הליכה</span></button><button type="button" data-m="ride" aria-label="רכיבה">'+ic('bike')+'<span>רכיבה</span></button></div>'+
      '<button type="button" id="w3-turn" aria-label="להסתובב" data-tip="להסתובב וללכת לכיוון השני">'+ic('turn')+'</button><button type="button" id="w3-side" aria-label="לצד השני" data-tip="מעבר למדרכה שממול">'+ic('side')+'</button><button type="button" id="w3-rate" aria-pressed="false" data-tip="הקצב: אמיתי, פי שלושה או פי שמונה">×1</button></div>'+
      '<label class="w3-time" data-tip="השעה ביום, ב-21 ביוני: השמש והצל זזים לפיה"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="4"/><path d="M10 1.5v2.4M10 16.1v2.4M1.5 10h2.4M16.1 10h2.4M4 4l1.7 1.7M14.3 14.3 16 16M4 16l1.7-1.7M14.3 5.7 16 4"/></svg><input type="range" id="w3-h" min="6" max="22" step="0.25" aria-label="השעה ביום"><output class="num"></output></label>'+
      '<div class="w3-fx" id="w3-fx" hidden></div><button type="button" class="w3-q" data-tip="'+esc(TIP)+'" aria-label="מה אמיתי כאן ומה להמחשה">?</button><p class="w3-cap"><span></span></p>';
    mapEl.insertBefore(box,drawerEl);
    box.querySelector('#w3-back').onclick=()=>setDrawer(false);box.querySelector('#w3-play').onclick=()=>toggle();box.querySelectorAll('.seg2 button').forEach(b=>b.onclick=()=>mode(b.dataset.m));
    box.querySelector('#w3-side').onclick=()=>{st.side=next();view&&view.side(st.side);say();};box.querySelector('#w3-turn').onclick=()=>turnBack();box.querySelector('#w3-rate').onclick=()=>{st.rate={1:3,3:8,8:1}[st.rate]||1;view&&view.rate(st.rate);say();};
    box.querySelector('#w3-h').oninput=e=>{st.hour=+e.target.value;view&&view.hour(st.hour);clock();};clock();
    box.querySelector('#w3-fx').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.a)swap(b.dataset.a==='1');else if(b.dataset.x!=null)swap(false,true);else if(b.dataset.go!=null)look();});
    if(window.ResizeObserver)new ResizeObserver(fit).observe(drawerEl);}
  const st={mode:'walk',side:1,rate:1,play:false,dir:1,hour:17};
  /* what is to happen once the picture of this moment is drawn: a change of street keeps that picture until the next one is ready */
  let thenF=null,snapEl=null,fresh=false;const then=f=>{if(!view){f();return;}thenF=f;setTimeout(()=>{if(thenF===f){thenF=null;f();}},600);};
  function snap(){try{const c=box.querySelector('.w3-c canvas'),o=document.createElement('canvas');o.width=c.width;o.height=c.height;o.getContext('2d').drawImage(c,0,0);o.className='w3-snap';if(snapEl)snapEl.remove();box.insertBefore(snapEl=o,box.querySelector('.w3-c').nextSibling);const me=o;setTimeout(()=>{if(me.isConnected)unsnap(me);},6000);}catch(e){}}
  function unsnap(o){o=o||snapEl;if(!o)return;if(o===snapEl)snapEl=null;o.classList.add('off');setTimeout(()=>o.remove(),700);}
  const hh=h=>Math.floor(h)+':'+String(Math.round((h%1)*60)).padStart(2,'0');
  function clock(){const i=box.querySelector('#w3-h');if(+i.value!==st.hour)i.value=st.hour;box.querySelector('.w3-time output').textContent=hh(st.hour);box.classList.toggle('dark',st.hour>=19.9||st.hour<6);}
  /* the sidewalks one can cross to: right, left, and the middle of a boulevard */
  const next=()=>{const L=W&&W.med?[0,1,-1]:[1,-1];return L[(L.indexOf(st.side)+1)%L.length];};
  function fit(){if(!box)return;const mob=isMobile()?116:0;box.style.bottom=(drawerOpen()?Math.max(0,drawerEl.offsetHeight-1)+mob:0)+'px';}
  function say(){if(!box)return;const p=box.querySelector('#w3-play'),v=st.mode==='ride'?['לרכוב','עצירה']:['ללכת','עצירה'];p.innerHTML=ic(st.play?'pause':'play')+'<span>'+v[st.play?1:0]+'</span>';box.querySelectorAll('.w3-bar [data-m]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.m===st.mode)));
    box.querySelector('#w3-side').hidden=st.mode==='ride';const rt=box.querySelector('#w3-rate');rt.setAttribute('aria-pressed',String(st.rate>1));rt.textContent='×'+st.rate;rt.setAttribute('aria-label','קצב פי '+st.rate);}
  /* turn around: the other way along the street, on the same sidewalk; a rider may have to change sides */
  /* riding: does the way you face run with the traffic here. Measured every few metres */
  const flow=(s,dir)=>W?WSTREET.rideAt(W.blockAt(clamp(s,0,W.len)),dir).why==='against'?-1:1:1;
  function turnBack(){if(!view)return;st.dir=-(st.dir||1);view.dir(st.dir);if(!st.play)toggle(true);say();}
  function toggle(b){if(!view)return;st.play=b==null?!st.play:b;view.play(st.play);say();}
  /* getting on the bike turns you to the way the traffic runs, when only that way is open */
  function mode(m){st.mode=m;if(view){view.mode(m);if(m==='ride'){const s=view.state().s;if(flow(s,st.dir)<0&&flow(s,-st.dir)>0)turnBack();}if(!st.play)toggle(true);}say();cap(null);}
  /* what a rider rides on, while it is not a path: it stays on the screen as long as it is so */
  const RIDE_ON={road:'אין כאן שביל. רוכבים בכביש',other:'השביל כאן הוא רק לכיוון השני. בכיוון הזה רוכבים בכביש',against:'הרחוב חד-סטרי לכיוון השני, ואסור לרכוב נגד התנועה',allowed:'חד-סטרי למכוניות. לאופניים מותר לשני הכיוונים'};
  let capT='',hint=0,note='';function cap(q){const nd=q&&W&&(b=>b.car&&!b.M.ped&&b.M.nodir)(W.blockAt(clamp(q.s,0,W.len)));if(q)note=q.ride&&RIDE_ON[q.why]?RIDE_ON[q.why]:'';const el=box&&box.querySelector('.w3-cap span');if(!el)return;if(q&&!hint)hint=performance.now()+9000;const t=q&&q.ride&&RIDE_ON[q.why]?RIDE_ON[q.why]:q&&performance.now()<hint?'גררו כדי להסתכל סביב':nd?'כיוון התנועה בקטע הזה לא ידוע':q&&q.el>=2&&q.trod>=60?'בשעה '+hh(st.hour)+', '+Math.round(q.shade/q.trod*100)+'% מהדרך עד כאן בצל':'';if(t!==capT){capT=t;el.textContent=t;el.parentNode.hidden=!t;}}
  /* ---------- a proposal on this street: today, or the street after it. The same place, the same walk ---------- */
  let fxv=null,after=false,offer=null,seen=null;const streetNow=()=>after&&fxv?fxv.W:WSTREET.build(r);
  function fxBar(){const el=box&&box.querySelector('#w3-fx');if(!el)return;const v=fxv||offer;el.hidden=!v;el.classList.toggle('ask',!fxv);if(!v){el.innerHTML='';return;}const t=esc(WORDS.act(v.f));
    el.innerHTML=fxv?'<b>'+t+'</b><div class="seg2" role="group" aria-label="הרחוב היום או אחרי השינוי"><button type="button" data-a="0" aria-pressed="'+!after+'">היום</button><button type="button" data-a="1" aria-pressed="'+after+'">אחרי</button></div><button type="button" class="fx-x" data-x aria-label="להמשיך בלי ההצעה">×</button>':'<button type="button" class="fx-go" data-go><small>כאן אפשר אחרת</small><b>'+t+'</b><span>להראות</span></button>';}
  /* from today to after and back: the picture stays until the other street is drawn */
  function swap(b,end){if(!fxv&&!b)return;const was=after;if(end){fxv=null;after=false;offer=null;}else after=b;fxBar();if(was===after||!view)return;const q=view.state(),p=q.play;then(()=>{W=streetNow();drop();EYE.extAttach(box,r,W,st.mode);mount(q.s,false);if(!p)toggle(false);if(WALK.cur)WALK.cur.W=W;});if(!end&&fxv)STROLL.tell(after?FIX.change(fxv.f):'כך הרחוב נראה היום.');}
  function look(){if(!offer)return;fxv=offer;offer=null;after=false;swap(true);}
  /* while one walks: where a proposal begins, it is offered once */
  function offers(q){if(fxv||!r)return;if(!seen||seen.r!==r)seen={r,L:FIXV.along(r,W),off:new Set()};const o=seen.L.find(z=>!seen.off.has(z.f.id)&&q.s>=z.s0-8&&q.s<=z.s1);if(o&&(!offer||offer.f!==o.f)){const v=FIXV.of(o.f);seen.off.add(o.f.id);if(v){offer={...v,till:o.s1+12,from:o.s0-20};fxBar();}}else if(offer&&(q.s>offer.till||q.s<offer.from)){offer=null;fxBar();}}
  /* o: street, place along it, called with the position on every frame; v: a proposal to show there */
  async function open(o){build();const my=++tk;onMove=o.onMove;st.mode=o.mode||'walk';r=o.r;fxv=o.v||null;after=!!fxv&&!o.now;offer=null;W=streetNow();fxBar();st.dir=o.dir||1;st.side=o.side!=null?o.side:W.med?0:st.dir;if(!STROLL.going)st.rate=1;st.play=false;thenF=null;drop();EYE.extAttach(box,r,W,st.mode);STROLL.start(box,r,st.mode);box.classList.add('on');box.classList.toggle('live',!!snapEl);mapEl.classList.add('street');fit();say();cap(null);
    try{await load();}catch(e){if(my===tk)fail();return;}if(my!==tk)return;
    /* the record again, now that the ground is known */
    {const n=streetNow();if(n!==W){W=n;EYE.extAttach(box,r,W,st.mode);if(WALK.cur)WALK.cur.W=W;}}
    /* let the drawer settle, so the first picture has its final size */
    await new Promise(q=>setTimeout(q,calm()?0:320));if(my!==tk)return;fit();mount(o.s||0,o.enter!==false&&!calm());}
  function mount(s,enter){const c=document.createElement('canvas');c.tabIndex=0;c.setAttribute('role','img');c.setAttribute('aria-label','הרחוב '+r.name+' בתלת-ממד, מגובה העיניים. גרירה מסתכלת סביב');box.querySelector('.w3-c').replaceChildren(c);
    fresh=true;try{view=STREET3D.mount(c,W,WSTREET,{s,mode:st.mode,side:st.side,dir:st.dir,enter,hour:st.hour,mobile:isMobile(),calm:calm(),fromH:150,onMove:q=>{if(fresh){fresh=false;box.classList.add('live');unsnap();}cap(q);offers(q);EYE.extMove(q);STROLL.move(q);onMove&&onMove(q);if(thenF){const f=thenF;thenF=null;const v0=view;snap();f();if(view===v0)unsnap();}},onEnd:()=>{st.play=false;then(()=>{if(!STROLL.end())say();});},onLost:lost});}catch(e){fail();return;}
    view.rate(st.rate);if(!calm()){st.play=true;view.play(true);}say();}
  function lost(){close();if(drawerOpen())WALK.render();}
  /* no engine here: from now on the drawer shows the section at eye level instead */
  function fail(){ok.v=false;lost();}
  function drop(){if(view){view.dispose();view=null;}if(box)box.querySelector('.w3-c').replaceChildren();}
  function close(){tk++;thenF=null;fxv=offer=seen=null;after=false;fxBar();drop();EYE.extDetach();STROLL.stop();W=r=null;onMove=null;if(box)box.classList.remove('on','live');mapEl.classList.remove('street');dirty=true;}
  /* the same place after the year or the street record changed */
  function refresh(){if(!r)return;if(fxv){const v=FIXV.of(fxv.f);if(!v){fxv=null;after=false;}else fxv=v;}const n=streetNow();if(n===W||!view)return;const s=view.state(),p=s.play;W=n;drop();EYE.extAttach(box,r,W,st.mode);mount(s.s,false);if(!p)toggle(false);}
  const goto=s=>{if(view)view.goto(s);};
  return {open,close,goto,toggle,refresh,ok,then,load,swap,get fx(){return fxv;},get after(){return after;},get W(){return W;},flow:(W_,s,d)=>WSTREET.rideAt(W_.blockAt(clamp(s,0,W_.len)),d).why==='against'?-1:1,get dir(){return st.dir;},get note(){return note;},get on(){return !!(box&&box.classList.contains('on'));},get view(){return view;},get r(){return r;},key:k=>view&&view.key(k),get mode(){return st.mode;}};})();
/* walk-view: end */
