/* illustration: the street drawn from above, with squares as insets */
/* ---------- the street as a drawing: a top-down strip of the whole street, along the same axis as the charts.
   Real data per 50 m: tree crowns (canopy survey 2024, by side), green areas (municipal layer, by side), bike path (side from
   its geometry), bus lane, buses per hour, bus stops (by side), rail stations, pedestrian streets, cross streets.
   Schematic: the number of lanes and the street's width (no open municipal layer), and which side the bus lane is on. ---------- */
let GBB=null,BBB=null;
function polyBB(L){const bb=new Float32Array(4*L.n);for(let i=0;i<L.n;i++){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let k=L.st[i];k<L.st[i+1];k+=2){const x=L.xy[k],y=L.xy[k+1];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}bb.set([x0,y0,x1,y1],4*i);}return bb;}
function inGreen(x,y){if(!GBB)GBB=polyBB(BL.green);const L=BL.green;for(let i=0;i<L.n;i++){if(x<GBB[4*i]||x>GBB[4*i+2]||y<GBB[4*i+1]||y>GBB[4*i+3])continue;let ins=false;const a=L.st[i],b=L.st[i+1];
  for(let k=a,j=b-2;k<b;j=k,k+=2){const xi=L.xy[k],yi=L.xy[k+1],xj=L.xy[j],yj=L.xy[j+1];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))ins=!ins;}if(ins)return true;}return false;}
function bikeOffset(cx,cy,dx,dy){if(!BBB)BBB=polyBB(BL.bike);const L=BL.bike;let bd=25,side=0;
  for(let i=0;i<L.n;i++){if(cx<BBB[4*i]-25||cx>BBB[4*i+2]+25||cy<BBB[4*i+1]-25||cy>BBB[4*i+3]+25)continue;
    for(let k=L.st[i];k<L.st[i+1]-2;k+=2){const x0=L.xy[k],y0=L.xy[k+1],x1=L.xy[k+2],y1=L.xy[k+3];const vx=x1-x0,vy=y1-y0,l2=vx*vx+vy*vy||1;const t=clamp(((cx-x0)*vx+(cy-y0)*vy)/l2,0,1);const px=x0+t*vx,py=y0+t*vy,d=Math.hypot(px-cx,py-cy);
      if(d<bd){bd=d;const cr=dx*(py-cy)-dy*(px-cx);side=Math.abs(cr)<2.5?0:(cr<0?1:-1);}}}return side;}
function illData(r){if(r._ill)return r._ill;const nb=r.bins.length,cx=new Float64Array(nb),cy=new Float64Array(nb),cn=new Uint16Array(nb),wl=new Float32Array(nb),ped=new Float32Array(nb),part=new Float32Array(nb),blv=new Float32Array(nb),bla=new Float32Array(nb),cor=Array.from({length:nb},()=>[]);
  r.edges.forEach((e,j)=>{const k=roadBin(r,j);cx[k]+=EMX[e];cy[k]+=EMY[e];cn[k]++;wl[k]+=EW[e];if(EPED[e]===1)ped[k]+=EW[e];else if(EPED[e]===2)part[k]+=EW[e];if(EWBLVD[e])blv[k]+=EW[e];if(ETYPE[e]&1)bla[k]+=EW[e];if(LCORR[e])cor[k].push(LCORR[e]);});
  const bed=Array.from({length:nb},()=>[]);r.edges.forEach((e,j)=>bed[roadBin(r,j)].push(e));
  const ok=[];for(let k=0;k<nb;k++)if(cn[k]){cx[k]/=cn[k];cy[k]/=cn[k];ok.push(k);}
  const out=new Array(nb).fill(null);const C_=CAN.cell;
  ok.forEach((k,q)=>{const p=ok[Math.max(0,q-2)],n=ok[Math.min(ok.length-1,q+2)];let dx=cx[n]-cx[p],dy=cy[n]-cy[p];
    if(p===n){const a=ok[0],b=ok[ok.length-1];dx=cx[b]-cx[a];dy=cy[b]-cy[a];if(!dx&&!dy)dx=1;}const dl=Math.hypot(dx,dy)||1;dx/=dl;dy/=dl;
    const X0=cx[k],Y0=cy[k];const trees=[];
    const gx0=Math.max(0,Math.floor((X0-40)/C_)-CAN.x0),gx1=Math.min(CAN.nx-1,Math.floor((X0+40)/C_)-CAN.x0),gy0=Math.max(0,Math.floor((Y0-40)/C_)-CAN.y0),gy1=Math.min(CAN.ny-1,Math.floor((Y0+40)/C_)-CAN.y0);
    for(let gy=gy0;gy<=gy1;gy++)for(let gx=gx0;gx<=gx1;gx++){const cid=gy*CAN.nx+gx;for(let t=CAN.start[cid];t<CAN.start[cid+1];t++){const ux=CAN.xy[2*t]-X0,uy=CAN.xy[2*t+1]-Y0;const al=ux*dx+uy*dy,pp=dx*uy-dy*ux;
      if(Math.abs(al)<=25&&Math.abs(pp)<=24)trees.push([al,pp<0?1:-1,Math.abs(pp),CAN.r[t],t]);}}
    // only street trees: between the building fronts; none in a median nobody can walk in; at most two per side per 50 m, the largest
    const cs=cor[k].sort((a,b)=>a-b),half=cs.length?Math.max(9,cs[cs.length>>1]/2-1):16,wb=blv[k]/wl[k]>0.5,ab=bla[k]/wl[k]>0.5;
    const keep={};const tr2=trees.filter(t=>t[2]<=half&&!(ab&&!wb&&t[2]<6)).sort((a,b)=>b[3]-a[3]).filter(t=>{const key=wb&&t[2]<6?0:t[1];keep[key]=(keep[key]||0)+1;return keep[key]<=2;});trees.length=0;trees.push(...tr2);
    const g=s=>{for(const al of [-15,0,15])for(const d of [15,24]){const px=X0+al*dx+s*d*dy,py=Y0+al*dy-s*d*dx;if(inGreen(px,py))return true;}return false;};
    const stops=[];for(let i=0;i<NSTOP;i++){const ux=BUSSTOPS.xy[2*i]-X0,uy=BUSSTOPS.xy[2*i+1]-Y0;if(Math.abs(ux)>40||Math.abs(uy)>40)continue;const al=ux*dx+uy*dy,pp=dx*uy-dy*ux;if(Math.abs(al)<=25&&Math.abs(pp)<=30)stops.push([al,pp<0?1:-1]);}
    const sig=[];for(let i=0;i<SIG.length/2;i++){const ux=SIG[2*i]-X0,uy=SIG[2*i+1]-Y0;if(Math.abs(ux)>45||Math.abs(uy)>45)continue;const al=ux*dx+uy*dy,pp=dx*uy-dy*ux;if(Math.abs(al)<=25&&Math.abs(pp)<=30)sig.push(al);}
    const AG=binAgg(r)[k];const bike=AG&&AG.bike?bikeOffset(X0,Y0,dx,dy):null;
    out[k]={cx:X0,cy:Y0,dx,dy,trees,gT:g(1),gB:g(-1),bike,bq:AG?AG.q:0,ow:AG?AG.ow:false,ped:ped[k]/wl[k]>0.5,part:part[k]/wl[k]>0.5,corr:cs.length?cs[cs.length>>1]:0,blvd:wb,stops,sig,flow:flowDir(bed[k],dx,dy),paths:bike!=null?SEC.pathsOf(bed[k],{dx,dy}):null};});
  // destinations and named places beside the street: drawn in its frontage, on their side
  const dests=[];const addD=(x,y,n,kind)=>{let bk=-1,bd=70;ok.forEach(k=>{const d=out[k];const dd=Math.hypot(x-d.cx,y-d.cy);if(dd<bd){bd=dd;bk=k;}});if(bk<0)return;const d=out[bk];const al=(x-d.cx)*d.dx+(y-d.cy)*d.dy,pp=d.dx*(y-d.cy)-d.dy*(x-d.cx);if(Math.abs(pp)<8)return;dests.push({k:bk,al,side:pp<0?1:-1,n,kind});};
  DEST.forEach(o=>addD(o.x,o.y,o.n,1));PLACES.forEach(o=>{if(!dests.some(q=>q.n===o.n))addD(o.x,o.y,o.n,0);});out.dests=dests;
  // squares (municipal street type כיכר) that the street touches: drawn as insets beside the strip
  const sqs=new Map();ok.forEach(k=>{const d=out[k];for(let e=0;e<M;e++){if(!(ETYPE[e]&2)||ES[e]===r.sid)continue;if(Math.abs(EMX[e]-d.cx)>60||Math.abs(EMY[e]-d.cy)>60)continue;const dd=Math.hypot(EMX[e]-d.cx,EMY[e]-d.cy);if(dd>45)continue;const q=sqs.get(ES[e]);if(!q||dd<q.dd)sqs.set(ES[e],{sid:ES[e],k,dd,e});}});
  const squares=[];for(const q of sqs.values()){const all=[];let mx=0,my=0;for(const e of streetEdges(q.sid))if((ETYPE[e]&2)&&Math.hypot(EMX[e]-EMX[q.e],EMY[e]-EMY[q.e])<500){all.push(e);mx+=EMX[e];my+=EMY[e];}
    if(all.length<3)continue;mx/=all.length;my/=all.length;let R=0;for(const e of all)R=Math.max(R,Math.hypot(EMX[e]-mx,EMY[e]-my));if(R<20)continue;const d=out[q.k];
    const v=d.dx*(my-d.cy)-d.dy*(mx-d.cx),u=(mx-d.cx)*d.dx+(my-d.cy)*d.dy;const nm=SNAMES[q.sid];squares.push({sid:q.sid,k:q.k,ed:all,cx:mx,cy:my,R:R+30,Rr:R,v,on:Math.abs(v)<=R+20,side:v<0?1:-1,u,name:/^כיכר/.test(nm)?nm:'כיכר '+nm});}
  out.squares=squares;r._ill=out;return out;}
