/* map: view transform, cached scene, overlays, points, label engine, 3D, frame loop, pan & zoom */
/* ---------- view ---------- */
const cv=$('#cv'),ctx=cv.getContext('2d'),mapEl=$('#map');
let W=0,H=0,DPR=1;const V={cx:0,cy:0,s:0.06,tk:1};let FIT=null;
{const xy=BL.city.xy;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<xy.length;i+=2){x0=Math.min(x0,xy[i]);x1=Math.max(x1,xy[i]);y0=Math.min(y0,xy[i+1]);y1=Math.max(y1,xy[i+1]);}FIT=[x0,y0,x1,y1];}
const sx=x=>W/2+(x-V.cx)*V.s,sy=y=>H/2-(y-V.cy)*V.s*V.tk,wx=px=>V.cx+(px-W/2)/V.s,wy=py=>V.cy-(py-H/2)/(V.s*V.tk);
function fitBB(bb,pad){pad=pad||30;const occ=(drawerOpen()?drawerH():0)+(window.innerWidth<=980?($('#panel').offsetHeight||0):0);const oc=Math.min(occ,H-2*pad-110);const lg=document.getElementById('legend');const top=W<640&&bb!==FIT&&lg&&lg.offsetHeight?Math.min(lg.offsetHeight+12,Math.max(0,H-2*pad-oc-110)):0;const s=Math.min((W-2*pad)/(bb[2]-bb[0]),(H-2*pad-oc-top)/((bb[3]-bb[1])*V.tk));return{cx:(bb[0]+bb[2])/2,cy:(bb[1]+bb[3])/2-(oc-top)/2/(s*V.tk),s};}/* on a phone the legend sits over the top of the map: keep the fitted shape below it *//* on a phone the sheet and the drawer can cover most of the map: keep at least 110 px to fit into */
const scene=document.createElement('canvas'),sctx=scene.getContext('2d');let sceneKey=null,sceneTimer=null,VER=1,dirty=true;
function bump(){VER++;dirty=true;}
function resize(){const r=mapEl.getBoundingClientRect();DPR=Math.min(window.devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);scene.width=cv.width;scene.height=cv.height;sceneKey=null;dirty=true;}
const macro=()=>V.s<0.17;
/* no black lines: a route, a selection or a highlight is drawn in the score colours of the streets it runs on, over a white casing */
const rampOf=e=>{const v=LS[S.lens||'score'][e];return v===v?colRG(v):'#8d8980';};
function rampStroke(c,ed,w,halo){const g=new Map();for(const e of ed){const k=rampOf(e);let a=g.get(k);if(!a)g.set(k,a=[]);a.push(e);}
  const path=a=>{c.beginPath();for(const e of a){const p=E[2*e],q=E[2*e+1];c.moveTo(sx(NXY[2*p]),sy(NXY[2*p+1]));c.lineTo(sx(NXY[2*q]),sy(NXY[2*q+1]));}};
  c.save();c.lineCap='round';c.lineJoin='round';path(ed);if(halo){c.strokeStyle='#8d8980';c.lineWidth=w+8;c.stroke();}c.strokeStyle='#fff';c.lineWidth=w+(halo?6:4);c.stroke();for(const[k,a] of g){path(a);c.strokeStyle=k;c.lineWidth=w;c.stroke();}c.restore();}
/* the same for a line that has only its own points (a planned path, a walk drawn by coordinates): each piece takes the colour of the nearest street */
/* the nearest street of a piece is looked up once: these lines are drawn every frame, some of them from fresh arrays */
const XYC=new Map();
function xyCol(x,y){const k=(S.lens||'score')+'|'+Math.round(x)+','+Math.round(y);let v=XYC.get(k);if(v===undefined){const e=nearestEdgeAt(x,y,60);v=e<0?'#8d8980':rampOf(e);if(XYC.size>20000)XYC.clear();XYC.set(k,v);}return v;}
function rampXY(c,xy,w,dash){const n=xy.length/2;if(n<2)return;
  c.save();c.lineCap='round';c.lineJoin='round';c.beginPath();c.moveTo(sx(xy[0]),sy(xy[1]));for(let i=1;i<n;i++)c.lineTo(sx(xy[2*i]),sy(xy[2*i+1]));c.strokeStyle='#fff';c.lineWidth=w+4;c.stroke();
  if(dash)c.setLineDash(dash);for(let i=1;i<n;i++){c.beginPath();c.moveTo(sx(xy[2*i-2]),sy(xy[2*i-1]));c.lineTo(sx(xy[2*i]),sy(xy[2*i+1]));c.strokeStyle=xyCol((xy[2*i]+xy[2*i-2])/2,(xy[2*i+1]+xy[2*i-1])/2);c.lineWidth=w;c.stroke();}c.restore();}
let HITPX=9;/* how far from the pointer a line may be picked: wider for a finger (395-touch) */
const viewRect=m=>{m=m||0;return[wx(0)-m,wy(H)-m,wx(W)+m,wy(0)+m];};

/* ---------- street colour buckets for the current mode ---------- */
const NBK=24;let order=new Int32Array(M),bstart=new Int32Array(NBK+3),PAL=[];
function streetKind(){if(S.origin)return 'iso';const m=S.mode;if(m==='score'&&S.future&&S.showDelta)return 'delta';if(m==='score'||m==='shade')return m;if(m==='bike'&&S.bscore&&!S.bnet)return 'bikescore';if(m==='walk')return S.access||S.wnet?'muted':'walk';if(m==='car')return S.carView==='parking'?'pspace':'noise';if(m==='rail'&&S.railIso)return 'railiso';return 'muted';}
function recolor(){const k=streetKind(),bk=new Uint8Array(M);PAL=[];
  for(let b=0;b<NBK;b++){const f=b/(NBK-1);PAL.push(k==='iso'||k==='walk'||k==='railiso'?colMin(b*20/(NBK-1)):k==='pspace'?colNeu(f):k==='delta'?DELTA_COL(f):colRG(f));}
  if(k==='railiso'){const d=S.future?D.rail_future:D.rail_now;for(let e=0;e<M;e++){const t=(d[E[2*e]]+d[E[2*e+1]])*.5/80;bk[e]=t<=20?Math.round(t/20*(NBK-1)):NBK;}}
  else if(k==='muted'){bk.fill(NBK);}
  else if(k==='iso'){const d=S.odist;for(let e=0;e<M;e++){const t=(d[E[2*e]]+d[E[2*e+1]])*.5/80;bk[e]=t<=20?Math.round(t/20*(NBK-1)):NBK;}}
  else if(k==='walk'){const d=S.svc==='basket'?BASKET:D[S.svc];for(let e=0;e<M;e++){const t=(d[E[2*e]]+d[E[2*e+1]])*.5/80;bk[e]=Math.round(Math.min(20,t)/20*(NBK-1));}}
  else if(k==='score'){for(let e=0;e<M;e++)bk[e]=Math.round(scoreT(SCORE[e])*(NBK-1));}
  else if(k==='bikescore'){const B=LS.bike;for(let e=0;e<M;e++){const v=B[e];bk[e]=v===v?Math.round(clamp(v,0,1)*(NBK-1)):NBK;}}
  else if(k==='delta'){for(let e=0;e<M;e++){const d=(LSF.score[e]-LST.score[e])*100;bk[e]=d>=DIMP?Math.round(clamp((d-DIMP)/(30-DIMP),0,1)*(NBK-1)):NBK;}}
  else if(k==='shade'){for(let e=0;e<M;e++)bk[e]=Math.round(Math.min(1,SH[e]/60)*(NBK-1));}
  else if(k==='noise'){for(let e=0;e<M;e++)bk[e]=EPED[e]===1?NBK-1:Math.round(CALM[ENOISE[e]]*(NBK-1));}
  else if(k==='pspace'){for(let e=0;e<M;e++){const v=(NPSP[E[2*e]]+NPSP[E[2*e+1]])/2;bk[e]=Math.round(Math.min(1,Math.log1p(v)/Math.log1p(3000))*(NBK-1));}}
  const cnt=new Int32Array(NBK+1);for(let e=0;e<M;e++)cnt[bk[e]]++;bstart[0]=0;for(let b=0;b<=NBK;b++)bstart[b+1]=bstart[b]+cnt[b];const pos=bstart.slice(0,NBK+1);for(let e=0;e<M;e++)order[pos[bk[e]]++]=e;
  bump();}

