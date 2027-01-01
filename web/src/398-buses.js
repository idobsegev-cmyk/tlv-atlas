/* the bus network, desktop (Ido, 31.12.2026: the bus lanes and how the lines flow matter very much; see on every axis how many buses run,
   and from every stop which lines leave and to where). One quiet map: the line's width is the buses an hour, yellow under it is a bus lane,
   a dashed line is a busy axis without one. `var`, so that a card restored from the address before this module runs finds it absent, not dead */
var BUSNET=(()=>{const bph=e=>EBUSP[e]/2,gap=e=>bph(e)>=30&&!EBL[e],INK='#2b2a27';
  const on=()=>S.mode==='bus'&&!isMobile();
  const wOf=(v,lw)=>Math.max(0.7,(0.5+Math.min(v,130)/14)*clamp(lw/2.4,0.8,2.2));
  const BANDS=[[1,6],[6,15],[15,30],[30,60],[60,100],[100,1e9]];
  function draw(c,lw){c.fillStyle='rgba(251,250,247,.82)';c.fillRect(0,0,W,H);
    for(const[a,b] of BANDS){const m=Math.min(b,(a+b)/2),w=wOf(a===100?120:m,lw);strokeEdges(c,e=>EBL[e]&&bph(e)>=a&&bph(e)<b,TOK.ill.yel,w+6);}
    c.lineCap='round';for(const[a,b] of BANDS){const w=wOf(a===100?120:(a+b)/2,lw);strokeEdges(c,e=>!gap(e)&&bph(e)>=a&&bph(e)<b,a<15?'#aaa59a':a<30?'#77746c':INK,w);}
    c.lineCap='butt';c.setLineDash([9,4]);for(const[a,b] of BANDS.slice(3))strokeEdges(c,e=>gap(e)&&bph(e)>=a&&bph(e)<b,INK,wOf(a===100?120:(a+b)/2,lw));c.setLineDash([]);c.lineCap='round';}

  /* the numbers on the map: the busiest axes by name, more of them closer up */
  let AX=null;const axes=()=>AX||(AX=streetRank(Array.from({length:M},(_,e)=>e).filter(e=>bph(e)>0),bph,300).sort((a,b)=>b.v-a.v));
  function labels(c){const list=axes(),lim=V.s<0.25?8:V.s<0.7?18:60,taken=[];let n=0;c.save();c.font='600 12px '+SANS();c.textAlign='center';c.textBaseline='middle';
    for(const o of list){if(n>=lim)break;const x=sx(EMX[o.e]),y=sy(EMY[o.e]);if(x<30||x>W-30||y<20||y>H-20)continue;const t=o.nm+' · '+Math.round(o.v),w=c.measureText(t).width+12,r=[x-w/2,y-10,x+w/2,y+10];
      if(taken.some(q=>!(r[2]<q[0]||r[0]>q[2]||r[3]<q[1]||r[1]>q[3])))continue;taken.push(r);n++;c.fillStyle='rgba(255,255,255,.95)';c.fillRect(r[0],r[1],w,20);c.fillStyle=INK;c.fillText(t,x,y+1);}
    c.restore();}

  /* the lines of one stop, on the map: each line in its width, and its end station named */
  const endOf=ri=>{const k=RPST[RFIRST[ri+1]]-2;return[RXY[k],RXY[k+1]];};
  const city=ri=>{const q=RT.routes[ri].d.split(' · '),n=(q.length>1?q[q.length-1]:q[0]).replace(/ קומה \d+.*/,'');return /^תל אביב/.test(n)&&q.length>1?q[0].replace(/ קומה \d+.*/,''):n;};
  function routes(c){const rs=S.selRoutes;if(!rs||!rs.length)return false;c.fillStyle='rgba(251,250,247,.86)';c.fillRect(0,0,W,H);
    const focus=S.routeFocus,line=(ri,col,w)=>{c.beginPath();routePath(c,ri);c.strokeStyle='#fff';c.lineWidth=w+2.5;c.stroke();c.strokeStyle=col;c.lineWidth=w;c.stroke();};
    for(const ri of rs)if(ri!==focus)line(ri,focus>=0?'#cfcabd':'#77746c',1+Math.min(RT.routes[ri].pk/2,20)/5);if(focus>=0)line(focus,INK,5);
    const taken=[],seen=new Set();c.save();c.font='600 12px '+SANS();c.textAlign='center';c.textBaseline='middle';
    for(const ri of focus>=0?[focus]:rs){const t=focus>=0?RT.routes[ri].s+' אל '+RT.routes[ri].d:city(ri);if(seen.has(t))continue;const[px,py]=endOf(ri),w=c.measureText(t).width+14,x=clamp(sx(px),w/2+4,W-w/2-4),y=clamp(sy(py),14,H-14),r=[x-w/2,y-11,x+w/2,y+11];
      if(taken.some(q=>!(r[2]<q[0]||r[0]>q[2]||r[3]<q[1]||r[1]>q[3])))continue;taken.push(r);seen.add(t);c.fillStyle=INK;c.fillRect(r[0],r[1],w,22);c.fillStyle='#fff';c.fillText(t,x,y+1);}
    c.restore();return true;}

  const stopsTop=f=>{const a=[];for(let i=0;i<NSTOP;i++)if(f(BUSSTOPS.xy[2*i],BUSSTOPS.xy[2*i+1]))a.push(i);a.sort((p,q)=>BUSSTOPS.peak[q]-BUSSTOPS.peak[p]);
    const out=[],names=new Set();for(const i of a){const n=BUSSTOPS.n[i];if(names.has(n))continue;names.add(n);out.push(i);if(out.length===6)break;}return out;};
  const axRows=l=>'<div class="srank">'+l.map(o=>'<button type="button" data-bax="'+o.e+'"><i style="background:'+(o.lane>=50?TOK.ill.yel:INK)+'"></i><span>'+esc(o.nm)+' <small>'+(o.lane>=80?'עם נת״צ':o.lane>=30?'נת״צ בחלק':'בלי נת״צ')+'</small></span><b class="num">'+Math.round(o.v)+'</b></button>').join('')+'</div>';
  function area(ed){const has=Array.from(ed).filter(e=>bph(e)>0),top=streetRank(has,bph,200).sort((a,b)=>b.v-a.v);for(const o of top)o.lane=shareE(has.filter(e=>ES[e]===o.s),e=>EBL[e]);
    const km=f=>sumE(has,f)/1000,busy=km(e=>bph(e)>=30),lane=busy?km(e=>bph(e)>=30&&EBL[e])/busy*100:0,noLane=top.filter(o=>o.v>=30&&o.lane<30).slice(0,5),hubs=stopsTop(AREA.f);
    return '<section>'+lbl('רשת האוטובוסים','')+'<p class="bn-lead">עובי הקו: כמה אוטובוסים עוברים בשעה. צהוב מתחתיו: נתיב תחבורה ציבורית. קו מקווקו: ציר עמוס בלי נתיב.</p>'+
      (busy?tiles([[Math.round(lane)+'%','מהצירים העמוסים עם נת״צ','צירים עם 30 אוטובוסים בשעה ומעלה'],[(busy*(1-lane/100)).toFixed(1),'ק״מ עמוסים בלי נת״צ','']]):'')+'</section>'+
      (top.length?'<section>'+lbl('הצירים העמוסים','אוטובוסים בשעה')+axRows(top.slice(0,6))+'</section>':'')+
      (noLane.length?'<section>'+lbl('איפה חסר נתיב','אוטובוסים בשעה')+axRows(noLane)+'</section>':'')+
      (hubs.length?'<section>'+lbl('התחנות הגדולות','לחצו: לאן יוצאים מהן')+'<div class="srank">'+hubs.map(i=>'<button type="button" data-hub="'+i+'"><i style="background:'+INK+'"></i><span>'+esc(BUSSTOPS.n[i])+'</span><b class="num">'+Math.round(BUSSTOPS.peak[i]/2)+'</b></button>').join('')+'</div></section>':'');}
  function bindArea(el){el.querySelectorAll('[data-bax]').forEach(b=>b.onclick=()=>{const e=+b.dataset.bax;flyTo(EMX[e],EMY[e],Math.max(V.s,0.8),500);NAV.src='card';segmentCard(e);});
    el.querySelectorAll('[data-hub]').forEach(b=>b.onclick=()=>{NAV.src='card';stopCard(+b.dataset.hub);});}

  function stop(i,story){const rs=sortRoutes(stopRoutes(i));S.ent={t:'stop',i};const x=BUSSTOPS.xy[2*i],y=BUSSTOPS.xy[2*i+1],G=new Map();
    for(const ri of rs){const k=city(ri);if(!G.has(k))G.set(k,[]);G.get(k).push(ri);}
    const dest=[...G].map(([k,v])=>({k,v,f:v.reduce((s,ri)=>s+RT.routes[ri].pk/2,0)})).sort((a,b)=>b.f-a.f);
    showCard(head('תחנת אוטובוס: '+BUSSTOPS.n[i],'קוד תחנה '+BUSSTOPS.code[i])+
      '<section>'+tiles([[nLines(rs),'קווים',''],[Math.round(BUSSTOPS.peak[i]/2),'אוטובוסים בשעה','ממוצע בין 7:00 ל-9:00'],[dest.length,'יעדים בלי להחליף','תחנות קצה לפי עיר או שם']])+'</section>'+
      '<section>'+lbl('לאן מגיעים מכאן','אוטובוסים בשעה')+dest.map(d=>'<div class="bn-d"><div class="bn-h"><b>'+esc(d.k)+'</b><em class="num">'+Math.round(d.f)+'</em></div><div>'+d.v.filter((ri,k)=>d.v.findIndex(o=>RT.routes[o].s===RT.routes[ri].s)===k).map(ri=>'<button type="button" class="bn-l" data-ri="'+ri+'" data-tip="'+esc('אל '+RT.routes[ri].d+' · '+Math.round(RT.routes[ri].pk/2)+' בשעה')+'">'+esc(RT.routes[ri].s)+'</button>').join('')+'</div></div>').join('')+'</section>'+
      '<section class="foot"><button type="button" class="br-rest bn-story">עוד על התחנה</button>'+svLink(x,y)+src('מקור: GTFS של משרד התחבורה, לוח הזמנים של יום שלישי 22.12.2026. מסלול כל קו לפי התוואי הנפוץ ביותר שלו.')+'</section>',
      p=>{S.selRoutes=rs.slice();S.routeFocus=-1;bump();p.querySelectorAll('.bn-l').forEach(b=>{const ri=+b.dataset.ri;let pinned=false;b.onmouseenter=()=>{S.routeFocus=ri;bump();};b.onmouseleave=()=>{if(S.routeFocus===ri&&!b.classList.contains('on')){S.routeFocus=-1;bump();}};
          b.onclick=()=>{const was=b.classList.contains('on');p.querySelectorAll('.bn-l.on').forEach(z=>z.classList.remove('on'));if(!was)b.classList.add('on');S.routeFocus=was?-1:ri;bump();};});
        p.querySelector('.bn-story').onclick=story;});
    if(!NAV.quiet&&V.s>0.35){const t=fitBB([x-3500,y-3500,x+3500,y+3500],20);flyTo(t.cx,t.cy,t.s,500);}}
  return{on,draw,labels,routes,area,bindArea,stop};})();