const ILL_DEFS='<defs>'+
  [['tr0','#5f9c4f','#3f7a37','#86bf6e'],['tr1','#4f8c46','#336b30','#79b264'],['tr2','#6aa65a','#47823f','#93c87a']].map(([id,f,s,h])=>'<symbol id="'+id+'" viewBox="-12 -12 24 24" overflow="visible"><ellipse cx="2.6" cy="3.2" rx="9.5" ry="8.5" fill="#1d2a14" opacity=".16"/><g fill="'+f+'" stroke="'+s+'" stroke-width=".9"><circle cx="-3.4" cy="-2" r="5.6"/><circle cx="3" cy="-3.6" r="5.2"/><circle cx="4" cy="2.6" r="5.2"/><circle cx="-2.2" cy="4" r="5.2"/></g><circle r="5.8" fill="'+f+'"/><circle cx="-2.4" cy="-3.2" r="2.6" fill="'+h+'"/><circle cx="2" cy="-4.2" r="1.7" fill="'+h+'"/><circle cx="2.8" cy="1.4" r="1.4" fill="'+h+'" opacity=".8"/></symbol>').join('')+
  '<symbol id="bk" viewBox="0 0 16 10" overflow="visible"><g fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="3.4" cy="6.4" r="2.8"/><circle cx="12.6" cy="6.4" r="2.8"/><path d="M3.4 6.4 6.4 2.2h5.2L12.6 6.4M6.4 2.2 8.4 6.4l3.2-4.2M5.6 1h2"/></g></symbol>'+
  '<symbol id="bus" viewBox="0 0 18 8" overflow="visible"><rect width="18" height="8" rx="2" fill="#1f4fa8"/><rect x="3" y="1.6" width="11" height="4.8" rx="1" fill="#3d6fcc"/><rect x="15" y="1" width="2" height="6" rx=".8" fill="#0c1f44"/></symbol>'+
  '<symbol id="tl" viewBox="0 0 6 13" overflow="visible"><rect width="6" height="13" rx="1.6" fill="#1b1b1b"/><circle cx="3" cy="2.6" r="1.5" fill="#e5484d"/><circle cx="3" cy="6.5" r="1.5" fill="#f5b83d"/><circle cx="3" cy="10.4" r="1.5" fill="#3fb950"/></symbol>'+
  '<symbol id="stp" viewBox="0 0 10 8" overflow="visible"><rect width="10" height="7" rx="1.2" fill="#fff" stroke="#1f4fa8" stroke-width="1.4"/><rect x="2" y="2" width="6" height="1.6" fill="#1f4fa8"/></symbol>'+
  '</defs>';