/* ---------- scene ---------- */
function trace(c,L,idx,close,mode,cull){const{xy,st}=L;const[x0,y0,x1,y1]=viewRect(200/V.s);const n=idx?idx.length:L.n;let q=0;
  for(let t=0;t<n;t++){const i=idx?idx[t]:t;const a=st[i],b=st[i+1];const fx=xy[a],fy=xy[a+1];if(cull!==false&&b-a<40&&(fx<x0||fx>x1||fy<y0||fy>y1))continue;
    c.moveTo(sx(fx),sy(fy));for(let k=a+2;k<b;k+=2)c.lineTo(sx(xy[k]),sy(xy[k+1]));if(close)c.closePath();if(mode&&++q>=300){mode==='fill'?c.fill():c.stroke();c.beginPath();q=0;}}}
function hoodPath(c,h){for(const r of h.rings){c.moveTo(sx(r[0]),sy(r[1]));for(let k=2;k<r.length;k+=2)c.lineTo(sx(r[k]),sy(r[k+1]));c.closePath();}}
const SANS=()=>getComputedStyle(document.body).getPropertyValue('--sans');
const is3D=()=>S.tilt&&V.s>=0.42;
function strokeEdges(c,test,color,width){c.strokeStyle=color;c.lineWidth=width;c.beginPath();let q=0;const[X0,Y0,X1,Y1]=viewRect(40/V.s);
  for(let e=0;e<M;e++){if(!test(e))continue;const a=E[2*e],d=E[2*e+1];const ax=NXY[2*a],ay=NXY[2*a+1],dx=NXY[2*d],dy=NXY[2*d+1];if((ax<X0&&dx<X0)||(ax>X1&&dx>X1)||(ay<Y0&&dy<Y0)||(ay>Y1&&dy>Y1))continue;c.moveTo(sx(ax),sy(ay));c.lineTo(sx(dx),sy(dy));if(++q>=1500){c.stroke();c.beginPath();q=0;}}c.stroke();}
let sceneMs=999;function renderScene(){const _t0=performance.now();
  const c=sctx;c.setTransform(DPR,0,0,DPR,0,0);c.lineCap='round';c.lineJoin='round';
  const t3=is3D(),muted=streetKind()==='muted';CLUSTERS=[];
  c.fillStyle='#e9e5db';c.fillRect(0,0,W,H);
  c.beginPath();trace(c,BL.neigh,null,true);c.fillStyle=TOK.neigh;c.fill();c.strokeStyle=TOK.neighEdge;c.lineWidth=1;c.stroke();
  c.beginPath();trace(c,BL.city,null,true);c.fillStyle='#fbfaf7';c.fill();
  c.beginPath();trace(c,BL.beach,null,true);c.fillStyle='#f1e8d2';c.fill();
  /* the sea after the city and its beaches: the municipal boundary runs in the water, some 400 m off the sand, and the beaches are drawn as boxes (section 51) */
  c.beginPath();trace(c,BL.sea,null,true);c.fillStyle=TOK.sea;c.fill();
  c.fillStyle=S.mode==='access'?'#d3e6cf':'#e3ead7';c.beginPath();trace(c,BL.green,null,true,'fill');c.fill();
  if(S.scen&&!S.origin)SCN.parks(c);
  drawConnGardens(c);drawWater(c);
  c.beginPath();for(let i=0;i<BL.roads.n;i++){if(roadsEx[i]!==1)continue;const a=BL.roads.st[i],b=BL.roads.st[i+1],xy=BL.roads.xy;c.moveTo(sx(xy[a]),sy(xy[a+1]));for(let k=a+2;k<b;k+=2)c.lineTo(sx(xy[k]),sy(xy[k+1]));}
  c.strokeStyle='#d6cfc0';c.lineWidth=Math.max(1.5,V.s*14);c.stroke();
  if(!t3&&V.s>0.05){const{xy,st}=BL.bld;const[x0,y0,x1,y1]=viewRect(60/V.s);c.globalAlpha=V.s<0.15?0.55:1;
    for(let k=0;k<4;k++){c.fillStyle=BLD_COL[k];const idx=bldClass[k];let n=0;c.beginPath();
      for(const i of idx){const a=st[i];const fx=xy[a],fy=xy[a+1];if(fx<x0||fx>x1||fy<y0||fy>y1)continue;c.moveTo(sx(fx),sy(fy));for(let q=a+2;q<st[i+1];q+=2)c.lineTo(sx(xy[q]),sy(xy[q+1]));c.closePath();if(++n>=250){c.fill();c.beginPath();n=0;}}
      c.fill();}c.globalAlpha=1;}
  if(canopyOn())drawCanopy(c);
  // streets
  const lw=V.s<0.16?Math.max(1.1,0.85+V.s*4):Math.min(5.5,Math.max(1.05,0.75+V.s*2.6));
  const[X0,Y0,X1,Y1]=viewRect(40/V.s);
  drawWalkHalo(c,lw);if(WAYS&&!(BUSNET&&BUSNET.on()))WAYS.draw(c);if(S.scen&&!S.origin)SCN.links(c);
  if(muted){strokeEdges(c,()=>true,MUTED,Math.max(0.8,lw*0.7));}
  else{/* rethink-proto: street hierarchy. Main axes draw 2.2x wider and on top; local streets draw thinner and lighter at city zoom, so the default view reads as a network of axes, not a speckle */
    const grey=S.scen&&CHG.on()||CHG.comparing(),far=V.s<0.5,lwL=far?Math.max(0.7,lw*0.62):lw*0.85,lwM=Math.max(2.4,lw*2.2);
    for(const pass of [0,1]){if(pass===0&&far)c.globalAlpha=0.55;
      for(let b=NBK;b>=0;b--){const s0=bstart[b],s1=bstart[b+1];if(s1<=s0)continue;c.strokeStyle=b===NBK?MUTED:grey?CHG.quiet(PAL[b]):PAL[b];c.lineWidth=pass?lwM:lwL;c.beginPath();let q=0;
      for(let t=s0;t<s1;t++){const e=order[t];if(PROTO_MAIN[e]!==pass)continue;const a=E[2*e],d=E[2*e+1];const ax=NXY[2*a],ay=NXY[2*a+1],dx=NXY[2*d],dy=NXY[2*d+1];
        if((ax<X0&&dx<X0)||(ax>X1&&dx>X1)||(ay<Y0&&dy<Y0)||(ay>Y1&&dy>Y1))continue;c.moveTo(sx(ax),sy(ay));c.lineTo(sx(dx),sy(dy));if(++q>=1500){c.stroke();c.beginPath();q=0;}}
      c.stroke();}
      c.globalAlpha=1;}}
  if(WAYS)WAYS.onStreets(c,lw);
  if(PATHMAP&&!(BUSNET&&BUSNET.on()))PATHMAP.draw(c);
  if(REACH)REACH.draw(c);
  if(S.scen&&SCN.drawNew&&!S.origin&&!netOn()&&!S.arg)SCN.drawNew(c); /* only the chosen link or park, over the rest */
  drawModeOverlays(c,lw);
  if(!t3&&!muted&&!S.origin)drawDirs(c);
  if(S.scen||CHG.comparing())CHG.scene(c);
  if(t3)draw3D(c);
  if(S.hoodLines&&!S.origin){c.beginPath();for(const h of HOODS)hoodPath(c,h);c.strokeStyle='rgba(87,83,78,.22)';c.lineWidth=0.8;c.setLineDash([3,3]);c.stroke();c.setLineDash([]);}
  if(S.selHood>=0){const h=HOODS[S.selHood];c.beginPath();c.rect(0,0,W,H);hoodPath(c,h);c.fillStyle='rgba(251,250,247,.66)';c.fill('evenodd');c.beginPath();hoodPath(c,h);c.strokeStyle='#8d8980';c.lineWidth=2.2;c.stroke();}
  drawModePoints(c);
  drawPOIs(c);
  drawLabels(c,t3);
  sceneKey={cx:V.cx,cy:V.cy,s:V.s,tk:V.tk,ver:VER};sceneMs=performance.now()-_t0;
  scheduleVP();}

/* ---------- mode overlays (lines) ---------- */
function polyline(c,L,i){const{xy,st}=L;const a=st[i],b=st[i+1];c.moveTo(sx(xy[a]),sy(xy[a+1]));for(let k=a+2;k<b;k+=2)c.lineTo(sx(xy[k]),sy(xy[k+1]));}
function routePath(c,ri){for(let p=RFIRST[ri];p<RFIRST[ri+1];p++){const a=RPST[p],b=RPST[p+1];c.moveTo(sx(RXY[a]),sy(RXY[a+1]));for(let k=a+2;k<b;k+=2)c.lineTo(sx(RXY[k]),sy(RXY[k+1]));}}
function drawRail(c,strong){
  // heavy rail (Israel Railways) track
  c.beginPath();for(let i=0;i<BL.track.n;i++)polyline(c,BL.track,i);c.strokeStyle='#8d8980';c.lineWidth=strong?Math.max(3,V.s*7):2;c.stroke();
  if(strong){c.strokeStyle='#fbfaf7';c.lineWidth=Math.max(1,V.s*2.4);c.setLineDash([Math.max(5,V.s*14),Math.max(5,V.s*14)]);c.stroke();c.setLineDash([]);}
  // red line from the official GTFS shape
  c.beginPath();for(const ri of RED_ROUTES)routePath(c,ri);c.strokeStyle='#d1253a';c.lineWidth=strong?Math.max(4,V.s*9):2.6;c.stroke();
  // purple / green: planned corridors (municipal planning layers)
  const fa=S.future?0.9:(strong?0.42:0.25);c.globalAlpha=fa;c.beginPath();trace(c,BL.purple,null,true);c.fillStyle='#7c4ea6';c.fill();c.beginPath();trace(c,BL.greenl,null,true);c.fillStyle='#24995a';c.fill();c.globalAlpha=1;}