function treeUse(x,y,rr,t){return '<use href="#tr'+(t%3)+'" x="'+(x-rr).toFixed(1)+'" y="'+(y-rr).toFixed(1)+'" width="'+(2*rr).toFixed(1)+'" height="'+(2*rr).toFixed(1)+'"/>';}
function illBody(r,w,LW,iw,X,H2,BB){const D=illData(r),bins=r.bins,k1=iw/Math.max(r.len,50),bw=50*k1;
  // squares beside the strip need room above or below it
  const SQ=[];let topX=0,botX=0;for(const q of D.squares){const ks=sqScale(q,k1),dpx=q.on?2*(q.Rr+12)*ks:2*q.R*ks;let xq=X(bins[q.k][0])-q.u*k1;xq=clamp(xq,w-LW-iw+dpx/2+2,w-LW-dpx/2-2);
    if(SQ.some(o=>Math.abs(o.x-xq)<(o.d+dpx)/2+8))continue;SQ.push({...q,ks,d:dpx,x:xq});if(!q.on){if(q.side>0)topX=Math.max(topX,dpx+22);else botX=Math.max(botX,dpx+22);}}
  const o=topX;const Y={gT:24+o,sT:38+o,bT:56+o,road:66+o,mid:94+o,roadB:122+o,bB:122+o,sB:132+o,gB:150+o,end:164+o};Y.st=Y.end+14+botX;
  
  const{side:cSide,road:cRoad,green:cGreen,bike:cBike,bus:cBus,yel:cYel}=TOK.ill;
  let walk='',bkp='',ow='';let s=ILL_DEFS+'<defs><clipPath id="ilc"><rect x="'+(w-LW-iw-1)+'" y="0" width="'+(iw+2)+'" height="'+H2+'"/></clipPath></defs><g clip-path="url(#ilc)">',sw='',rd='',gr='',bk='',bkd='',bkI='',dash='',med='',yel='',dia='',tr='',bus='',stp='',zb='',tl='';
  // the carriageway, bin by bin. Lanes a direction: by OpenStreetMap where the street is tagged, otherwise the rule of laneGuess (020-data);
  // a one-way street gets its lanes in one band;
  // light rail on the street takes the middle and leaves one lane a side; a street closed to cars is paving, a partial closure paving with
  // a shared lane. The room the road does not take is sidewalk.
  const RL=binRail(r);
  // lanes a direction from the evidence, then the majority of the five pieces around, so the road does not jump every 50 m
  const VEH_=meanE(r.edges.filter(e=>EPED[e]!==1),e=>EVEH[e]*100)||0;
  const raw=bins.map((b,k)=>{const d=D[k];if(!b||!d)return 0;const pk=BB.peak[k]||0;return laneGuess(r,pk,d.corr,VEH_,d.blvd);});
  const LPD=raw.map((v,k)=>{if(!v)return 0;let a=0,c=0;for(let j=k-2;j<=k+2;j++)if(raw[j]){c++;if(raw[j]===2)a++;}return a*2>c?2:1;});
  const G=bins.map((b,k)=>{const d=D[k];if(!b||!d)return null;const rl=RL[k],rail=!!(rl&&rl.surf);
    if(d.ped)return{kind:'ped',rail};if(d.part)return{kind:'part',rail};
    let lpd=LPD[k]||1;if(rail)lpd=1;
    /* lanes from the top of the drawing down. The chainage runs leftwards, so traffic with it keeps to the top (right-hand traffic); dir 1 with the
       chainage, -1 against it, null not known. The same placing of bus lanes as in the section (150) */
    const F=d.flow,hasBus=BB.lane[k]||F.lane.f||F.lane.b;
    if(d.ow&&!d.blvd&&!rail){const lh=14,td=F.car===-1?-1:1,known=F.car===1||F.car===-1,opp=td>0?'b':'f',same=td>0?'f':'b',contra=known&&(F.lane[opp]||F.bus[opp]),withBus=hasBus&&(!contra||F.lane[same]);
      const L=[];for(let i=0;i<lpd;i++)L.push({dir:known?td:null,bus:withBus&&i===(td>0?0:lpd-1)});
      if(contra){const c={dir:-td,bus:true},j=td>0?L.length-1:0;if(L.length>1&&!L[j].bus)L[j]=c;else if(td>0)L.push(c);else L.unshift(c);}
      const n=L.length,yT=Y.mid-n*lh/2;L.forEach((q,i)=>q.y=yT+(i+.5)*lh);return{kind:'road',ow:true,known,lpd:n,lh,mH:0,yT,yB:yT+n*lh,L,rail};}
    const mH=rail||d.blvd?22:0,lh=Math.min(14,(28-mH/2)/lpd),yT=Y.mid-mH/2-lpd*lh,yB=Y.mid+mH/2+lpd*lh,known=F.car===2,sideKnown=F.lane.f||F.lane.b;
    const busT=hasBus&&F.lane.f&&!(F.lane.b&&lpd<2),busB=hasBus&&(F.lane.b||!sideKnown),L=[];
    for(let i=0;i<lpd;i++){const bs=busT&&i===0;L.push({y:yT+(i+.5)*lh,dir:known&&!(bs&&!sideKnown)?1:null,bus:bs});}
    for(let i=0;i<lpd;i++){const bs=busB&&i===lpd-1;L.push({y:Y.mid+mH/2+(i+.5)*lh,dir:known&&!(bs&&!sideKnown)?-1:null,bus:bs});}
    return{kind:'road',known,lpd,lh,mH,yT,yB,L,rail};});
  let pav='',shr='',shd='',arw='',hov='';
  bins.forEach((b,k)=>{const d=D[k],g=G[k];if(!b||!d)return;const xc=X(b[0]),x=xc-bw/2,ww=bw+0.6;
    sw+='<rect x="'+x+'" y="'+Y.sT+'" width="'+ww+'" height="'+(Y.road-Y.sT)+'"/><rect x="'+x+'" y="'+Y.bB+'" width="'+ww+'" height="'+(Y.gB-Y.bB)+'"/>';
    if(d.gT)gr+='<rect x="'+x+'" y="'+Y.gT+'" width="'+ww+'" height="'+(Y.sT-Y.gT)+'"/>';if(d.gB)gr+='<rect x="'+x+'" y="'+Y.gB+'" width="'+ww+'" height="'+(Y.end-Y.gB)+'"/>';
    if(g.kind!=='road'){pav+='<rect x="'+x+'" y="'+Y.road+'" width="'+ww+'" height="'+(Y.roadB-Y.road)+'"/>';
      if(g.kind==='part'){shr+='<rect x="'+x+'" y="'+(Y.mid-8)+'" width="'+ww+'" height="16"/>';shd+='M'+(x+ww)+' '+(Y.mid-8)+'H'+x+'M'+(x+ww)+' '+(Y.mid+8)+'H'+x;}}
    else{sw+='<rect x="'+x+'" y="'+Y.road+'" width="'+ww+'" height="'+(Y.roadB-Y.road)+'"/>';rd+='<rect x="'+x+'" y="'+g.yT.toFixed(1)+'" width="'+ww+'" height="'+(g.yB-g.yT).toFixed(1)+'"/>';
      if(d.blvd&&!g.rail){med+='<rect x="'+x+'" y="'+(Y.mid-11)+'" width="'+ww+'" height="22"/>';const mb=d.bike===0;walk+='<rect x="'+x+'" y="'+(mb?Y.mid-10:Y.mid-5)+'" width="'+ww+'" height="'+(mb?9:10)+'"/>';}
      const ln=y=>'M'+(x+ww)+' '+y.toFixed(1)+'H'+x;
      /* between lanes: dashes, and a yellow line on the inner edge of a bus lane */
      const edge=q=>q.y+(q.y<Y.mid?1:-1)*g.lh/2;
      for(let i=1;i<g.L.length;i++){const a=g.L[i-1],z=g.L[i];if(z.y-a.y>g.lh+1)continue;const y=(a.y+z.y)/2;if(!g.L.some(q=>q.bus&&Math.abs(edge(q)-y)<.5))dash+=ln(y);}
      for(const q of g.L)if(q.bus)yel+=ln(g.L.length>1?edge(q):q.y-g.lh/2);
      /* one arrow a lane every 100 px, and the words on hover */
      for(let m=Math.ceil((x-50)/100)*100+50;m<x+bw;m+=100)for(const q of g.L)if(q.dir!=null)arw+=svgArrow(m,q.y,Math.min(15,g.lh*1.5),q.dir>0?180:0,'#fff',.92);
      const t=g.ow?(g.known?'חד-סטרי':'חד-סטרי, הכיוון לא ידוע'):g.known?'דו-סטרי':'כיוון התנועה לא ידוע';
      hov+='<rect x="'+x+'" y="'+g.yT.toFixed(1)+'" width="'+ww+'" height="'+(g.yB-g.yT).toFixed(1)+'" fill="transparent"><title>'+t+(g.L.some(q=>q.bus)?' · נת״צ':'')+'</title></rect>';}
    if(d.bike!=null&&d.bike===0&&d.blvd&&!d.ped&&!(G[k]&&G[k].rail)){bk+='<rect x="'+x+'" y="'+(Y.mid+1)+'" width="'+ww+'" height="9"/>';bkd+='M'+(x+ww)+' '+(Y.mid+1.6)+'H'+x+'M'+(x+ww)+' '+(Y.mid+9.4)+'H'+x;}
    else if(d.bike!=null){const y0=d.bike<0?Y.bB:Y.bT;if(d.bq<7)bkp+='<rect x="'+x+'" y="'+y0+'" width="'+ww+'" height="10"/>';else bk+='<rect x="'+x+'" y="'+y0+'" width="'+ww+'" height="10"/>';bkd+='M'+(x+ww)+' '+(y0+.6)+'H'+x+'M'+(x+ww)+' '+(y0+9.4)+'H'+x;}
    /* a bicycle path: a pair of arrows where it serves both ways, one where it serves one, none where that is not said */
    if(d.bike!=null&&d.paths&&g.kind!=='ped'){const p=d.paths[d.bike]||d.paths[d.bike<0?-1:1]||d.paths[0];if(p&&(p.two||p.one&&d.bike!==0)){const yc=d.bike===0&&d.blvd?Y.mid+5.5:d.bike<0?Y.bB+5:Y.bT+5;
      for(let m=Math.ceil((x-110)/120)*120+110;m<x+bw;m+=120){if(p.two)arw+=svgArrow(m-7,yc-2.4,9,180,'#fff')+svgArrow(m+7,yc+2.4,9,0,'#fff');else arw+=svgArrow(m,yc,11,d.bike<0?0:180,'#fff');}}}
    const cap=bw>=34?2:1,cnt={};for(const[al,sd,pp,dm,t] of d.trees){const key=d.blvd&&pp<6?0:sd;cnt[key]=(cnt[key]||0)+1;if(cnt[key]>cap||dm<2.5)continue;const cxp=xc-al*k1,rr=clamp(dm*0.42,5,10);let yy;
      if(d.blvd&&pp<6){if(G[k]&&G[k].rail)continue;yy=Y.mid+(t%2?-11:11);}else yy=sd>0?Y.road-6:Y.roadB+6;tr+=treeUse(cxp,yy,rr,t);}
    for(const[al,sd] of d.stops){const xs=xc-al*k1;stp+='<use href="#stp" x="'+(xs-5).toFixed(1)+'" y="'+(sd>0?Y.sT+5:Y.sB+6)+'" width="10" height="8"/>';}});
  // bike symbols and bus-lane diamonds, along each continuous run
  {const run=(test,cb)=>{let a=null;bins.forEach((b,k)=>{const on=b&&D[k]&&test(k);if(on&&a==null)a=k;if((!on||k===bins.length-1)&&a!=null){const e=on?k:k-1;cb(a,e);a=null;}});};
    run(k=>D[k].bike===0&&D[k].blvd&&!D[k].ped,(a,e)=>{const x0=X(bins[a][0])+bw/2,x1=X(bins[e][0])-bw/2;for(let x=x0-24;x>x1+10;x-=120)bkI+='<use href="#bk" x="'+(x-8).toFixed(1)+'" y="'+(Y.mid+1.5)+'" width="16" height="8"/>';});
    run(k=>D[k].bike!=null&&D[k].bike>=0&&!(D[k].bike===0&&D[k].blvd),(a,e)=>{const x0=X(bins[a][0])+bw/2,x1=X(bins[e][0])-bw/2;for(let x=x0-24;x>x1+10;x-=120)bkI+='<use href="#bk" x="'+(x-8).toFixed(1)+'" y="'+(Y.bT+1)+'" width="16" height="8"/>';});
    run(k=>D[k].bike!=null&&D[k].bike<0,(a,e)=>{const x0=X(bins[a][0])+bw/2,x1=X(bins[e][0])-bw/2;for(let x=x0-24;x>x1+10;x-=120)bkI+='<use href="#bk" x="'+(x-8).toFixed(1)+'" y="'+(Y.bB+1)+'" width="16" height="8"/>';});
    run(k=>G[k]&&G[k].kind==='road'&&G[k].ow&&!G[k].known,(a,e)=>{const x0=X(bins[a][0])+bw/2,x1=X(bins[e][0])-bw/2;if(x0-x1<70)return;const g=G[a];for(let x=x0-40;x>x1+30;x-=260)ow+='<text x="'+x.toFixed(1)+'" y="'+(g.yT+g.lh/2+3.5).toFixed(1)+'" font-size="10" fill="#fff" font-weight="700" text-anchor="middle">חד-סטרי, כיוון לא ידוע</text>';});
    run(k=>G[k]&&G[k].kind==='road'&&G[k].L.some(q=>q.bus),(a,e)=>{const x0=X(bins[a][0])+bw/2,x1=X(bins[e][0])-bw/2;for(const q of G[a].L)if(q.bus)for(let x=x0-18;x>x1+6;x-=56)dia+='<path d="M'+x.toFixed(1)+' '+(q.y-4).toFixed(1)+'l6 4-6 4-6-4z"/>';});
    run(k=>G[k]&&G[k].kind!=='road',(a,e)=>{const x0=X(bins[a][0])+bw/2,x1=X(bins[e][0])-bw/2;if(x0-x1<80)return;const part=G[a].kind==='part',rail=G[a].rail;
      for(let x=x0-50;x>x1+40;x-=300)ow+='<text x="'+x.toFixed(1)+'" y="'+(rail?Y.road+11:part?Y.mid-11:Y.mid+4)+'" font-size="10.5" fill="#6b5e45" font-weight="700" text-anchor="middle">'+(part?'סגירה חלקית לרכב':'ללא רכב')+'</text>';});}
  // buses: density follows buses per hour at peak; outer lanes, or the bus lane where there is one
  {let acc=0.5,alt=0;bins.forEach((b,k)=>{const d=D[k],g=G[k];if(!b||!d||!g||g.kind!=='road')return;const pk=BB.peak[k];if(pk<1)return;acc+=bw/clamp(1500/pk,20,400);
    /* for each way the buses go: its bus lane, else its outer lane */
    const ways=[];for(const dir of [...new Set(g.L.map(q=>q.dir))]){const same=g.L.filter(q=>q.dir===dir);ways.push(same.find(q=>q.bus)||(dir===-1?same[same.length-1]:same[0]));}
    while(acc>=1){acc-=1;let xb=X(b[0])+bw/2-acc*bw-9;const am=Math.round((xb+9-50)/100)*100+50;/* a bus never covers a lane's arrow */if(Math.abs(xb+9-am)<19)xb=am+(xb+9<am?-28:10);const q=ways[alt++%ways.length],left=(q.dir!=null?q.dir:q.y<Y.mid?1:-1)>0;bus+='<use href="#bus" x="'+(left?-xb-18:xb).toFixed(1)+'" y="'+(q.y-4).toFixed(1)+'" width="18" height="8"'+(left?' transform="scale(-1 1)"':'')+'/>';}});}
  // junctions: the side street across the strip, crosswalks over the main road, traffic lights where the municipal layer has a signal
  const jx=[];const sigAt=p=>{for(let k=Math.max(0,Math.floor(p/50)-1);k<=Math.min(bins.length-1,Math.floor(p/50)+1);k++){const d=D[k];if(!d||!bins[k])continue;for(const al of d.sig)if(Math.abs(bins[k][0]+25+al-p)<=35)return true;}return false;};
  const gAt=x=>{let bk=-1,bd=1e9;bins.forEach((b,k)=>{if(!b)return;const dd=Math.abs(X(b[0])-x);if(dd<bd){bd=dd;bk=k;}});return bk>=0?G[bk]:null;};
  const zebra=x=>{const g=gAt(x);if(!g||g.kind!=='road')return '';let z='';for(let y=g.yT+3;y<g.yB-3;y+=6)z+='<rect x="'+(x-5)+'" y="'+y.toFixed(1)+'" width="10" height="3"/>';return z;};
  const xsRects=[];r.xs.forEach(([p,nm])=>{const x=X(p);jx.push(x);xsRects.push('<rect x="'+(x-8)+'" y="'+Y.gT+'" width="16" height="'+(Y.end-Y.gT)+'" fill="'+cRoad+'"/>');zb+=zebra(x+15)+zebra(x-15);
    if(sigAt(p))tl+='<use href="#tl" x="'+(x+10)+'" y="'+(Y.sT+2)+'" width="6" height="13"/><use href="#tl" x="'+(x-16)+'" y="'+(Y.sB+3)+'" width="6" height="13"/>';});
  // signals away from the junctions drawn above: a signalised crossing
  bins.forEach((b,k)=>{const d=D[k];if(!b||!d)return;for(const al of d.sig){const x=X(b[0])-al*k1;if(jx.some(q=>Math.abs(q-x)<26))continue;jx.push(x);zb+=zebra(x);tl+='<use href="#tl" x="'+(x+8)+'" y="'+(Y.sT+2)+'" width="6" height="13"/>';}});
  s+='<g fill="'+cGreen+'">'+gr+'</g><g fill="'+cSide+'">'+sw+'</g><g fill="'+TOK.ill.walkway+'">'+pav+'</g><g fill="#c9c3b6">'+shr+'</g><path d="'+shd+'" stroke="#fff" stroke-width="1.2" stroke-dasharray="5 4" fill="none"/><g fill="'+cRoad+'">'+rd+'</g><g fill="'+cGreen+'" stroke="#a9c79b" stroke-width=".8">'+med+'</g><g fill="'+TOK.ill.walkway+'">'+walk+'</g>'+
     '<path d="'+dash+'" stroke="#fff" stroke-width="1.4" stroke-dasharray="7 7" fill="none"/><path d="'+yel+'" stroke="'+cYel+'" stroke-width="2" fill="none"/><g fill="none" stroke="'+cYel+'" stroke-width="1.6">'+dia+'</g>'+
     '<g fill="'+cBike+'">'+bk+'</g><g fill="#eee2dc" stroke="'+cBike+'" stroke-width="1.2" stroke-dasharray="3 2">'+bkp+'</g><path d="'+bkd+'" stroke="#fff" stroke-width="1" stroke-dasharray="4 3" fill="none"/><g>'+bkI+'</g>'+arw+xsRects.join('')+'<g fill="#fff" opacity=".95">'+zb+'</g><g>'+bus+'</g>'+ow+hov+'<g>'+tr+'</g><g>'+stp+'</g><g>'+tl+'</g>';
  s+='</g>';
  // cross-street names
  const blk=SQ.filter(q=>q.on).map(q=>{const tw=q.name.length*7+12;return[q.x-Math.max(tw/2,q.d/2),q.x+Math.max(tw/2,q.d/2)];});
  {let lastX=1e9;[...r.xs].sort((a,b)=>X(b[0])-X(a[0])).forEach(([p,nm])=>{const x=X(p);const tw=nm.length*6.6+8;if(lastX-x<tw)return;if(blk.some(([a,b])=>x+tw/2>a&&x-tw/2<b))return;lastX=x;s+='<text x="'+x+'" y="'+(Y.gT-8)+'" font-size="12" fill="#44423d" text-anchor="middle">'+esc(nm)+'</text>';});}
  // 2031: light rail in the median where it runs on the street (tracks), dashed where it runs in a tunnel; new bike paths tagged
  {const run=(test,cb)=>{let a=null;bins.forEach((b,k)=>{const on=b&&D[k]&&test(k);if(on&&a==null)a=k;if((!on||k===bins.length-1)&&a!=null){const e=on?k:k-1;cb(a,e);a=null;}});};const RR=RL;let rs='',rt='';run(k=>RR[k]&&RR[k].surf,(a,e)=>{const x0=X(bins[a][0])+bw/2,x1=X(bins[e][0])-bw/2,col=LINECOL[RR[a].l];
      rs+='<rect x="'+x1.toFixed(1)+'" y="'+(Y.mid-9)+'" width="'+(x0-x1).toFixed(1)+'" height="18" fill="#cfcac0"/><path d="M'+x0.toFixed(1)+' '+(Y.mid-4)+'H'+x1.toFixed(1)+'M'+x0.toFixed(1)+' '+(Y.mid+4)+'H'+x1.toFixed(1)+'" stroke="#57534e" stroke-width="1.4"/>';
      for(let x=x0-4;x>x1;x-=7)rs+='<line x1="'+x.toFixed(1)+'" x2="'+x.toFixed(1)+'" y1="'+(Y.mid-6)+'" y2="'+(Y.mid+6)+'" stroke="#8a8478" stroke-width="1.2"/>';
      const lb='הקו ה'+RR[a].l+(RR[a].now?'':' · '+lineDate(RR[a].l,D[a].cy));
      for(let xm=(x0+x1)/2,step=Math.max(160,(x0-x1)/Math.max(1,Math.floor((x0-x1)/320)));xm>x1+40&&x0-x1>60;xm-=step){const tw=lb.length*5.6+14;rs+='<rect x="'+(xm-tw/2)+'" y="'+(Y.mid-7)+'" width="'+tw+'" height="14" rx="7" fill="'+col+'"/><text x="'+xm+'" y="'+(Y.mid+3.5)+'" font-size="10" font-weight="700" fill="#fff" text-anchor="middle">'+lb+'</text>';if(x0-x1<320)break;}});
    run(k=>RR[k]&&!RR[k].surf,(a,e)=>{const x0=X(bins[a][0])+bw/2,x1=X(bins[e][0])-bw/2,col=LINECOL[RR[a].l];rt+='<path d="M'+x0.toFixed(1)+' '+Y.mid+'H'+x1.toFixed(1)+'" stroke="'+col+'" stroke-width="3" stroke-dasharray="6 5" opacity=".8"/>';
      if(x0-x1>90)rt+='<text x="'+((x0+x1)/2)+'" y="'+(Y.mid-6)+'" font-size="10" font-weight="700" fill="'+col+'" text-anchor="middle" stroke="#fff" stroke-width="3" paint-order="stroke">הקו ה'+RR[a].l+' במנהרה'+(RR[a].now?'':' · '+lineDate(RR[a].l,D[a].cy))+'</text>';});
    s+=rs+rt;}
  if(S.future){const run=(test,cb)=>{let a=null;bins.forEach((b,k)=>{const on=b&&D[k]&&test(k);if(on&&a==null)a=k;if((!on||k===bins.length-1)&&a!=null){const e=on?k:k-1;cb(a,e);a=null;}});};
    const AG=binAgg(r);let nt='';run(k=>AG[k]&&AG[k].nw,(a,e)=>{const x0=X(bins[a][0])+bw/2,x1=X(bins[e][0])-bw/2;if(x0-x1<40)return;const d=D[a];const y0=d&&d.bike<0?Y.bB:Y.bT;const t='חדש · '+(AG[a].nw===1?'בביצוע':AG[a].nw);
      nt+='<rect x="'+((x0+x1)/2-30)+'" y="'+(y0-1)+'" width="60" height="12" rx="6" fill="'+TOK.fut+'"/><text x="'+((x0+x1)/2)+'" y="'+(y0+8)+'" font-size="9.5" font-weight="700" fill="#fff" text-anchor="middle">'+t+'</text>';});
    s+=nt;}
  // destinations and places: a marker in the frontage on their side, the name beside it
  {const used={1:[],'-1':[]};[...D.dests].sort((a,b)=>b.kind-a.kind).forEach(q=>{const b=bins[q.k];if(!b)return;const x=X(b[0])-q.al*k1;const tw=q.n.length*6.4+14;const L_=used[q.side];if(L_.some(([a,c])=>x+tw/2>a&&x-tw/2<c))return;L_.push([x-tw/2,x+tw/2]);
    const ym=q.side>0?Y.gT+6:Y.end-6;const col=q.kind?'#57534e':'#8a8478';
    s+='<rect x="'+(x-6).toFixed(1)+'" y="'+(ym-5)+'" width="12" height="10" rx="2" fill="'+col+'" stroke="#fff" stroke-width="1.2"/><text x="'+(x-9).toFixed(1)+'" y="'+(ym+4)+'" font-size="12" font-weight="'+(q.kind?700:500)+'" fill="'+col+'" text-anchor="start" stroke="#fff" stroke-width="3" paint-order="stroke" direction="rtl">'+esc(q.n)+'</text>';});}
  // squares: a small plan of the real place, at its side of the street
  SQ.forEach((q,qi)=>{const d=D[q.k],rp=q.d/2,yc=q.on?Y.mid+clamp(q.v*q.ks,-16,16):q.side>0?Y.gT-4-rp:Y.end+4+rp,xc=q.x;const T=(x,y)=>{const ux=x-q.cx,uy=y-q.cy;return[xc-(ux*d.dx+uy*d.dy)*q.ks,yc+(d.dx*uy-d.dy*ux)*q.ks];};const Rw=q.on?q.Rr+12:q.R;
    let g='<defs><clipPath id="sq'+qi+'"><circle cx="'+xc.toFixed(1)+'" cy="'+yc.toFixed(1)+'" r="'+rp.toFixed(1)+'"/></clipPath></defs><circle cx="'+xc.toFixed(1)+'" cy="'+yc.toFixed(1)+'" r="'+(rp+3)+'" fill="#fff" stroke="#c9c1ae"/><g clip-path="url(#sq'+qi+')"><rect x="'+(xc-rp)+'" y="'+(yc-rp)+'" width="'+2*rp+'" height="'+2*rp+'" fill="'+TOK.ill.paper+'"/>';
    
    g+=planContent(T,q.cx,q.cy,Rw,q.ks);
    g+='</g>';const ly=q.on?Y.gT-8:q.side>0?yc-rp-6:yc+rp+16;g+='<text x="'+xc.toFixed(1)+'" y="'+ly.toFixed(1)+'" font-size="12" font-weight="700" fill="#121212" text-anchor="middle" stroke="#fff" stroke-width="3" paint-order="stroke">'+esc(q.name)+'</text>';
    if(q.on){s+=g;return;}
    s=g.replace('<circle','<line x1="'+xc.toFixed(1)+'" x2="'+xc.toFixed(1)+'" y1="'+(q.side>0?yc+rp:yc-rp).toFixed(1)+'" y2="'+(q.side>0?Y.gT:Y.end)+'" stroke="#8c8574" stroke-dasharray="2 2"/><circle')+s;});
  // rail stations
  {let lastX=1e9;[...r.st].sort((a,b)=>X(b[0])-X(a[0])).forEach(([p,nm,l])=>{const x=X(p),col=LINECOL[l]||'#121212',fut=l==='סגול'||l==='ירוק';s+='<line x1="'+x+'" x2="'+x+'" y1="'+(Y.end-2)+'" y2="'+(Y.st-6)+'" stroke="'+col+'" stroke-width="1.4"/><circle cx="'+x+'" cy="'+Y.st+'" r="6" fill="'+(fut?'#fff':col)+'" stroke="'+col+'" stroke-width="2"/>';
    const tw=nm.length*6.6+8;if(lastX-x<tw)return;lastX=x;s+='<text x="'+x+'" y="'+(Y.st+20)+'" font-size="12" fill="#44423d" text-anchor="middle">'+esc(nm)+'</text>';});}
  // side labels and legend
  s+='<text x="'+(w-8)+'" y="'+(Y.gT+12)+'" font-size="12" fill="#77746c" text-anchor="end">'+(r.dir==='ns'?'צד מזרח':'צד דרום')+'</text><text x="'+(w-8)+'" y="'+(Y.mid+4)+'" font-size="12" fill="#44423d" font-weight="600" text-anchor="end">'+esc(r.name)+'</text><text x="'+(w-8)+'" y="'+(Y.end-2)+'" font-size="12" fill="#77746c" text-anchor="end">'+(r.dir==='ns'?'צד מערב':'צד צפון')+'</text>';
  const ly=H2-22;
  const ends=r.dir==='ns'?['דרום','צפון']:['מערב','מזרח'];
  s+='<text x="'+(w-LW)+'" y="'+ly+'" font-size="12" fill="#77746c" text-anchor="end">'+ends[0]+' ←</text><text x="'+(w-LW-iw)+'" y="'+ly+'" font-size="12" fill="#77746c" text-anchor="start">← '+ends[1]+'</text>';
  return s;}
/* the key of the drawing from above, and what in it is schematic: HTML under the drawing, so it wraps at any width. The swatches use the drawing's own symbols */
function illKey(){const{green:cGreen,bike:cBike,road:cRoad,yel:cYel}=TOK.ill;
  const sw=(w,h,g)=>'<svg width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" aria-hidden="true">'+g+'</svg>';
  const K=[['עצים (חופות)',sw(14,14,treeUse(7,7,6,0))],['שטח ירוק',sw(14,14,'<rect x="1" y="2" width="12" height="10" fill="'+cGreen+'"/>')],
    ['שביל אופניים',sw(20,14,'<rect y="1.5" width="20" height="11" fill="'+cBike+'"/><use href="#bk" x="2" y="3" width="16" height="8"/>')],
    ['שביל ישן על המדרכה',sw(20,14,'<rect x=".5" y="2" width="19" height="10" fill="#eee2dc" stroke="'+cBike+'" stroke-dasharray="3 2"/>')],
    ['נת״צ',sw(18,14,'<rect y="1.5" width="18" height="11" fill="'+cRoad+'"/><path d="M9 3.5l5 3.5-5 3.5-5-3.5z" fill="none" stroke="'+cYel+'" stroke-width="1.6"/>')],
    ['אוטובוסים, לפי התדירות בשיא',sw(18,14,'<use href="#bus" x="0" y="3" width="18" height="8"/>')],['כיוון הנסיעה בנתיב',sw(18,14,'<rect y="1.5" width="18" height="11" fill="'+cRoad+'"/>'+svgArrow(9,7,14,180,'#fff'))],['תחנת אוטובוס',sw(10,14,'<use href="#stp" x="0" y="3" width="10" height="8"/>')],
    ['רמזור',sw(8,14,'<use href="#tl" x="1" y=".5" width="6" height="13"/>')]];
  return '<div class="ill-key"><ul>'+K.map(([n,i])=>'<li>'+i+'<span>'+n+'</span></li>').join('')+'</ul><p class="src">'+'איור סכמטי. בלי חץ: כיוון התנועה או הצד לא ידועים. אין שכבה פתוחה של נתיבים: שניים לכל כיוון רק כשיש 30+ אוטובוסים בשעה או רחוב רחב, אחרת אחד; רכבת קלה ברחוב, רחוב סגור לרכב וסגירה חלקית לפי השכבות העירוניות. עצים, ירוק, שבילים, רמזורים, תחנות וכיכרות במקומם.'+'</p></div>';}