function drawModeOverlays(c,lw){const m=S.mode;
  if(S.origin)return;
  if(m==='bus'&&BUSNET&&BUSNET.on()){if(!S.busSpeed){BUSNET.draw(c,lw);if(S.weekend){c.setLineDash([6,4]);for(const l of V3.weekend.lines){c.beginPath();for(const s of l.s){c.moveTo(sx(s[0]),sy(s[1]));for(let k=2;k<s.length;k+=2)c.lineTo(sx(s[k]),sy(s[k+1]));}c.strokeStyle=l.c;c.lineWidth=2.4;c.stroke();}c.setLineDash([]);}}
    else drawBusSpeed(c,lw);
    if(!BUSNET.routes(c)){if(!S.busSpeed)BUSNET.labels(c);}}
  else if(m==='bus'){
    strokeEdges(c,e=>EBL[e]&&EBUSP[e]>0,TOK.ill.yel,lw+5);
    if(S.busSpeed&&OB)drawBusSpeed(c,lw);else{const steps=[[1,10,'#a8a49a',0.9],[10,30,'#8d8980',1.6],[30,60,'#77746c',2.6],[60,100,'#77746c',3.6],[100,1e9,'#77746c',4.8]];
    for(const[a,b,col,wk] of steps)strokeEdges(c,e=>{const v=EBUSP[e]/2;return v>=a&&v<b;},col,Math.max(1,lw*0.55*wk));}
    c.globalAlpha=0.45;drawRail(c,false);c.globalAlpha=1;
    if(S.showCand&&!S.scen&&!(S.selRoutes&&S.selRoutes.length))drawCandidates(c,lw);
    if(S.weekend){c.setLineDash([6,4]);for(const l of V3.weekend.lines){c.beginPath();for(const s of l.s){c.moveTo(sx(s[0]),sy(s[1]));for(let k=2;k<s.length;k+=2)c.lineTo(sx(s[k]),sy(s[k+1]));}c.strokeStyle=l.c;c.lineWidth=2.4;c.stroke();}c.setLineDash([]);}
    if(S.selRoutes&&S.selRoutes.length){c.fillStyle='rgba(251,250,247,.55)';c.fillRect(0,0,W,H);
      S.selRoutes.forEach((ri,k)=>{if(S.routeFocus>=0&&S.routeFocus!==ri)return;c.beginPath();routePath(c,ri);c.strokeStyle='#fff';c.lineWidth=7;c.stroke();c.strokeStyle=S.routeFocus===ri?'#57534e':'#8d8980';c.lineWidth=S.routeFocus===ri?4:2.6;c.stroke();});}
  } else if(m==='rail'){drawRail(c,true);}
  else if(m==='bike'){if(netOn())drawNet(c,'bike');else{if(!S.bscore)drawBikeMap(c,lw);if(!S.scen)drawBikeCand(c,lw);}} else if(m==='walk'&&netOn())drawNet(c,'walk'); else if(m==='walk'&&S.access){
    strokeEdges(c,e=>EPED[e]===1,'#1f8a4c',Math.max(3,lw*1.8));
    c.setLineDash([5,4]);strokeEdges(c,e=>EPED[e]===2,'#1f8a4c',Math.max(2,lw*1.2));c.setLineDash([]);
  } else if(m==='build'){drawProjects(c);}
  /* an open card is the one thing marked on the map: the proposals step back behind it */
  const back=fn=>{c.save();if(S.ent||S.prof)c.globalAlpha=0.2;fn();c.restore();};
  if(crossOn()&&!S.scen)back(()=>{drawCrossCand(c);drawWalkNbr(c,lw);});
  if(S.future&&!S.origin&&!netOn()&&!(S.mode==='bike'&&V.s>=LANE_S))drawFuture(c);
  if(lensOn('bike')&&!S.scen)back(()=>drawBikeCand(c,lw));
  if(lensOn('transit')&&S.showCand&&!S.scen)back(()=>drawCandidates(c,lw));
}
/* ---------- points: clustered when dense ---------- */
let CLUSTERS=[];
function dot(c,x,y,r,fill,stroke,lw){c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=lw||1.3;c.stroke();}}
const inView=(x,y,m)=>{m=m||10;const X=sx(x),Y=sy(y);return X>-m&&X<W+m&&Y>-m&&Y<H+m;};
function clusterDraw(c,n,gx,gy,one,col,label,big){const cl=V.s<0.5;const cell=big&&cl?big:V.s<0.11?48:V.s<0.25?40:34,g=new Map();
  for(let i=0;i<n;i++){const x=gx(i),y=gy(i);if(x==null||!inView(x,y))continue;if(!cl){one(c,i);continue;}const X=sx(x),Y=sy(y);const k=Math.floor(X/cell)+','+Math.floor(Y/cell);let o=g.get(k);if(!o){o={n:0,x:0,y:0,i};g.set(k,o);}o.n++;o.x+=X;o.y+=Y;}
  for(const o of g.values()){if(o.n===1){one(c,o.i);continue;}const X=o.x/o.n,Y=o.y/o.n,r=Math.min(14,6.5+Math.sqrt(o.n)*1.2);dot(c,X,Y,r,col,'#fff',1.6);
    c.fillStyle='#fff';c.font='600 12px '+SANS();c.textAlign='center';c.textBaseline='middle';c.fillText(o.n>999?(Math.round(o.n/100)/10)+'K':o.n,X,Y+0.5);CLUSTERS.push({x:wx(X),y:wy(Y),r,n:o.n,label});}}
function drawModePoints(c){const m=S.mode;if(S.origin)return;
  if(m==='bus'&&V.s>=0.42){const r=Math.max(2.2,Math.min(5,V.s*3));for(let i=0;i<NSTOP;i++){const x=BUSSTOPS.xy[2*i],y=BUSSTOPS.xy[2*i+1];if(!inView(x,y))continue;dot(c,sx(x),sy(y),r*(BUSSTOPS.peak[i]>=80?1.25:1),'#fff','#57534e',1.6);}}
  if(m==='bus'&&S.weekend&&V.s>=0.3){for(const o of V3.weekend.stops){if(!inView(o.x,o.y))continue;dot(c,sx(o.x),sy(o.y),2.6,'#44423d','#fff',1);}}
  if(m==='car'){
    for(const o of LOTS){if(o.k!==0||!inView(o.x,o.y,60))continue;const x=sx(o.x),y=sy(o.y);const side=Math.max(V.s<0.11?3:5,Math.sqrt(Math.max(o.a,200))*V.s);c.fillStyle='rgba(87,83,78,.78)';c.strokeStyle='#fff';c.lineWidth=1;c.beginPath();c.rect(x-side/2,y-side*V.tk/2,side,side*V.tk);c.fill();c.stroke();}
    // covered lots and resident/Ahuzot lots: hidden on the city view, one combined cluster layer on the district view
    if(ZB()>=1){const P2=[];LOTS.forEach((o,i)=>{if(o.k===1)P2.push([o.x,o.y,0,i]);});AHZ.forEach((o,i)=>P2.push([o.x,o.y,1,i]));
      clusterDraw(c,P2.length,j=>P2[j][0],j=>P2[j][1],(c,j)=>{const[x0,y0,t,i]=P2[j];const x=sx(x0),y=sy(y0);if(t===0){const r=3.6;c.fillStyle='#8d8980';c.strokeStyle='#fff';c.lineWidth=1;c.beginPath();c.rect(x-r,y-r,2*r,2*r);c.fill();c.stroke();}
        else dot(c,x,y,clamp(3+Math.sqrt(AHZ[i].v||0)*0.22,3,12),'#77746c','#fff',1.1);},'#77746c','חניונים מקורים וחניוני תושבים');}}
  if(m==='walk'&&S.access&&ZB()>=1){const r=Math.max(3.4,Math.min(6.5,V.s*4));
    const A=[].concat(ACC.parks.map(o=>[o,'p']),ACC.play.map(o=>[o,'g']),ACC.beaches.filter(o=>/נגיש/.test(o.t)).map(o=>[o,'b']),ACC.toilets.filter(o=>o.d>0).map(o=>[o,'t']));
    const col={p:'#5f9c4f',g:'#121212',b:'#8d8980',t:'#121212'};
    clusterDraw(c,A.length,i=>A[i][0].x,i=>A[i][0].y,(c,i)=>{const[o,k]=A[i];const x=sx(o.x),y=sy(o.y);if(k==='t'){c.beginPath();c.rect(x-r,y-r,2*r,2*r);c.fillStyle=col.t;c.fill();c.strokeStyle='#fff';c.lineWidth=1.3;c.stroke();}else dot(c,x,y,r,col[k],'#fff');},'#1f8a4c','מקומות נגישים');}
}
/* ================= what to show in each frame: one label engine for neighbourhoods, destinations and stations =================
   Every candidate gets a priority that depends on the zoom band; candidates are placed greedily from the highest priority,
   and anything that would overlap an already placed item is skipped for this frame (like a web map's label collision). */