function sqScale(q,k1){return q.on?Math.min(Math.max(k1,50/q.Rr),1.6,75/(q.Rr+12)):Math.min(1.1,104/(2*q.R));}
function illHeight(r){const D=illData(r);let t=0,b=0;for(const q of D.squares){if(q.on)continue;const ks=sqScale(q,0),d=2*q.R*ks;if(q.side>0)t=Math.max(t,d+22);else b=Math.max(b,d+22);}return 250+t+b;}
/* a plan of the real place around (cx,cy): green, buildings, streets, bike paths, trees, stops, signals — T maps metres to the drawing */
function planContent(T,cx,cy,Rw,ks,thin){let h='';const{side:cSide,road:cRoad,green:cGreen,bike:cBike}=TOK.ill;
  const poly=(L,i)=>{let p='';for(let k=L.st[i];k<L.st[i+1];k+=2){const[a,b]=T(L.xy[k],L.xy[k+1]);p+=(k===L.st[i]?'M':'L')+a.toFixed(1)+' '+b.toFixed(1);}return p+'Z';};
  if(BL.sea){let sp='';for(let i=0;i<BL.sea.n;i++)sp+=poly(BL.sea,i);h+='<path d="'+sp+'" fill="'+TOK.sea+'"/>';}
    if(!GBB)GBB=polyBB(BL.green);let gp='';for(let i=0;i<BL.green.n;i++){if(GBB[4*i+2]<cx-Rw||GBB[4*i]>cx+Rw||GBB[4*i+3]<cy-Rw||GBB[4*i+1]>cy+Rw)continue;gp+=poly(BL.green,i);}h+='<path d="'+gp+'" fill="'+cGreen+'"/>';
    if(BL.water){let wp='';for(let i=0;i<BL.water.n;i++)wp+=poly(BL.water,i);h+='<path d="'+wp+'" fill="'+TOK.sea+'" fill-rule="evenodd"/>';}
    let bp='';for(let i=0;i<BL.bld.n;i++){if(Math.hypot(BLD_CX[i]-cx,BLD_CY[i]-cy)>Rw+20)continue;bp+=poly(BL.bld,i);}h+='<path d="'+bp+'" fill="'+TOK.ill.bld+'" stroke="'+TOK.ill.bldEdge+'" stroke-width=".6"/>';
    let rp1='';for(let e=0;e<M;e++){if(Math.abs(EMX[e]-cx)>Rw+40||Math.abs(EMY[e]-cy)>Rw+40)continue;const a=E[2*e],b=E[2*e+1];const[x0,y0]=T(NXY[2*a],NXY[2*a+1]),[x1,y1]=T(NXY[2*b],NXY[2*b+1]);rp1+='M'+x0.toFixed(1)+' '+y0.toFixed(1)+'L'+x1.toFixed(1)+' '+y1.toFixed(1);}
    h+='<path d="'+rp1+'" stroke="'+cSide+'" stroke-width="9" stroke-linecap="round" fill="none"/><path d="'+rp1+'" stroke="'+cRoad+'" stroke-width="5.5" stroke-linecap="round" fill="none"/>';
    if(!BBB)BBB=polyBB(BL.bike);let kp='';for(let i=0;i<BL.bike.n;i++){if(BBB[4*i+2]<cx-Rw||BBB[4*i]>cx+Rw||BBB[4*i+3]<cy-Rw||BBB[4*i+1]>cy+Rw)continue;for(let k=BL.bike.st[i];k<BL.bike.st[i+1];k+=2){const[a,b]=T(BL.bike.xy[k],BL.bike.xy[k+1]);kp+=(k===BL.bike.st[i]?'M':'L')+a.toFixed(1)+' '+b.toFixed(1);}}
    h+='<path d="'+kp+'" stroke="'+cBike+'" stroke-width="3" fill="none" stroke-linecap="round"/>';
    const C_=CAN.cell;let tq='';const gx0=Math.max(0,Math.floor((cx-Rw)/C_)-CAN.x0),gx1=Math.min(CAN.nx-1,Math.floor((cx+Rw)/C_)-CAN.x0),gy0=Math.max(0,Math.floor((cy-Rw)/C_)-CAN.y0),gy1=Math.min(CAN.ny-1,Math.floor((cy+Rw)/C_)-CAN.y0);
    for(let gy=gy0;gy<=gy1;gy++)for(let gx=gx0;gx<=gx1;gx++){const cid=gy*CAN.nx+gx;for(let t=CAN.start[cid];t<CAN.start[cid+1];t++){if(Math.hypot(CAN.xy[2*t]-cx,CAN.xy[2*t+1]-cy)>Rw||(thin&&(t%3)))continue;const[a,b]=T(CAN.xy[2*t],CAN.xy[2*t+1]);tq+=treeUse(a,b,clamp(CAN.r[t]*ks*0.55,2.6,7),t);}}
    h+=tq;for(let i=0;i<NSTOP;i++){if(Math.hypot(BUSSTOPS.xy[2*i]-cx,BUSSTOPS.xy[2*i+1]-cy)>Rw)continue;const[a,b]=T(BUSSTOPS.xy[2*i],BUSSTOPS.xy[2*i+1]);h+='<use href="#stp" x="'+(a-4).toFixed(1)+'" y="'+(b-3).toFixed(1)+'" width="8" height="6.4"/>';}
    for(let i=0;i<SIG.length/2;i++){if(Math.hypot(SIG[2*i]-cx,SIG[2*i+1]-cy)>Rw)continue;const[a,b]=T(SIG[2*i],SIG[2*i+1]);h+='<use href="#tl" x="'+(a-2.5).toFixed(1)+'" y="'+(b-5.5).toFixed(1)+'" width="5" height="11"/>';}
  return h;}
/* site illustration for a place card: north-up plan, the place in the middle */
function sitePlan(x,y,name,col){const W_=320,H_=210,Rw=170,ks=Math.min(W_,H_)/(2*Rw)*1.15,cxp=W_/2,cyp=H_/2;const T=(px,py)=>[cxp+(px-x)*ks,cyp-(py-y)*ks];
  return '<svg class="plan" viewBox="0 0 '+W_+' '+H_+'" role="img" aria-label="'+esc('איור של '+name+' והרחובות סביבו')+'">'+ILL_DEFS+'<defs><clipPath id="spc"><rect width="'+W_+'" height="'+H_+'" rx="4"/></clipPath></defs><g clip-path="url(#spc)"><rect width="'+W_+'" height="'+H_+'" fill="'+TOK.ill.paper+'"/>'+planContent(T,x,y,Rw*1.25,ks,true)+'</g>'+
    '<circle cx="'+cxp+'" cy="'+cyp+'" r="9" fill="'+col+'" stroke="#fff" stroke-width="2.5"/><text x="'+cxp+'" y="'+(cyp-15)+'" font-size="12" font-weight="700" fill="#121212" text-anchor="middle" stroke="#fff" stroke-width="3.5" paint-order="stroke">'+esc(name)+'</text>'+
    '<g transform="translate(18 24)"><path d="M0 -14 4 -2H-4z" fill="#121212"/><text y="10" font-size="10" text-anchor="middle" fill="#44423d">צפון</text></g>'+
    '<g transform="translate('+(W_-14)+' '+(H_-10)+')"><line x1="0" x2="'+(-100*ks).toFixed(1)+'" y1="0" y2="0" stroke="#44423d" stroke-width="1.5"/><text x="'+(-50*ks).toFixed(1)+'" y="-4" font-size="10" text-anchor="middle" fill="#44423d">100 מ׳</text></g></svg>';}

/* street card: score strip, clickable criteria and their map overlay */
/* ---------- one card for every street (main axis or not): score along it, the components, 3 numbers ---------- */
/* a lens row (opens the lens: map and strip switch to it, its components appear) and a component row (opens the component along the street) */
/* the score, one part at every level: the combined number and the three lenses beside it. A press on a lens colours the map by it and
   opens its components under the strip */
const LENSICO={walk:'<svg class="lx" viewBox="0 0 16 22" aria-hidden="true"><g stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><g transform="translate(8 13)"><path class="zl" d="M0 0V7"/><path class="zl b" d="M0 0V7"/></g><path d="M8 13V7.5" stroke-width="4"/></g><circle cx="8" cy="2.9" r="2.4" fill="currentColor"/></svg>',
  bike:'<svg class="lx" viewBox="0 0 30 20" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(6.5 13)"><circle r="5"/><path class="zw" d="M-5 0H5M0 -5V5" stroke-width=".9"/></g><g transform="translate(23.5 13)"><circle r="5"/><path class="zw" d="M-5 0H5M0 -5V5" stroke-width=".9"/></g><path d="M6.5 13L10 5.5H20L23.5 13H15.5L20 5M15.5 13L10 5.5L8.6 4"/></g></svg>',
  transit:'<svg class="lx" viewBox="0 0 30 20" aria-hidden="true"><g class="lxb"><rect x="1" y="2" width="28" height="13.5" rx="2.5" fill="currentColor"/><path d="M4 5h5v4.5H4zM11 5h5v4.5h-5zM18 5h5v4.5h-5zM25 5h2.6v4.5H25z" fill="var(--lxw,#fff)"/></g><circle cx="8" cy="16" r="2.4" fill="currentColor"/><circle cx="22" cy="16" r="2.4" fill="currentColor"/></svg>'};
function scoreStrip(o){const T=o.tot,n=v=>v===v?Math.round(v*100):'—';
  return '<div class="sx'+(o.sur?' sur':'')+'"><div class="sx-t" style="'+onCol(colRG(T))+'" data-tip="'+esc((o.sur?'ציון הרחובות שמסביב, מתוך 100: ממוצע הציון המשולב של הרחובות עד 5 דק׳ הליכה מכאן, לפי אורך. לא ציון של המקום עצמו.':o.park?'פארק ולא רחוב: הציון לא יורד מתחת למה שהפארק עצמו נותן, גם כשהסביבה חלשה יותר.':'ציון משולב, מתוך 100: הרחוב עצמו (במשקל שליש) ומה שמגיעים אליו ברגל (שני שלישים), ולא יותר מציון הסביבה ועוד 15. מקום שקשה לחצות מוגבל בציון שלו.')+(o.city!=null?' ממוצע העיר: '+n(o.city)+'.':''))+'"><b class="num">'+n(T)+'</b><span>'+(S.future?'2031':o.sur?'סביבה':'ציון')+(o.tot0!=null?dlt(T,o.tot0):'')+'</span></div>'+
    LENSES.map(l=>{const v=o.val(l.k),c=o.ref?o.ref(l.k):NaN,on=S.lens===l.k;return '<button type="button" class="sx-l'+(on?' on':'')+'" data-lens="'+l.k+'" aria-pressed="'+on+'" data-lx="'+l.k+'" data-tip="'+esc(l.tip+(c===c?' ממוצע העיר: '+n(c)+'.':'')+' '+(on?'לחצו לסגירה':'לחצו לצבוע לפיה את המפה ולראות ממה היא מורכבת'))+'">'+LENSICO[l.k]+'<span>'+l.short+'</span><b class="num">'+n(v)+(o.val0?dlt(v,o.val0(l.k)):'')+'</b><i class="sx-b"><i style="width:'+(v===v?Math.max(3,v*100):0).toFixed(0)+'%;background:'+colRG(v)+'"></i>'+(c===c?'<u style="right:'+(c*100).toFixed(1)+'%"></u>':'')+'</i></button>';}).join('')+'</div>'+(o.park?'<p class="note">זה פארק, לא רחוב: הציון המשולב לא יורד מתחת למה שהפארק עצמו נותן, גם כשהסביבה חלשה יותר.</p>':'');}
function compRow(c,v,txt,click,v0){return '<div class="cr sub'+(click?' click':'')+'"'+(click?' role="button" tabindex="0" data-ck="'+c.k+'"':'')+' data-tip="'+esc(c.tip)+(click?' · לחצו לפירוט לאורך הרחוב ולסימון במפה':'')+'"><span class="cn">'+c.label+(c.w?' <small class="w">'+c.w+'</small>':'')+(v0!=null?dlt(v,v0):'')+'</span><span class="cb"><i style="width:'+(v===v?Math.max(3,v*100):0).toFixed(0)+'%;background:'+(v===v?colRG(v):'#d8d3c8')+'"></i></span><span class="cv">'+txt+'</span></div>';}
function crashLine(ed){let p=0,s=0;for(const e of ed){p+=CRPED[e];s+=CRSEV[e];}if(!p)return '';
  return '<p class="note" data-tip="תאונות דרכים עם נפגעים שבהן נפגע הולך או הולכת רגל, לפי קובצי הלמ״ס '+CRYRS[0]+'–'+CRYRS[1]+'. לא נכנס לציון: תאונה תלויה גם בכמות ההולכים, ואין נתון עליה.">'+(p===1?'תאונה אחת':p+' תאונות')+' עם נפגעי רגל ב-'+LRI(CRYRS[0]+'\u2060–\u2060'+CRYRS[1])+(s?', '+(p===1?'קשה או קטלנית':s===p?'כולן קשות או קטלניות':s===1?'אחת מהן קשה או קטלנית':'מהן '+s+' קשות או קטלניות'):'')+'. סימון בלבד, לא חלק מהציון.</p>';}
function bindRows(p,r){p.querySelectorAll('.cr.click[data-ck]').forEach(el=>{const go=()=>focusComp(r,el.dataset.ck);el.onclick=go;el.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();go();}};});
  p.querySelectorAll('.sx-l').forEach(el=>el.onclick=()=>{setLens(el.dataset.lens);cardLens();if($('#panel').dataset.tab==='area')renderPanel();});}
/* ---------- one card for every street (main axis or not): the open lens along it, the three lenses, 3 numbers ---------- */
function profileCard(r){S.ent={t:'road',i:r.i,sid:r.sid};bump();const ed=r.edges,sv=binVals(r,e=>SCORE[e]);
  const tot=meanN(ed,e=>LS.score[e]),tot0=meanN(ed,e=>LST.score[e]);
  S.cfocus=null;const F=NARR.of(r),l0=S.lens?LENS[S.lens]:null;NARR.lead(F);
  const rows=l0?'<p class="lsent">'+mlHTML(NARR.lensLine(F,l0.k))+'</p>'+lensComps(l0.k).map(c=>compRow(c,meanN(ed,e=>CF[c.k][e]),streetVal(c.k,ed),true,(S.future||S.scen)?meanN(ed,e=>CFT[c.k][e]):null)).join('')+(l0.k==='walk'?crashLine(ed):''):urbanRows(ed);
  let args='';try{args=ARG.html('s'+r.sid+'/'+r.edges[0]+YK()+(S.lens||''),ARG.streetClaims(r));}catch(e){console.error(e);}
  const L=r.len;showCard(head(r.name,(r.i>=0?'ציר ראשי':LINEP.has(r.name)?'פארק':'רחוב')+' · '+fmtM(L)+(r.hoods&&r.hoods.length?' · '+esc(r.hoods.slice(0,3).join(', ')):''),colRG(tot))+
    '<section class="st-lead">'+scoreStrip({tot,tot0:S.future||S.scen?tot0:null,val:k=>meanN(ed,e=>LS[k][e]),val0:S.future||S.scen?k=>meanN(ed,e=>LST[k][e]):null,ref:k=>CITY.lens[k],city:CITY.lens.score,park:LINEP.has(r.name)})+'<div class="crs">'+rows+'</div>'+verdict(k=>meanN(ed,e=>LS[k][e]),tot,ed)+'</section>'+args+
    '<section class="st-main">'+lbl('ציון '+lensName()+' לאורך הרחוב','כל פס: 50 מ׳')+compStrip(r,sv,colScore,'ציון '+lensName()+' לאורך הרחוב')+'</section><section id="cdet" hidden></section>'+(S.future?futureStreet(r):'')+VS.ask(r)+
    '<section class="foot">'+src('מקורות: GIS עיריית תל אביב-יפו; GTFS משרד התחבורה; Open Bus; תאונות: הלמ״ס. ממוצעים לפי אורך.')+'</section>',
    p=>{bindRows(p,r);ARG.bind(p);bindStrip(p.querySelector('.st-main'),r,sv,(e,v)=>'ציון '+Math.round(v*100));});}
/* ---------- one criterion of a street, opened from its row: where along the street, what is there, marked on the map ---------- */
/* points within maxd of the street: [index, chainage] */
function nearStreet(r,n,xy,maxd){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const e of r.edges){x0=Math.min(x0,EMX[e]);x1=Math.max(x1,EMX[e]);y0=Math.min(y0,EMY[e]);y1=Math.max(y1,EMY[e]);}x0-=maxd+60;y0-=maxd+60;x1+=maxd+60;y1+=maxd+60;
  const out=[];for(let i=0;i<n;i++){const px=xy(i,0),py=xy(i,1);if(px<x0||px>x1||py<y0||py>y1)continue;let bd=maxd,bj=-1;r.edges.forEach((e,j)=>{if(Math.abs(EMX[e]-px)>maxd+80||Math.abs(EMY[e]-py)>maxd+80)return;const d=segD(px,py,e);if(d<=bd){bd=d;bj=j;}});if(bj>=0)out.push([i,r.pos[bj]]);}return out.sort((a,b)=>a[1]-b[1]);}
/* ---------- a street as a strip, 50 m to a bar: hover or arrow keys name the place and mark it on the map, a press flies there ---------- */
function binVals(r,f){const nb=r.bins.length,v=new Float32Array(nb),w=new Float32Array(nb);r.edges.forEach((e,j)=>{const q=f(e);if(q!==q)return;const k=roadBin(r,j);v[k]+=q*EW[e];w[k]+=EW[e];});for(let k=0;k<nb;k++)v[k]=w[k]?v[k]/w[k]:NaN;return v;}
function compStrip(r,vals,col,label){const nb=vals.length,w=320,h=30,ends=r.dir==='ns'?['דרום','צפון']:['מערב','מזרח'];let s='';
  for(let k=0;k<nb;k++)if(vals[k]===vals[k])s+='<rect x="'+(w-(k+1)/nb*w).toFixed(1)+'" y="3" width="'+(w/nb+0.6).toFixed(1)+'" height="'+(h-6)+'" fill="'+col(vals[k])+'"/>';
  return '<div class="stp"><svg class="strip" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" tabindex="0" role="slider" aria-label="'+esc(label)+'" aria-valuemin="0" aria-valuemax="'+(nb-1)+'" aria-valuenow="0">'+s+'<rect class="mk" x="0" y="1" width="'+(w/nb).toFixed(1)+'" height="'+(h-2)+'" visibility="hidden"/></svg><i class="stw" aria-hidden="true"></i><div class="dist-t"><span>'+ends[0]+'</span><span>'+ends[1]+'</span></div><div class="at" hidden></div></div>';}
function bindStrip(root,r,vals,say){const box=root&&root.querySelector('.stp');if(!box)return;const svg=box.querySelector('svg'),at=box.querySelector('.at'),en=box.querySelector('.dist-t'),mk=box.querySelector('.mk'),nb=vals.length;let cur=-1;
  const edgeAt=k=>{const p=k*50+25;let b=0,bd=1e9;r.pos.forEach((q,j)=>{const d=Math.abs(q-p);if(d<bd){bd=d;b=j;}});return r.edges[b];};
  const wk=box.querySelector('.stw');const show=k=>{k=clamp(k,0,nb-1);if(k===cur)return;cur=k;if(wk){wk.classList.add('to');wk.style.right=((k+.5)/nb*100).toFixed(1)+'%';}const e=edgeAt(k),t=nearXs(r,k*50+25),v=vals[k]===vals[k]?say(e,vals[k]):'לא נבדק כאן';mk.setAttribute('x',(320-(k+1)/nb*320).toFixed(1));mk.setAttribute('visibility','visible');
    at.innerHTML='<b>'+esc(t)+'</b> · '+esc(v);at.hidden=false;en.hidden=true;svg.setAttribute('aria-valuenow',k);svg.setAttribute('aria-valuetext',t+': '+v);S.cursor=E[2*e];dirty=true;};
  const off=()=>{if(cur<0)return;cur=-1;if(wk){wk.classList.remove('to');wk.style.right='';}mk.setAttribute('visibility','hidden');at.hidden=true;en.hidden=false;S.cursor=null;dirty=true;};
  const go=()=>{if(cur<0)return;const e=edgeAt(cur);flyTo(EMX[e],EMY[e],Math.max(V.s,1.4));};
  const kOf=ev=>{const b=svg.getBoundingClientRect();return Math.floor((b.right-ev.clientX)/b.width*nb);};
  svg.addEventListener('pointermove',ev=>show(kOf(ev)));svg.addEventListener('pointerleave',ev=>{if(ev.pointerType==='mouse')off();});svg.addEventListener('blur',off);
  svg.addEventListener('click',ev=>{show(kOf(ev));go();});
  svg.addEventListener('keydown',ev=>{const d={ArrowLeft:1,ArrowRight:-1}[ev.key];if(d){ev.preventDefault();ev.stopPropagation();show(cur<0?0:cur+d);}else if(ev.key==='Enter'){ev.preventDefault();ev.stopPropagation();go();}});}
const nearXs=(r,p)=>{let a=null,b=null;for(const x of r.xs){if(x[0]<=p)a=x;else if(!b)b=x;}if(a&&b&&a[1]!==b[1])return 'בין '+a[1]+' '+toSt(b[1]);const c=a||b;return c?'ליד '+c[1]:Math.round(p)+' מ׳ מתחילת הרחוב';};
function bestWorst(r,vals){const w=[];for(let k=0;k<vals.length;k++){const a=vals[k],b=k+1<vals.length?vals[k+1]:NaN;const v=isNaN(a)?b:isNaN(b)?a:(a+b)/2;w.push(v);}let bi=-1,wi=-1;w.forEach((v,k)=>{if(isNaN(v))return;if(bi<0||v>w[bi])bi=k;if(wi<0||v<w[wi])wi=k;});return[bi,wi,w];}
/* the longest run of bars that pass a test, in metres along the street */
function longRun(vals,test){let best=null,a=-1;for(let k=0;k<=vals.length;k++){const ok=k<vals.length&&vals[k]===vals[k]&&test(vals[k]);if(ok&&a<0)a=k;if(!ok&&a>=0){if(!best||k-a>best[1]-best[0])best=[a,k];a=-1;}}return best?[best[0]*50,best[1]*50]:null;}
/* one criterion: the strip, one sentence that says where, up to three numbers, a list when the thing has names, and how it is measured (folded).
   val(e) is the measure of one block in its own unit and col its colour: the same pair paints the strip and the map */