const destOn=()=>!S.origin&&(S.mode==='score'||(S.mode==='walk'&&!S.access)||S.mode==='car');
const ZB=()=>V.s<0.11?0:V.s<0.25?1:V.s<0.6?2:3;           // 0 city · 1 district · 2 neighbourhood · 3 street
const DEST_TIER1=['כיכר רבין','כיכר דיזנגוף','שוק הכרמל','נמל תל אביב','יפו העתיקה','מרכז עזריאלי','פארק הירקון','שרונה','אצטדיון בלומפילד','אוניברסיטת תל אביב'];
const isTier1=n=>DEST_TIER1.some(t=>n.startsWith(t));
let PLACED={dest:new Set(),st:new Set(),place:new Set(),art:new Set(),garden:new Map(),street:new Map(),hood:new Map(),lab:[]};
function destBadge(c,x,y,k,sel,r){r=r||(sel?12:10);c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=sel?'#121212':'#fff';c.fill();c.lineWidth=r<9?1.2:1.4;c.strokeStyle='#57534e';c.stroke();
  c.save();const sc=(r*1.25)/24;c.translate(x-12*sc,y-12*sc);c.scale(sc,sc);c.lineWidth=r<9?2.2:1.9;c.lineCap='round';c.lineJoin='round';c.strokeStyle=sel?'#fff':'#57534e';c.stroke(DPATH[k]);c.restore();}
function iconBadge(c,x,y,k,r,ring,hollow){c.beginPath();c.arc(x,y,r,0,7);c.fillStyle='#fff';c.fill();c.lineWidth=ring&&ring!=='#57534e'?2.2:1.3;c.strokeStyle=ring||'#57534e';if(hollow)c.setLineDash([2.5,2]);c.stroke();c.setLineDash([]);
  c.save();const sc=(r*1.25)/24;c.translate(x-12*sc,y-12*sc);c.scale(sc,sc);c.lineWidth=2;c.lineCap='round';c.lineJoin='round';c.strokeStyle=ring&&ring!=='#57534e'?ring:'#292524';c.stroke(DPATH[k]);c.restore();}
const canopyOn=()=>!S.origin&&V.s>=0.25&&(S.mode==='shade'||S.canopy);
function drawCanopy(c){const[x0,y0,x1,y1]=viewRect(20/V.s);const C_=CAN.cell;const gx0=Math.max(0,Math.floor(x0/C_)-CAN.x0),gx1=Math.min(CAN.nx-1,Math.floor(x1/C_)-CAN.x0),gy0=Math.max(0,Math.floor(y0/C_)-CAN.y0),gy1=Math.min(CAN.ny-1,Math.floor(y1/C_)-CAN.y0);
  c.fillStyle='rgba(74,138,84,.34)';c.beginPath();let q=0;
  for(let gy=gy0;gy<=gy1;gy++)for(let gx=gx0;gx<=gx1;gx++){const cid=gy*CAN.nx+gx;for(let k=CAN.start[cid];k<CAN.start[cid+1];k++){const X=sx(CAN.xy[2*k]),Y=sy(CAN.xy[2*k+1]),R=CAN.r[k]/2*V.s;if(R<0.6)continue;c.moveTo(X+R,Y);c.ellipse(X,Y,R,R*V.tk,0,0,6.3);if(++q>=800){c.fill();c.beginPath();q=0;}}}
  c.fill();}