function focusComp(r,k){const el=$('#cdet');if(!el)return;const same=S.cfocus&&S.cfocus.k===k;S.cursor=null;
  $$('#card .cr.click').forEach(x=>x.classList.toggle('on',!same&&x.dataset.ck===k));
  if(same){S.cfocus=null;el.hidden=true;el.innerHTML='';dirty=true;return;}
  const c=COMP.find(q=>q.k===k),ed=r.edges,F=NARR.of(r),O={k},pct=(f,l)=>Math.round(shareE(l||ed,f))+'%',m_=v=>nice(v)+' מ׳',W=(a,b)=>mlHTML(NARR.where(r,a,b)),at2=q=>W(q*50,q*50+100);
  let val=e=>CF[k][e],col=colRG,say=e=>compText(k,e),key='',T=[],more='';
  const vals=()=>binVals(r,val);
  if(k==='dest'){val=e=>LDEST[e]/10;col=t=>colRG(clamp((20-t)/15,0,1));O.pois=DAILY;const far=F.needs[0];
    key='הכי רחוק מכאן: <b>'+CAT[far[0]].label+'</b>, '+fmtMin(far[1])+' הליכה.';
    more='<div class="bars min">'+F.needs.map(([q,t])=>'<div class="br"><span>'+CAT[q].label+'</span><span class="bb"><i style="width:'+Math.min(100,Math.max(3,t/20*100)).toFixed(0)+'%;background:'+colMin(t)+'"></i></span><b class="num">'+fmtMin(t)+'</b></div>').join('')+'</div>';}
  else if(k==='cross'){if(F.blockAt&&F.block>F.std)key='<b>'+m_(F.block)+(F.std===200?' בלי איפה לחצות':' בלי צומת באמצע')+'</b>'+(NARR.blockFit(F)==='out'?', כולל ההמשך ברחוב הסמוך':': '+W(F.blockAt[0],F.blockAt[1]))+'.';
    T=[[F.block?nice(F.block):'—','מ׳ בבלוק הארוך',F.std===200?'בלי איפה לחצות באמצע':'בלי צומת באמצע'],[pct(e=>CF.cross[e]>=0.99),'מהרחוב עומד בתקן','100 מ׳ ברחוב מקומי, 200 מ׳ בכביש ראשי']];}
  else if(k==='front'){val=e=>LACT[e]/10;col=v=>colRG(Math.min(1,v/15));const v=vals(),dead=longRun(v,x=>x<0.5),full=longRun(v,x=>x>=6);
    const pts=nearStreet(r,BIZG.length,(i,a)=>BIZXY[2*i+a],40),cnt=new Array(7).fill(0);for(const[i] of pts)cnt[BIZG[i]]++;const mx=Math.max(1,...cnt.slice(1)),G=X.grp;
    const one=F.one;key=(one?'<b>'+(one.n===one.all?'כל '+one.n+' העסקים':one.n+' מתוך '+one.all+' העסקים')+' בכתובת אחת</b>. ':full&&full[1]-full[0]>=100?'<b>רצף של '+m_(full[1]-full[0])+' עם חנויות</b>: '+W(full[0],full[1])+'. ':'')+(dead&&dead[1]-dead[0]>=150?'<b>'+m_(dead[1]-dead[0])+' בלי אף עסק</b>: '+W(dead[0],dead[1])+'.':'');
    T=[[F.act.toFixed(F.act<10?1:0),'עסקים ל-100 מ׳, בממוצע'],[pct(e=>LACT[e]>=60),'מהרחוב עם 6 עסקים ומעלה ל-100 מ׳']];
    if(pts.length)more=lbl('סוגי העסקים','עד 40 מ׳, גם בכתובות של רחובות צמודים')+'<div class="bars">'+[1,2,3,4,5,6].map(g=>'<div class="br"><span><i class="sw" style="background:'+GRPC[g]+'"></i>'+G[g]+(g===6?' (לא נספרים)':'')+'</span><span class="bb"><i style="width:'+(cnt[g]/mx*100).toFixed(0)+'%;background:'+GRPC[g]+'"></i></span><b class="num">'+cnt[g]+'</b></div>').join('')+'</div>';
    O.pts=pts.filter(([i])=>BIZG[i]>=1).map(([i])=>[BIZXY[2*i],BIZXY[2*i+1],GRPC[BIZG[i]]]);}
  else if(k==='shade'){val=e=>SH[e];col=v=>colRG(Math.min(1,v/60));const[bi,wi,ww]=bestWorst(r,vals());let tr=0;for(const e of ed)tr+=ETREES[e];
    if(bi>=0&&ww[bi]-ww[wi]>=10)key='<b>הכי מוצל</b>: '+at2(bi)+'. <b>הכי חשוף</b>: '+at2(wi)+', '+Math.round(ww[wi])+'% צל.';
    T=[[Math.round(F.shade)+'%','מהמדרכות מוצלות','לפי סקר חופות העצים 2024'],[nice(tr),'עצים עירוניים','עד 15 מ׳ מהרחוב'],[bi>=0?Math.round(ww[bi])+'%':'—','צל ב-100 המטרים המוצלים ביותר']];}
  else if(k==='sw'){val=e=>LSWD&&LSWD[e]<254&&EPED[e]!==1?LSWD[e]/10:NaN;col=v=>colRG(clamp((v-1.5)/2,0,1));const[,wi,ww]=bestWorst(r,vals());const med=(()=>{const v=ed.map(val).filter(x=>x===x).sort((a,b)=>a-b);return v.length?v[v.length>>1]:NaN;})();
      if(med===med){if(wi>=0&&ww[wi]<med-0.5)key='<b>הכי צר</b>: '+at2(wi)+(ww[wi]>6?'.':', '+ww[wi].toFixed(1)+' מ׳.');T=[[med>6?'6+':med.toFixed(1),med>6?'מ׳: מעבר לזה אי אפשר להעריך':'מ׳ במדרכה הצרה, חציון'],[pct(e=>val(e)>=2.5,ed.filter(e=>val(e)===val(e))),'מהרחוב עם מדרכה של 2.5 מ׳ ומעלה','אומדן: מגרש הדרך פחות הכביש לפי כלל האיור']];}}
    else if(k==='wid'){val=e=>LCORR[e]&&EPED[e]!==1?LCORR[e]:NaN;col=v=>colRG(clamp((70-v)/45,0,1));const[bi,,ww]=bestWorst(r,vals());
    if(F.corr){if(bi>=0&&ww[bi]>F.corr+4)key='<b>הכי רחב</b>: '+at2(bi)+', '+Math.round(ww[bi])+' מ׳.';T=[[F.corr,'מ׳ בין החזיתות, חציון'],[pct(e=>LCORR[e]<=25,ed.filter(e=>LCORR[e]>0&&EPED[e]!==1)),'מהרחוב צר מ-25 מ׳','עד 25 מ׳ מזהים פנים מצד לצד (יאן גל)']];}}
  else if(k==='xing'){const n=ed.filter(e=>EPED[e]!==1),[,wi,ww]=bestWorst(r,vals());
    if(n.length){if(wi>=0&&ww[wi]<0.5)key='<b>הכי קשה לחצות</b>: '+at2(wi)+'.';T=[[pct(e=>CF.xing[e]<0.3,n),'מהרחוב קשה לחצות','ציון חצייה מתחת ל-30'],[nice(F.veh),'כלי רכב ביום, שני הכיוונים'],[F.corr||'—','מ׳ בין החזיתות, חציון']].concat(XANY?[[pct(e=>XANY[e]>=0.67,n),'מהרחוב אפשר לחצות גם בלי מעבר','30 קמ״ש, עד 2 נתיבים ותנועה קלה'],[pct(e=>XMED[e]>0&&XMED[e]<255,n),'מהרחוב עם אי באמצע','מפרדה של 1.8 מ׳ ומעלה, OSM']]:[]);}}
  else if(k==='lot'){val=e=>LLOT[e];col=v=>colRG(clamp((30-v)/30,0,1));O.lots=[];LOTS.forEach((o,i)=>{if(o.k!==0||o.a<500)return;const R=Math.sqrt(o.a/Math.PI)+20;for(const e of ed)if(Math.abs(EMX[e]-o.x)<R+200&&Math.abs(EMY[e]-o.y)<R+200&&segD(o.x,o.y,e)<=R){O.lots.push(i);return;}});
    const g=longRun(vals(),v=>v>0);if(g)key='<b>הקטע הארוך לצד חניון</b>: '+W(g[0],g[1])+'.';T=[[pct(e=>LLOT[e]>0),'מהרחוב לצד חניון פתוח'],[O.lots.length,O.lots.length===1?'חניון פתוח צמוד':'חניונים פתוחים צמודים','מ-500 מ״ר ומעלה, עד 20 מ׳ מהרחוב']];}
  else if(k==='path'){val=e=>EBK[e]?CF.path[e]:NaN;const no=longRun(binVals(r,e=>EBK[e]?1:0),v=>v<0.5);
    if(no&&F.bpath>0.05&&no[1]-no[0]>=100)key='<b>'+m_(no[1]-no[0])+' בלי שביל</b>: '+W(no[0],no[1])+'.';T=[[Math.round(F.bpath*100)+'%','מהרחוב עם שביל'],[Math.round(F.two*100)+'%','עם שביל לשני הכיוונים'],[Math.round(F.road*100)+'%','עם שביל ברמת הכביש','לא על המדרכה']];}
  else if(k==='street'){val=e=>EBK[e]?NaN:CF.street[e];const n=ed.filter(e=>!EBK[e]),cr=n.filter(e=>EPED[e]!==1&&EVSRC[e]<3);
    T=n.length?[[pct(e=>!EBK[e]),'מהרחוב בלי שביל'],[cr.length?nice(meanE(cr,e=>EVEH[e]*100)):'—','כלי רכב ביום, שם'],[pct(e=>ETYPE[e]&8,n),'ממנו חד-סטרי']]:[];}
  else if(k==='net'){T=[[pct(e=>CF.net[e]>=0.9),'מהרחוב מחובר לרשת השבילים הגדולה'],[pct(e=>!(CF.net[e]>0)),'מהרחוב רחוק מכל שביל']];}
  else if(k==='comf'){const[bi,wi,ww]=bestWorst(r,vals());if(bi>=0&&ww[bi]-ww[wi]>=0.2)key='<b>הכי נעים</b>: '+at2(bi)+'. <b>הכי חשוף</b>: '+at2(wi)+'.';T=[[Math.round(F.shade)+'%','מהמדרכות מוצלות'],[F.act.toFixed(F.act<10?1:0),'עסקים ל-100 מ׳']];}
  else if(k==='freq'){val=e=>EBUSP[e]/2;col=x=>rgb(ramp(Math.min(1,x/120),[[0,[226,221,210]],[1,[18,18,18]]]));say=(e,v)=>Math.round(v)+' אוטובוסים בשעה, שני הכיוונים';
    const st=nearStreet(r,NSTOP,(i,a)=>BUSSTOPS.xy[2*i+a],35),lines=new Set();for(const[i] of st)for(const q of stopRoutes(i))lines.add(q);const own=new Set([r.name,r.name.replace(/^(שדרות|דרך|רחוב) /,'')]);
    const nm=i=>{const p=BUSSTOPS.n[i].split('/').filter(x=>!own.has(x.replace(/^שד׳ /,'').trim())&&!own.has(x.trim()));return p.length?p.join('/'):BUSSTOPS.n[i];};
    const btn=([i])=>'<button data-stop="'+i+'" data-tip="'+esc(BUSSTOPS.n[i])+' · לחצו לכרטיס התחנה"><i style="background:#121212"></i>'+esc(nm(i))+'<em>'+Math.round(BUSSTOPS.peak[i]/2)+'</em></button>',top=st.slice().sort((a,b)=>BUSSTOPS.peak[b[0]]-BUSSTOPS.peak[a[0]]).slice(0,6);
    T=[[Math.round(F.bus),'אוטובוסים בשעת שיא, לכל כיוון','חציון לאורך הרחוב'],[lines.size,'קווים'],[st.length,'תחנות על הרחוב']];
    if(st.length)more=lbl('התחנות העמוסות','יציאות בשעת שיא')+'<div class="xfer">'+top.map(btn).join('')+'</div>'+(st.length>6?fold('כל התחנות לאורך הרחוב','<div class="xfer">'+st.map(btn).join('')+'</div>',st.length):'');
    O.stops=st.map(([i])=>i);}
  else if(k==='acc'){const A=S.future?FMAJ:LMAJ;val=e=>Math.min(A[e],3000);col=v=>colRG(clamp((800-v)/400,0,1));const v=vals(),far=longRun(v,x=>x>400);
    const st=nearStreet(r,NSTOP,(i,a)=>BUSSTOPS.xy[2*i+a],60).filter(([i])=>BUSSTOPS.peak[i]/2>=10).sort((a,b)=>BUSSTOPS.peak[b[0]]-BUSSTOPS.peak[a[0]]).slice(0,5);
    if(far&&far[1]-far[0]>=100&&F.maj<3000)key='<b>רחוק מתחנה מרכזית</b>: '+W(far[0],far[1])+'.';T=[[F.maj>5000?'—':nice(F.maj),'מ׳ הליכה בממוצע'],[pct(e=>A[e]<=400),'מהרחוב עד 400 מ׳']];
    if(st.length)more=lbl('תחנות מרכזיות לאורך הרחוב','יציאות בשעת שיא')+'<div class="xfer">'+st.map(([i])=>'<button data-stop="'+i+'"><i style="background:#121212"></i>'+esc(BUSSTOPS.n[i])+'<em>'+Math.round(BUSSTOPS.peak[i]/2)+'</em></button>').join('')+'</div>';O.stops=st.map(([i])=>i);}
  else if(k==='speed'){val=e=>obOK(e)?OBV[e]:NaN;col=v=>colRG(clamp((v-8)/12,0,1));const ok=ed.filter(e=>obOK(e)),[,wi,ww]=bestWorst(r,vals());
    if(ok.length>2){if(wi>=0&&ww[wi]<F.speed-1)key='<b>הכי איטי</b>: '+at2(wi)+', '+Math.round(ww[wi])+' קמ״ש.';T=[[Math.round(F.speed),'קמ״ש בממוצע, בבוקר','כולל עצירות. Open Bus, 14–17.12.2026'],[Math.round(meanE(ok,e=>OBC[e]))+'%','מהזמן לאט מ-10 קמ״ש']];}}
  else if(k==='pri'){val=e=>EBUSP[e]/2>=6?(EBL[e]?1:0):NaN;const g=longRun(vals(),v=>v<0.5),bz=ed.filter(e=>EBUSP[e]/2>=6);
    if(bz.length){if(g&&g[1]-g[0]>=100)key='<b>'+m_(g[1]-g[0])+' בלי נת״צ</b>: '+W(g[0],g[1])+'.';T=[[pct(e=>EBL[e],bz),'מהקטעים העמוסים עם נת״צ','קטע עמוס: 6 אוטובוסים ומעלה בשעת שיא'],[Math.round(F.bus),'אוטובוסים בשעת שיא, לכל כיוון']];}}
  else if(k==='rapid'){const A=S.future?FRAILM:LRAILM,St=P.rail_future;val=e=>Math.min(A[e],5000);col=v=>colRG(clamp((1000-v)/500,0,1));
    const mid_=E[2*ed[ed.length>>1]],dist=WAYTO.dist(mid_,0,2400),sw=stationsWithin(dist,30,null).filter(q=>S.future||!FST.has(q.i)).slice(0,4);
    T=[[F.rail>5000?'—':fmtMin(F.rail/80),'הליכה בממוצע לתחנה',S.future?'כולל הקו הסגול והירוק':'רכבת ורק״ל שפועלות היום'],[pct(e=>A[e]<=500),'מהרחוב עד 500 מ׳']];
    if(sw.length)more=lbl(S.future?'תחנות קרובות':'תחנות שפועלות היום','לחצו לראות את הדרך, מאמצע הרחוב')+'<div class="xfer">'+sw.map(q=>'<button data-st="'+q.i+'" style="--c:'+(LINECOL[St.l[q.i]]||'#121212')+'"><i></i>'+esc(St.n[q.i])+'<em>'+fmtMin(q.t)+'</em></button>').join('')+'</div>';O.stations=sw.map(q=>q.i);
    {const ot=BORDER.of(ed,F.rail);if(ot)more+='<p class="note">מעבר לגבול העיר: תחנת '+esc(ot.n)+', כ-'+m_(ot.d)+' בקו אוויר. תחנות מחוץ לעיר לא נספרות בציון.</p>';}}
  else if(k==='noise'){const dist=new Float32Array(7);for(const e of ed)dist[ENOISE[e]]+=EW[e];const NC=['#e7e3da'].concat([1,0.8,0.55,0.3,0.1,0].map(colRG)),tot=dist.reduce((a,b)=>a+b,0)||1;val=e=>ENOISE[e]||NaN;col=x=>NC[Math.round(x)]||'#e7e3da';
    more=lbl('אורך הרחוב לפי עוצמת הרעש')+'<div class="bars">'+[1,2,3,4,5,6].map(q=>'<div class="br"><span>'+NOISE_DB[q]+'</span><span class="bb"><i style="width:'+(dist[q]/tot*100).toFixed(0)+'%;background:'+NC[q]+'"></i></span><b class="num">'+Math.round(dist[q]/tot*100)+'%</b></div>').join('')+'</div><p class="note">חישוב, לא מדידה במיקרופון. טעות אופיינית: כ-1 dB ליד ספירה, ועד 3 dB ברחוב קטן בלי ספירה.</p>';}
  const v=vals(),any=v.some(x=>x===x),bin=new Map();r.edges.forEach((e,j)=>bin.set(e,roadBin(r,j)));O.edge=e=>{const q=v[bin.get(e)];return q===q?col(q):'#d6d1c6';};
  el.innerHTML=lbl(c.label+' לאורך הרחוב',any?'כל פס: 50 מ׳':'')+(any?compStrip(r,v,col,c.label+' לאורך הרחוב'):'<p class="note">הרכיב לא נבדק ברחוב הזה.</p>')+(key?'<p class="ck-s">'+key+'</p>':'')+(any&&T.length?tiles(T):'')+(any?more:'')+how(esc(c.tip));el.hidden=false;GROUND.detail(el,k);
  {const at=$('#card [data-ck="'+k+'"]');if(at)at.after(el);}bindStrip(el,r,v,say);
  el.querySelectorAll('[data-stop]').forEach(b=>b.onclick=()=>stopCard(+b.dataset.stop));{const mn=E[2*ed[ed.length>>1]];WAYTO.rows(el,{x:NXY[2*mn],y:NXY[2*mn+1],n:mn,o:0,l:'אמצע הרחוב'});}
  S.cfocus=O;dirty=true;
  /* bring the detail into view, but never push its own row under the search box */
  {const B=$('#pbody'),row=$('#card [data-ck="'+k+'"]'),cb=B.getBoundingClientRect(),q=$('.srch'),lid=cb.top+(q?q.offsetHeight:0)+(row&&row.classList.contains('ax-f')?44:0)/* the strip of the claims sticks there too */,need=el.getBoundingClientRect().bottom-cb.bottom+8;if(need>0&&row&&B.scrollBy)B.scrollBy({top:Math.min(need,row.getBoundingClientRect().top-lid-4),behavior:calmUI()?'auto':'smooth'});}}