const GORD=GARDENS.map((g,i)=>i).sort((a,b)=>GARDENS[b].a-GARDENS[a].a);
function drawLabels(c,t3){const z=ZB(),C=[],rl=S.mode==='rail';const font12=w=>w+' 12px '+SANS();
  const tw=(t,f,sp)=>{c.font=f;try{c.letterSpacing=sp||'0px';}catch(e){}const w=c.measureText(t).width;try{c.letterSpacing='0px';}catch(e){}return w;};
  const on=(x,y,m)=>x>-m&&x<W+m&&y>-m&&y<H+m;
  // neighbourhood names: first priority on the city and district views, then they yield to destinations and stations
  if(!t3&&V.s<1.6){const narrow=W<560,minPop=z===0?(narrow?9000:7000):z===1?600:150,maxN=z===0?(narrow?7:18):99;const order=[...HOODS].sort((a,b)=>HPOP[b.i]-HPOP[a.i]);let n=0;
    const SERIF=getComputedStyle(document.body).getPropertyValue('--serif');
    order.forEach((h,rank)=>{if((HPOP[h.i]<minPop||n>=maxN)&&h.i!==S.selHood)return;const x=sx(h.c[0]),y=sy(h.c[1]);if(!on(x,y,0))return;const sel=h.i===S.selHood;n++;
      const f=(sel?'700':'600')+(narrow?' 12px ':' 14px ')+SERIF,w=tw(h.name,f),pad=z===0?8:4;if(!sel&&(x-w/2<4||x+w/2>W-4))return;const p=sel?0:(z<=1?10:z===2?40:60)+rank/1000;
      C.push({p,layer:0,r:[x-w/2-pad,y-9-pad/2,x+w/2+pad,y+9+pad/2],id:['hood',h.i],draw:()=>{c.font=f;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=5;c.strokeStyle='rgba(251,250,247,.97)';c.strokeText(h.name,x,y);c.fillStyle=sel?'#121212':'#5f5a4f';c.fillText(h.name,x,y);}});});}
  // stations
  const st=P.rail_future,seen=new Map();
  for(let i=0;i<st.n.length;i++){if(!stationOn(i))continue;const x=sx(st.xy[2*i]),y=sy(st.xy[2*i+1]);if(!on(x,y,10))continue;const l=st.l[i],isF=l==='סגול'||l==='ירוק',col=LINECOL[l]||'#121212';
    const rr=rl?(z===0?3.6:Math.max(4.2,Math.min(8,2.5+V.s*4))):Math.max(3,Math.min(6,2+V.s*3));
    if(z>=2){const R=rl?10:9;C.push({p:rl?1:12,force:rl,layer:2,r:[x-R-2,y-R-2,x+R+2,y+R+2],id:['st',i],draw:()=>iconBadge(c,x,y,l==='rail'?'train':'tram',R,col,isF&&!S.future)});}
    else C.push({p:rl?1:15,force:rl,layer:1,r:[x-rr-1,y-rr-1,x+rr+1,y+rr+1],id:['st',i],draw:()=>{if(rl)dot(c,x,y,rr,'#fff',col,isF&&!S.future?1.6:2.6);else dot(c,x,y,rr,'#fff','#57534e',1.6);}});
    const key=st.n[i];const prev=seen.get(key);if(prev&&Math.hypot(prev[0]-x,prev[1]-y)<60)continue;seen.set(key,[x,y]);
    const ox=z>=2?(rl?10:9)+5:rr+4;if((rl&&z>=1)||z===3&&V.s>0.9){const f=font12('600'),w=tw(key,f);C.push({p:rl?8:30,layer:3,of:['station',i],r:[x+ox-1,y-8,x+ox+2+w,y+8],draw:()=>{c.font=f;c.textAlign='left';c.textBaseline='middle';c.lineWidth=3;c.strokeStyle='rgba(255,255,255,.92)';c.strokeText(key,x+ox,y);c.fillStyle=rl?col:'#121212';c.fillText(key,x+ox,y);}});}}
  // key destinations: on the city view only the best known ones, smaller; names from the neighbourhood view
  if(destOn())DEST.forEach((o,i)=>{const x=sx(o.x),y=sy(o.y);if(!on(x,y,14))return;const sel=i===S.dest;if(z===0&&!sel&&(W<560||!isTier1(o.n)))return;
    const r=sel?12:z===0?7:z===1?8.5:10;C.push({p:sel?0:z<=1?20+(isTier1(o.n)?0:1):5,force:sel,layer:2,r:[x-r-2,y-r-2,x+r+2,y+r+2],id:['dest',i],draw:()=>destBadge(c,x,y,DCAT[i],sel,r)});
    if(z>=2||sel){const f=font12('700'),w=tw(o.n,f);C.push({p:sel?0:z===2?25:6,force:sel,layer:4,of:['dest',i],r:[x-w/2-3,y+r+3,x+w/2+3,y+r+18],draw:()=>{c.font=f;c.textAlign='center';c.textBaseline='top';c.lineWidth=3.6;c.strokeStyle='rgba(255,255,255,.96)';c.strokeText(o.n,x,y+r+3);c.fillStyle='#121212';c.fillText(o.n,x,y+r+3);}});}});
  // places with an icon (hospitals, universities, culture, sport…): street view only, names when closer
  if(destOn()&&z>=3)PLACES.forEach((o,i)=>{const x=sx(o.x),y=sy(o.y);if(!on(x,y,14))return;const R=8.5;
    C.push({p:28,layer:2,r:[x-R-2,y-R-2,x+R+2,y+R+2],id:['place',i],draw:()=>iconBadge(c,x,y,o.c,R,'#57534e')});
    if(V.s>=1.0){const f=font12('600'),w=tw(o.n,f);C.push({p:36,layer:4,of:['place',i],r:[x-w/2-3,y+R+3,x+w/2+3,y+R+18],draw:()=>{c.font=f;c.textAlign='center';c.textBaseline='top';c.lineWidth=3.4;c.strokeStyle='rgba(255,255,255,.95)';c.strokeText(o.n,x,y+R+3);c.fillStyle='#44403c';c.fillText(o.n,x,y+R+3);}});}});
  // works of art in public space: street view only, small, names when close
  if(destOn()&&z>=3&&(W>=560||V.s>=1.6))ARTW.forEach((o,i)=>{const x=sx(o.x),y=sy(o.y);if(!on(x,y,12))return;const R=6.5;
    C.push({p:32,layer:2,r:[x-R-2,y-R-2,x+R+2,y+R+2],id:['art',i],draw:()=>iconBadge(c,x,y,'art',R,'#57534e')});
    if(V.s>=1.6){const f='italic 500 11px '+SANS(),w=tw(o.n,f);C.push({p:40,layer:4,of:['art',i],r:[x-w/2-3,y+R+3,x+w/2+3,y+R+17],draw:()=>{c.font=f;c.textAlign='center';c.textBaseline='top';c.lineWidth=3.2;c.strokeStyle='rgba(255,255,255,.95)';c.strokeText(o.n,x,y+R+3);c.fillStyle='#57534e';c.fillText(o.n,x,y+R+3);}});}});
  // named gardens: big ones from the neighbourhood view, small ones only close up
  if(!t3&&z>=2&&(destOn()||S.mode==='shade'||S.mode==='walk')){const minA=z===2?20000:V.s<1.2?3000:0;
    const seenG=new Set();GORD.forEach(i=>{const g=GARDENS[i];if(g.a<minA||seenG.has(g.n))return;const x=sx(g.x),y=sy(g.y);if(!on(x,y,0))return;seenG.add(g.n);const f='italic 500 12px '+SANS(),w=tw(g.n,f);
      C.push({p:44-Math.min(4,Math.log10(g.a)),layer:0,r:[x-w/2-3,y-8,x+w/2+3,y+8],id:['garden',i],draw:()=>{c.font=f;c.textAlign='center';c.textBaseline='middle';c.lineWidth=3;c.strokeStyle='rgba(251,250,247,.92)';c.strokeText(g.n,x,y);c.fillStyle='#2f7d4f';c.fillText(g.n,x,y);}});});}
  if(WAYS&&!t3){WAYS.useCtx(c);WAYS.labels(C,tw,on,font12);}
  // street names along the street, from the street view; main axes first
  if(!t3&&z>=3){const f=font12('500');c.font=f;const SA=STANCH;for(let k=0;k<SA.n;k++){const X0=SA.xy[2*k],Y0=SA.xy[2*k+1];const x=sx(X0),y=sy(Y0);if(!on(x,y,-20))continue;const sid=SA.sid[k],nm=SNAMES[sid];
      const w=tw(nm,f);const aw=SA.ang[k]*2*Math.PI/180,a=-Math.atan2(Math.sin(aw)*V.tk,Math.cos(aw));const ca=Math.abs(Math.cos(a)),sa=Math.abs(Math.sin(a));const hw=(w/2+3)*ca+8*sa,hh=(w/2+3)*sa+8*ca;
      C.push({p:(ROADSID.has(sid)?32:48)-Math.min(6,Math.log10(SA.slen[k]+1)),layer:3,r:[x-hw,y-hh,x+hw,y+hh],id:['street',k],of:['streetlab',k],draw:()=>{c.save();c.translate(x,y);c.rotate(a);c.font=f;c.textAlign='center';c.textBaseline='middle';c.lineWidth=3.2;c.strokeStyle='rgba(255,255,255,.95)';c.strokeText(nm,0,0);c.fillStyle='#3f3d38';c.fillText(nm,0,0);c.restore();}});}}
  // bus-stop names, very close up in the bus view
  if(S.mode==='bus'&&V.s>=1.2){for(let i=0;i<NSTOP;i++){const x=sx(BUSSTOPS.xy[2*i]),y=sy(BUSSTOPS.xy[2*i+1]);if(!on(x,y,0))continue;const nm=BUSSTOPS.n[i],f=font12('500'),w=tw(nm,f);
      C.push({p:55,layer:3,r:[x+6,y-8,x+10+w,y+8],draw:()=>{c.font=f;c.textAlign='left';c.textBaseline='middle';c.lineWidth=3;c.strokeStyle='rgba(255,255,255,.95)';c.strokeText(nm,x+8,y);c.fillStyle='#121212';c.fillText(nm,x+8,y);}});}}
  // the sea
  if(z<=2){const x=sx(-3600),y=sy(500),f='italic 500 14px '+getComputedStyle(document.body).getPropertyValue('--serif'),w=tw('הים התיכון',f);if(on(x,y,-40))C.push({p:90,layer:0,r:[x-w/2,y-10,x+w/2,y+10],draw:()=>{c.font=f;c.fillStyle='#6f8796';c.textAlign='center';c.textBaseline='middle';c.fillText('הים התיכון',x,y);}});
    const fn='italic 500 13px '+getComputedStyle(document.body).getPropertyValue('--serif');for(const o of CTX.labels){const x=sx(o.x),y=sy(o.y),w=tw(o.n,fn);if(on(x,y,-20))C.push({p:95,layer:0,r:[x-w/2,y-9,x+w/2,y+9],draw:()=>{c.font=fn;c.fillStyle='#a39d90';c.textAlign='center';c.textBaseline='middle';c.fillText(o.n,x,y);}});}}
  // greedy placement by priority
  C.sort((a,b)=>a.p-b.p);const taken=[],out=[];PLACED={dest:new Set(),st:new Set(),place:new Set(),art:new Set(),garden:new Map(),street:new Map(),hood:new Map(),lab:[]};
  const free=r=>{for(const q of taken)if(!(r[2]<q[0]||r[0]>q[2]||r[3]<q[1]||r[1]>q[3]))return false;return true;};
  // points already drawn on the map (clusters) also block labels
  for(const cl of CLUSTERS){const X=sx(cl.x),Y=sy(cl.y);taken.push([X-cl.r,Y-cl.r,X+cl.r,Y+cl.r]);}
  // map controls and the legend sit on top of the canvas: labels keep out from under them
  {const cr=cv.getBoundingClientRect();for(const el of document.querySelectorAll('#legend,.ctrl,#t3d,#tins')){const r=el.getBoundingClientRect();if(!r.width||!r.height||getComputedStyle(el).display==='none')continue;taken.push([r.left-cr.left-4,r.top-cr.top-4,r.right-cr.left+4,r.bottom-cr.top+4]);}}
  for(const it of C){if(it.force||free(it.r)){taken.push(it.r);out.push(it);if(it.id){const P_=PLACED[it.id[0]];P_ instanceof Map?P_.set(it.id[1],it.r):P_.add(it.id[1]);}if(it.of)PLACED.lab.push([it.r,...it.of]);}}
  out.sort((a,b)=>a.layer-b.layer);for(const it of out)it.draw();}
/* ---------- user-chosen places (layers tab) ---------- */
function drawPOIs(c){if(!S.pois.size||S.story&&$('#panel').dataset.tab==='story')return;const r=clamp(2.6+V.s*2.6,3,7);
  for(const pc of PCATS){if(!S.pois.has(pc.k)||pc.k==='dest')continue;const s=poiSet(pc.k),n=s.xy.length/2;
    clusterDraw(c,n,i=>s.g&&s.g[i]||!poiKeep(pc.k,s.xy[2*i],s.xy[2*i+1])?null:s.xy[2*i],i=>s.xy[2*i+1],(c,i)=>{const x=s.xy[2*i],y=s.xy[2*i+1];if(poiKeep(pc.k,x,y)===2){poiMark(c,sx(x),sy(y),V.s>=0.5?9.5:r*1.5,pc,true);}else poiMark(c,sx(x),sy(y),V.s>=0.5?8:r,pc);},pc.col,pc.label);}}
/* which stations are shown (and clickable) in the current mode */
function stationOn(i){const l=P.rail_future.l[i],fut=l==='סגול'||l==='ירוק';if(S.origin)return !fut||S.future;
  if(S.mode==='rail')return true;if(fut&&!S.future)return false;if(S.mode==='bus')return V.s>=0.15;if(S.mode==='bike'||S.mode==='build'||S.mode==='shade')return false;return V.s>=0.3;}
/* ---------- buildings in 3D (tilted, extruded by floors) ---------- */
function draw3D(c){const{xy,st,ex}=BL.bld;const[x0,y0,x1,y1]=viewRect(80/V.s);const vis=[];
  for(let i=0;i<BL.bld.n;i++){const fx=BLD_CX[i],fy=BLD_CY[i];if(fx<x0||fx>x1||fy<y0-160||fy>y1)continue;vis.push(i);}
  vis.sort((a,b)=>BLD_Y[b]-BLD_Y[a]);const k=V.s*3.1*Math.sqrt(1-V.tk*V.tk);const LX=-0.55,LY=0.83;
  const fade=clamp((V.s-0.42)/0.25,0,1);c.globalAlpha=0.35+0.65*fade;
  for(const i of vis){const a=st[i],b=st[i+1],f=Math.max(1,ex[i]||1),h=f*k;const n=(b-a)/2;const ptsx=new Float32Array(n),ptsy=new Float32Array(n);for(let q=0;q<n;q++){ptsx[q]=sx(xy[a+2*q]);ptsy[q]=sy(xy[a+2*q+1]);}
    let area=0;for(let q=0;q<n;q++){const r=(q+1)%n;area+=ptsx[q]*ptsy[r]-ptsx[r]*ptsy[q];}const ccw=area<0;
    const base=f<=2?[232,227,217]:f<=5?[222,216,204]:f<=10?[207,199,184]:f<=20?[186,176,159]:[160,150,134];
    if(h>0.6){const walls=[];for(let q=0;q<n;q++){const r=(q+1)%n;const dx=ptsx[r]-ptsx[q],dy=ptsy[r]-ptsy[q];let nx=dy,ny=-dx;if(!ccw){nx=-nx;ny=-ny;}const L=Math.hypot(nx,ny)||1;nx/=L;ny/=L;if(ny<-0.05)continue;walls.push([q,r,(nx*LX+ny*LY+1)/2,(ptsy[q]+ptsy[r])/2]);}
      walls.sort((u,v)=>u[3]-v[3]);
      for(const [q,r,l] of walls){const sh=0.6+0.4*l;c.fillStyle='rgb('+base.map(v=>Math.round(v*sh)).join(',')+')';c.beginPath();c.moveTo(ptsx[q],ptsy[q]);c.lineTo(ptsx[r],ptsy[r]);c.lineTo(ptsx[r],ptsy[r]-h);c.lineTo(ptsx[q],ptsy[q]-h);c.closePath();c.fill();}}
    c.beginPath();c.moveTo(ptsx[0],ptsy[0]-h);for(let q=1;q<n;q++)c.lineTo(ptsx[q],ptsy[q]-h);c.closePath();c.fillStyle='rgb('+base.map(v=>Math.min(255,v+16)).join(',')+')';c.fill();if(V.s>0.7){c.strokeStyle='rgba(110,100,85,.35)';c.lineWidth=.6;c.stroke();}}
  c.globalAlpha=1;}

/* ---------- frame ---------- */
function render(){if(!W)return;ctx.setTransform(DPR,0,0,DPR,0,0);
  if(!sceneKey||sceneKey.ver!==VER||sceneKey.tk!==V.tk){renderScene();}
  if(sceneKey.cx===V.cx&&sceneKey.cy===V.cy&&sceneKey.s===V.s)ctx.drawImage(scene,0,0,W,H);
  else if((V.s/sceneKey.s>1.35||V.s/sceneKey.s<0.74)&&sceneMs<40){renderScene();ctx.drawImage(scene,0,0,W,H);}
  else{const k=V.s/sceneKey.s;ctx.fillStyle='#e9e5db';ctx.fillRect(0,0,W,H);const dx=W/2-W/2*k+(sceneKey.cx-V.cx)*V.s,dy=H/2-H/2*k-(sceneKey.cy-V.cy)*V.s*V.tk;ctx.drawImage(scene,dx,dy,W*k,H*k);scheduleScene();}
  drawOverlay(ctx);if((S.prof||S.ent)&&!(S.ent&&S.ent.t==='station')&&!S.arg&&!STRONG.holds()&&sceneKey.cx===V.cx&&sceneKey.cy===V.cy&&sceneKey.s===V.s){const k=scene.width/W;for(const q of PLACED.hood.values()){const[x0,y0,x1,y1]=q;if(x0>=0&&y0>=0&&x1<=W&&y1<=H)ctx.drawImage(scene,(x0+4)*k,y0*k,(x1-x0-8)*k,(y1-y0)*k,x0+4,y0,x1-x0-8,y1-y0);}}drawScale();}