/* map overlay for the open criterion */
function drawCompFocus(c){const F=S.cfocus,r=S.prof;if(!F||!r)return;const lw=Math.max(5,V.s*12);
  c.beginPath();for(const e of r.edges){const a=E[2*e],b=E[2*e+1];c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));}c.strokeStyle='#fff';c.lineWidth=lw+4;c.stroke();
  for(const e of r.link){const a=E[2*e],b=E[2*e+1];c.beginPath();c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));c.strokeStyle='#a8a29e';c.lineWidth=lw*0.6;c.stroke();}
  for(const e of r.edges){const a=E[2*e],b=E[2*e+1];c.beginPath();c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));c.strokeStyle=F.edge(e);c.lineWidth=lw;c.stroke();}
  const rr=clamp(2+V.s*3,3,6);if(F.pts)for(const[x,y,col] of F.pts)dot(c,sx(x),sy(y),rr,col,'#fff',1.2);
  if(F.stops)for(const i of F.stops){const x=sx(BUSSTOPS.xy[2*i]),y=sy(BUSSTOPS.xy[2*i+1]);dot(c,x,y,6,'#fff','#57534e',2.4);if(V.s>=0.5){c.font='600 12px '+SANS();c.textAlign='left';c.textBaseline='middle';c.lineWidth=3;c.strokeStyle='rgba(255,255,255,.95)';c.strokeText(BUSSTOPS.n[i],x+9,y);c.fillStyle='#121212';c.fillText(BUSSTOPS.n[i],x+9,y);}}
  if(F.stations)for(const i of F.stations){const st=P.rail_future,x=sx(st.xy[2*i]),y=sy(st.xy[2*i+1]);dot(c,x,y,8,'#fff',LINECOL[st.l[i]]||'#121212',3);}
  if(F.lots)for(const i of F.lots){const o=LOTS[i],x=sx(o.x),y=sy(o.y);if(o.k===0){const side=Math.max(5,Math.sqrt(Math.max(o.a,200))*V.s);c.fillStyle='rgba(87,83,78,.78)';c.fillRect(x-side/2,y-side*V.tk/2,side,side*V.tk);}else dot(c,x,y,4,'#77746c','#fff',1.2);}
  if(F.pois){c.font='600 12px '+SANS();c.textAlign='center';c.textBaseline='bottom';const mid=r.edges[Math.floor(r.edges.length/2)];const n=E[2*mid];
    for(const q of F.pois){const p=P[q];let bi=-1,bd=1e9;for(let i=0;i<p.n.length;i++){const d=Math.hypot(p.xy[2*i]-NXY[2*n],p.xy[2*i+1]-NXY[2*n+1]);if(d<bd){bd=d;bi=i;}}if(bi<0)continue;const x=sx(p.xy[2*bi]),y=sy(p.xy[2*bi+1]);dot(c,x,y,5,'#fff','#57534e',2);if(V.s>=0.3){c.lineWidth=3;c.strokeStyle='rgba(255,255,255,.95)';c.strokeText(CAT[q].one,x,y-7);c.fillStyle='#121212';c.fillText(CAT[q].one,x,y-7);}}}}