window.__sceneMs=()=>sceneMs;function scheduleScene(){if(sceneTimer)return;const snap=V.cx+','+V.cy+','+V.s;sceneTimer=setTimeout(()=>{sceneTimer=null;if(snap!==V.cx+','+V.cy+','+V.s){scheduleScene();return;}sceneKey=null;renderScene();dirty=true;},130);}
function drawOverlay(c){CHG.compare(c);CHG.moving(c);CHG.sync();{const far3=V.s<0.6&&!S.tilt;if(mapEl.classList.contains('t3far')!==far3)mapEl.classList.toggle('t3far',far3);/* only on a change: the class list is watched */}c.lineCap='round';c.lineJoin='round';storyOverlay(c);LINE.draw(c);focusWash(c);const argOn=typeof ARG!=='undefined'&&!!ARG.live();
  if(S.hover&&S.hover.hood&&S.hover.hood.i!==S.selHood){c.beginPath();hoodPath(c,S.hover.hood);c.strokeStyle=S.scen?'#8d8980':'#8d8980';c.lineWidth=1.6;c.stroke();}
  if(S.hover&&S.hover.way!=null&&!(S.ent&&S.ent.t==='way'&&S.ent.i===S.hover.way))WAYS.mark(c,S.hover.way,false);if(S.ent&&S.ent.t==='way')WAYS.mark(c,S.ent.i,true);
  if(PATHS){if(S.hover&&S.hover.path!=null&&!(S.ent&&S.ent.t==='path'&&S.ent.i===S.hover.path))PATHS.mark(c,S.hover.path,false);if(S.ent&&S.ent.t==='path')PATHS.mark(c,S.ent.i,true);if(S.ent&&S.ent.t==='pgroup')PGROUPS.mark(c,S.ent.i);}
  STRONG.draw(c);if(PATHMAP)PATHMAP.overlay(c);
  if(S.scen&&S.hover&&S.hover.e!=null)SCN.lit(c,[S.hover.e],Math.max(4,V.s*8));
  else if(S.hover&&S.hover.e!=null){const e=S.hover.e,a=E[2*e],b=E[2*e+1];rampStroke(c,[e],Math.max(5,V.s*10));}
  const roadPath=r=>{c.beginPath();for(const arr of [r.edges,r.link])for(const e of arr){const a=E[2*e],b=E[2*e+1];c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));}};
  if(S.scen&&S.hover&&S.hover.road!=null&&S.hover.road!==S.road)SCN.lit(c,ROADS[S.hover.road].edges,Math.max(4,V.s*8));
  else if(S.hover&&S.hover.road!=null&&S.hover.road!==S.road)rampStroke(c,ROADS[S.hover.road].edges,Math.max(4,V.s*8));
  const streetPath=sid=>{c.beginPath();for(const e of streetEdges(sid)){const a=E[2*e],b=E[2*e+1];c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));}};
  if(S.scen&&S.hover&&S.hover.street!=null&&!(S.prof&&S.prof.sid===S.hover.street))SCN.lit(c,streetEdges(S.hover.street),Math.max(4,V.s*8));
  else if(S.hover&&S.hover.street!=null&&!(S.prof&&S.prof.sid===S.hover.street))rampStroke(c,streetEdges(S.hover.street),Math.max(4,V.s*8));
  if(argOn)ARG.draw(c);
  if(S.scen&&S.prof&&!S.cfocus&&!argOn)SCN.lit(c,[...S.prof.edges,...S.prof.link],Math.max(4,V.s*9));
  else if(S.prof&&!S.cfocus&&!argOn)rampStroke(c,[...S.prof.edges,...S.prof.link],Math.max(5,V.s*10),true);
  if(S.scen&&S.ent&&S.ent.t==='cand')SCN.lit(c,CAND[S.ent.i].ed,Math.max(4,V.s*9));
  else if(S.ent&&S.ent.t==='cand')rampStroke(c,CAND[S.ent.i].ed,Math.max(4,V.s*9));
  drawEntLink(c);drawEntFuture(c);
  if(S.scen&&S.ent&&S.ent.t==='seg')SCN.lit(c,[S.ent.e],Math.max(7,V.s*12));
  else if(S.ent&&S.ent.t==='seg')rampStroke(c,[S.ent.e],Math.max(7,V.s*12),true);
  if(S.ent&&(S.ent.t==='station'||S.ent.t==='stop'||S.ent.t==='lot'||S.ent.t==='ahz')){const p=entXY(S.ent);if(p){c.beginPath();c.arc(sx(p[0]),sy(p[1]),12,0,7);c.strokeStyle='#57534e';c.lineWidth=2.5;c.stroke();}}
  if(S.cfocus&&S.prof)drawCompFocus(c);
  fixOverlay(c);if(typeof walkOverlay==='function')walkOverlay(c);mlOverlay(c);nbArrows(c);
  if(S.cursor!=null){const x=sx(NXY[2*S.cursor]),y=sy(NXY[2*S.cursor+1]);dot(c,x,y,11,'rgba(87,83,78,.18)');dot(c,x,y,6,'#fff','#57534e',3);}
  if(S.origin){const x=sx(S.origin.x),y=sy(S.origin.y);const t=(performance.now()%2000)/2000;c.beginPath();c.arc(x,y,8+t*26,0,7);c.strokeStyle='rgba(87,83,78,'+(0.5*(1-t))+')';c.lineWidth=2;c.stroke();dirty=true;dot(c,x,y,6,'#121212','#fff',2);
    if(S.nearest&&V.s>0.18&&!argOn){c.font='600 12px '+SANS();c.textAlign='center';c.textBaseline='bottom';const placed=[];
      for(const nr of S.nearest){if(!nr||nr.i<0||!DAILY.includes(nr.k))continue;const p=P[nr.k];const px=sx(p.xy[2*nr.i]),py=sy(p.xy[2*nr.i+1]);dot(c,px,py,5,'#fff','#57534e',2.2);
        const lb=CAT[nr.k].one+' · '+fmtMin(nr.t),tw=c.measureText(lb).width,rc=[px-tw/2-2,py-21,px+tw/2+2,py-6];if(placed.some(q=>!(rc[2]<q[0]||rc[0]>q[2]||rc[3]<q[1]||rc[1]>q[3])))continue;placed.push(rc);c.lineWidth=3;c.strokeStyle='rgba(255,255,255,.95)';c.strokeText(lb,px,py-8);c.fillStyle='#121212';c.fillText(lb,px,py-8);}}}}
function drawScale(){if(!(V.s>0)||!isFinite(V.s))return;const target=110/V.s,p=Math.pow(10,Math.floor(Math.log10(target)));let v=p;for(const m of[1,2,5,10])if(m*p<=target)v=m*p;$('#scale').innerHTML=(v>=1000?(v/1000)+' ק״מ':v+' מ׳')+'<i style="width:'+(v*V.s).toFixed(0)+'px"></i>';}
/* the next frame is asked for first, so an error in one frame does not freeze the map; behind a story that covers the whole phone nothing is drawn */
function loop(){requestAnimationFrame(loop);if(dirty&&!MOB.covers()){dirty=false;render();}}

/* ---------- interaction ---------- */
const ptrs=new Map();let drag=null,moved=0,pinch=null,anim=null;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.offsetX,y:e.offsetY});moved=0;anim=null;
  if(ptrs.size===1)drag={x:e.offsetX,y:e.offsetY,cx:V.cx,cy:V.cy};
  if(ptrs.size===2){const[a,b]=[...ptrs.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),s:V.s,wx:wx((a.x+b.x)/2),wy:wy((a.y+b.y)/2)};drag=null;}});
cv.addEventListener('pointermove',e=>{if(ptrs.has(e.pointerId))ptrs.set(e.pointerId,{x:e.offsetX,y:e.offsetY});
  if(pinch&&ptrs.size===2){const[a,b]=[...ptrs.values()];V.s=clampS(pinch.s*Math.hypot(a.x-b.x,a.y-b.y)/pinch.d);const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;V.cx=pinch.wx-(mx-W/2)/V.s;V.cy=pinch.wy+(my-H/2)/(V.s*V.tk);moved=99;dirty=true;return;}
  if(drag){const dx=e.offsetX-drag.x,dy=e.offsetY-drag.y;moved=Math.max(moved,Math.hypot(dx,dy));if(moved>(e.pointerType==='touch'?10:3)){cv.classList.add('drag');V.cx=drag.cx-dx/V.s;V.cy=drag.cy+dy/(V.s*V.tk);dirty=true;}return;}
  if(e.pointerType==='mouse')hoverAt(e.offsetX,e.offsetY);});
function endPtr(e){if(!ptrs.has(e.pointerId))return;ptrs.delete(e.pointerId);cv.classList.remove('drag');hideTip();
  if(drag&&moved<=(e.pointerType==='touch'?10:3)&&ptrs.size===0)clickAt(e.offsetX,e.offsetY);
  if(ptrs.size<2)pinch=null;if(ptrs.size===0)drag=null;else if(ptrs.size===1){const p=[...ptrs.values()][0];drag={x:p.x,y:p.y,cx:V.cx,cy:V.cy};moved=99;}}
cv.addEventListener('pointerup',endPtr);cv.addEventListener('pointercancel',endPtr);
cv.addEventListener('pointerleave',()=>{S.hover=null;hideTip();dirty=true;});
cv.addEventListener('wheel',e=>{e.preventDefault();anim=null;zoomAt(e.offsetX,e.offsetY,Math.exp(-e.deltaY*(e.deltaMode===1?0.05:0.0016)));},{passive:false});
function clampS(s){return Math.max(0.03,Math.min(8,s));}
function zoomAt(px,py,k){const x=wx(px),y=wy(py);V.s=clampS(V.s*k);V.cx=x-(px-W/2)/V.s;V.cy=y+(py-H/2)/(V.s*V.tk);dirty=true;}
function flyTo(cx,cy,s,ms,tk){if(NAV.quiet)return;ms=ms||700;const a={...V},id={};anim=id;const tk1=tk==null?V.tk:tk;let t0=null;
  /* the clock starts on the first frame: a frame's timestamp can be earlier than the call (after a heavy card render),
     and a negative u would run the easing backwards, far past the start: the map jumped away and the scale read 1e+245 km */
  const step=now=>{if(anim!==id)return;if(t0===null)t0=now;let u=Math.max(0,Math.min(1,(now-t0)/ms));u=u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;V.s=Math.exp(Math.log(a.s)+(Math.log(s)-Math.log(a.s))*u);V.cx=a.cx+(cx-a.cx)*u;V.cy=a.cy+(cy-a.cy)*u;V.tk=a.tk+(tk1-a.tk)*u;dirty=true;if(u<1)requestAnimationFrame(step);else{anim=null;sceneKey=null;dirty=true;}};requestAnimationFrame(step);}

/* ---------- projects layer (build mode) ---------- */
function ringPath(c,r){c.moveTo(sx(r[0]),sy(r[1]));for(let k=2;k<r.length;k+=2)c.lineTo(sx(r[k]),sy(r[k+1]));c.closePath();}
function drawProjects(c){const B=S.build;
  if(B.has('taba')){c.lineWidth=1.4;for(const t of TABA){if(!inView(t.x,t.y,400))continue;c.beginPath();for(const r of t.r)ringPath(c,r);c.fillStyle=t.area>3e5?'rgba(87,83,78,.03)':'rgba(87,83,78,.08)';c.fill('evenodd');c.strokeStyle='rgba(87,83,78,.7)';c.setLineDash([5,3]);c.stroke();c.setLineDash([]);}}
  if(B.has('permits')){const R=PERM.rows;const r=clamp(1.8+V.s*2,2.4,5);const idx=[];R.forEach((q,i)=>{if(q[2]<=2)idx.push(i);});
    clusterDraw(c,idx.length,j=>R[idx[j]][0],j=>R[idx[j]][1],(c,j)=>{const q=R[idx[j]];dot(c,sx(q[0]),sy(q[1]),r,PSTG_COL[q[2]]);},'#77746c','בקשות והיתרים',84);}
  if(B.has('constr')){for(const o of CONSTR){if(!inView(o.x,o.y,60))continue;const x=sx(o.x),y=sy(o.y);if(V.s>0.5){c.beginPath();for(const r of o.r)ringPath(c,r);c.fillStyle='rgba(87,83,78,.28)';c.fill();c.strokeStyle='#57534e';c.lineWidth=1.2;c.stroke();}
    const rr=V.s<0.15?2.2:clamp(2.5+V.s*2.5,3,6);c.beginPath();c.moveTo(x,y-rr*1.2);c.lineTo(x+rr,y+rr*.8);c.lineTo(x-rr,y+rr*.8);c.closePath();c.fillStyle='#121212';c.fill();if(V.s>=0.15){c.strokeStyle='#fff';c.lineWidth=1;c.stroke();}}}
  if(B.has('afford')){for(const o of AFF){if(!inView(o.x,o.y))continue;dot(c,sx(o.x),sy(o.y),V.s<0.2?3:5,'#fff','#57534e',2);}}
  if(B.has('roadworks')){c.strokeStyle='#57534e';c.lineWidth=Math.max(2,V.s*5);c.setLineDash([4,3]);c.beginPath();for(const o of RW)for(const l of o.l){c.moveTo(sx(l[0]),sy(l[1]));for(let k=2;k<l.length;k+=2)c.lineTo(sx(l[k]),sy(l[k+1]));}c.stroke();c.setLineDash([]);}}

/* bus lens: observed speeds (Open Bus) and bus-lane candidates */
S.busSpeed=false;
const obOK=e=>OB&&OBN[e]>=OB_MIN&&OBV[e]>0;
const colSpeed=v=>colRG(clamp((v-5)/20,0,1));
function drawBusSpeed(c,lw){const W5=[[1,10,0.9],[10,30,1.6],[30,60,2.6],[60,100,3.6],[100,1e9,4.8]];
  for(const[a,b,wk] of W5){const groups=new Map();const[X0,Y0,X1,Y1]=viewRect(40/V.s);
    for(let e=0;e<M;e++){const v=EBUSP[e]/2;if(v<a||v>=b)continue;const ax=NXY[2*E[2*e]],ay=NXY[2*E[2*e]+1],dx=NXY[2*E[2*e+1]],dy=NXY[2*E[2*e+1]+1];if((ax<X0&&dx<X0)||(ax>X1&&dx>X1)||(ay<Y0&&dy<Y0)||(ay>Y1&&dy>Y1))continue;
      const key=obOK(e)?Math.round(clamp((OBV[e]-5)/20,0,1)*10):-1;let g=groups.get(key);if(!g){g=[];groups.set(key,g);}g.push(e);}
    for(const[key,es] of groups){c.strokeStyle=key<0?'#b9c3d3':colRG(key/10);c.lineWidth=Math.max(1.2,lw*0.6*wk);c.beginPath();for(const e of es){c.moveTo(sx(NXY[2*E[2*e]]),sy(NXY[2*E[2*e]+1]));c.lineTo(sx(NXY[2*E[2*e+1]]),sy(NXY[2*E[2*e+1]+1]));}c.stroke();}}}
function ED_OB_AREA(ed){if(!OB)return '';let d=0,t=0,dl=0,tl=0,dn=0,tn=0,cr=0,ct=0;
  for(const e of ed){if(!obOK(e)||EBUSP[e]<120)continue;const w=EW[e];d+=w;t+=w/OBV[e];cr+=OBC[e]*w;ct+=w;if(EBL[e]){dl+=w;tl+=w/OBV[e];}else{dn+=w;tn+=w/OBV[e];}}
  if(ct<300)return '';const sp=d/t,spl=tl?dl/tl:NaN,spn=tn?dn/tn:NaN;
  const rk=streetRank(ed.filter(e=>obOK(e)&&EBUSP[e]>=60),e=>OBV[e],150).sort((a,b)=>a.v-b.v).slice(0,5);
  return '<section>'+lbl('מהירות האוטובוסים בפועל','בקרים 7–9, 14–17.12')+tiles([[Math.round(sp),'קמ״ש בממוצע','ברחובות עם 60 אוטובוסים ומעלה בשעת שיא. כולל עצירות בתחנות ורמזורים.',colSpeed(sp)],
      [Math.round(cr/ct)+'%','מהזמן מתחת ל-10 קמ״ש','זחילה, עמידה בתחנה או ברמזור'],[isFinite(spl)&&isFinite(spn)?Math.round(spl)+' / '+Math.round(spn):'—','קמ״ש עם נת״צ / בלי','השוואה תיאורית בין מקטעים עם נת״צ למקטעים בלי, באזור שעל המסך. היא לא מוכיחה מה יקרה אם יוסיפו נת״צ.']])+
    (rk.length?lbl('המקטעים האיטיים ביותר כאן','קמ״ש')+streetRows(rk,o=>Math.round(o.v),o=>colSpeed(o.v)):'')+'</section>';}
S.showCand=true;
const ob0OK=e=>OBV0&&OBN0[e]>=(OB.min0||8)&&OBV0[e]>0&&obOK(e);
const fmtSec=s=>s<60?Math.round(s)+' שנ׳':(s/60).toFixed(s<600?1:0).replace('.0','')+' דק׳';
function drawCandidates(c,lw){if(!CAND.length||!S.showCand)return;c.setLineDash([7,5]);c.lineCap='butt';
  CAND.forEach(k=>rampStroke(c,k.ed,Math.max(3,lw*1.6)));c.setLineDash([]);c.lineCap='round';}
function candInArea(){return CAND.map((k,i)=>({k,i})).filter(o=>AREA&&Array.from(o.k.ed).some(e=>AREA.f(EMX[e],EMY[e],e)));}
function candSection(){if(!CAND.length)return '';let list=candInArea(),scope='באזור שעל המסך';if(!list.length){if(!cityView())return '';list=CAND.map((k,i)=>({k,i}));scope='בכל העיר';}list=[...list].sort((a,b)=>(b.k.run||0)-(a.k.run||0));
  return '<section>'+lbl('איפה נת״צ ישלים הכי הרבה','נת״צ רציף אחרי ההשלמה')+'<div class="srank">'+list.slice(0,5).map(o=>'<button data-cand="'+o.i+'" data-tip="'+esc(o.k.bph+' אוטובוסים לשעה. בשיא '+o.k.vp+' קמ״ש, מוקדם בבוקר '+o.k.v0+' קמ״ש. עד '+fmtSec(o.k.dps)+' לכל אוטובוס')+'"><i style="background:#121212"></i><span>'+esc(o.k.n)+' <small class="num">'+(o.k.len/1000).toFixed(1)+' ק״מ · '+nice(o.k.bmh)+' דק׳ אבודות בכל שעה'+(CITYP.on(o.k.ed,'lane')?' · גם בתוכנית העירייה':'')+'</small></span><b class="num">'+((o.k.run||o.k.len)/1000).toFixed(1)+' ק״מ</b></button>').join('')+'</div>'+
    how(scope+': מקטעים עם 60 אוטובוסים ומעלה בשעת שיא, בלי נת״צ, שבהם הפקק מעכב אוטובוסים. הדירוג: אורך הנת״צ הרציף שייווצר, כלומר המקטע עצמו ועוד נת״צים קיימים שממשיכים אותו באותו כיוון. נת״צ רציף חוסך יותר מאיים קצרים.')+'</section>';}
function candCard(i){const k=CAND[i];S.ent={t:'cand',i};bump();
  showCard(head('נת״צ ב'+k.n,'הצעה · '+fmtM(k.len))+FIX.lead('b-'+i)+PCL.html('cand'+i,PCL.lane(k))+
    '<section class="foot">'+src('מקורות: מיקומי אוטובוסים בפועל ממאגר Open Bus של הסדנא לידע ציבורי, 14–17.12.2026 (7:00–9:00 ו-5:00–6:30); תדירות: GTFS משרד התחבורה; נת״צים: GIS עיריית תל אביב-יפו. אין נתון פתוח על מספר הנוסעים, ולכן אי אפשר לתרגם את ההפסד לשעות נוסע.')+'</section>',p=>PCL.bind(p));
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const e of k.ed){x0=Math.min(x0,EMX[e]);x1=Math.max(x1,EMX[e]);y0=Math.min(y0,EMY[e]);y1=Math.max(y1,EMY[e]);}const t=fitBB([x0-200,y0-200,x1+200,y1+200],40);flyTo(t.cx,t.cy,Math.min(t.s,1.2));}

