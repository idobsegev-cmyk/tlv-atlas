(function(){
/* util: DOM helpers, decoding, formatting, small maths. No state, no data. */
"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const fmt=new Intl.NumberFormat('he-IL');
function dec(s,T){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer);}
/* "in" a street whose name opens with ה reads "ברחוב הירקון", not "בהירקון". Filled once the street names are known; names of hills ("הר ציון") stay */
let HE_ST=null;
function inSt(t){if(!HE_ST||!/ב(\u2063\d+\u2064)?ה/.test(t))return t;
  return t.replace(/(^|[\s"״(,:>*])ב(\u2063\d+\u2064)?(ה[^\u2063<.,:;()*·]*)/g,(m,a,ml,rest)=>{const w=rest.split(' ');for(let n=Math.min(4,w.length);n>0;n--)if(HE_ST.has(w.slice(0,n).join(' ')))return a+'ברחוב '+(ml||'')+rest;return m;});}
function esc(s){return inSt(String(s)).replace(/\u2063\d+\u2064([^\u2063]*)\u2063/g,'$1').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
const clamp=(v,a,b)=>v<a?a:v>b?b:v;

const LRI=t=>'\u2066'+t+'\u2069';
const nice=v=>{if(!isFinite(v))return '—';v=Math.round(v);const a=Math.abs(v),r=a<100?1:a<1000?10:a<10000?100:1000;return fmt.format(Math.round(v/r)*r);};
function fmtMin(t){if(!isFinite(t))return '—';if(t<1)return 'פחות מדקה';return Math.round(t)===1?'דקה':Math.round(t)+' דק׳';}
function segDistW(px,py,x0,y0,x1,y1){const dx=x1-x0,dy=y1-y0,L=dx*dx+dy*dy||1;let t=((px-x0)*dx+(py-y0)*dy)/L;t=clamp(t,0,1);return Math.hypot(px-x0-t*dx,py-y0-t*dy);}
const goodName=nm=>!!nm&&/[א-תA-Za-z]/.test(nm)&&!/\d{2,}|^\d+$|,|בלי שם|^הולכי רגל$|^(כניסה|גישה)[ -]/.test(nm);/* not a name: register numbers, ramp and car-park notes */
/* change against today, shown only in the 2031 view: ▲3 / ▼2. lowerBetter flips the colour (noise, walking minutes) */
const dlt=(v1,v0,k=100,unit='',dec=0,lowerBetter=false)=>{if(!S.future||v1!==v1||v0!==v0||v1==null||v0==null)return '';const d=+((v1-v0)*k).toFixed(dec);if(Math.abs(d)<(dec?Math.pow(10,-dec):1))return '<span class="dl eq" data-tip="כמו היום">=</span>';const good=lowerBetter?d<0:d>0;return '<span class="dl '+(good?'up':'dn')+'" data-tip="השינוי לעומת היום">'+(d>0?'▲':'▼')+LRI((Math.abs(d)>=100?nice(Math.abs(d)):Math.abs(d).toLocaleString('he-IL'))+unit)+'</span>';};
const meanN=(ed,fn)=>{let s=0,w=0;for(const e of ed){const v=fn(e);if(v!==v)continue;s+=v*EW[e];w+=EW[e];}return w?s/w:NaN;};
const meanE=(ed,fn)=>{let s=0,w=0;for(const e of ed){s+=fn(e)*EW[e];w+=EW[e];}return w?s/w:NaN;};
const shareE=(ed,fn)=>{let s=0,w=0;for(const e of ed){if(fn(e))s+=EW[e];w+=EW[e];}return w?s/w*100:NaN;};
const sumE=(ed,fn)=>{let s=0;for(const e of ed)if(fn(e))s+=EW[e];return s;};

/* design tokens: every colour that carries meaning, and the ramps. CSS tokens live in template.html :root */
/* ---------- colours: one diverging ramp, red = weak, green = strong ---------- */
/* colour-blind-safe (21.12.2026): red to sand to teal-green, made in OKLCH; ends and steps 0.3 apart stay >= 8 dE (OKLab x100) under deutan, protan and tritan simulation (the old ramp: 4) */
const RG=[[0,[158,20,30]],[0.25,[223,116,33]],[0.5,[234,220,150]],[0.75,[41,160,119]],[1,[0,86,87]]];
function ramp(t,st){if(t<=st[0][0])return st[0][1];for(let i=1;i<st.length;i++){if(t<=st[i][0]){const[a,ca]=st[i-1],[b,cb]=st[i];const u=(t-a)/(b-a);return ca.map((v,k)=>Math.round(v+(cb[k]-v)*u));}}return st[st.length-1][1];}
const rgb=a=>'rgb('+a.join(',')+')';
const colRG=t=>rgb(ramp(clamp(t,0,1),RG));
const colMin=t=>colRG(1-clamp(t,0,20)/20);
const NEU=[[0,[236,233,226]],[0.25,[196,205,214]],[0.5,[136,156,180]],[0.75,[71,96,135]],[1,[24,38,70]]];
const colNeu=t=>rgb(ramp(clamp(t,0,1),NEU));
const MUTED='#dcd7cc';
const BLD_COL=['#ebe7de','#e3ded3','#d8d2c5','#c9c1b0'];
const LINECOL={'אדום':'#d1253a','סגול':'#7c4ea6','ירוק':'#24995a','rail':'#3b3935'};
const PSTG_COL=['#c9c4b8','#8d8980','#121212','#e4e0d6','#4a4742'];/* the later the stage, the darker */
const GRPC=['#a8a49a','#121212','#44423d','#77746c','#8d8980','#a8a49a','#d9d5cb'];/* kinds of business, in ink */
const colShade=v=>colRG(Math.min(1,v/60));const NCOL=['#cfcac0'].concat([1,0.8,0.55,0.3,0.1,0].map(colRG));
/* named colours used by the illustration and the bus-lane layer */
const DELTA_COL=f=>rgb(ramp(f,[[0,[205,232,211]],[0.5,[64,160,98]],[1,[10,92,52]]]));
const TOK={ink:'#121212',fut:'#0f8a5f',sea:'#d3e2ea',neigh:'#f1eee7',neighEdge:'#d3ccbd',busLaneCand:'#121212',
  ill:{side:'#ece7dc',road:'#b8b3a9',green:'#cfe3c3',bike:'#3fa664',bus:'#1f4fa8',yel:'#f2c230',median:'#ddd6c6',medianEdge:'#c9c1ae',bld:'#dcd5c7',walkway:'#efe6d2',bldEdge:'#cdc5b4',paper:'#f3efe6'}};

/* data: decode the embedded JSON once into typed arrays and lookup tables. Read-only after load. */
const J=id=>{const t=document.getElementById(id).textContent;return JSON.parse(id==='d-core'?t:t.replace(/שדה יצחק/g,'יצחק שדה').replace(/להטיילת/g,'לטיילת'));};/* the register writes this street surname first */
const CORE=J('d-core'),BASE=J('d-base'),SHADE=J('d-shade'),X=J('d-extra'),MO=J('d-more'),V3=J('d-v3'),RT=J('d-routes'),LB=J('d-lbl'),LZ=J('d-lens');
/* ---------- graph ---------- */
const NXY=dec(CORE.nodes,Float32Array),N=NXY.length/2;
const E=dec(CORE.edges,Int32Array),EW=dec(CORE.ew,Float32Array),M=EW.length;
const ES=dec(CORE.e_street,Uint16Array),SNAMES=CORE.snames,SNAMES0=CORE.snames0;/* SNAMES0: the municipal register's order (surname first), for search and old links */
/* register slips: one street entered under two ids, and names left surname first or as a clerk's note */
{const NM=[['שדה יצחק','יצחק שדה'],['קרוא ברוך','ברוך קרוא'],['פוחובסקי (לאון) אריה ד','ד״ר אריה (לאון) פוחובסקי']];
  for(const[a,b] of NM){const i=SNAMES.indexOf(a);if(i<0)continue;const j=SNAMES.indexOf(b);if(j>=0&&j!==i){for(let e=0;e<M;e++)if(ES[e]===j)ES[e]=i;SNAMES[j]='';}SNAMES[i]=b;}
  const h=SNAMES.indexOf('דרך השלום'),h2=SNAMES.indexOf('דרך השלום',h+1);if(h>=0&&h2>=0){for(let e=0;e<M;e++)if(ES[e]===h2)ES[e]=h;SNAMES[h2]='';}}
const off=new Int32Array(N+1);for(let e=0;e<M;e++){off[E[2*e]+1]++;off[E[2*e+1]+1]++;}for(let i=0;i<N;i++)off[i+1]+=off[i];
const adj=new Int32Array(2*M),adw=new Float32Array(2*M),ade=new Int32Array(2*M);{const f=off.slice(0,N);for(let e=0;e<M;e++){const a=E[2*e],b=E[2*e+1],w=EW[e];adj[f[a]]=b;adw[f[a]]=w;ade[f[a]++]=e;adj[f[b]]=a;adw[f[b]]=w;ade[f[b]++]=e;}}
/* ---------- neighborhoods ---------- */
const HOODS=CORE.hoods.map((h,i)=>{const rings=h.rings.map(r=>Float32Array.from(r));let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9,bi=0,best=0;
  rings.forEach((r,ri)=>{if(r.length>best){best=r.length;bi=ri;}for(let k=0;k<r.length;k+=2){x0=Math.min(x0,r[k]);x1=Math.max(x1,r[k]);y0=Math.min(y0,r[k+1]);y1=Math.max(y1,r[k+1]);}});
  const rr=rings[bi];let A=0,cx=0,cy=0;for(let k=0,j=rr.length-2;k<rr.length;j=k,k+=2){const f=rr[j]*rr[k+1]-rr[k]*rr[j+1];A+=f;cx+=(rr[j]+rr[k])*f;cy+=(rr[j+1]+rr[k+1])*f;}
  const name=h.name.trim().replace(/^'(.*)$/,"$1'").replace(/-(?=החלק|סביבת|צומת)/g,' – ').replace(/\s+-\s*|\s*-\s+/g,' – ').replace(/,(?=\S)/g,', ').replace(/'/g,'׳').replace(/^\((.*) \((.*)$/,'$1 ($2)');
  return{i,name,rings,bb:[x0,y0,x1,y1],c:A?[cx/(3*A),cy/(3*A)]:[(x0+x1)/2,(y0+y1)/2],x:X.hoods[i]};});
/* ---------- POIs ---------- */
const P={};
for(const [k,r] of Object.entries(CORE.pois))P[k]={xy:dec(r.xy,Float32Array),node:dec(r.node,Int32Array),off:dec(r.off,Float32Array),n:r.n,a:r.a,l:r.l,g:r.g};
for(const [k,r] of Object.entries(X.route))P[k]={xy:Float32Array.from(dec(r.xy,Int16Array)),node:dec(r.node,Int32Array),off:dec(r.off,Float32Array),n:r.n,a:r.n.map(()=>''),l:r.n.map(()=>''),g:r.n.map(()=>k==='bigpark'?1:0),h:dec(r.h,Uint8Array)};
const LYR={};for(const [k,r] of Object.entries(X.layers))LYR[k]={xy:Float32Array.from(dec(r.xy,Int16Array)),n:r.n||null,h:dec(r.h,Uint8Array),sp:r.sp?dec(r.sp,Uint8Array):null,splist:r.splist||null};
for(const k of Object.keys(P))if(!P[k].h){const p=P[k],h=new Uint8Array(p.n.length);for(let i=0;i<h.length;i++){const hh=hoodAt(p.xy[2*i],p.xy[2*i+1]);h[i]=hh?hh.i:255;}p.h=h;}

/* ---------- addresses ---------- */
const AXY=dec(CORE.a_xy,Float32Array),ANODE=dec(CORE.a_node,Int32Array),AOFF=dec(CORE.a_off,Float32Array),AHOOD=dec(CORE.a_hood,Uint8Array);
const ASTR=dec(CORE.a_street,Uint16Array),ANUM=dec(CORE.a_num,Uint16Array),AENT=CORE.a_ent,ANAMES=CORE.anames,NA=ANODE.length;
const APOP=dec(X.a_pop,Float32Array);
const hoodAddr=HOODS.map(()=>[]);for(let j=0;j<NA;j++){const h=AHOOD[j];if(h<255)hoodAddr[h].push(j);}
const hoodIdx=hoodAddr.map(a=>Int32Array.from(a));
const HPOP=HOODS.map((h,i)=>{let s=0;for(const j of hoodIdx[i])s+=APOP[j];return s;});
const TOTPOP=APOP.reduce((a,b)=>a+b,0);

/* ---------- node / edge indicators ---------- */
const NHOOD=dec(X.node_hood,Uint8Array),NACT=dec(X.node_act,Uint16Array),NBIKE=dec(X.node_bike,Uint16Array);
/* section 27: daytime noise on the sidewalk (dB), vehicles a day (hundreds) and where the traffic figure comes from: 2 counted here, 1 counted on the street, 0 estimate, 3 no cars */
const ENDB=dec(LZ.noise_db,Uint8Array),EVEH=dec(LZ.veh,Uint16Array),EVSRC=dec(LZ.veh_src,Uint8Array);
const ENOISE=Uint8Array.from(ENDB,d=>d<=55?1:d<=60?2:d<=65?3:d<=70?4:d<=75?5:6),EBIKE=dec(LZ.edge_bike,Uint8Array),EACT40=dec(X.edge_act40,Uint8Array),ETREES=dec(X.edge_trees,Uint8Array);
const SH=dec(LZ.shade_walk,Uint8Array);/* shade over the sidewalks, not the centre line (scripts/lenses.py) */
const nodeShade=new Float32Array(N),nodeNoise=new Uint8Array(N);{const c=new Float32Array(N);for(let e=0;e<M;e++){const a=E[2*e],b=E[2*e+1];nodeShade[a]+=SH[e];nodeShade[b]+=SH[e];c[a]++;c[b]++;const z=ENOISE[e];if(z>nodeNoise[a])nodeNoise[a]=z;if(z>nodeNoise[b])nodeNoise[b]=z;}for(let i=0;i<N;i++)nodeShade[i]=c[i]?nodeShade[i]/c[i]:0;}

const DAILY=CORE.daily;
const D={};let BASKET=null;

/* ---------- v3 indicators ---------- */
const GT=MO.gtfs;const EBUSD=dec(GT.edge_day,Uint16Array),EBUSP=dec(GT.edge_peak,Uint16Array),EBL=dec(GT.edge_buslane,Uint8Array);
const ETYPE=V3.edge_type?dec(V3.edge_type,Uint8Array):new Uint8Array(M);/* 1 boulevard (שדרות), 2 square (כיכר), municipal street type */
/* which way traffic runs on a one-way edge: 1 from its first node to its second, 2 the other way, 3 one-way for cars and both ways for bicycles,
   0 two-way or not verified. From the city's streets layer and OSM, which must not contradict each other (pipeline/oneway_v31.py) */
const EDIR=V3.edge_dir?dec(V3.edge_dir,Uint8Array):new Uint8Array(M);
/* may a bicycle leave node n along edge e: not against one-way traffic, unless there is a two-way path or no cars. What is not verified is not blocked */
function rideOut(e,n){return !EDIR[e]||EDIR[e]===3||EPED[e]===1||(EBK[e]&&BDK[e]===2)||(E[2*e]===n)===(EDIR[e]===1);}
/* the same for a place on a street and a heading: 1 with the traffic or free, -1 against it. ed: the street's edges. A street with two carriageways is open when either is */
function rideWay(ed,x,y,ux,uy){let ok=0,no=0;for(const e of ed){if(Math.abs(EMX[e]-x)>30||Math.abs(EMY[e]-y)>30)continue;const a=E[2*e],b=E[2*e+1],dx=NXY[2*b]-NXY[2*a],dy=NXY[2*b+1]-NXY[2*a+1],c=(dx*ux+dy*uy)/(Math.hypot(dx,dy)||1);if(Math.abs(c)<0.7)continue;if(rideOut(e,c>0?a:b))ok++;else no++;}return no&&!ok?-1:1;}
const EPED=dec(V3.edge_ped,Uint8Array),NBUSDEP=dec(V3.node_busdep,Uint16Array),NSURF=dec(V3.node_surf,Uint16Array),NPSP=dec(V3.node_pspaces,Uint16Array);
const EHOOD=new Uint8Array(M);for(let e=0;e<M;e++)EHOOD[e]=NHOOD[E[2*e]];
const EMX=new Float32Array(M),EMY=new Float32Array(M);for(let e=0;e<M;e++){const a=E[2*e],b=E[2*e+1];EMX[e]=(NXY[2*a]+NXY[2*b])/2;EMY[e]=(NXY[2*a+1]+NXY[2*b+1])/2;}

/* ---------- base geometry ---------- */
function polys(L){if(!L)return null;const cnt=dec(L.cnt,Uint16Array),xy=dec(L.xy,Int16Array),ex=Array.isArray(L.ex)?Uint8Array.from(L.ex):(L.ex?dec(L.ex,Uint8Array):null);const st=new Int32Array(cnt.length+1);for(let i=0;i<cnt.length;i++)st[i+1]=st[i]+cnt[i]*2;return{cnt,xy,ex,st,n:cnt.length};}
const BL={bld:polys(BASE.bld),green:polys(BASE.green),beach:polys(BASE.beach),city:polys(BASE.city),bike:polys(BASE.bike),roads:polys(BASE.roads),red:polys(BASE.rl_red),purple:polys(BASE.rl_purple),greenl:polys(BASE.rl_green),track:polys(V3.railtrack)};
const roadsEx=BASE.roads.ex;
const BLD_Y=new Float32Array(BL.bld.n);for(let i=0;i<BL.bld.n;i++){const a=BL.bld.st[i],b=BL.bld.st[i+1];let y=-1e9;for(let k=a+1;k<b;k+=2)if(BL.bld.xy[k]>y)y=BL.bld.xy[k];BLD_Y[i]=y;}
const BLD_CX=new Float32Array(BL.bld.n),BLD_CY=new Float32Array(BL.bld.n);for(let i=0;i<BL.bld.n;i++){BLD_CX[i]=BL.bld.xy[BL.bld.st[i]];BLD_CY[i]=BL.bld.xy[BL.bld.st[i]+1];}
const bldClass=[[],[],[],[]];for(let i=0;i<BL.bld.n;i++){const f=BL.bld.ex[i];bldClass[f<=2?0:f<=5?1:f<=10?2:3].push(i);}
/* route geometry (GTFS shapes) */
const RCNT=dec(RT.cnt,Uint16Array),RXY=dec(RT.xy,Int16Array);const RPST=new Int32Array(RCNT.length+1);for(let i=0;i<RCNT.length;i++)RPST[i+1]=RPST[i]+RCNT[i]*2;
const RFIRST=new Int32Array(RT.routes.length+1);for(let i=0;i<RT.routes.length;i++)RFIRST[i+1]=RFIRST[i]+RT.routes[i].np;
const RED_ROUTES=RT.routes.map((r,i)=>r.t===0&&r.pk>0?i:-1).filter(i=>i>=0);

const ACC=V3.acc,LOTS=V3.lots,SIG=dec(V3.signals,Int16Array);
const STANCH={sid:dec(LB.st_anchor.sid,Uint16Array),xy:dec(LB.st_anchor.xy,Int16Array),ang:dec(LB.st_anchor.ang,Int8Array),slen:dec(LB.st_anchor.slen,Uint16Array)};STANCH.n=STANCH.sid.length;
const GARDENS=LB.gardens,PLACES=LB.places.filter(o=>hoodAt(o.x,o.y));
/* posted speed (research thread, 23.12.2026): the city's GIS layer 387, loaded 6.12.2026, via tools/gis/merge_speed.py. Metres posted
   50/60/70/80 km/h per street id; a street that is not listed is posted 30. of(sid): top speed, share of the street at 50+, a label */
/* right of way (research thread, 23.12.2026): width of the road parcel, property line to property line (city GIS layer 514, tools/gis/merge_row.py), metres per edge, 255 = none; ROWP 1 = from a proposed road parcel */
const ROWM=LB.row?dec(LB.row.m,Uint8Array):null,ROWP=LB.row?dec(LB.row.prop,Uint8Array):null;
const SPD=(()=>{const g=LB.spd;if(!g||!g.st)return null;const st=new Map(Object.entries(g.st).map(([k,v])=>[+k,v]));const KMH=[50,60,70,80];
  return {src:g.src,of(sid){const v=st.get(sid);if(!v)return {top:30,share:0,label:'30 קמ״ש'};const L=(typeof SLEN!=='undefined'&&SLEN[sid])||1,fast=v.reduce((a,b)=>a+b,0),share=Math.min(1,fast/L);
    let top=30,dom=50,dm=-1;v.forEach((m,k)=>{if(m>0)top=KMH[k];if(m>dm){dm=m;dom=KMH[k];}});
    const label=share>=0.5?(top>dom?dom+'–'+top+' קמ״ש':dom+' קמ״ש'):'30 קמ״ש ברוב הרחוב, '+top+' בחלקו';return {top,dom,share,label};}};})();
const CAN={...LB.canopy,xy:dec(LB.canopy.xy,Int16Array),r:dec(LB.canopy.r,Uint8Array),start:dec(LB.canopy.start,Uint32Array)};
/* ================= data sets used by cards & modes ================= */
const RS=RT.stops;const BUSSTOPS={xy:Float32Array.from(dec(RS.xy,Int16Array)),n:RS.n,code:RS.code,day:RS.day,peak:RS.peak,roff:dec(RS.ri_off,Uint32Array),ri:dec(RS.ri,Uint16Array)};
const NSTOP=BUSSTOPS.n.length;
const stopRoutes=i=>Array.from(BUSSTOPS.ri.subarray(BUSSTOPS.roff[i],BUSSTOPS.roff[i+1]));
const CONSTR=MO.constr,TABA=MO.taba.filter(t=>t.area<5e6),AFF=MO.afford,RW=MO.roadworks,PERM=MO.permits,AHZ=MO.park_ahuzot,DEST=MO.dest,BATTR=MO.bike_attr;
const DESTSET={xy:Float32Array.from(DEST.flatMap(o=>[o.x,o.y])),n:DEST.map(o=>o.n)};
/* bike attribute lookup */
const BGRID=new Map();{const L=BL.bike;for(let i=0;i<L.n;i++){const a=L.st[i],b=L.st[i+1];for(let k=a;k<b-2;k+=2){const x0=L.xy[k],y0=L.xy[k+1],x1=L.xy[k+2],y1=L.xy[k+3];const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,y1-y0)/10));for(let t=0;t<=n;t++){const x=x0+(x1-x0)*t/n,y=y0+(y1-y0)*t/n;const key=Math.floor(x/40)+','+Math.floor(y/40);let arr=BGRID.get(key);if(!arr){arr=[];BGRID.set(key,arr);}arr.push(x,y,i);}}}}
const BIZXY=Float32Array.from(dec(X.biz_xy,Int16Array)),BIZG=dec(X.biz_g,Uint8Array);

/* ================= observed bus speeds (Open Bus / Hasadna SIRI positions) ================= */
let OB=null,OBV=null,OBC=null,OBN=null,OB_MIN=12;
try{const el=document.getElementById('d-obus');if(el&&el.textContent.trim().length>2){OB=JSON.parse(el.textContent);OBV=dec(OB.v,Uint8Array);OBC=dec(OB.c,Uint8Array);OBN=dec(OB.n,Uint16Array);OB_MIN=OB.min||12;}}catch(e){OB=null;}
/* ---------- bus-lane candidates: how much time buses lose in the morning peak compared with early morning ---------- */
const OBV0=OB&&OB.v0?dec(OB.v0,Uint8Array):null,OBN0=OB&&OB.n0?dec(OB.n0,Uint16Array):null;
const CAND=OB&&OB.cand?OB.cand.map(c=>({...c,ed:dec(c.edges,Int32Array)})):[];
const EROAD=new Int16Array(M).fill(-1);
/* ================= main roads: profile drawer (from the previous version) ================= */
const ROADS=X.roads.map((r,i)=>({i,sid:SNAMES.indexOf(r.raw),raw:r.raw,ax:r.ax,name:r.name,len:r.len,dir:r.dir,bins:r.bins,xs:r.xs,st:r.st,hoods:r.hoods,sum:r.sum,edges:dec(r.sum.edges,Int32Array),pos:dec(r.pos,Uint16Array),link:r.link?dec(r.link,Int32Array):new Int32Array(0)}));
/* position of each axis edge along the street (chainage, metres), as 50 m bins */
const roadBin=(r,k)=>clamp(Math.floor(r.pos[k]/50),0,r.bins.length-1);
const ROADSID=new Set(ROADS.map(r=>SNAMES.indexOf(r.raw)));
/* rethink-4: buses per hour at peak per direction, length-median over the street's edges that have buses */
function protoBusMed(ed){const a=Array.from(ed).filter(e=>EBUSP[e]>0).map(e=>[EBUSP[e]/2,EW[e]]).sort((x,y)=>x[0]-y[0]);if(!a.length)return 0;const T=a.reduce((t,x)=>t+x[1],0);let c=0;for(const[v,w] of a){c+=w;if(c>=T/2)return v/2;}return a[a.length-1][0]/2;}

/* rethink-4: display name of a street id: the main axis name where there is one, else the registry name */
const PROTO_DISP=new Map(ROADS.map(r=>[SNAMES.indexOf(r.raw),r.name]));const protoDisp=sid=>PROTO_DISP.get(sid)||SNAMES[sid];
HE_ST=new Set(SNAMES.map((n,i)=>goodName(n)?protoDisp(i):'').filter(n=>/^ה/.test(n)&&!/^הר /.test(n)&&n!=='הרצל'));
/* rethink-proto: 1 = edge on a main axis (drawn wide), 0 = local */
const PROTO_MAIN=new Uint8Array(M);for(let e=0;e<M;e++)PROTO_MAIN[e]=ROADSID.has(ES[e])?1:0;
for(const r of ROADS){for(const e of r.edges)EROAD[e]=r.i;for(const e of r.link)if(EROAD[e]<0)EROAD[e]=r.i;}
const SLEN=new Float32Array(SNAMES.length);for(let e=0;e<M;e++)SLEN[ES[e]]+=EW[e];
/* lenses (scripts/lenses.py): raw measures behind the components, and crash counts shown as a flag only */
const EWBLVD=dec(LZ.edge_wblvd,Uint8Array),LDEST=dec(LZ.dest_min,Uint16Array),LBLOCK=dec(LZ.block_m,Uint16Array),LACT=dec(LZ.act100,Uint16Array),LMAJ=dec(LZ.major_m,Uint16Array),FMAJ=dec(LZ.f_major_m,Uint16Array),LCORR=dec(LZ.corr_m,Uint8Array),LBIKEM=dec(LZ.bike_m,Uint16Array),LRAILM=dec(LZ.rail_m,Uint16Array),FRAILM=dec(LZ.f_rail_m,Uint16Array),LLOT=dec(LZ.lot_pct,Uint8Array);const LLANES=LZ.lanes_xing?dec(LZ.lanes_xing,Uint8Array):new Uint8Array(LCORR.length);
/* more than 50 businesses along 100 m do not fit on a street front: they sit inside a building (the central bus station on Levinsky,
   Dizengoff Center). For the words and the averages such a block counts as 50; the score is full from 15, so it does not change */
for(let e=0;e<LACT.length;e++)if(LACT[e]>500)LACT[e]=500;
/* one address (a mall, a tower, a bus station) that holds at least half of the trade of a street, or of its part in neighbourhood h.
   Null when the rest of it still makes a row of shops: 6 or more per 100 m (section 30) */
const ONEADR=((LZ.v30||{}).one||[]).map(r=>({s:r[0],h:r[1],n:r[2],inHood:r[3],all:r[4],x:r[5],y:r[6]}));
function oneAddress(sid,h,len){let best=null;for(const o of ONEADR){if(o.s!==sid||(h!=null&&o.h!==h))continue;const all=h!=null?o.inHood:o.all;
  if(o.n<all*0.5||(all-o.n)/Math.max(100,len||SLEN[sid])*100>=6)continue;if(!best||o.n>best.n)best={n:o.n,all,x:o.x,y:o.y};}return best;}
/* the shops of this block are those of that one address (its middle is up to 120 m away), so they are not a row along the street */
function inBuilding(ed){const o=oneAddress(ES[ed[0]]);if(!o)return false;for(const e of ed)if(Math.hypot(EMX[e]-o.x,EMY[e]-o.y)<=120)return true;return false;}
const ONETXT=o=>o.n>=o.all*0.7?'המסחר מרוכז במקום אחד, ולא נפרש לאורך הרחוב.':(o.n>o.all/2?'רוב המסחר':'חצי מהמסחר')+' נמצא במקום אחד, ולא לאורך הרחוב.';
/* its name on the map, when a shopping centre of the atlas stands there */
const ONENM=o=>{const q=PLACES.find(p=>p.c==='shop'&&Math.hypot(p.x-o.x,p.y-o.y)<=130);return q?', '+ML(q.n,{x:q.x,y:q.y}):'';};
const ONEALL=sid=>{const o=ONEADR.find(q=>q.s===sid);return o?o.all:0;};
const LSWD=LZ.sw_dm?dec(LZ.sw_dm,Uint8Array):null;
/* crossing the street (section 39): the space between two carriageways in quarter metres (0 = no refuge, 255 = not divided), crossing without a crosswalk (0-1),
   a fence or railing mapped in OSM (1 median, 2 kerb), the city's posted speed */
function u8fRaw(q){const a=dec(q,Uint8Array),o=new Float32Array(a.length);for(let i=0;i<a.length;i++)o[i]=a[i]===255?NaN:a[i]/100;return o;}
const XOSMX=LZ.x_osmx?dec(LZ.x_osmx,Uint8Array):null;/* marked crossings from OSM inside the block (section 40) */
const XMED=LZ.x_med?dec(LZ.x_med,Uint8Array):null,XANY=LZ.x_any?u8fRaw(LZ.x_any):null,XBAR=LZ.x_bar?dec(LZ.x_bar,Uint8Array):null,XSPD=LZ.x_spd?dec(LZ.x_spd,Uint8Array):null;/* sidewalk width, dm, the narrower side (section 38); 254 car-free, 255 not modelled */
const LBDIRS=dec(LZ.bdirs,Uint8Array),LBQ=dec(LZ.bq,Uint8Array);
const CRPED=dec(LZ.cr_ped,Uint8Array),CRSEV=dec(LZ.cr_ped_sev,Uint8Array),CRALL=dec(LZ.cr_all,Uint8Array),CRYRS=LZ.years_crashes,LHOODS=LZ.hoods;
/* context around the city (scripts/context.py): the sea and the neighbouring municipalities, outline only */
const CTX=J('d-ctx');BL.sea=polys(CTX.sea);BL.neigh=polys(CTX.neigh);
/* 2031 (scripts/lenses.py §6b–6c, out_fut.json): committed bike paths, light-rail dates, approved housing */
const FUT=J('d-fut');BL.futBike=polys(FUT.bike_committed);BL.planBike=polys(FUT.bike_planned);
const FST=new Map(FUT.stations.map(([i,d,n])=>[i,{d,n}]));const FYEAR=dec(LZ.f_year,Uint16Array),EBIKE_F=dec(LZ.f_edge_bike,Uint8Array),LBQ_F=dec(LZ.f_bq,Uint8Array),LBDIRS_F=dec(LZ.f_bdirs,Uint8Array);
/* what the cards, the illustration and the chart read: today's bike network, or the 2031 one (setFuture swaps them) */
let EBK=EBIKE,BQK=LBQ,BDK=LBDIRS;
const FRAIL=FUT.rail.map(([l,surf,mt,xy])=>{const r=Float64Array.from(xy);let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let k=0;k<r.length;k+=2){x0=Math.min(x0,r[k]);x1=Math.max(x1,r[k]);y0=Math.min(y0,r[k+1]);y1=Math.max(y1,r[k+1]);}return{l,surf:!!surf,mt,r,bb:[x0,y0,x1,y1]};});

/* graph & spatial queries: shortest paths, point-in-polygon, nearest node / edge, snapping */
const HCAP=4*M+300000,hN=new Int32Array(HCAP),hD=new Float32Array(HCAP);
function dijkstra(seedN,seedD,limit){limit=limit||Infinity;const dist=new Float32Array(N).fill(Infinity);let sz=0;
  const push=(n,d)=>{let i=sz++;while(i>0){const p=(i-1)>>1;if(hD[p]<=d)break;hN[i]=hN[p];hD[i]=hD[p];i=p;}hN[i]=n;hD[i]=d;};
  const pop=()=>{const rn=hN[0],ln=hN[--sz],ld=hD[sz];let i=0;for(;;){let c=2*i+1;if(c>=sz)break;if(c+1<sz&&hD[c+1]<hD[c])c++;if(hD[c]>=ld)break;hN[i]=hN[c];hD[i]=hD[c];i=c;}hN[i]=ln;hD[i]=ld;return rn;};
  for(let i=0;i<seedN.length;i++){const n=seedN[i],d=seedD[i];if(d<dist[n]){dist[n]=d;push(n,d);}}
  while(sz>0){const d=hD[0],n=pop();if(d>dist[n])continue;if(d>limit)break;for(let k=off[n],e=off[n+1];k<e;k++){const v=adj[k],nd=d+adw[k];if(nd<dist[v]){dist[v]=nd;push(v,nd);}}}
  return dist;}

function inRing(r,x,y){let ins=false;for(let i=0,j=r.length-2;i<r.length;j=i,i+=2){const xi=r[i],yi=r[i+1],xj=r[j],yj=r[j+1];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))ins=!ins;}return ins;}
function hoodAt(x,y){for(const h of HOODS){if(x<h.bb[0]||x>h.bb[2]||y<h.bb[1]||y>h.bb[3])continue;for(const r of h.rings)if(inRing(r,x,y))return h;}return null;}

/* grid for nearest node */
const CELL=60,grid=new Map();for(let i=0;i<N;i++){const k=Math.floor(NXY[2*i]/CELL)+','+Math.floor(NXY[2*i+1]/CELL);let a=grid.get(k);if(!a){a=[];grid.set(k,a);}a.push(i);}
function nearestNode(x,y,maxR){maxR=maxR||400;const gx=Math.floor(x/CELL),gy=Math.floor(y/CELL);let best=-1,bd=Infinity;
  for(let r=0;r*CELL<=maxR+CELL;r++){for(let dx=-r;dx<=r;dx++)for(let dy=-r;dy<=r;dy++){if(Math.max(Math.abs(dx),Math.abs(dy))!==r)continue;const a=grid.get((gx+dx)+','+(gy+dy));if(!a)continue;for(const i of a){const d=Math.hypot(NXY[2*i]-x,NXY[2*i+1]-y);if(d<bd){bd=d;best=i;}}}if(best>=0&&bd<r*CELL)break;}
  return bd<=maxR?{n:best,d:bd}:null;}
/* nearest edge to a point (screen tolerance) */
function nearestEdgeAt(x,y,tol){const nn=nearestNode(x,y,tol+80);if(!nn)return -1;let best=-1,bd=tol;const seen=new Set();
  const cand=[];const gx=Math.floor(x/CELL),gy=Math.floor(y/CELL);for(let dx=-2;dx<=2;dx++)for(let dy=-2;dy<=2;dy++){const a=grid.get((gx+dx)+','+(gy+dy));if(a)cand.push(...a);}
  for(const n of cand)for(let k=off[n];k<off[n+1];k++){const e=ade[k];if(seen.has(e))continue;seen.add(e);const a=E[2*e],b=E[2*e+1];const d=segDistW(x,y,NXY[2*a],NXY[2*a+1],NXY[2*b],NXY[2*b+1]);if(d<bd){bd=d;best=e;}}
  return best;}
const snapCache={};function snapXY(key,xy){if(snapCache[key])return snapCache[key];const n=xy.length/2,node=new Int32Array(n),of=new Float32Array(n);for(let i=0;i<n;i++){const r=nearestNode(xy[2*i],xy[2*i+1],600);node[i]=r?r.n:-1;of[i]=r?r.d:1e9;}return snapCache[key]={node,off:of};}
function bikeAt(x,y,maxd){let best=-1,bd=maxd||15;const gx=Math.floor(x/40),gy=Math.floor(y/40);for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++){const a=BGRID.get((gx+dx)+','+(gy+dy));if(!a)continue;for(let k=0;k<a.length;k+=3){const d=Math.hypot(a[k]-x,a[k+1]-y);if(d<bd){bd=d;best=a[k+2];}}}return best;}
/* distance from a point to street edge e (metres) */
const segD=(px,py,e)=>{const a=E[2*e],b=E[2*e+1];return segDistW(px,py,NXY[2*a],NXY[2*a+1],NXY[2*b],NXY[2*b+1]);};

/* model: app state (S), categories, street components, scoring, modes and icon set */
/* ---------- routing categories ---------- */
const CATS=[
 {k:'food',label:'מכולת / סופר',one:'מכולת'},{k:'pharmacy',label:'בית מרקחת',one:'בית מרקחת'},{k:'clinic',label:'קופת חולים',one:'קופת חולים'},
 {k:'kinder',label:'גן ילדים',one:'גן ילדים'},{k:'school',label:'בית ספר יסודי',one:'בית ספר יסודי'},{k:'park',label:'גינה / גן משחקים',one:'גינה'},
 {k:'cafe',label:'בית קפה / מסעדה',one:'בית קפה'},{k:'rail_now',label:'רכבת / רק״ל היום',one:'תחנת רכבת או רק״ל'},
 {k:'rail_future',label:'רכבת + סגול וירוק',one:'תחנה, כולל סגול וירוק'},{k:'bus',label:'תחנת אוטובוס',one:'תחנת אוטובוס'},
 {k:'bigpark',label:'פארק גדול',one:'פארק גדול'},{k:'shelter',label:'מקלט ציבורי',one:'מקלט ציבורי'}];
const CAT=Object.fromEntries(CATS.map(c=>[c.k,c]));
/* ---------- state ---------- */
const S={mode:'score',future:0,svc:'basket',inspect:false,tilt:0,pois:new Set(),selHood:-1,origin:null,odist:null,nearest:null,road:-1,cursor:null,hover:null,ent:null,dest:-1,
  hoodLines:false,access:false,railIso:false,carView:'traffic',selRoutes:null,routeFocus:-1,weekend:false,build:new Set(['constr','permits','taba']),lens:null,bnet:false,wnet:false,bscore:true,showNbr:true,showNwk:true};

/* ---------- street score: three lenses (walk · bike · transit) against fixed standards, precomputed by scripts/lenses.py ---------- */
const LENSES=[
 {k:'walk',label:'הליכה',short:'הליכה',tip:'כמה הרחוב משרת הולכי רגל: יעדים יומיים בהישג יד, מעברים קרובים, חזיתות פעילות, צל על המדרכה, שקט ורוחב חתך אנושי. חציית הרחוב וחזית חניון נכנסו ב-20.12.2026. רחוב בלי רכב מקבל לפחות 80 לפני נקודות הרעש, ושביל אופניים מופרד מוסיף 5.'},
 {k:'bike',label:'אופניים',short:'אופניים',tip:'רחוב מקבל ציון גבוה רק עם שביל. עם שביל: איכות השביל וכמה כיוונים הוא משרת (60), רציפות הרשת (15) ונוחות: צל, חזיתות, ירוק ושקט (25). בלי שביל: עד 65 לפי הלחץ ברחוב, ורחוב שקט דו-סטרי או רחוב בלי רכב עד 80, כי רחוב שקט בטוח לרכיבה לכל הגילים גם בלי שביל.'},
 {k:'transit',label:'תחבורה ציבורית',short:'תח״צ',tip:'כמה הרחוב משרת נוסעים: תדירות בשעת שיא, תחנה מרכזית קרובה, מהירות האוטובוס בפועל, נת״צ וגישה לרכבת או לרק״ל.'}];
const LENS=Object.fromEntries(LENSES.map(l=>[l.k,l]));
/* one plain sentence under a card's score: where the street is strong and where it is weak, by the three lenses */
const LPREP={walk:'בהליכה',bike:'באופניים',transit:'בתחבורה ציבורית'};
function verdict(val,tot){const g={hi:[],mid:[],lo:[]};let sum=0,n=0;for(const l of LENSES){const v=val(l.k);if(v!==v)continue;sum+=v;n++;const t=LPREP[l.k];(v>=0.75?g.hi:v>=0.5?g.mid:g.lo).push(t);}
  const and=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' ו'+a[a.length-1];const parts=[];if(g.hi.length)parts.push('חזק '+and(g.hi));if(g.mid.length)parts.push('בינוני '+and(g.mid));if(g.lo.length)parts.push('חלש '+and(g.lo));
  const cap=n===3&&tot===tot&&sum/3-tot>0.05?' קשה לחצות כאן, ולכן הציון המשולב נמוך מהממוצע של שלוש העדשות.':'';
  return parts.length?'<p class="verdict">'+parts.join('; ')+'.'+cap+'</p>':'';}
const COMP=[
 {k:'dest',lens:'walk',w:24,label:'יעדים יומיים',tip:'ממוצע דקות ההליכה ל-7 הצרכים היומיים: מכולת, בית מרקחת, קופת חולים, גן ילדים, בית ספר יסודי, גינה ובית קפה. 5 דק׳ = 100, 20 דק׳ = 0.'},
 {k:'cross',lens:'walk',w:9.5,label:'מעברים',tip:'אורך הבלוק בין נקודות חצייה. ברחוב מקומי כל צומת; בכביש ראשי רק רמזור או צומת מלא. תקן: 100 מ׳ ברחוב מקומי, 200 מ׳ בכביש ראשי או בשדרה. פי שניים מהתקן = 0. נקודות החצייה: הצמתים לפי הכלל, ועוד מעברי חצייה מסומנים שממופים ב-OpenStreetMap (קהילתי, 5,367 בעיר) באמצע בלוק. מעבר שלא מופה לא נספר, כך שהבלוק יכול להיות קצר מכפי שמוצג.'},
 {k:'front',lens:'walk',w:14,label:'חזיתות פעילות',tip:'עסקים פעילים (מזון, קפה ומסעדות, קמעונאות, שירותים, בילוי) לכל 100 מ׳ של בלוק. כל עסק נספר ברחוב של הכתובת שלו, גם כשהוא בפינה. 15 = 100, 6 ומטה = 0. בציר ראשי ובשדרה חזית מתה מורידה את הציון; ברחוב מקומי עסקים רק מוסיפים, והרכיב נספר רק כשהוא מעלה את הציון. מעל 50 ל-100 מ׳ נספרים 50: היתר נמצאים בתוך בניין, כמו בתחנה המרכזית. לפי רישוי העסקים ושכבת הכתובות של העירייה.'},
 {k:'shade',lens:'walk',w:9.5,label:'צל',tip:'אחוז מהמקטע שהמדרכות בו בצל חופת עצים: נמדד 3 ו-6 מ׳ לפני קו הבניין משני הצדדים, לפי סקר החופות 2024. עצים באי תנועה שאי אפשר ללכת בו לא נספרים. 60% = 100, 15% = 0. צל של בניינים וקולונדות לא נכלל: אין לו שכבה פתוחה.'},
 {k:'noise',lens:'street',w:0,label:'רעש ברחוב',tip:'רעש התנועה על המדרכה ביום (6:00–20:00). מחושב מספירות תנועה של משרד התחבורה 2015–2026, ממודל שנלמד מהן לרחובות בלי ספירה, ומחסימה של בניינים, כולל נתיבי איילון ובלי רכבות. מוסיף או מוריד נקודות מציון ההליכה ומציון האופניים אחרי הממוצע של הרכיבים. בהליכה: עד 50 dB עוד 10, בין 55 ל-60 dB בלי שינוי, ומשם פחות 2 נקודות על כל dB, עד 30 ב-75 dB. באופניים שלושה רבעים מזה. 50 ו-55 dB הם ספי המטרד של ארגון הבריאות העולמי (1999).'},
 {k:'wid',lens:'walk',w:9.5,label:'רוחב החתך',tip:'המרחק בין חזיתות הבניינים משני צדי הרחוב, כאומדן למרחב שהכביש תופס. עד 25 מ׳ = 100: מרחק שבו עוד מזהים פנים מצד לצד (יאן גל, "ערים לאנשים"). 70 מ׳ ומעלה = 0. נמדד כחציון לאורך 120 מ׳ של אותו רחוב, כדי שפתח של צומת, גן או רווח בין בניינים לא ייחשב כרוחב הרחוב. הערכה: אין שכבה פתוחה של רוחב כביש ומדרכות. לא נמדד ברחוב בלי רכב ובשביל.'},
  {k:'sw',lens:'walk',w:9.5,label:'רוחב המדרכה',tip:'המדרכה הצרה מבין השתיים. 1.5 מ׳ ומטה = 0: שני אנשים לא עוברים זה את זה עם עגלה. 3.5 מ׳ ומעלה = 100: מקום ללכת שניים זה לצד זה, עם עצים וריהוט רחוב. הרוחב הכולל הוא מגרש הדרך בתוכנית העירונית, מקו מגרש לקו מגרש, בלי הגינות שלפני הבניינים; ממנו יורד הכביש לפי כלל האיור (נתיבים, חניה, שביל, מפרדה). הערכה: מול 315 נקודות שבהן הכביש נמדד בתצלום האוויר 2023, הסטייה הממוצעת היא כמטר. רחוב בלי רכב = 100.'},
 {k:'xing',lens:'walk',w:14,label:'חציית הרחוב',tip:'כמה קשה לחצות את הרחוב: ממוצע של רוחב החתך (25 מ׳ = 100, 60 מ׳ = 0), כמות הרכב (עד 8,000 ביום = 100, 16,000 ומעלה = 0; ספי הניתוק של המדריך הבריטי DMRB) ומרווח הרמזורים והצמתים מול התקן (פי 2 מהתקן = 0). בשדרה שאפשר ללכת באמצעה ולאורך רק״ל במפלס הרחוב חוצים בשני שלבים, ולכן נספר חצי מהרוחב, ותחנת רק״ל במפלס הרחוב נחשבת מעבר. כשהממוצע של הרכיב לאורך 120 מ׳ של הרחוב מתחת ל-30, הציון המשולב לא עולה על הממוצע הזה ועוד 15. ברחובות ש-70% ומעלה מהם מתויגים ב-OpenStreetMap (מקור קהילתי) מספר הנתיבים שחוצים בבת אחת מחליף את רוחב החתך: 2 נתיבים = 100, 6 = 0 (לפי מדריך STEP של FHWA, 2018). ברחוב בלי תג נשאר הרוחב, כי היעדר תג לא אומר פחות נתיבים. אין שכבה פתוחה של מעברי חצייה. לא נמדד ברחוב בלי רכב. כשהכביש מחולק לשני מסלולים עם אי של 1.8 מ׳ לפחות ביניהם (לפי OSM), חוצים בשני שלבים ונספרים רק הנתיבים של כיוון אחד. ברחוב שאפשר לחצות בו גם בלי מעבר (30 קמ״ש לפי שכבת העירייה, מעט נתיבים ופחות מ-15,000 כלי רכב ביום, ובלי גדר במפרדה או מעקה במדרכה) המרחק בין המעברים פחות חשוב.'},
 {k:'lot',lens:'walk',w:9.5,label:'חזית חניון',tip:'אחוז מאורך הבלוק שנמצא עד 20 מ׳ מחניון לא מקורה של 500 מ״ר ומעלה. 0% = 100, 30% ומעלה = 0. החניון נמדד כעיגול בשטח שלו, כי השכבה העירונית נותנת נקודה ושטח ולא את קווי המתאר. חניונים פרטיים וקטנים לא מופיעים בשכבה.'},
 {k:'path',lens:'bike',w:60,label:'השביל',tip:'רק במקטע עם שביל. איכות: ברמת הכביש ורחב מספיק = 100; על המדרכה, או שנבנה מ-2016 בלי רישום מפלס = 70; ישן מלפני 2016 בלי רישום מפלס, לרוב משורטט על המדרכה = 40 (הערכה). בשביל שמשרת כיוון אחד, הכיוון השני נמדד כרכיבה עם התנועה: רחוב שקט 85, עומס בינוני 40, ציר עמוס 0, והשביל מקבל את הממוצע של שני הכיוונים. לפי שכבת השבילים העירונית: כיוון, מפלס, רוחב ושנת ביצוע.'},
 {k:'street',lens:'bike',w:0,label:'רחוב בלי שביל',tip:'רק במקטע בלי שביל, והציון כולו עד 65 (ברחוב שקט ודו-סטרי או בלי רכב עד 80): רחוב שקט ודו-סטרי 55, רחוב או שביל בלי רכב 55, רחוב חד-סטרי שקט 40, ואם נמדד: 55 כשאפשר לרכוב נגד הכיוון (3 מ׳ פנויים בין החונים), 45 גבולי (2.6–3 מ׳), 30 צר מדי, רחוב בינוני (יותר מ-3,000 כלי רכב ביום או 6+ אוטובוסים בשעה) 15, רחוב עמוס (יותר מ-6,000 כלי רכב ביום או 20+ אוטובוסים בשעה) = 0. ועוד עד 10 לפי הנוחות. רחוב שקט ודו-סטרי או רחוב בלי רכב מקבל עוד 15, עד 80 (20.12.2026). 100 כאן = 55 נקודות. חניה ברחוב: אין שכבה עירונית. היא נגזרת מהשכבות (נת״צ, שביל בכביש, רק״ל) או נמדדה בתצלום האוויר 2023 רק במקטעי בדיקה. רוחב המדרכה לא נמדד.'},
 {k:'net',lens:'bike',w:15,label:'רציפות הרשת',tip:'אורך רשת השבילים הרציפה שהמקטע מחובר אליה, בסולם לוגריתמי. הרשת הגדולה בעיר = 100, מקטע מבודד = 0.'},
 {k:'comf',lens:'bike',w:25,label:'נוחות',tip:'ממוצע של צל על המדרכות, חזיתות מסחריות וירוק לצד הרחוב (גן או חורשה עד 20 מ׳).'},
 {k:'freq',lens:'transit',w:29,label:'תדירות',tip:'ברחוב עם 30+ אוטובוסים בשעת שיא המשקל שלה יורד והמשקל של מהירות האוטובוס עולה. המרווח המשולב בשעת שיא בתחנה הטובה עד 400 מ׳ הליכה: אוטובוס, רכבת או רק״ל, לפי לוח הזמנים הרשמי. כל 5 דק׳ = 100, כל 30 דק׳ = 0.'},
 {k:'acc',lens:'transit',w:21,label:'תחנה מרכזית',tip:'הליכה לתחנת רכבת או רק״ל, או לתחנה עם 10+ אוטובוסים בשעת שיא. 400 מ׳ = 100, 800 מ׳ = 0.'},
 {k:'speed',lens:'transit',w:21,label:'מהירות האוטובוס',tip:'ברחוב עם 30+ אוטובוסים בשעת שיא המשקל שלה כפול מהרגיל, על חשבון התדירות. מהירות ממוצעת בפועל בבוקר, Open Bus 14–17.12.2026. 20 קמ״ש = 100, 8 קמ״ש = 0. רק ברחובות עם מספיק מדידות.'},
 {k:'pri',lens:'transit',w:12,label:'נת״צ',tip:'ברחוב עם 6+ אוטובוסים בשעת שיא: יש נת״צ = 100, אין = 0. ברחוב שקט יותר הרכיב לא נבדק.'},
 {k:'rapid',lens:'transit',w:17,label:'תחבורה מהירה',tip:'הליכה ברשת הרחובות לתחנת רכבת או רק״ל, לפי לוח הזמנים הרשמי (תקן ה-TOD של ITDP). עד 500 מ׳ = 100, 1,000 מ׳ ומעלה = 0. ב-2031 נכנסים גם הקו הסגול והירוק.'}];
const lensComps=k=>COMP.filter(c=>c.lens===k);
const u8f=s=>{const a=dec(s,Uint8Array),o=new Float32Array(a.length);for(let i=0;i<a.length;i++)o[i]=a[i]===255?NaN:a[i]/100;return o;};
const CF={},LS={};
{const CK={sw:'w_sw',wid:'w_wid',dest:'w_dest',cross:'w_cross',front:'w_front',shade:'w_shade',noise:'w_noise',path:'b_path',street:'b_street',net:'b_net',comf:'b_comf',freq:'t_freq',acc:'t_acc',speed:'t_speed',pri:'t_pri',xing:'w_xing',lot:'w_lot',rapid:'t_rapid'};
  for(const c of COMP)CF[c.k]=LZ[CK[c.k]]!=null?u8f(LZ[CK[c.k]]):new Float32Array(dec(LZ.walk,Uint8Array).length).fill(NaN);/* a component the data has not reached yet (sidewalk before section 38 ran) reads as not measured */for(const k of ['score','walk','bike','transit'])LS[k]=u8f(LZ[k]);}
/* the same lenses five years ahead: only what changes is swapped (bike: committed paths; transit: the Purple and Green lines) */
const LST={...LS},CFT={...CF},LSF={score:u8f(LZ.f_score),walk:LS.walk,bike:u8f(LZ.f_bike),transit:u8f(LZ.f_transit)},
  CFF={path:u8f(LZ.f_b_path),street:u8f(LZ.f_b_street),net:u8f(LZ.f_b_net),freq:u8f(LZ.f_t_freq),acc:u8f(LZ.f_t_acc),rapid:u8f(LZ.f_t_rapid)};
/* one threshold for "this street improves by 2031", used by the map, legend, toggle, tiles and ranking */
const DIMP=3;
function setFuture(on){wipe();S.future=on?1:0;for(const k in LSF)LS[k]=on?LSF[k]:LST[k];if(typeof STRT!=='undefined')STRT.sync();for(const k in CFF)CF[k]=on?CFF[k]:CFT[k];if(!on)S.showDelta=false;
  if(S.ent&&(S.ent.t==='bnet'||S.ent.t==='bnw'))closeCard(true);
  EBK=on?EBIKE_F:EBIKE;BQK=on?LBQ_F:LBQ;BDK=on?LBDIRS_F:LBDIRS;for(const r of [...ROADS,S.prof])if(r){delete r._pl;delete r._pl0;delete r._agg;delete r._ill;delete r._rail;}if(S.prof&&drawerOpen())renderDrawer();
  computeScore();cityRef();recolor();updateLegend();$$('#yr button').forEach(b=>b.setAttribute('aria-pressed',(+b.dataset.y)===S.future));
  if($('#panel').dataset.tab==='area')renderPanel();if(S.ent&&S.ent.t==='road'&&S.prof)profileCard(S.prof);else if(S.ent&&S.ent.t==='seg')segmentCard(S.ent.e);else if(S.ent&&S.ent.t==='station')stationCard(S.ent.i);updateHint();}
const SCORE=new Float32Array(M);
/* noise points on a lens (pipeline/noise_v27.py): 50 dB +10, 55-60 dB 0, 75 dB -30; cycling takes 0.75 of it */
const noisePts=(d,bike)=>(d<=50?10:d<55?(55-d)*2:d<=60?0:d<75?(60-d)*2:-30)*(bike?0.75:1);

const VSRC_T=['אומדן','לפי ספירות ברחוב','נספרו כאן'];
const vehTxt=e=>EVSRC[e]>2?'בלי רכב':'כ-'+nice(EVEH[e]*100)+' כלי רכב ביום ('+VSRC_T[EVSRC[e]]+')';
const CALM=[0.7,1,0.8,0.55,0.3,0.1,0];
const NOISE_DB=['אין נתון','עד '+LRI('55 dB'),LRI('55–60 dB'),LRI('60–65 dB'),LRI('65–70 dB'),LRI('70–75 dB'),'מעל '+LRI('75 dB')];
/* the map shows the open lens, or the combined score (mean of the three) when none is open */
function computeComps(){computeScore();}
function computeScore(){const src=LS[S.lens||'score'];for(let e=0;e<M;e++){const v=src[e];SCORE[e]=v===v?v:0.5;}}
/* a change of lens or year sweeps across the map: the old picture is held above the new one and wiped away */
function wipe(){if(typeof calmUI!=='function'||calmUI()||!cv.width||document.hidden)return;mapEl.querySelectorAll('.wipe').forEach(x=>x.remove());const w=document.createElement('canvas');w.className='wipe';w.width=cv.width;w.height=cv.height;w.getContext('2d').drawImage(cv,0,0);cv.after(w);const f=()=>w.remove();w.onanimationend=f;setTimeout(f,1400);}
function setLens(k){wipe();S.lens=S.lens===k?null:k;computeScore();recolor();updateLegend();if(typeof protoLensSync==='function')protoLensSync();}
const lensName=()=>S.lens?LENS[S.lens].label:'משולב';
/* scores are measured against fixed standards (0 poor, 100 good), so colours are absolute, not stretched across the city */
const scoreT=v=>clamp(v,0,1);
function compText(k,e){const a=E[2*e],b=E[2*e+1];
  if(k==='dest')return fmtMin(LDEST[e]/10)+' בממוצע ל-7 הצרכים';
  if(k==='cross')return EPED[e]===1?'רחוב הולכי רגל':'בלוק של '+nice(LBLOCK[e])+' מ׳ בין מעברים'+(XOSMX&&XOSMX[e]?' (כולל '+(XOSMX[e]===1?'מעבר מסומן':XOSMX[e]+' מעברים מסומנים')+' לפי OSM)':' (הערכה)');
  if(k==='front')return (LACT[e]/10).toFixed(1)+' עסקים פעילים ל-100 מ׳';
  if(k==='shade')return SH[e]+'% מהמקטע בצל עצים';
  if(k==='noise')return LRI(ENDB[e]+' dB')+' על המדרכה · '+vehTxt(e);
  if(k==='path'){if(!EBK[e])return 'אין שביל';const q=BQK[e];return (S.future&&FYEAR[e]?'חדש · '+(FYEAR[e]===1?'בביצוע':FYEAR[e])+' · ':'')+(BDK[e]===2?'שני כיוונים':'כיוון אחד בשביל, השני עם התנועה ולפי עומס הרחוב')+' · '+(q>=10?'ברמת הכביש':q>=7?'על המדרכה או חדש בלי רישום מפלס':'ישן, לרוב משורטט על המדרכה');}
  if(k==='street')return EBK[e]?'יש שביל':EPED[e]===1?'בלי רכב':(ETYPE[e]&8)?'רחוב חד-סטרי'+(CFW&&CFW[e]>0&&CFW[e]<4?' · נגד הכיוון: '+['','אפשרי','גבולי','צר מדי'][CFW[e]]:''):'דו-סטרי · '+vehTxt(e)+(EBUSP[e]/2>=6?' · '+Math.round(EBUSP[e]/2)+' אוטובוסים בשעה':'');
  if(k==='net'){const v=CF.net[e];return v>=0.9?'מחובר לרשת השבילים הגדולה':v>=0.4?'מחובר לרשת בינונית':v>0?'רשת קטנה ומקוטעת':'רחוק מכל שביל';}
  if(k==='comf')return 'צל '+SH[e]+'% · '+(LACT[e]/10).toFixed(1)+' עסקים ל-100 מ׳';
  if(k==='freq'){const v=CF.freq[e];if(!(v>0))return 'פחות מאוטובוס כל 20 דק׳ בשעת שיא';const h=30-25*v;return 'אוטובוס או רכבת כל '+(h<=5.01?'5':h.toFixed(h%1?1:0))+' דק׳ לכל היותר בשעת שיא';}
  if(k==='sw')return !LSWD||LSWD[e]===255?'לא נמדד':LSWD[e]===254||EPED[e]===1?'רחוב בלי רכב':(LSWD[e]/10).toFixed(1)+' מ׳ במדרכה הצרה (הערכה)';
  if(k==='wid')return EPED[e]===1?'רחוב בלי רכב':LCORR[e]?LCORR[e]+' מ׳ בין חזיתות הבניינים (הערכה)':'לא נמדד';
  if(k==='acc'){const d=(S.future?FMAJ:LMAJ)[e];return d>=65000?'אין תחנה מרכזית בטווח הליכה':d<=40?'תחנה מרכזית ממש כאן':nice(d)+' מ׳ לתחנה מרכזית';}
  if(k==='speed')return obOK(e)?OBV[e]+' קמ״ש בפועל בבוקר':'אין מספיק מדידות';
  if(k==='pri')return EBUSP[e]/2<6?'לא נבדק: פחות מ-6 אוטובוסים בשעה':EBL[e]?'יש נת״צ':'אין נת״צ ('+Math.round(EBUSP[e]/2)+' אוטובוסים בשעה)';
  if(k==='xing'){if(EPED[e]===1)return 'רחוב בלי רכב';const v=CF.xing[e];return (v===v&&v<0.3?'קשה לחצות · ':'')+(LLANES[e]?(Math.round(LLANES[e]/10)===1?'נתיב אחד':Math.round(LLANES[e]/10)+' נתיבים')+' לחצות (OSM, קהילתי) · ':LCORR[e]?LCORR[e]+' מ׳ · ':'')+vehTxt(e)+' · בלוק של '+nice(LBLOCK[e])+' מ׳'+xingMore(e);}
function xingMore(e){let t='';
  if(XMED&&XMED[e]>0&&XMED[e]<255)t+=' · אי באמצע, כ-'+Math.round(XMED[e]/4)+' מ׳: חוצים בשני שלבים (OSM, קהילתי)';
  if(XBAR&&XBAR[e])t+=' · '+(XBAR[e]&1?'גדר במפרדה':'מעקה לאורך המדרכה')+' (OSM)';
  if(XSPD&&XSPD[e]<255)t+=' · '+XSPD[e]+' קמ״ש מותר';
  const a=XANY?XANY[e]:NaN;if(a===a)t+=a>=0.67?' · אפשר לחצות גם בלי מעבר':a<0.2?' · חוצים רק במעבר':'';
  return t;}
  if(k==='lot')return LLOT[e]?LLOT[e]+'% מהבלוק לצד חניון לא מקורה':'אין חניון פתוח לצד הבלוק';
  if(k==='rapid'){const d=(S.future?FRAILM:LRAILM)[e];return d>=65000?'אין תחנת רכבת או רק״ל בטווח הליכה':d<=40?'תחנת רכבת או רק״ל ממש כאן':nice(d)+' מ׳ הליכה לתחנת רכבת או רק״ל';}
  return '';}
const colScore=v=>colRG(scoreT(v));

/* ---------- modes ---------- */


/* ---------- key destinations: an icon per function (24×24 stroke paths, used on the map and in the panel) ---------- */
const DICON={
 port:{l:'נמל',d:'M12 2.6a1.6 1.6 0 1 1 0 3.2a1.6 1.6 0 1 1 0-3.2M12 5.8V20M8 9h8M5 13.5c0 3.8 3.2 6.5 7 6.5s7-2.7 7-6.5'},
 historic:{l:'אתר היסטורי',d:'M9 21V9.5l3-4.5 3 4.5V21M6.5 21h11M11 13h2M11 16.5h2'},
 market:{l:'שוק',d:'M4 9.5 6 5h12l2 4.5M4 9.5h16M5.5 9.5V19h13V9.5M10 19v-5h4v5'},
 walk:{l:'מדרחוב',d:'M13 3.2a1.6 1.6 0 1 1 0 3.2a1.6 1.6 0 1 1 0-3.2M12 8.5l-2 5 2.5 2.5V21M12 8.5l3 3.5h3M10 13.5 8 21'},
 shop:{l:'קניות',d:'M5.5 8h13l-1 12.5h-11zM9 8V6.5a3 3 0 0 1 6 0V8'},
 square:{l:'כיכר',d:'M12 4v6M9 7.5c1.2-2 4.8-2 6 0M5 14h14l-1.5 5h-11z'},
 culture:{l:'תרבות ומוזיאונים',d:'M3.5 9.5 12 4.5l8.5 5M5 9.5h14M6.5 9.5V18M10.2 9.5V18M13.8 9.5V18M17.5 9.5V18M4 20.5h16'},
 park:{l:'פארק',d:'M12 21v-7M7 9.5a5 5 0 1 0 10 0a5 5 0 1 0-10 0'},
 beach:{l:'חוף',d:'M3 19.5c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0M12 7v9M5 10a7 7 0 0 1 14 0z'},
 uni:{l:'אוניברסיטה',d:'M2.5 9.5 12 5.5l9.5 4-9.5 4zM6.5 11.5v4c3 2 8 2 11 0v-4M21.5 9.5v5'},
 hospital:{l:'בית חולים',d:'M4.5 4.5h15v15h-15zM12 8v8M8 12h8'},
 gov:{l:'מוסד ציבורי',d:'M6 21V3.5M6 4h11l-2.2 3.5L17 11H6'},
 relig:{l:'מבנה דת',d:'M12 2.5v4M10 4.5h4M6 21v-9l6-4.5 6 4.5v9zM10 21v-4.5h4V21'},
 train:{l:'רכבת ישראל',d:'M7.5 3h9a2.5 2.5 0 0 1 2.5 2.5V14a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3V5.5A2.5 2.5 0 0 1 7.5 3zM5 10h14M8.5 13.6h.01M15.5 13.6h.01M8.5 17l-2 4M15.5 17l2 4'},
 tram:{l:'רכבת קלה',d:'M8 6.5h8a3 3 0 0 1 3 3V15a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V9.5a3 3 0 0 1 3-3zM5 12h14M9 3h6M12 3v3.5M8.5 17l-2 4M15.5 17l2 4'},
 stadium:{l:'אצטדיון והיכל ספורט',d:'M3 12c0-3.3 4-6 9-6s9 2.7 9 6-4 6-9 6-9-2.7-9-6zM7.5 12c0-1.6 2-2.8 4.5-2.8s4.5 1.2 4.5 2.8-2 2.8-4.5 2.8-4.5-1.2-4.5-2.8z'}};
function destCat(n){if(/נמל/.test(n))return 'port';if(/שוק/.test(n))return 'market';if(/מדרחוב/.test(n))return 'walk';if(/חוף/.test(n))return 'beach';if(/אצטדיון|מנורה/.test(n))return 'stadium';if(/אוניברסיט/.test(n))return 'uni';
  if(/פארק|^גן |גני יהושע/.test(n))return 'park';if(/סנטר|עזריאלי|שרונה/.test(n))return 'shop';if(/^כיכר/.test(n))return 'square';if(/מוזיאון|היכל התרבות|תערוכה|דלל/.test(n))return 'culture';return 'historic';}
const DPATH={};for(const k in DICON)DPATH[k]=new Path2D(DICON[k].d);
const dIconSVG=k=>'<svg class="di" viewBox="0 0 24 24" aria-hidden="true"><path d="'+DICON[k].d+'"/></svg>';

/* places: one ink symbol to a kind, no hue of its own (colour belongs to the score) */
const PCATS=[
 {k:'food',label:'מכולות וסופרים',src:'P',d:'M4 9.5h16l-1.6 9.5H5.6zM8.5 9.5l3-5M15.5 9.5l-3-5'},{k:'cafe',label:'קפה ומסעדות',src:'P',d:'M5 9h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10h1.4a2.4 2.4 0 0 1 0 4.8H16M8.5 3.5V6M12 3.5V6'},{k:'pharmacy',label:'בתי מרקחת',src:'P',d:'M12 5v14M5 12h14'},
 {k:'clinic',label:'קופות חולים',src:'P',d:'M12 19.5C5 14.5 4 11 4.6 8.6 5.4 5.6 9.6 5 12 8.6c2.4-3.6 6.6-3 7.4 0 .6 2.4-.4 5.9-7.4 10.9z'},{k:'kinder',label:'גני ילדים',src:'P',d:'M5 13h6v6H5zM13 13h6v6h-6zM9 5h6v6H9z'},{k:'school_all',label:'בתי ספר',src:'L',d:'M12 7c-2-1.6-5-1.8-8-1.5V18c3-.3 6 0 8 1.5 2-1.5 5-1.8 8-1.5V5.5C17 5.2 14 5.4 12 7zM12 7v12.5'},
 {k:'playground',label:'גני משחקים',src:'L',d:'M5 20 8 4h8l3 16M10 4v8.5M14 4v8.5M9 12.5h6'},{k:'fountain',label:'ברזיות',src:'L',d:'M12 4c3.5 4.4 5.5 7.2 5.5 9.8a5.5 5.5 0 0 1-11 0C6.5 11.2 8.5 8.4 12 4z'},{k:'culture',label:'מוסדות תרבות',src:'L',d:'M3.5 9.5 12 4.5l8.5 5M5 9.5h14M6.5 9.5V18M10.2 9.5V18M13.8 9.5V18M17.5 9.5V18M4 20.5h16'},
 {k:'shelter',label:'מקלטים',src:'P',d:'M12 4l7 2.5V12c0 4-3 6.6-7 8-4-1.4-7-4-7-8V6.5z'},{k:'dest',label:'יעדים מרכזיים',src:'M'}].map(p=>({...p,col:'#121212'}));
const poiIcon=p=>'<svg class="pi" viewBox="0 0 24 24" aria-hidden="true"><path d="'+p.d+'"/></svg>';
function poiMark(c,x,y,r,p,strong){dot(c,x,y,r,strong?'#121212':'#fff','#121212',1.2);if(r<6||!p.d)return;if(!p.p2)p.p2=new Path2D(p.d);const k=r*1.25/24;c.save();c.translate(x-12*k,y-12*k);c.scale(k,k);c.strokeStyle=strong?'#fff':'#121212';c.lineWidth=1.9;c.lineCap='round';c.lineJoin='round';c.stroke(p.p2);c.restore();}
const PC=Object.fromEntries(PCATS.map(c=>[c.k,c]));
const DCAT=DEST.map(o=>destCat(o.n));
function poiSet(k){const c=PC[k];if(c.src==='P'){const p=P[k];return{xy:p.xy,n:p.n,a:p.a,g:p.g};}if(c.src==='M')return DESTSET;const l=LYR[k];return{xy:l.xy,n:l.n||[],sp:l.sp,splist:l.splist};}
const PITCH=7140;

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
  c.beginPath();trace(c,BL.sea,null,true);c.fillStyle=TOK.sea;c.fill();
  c.beginPath();trace(c,BL.neigh,null,true);c.fillStyle=TOK.neigh;c.fill();c.strokeStyle=TOK.neighEdge;c.lineWidth=1;c.stroke();
  c.beginPath();trace(c,BL.city,null,true);c.fillStyle='#fbfaf7';c.fill();
  c.beginPath();trace(c,BL.beach,null,true);c.fillStyle='#f1e8d2';c.fill();
  c.fillStyle=S.mode==='access'?'#d3e6cf':'#e3ead7';c.beginPath();trace(c,BL.green,null,true,'fill');c.fill();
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
  drawWalkHalo(c,lw);if(WAYS)WAYS.draw(c);
  if(muted){strokeEdges(c,()=>true,MUTED,Math.max(0.8,lw*0.7));}
  else{/* rethink-proto: street hierarchy. Main axes draw 2.2x wider and on top; local streets draw thinner and lighter at city zoom, so the default view reads as a network of axes, not a speckle */
    const far=V.s<0.5,lwL=far?Math.max(0.7,lw*0.62):lw*0.85,lwM=Math.max(2.4,lw*2.2);
    for(const pass of [0,1]){if(pass===0&&far)c.globalAlpha=0.55;
      for(let b=NBK;b>=0;b--){const s0=bstart[b],s1=bstart[b+1];if(s1<=s0)continue;c.strokeStyle=b===NBK?MUTED:PAL[b];c.lineWidth=pass?lwM:lwL;c.beginPath();let q=0;
      for(let t=s0;t<s1;t++){const e=order[t];if(PROTO_MAIN[e]!==pass)continue;const a=E[2*e],d=E[2*e+1];const ax=NXY[2*a],ay=NXY[2*a+1],dx=NXY[2*d],dy=NXY[2*d+1];
        if((ax<X0&&dx<X0)||(ax>X1&&dx>X1)||(ay<Y0&&dy<Y0)||(ay>Y1&&dy>Y1))continue;c.moveTo(sx(ax),sy(ay));c.lineTo(sx(dx),sy(dy));if(++q>=1500){c.stroke();c.beginPath();q=0;}}
      c.stroke();}
      c.globalAlpha=1;}}
  if(WAYS)WAYS.onStreets(c,lw);
  drawModeOverlays(c,lw);
  if(t3)draw3D(c);
  if(S.hoodLines&&!S.origin){c.beginPath();for(const h of HOODS)hoodPath(c,h);c.strokeStyle='rgba(18,18,18,.22)';c.lineWidth=0.8;c.setLineDash([3,3]);c.stroke();c.setLineDash([]);}
  if(S.selHood>=0){const h=HOODS[S.selHood];c.beginPath();c.rect(0,0,W,H);hoodPath(c,h);c.fillStyle='rgba(251,250,247,.66)';c.fill('evenodd');c.beginPath();hoodPath(c,h);c.strokeStyle='#121212';c.lineWidth=2.2;c.stroke();}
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
  c.beginPath();for(let i=0;i<BL.track.n;i++)polyline(c,BL.track,i);c.strokeStyle='#3b3935';c.lineWidth=strong?Math.max(3,V.s*7):2;c.stroke();
  if(strong){c.strokeStyle='#fbfaf7';c.lineWidth=Math.max(1,V.s*2.4);c.setLineDash([Math.max(5,V.s*14),Math.max(5,V.s*14)]);c.stroke();c.setLineDash([]);}
  // red line from the official GTFS shape
  c.beginPath();for(const ri of RED_ROUTES)routePath(c,ri);c.strokeStyle='#d1253a';c.lineWidth=strong?Math.max(4,V.s*9):2.6;c.stroke();
  // purple / green: planned corridors (municipal planning layers)
  const fa=S.future?0.9:(strong?0.42:0.25);c.globalAlpha=fa;c.beginPath();trace(c,BL.purple,null,true);c.fillStyle='#7c4ea6';c.fill();c.beginPath();trace(c,BL.greenl,null,true);c.fillStyle='#24995a';c.fill();c.globalAlpha=1;}
function drawModeOverlays(c,lw){const m=S.mode;
  if(S.origin)return;
  if(m==='bus'){
    strokeEdges(c,e=>EBL[e]&&EBUSP[e]>0,TOK.ill.yel,lw+5);
    if(S.busSpeed&&OB)drawBusSpeed(c,lw);else{const steps=[[1,10,'#a8a49a',0.9],[10,30,'#8d8980',1.6],[30,60,'#77746c',2.6],[60,100,'#77746c',3.6],[100,1e9,'#77746c',4.8]];
    for(const[a,b,col,wk] of steps)strokeEdges(c,e=>{const v=EBUSP[e]/2;return v>=a&&v<b;},col,Math.max(1,lw*0.55*wk));}
    c.globalAlpha=0.45;drawRail(c,false);c.globalAlpha=1;
    if(S.showCand&&!(S.selRoutes&&S.selRoutes.length))drawCandidates(c,lw);
    if(S.weekend){c.setLineDash([6,4]);for(const l of V3.weekend.lines){c.beginPath();for(const s of l.s){c.moveTo(sx(s[0]),sy(s[1]));for(let k=2;k<s.length;k+=2)c.lineTo(sx(s[k]),sy(s[k+1]));}c.strokeStyle=l.c;c.lineWidth=2.4;c.stroke();}c.setLineDash([]);}
    if(S.selRoutes&&S.selRoutes.length){c.fillStyle='rgba(251,250,247,.55)';c.fillRect(0,0,W,H);
      S.selRoutes.forEach((ri,k)=>{if(S.routeFocus>=0&&S.routeFocus!==ri)return;c.beginPath();routePath(c,ri);c.strokeStyle='#fff';c.lineWidth=7;c.stroke();c.strokeStyle=S.routeFocus===ri?'#121212':'#77746c';c.lineWidth=S.routeFocus===ri?4:2.6;c.stroke();});}
  } else if(m==='rail'){drawRail(c,true);}
  else if(m==='bike'){if(netOn())drawNet(c,'bike');else{if(!S.bscore)drawBikeMap(c,lw);drawBikeCand(c,lw);}} else if(m==='walk'&&netOn())drawNet(c,'walk'); else if(m==='walk'&&S.access){
    strokeEdges(c,e=>EPED[e]===1,'#1f8a4c',Math.max(3,lw*1.8));
    c.setLineDash([5,4]);strokeEdges(c,e=>EPED[e]===2,'#1f8a4c',Math.max(2,lw*1.2));c.setLineDash([]);
  } else if(m==='build'){drawProjects(c);}
  /* an open card is the one thing marked on the map: the proposals step back behind it */
  const back=fn=>{c.save();if(S.ent||S.prof)c.globalAlpha=0.2;fn();c.restore();};
  if(crossOn())back(()=>{drawCrossCand(c);drawWalkNbr(c,lw);});
  if(S.future&&!S.origin&&!netOn()&&!(S.mode==='bike'&&V.s>=LANE_S))drawFuture(c);
  if(lensOn('bike'))back(()=>drawBikeCand(c,lw));
  if(lensOn('transit')&&S.showCand)back(()=>drawCandidates(c,lw));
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
  if(m==='bus'&&V.s>=0.42){const r=Math.max(2.2,Math.min(5,V.s*3));for(let i=0;i<NSTOP;i++){const x=BUSSTOPS.xy[2*i],y=BUSSTOPS.xy[2*i+1];if(!inView(x,y))continue;dot(c,sx(x),sy(y),r*(BUSSTOPS.peak[i]>=80?1.25:1),'#fff','#121212',1.6);}}
  if(m==='bus'&&S.weekend&&V.s>=0.3){for(const o of V3.weekend.stops){if(!inView(o.x,o.y))continue;dot(c,sx(o.x),sy(o.y),2.6,'#44423d','#fff',1);}}
  if(m==='car'){
    for(const o of LOTS){if(o.k!==0||!inView(o.x,o.y,60))continue;const x=sx(o.x),y=sy(o.y);const side=Math.max(V.s<0.11?3:5,Math.sqrt(Math.max(o.a,200))*V.s);c.fillStyle='rgba(18,18,18,.78)';c.strokeStyle='#fff';c.lineWidth=1;c.beginPath();c.rect(x-side/2,y-side*V.tk/2,side,side*V.tk);c.fill();c.stroke();}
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
let PLACED={dest:new Set(),st:new Set(),place:new Set(),garden:new Map(),street:new Map(),hood:new Map()};
function destBadge(c,x,y,k,sel,r){r=r||(sel?12:10);c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=sel?'#121212':'#fff';c.fill();c.lineWidth=r<9?1.2:1.4;c.strokeStyle='#121212';c.stroke();
  c.save();const sc=(r*1.25)/24;c.translate(x-12*sc,y-12*sc);c.scale(sc,sc);c.lineWidth=r<9?2.2:1.9;c.lineCap='round';c.lineJoin='round';c.strokeStyle=sel?'#fff':'#121212';c.stroke(DPATH[k]);c.restore();}
function iconBadge(c,x,y,k,r,ring,hollow){c.beginPath();c.arc(x,y,r,0,7);c.fillStyle='#fff';c.fill();c.lineWidth=ring&&ring!=='#57534e'?2.2:1.3;c.strokeStyle=ring||'#121212';if(hollow)c.setLineDash([2.5,2]);c.stroke();c.setLineDash([]);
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
  if(!t3&&V.s<1.6){const narrow=W<560,minPop=z===0?(narrow?9000:7000):z===1?600:150,maxN=z===0?(narrow?10:18):99;const order=[...HOODS].sort((a,b)=>HPOP[b.i]-HPOP[a.i]);let n=0;
    const SERIF=getComputedStyle(document.body).getPropertyValue('--serif');
    order.forEach((h,rank)=>{if((HPOP[h.i]<minPop||n>=maxN)&&h.i!==S.selHood)return;const x=sx(h.c[0]),y=sy(h.c[1]);if(!on(x,y,0))return;const sel=h.i===S.selHood;n++;
      const f=(sel?'700':'600')+(narrow?' 12px ':' 14px ')+SERIF,w=tw(h.name,f),pad=z===0?8:4;if(!sel&&(x-w/2<4||x+w/2>W-4))return;const p=sel?0:(z<=1?10:z===2?40:60)+rank/1000;
      C.push({p,layer:0,r:[x-w/2-pad,y-9-pad/2,x+w/2+pad,y+9+pad/2],id:['hood',h.i],draw:()=>{c.font=f;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=5;c.strokeStyle='rgba(251,250,247,.97)';c.strokeText(h.name,x,y);c.fillStyle=sel?'#121212':'#5f5a4f';c.fillText(h.name,x,y);}});});}
  // stations
  const st=P.rail_future,seen=new Map();
  for(let i=0;i<st.n.length;i++){if(!stationOn(i))continue;const x=sx(st.xy[2*i]),y=sy(st.xy[2*i+1]);if(!on(x,y,10))continue;const l=st.l[i],isF=l==='סגול'||l==='ירוק',col=LINECOL[l]||'#121212';
    const rr=rl?(z===0?3.6:Math.max(4.2,Math.min(8,2.5+V.s*4))):Math.max(3,Math.min(6,2+V.s*3));
    if(z>=2){const R=rl?10:9;C.push({p:rl?1:12,force:rl,layer:2,r:[x-R-2,y-R-2,x+R+2,y+R+2],id:['st',i],draw:()=>iconBadge(c,x,y,l==='rail'?'train':'tram',R,col,isF&&!S.future)});}
    else C.push({p:rl?1:15,force:rl,layer:1,r:[x-rr-1,y-rr-1,x+rr+1,y+rr+1],id:['st',i],draw:()=>{if(rl)dot(c,x,y,rr,'#fff',col,isF&&!S.future?1.6:2.6);else dot(c,x,y,rr,'#fff','#121212',1.6);}});
    const key=st.n[i];const prev=seen.get(key);if(prev&&Math.hypot(prev[0]-x,prev[1]-y)<60)continue;seen.set(key,[x,y]);
    const ox=z>=2?(rl?10:9)+5:rr+4;if((rl&&z>=1)||z===3&&V.s>0.9){const f=font12('600'),w=tw(key,f);C.push({p:rl?8:30,layer:3,r:[x+ox-1,y-8,x+ox+2+w,y+8],draw:()=>{c.font=f;c.textAlign='left';c.textBaseline='middle';c.lineWidth=3;c.strokeStyle='rgba(255,255,255,.92)';c.strokeText(key,x+ox,y);c.fillStyle=rl?col:'#121212';c.fillText(key,x+ox,y);}});}}
  // key destinations: on the city view only the best known ones, smaller; names from the neighbourhood view
  if(destOn())DEST.forEach((o,i)=>{const x=sx(o.x),y=sy(o.y);if(!on(x,y,14))return;const sel=i===S.dest;if(z===0&&!sel&&!isTier1(o.n))return;
    const r=sel?12:z===0?7:z===1?8.5:10;C.push({p:sel?0:z<=1?20+(isTier1(o.n)?0:1):5,force:sel,layer:2,r:[x-r-2,y-r-2,x+r+2,y+r+2],id:['dest',i],draw:()=>destBadge(c,x,y,DCAT[i],sel,r)});
    if(z>=2||sel){const f=font12('700'),w=tw(o.n,f);C.push({p:sel?0:z===2?25:6,force:sel,layer:4,r:[x-w/2-3,y+r+3,x+w/2+3,y+r+18],draw:()=>{c.font=f;c.textAlign='center';c.textBaseline='top';c.lineWidth=3.6;c.strokeStyle='rgba(255,255,255,.96)';c.strokeText(o.n,x,y+r+3);c.fillStyle='#121212';c.fillText(o.n,x,y+r+3);}});}});
  // places with an icon (hospitals, universities, culture, sport…): street view only, names when closer
  if(destOn()&&z>=3)PLACES.forEach((o,i)=>{const x=sx(o.x),y=sy(o.y);if(!on(x,y,14))return;const R=8.5;
    C.push({p:28,layer:2,r:[x-R-2,y-R-2,x+R+2,y+R+2],id:['place',i],draw:()=>iconBadge(c,x,y,o.c,R,'#57534e')});
    if(V.s>=1.0){const f=font12('600'),w=tw(o.n,f);C.push({p:36,layer:4,r:[x-w/2-3,y+R+3,x+w/2+3,y+R+18],draw:()=>{c.font=f;c.textAlign='center';c.textBaseline='top';c.lineWidth=3.4;c.strokeStyle='rgba(255,255,255,.95)';c.strokeText(o.n,x,y+R+3);c.fillStyle='#44403c';c.fillText(o.n,x,y+R+3);}});}});
  // named gardens: big ones from the neighbourhood view, small ones only close up
  if(!t3&&z>=2&&(destOn()||S.mode==='shade'||S.mode==='walk')){const minA=z===2?20000:V.s<1.2?3000:0;
    const seenG=new Set();GORD.forEach(i=>{const g=GARDENS[i];if(g.a<minA||seenG.has(g.n))return;const x=sx(g.x),y=sy(g.y);if(!on(x,y,0))return;seenG.add(g.n);const f='italic 500 12px '+SANS(),w=tw(g.n,f);
      C.push({p:44-Math.min(4,Math.log10(g.a)),layer:0,r:[x-w/2-3,y-8,x+w/2+3,y+8],id:['garden',i],draw:()=>{c.font=f;c.textAlign='center';c.textBaseline='middle';c.lineWidth=3;c.strokeStyle='rgba(251,250,247,.92)';c.strokeText(g.n,x,y);c.fillStyle='#2f7d4f';c.fillText(g.n,x,y);}});});}
  if(WAYS&&!t3){WAYS.useCtx(c);WAYS.labels(C,tw,on,font12);}
  // street names along the street, from the street view; main axes first
  if(!t3&&z>=3){const f=font12('500');c.font=f;const SA=STANCH;for(let k=0;k<SA.n;k++){const X0=SA.xy[2*k],Y0=SA.xy[2*k+1];const x=sx(X0),y=sy(Y0);if(!on(x,y,-20))continue;const sid=SA.sid[k],nm=SNAMES[sid];
      const w=tw(nm,f);const aw=SA.ang[k]*2*Math.PI/180,a=-Math.atan2(Math.sin(aw)*V.tk,Math.cos(aw));const ca=Math.abs(Math.cos(a)),sa=Math.abs(Math.sin(a));const hw=(w/2+3)*ca+8*sa,hh=(w/2+3)*sa+8*ca;
      C.push({p:(ROADSID.has(sid)?32:48)-Math.min(6,Math.log10(SA.slen[k]+1)),layer:3,r:[x-hw,y-hh,x+hw,y+hh],id:['street',k],draw:()=>{c.save();c.translate(x,y);c.rotate(a);c.font=f;c.textAlign='center';c.textBaseline='middle';c.lineWidth=3.2;c.strokeStyle='rgba(255,255,255,.95)';c.strokeText(nm,0,0);c.fillStyle='#3f3d38';c.fillText(nm,0,0);c.restore();}});}}
  // bus-stop names, very close up in the bus view
  if(S.mode==='bus'&&V.s>=1.2){for(let i=0;i<NSTOP;i++){const x=sx(BUSSTOPS.xy[2*i]),y=sy(BUSSTOPS.xy[2*i+1]);if(!on(x,y,0))continue;const nm=BUSSTOPS.n[i],f=font12('500'),w=tw(nm,f);
      C.push({p:55,layer:3,r:[x+6,y-8,x+10+w,y+8],draw:()=>{c.font=f;c.textAlign='left';c.textBaseline='middle';c.lineWidth=3;c.strokeStyle='rgba(255,255,255,.95)';c.strokeText(nm,x+8,y);c.fillStyle='#121212';c.fillText(nm,x+8,y);}});}}
  // the sea
  if(z<=2){const x=sx(-3600),y=sy(500),f='italic 500 14px '+getComputedStyle(document.body).getPropertyValue('--serif'),w=tw('הים התיכון',f);if(on(x,y,-40))C.push({p:90,layer:0,r:[x-w/2,y-10,x+w/2,y+10],draw:()=>{c.font=f;c.fillStyle='#6f8796';c.textAlign='center';c.textBaseline='middle';c.fillText('הים התיכון',x,y);}});
    const fn='italic 500 13px '+getComputedStyle(document.body).getPropertyValue('--serif');for(const o of CTX.labels){const x=sx(o.x),y=sy(o.y),w=tw(o.n,fn);if(on(x,y,-20))C.push({p:95,layer:0,r:[x-w/2,y-9,x+w/2,y+9],draw:()=>{c.font=fn;c.fillStyle='#a39d90';c.textAlign='center';c.textBaseline='middle';c.fillText(o.n,x,y);}});}}
  // greedy placement by priority
  C.sort((a,b)=>a.p-b.p);const taken=[],out=[];PLACED={dest:new Set(),st:new Set(),place:new Set(),garden:new Map(),street:new Map(),hood:new Map()};
  const free=r=>{for(const q of taken)if(!(r[2]<q[0]||r[0]>q[2]||r[3]<q[1]||r[1]>q[3]))return false;return true;};
  // points already drawn on the map (clusters) also block labels
  for(const cl of CLUSTERS){const X=sx(cl.x),Y=sy(cl.y);taken.push([X-cl.r,Y-cl.r,X+cl.r,Y+cl.r]);}
  // map controls and the legend sit on top of the canvas: labels keep out from under them
  {const cr=cv.getBoundingClientRect();for(const el of document.querySelectorAll('#legend,.ctrl,#t3d,#tins')){const r=el.getBoundingClientRect();if(!r.width||!r.height||getComputedStyle(el).display==='none')continue;taken.push([r.left-cr.left-4,r.top-cr.top-4,r.right-cr.left+4,r.bottom-cr.top+4]);}}
  for(const it of C){if(it.force||free(it.r)){taken.push(it.r);out.push(it);if(it.id){const P_=PLACED[it.id[0]];P_ instanceof Map?P_.set(it.id[1],it.r):P_.add(it.id[1]);}}}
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
  drawOverlay(ctx);if((S.prof||S.ent)&&!S.arg&&sceneKey.cx===V.cx&&sceneKey.cy===V.cy&&sceneKey.s===V.s){const k=scene.width/W;for(const q of PLACED.hood.values()){const[x0,y0,x1,y1]=q;if(x0>=0&&y0>=0&&x1<=W&&y1<=H)ctx.drawImage(scene,(x0+4)*k,y0*k,(x1-x0-8)*k,(y1-y0)*k,x0+4,y0,x1-x0-8,y1-y0);}}drawScale();}
window.__sceneMs=()=>sceneMs;function scheduleScene(){if(sceneTimer)return;const snap=V.cx+','+V.cy+','+V.s;sceneTimer=setTimeout(()=>{sceneTimer=null;if(snap!==V.cx+','+V.cy+','+V.s){scheduleScene();return;}sceneKey=null;renderScene();dirty=true;},130);}
function drawOverlay(c){c.lineCap='round';c.lineJoin='round';storyOverlay(c);focusWash(c);const argOn=typeof ARG!=='undefined'&&!!ARG.live();
  if(S.hover&&S.hover.hood&&S.hover.hood.i!==S.selHood){c.beginPath();hoodPath(c,S.hover.hood);c.strokeStyle='rgba(18,18,18,.7)';c.lineWidth=1.6;c.stroke();}
  if(S.hover&&S.hover.way!=null&&!(S.ent&&S.ent.t==='way'&&S.ent.i===S.hover.way))WAYS.mark(c,S.hover.way,false);if(S.ent&&S.ent.t==='way')WAYS.mark(c,S.ent.i,true);
  if(S.hover&&S.hover.e!=null){const e=S.hover.e,a=E[2*e],b=E[2*e+1];c.beginPath();c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));c.strokeStyle='rgba(18,18,18,.85)';c.lineWidth=Math.max(5,V.s*10);c.stroke();}
  const roadPath=r=>{c.beginPath();for(const arr of [r.edges,r.link])for(const e of arr){const a=E[2*e],b=E[2*e+1];c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));}};
  if(S.hover&&S.hover.road!=null&&S.hover.road!==S.road){roadPath(ROADS[S.hover.road]);c.strokeStyle='rgba(18,18,18,.55)';c.lineWidth=Math.max(4,V.s*10);c.stroke();}
  const streetPath=sid=>{c.beginPath();for(const e of streetEdges(sid)){const a=E[2*e],b=E[2*e+1];c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));}};
  if(S.hover&&S.hover.street!=null&&!(S.prof&&S.prof.sid===S.hover.street)){streetPath(S.hover.street);c.strokeStyle='rgba(18,18,18,.5)';c.lineWidth=Math.max(4,V.s*9);c.stroke();}
  if(argOn)ARG.draw(c);
  if(S.prof&&!S.cfocus&&!argOn){roadPath(S.prof);c.strokeStyle='#fff';c.lineWidth=Math.max(6,V.s*16);c.stroke();c.strokeStyle='#121212';c.lineWidth=Math.max(3,V.s*9);c.stroke();}
  if(S.ent&&S.ent.t==='cand'){const k=CAND[S.ent.i];c.beginPath();for(const e of k.ed){const a=E[2*e],b=E[2*e+1];c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));}c.strokeStyle='#fff';c.lineWidth=Math.max(8,V.s*16);c.stroke();c.strokeStyle='#121212';c.lineWidth=Math.max(4,V.s*9);c.stroke();}
  drawEntLink(c);drawEntFuture(c);
  if(S.ent&&S.ent.t==='seg'){const e=S.ent.e,a=E[2*e],b=E[2*e+1];c.beginPath();c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));c.strokeStyle='#121212';c.lineWidth=Math.max(7,V.s*14);c.stroke();c.strokeStyle='#fff';c.lineWidth=Math.max(3,V.s*6);c.stroke();}
  if(S.ent&&(S.ent.t==='station'||S.ent.t==='stop'||S.ent.t==='lot'||S.ent.t==='ahz')){const p=entXY(S.ent);if(p){c.beginPath();c.arc(sx(p[0]),sy(p[1]),12,0,7);c.strokeStyle='#121212';c.lineWidth=2.5;c.stroke();}}
  if(S.cfocus&&S.prof)drawCompFocus(c);
  fixOverlay(c);if(typeof walkOverlay==='function')walkOverlay(c);mlOverlay(c);nbArrows(c);
  if(S.cursor!=null){const x=sx(NXY[2*S.cursor]),y=sy(NXY[2*S.cursor+1]);dot(c,x,y,11,'rgba(18,18,18,.18)');dot(c,x,y,6,'#fff','#121212',3);}
  if(S.origin){const x=sx(S.origin.x),y=sy(S.origin.y);const t=(performance.now()%2000)/2000;c.beginPath();c.arc(x,y,8+t*26,0,7);c.strokeStyle='rgba(18,18,18,'+(0.5*(1-t))+')';c.lineWidth=2;c.stroke();dirty=true;dot(c,x,y,6,'#121212','#fff',2);
    if(S.nearest&&V.s>0.18&&!argOn){c.font='600 12px '+SANS();c.textAlign='center';c.textBaseline='bottom';const placed=[];
      for(const nr of S.nearest){if(!nr||nr.i<0||!DAILY.includes(nr.k))continue;const p=P[nr.k];const px=sx(p.xy[2*nr.i]),py=sy(p.xy[2*nr.i+1]);dot(c,px,py,5,'#fff','#121212',2.2);
        const lb=CAT[nr.k].one+' · '+fmtMin(nr.t),tw=c.measureText(lb).width,rc=[px-tw/2-2,py-21,px+tw/2+2,py-6];if(placed.some(q=>!(rc[2]<q[0]||rc[0]>q[2]||rc[3]<q[1]||rc[1]>q[3])))continue;placed.push(rc);c.lineWidth=3;c.strokeStyle='rgba(255,255,255,.95)';c.strokeText(lb,px,py-8);c.fillStyle='#121212';c.fillText(lb,px,py-8);}}}}
function drawScale(){if(!(V.s>0)||!isFinite(V.s))return;const target=110/V.s,p=Math.pow(10,Math.floor(Math.log10(target)));let v=p;for(const m of[1,2,5,10])if(m*p<=target)v=m*p;$('#scale').innerHTML=(v>=1000?(v/1000)+' ק״מ':v+' מ׳')+'<i style="width:'+(v*V.s).toFixed(0)+'px"></i>';}
function loop(){if(dirty){dirty=false;render();}requestAnimationFrame(loop);}

/* ---------- interaction ---------- */
const ptrs=new Map();let drag=null,moved=0,pinch=null,anim=null;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);ptrs.set(e.pointerId,{x:e.offsetX,y:e.offsetY});moved=0;anim=null;
  if(ptrs.size===1)drag={x:e.offsetX,y:e.offsetY,cx:V.cx,cy:V.cy};
  if(ptrs.size===2){const[a,b]=[...ptrs.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),s:V.s,wx:wx((a.x+b.x)/2),wy:wy((a.y+b.y)/2)};drag=null;}});
cv.addEventListener('pointermove',e=>{if(ptrs.has(e.pointerId))ptrs.set(e.pointerId,{x:e.offsetX,y:e.offsetY});
  if(pinch&&ptrs.size===2){const[a,b]=[...ptrs.values()];V.s=clampS(pinch.s*Math.hypot(a.x-b.x,a.y-b.y)/pinch.d);const mx=(a.x+b.x)/2,my=(a.y+b.y)/2;V.cx=pinch.wx-(mx-W/2)/V.s;V.cy=pinch.wy+(my-H/2)/(V.s*V.tk);moved=99;dirty=true;return;}
  if(drag){const dx=e.offsetX-drag.x,dy=e.offsetY-drag.y;moved=Math.max(moved,Math.hypot(dx,dy));if(moved>3){cv.classList.add('drag');V.cx=drag.cx-dx/V.s;V.cy=drag.cy+dy/(V.s*V.tk);dirty=true;}return;}
  if(e.pointerType==='mouse')hoverAt(e.offsetX,e.offsetY);});
function endPtr(e){if(!ptrs.has(e.pointerId))return;ptrs.delete(e.pointerId);cv.classList.remove('drag');hideTip();
  if(drag&&moved<=3&&ptrs.size===0)clickAt(e.offsetX,e.offsetY);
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
  if(B.has('taba')){c.lineWidth=1.4;for(const t of TABA){if(!inView(t.x,t.y,400))continue;c.beginPath();for(const r of t.r)ringPath(c,r);c.fillStyle=t.area>3e5?'rgba(18,18,18,.03)':'rgba(18,18,18,.08)';c.fill('evenodd');c.strokeStyle='rgba(18,18,18,.7)';c.setLineDash([5,3]);c.stroke();c.setLineDash([]);}}
  if(B.has('permits')){const R=PERM.rows;const r=clamp(1.8+V.s*2,2.4,5);const idx=[];R.forEach((q,i)=>{if(q[2]<=2)idx.push(i);});
    clusterDraw(c,idx.length,j=>R[idx[j]][0],j=>R[idx[j]][1],(c,j)=>{const q=R[idx[j]];dot(c,sx(q[0]),sy(q[1]),r,PSTG_COL[q[2]]);},'#77746c','בקשות והיתרים',84);}
  if(B.has('constr')){for(const o of CONSTR){if(!inView(o.x,o.y,60))continue;const x=sx(o.x),y=sy(o.y);if(V.s>0.5){c.beginPath();for(const r of o.r)ringPath(c,r);c.fillStyle='rgba(18,18,18,.28)';c.fill();c.strokeStyle='#121212';c.lineWidth=1.2;c.stroke();}
    const rr=V.s<0.15?2.2:clamp(2.5+V.s*2.5,3,6);c.beginPath();c.moveTo(x,y-rr*1.2);c.lineTo(x+rr,y+rr*.8);c.lineTo(x-rr,y+rr*.8);c.closePath();c.fillStyle='#121212';c.fill();if(V.s>=0.15){c.strokeStyle='#fff';c.lineWidth=1;c.stroke();}}}
  if(B.has('afford')){for(const o of AFF){if(!inView(o.x,o.y))continue;dot(c,sx(o.x),sy(o.y),V.s<0.2?3:5,'#fff','#121212',2);}}
  if(B.has('roadworks')){c.strokeStyle='#121212';c.lineWidth=Math.max(2,V.s*5);c.setLineDash([4,3]);c.beginPath();for(const o of RW)for(const l of o.l){c.moveTo(sx(l[0]),sy(l[1]));for(let k=2;k<l.length;k+=2)c.lineTo(sx(l[k]),sy(l[k+1]));}c.stroke();c.setLineDash([]);}}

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
  CAND.forEach((k,i)=>{c.beginPath();for(const e of k.ed){const a=E[2*e],b=E[2*e+1];c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));}
    c.strokeStyle=TOK.busLaneCand;c.lineWidth=Math.max(3,lw*1.6);c.stroke();});c.setLineDash([]);c.lineCap='round';}
function candInArea(){return CAND.map((k,i)=>({k,i})).filter(o=>AREA&&Array.from(o.k.ed).some(e=>AREA.f(EMX[e],EMY[e],e)));}
function candSection(){if(!CAND.length)return '';let list=candInArea(),scope='באזור שעל המסך';if(!list.length){if(!cityView())return '';list=CAND.map((k,i)=>({k,i}));scope='בכל העיר';}list=[...list].sort((a,b)=>(b.k.run||0)-(a.k.run||0));
  return '<section>'+lbl('איפה נת״צ ישלים הכי הרבה','נת״צ רציף אחרי ההשלמה')+'<div class="srank">'+list.slice(0,5).map(o=>'<button data-cand="'+o.i+'" data-tip="'+esc(o.k.bph+' אוטובוסים לשעה. בשיא '+o.k.vp+' קמ״ש, מוקדם בבוקר '+o.k.v0+' קמ״ש. עד '+fmtSec(o.k.dps)+' לכל אוטובוס')+'"><i style="background:#121212"></i><span>'+esc(o.k.n)+' <small class="num">'+(o.k.len/1000).toFixed(1)+' ק״מ · '+nice(o.k.bmh)+' דק׳ אבודות בכל שעה</small></span><b class="num">'+((o.k.run||o.k.len)/1000).toFixed(1)+' ק״מ</b></button>').join('')+'</div>'+
    how(scope+': מקטעים עם 60 אוטובוסים ומעלה בשעת שיא, בלי נת״צ, שבהם הפקק מעכב אוטובוסים. הדירוג: אורך הנת״צ הרציף שייווצר, כלומר המקטע עצמו ועוד נת״צים קיימים שממשיכים אותו באותו כיוון. נת״צ רציף חוסך יותר מאיים קצרים.')+'</section>';}
function candCard(i){const k=CAND[i];S.ent={t:'cand',i};bump();
  showCard(head('נת״צ ב'+k.n,'הצעה · '+(k.len/1000).toFixed(1)+' ק״מ')+PCL.html('cand'+i,PCL.lane(k))+
    '<section class="foot">'+src('מקורות: מיקומי אוטובוסים בפועל ממאגר Open Bus של הסדנא לידע ציבורי, 14–17.12.2026 (7:00–9:00 ו-5:00–6:30); תדירות: GTFS משרד התחבורה; נת״צים: GIS עיריית תל אביב-יפו. אין נתון פתוח על מספר הנוסעים, ולכן אי אפשר לתרגם את ההפסד לשעות נוסע.')+'</section>',p=>PCL.bind(p));
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const e of k.ed){x0=Math.min(x0,EMX[e]);x1=Math.max(x1,EMX[e]);y0=Math.min(y0,EMY[e]);y1=Math.max(y1,EMY[e]);}const t=fitBB([x0-200,y0-200,x1+200,y1+200],40);flyTo(t.cx,t.cy,Math.min(t.s,1.2));}

/* interventions: missing bike links, bus-lane continuity, mid-block crossings — ranked by network effect (scripts/lenses.py → int.json) */
const INT=J('d-int');
const BCAND=INT.bike.map(o=>({...o,ed:dec(o.edges,Int32Array)})),XCAND=INT.cross.map(o=>({...o,ed:dec(o.edges,Int32Array)}));
const ECOMP=dec(INT.edge_bcomp,Uint8Array);
/* section 20: neighbourhood connections, ranked by the residents they connect (pipeline/streets_v20.py → int.json) */
const NBCAND=(INT.nbike||[]).map(o=>({...o,ed:dec(o.edges,Int32Array)})),NWCAND=(INT.nwalk||[]).map(o=>({...o,ed:dec(o.edges,Int32Array)}));
const NB_KIND={contraflow:'פתיחת הרחוב לרכיבה נגד הכיוון',contraflow_park:'רכיבה נגד הכיוון, עם ביטול חניה בצד אחד',contraflow_check:'רכיבה נגד הכיוון: לבדוק בשטח אם חונים משני הצדדים',lane:'נתיבי אופניים צבועים',contraflow_lane:'נתיב אופניים מסומן נגד הכיוון',contraflow_lane_park:'נתיב נגד הכיוון, עם ביטול חניה בצד אחד',protected:'שביל מוגן בכביש ראשי'};
/* three axes (section 20): space, ease, need, 0-100 each; overall = (space + ease + 2 x need) / 4 */
const AX=[['sp','מקום','יש מקום פיזי לשינוי: רוחב אחרי החניה, נמדד בתצלום האוויר 2023. 50 = לא נמדד'],['ea','קלות','כמה זול ופשוט: שלטים, צבע, נתיב, שביל מוגן, ומקומות החניה שיורדים'],['ne','צורך','תושבים שמתחברים, ערך לרשת (חיבור בין חלקים וקיצור דרך) והסכנה היום']];
const axLine=k=>AX.map(([a,l])=>l+' '+k[a]).join(' · ');
const axBars=k=>'<div class="crs">'+AX.map(([a,l,tip])=>'<div class="cr n3" data-tip="'+esc(tip)+'"><span class="cn">'+l+'</span><span class="cb"><i style="width:'+Math.max(3,k[a])+'%;background:'+colRG(k[a]/100)+'"></i></span><span class="cv num">'+k[a]+'</span></div>').join('')+'</div>';
const NW_FIX={wid:'מדרכה רחבה יותר על חשבון חניה בצד אחד',shade:'עצים לאורך המדרכה',noise:'האטת התנועה ל-30 קמ״ש',xing:'מעברי חצייה והאטה בצמתים',lot:'חזית לרחוב במקום החניון',noise_src:'טיפול ברעש בכביש הראשי הסמוך'};
for(const o of INT.bus)if(CAND[o.i])Object.assign(CAND[o.i],{run:o.run,gain:o.gain,touch:o.touch});

const CAND_COL=TOK.busLaneCand;
const fmtM=m=>m<1000?nice(m)+' מ׳':(m/1000).toFixed(1)+' ק״מ';
const linkName=n=>n==='הולכי רגל'?'מעבר הולכי רגל':n;

/* ---------- map ---------- */

function badge(c,x,y,n,col){const r=n>9?9:8;dot(c,x,y,r,col,'#fff',2);c.fillStyle='#fff';c.font='700 12px '+SANS();c.textAlign='center';c.textBaseline='middle';c.fillText(String(n),x,y+0.5);}
function drawLinks(c,list,lw,maxN){c.setLineDash([6,4]);c.lineCap='butt';
  list.forEach(k=>{c.beginPath();for(const e of k.ed){const a=E[2*e],b=E[2*e+1];c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));}c.strokeStyle=CAND_COL;c.lineWidth=Math.max(4,lw*1.8);c.stroke();});
  c.setLineDash([]);c.lineCap='round';list.slice(0,maxN).forEach((k,i)=>badge(c,sx(k.x),sy(k.y),i+1,CAND_COL));}
function drawBikeCand(c,lw){if(S.showCand)drawLinks(c,BCAND,lw,V.s>=0.12?15:5);if(S.showNbr)drawNbr(c,NBCAND,lw);}
function badgeO(c,x,y,n,col){dot(c,x,y,9,'#fff',col,2.5);c.fillStyle=col;c.font='700 12px '+SANS();c.textAlign='center';c.textBaseline='middle';c.fillText(String(n),x,y+0.5);}
function drawNbr(c,list,lw){const maxN=V.s>=0.12?20:8;c.setLineDash([2,4]);c.lineCap='round';
  list.forEach(k=>{c.beginPath();for(const e of k.ed){const a=E[2*e],b=E[2*e+1];c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));}c.strokeStyle=CAND_COL;c.lineWidth=Math.max(3.5,lw*1.6);c.stroke();});
  c.setLineDash([]);list.slice(0,maxN).forEach((k,i)=>badgeO(c,sx(k.x),sy(k.y),i+1,CAND_COL));}
function drawWalkNbr(c,lw){if(S.showNwk)drawNbr(c,NWCAND,lw);}
function drawCrossCand(c){if(!S.showCand)return;XCAND.slice(0,V.s>=0.12?30:10).forEach((o,i)=>badge(c,sx(o.x),sy(o.y),i+1,CAND_COL));}
const lensOn=k=>S.mode==='score'&&S.lens===k&&!S.origin;
const crossOn=()=>lensOn('walk');
const bikeLinksOn=()=>S.mode==='bike'||lensOn('bike');
const laneCandOn=()=>S.mode==='bus'||lensOn('transit');
function drawEntLink(c){const t=S.ent&&S.ent.t;if(t!=='bcand'&&t!=='xcand'&&t!=='nbcand'&&t!=='nwcand')return;const k=(t==='bcand'?BCAND:t==='nbcand'?NBCAND:t==='nwcand'?NWCAND:XCAND)[S.ent.i];
  c.beginPath();for(const e of k.ed){const a=E[2*e],b=E[2*e+1];c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));}
  c.strokeStyle='#fff';c.lineWidth=Math.max(9,V.s*17);c.stroke();c.strokeStyle=t==='xcand'?'#121212':CAND_COL;c.lineWidth=Math.max(5,V.s*10);c.stroke();
  if(t==='xcand'){dot(c,sx(k.x),sy(k.y),10,'#fff',CAND_COL,3);c.fillStyle=CAND_COL;c.font='700 14px '+SANS();c.textAlign='center';c.textBaseline='middle';c.fillText('+',sx(k.x),sy(k.y)+0.5);}}

  /* riding against the traffic: on each long enough edge, the cars' way in grey and the new way for bikes in the link colour (OSM direction) */
function nbArrows(c){const t=S.ent&&S.ent.t;if(t!=='nbcand')return;const k=NBCAND[S.ent.i];if(!k||!/^contraflow/.test(k.kind)||!(LB.osm&&LB.osm.owdir))return;{const D=LB.osm.owdir;
    const arw=(x,y,ux,uy,col)=>{const L=12,W=7;c.beginPath();c.moveTo(x+ux*L,y+uy*L);c.lineTo(x-ux*L/2-uy*W,y-uy*L/2+ux*W);c.lineTo(x-ux*L/2+uy*W,y-uy*L/2-ux*W);c.closePath();c.fillStyle=col;c.fill();c.strokeStyle='#fff';c.lineWidth=2;c.stroke();};
    let acc=60;for(const e of k.ed){const d=D[e];if(d!=='f'&&d!=='b')continue;const a=E[2*e],b=E[2*e+1];let x0=sx(NXY[2*a]),y0=sy(NXY[2*a+1]),x1=sx(NXY[2*b]),y1=sy(NXY[2*b+1]);const l=Math.hypot(x1-x0,y1-y0);acc+=l;if(l<12||acc<90)continue;acc=0;
      let ux=(x1-x0)/l,uy=(y1-y0)/l;if(d==='b'){ux=-ux;uy=-uy;}const mx=(x0+x1)/2,my=(y0+y1)/2,o=Math.max(12,V.s*12);
      arw(mx-ux*10-uy*o,my-uy*10+ux*o,ux,uy,'#6b6862');arw(mx+ux*10+uy*o,my+uy*10-ux*o,-ux,-uy,'#2e8b57');}}}
/* ---------- hit testing and hover ---------- */
function hitInterventions(px,py,test){
  if(S.showNbr&&bikeLinksOn())NBCAND.forEach((o,i)=>test('nbcand',i,o.x,o.y));
  if(S.showNwk&&crossOn())NWCAND.forEach((o,i)=>test('nwcand',i,o.x,o.y));
  if(!S.showCand)return;
  if(bikeLinksOn())BCAND.forEach((o,i)=>test('bcand',i,o.x,o.y));
  if(crossOn())XCAND.forEach((o,i)=>test('xcand',i,o.x,o.y));}
function hitLinkEdge(x,y){const b=bikeLinksOn(),w=crossOn();if(!(b&&(S.showCand||S.showNbr))&&!(w&&S.showNwk))return null;const e=nearestEdgeAt(x,y,Math.max(10,9/V.s));if(e<0)return null;
  if(b&&S.showCand){const i=BCAND.findIndex(k=>k.ed.includes(e));if(i>=0)return{t:'bcand',i};}
  if(b&&S.showNbr){const i=NBCAND.findIndex(k=>k.ed.includes(e));if(i>=0)return{t:'nbcand',i};}
  if(w&&S.showNwk){const i=NWCAND.findIndex(k=>k.ed.includes(e));if(i>=0)return{t:'nwcand',i};}
  return null;}
function labelInterventions(t,i){
  if(t==='bcand'){const k=BCAND[i];return['חוליה חסרה '+(i+1)+': '+linkName(k.n),fmtM(k.len)+' שמחברים '+fmtM(k.gain)+' של שבילים · לחצו לפרטים'];}
  if(t==='xcand'){const k=XCAND[i];return['מעבר חצייה מוצע '+(i+1)+': '+k.n,'בלוק של '+fmtM(k.len)+' בלי מקום לחצות · לחצו לפרטים'];}
  if(t==='nbcand'){const k=NBCAND[i];return['שביל חסר '+(i+1)+': '+k.n+' · ציון '+k.sc,NB_KIND[k.kind]+' · '+axLine(k)+' · לחצו לפרטים'];}
  if(t==='nwcand'){const k=NWCAND[i];return['חיבור שכונה להליכה '+(i+1)+': '+k.n+' · ציון '+k.sc,NW_FIX[k.fix]+' · '+axLine(k)+' · לחצו לפרטים'];}
  return null;}

/* candidates whose street touches a set of edges (a network, a route) */
function candTouching(list,ed){const nodes=new Set();for(const e of ed){nodes.add(E[2*e]);nodes.add(E[2*e+1]);}const out=[];list.forEach((k,i)=>{for(const e of k.ed)if(nodes.has(E[2*e])||nodes.has(E[2*e+1])){out.push(i);break;}});return out;}
function candRows(list,ids,attr,kind){return ids.slice(0,6).map(j=>{const k=list[j];return '<button data-'+attr+'="'+j+'"><i class="rk rko" style="color:'+CAND_COL+';border-color:'+CAND_COL+'">'+(j+1)+'</i><span>'+esc(k.n)+' <small class="num">'+(kind==='bike'?NB_KIND[k.kind]:NW_FIX[k.fix])+' · '+axLine(k)+'</small></span><b class="num">'+k.sc+'</b></button>';}).join('');}
/* ---------- panel sections ---------- */
function inAreaList(list){const ok=o=>goodName(o.k.n)||o.k.n==='הולכי רגל',a=list.map((k,i)=>({k,i})).filter(o=>ok(o)&&AREA&&AREA.f(o.k.x,o.k.y));return a.length||!cityView()?[a,S.selHood>=0?'בשכונה הזו':'באזור שעל המסך']:[list.map((k,i)=>({k,i})).filter(ok),'בכל העיר'];}
function bikeNetSection(ed){const P=CF.path,km=k=>sumE(ed,e=>EBK[e]&&P[e]===P[e]&&bqTier(P[e])===k)/1000,tot=km(0)+km(1)+km(2)+km(3);
  return '<section>'+lbl('איכות השבילים כאן','ק״מ רחוב')+'<div class="dist">'+[0,1,2,3].map(k=>{const v=km(k);return v>0?'<i style="width:'+(v/(tot||1)*100)+'%;background:'+BQT[k].c+'" data-tip="'+BQT[k].l+': '+v.toFixed(1)+' ק״מ"></i>':'';}).join('')+'</div>'+
    how('בכל העיר '+INT.bike_main_km+' ק״מ מתוך '+INT.bike_total_km+' ק״מ שבילים מחוברים לרשת אחת רציפה. השאר מתחלק ל-'+(INT.bike_comps-1)+' מקטעי שביל נפרדים. שבילים נחשבים מחוברים כשהקווים שלהם נוגעים, עד 10 מ׳ זה מזה, לפי השכבה העירונית.')+'</section>';}
function bikeCandSection(){const[list,scope]=inAreaList(BCAND);if(!list.length)return '';
  return '<section>'+lbl('איפה חוליה חסרה תחבר הכי הרבה','שביל שיתחבר')+'<div class="srank">'+list.slice(0,6).map(o=>'<button data-bcand="'+o.i+'"><i class="rk" style="background:'+CAND_COL+'">'+(o.i+1)+'</i><span>'+esc(linkName(o.k.n))+' <small class="num">'+fmtM(o.k.len)+'</small></span><b class="num">'+fmtM(o.k.gain)+'</b></button>').join('')+'</div>'+
    how(scope+'. הדירוג: כמה שביל מצטרף לרשת על כל מטר של השלמה, כשכל השלמה נבחרת אחרי שהקודמות כבר בוצעו.')+'</section>';}
function crossSection(){const[list,scope]=inAreaList(XCAND);if(!list.length)return '';
  return '<section>'+lbl('איפה מעבר חצייה יעזור הכי הרבה','אורך הבלוק')+'<div class="srank">'+list.slice(0,5).map(o=>'<button data-xcand="'+o.i+'"><i class="rk" style="background:'+CAND_COL+'">'+(o.i+1)+'</i><span>'+esc(o.k.n)+' <small class="num">'+nice(o.k.side)+' תושבים לפחות מכל צד</small></span><b class="num">'+fmtM(o.k.len)+'</b></button>').join('')+'</div>'+
    how(scope+'. בלוקים בכביש ראשי או בשדרה שארוכים פי 1.5 ויותר מהתקן, מדורגים לפי מספר התושבים עד 300 מ׳ בצד הפחות מאוכלס של הכביש (מי שבאמת צריך לחצות), כפול החריגה מהתקן. הערכה: אין שכבה פתוחה של מעברי חצייה.')+'</section>';}
function nbrSection(list,kind){const[L,scope]=inAreaList(list),bike=kind==='bike';if(!L.length)return '';
  return '<section>'+lbl(bike?'חיבורי שכונה לאופניים':'חיבורי שכונה להליכה','ציון: מקום, קלות, צורך')+'<div class="srank">'+L.slice(0,6).map(o=>'<button data-n'+(bike?'b':'wc')+'="'+o.i+'"><i class="rk rko" style="color:'+CAND_COL+';border-color:'+CAND_COL+'">'+(o.i+1)+'</i><span>'+esc(o.k.n)+' <small class="num">'+(bike?NB_KIND[o.k.kind]:NW_FIX[o.k.fix])+' · '+fmtM(o.k.len)+' · '+nice(o.k.gain)+' תושבים</small></span><b class="num" data-tip="ציון כולל. '+esc(axLine(o.k))+'. הצורך במשקל כפול">'+o.k.sc+'</b></button>').join('')+'</div>'+
    how(scope+'. '+(bike?'שלב נוסף בחוליות החסרות: רחובות בלי שביל שבהם שינוי יחבר תושבים לרשת או יחבר חלקים שלה. כל הצעה מקבלת ציון על מקום, קלות וצורך, והצורך שווה חצי מהציון. הערכה.':'רחובות שקטים בתוך השכונות, צמודים לסביבת הליכה, שציון ההליכה שלהם מתחת ל-80. אם ישתפרו הם יצטרפו לסביבה ויקרבו אליה הכי הרבה תושבים (400 מ׳ = מלא, 800 מ׳ = אין). צירים מאספים לא נכללים. הערכה.'))+'</section>';}
function bindInterventions(root){root.querySelectorAll('[data-bcand]').forEach(b=>b.onclick=()=>bikeCandCard(+b.dataset.bcand));root.querySelectorAll('[data-xcand]').forEach(b=>b.onclick=()=>crossCard(+b.dataset.xcand));
  root.querySelectorAll('[data-nb]').forEach(b=>b.onclick=()=>nbrCard('nbcand',+b.dataset.nb));root.querySelectorAll('[data-nwc]').forEach(b=>b.onclick=()=>nbrCard('nwcand',+b.dataset.nwc));}
function nbrCard(t,i){const bike=t==='nbcand',k=(bike?NBCAND:NWCAND)[i];if(!k)return;S.ent={t,i};bump();
  const fix=bike?NB_KIND[k.kind]:NW_FIX[k.fix],hood=HOODS[k.hood]?HOODS[k.hood].name:'';
  const owMap=bike&&/^contraflow/.test(k.kind)&&LB.osm&&LB.osm.owdir&&k.ed.some(e=>/[fb]/.test(LB.osm.owdir[e]||''))?' על המפה, החצים האפורים מראים את כיוון הנסיעה של המכוניות, והחצים בצבע ההצעה מראים את הכיוון שייפתח לאופניים.':'';
  const why=bike?(({contraflow:'הרחוב חד-סטרי ואין בו שביל אופניים. בין המכוניות החונות נשארים בו 3 מ׳ ומעלה, וזה מספיק כדי לפתוח אותו לרכיבה גם נגד כיוון הנסיעה: שלט "למעט אופניים" וסימון בכביש, בלי עבודות (התקן הבלגי, 1998).',contraflow_park:'הרחוב חד-סטרי, וחונים בו משני הצדדים, כך שנשארים פחות מ-2.6 מ׳. כדי לרכוב בו גם נגד כיוון הנסיעה, צריך לבטל חניה בצד אחד.',contraflow_check:'הרחוב חד-סטרי, והרוחב בין המכוניות החונות בו עוד לא נמדד. כשחונים בצד אחד נשארים בדרך כלל 4–5.5 מ׳, וזה מספיק לרכיבה נגד הכיוון. כשחונים משני הצדדים נשארים 2.4–3.5 מ׳, ואז צריך לבדוק בשטח.',contraflow_lane:'הרחוב חד-סטרי ויש בו תנועה רבה, ולכן ההצעה היא נתיב אופניים צבוע נגד כיוון הנסיעה. ברחוב עם אוטובוסים צריך 3.5 מ׳ לנתיב התנועה ועוד 1.75 מ׳ לנתיב האופניים.',contraflow_lane_park:'הרחוב חד-סטרי ועמוס. נתיב אופניים נגד כיוון הנסיעה נכנס רק אם מבטלים חניה בצד אחד.',lane:'רחוב בינוני דו-סטרי: נתיבי אופניים צבועים בשני הכיוונים.',protected:'כביש ראשי דו-סטרי: שביל מוגן לוקח נתיב תנועה או חניה.'})[k.kind]||'')+owMap:'רחוב שקט שצמוד לסביבת הליכה, וציון ההליכה בו '+k.walk+'. אם יתוקן הוא יצטרף לסביבה. הרכיב החלש ביותר שאפשר לתקן ברחוב עצמו: '+fix+'.'+(k.nsrc?' הרעש ברחוב מגיע מ'+esc(k.nsrc)+', ולכן האטה ברחוב עצמו לא תוריד אותו.':'');
  showCard(head(k.n,(bike?'חיבור שכונה לאופניים':'חיבור שכונה להליכה')+(hood?' · '+esc(hood):''))+PCL.html(t+i,PCL.hoodLink(k,{bike,fix,why,rank:i+1,of:(bike?NBCAND:NWCAND).length}))+
    '<section class="foot">'+src('השיטה: בעמוד השיטה שמתחת למפה. אוכלוסייה: אומדן עירוני לכל כתובת. רוחב וחניה: תצלום האוויר העירוני 2023, נמדד ידנית. הכול הערכה, לא תכנון מפורט.')+'</section>',p=>PCL.bind(p));
  fitEdges(k.ed,250);}

function fitEdges(ed,pad){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const e of ed){x0=Math.min(x0,EMX[e]);x1=Math.max(x1,EMX[e]);y0=Math.min(y0,EMY[e]);y1=Math.max(y1,EMY[e]);}const t=fitBB([x0-pad,y0-pad,x1+pad,y1+pad],40);flyTo(t.cx,t.cy,Math.min(t.s,1.6));}
function bikeCandCard(i){const k=BCAND[i];S.ent={t:'bcand',i};bump();
  showCard(head(k.n==='הולכי רגל'?'השלמת שביל במעבר להולכי רגל':'השלמת השביל ב'+k.n,'חוליה חסרה '+(i+1)+' בדירוג העירוני',CAND_COL)+PCL.html('bc'+i,PCL.link(k))+
    '<section class="foot">'+src('שכבת שבילי האופניים של עיריית תל אביב-יפו; רשת הרחובות העירונית; אוכלוסייה: אומדן עירוני. אורך ההשלמה: הדרך הקצרה ברשת הרחובות בין שני מקטעי שביל נפרדים. שביל שיתחבר: המקטע הקטן מבין השניים, ועוד ההשלמה עצמה.')+'</section>',p=>PCL.bind(p));
  fitEdges(k.ed,250);}
function crossCard(i){const k=XCAND[i];S.ent={t:'xcand',i};bump();
  showCard(head('מעבר חצייה ב'+k.n,'הצעה '+(i+1)+' בדירוג העירוני',CAND_COL)+PCL.html('xc'+i,PCL.crossing(k))+
    '<section class="foot">'+src('הערכה: רשת הרחובות והרמזורים, עיריית תל אביב-יפו; אוכלוסייה: אומדן עירוני. הסימון על המפה מראה את אמצע הבלוק, לא מיקום הנדסי.')+'</section>',p=>PCL.bind(p));
  fitEdges(k.ed,200);}

/* five years ahead (2031): the same map with what is under construction or in the work plan — light rail, bike paths, approved housing */
const futMeta=(planned,i)=>(planned?FUT.bike_planned:FUT.bike_committed).meta[i];
const FUTK=()=>S.future&&S.lens==='bike'?'<div class="lg-k lg-fut"><span><i class="ln" style="border-top-color:'+TOK.fut+'"></i>שביל חדש עם מועד, בציון</span><span><i class="ln dot"></i>מתוכנן בלי מועד, לא בציון</span></div>':'';
const FUT_KIND=['תוואי אופניים','שביל חד-סטרי חדש','שביל דו-סטרי חדש','רחוב משולב עם מיתון תנועה'];
const futWhen=(yr,mk,planned)=>planned?'בתכנון, בלי מועד בתכנית העבודה':yr===1?'בביצוע עכשיו':yr?'בתכנית העבודה העירונית ל-'+yr:esc(mk||'');

/* ---------- map ---------- */
function drawFuture(c){const w=Math.max(2.6,V.s*6.5);
  if(S.mode==='bike'||S.lens==='bike'){c.setLineDash([2,5]);c.beginPath();for(let i=0;i<BL.planBike.n;i++)polyline(c,BL.planBike,i);c.strokeStyle='rgba(15,138,95,.55)';c.lineWidth=Math.max(1.6,w*0.45);c.stroke();c.setLineDash([]);}
  c.beginPath();for(let i=0;i<BL.futBike.n;i++)polyline(c,BL.futBike,i);c.strokeStyle='#fff';c.lineWidth=w+3;c.stroke();
  c.setLineDash([9,5]);c.strokeStyle=TOK.fut;c.lineWidth=w;c.stroke();c.setLineDash([]);
  if(ZB()>=2){c.font='700 10px '+SANS();c.textAlign='center';c.textBaseline='middle';const L=BL.futBike;
    for(let i=0;i<L.n;i++){const m=FUT.bike_committed.meta[i];if(m[5]<150)continue;const a=L.st[i],b=L.st[i+1],k=a+2*Math.floor((b-a)/4);const x=sx(L.xy[k]),y=sy(L.xy[k+1]);if(x<-20||y<-20||x>W+20||y>H+20)continue;
      const t=m[1]===1?'בביצוע':m[1]?String(m[1]):'';if(!t)continue;const tw=c.measureText(t).width+8;c.fillStyle=TOK.fut;c.fillRect(x-tw/2,y-7,tw,14);c.fillStyle='#fff';c.fillText(t,x,y+0.5);}}}
function drawEntFuture(c){const t=S.ent&&S.ent.t;if(t!=='fbike'&&t!=='pbike')return;const L=t==='fbike'?BL.futBike:BL.planBike;c.beginPath();polyline(c,L,S.ent.i);
  c.strokeStyle='#fff';c.lineWidth=Math.max(9,V.s*16);c.stroke();c.strokeStyle='#121212';c.lineWidth=Math.max(5,V.s*9);c.stroke();}

/* ---------- hit testing ---------- */
function hitFutLine(x,y){const tol=Math.max(8,10/V.s);let best=null,bd=tol;
  const scan=(L,t)=>{for(let i=0;i<L.n;i++){for(let k=L.st[i];k<L.st[i+1]-2;k+=2){const d=segDistW(x,y,L.xy[k],L.xy[k+1],L.xy[k+2],L.xy[k+3]);if(d<bd){bd=d;best={t,i};}}}};
  scan(BL.futBike,'fbike');if(!best&&(S.mode==='bike'||S.lens==='bike'))scan(BL.planBike,'pbike');return best;}
function labelFuture(t,i){if(t!=='fbike'&&t!=='pbike')return null;const m=futMeta(t==='pbike',i);return[FUT_KIND[m[0]],futWhen(m[1],m[2],t==='pbike')+' · '+fmtM(m[5])+' · לחצו לפרטים'];}

/* ---------- card for a future bike path ---------- */
function futBikeCard(i,planned){const m=futMeta(planned,i),L=planned?BL.planBike:BL.futBike;S.ent={t:planned?'pbike':'fbike',i};bump();
  const eds=new Set();for(let k=L.st[i];k<L.st[i+1];k+=2){const e=nearestEdgeAt(L.xy[k],L.xy[k+1],20);if(e>=0)eds.add(e);}const ed=[...eds];
  const nm=new Map();for(const e of ed){const n=SNAMES[ES[e]];if(goodName(n))nm.set(n,(nm.get(n)||0)+EW[e]);}const names=[...nm.entries()].sort((a,b)=>b[1]-a[1]).map(q=>q[0]).slice(0,3);
  const b0=meanN(ed,e=>LST.bike[e]),b1=meanN(ed,e=>LSF.bike[e]);
  showCard(head(FUT_KIND[m[0]],(names.length?esc(names.join(' · '))+' · ':'')+fmtM(m[5]))+
    '<section class="futbox">'+lbl('מתי')+'<p class="big-t"><b>'+futWhen(m[1],m[2],planned)+'</b></p>'+
      '<p class="note">'+esc([m[3],m[4]].filter(Boolean).join(' · '))+(m[2]?' · סטטוס בשכבה: '+esc(m[2]):'')+'</p>'+
      (planned?'<p class="note warn">אין לו מועד בתכנית העבודה, ולכן הוא לא נכנס לציון של 2031.</p>':'')+'</section>'+
    (ed.length&&!planned?'<section>'+lbl('ציון האופניים של המקטע','היום מול 2031')+'<div class="crs">'+cmpRow('היום',b0)+cmpRow('2031',b1)+'</div><p class="pill-t">'+dlt(b1,b0)+'</p>'+
      '<p class="note">בהנחה שהשביל ייבנה לפי התקן: ברמת הכביש ורחב מספיק. רשת השבילים הרציפה בעיר: '+FUT.main_km[0]+' ק״מ היום, '+FUT.main_km[1]+' ק״מ ב-2031.</p></section>':'')+
    '<section class="foot">'+src('מקור: פרוגרמת האופניים העירונית ארוכת הטווח (GIS עיריית תל אביב-יפו, שכבה 408): סטטוס, תכנית עבודה ושנת ביצוע.')+'</section>');
  let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let k=L.st[i];k<L.st[i+1];k+=2){x0=Math.min(x0,L.xy[k]);x1=Math.max(x1,L.xy[k]);y0=Math.min(y0,L.xy[k+1]);y1=Math.max(y1,L.xy[k+1]);}
  const t=fitBB([x0-150,y0-150,x1+150,y1+150],40);flyTo(t.cx,t.cy,Math.min(t.s,1.4));}
const cmpRow=(lab,v)=>'<div class="cr lens"><span class="cn">'+lab+'</span><span class="cb"><i style="width:'+(v===v?Math.max(3,v*100):0).toFixed(0)+'%;background:'+(v===v?colRG(v):'#d8d3c8')+'"></i></span><span class="cv num">'+(v===v?Math.round(v*100):'—')+'</span></div>';

/* ---------- what changes along an open street ---------- */
function futureStreet(r){const ed=r.edges;let nb=0,up=0;const yrs=new Set();for(const e of ed){if(FYEAR[e]){if(EBIKE[e])up+=EW[e];else nb+=EW[e];yrs.add(FYEAR[e]===1?'בביצוע':String(FYEAR[e]));}}
  const st=P.rail_future,near=[];FST.forEach((v,i)=>{const x=st.xy[2*i],y=st.xy[2*i+1];let bd=1e9;for(const e of ed){const d=Math.hypot(EMX[e]-x,EMY[e]-y);if(d<bd)bd=d;}if(bd<=400)near.push([i,bd,v]);});near.sort((a,b)=>a[1]-b[1]);
  const items=[];if(nb>40)items.push('<li>שביל אופניים חדש לאורך '+fmtM(Math.round(nb))+' ('+[...yrs].join(', ')+')</li>');if(up>40)items.push('<li>שדרוג שביל קיים לאורך '+fmtM(Math.round(up))+'</li>');
  near.slice(0,4).forEach(([i,d,v])=>items.push('<li>תחנת '+esc(st.n[i])+', הקו ה'+st.l[i]+', '+(d<30?'על הרחוב':Math.round(d)+' מ׳ מהרחוב')+' · '+v.d+'</li>'));
  return '<section class="futbox">'+lbl('מה משתנה כאן עד 2031','מה שבביצוע או בתכנית העבודה')+(items.length?'<ul class="flist">'+items.join('')+'</ul>':'<p class="note">אין כאן שינוי מתוכנן עם מועד: שביל אופניים, רק״ל או שינוי ברחוב.</p>')+'</section>';}

/* ---------- area panel in 2031 ---------- */
function futureSection(ed){const s0=meanN(ed,e=>LST.score[e]),s1=meanN(ed,e=>LSF.score[e]);const imp=shareE(ed,e=>LSF.score[e]-LST.score[e]>=DIMP/100-1e-9);
  const nb=sumE(ed,e=>EBIKE_F[e]&&!EBIKE[e])/1000;let ns=0;const st=P.rail_future;FST.forEach((v,i)=>{if(AREA.f(st.xy[2*i],st.xy[2*i+1]))ns++;});
  let h='<section class="futbox">'+lbl('עוד 5 שנים · 2031','רק מה שבביצוע או בתכנית העבודה')+'<div class="tgl">'+tog('t-delta',!!S.showDelta,'רק מה שמשתפר','צובע רק מקטעים שהציון שלהם עולה ב-'+DIMP+' נקודות ומעלה')+'</div>'+
    tiles([[Math.round(s1*100)+dlt(s1,s0),'ציון משולב ב-2031','ממוצע לפי אורך. החץ: השינוי לעומת היום'],[Math.round(imp)+'%','מהרחובות משתפרים','עלייה של '+DIMP+' נקודות ומעלה'],[nb.toFixed(1),'ק״מ שביל חדש','ברחובות שאין בהם שביל היום'],[ns,'תחנות רק״ל חדשות']])+
    fold('מה נכנס ל-2031, ומה לא','<ul class="flist"><li><b>הקו הסגול:</b> פתיחה מתוכננת ביוני 2028, רכבת כל 4 דקות בשיא (נת״ע). נסיעות המבחן התחילו בדצמבר 2026.</li><li><b>הקו הירוק:</b> החלק הדרומי עד לוינסקי ב-2028, הקו כולו ב-2030 (נת״ע ומשרד התחבורה). תדירות: בהנחה שכמו הקו הסגול.</li>'+
    '<li><b>שבילי אופניים:</b> '+FUT.bike_committed.n+' מקטעים בביצוע או בתכנית העבודה 2026–2027. רשת השבילים הרציפה: '+FUT.main_km[0]+' → '+FUT.main_km[1]+' ק״מ. תוכניות בלי מועד (כ-150 ק״מ) מסומנות בקו מנוקד בעדשת האופניים ולא נכנסות לציון.</li>'+
    '<li><b>דיור:</b> '+nice(FUT.units)+' יחידות דיור בהיתר או בבנייה. עד כ-'+nice(Math.round(FUT.units*FUT.hh/1000)*1000)+' תושבים, לפי '+FUT.hh+' נפשות למשק בית (שנתון העירייה 2025). זה גבול עליון: הנתון לא מפחית דירות שנהרסות בפינוי-בינוי ובתמ״א 38.</li></ul>'+
    '<p class="note warn">לא נכלל, כי אין שכבה פתוחה עם מועד: נת״צים חדשים, רחובות שהופכים למדרחוב, הרחבות מדרכה, והשינויים בקווי האוטובוס שיבואו עם הרק״ל. התאריכים של הרק״ל נדחו כבר כמה פעמים.</p>')+'</section>';
  const rk=streetRank(ed,e=>LSF.score[e]-LST.score[e],150).filter(o=>o.v>=DIMP/100-1e-9).sort((a,b)=>b.v-a.v).slice(0,5);
  if(rk.length)h+='<section>'+lbl('הרחובות שישתפרו הכי הרבה','נקודות')+streetRows(rk,o=>'+'+Math.round(o.v*100),o=>DELTA_COL(clamp((o.v*100-2)/28,0,1)))+'</section>';
  if(S.selHood>=0&&LHOODS[S.selHood]){const q=LHOODS[S.selHood];if(q.units!=null)h+='<section>'+lbl('דיור ותושבים בשכונה','עוד 5 שנים')+
    tiles([[nice(q.units),'יחידות דיור בהיתר או בבנייה'],[nice(q.pop_f)+dlt(q.pop_f,q.pop,1),'תושבים ב-2031','גבול עליון: '+FUT.hh+' נפשות לכל יחידה חדשה, בלי להפחית דירות שנהרסות'],[(q.green_m2_per_res_f==null?'—':q.green_m2_per_res_f)+dlt(q.green_m2_per_res_f,q.green_m2_per_res,1,'',1),'מ״ר ירוק לתושב ב-2031','גנים ופארקים בתוך השכונה. אותו שטח ירוק, יותר תושבים']])+'</section>';}
  return h;}
/* light rail beside each 50 m of the open street in 2031: which line, and whether it runs on the street or in a tunnel */
function binRail(r){if(r._rail)return r._rail;const D=illData(r);const nb=r.bins.length,rs=new Float32Array(nb),rt=new Float32Array(nb),wl=new Float32Array(nb);
  r.edges.forEach((e,j)=>{const k=roadBin(r,j);wl[k]+=EW[e];if(ERED[e]===1)rs[k]+=EW[e];else if(ERED[e]===2)rt[k]+=EW[e];});
  const out=r.bins.map((b,k)=>{const d=D[k];if(!d)return null;
  if(wl[k]&&rs[k]/wl[k]>0.5)return{l:'אדום',surf:true,now:1};if(wl[k]&&rt[k]/wl[k]>0.5)return{l:'אדום',surf:false,now:1};if(!S.future)return null;
  for(const q of FRAIL){if(d.cx<q.bb[0]-5||d.cx>q.bb[2]+5||d.cy<q.bb[1]-5||d.cy>q.bb[3]+5)continue;if(inRing(q.r,d.cx,d.cy))return{l:q.l,surf:q.surf};}return null;});return r._rail=out;}
/* opening date of the line at a point: Purple June 2028; Green south of Levinsky 2028, the rest 2030 */
let LEVY=null;const lineDate=(l,y)=>{if(l==='סגול')return 'יוני 2028';if(LEVY==null){const st=P.rail_future;const i=st.n.findIndex((n,k)=>st.l[k]==='ירוק'&&n.includes('לוינסקי'));LEVY=i>=0?st.xy[2*i+1]:-1e9;}return y<=LEVY+1?'2028':'2030';};

/* strong networks: bike routes (a continuous good two-way path, graded by the ECF benchmark of stops per km) and pleasant walking
   routes, each one clickable as a whole; plus the bike map by zoom: quality in green from afar, one line per lane up close.
   Data: scripts/networks.py → net.json */
const NET=J('d-net');
const BLN=(()=>{const L=NET.bike_lines,cnt=dec(L.cnt,Uint16Array),raw=dec(L.xy,Int32Array),n=cnt.length,st=new Int32Array(n+1),xy=new Float32Array(raw.length),bb=new Float32Array(4*n);
  let a=0;for(let i=0;i<n;i++){st[i]=a;a+=2*cnt[i];}st[n]=a;for(let k=0;k<raw.length;k++)xy[k]=raw[k]/2;
  for(let i=0;i<n;i++){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let k=st[i];k<st[i+1];k+=2){x0=Math.min(x0,xy[k]);x1=Math.max(x1,xy[k]);y0=Math.min(y0,xy[k+1]);y1=Math.max(y1,xy[k+1]);}bb.set([x0,y0,x1,y1],4*i);}
  return{n,st,xy,bb,d:L.d,q:L.q,y:L.y};})();
function prepRoutes(list){const er=new Int16Array(M).fill(-1);list.forEach((r,i)=>{r.ed=dec(r.edges,Int32Array);if(r.line)r.pl=Float32Array.from(r.line);for(const e of r.ed)if(er[e]<0)er[e]=i;});return er;}
// a route traced along its own path line (the promenade): the line, coloured by the 100 m piece it is in
function routeLine(c,r,col,w,byScore){const P=r.pl,n=P.length/2;let cum=0;const L=r.st.len,nb=r.bins.length;
  c.beginPath();c.moveTo(sx(P[0]),sy(P[1]));for(let k=1;k<n;k++)c.lineTo(sx(P[2*k]),sy(P[2*k+1]));c.strokeStyle='#fff';c.lineWidth=w+3;c.stroke();if(!byScore){c.strokeStyle=col;c.lineWidth=w;c.stroke();return;}
  for(let k=1;k<n;k++){const d=Math.hypot(P[2*k]-P[2*k-2],P[2*k+1]-P[2*k-1]);const b=r.bins[Math.min(nb-1,Math.floor((cum+d/2)/L*nb))];cum+=d;c.beginPath();c.moveTo(sx(P[2*k-2]),sy(P[2*k-1]));c.lineTo(sx(P[2*k]),sy(P[2*k+1]));
    if(b&&b.gap)c.setLineDash([5,4]);c.strokeStyle=b&&b.v!=null?colRG(b.v/100):'#d6d1c6';c.lineWidth=w;c.stroke();c.setLineDash([]);}}
function prepNets(list,sk){const er=new Int16Array(M).fill(-1);list.forEach((r,i)=>{r.ed=dec(r.edges,Int32Array);r.kd=dec(r.kind,Uint8Array);r.sc=dec(r[sk],Uint8Array);for(const e of r.ed)er[e]=i;});return er;}
const ER_B=prepRoutes(NET.bike),ER_BF=prepRoutes(NET.bike_f);
const ERED=dec(NET.red,Uint8Array);   // the Red Line today: 1 on the street, 2 in a tunnel
const EN_B=prepNets(NET.bnet,'sc'),EN_BF=prepNets(NET.bnet_f,'sc'),EN_W=prepNets(NET.wnet,'w2'),NW2=dec(NET.w2,Uint8Array);
for(const r of NET.wnet)for(const q of r.con||[])q.ed=dec(q.edges,Int32Array);
const netKind=t=>t==='wnw'?'walk':'bike';
const netList=k=>S.future?NET.bike_f:NET.bike;                       // bike routes
const nwList=k=>k==='walk'?NET.wnet:(S.future?NET.bnet_f:NET.bnet);   // networks
const nwEN=k=>k==='walk'?EN_W:(S.future?EN_BF:EN_B);
const netOn=()=>S.origin?null:S.mode==='bike'&&S.bnet?'bike':S.mode==='walk'&&S.wnet?'walk':null;
const DANGER='#c0392b';
// ECF (European Cyclists' Federation) benchmark of interruptions per km, by route category
const TIER=[{l:'דרך מהירה',d:'עד 0.4 עצירות לק״מ'},{l:'דרך ראשית',d:'עד עצירה אחת לק״מ'},{l:'דרך בסיסית',d:'עד 1.5 עצירות לק״מ'},{l:'מתחת לתקן',d:'יותר מ-1.5 עצירות לק״מ'}];
const NAMEOK=goodName;
const sname=s=>{const n=SNAMES[s];return NAMEOK(n)?n:'';};

/* ---------- bike map by zoom ---------- */
const LANE_S=0.6;   // px per metre: from here each lane is its own line
// path score per street piece (quality × directions, lenses.py §5): 100 road level both ways · 60–70 · 40–42 · 24
const BQT=[{min:0.95,c:'#0b6b3a',w:2.5,l:'ברמת הכביש, בשני כיוונים'},{min:0.55,c:'#3a9d5d',w:1.9,l:'ברמת הכביש בכיוון אחד, או על המדרכה בשני כיוונים'},{min:0.35,c:'#8cc79f',w:1.4,l:'על המדרכה בכיוון אחד, או שביל ישן בשני כיוונים'},{min:0,c:'#c6e3cf',w:1.1,l:'שביל ישן בכיוון אחד'}];
const bqTier=v=>v>=0.95?0:v>=0.55?1:v>=0.35?2:3;
const LQCOL={10:'#0b6b3a',7:'#3a9d5d',4:'#8cc79f'};
let laneWas=null;
function drawBikeMap(c,lw){const lane=V.s>=LANE_S;if(lane!==laneWas){laneWas=lane;setTimeout(updateLegend,0);}
  if(!lane){const P=CF.path;for(let k=3;k>=0;k--){const t=BQT[k],w=Math.max(1.4,lw*t.w);const f=e=>EBK[e]&&P[e]===P[e]&&bqTier(P[e])===k;strokeEdges(c,f,'#fff',w+2);strokeEdges(c,f,t.c,w);}return;}
  const w=clamp(V.s*0.9,1.6,4.5),o=Math.max(w+1.4,V.s*1.1);const[X0,Y0,X1,Y1]=viewRect(40/V.s);c.lineCap='butt';
  const one=(xy,a,b,off,col,dash)=>{c.beginPath();offLine(c,xy,a,b,off);c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash||[]);c.stroke();};
  for(let i=0;i<BLN.n;i++){const bb=BLN.bb.subarray(4*i,4*i+4);if(bb[2]<X0||bb[0]>X1||bb[3]<Y0||bb[1]>Y1)continue;const a=BLN.st[i],b=BLN.st[i+1],col=LQCOL[BLN.q[i]]||LQCOL[4],d=BLN.d[i];
    if(d===2){one(BLN.xy,a,b,-o/2,col);one(BLN.xy,a,b,o/2,col);}else one(BLN.xy,a,b,0,col,d===0?[4,3]:null);}
  if(S.future){const L=BL.futBike;for(let i=0;i<L.n;i++){const m=FUT.bike_committed.meta[i];if(m[0]!==1&&m[0]!==2)continue;const a=L.st[i],b=L.st[i+1];
    if(m[0]===2){one(L.xy,a,b,-o/2,TOK.fut);one(L.xy,a,b,o/2,TOK.fut);}else one(L.xy,a,b,0,TOK.fut);}}
  c.setLineDash([]);c.lineCap='round';}
// a polyline drawn `o` px to its left, each vertex moved along the local normal
function offLine(c,xy,a,b,o){for(let k=a;k<b;k+=2){const k0=Math.max(a,k-2),k1=Math.min(b-2,k+2);const dx=sx(xy[k1])-sx(xy[k0]),dy=sy(xy[k1+1])-sy(xy[k0+1]),L=Math.hypot(dx,dy)||1;
  const x=sx(xy[k])-dy/L*o,y=sy(xy[k+1])+dx/L*o;if(k===a)c.moveTo(x,y);else c.lineTo(x,y);}}

/* ---------- network layer ---------- */
const bbIn=bb=>{const[X0,Y0,X1,Y1]=viewRect(60/V.s);return!(bb[2]<X0||bb[0]>X1||bb[3]<Y0||bb[1]>Y1);};
function edgesPath(c,ed){for(const e of ed){const a=E[2*e],b=E[2*e+1];c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));}}
const xBad=x=>!x[3]||x[4]>=5||x[5]>=1;   // a main-road crossing without a signal, or a junction with 5+ casualty crashes or a severe one
const NWCOL={bike:['#9fd0ae','#6fb487','#0b6b3a'],walk:['#a9d3cc','#4f9f93','#0f766e']};   // link · member/weaker · core/good
const selNw=k=>S.ent&&(S.ent.t==='bnw'||S.ent.t==='wnw')&&netKind(S.ent.t)===k?S.ent.i:-1;
const selRoute=()=>S.ent&&S.ent.t==='bnet'?S.ent.i:-1;
function drawNet(c,k){const L=nwList(k),w=Math.max(3,Math.min(9,V.s*9));const sel=selNw(k),rsel=selRoute();const cols=NWCOL[k];
  if(k==='walk')L.forEach((r,i)=>{if(!bbIn(r.bb))return;c.beginPath();for(const q of r.rings){c.moveTo(sx(q[0]),sy(q[1]));for(let j=2;j<q.length;j+=2)c.lineTo(sx(q[j]),sy(q[j+1]));c.closePath();}c.fillStyle=sel===i?'rgba(15,118,110,.32)':sel>=0?'rgba(15,118,110,.07)':'rgba(15,118,110,.18)';c.fill();});
  L.forEach((r,i)=>{if(!bbIn(r.bb)||i===sel)return;c.globalAlpha=sel>=0||rsel>=0?0.3:1;
    for(const kk of [0,1,2]){const ed=r.ed.filter((e,j)=>r.kd[j]===kk);if(!ed.length)continue;c.beginPath();edgesPath(c,ed);if(kk===0)c.setLineDash([5,4]);
      c.strokeStyle='#fff';c.lineWidth=(kk===2?w:kk===1?w*0.72:w*0.55)+2.5;c.stroke();c.strokeStyle=cols[kk];c.lineWidth=kk===2?w:kk===1?w*0.72:w*0.55;c.stroke();c.setLineDash([]);}
    c.globalAlpha=1;});
  if(sel>=0&&k==='walk')for(const q of L[sel].con||[]){c.beginPath();edgesPath(c,q.ed);c.setLineDash([3,5]);c.strokeStyle='#fff';c.lineWidth=w*0.6+2;c.stroke();c.strokeStyle=q.mean>=55?NWCOL.walk[1]:'#8a857c';c.lineWidth=w*0.6;c.stroke();c.setLineDash([]);if(q.mean<55){c.beginPath();c.arc(sx(q.x),sy(q.y),7,0,7);c.strokeStyle='#fff';c.lineWidth=4;c.stroke();c.strokeStyle=DANGER;c.lineWidth=2.2;c.stroke();}}
  if(sel>=0)drawNwSel(c,L[sel],w);
  drawFocGaps(c);
  if(k==='bike')netList('bike').forEach((r,i)=>{if(r.pl&&i!==rsel&&bbIn(r.bb)){c.globalAlpha=sel>=0||rsel>=0?0.35:1;routeLine(c,r,NWCOL.bike[2],w,false);c.globalAlpha=1;}});
  if(rsel>=0&&k==='bike')drawNetSel(c,netList('bike')[rsel],w);
  if(ZB()>=1){const rr=Math.max(2.4,Math.min(4.2,V.s*4));const show=(r,i)=>bbIn(r.bb)&&(sel<0||sel===i);
    if(k==='bike'){const R=netList('bike');R.forEach(r=>{if(!bbIn(r.bb)||(rsel>=0&&R[rsel]!==r)||(sel>=0&&!L[sel].routes.includes(R.indexOf(r))))return;for(const s_ of r.sig)dot(c,sx(s_[0]),sy(s_[1]),rr,'#1c1917','#fff',1.2);});}
    L.forEach((r,i)=>{if(!show(r,i))return;for(const x of r.cross)if(xBad(x)&&(k==='bike'||!x[3]||x[6]>=2)){c.beginPath();c.arc(sx(x[0]),sy(x[1]),rr+3.5,0,7);c.strokeStyle='#fff';c.lineWidth=4;c.stroke();c.strokeStyle=DANGER;c.lineWidth=2.2;c.stroke();}});}
  drawGates(c,k);
  if(sel<0&&rsel<0&&ZB()>=1)labelNw(c,L,cols[2]);}
function drawNwSel(c,r,w){c.beginPath();edgesPath(c,r.ed);c.strokeStyle='#fff';c.lineWidth=w+5;c.stroke();c.strokeStyle='#121212';c.lineWidth=w+2.5;c.stroke();
  r.ed.forEach((e,j)=>{c.beginPath();edgesPath(c,[e]);if(r.kd[j]===0)c.setLineDash([5,4]);c.strokeStyle=colRG(r.sc[j]/100);c.lineWidth=w;c.stroke();c.setLineDash([]);});}
// the open route: each 100 m piece in the colour of its score
function netBins(r){if(r._eb)return r._eb;const nb=r.bins.length,L=r.st.len,eb=new Int16Array(r.ed.length);let cum=0;r.ed.forEach((e,j)=>{const mid=cum+EW[e]/2;cum+=EW[e];eb[j]=Math.min(nb-1,Math.floor(mid/L*nb));});return r._eb=eb;}
function drawNetSel(c,r,w){if(r.pl)return routeLine(c,r,'#121212',w,true);const eb=netBins(r);c.beginPath();edgesPath(c,r.ed);c.strokeStyle='#fff';c.lineWidth=w+6;c.stroke();c.strokeStyle='#121212';c.lineWidth=w+3;c.stroke();
  r.ed.forEach((e,j)=>{const b=r.bins[eb[j]];const v=b&&b.v!=null?b.v/100:0.5;c.beginPath();edgesPath(c,[e]);c.strokeStyle=colRG(v);c.lineWidth=w;c.stroke();});}
function labelNw(c,L,col){if(V.s<0.11)return;c.font='700 12px '+SANS();c.textAlign='center';c.textBaseline='middle';
  L.forEach(r=>{if(!bbIn(r.bb)||r.st.len*V.s<220)return;const x=sx(r.c[0]),y=sy(r.c[1]);if(x<20||y<20||x>W-20||y>H-20)return;
    const t=r.name.slice(0,2).join(' · ');const tw=c.measureText(t).width+14;c.fillStyle=col;c.beginPath();c.roundRect?c.roundRect(x-tw/2,y-10,tw,20,10):c.rect(x-tw/2,y-10,tw,20);c.fill();c.fillStyle='#fff';c.fillText(t,x,y+0.5);});}
function hitNet(x,y){const k=netOn();if(!k)return null;{const gh=hitGate(x,y);if(gh)return gh;}
  if(k==='bike'){const tol=Math.max(10,9/V.s),R=netList('bike');for(let i=0;i<R.length;i++){const P=R[i].pl;if(!P)continue;for(let j=0;j<P.length-2;j+=2)if(segDistW(x,y,P[j],P[j+1],P[j+2],P[j+3])<tol)return{t:'bnet',i};}}const e=nearestEdgeAt(x,y,Math.max(10,9/V.s));if(e>=0){const i=nwEN(k)[e];if(i>=0)return{t:k==='walk'?'wnw':'bnw',i};}
  if(k==='walk'){for(let i=0;i<NET.wnet.length;i++){const r=NET.wnet[i];for(const q of r.rings)if(inRing(q,x,y))return{t:'wnw',i};}}return null;}
function labelNetHit(t,i){
  if(t==='bnet'){const r=netList('bike')[i];return[r.name.join(' · '),(r.st.len/1000).toFixed(1)+' ק״מ · '+TIER[r.st.tier].l+' · לחצו לפירוט'];}
  if(t!=='bnw'&&t!=='wnw')return null;const k=netKind(t),r=nwList(k)[i];
  return[r.name.join(' · '),(k==='bike'?'רשת שבילים · '+(r.st.good/1000).toFixed(1)+' ק״מ שביל טוב · '+r.routes.length+' דרכים ארוכות':'סביבת הליכה · '+(r.st.len/1000).toFixed(1)+' ק״מ'+(r.st.park_du?' · '+r.st.park_du+' דונם גנים':''))+' · לחצו לפירוט'];}

/* ---------- panel ---------- */
function inAreaNw(r){return!AREA||r.ed.some(e=>AREA.f(EMX[e],EMY[e],e));}
function netSection(k){const all=nwList(k),list=all.map((r,i)=>({r,i})).filter(o=>inAreaNw(o.r)),km=list.reduce((s,o)=>s+o.r.st.len,0)/1000;let h='';
  h+='<section>'+tiles(k==='bike'?[[list.length,'רשתות כאן',all.length+' בכל העיר'+(S.future?' ב-2031':'')],[km.toFixed(1),'ק״מ ברשתות',(all.reduce((s,r)=>s+r.st.len,0)/1000).toFixed(1)+' ק״מ בכל העיר'],[netList('bike').length,'דרכים ארוכות','בכל העיר, 1.5 ק״מ ומעלה של שביל טוב רציף']]
    :[[list.length,'סביבות הליכה כאן',all.length+' בכל העיר'],[km.toFixed(1),'ק״מ רחובות ושבילים',(all.reduce((s,r)=>s+r.st.len,0)/1000).toFixed(1)+' ק״מ בכל העיר'],[Math.round(list.reduce((s,o)=>s+o.r.st.park_du,0)),'דונם גנים','גנים ופארקים שהם חלק מהרשתות שכאן']])+'</section>';
  if(list.length)h+='<section>'+lbl(k==='bike'?'רשתות השבילים':'סביבות ההליכה','ק״מ')+'<div class="srank">'+list.sort((a,b)=>b.r.st.len-a.r.st.len).slice(0,12).map(o=>'<button data-nw="'+(k==='walk'?'wnw':'bnw')+'" data-ni="'+o.i+'"><i style="background:'+NWCOL[k][2]+'"></i><span>'+esc(o.r.name.join(' · '))+(k==='bike'&&o.r.routes.length?' <small class="num">'+o.r.routes.length+' דרכים</small>':'')+'</span><b class="num">'+(o.r.st.len/1000).toFixed(1)+'</b></button>').join('')+'</div></section>';
  else h+='<section class="empty"><p>'+(k==='bike'?'אין כאן רשת שבילים רציפה של 3 ק״מ ומעלה.':'אין כאן סביבת הליכה שעומדת בכללים.')+'</p></section>';
  h+=gateSection(k);
  h+='<section class="tight">'+how(k==='bike'?NET_RULE_BN:NET_RULE_W)+'</section>';return h;}
const NET_RULE_B='דרך = רצף של שביל טוב בשני כיוונים (ברמת הכביש או על המדרכה; לא שביל ישן בלי רישום מפלס), באורך 1.5 ק״מ ומעלה, שעובר ליד שני יעדים לפחות. מקטע חלש של עד 200 מ׳ (שביל בכיוון אחד או ישן) וחציית צומת עד 40 מ׳ לא שוברים את הרצף, ומופיעים כחולשה. עצירה אפשרית = רמזור, או חציית כביש ראשי בלי רמזור. הדירוג לפי המלצות ECF: דרך מהירה עד 0.4 עצירות לק״מ, ראשית עד 1, בסיסית עד 1.5. אין נתון פתוח על זמני הרמזורים, ולכן נספרים רמזורים ולא זמן המתנה.';
const NET_RULE_BN='רשת = כל השבילים הטובים (בשני כיוונים, ברמת הכביש או על המדרכה) שמחוברים זה לזה, 3 ק״מ ומעלה. מקטע חלש של עד 200 מ׳ או חציית צומת עד 40 מ׳ מחברים ביניהם ומסומנים בקו בהיר או מקווקו. בתוך הרשת: הדרכים הארוכות, רצפים ישרים של 1.5 ק״מ ומעלה. '+'הדירוג של כל דרך לפי המלצות ECF לעצירות לק״מ. אין נתון פתוח על זמני הרמזורים.';
const NET_RULE_W='סביבת הליכה = רשת של רחובות, שבילים, גנים וכיכרות שמחוברים זה לזה, ולא רחוב אחד. רחוב טוב הוא תוסס (ממוצע של הליכתיות, עניין: עסקים פעילים או מוסד תרבות, וצל) או שקט וירוק (ממוצע של הליכתיות, ירוק, צל, שקט ומופחת מכוניות); הציון הוא הגבוה מבין השניים. ליבה = 65 ומעלה, וגרעין של 500 מ׳ ליבה פותח רשת. רחובות של 55 ומעלה עד 400 מ׳ ממנה מצטרפים, ומקטע חלש (45 ומעלה) של עד 150 מ׳ או חציית צומת עד 40 מ׳ מחברים. גן ציבורי של 2 דונם ומעלה עד 20 מ׳ מהרשת הוא חלק ממנה, וגן של 5 דונם שנוגע בשתי רשתות מחבר ביניהן. צל = חופות עצים בלבד (סקר 2024): צל של בניינים בסמטאות צרות, כמו בנווה צדק וביפו, לא נמדד.';

/* ---------- network cards: the whole environment ---------- */
function nearestStreetEdge(name,x,y){const sid=SNAMES.indexOf(name);if(sid<0)return -1;let be=-1,bd=1e18;for(const e of streetEdges(sid)){const d=(EMX[e]-x)**2+(EMY[e]-y)**2;if(d<bd){bd=d;be=e;}}return be;}
const CLBL={lot:'חזית חניון',walk:'הליכתיות',green:'ירוק',shade:'צל',quiet:'שקט',interest:'עניין',car:'מופחת מכוניות'};
function nwCard(t,i,keep){const k=netKind(t),r=nwList(k)[i],st=r.st,km=(st.len/1000).toFixed(1);S.ent={t,i};bump();let body='';
  if(k==='walk')body='<section>'+lbl('הרחובות והשבילים','ציון')+'<div class="srank">'+r.streets.slice(0,6).map(streetRow).join('')+'</div>'+(r.streets.length>6?fold('עוד רחובות ברשת','<div class="srank">'+r.streets.slice(6,20).map(streetRow).join('')+'</div>',r.streets.length-6):'')+'</section>'+
      '<section class="tight">'+((r.con||[]).length?fold('חיבורים לסביבות אחרות','<ul class="nlist con">'+r.con.map(q=>{const o=NET.wnet[q.to];return '<li><button class="opennw" data-nw="wnw" data-ni="'+q.to+'">'+esc(o.name.slice(0,2).join(' · '))+'</button>: '+(q.len<=40?'צמודה, ':'')+fmtM(q.len)+' דרך '+esc(q.streets.map(z=>z[0]).join(', '))+(q.mean<55?' · '+fly(q.x,q.y)+'חיבור חלש, בעיקר '+CLBL[q.low]+'</button>':' · חיבור טוב')+'</li>';}).join('')+'</ul>',r.con.length):'')+
      (r.parks.length?fold('גנים וכיכרות ברשת','<p class="ngrp">'+r.parks.slice(0,12).map(q=>'<button class="chip sm flyto" data-fx="'+q[2]+'" data-fy="'+q[3]+'">'+esc(q[0])+' · '+q[1]+' דונם</button>').join('')+'</p>',r.parks.length):'')+'</section>';
  else{const R=netList('bike'),ids=candTouching(NBCAND,r.ed);
    const cand=(r.cand||[]).map(j=>'<button data-bcand="'+j+'"><i class="rk" style="background:'+CAND_COL+'">'+(j+1)+'</i><span>'+esc(linkName(BCAND[j].n))+' <small class="num">'+fmtM(BCAND[j].len)+'</small></span><b class="num">'+fmtM(BCAND[j].gain)+'</b></button>').join('');
    body=(r.routes.length?'<section>'+lbl('הדרכים הארוכות ברשת','אורך')+'<div class="srank">'+r.routes.map((j,n)=>'<button data-net="bnet" data-ni="'+j+'"><i style="background:'+NWCOL.bike[2]+'"></i><span>'+esc(R[j].name.join(' · '))+'</span><b class="num">'+(R[j].st.len/1000).toFixed(1)+' ק״מ</b></button>').join('')+'</div></section>':'')+
      (cand?'<section>'+lbl('חוליות חסרות שיחברו את הרשת','שביל שיתחבר')+'<div class="srank">'+cand+'</div></section>':'')+
      (ids.length?'<section class="tight">'+fold('חיבורי שכונה שנוגעים ברשת','<div class="srank">'+candRows(NBCAND,ids,'nb','bike')+'</div>',Math.min(6,ids.length))+'</section>':'');}
  const D=r.dest;const grp=[['יעדים מרכזיים',D.major],['תרבות',D.culture.map(n=>n.split(' · ')[0])],['פארקים',D.park||[]],['חופים',D.beach],['תחנות רכבת',D.rail]].filter(g=>g[1]&&g[1].length);
  showCard(head(r.name.join(' · '),(k==='bike'?'רשת שבילים'+(S.future?' ב-2031':'')+' · '+km+' ק״מ':'סביבת הליכה · '+km+' ק״מ'+(st.park_du?' · '+st.park_du+' דונם גנים':'')),NWCOL[k][2])+
    PCL.html('nw'+k+i+':'+S.future,PCL.net(k,r))+body+gapSection()+destFold(k==='bike'?'לאן מגיעים ברשת':'מה יש ברשת',grp)+
    '<section class="foot">'+src((k==='bike'?NET_RULE_BN:NET_RULE_W)+' מקורות: שכבות השבילים, הרמזורים, השטחים הירוקים והחופים של עיריית תל אביב-יפו; תאונות: למ״ס '+NET.years_crashes.join('\u2060–\u2060')+'.')+'</section>',
    p=>{PCL.bind(p);p.querySelectorAll('.flyto').forEach(b=>b.onclick=()=>{if(b.dataset.st){const e=nearestStreetEdge(b.dataset.st,+b.dataset.fx,+b.dataset.fy);if(e>=0){openStreetAt(e);return;}}flyTo(+b.dataset.fx,+b.dataset.fy,Math.max(V.s,1.2));});bindNet(p);bindInterventions(p);bindGap(p);});
  if(keep)return;const t_=fitBB([r.bb[0]-60,r.bb[1]-60,r.bb[2]+60,r.bb[3]+60],40);flyTo(t_.cx,t_.cy,Math.min(t_.s,2));}
const streetRow=q=>'<button class="flyto" data-st="'+esc(q[0])+'" data-fx="'+q[4]+'" data-fy="'+q[5]+'"><i style="background:'+colRG(q[2]/100)+'"></i><span>'+esc(q[0])+' <small>'+(q[3]==='live'?'תוסס':'שקט וירוק')+' · '+fmtM(q[1])+'</small></span><b class="num">'+q[2]+'</b></button>';
const destFold=(t,grp)=>grp.length?'<section class="tight">'+fold(t,grp.map(g=>'<p class="ngrp"><b>'+g[0]+'</b> '+g[1].slice(0,10).map(n=>'<span class="chip sm">'+esc(n)+'</span>').join('')+'</p>').join(''),grp.reduce((a,g)=>a+g[1].length,0))+'</section>':'';

/* ---------- the route card: one road as a whole ---------- */
const WCOMP=[['walk','הליכתיות'],['green','ירוק'],['shade','צל'],['quiet','שקט'],['interest','עניין'],['car','מופחת מכוניות']];
// consecutive bins where test holds → stretches with their length and main street
function stretches(r,test){const out=[];let cur=null;const step=r.st.len/r.bins.length;
  r.bins.forEach((b,j)=>{if(b&&test(b)){if(!cur)cur={a:j,b:j,s:new Map(),x:b.x,y:b.y};cur.b=j;cur.s.set(b.s,(cur.s.get(b.s)||0)+1);}else if(cur){out.push(cur);cur=null;}});if(cur)out.push(cur);
  // one line per street: the stretches on the same street are added up, the place shown is the longest one
  const by=new Map();for(const o of out){const m=(o.b-o.a+1)*step,name=sname([...o.s.entries()].sort((a,b)=>b[1]-a[1])[0][0]);const q=by.get(name);
    if(!q)by.set(name,{m,name,x:o.x,y:o.y,top:m});else{q.m+=m;if(m>q.top){q.top=m;q.x=o.x;q.y=o.y;}}}
  return [...by.values()].map(q=>({...q,m:Math.max(10,Math.round(q.m/10)*10)})).sort((a,b)=>b.m-a.m);}
const fly=(x,y)=>'<button class="flyto" data-fx="'+Math.round(x)+'" data-fy="'+Math.round(y)+'">';
function netCard(t,i,keep){const r=netList('bike')[i],st=r.st,km=(st.len/1000).toFixed(1);S.ent={t,i};bump();const nwi=nwList('bike').findIndex(n=>n.routes.includes(i));
  const weak=stretches(r,b=>b.wk>0).map(o=>({...o})).concat(stretches(r,b=>b.gap>0).map(o=>({...o,gap:1}))).filter(o=>goodName(o.name)&&!r.ovr).sort((p,q)=>q.m-p.m);
  /* the ride as a strip of 100 m pieces */
  const first=r.bins.find(Boolean),last=[...r.bins].reverse().find(Boolean);
  const strip='<div class="nstrip">'+r.bins.map(b=>b?'<i class="flyto" data-fx="'+b.x+'" data-fy="'+b.y+'" style="background:'+(b.v!=null?colRG(b.v/100):'#d6d1c6')+'" data-tip="'+esc((sname(b.s)||'')+' · ציון '+(b.v!=null?b.v:'—')+(b.gap?' · בלי שביל':b.wk?' · שביל חלש':''))+'"></i>':'<i></i>').join('')+'</div>'+
    '<div class="nstrip-l"><span>'+esc(sname(first.s))+'</span><span>'+esc(sname(last.s))+'</span></div>';
  const D=r.dest,own=new Set(r.runs.map(q=>q[0]));const parks=D.park.filter(n=>![...own].some(s=>n.includes(s))).concat(D.beach);
  const grp=[['יעדים מרכזיים',D.major],['תרבות',D.culture.map(n=>n.split(' · ')[0])],['פארקים וחופים',parks],['תחנות רכבת',D.rail],['רחובות מסחריים שהיא חוצה',D.comm]].filter(g=>g[1].length);
  showCard(head(r.name.join(' · '),'דרך אופניים'+(S.future?' ב-2031':'')+' · '+km+' ק״מ',colRG(st.score/100))+
    (nwi>=0?'<section class="tight"><button class="backnw" data-nw="bnw" data-ni="'+nwi+'">חלק מרשת '+esc(nwList('bike')[nwi].name.join(' · '))+' ←</button></section>':'')+
    '<section>'+lbl('ציון לכל 100 מ׳','ממוצע '+st.score)+strip+(WSTAGE.ok()?'<button type="button" class="wk-open" data-go>לרכוב את כל הדרך, מגובה העיניים <span aria-hidden="true">←</span></button>':'')+'</section>'+
    PCL.html('rd'+i+':'+S.future,PCL.ride(r,{weak}))+gapSection()+destFold('לאן מגיעים בדרך הזו',grp)+
    '<section class="foot">'+src((r.ovr?'הטיילת הוגדרה כדרך רציפה בהחלטת עורך: הקו נמדד לאורך השביל עצמו, כי בצ׳ארלס קלור אין ברשת הרחובות מקטע שמתאים לו. לפי השכבה העירונית: '+r.ovr.map(f=>esc(f[0])+' ('+[f[1],f[2]?'במפלס '+f[2]:'בלי רישום מפלס',f[3]?'נבנה '+f[3]:'',f[4]?'רוחב '+f[4]+' מ׳':''].filter(Boolean).join(', ')+')').join('; ')+'. שביל בלי רישום מפלס מלפני 2016 נחשב שביל ישן, ולכן הציון לכל מקטע נמוך. רמזורים: נספרו אלה שעד 15 מ׳ מהקו. ':'')+NET_RULE_B+' מקורות: שכבת שבילי האופניים, הרמזורים, השטחים הירוקים והחופים של עיריית תל אביב-יפו; תאונות עם נפגעים: למ״ס, קובץ ציבורי '+NET.years_crashes.join('\u2060–\u2060')+' (הקובץ לא מפריד רוכבי אופניים); מוסדות תרבות: השכבה העירונית.')+'</section>',
    p=>{PCL.bind(p);p.querySelectorAll('.flyto').forEach(b=>b.onclick=()=>flyTo(+b.dataset.fx,+b.dataset.fy,Math.max(V.s,1.4)));bindNet(p);bindGap(p);const g=p.querySelector('[data-go]');if(g)g.onclick=()=>STROLL.go({ed:Array.from(r.ed),t:r.name.join(' · '),mode:'ride',back:()=>netCard(t,i)});});
  if(!keep)fitNet(r);}
function fitNet(r){const t=fitBB([r.bb[0]-60,r.bb[1]-60,r.bb[2]+60,r.bb[3]+60],40);flyTo(t.cx,t.cy,Math.min(t.s,2));}
function bindNet(root){bindGates(root);root.querySelectorAll('[data-net]').forEach(b=>b.onclick=()=>netCard(b.dataset.net,+b.dataset.ni));root.querySelectorAll('[data-nw]').forEach(b=>b.onclick=()=>nwCard(b.dataset.nw,+b.dataset.ni));}

/* ---------- legend ---------- */
function netLegend(){const k=netOn();
  if(k==='bike')return '<b>הרשת החזקה לאופניים'+(S.future?' ב-2031':'')+'</b><div class="lg-k"><span><i style="background:'+NWCOL.bike[2]+'"></i>שביל טוב בשני כיוונים</span><span><i style="background:'+NWCOL.bike[1]+'"></i>שביל חלש שמחבר</span><span><i style="background:repeating-linear-gradient(90deg,'+NWCOL.bike[0]+' 0 4px,transparent 4px 7px)"></i>חציית צומת בלי שביל</span><span><i style="background:#1c1917;border-radius:50%"></i>רמזור בדרך ארוכה</span><span><i style="background:#fff;border:2px solid '+DANGER+';border-radius:50%"></i>חצייה בלי רמזור או צומת עם תאונות</span></div>'+GATE_LEG('bike');
  if(k==='walk')return '<b>סביבות הליכה</b><div class="lg-k"><span><i style="background:'+NWCOL.walk[2]+'"></i>רחוב או שביל מצוין</span><span><i style="background:'+NWCOL.walk[1]+'"></i>רחוב טוב שמצטרף</span><span><i style="background:repeating-linear-gradient(90deg,'+NWCOL.walk[0]+' 0 4px,transparent 4px 7px)"></i>מקטע מחבר חלש</span><span><i style="background:rgba(15,118,110,.25);border-radius:1px"></i>גן או פארק ברשת</span><span><i style="background:#fff;border:2px solid '+DANGER+';border-radius:50%"></i>חציית כביש ראשי בלי רמזור או עם פגיעות</span></div>'+GATE_LEG('walk');
  if(S.mode!=='bike')return null;
  if(V.s>=LANE_S)return '<b>כל קו הוא נתיב אופניים</b><div class="lg-k">'+[[10,'ברמת הכביש'],[7,'על המדרכה, או חדש בלי רישום מפלס'],[4,'ישן, לרוב משורטט על המדרכה']].map(([q,l])=>'<span><i style="background:'+LQCOL[q]+'"></i>'+l+'</span>').join('')+'<span><i style="background:repeating-linear-gradient(0deg,#3a9d5d 0 3px,transparent 3px 5px);height:8px"></i>קו כפול: שביל בשני כיוונים</span>'+(S.future?'<span><i style="background:'+TOK.fut+'"></i>שביל חדש עד 2031</span>':'')+'</div>';
  return '<b>שבילי האופניים לפי איכות'+(S.future?' ב-2031':'')+'</b><div class="lg-k">'+BQT.map(t=>'<span><i style="background:'+t.c+'"></i>'+t.l+'</span>').join('')+'</div><div class="lg-t"><span>התקרבו כדי לראות כל נתיב בנפרד</span></div>';}

/* ---------- the selection as a filter: layers show only what lies along the open route or environment ---------- */
let FOC=null;
function focusOf(){const en=S.ent;if(!en||!['bnet','bnw','wnw'].includes(en.t))return null;const key=en.t+en.i+':'+S.future;if(FOC&&FOC.key===key)return FOC;
  const k=en.t==='wnw'?'walk':'bike',pts=[];let name,ed;
  if(en.t==='bnet'){const r=netList('bike')[en.i];name=r.name.join(' · ');ed=r.ed;if(r.pl)for(let j=0;j<r.pl.length;j+=2)pts.push(r.pl[j],r.pl[j+1]);}
  else{const r=nwList(k)[en.i];name=r.name.join(' · ');ed=r.ed;if(k==='walk')for(const q of r.rings)for(let j=0;j<q.length;j+=2)pts.push(q[j],q[j+1]);}
  for(const e of ed){const a=E[2*e],b=E[2*e+1];pts.push(NXY[2*a],NXY[2*a+1],EMX[e],EMY[e],NXY[2*b],NXY[2*b+1]);}
  const C=50,g=new Map();let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;
  for(let j=0;j<pts.length;j+=2){const kk=Math.floor(pts[j]/C)+','+Math.floor(pts[j+1]/C);let a=g.get(kk);if(!a)g.set(kk,a=[]);a.push(pts[j],pts[j+1]);x0=Math.min(x0,pts[j]);x1=Math.max(x1,pts[j]);y0=Math.min(y0,pts[j+1]);y1=Math.max(y1,pts[j+1]);}
  return FOC={key,g,C,k,t:en.t,i:en.i,R:k==='walk'?100:150,name,ed,bb:[x0,y0,x1,y1]};}
function nearFoc(F,x,y,R){R=R||F.R;if(x<F.bb[0]-R||x>F.bb[2]+R||y<F.bb[1]-R||y>F.bb[3]+R)return false;const C=F.C,n=Math.ceil(R/C),cx=Math.floor(x/C),cy=Math.floor(y/C),R2=R*R;
  for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const a=F.g.get((cx+i)+','+(cy+j));if(!a)continue;for(let q=0;q<a.length;q+=2){const dx=a[q]-x,dy=a[q+1]-y;if(dx*dx+dy*dy<=R2)return true;}}return false;}

// good stretches within 400 m that are not connected: streets of 60+ outside every walking environment; bike paths outside this network
function focGaps(){const F=focusOf();if(!F)return null;if(F.gaps)return F.gaps;const mine=new Set(F.ed);let good=[],weak=[];
  let net=null;if(F.t==='bnet'){const ni=nwList('bike').findIndex(n=>n.routes.includes(F.i));if(ni>=0)net=new Set(nwList('bike')[ni].ed);}
  for(let e=0;e<M;e++){if(mine.has(e)||(net&&net.has(e)))continue;const x=EMX[e],y=EMY[e];if(x<F.bb[0]-400||x>F.bb[2]+400||y<F.bb[1]-400||y>F.bb[3]+400)continue;
    if(F.k==='walk'){if(NW2[e]<60||EN_W[e]>=0)continue;}else if(!EBK[e])continue;
    if(!nearFoc(F,x,y,400))continue;(F.k==='walk'||(BQK[e]>=7&&BDK[e]===2)?good:weak).push(e);}
  // areas, not crumbs: only clusters of connected stretches of 150 m and more
  const all=good.concat(weak),par=new Map(),f=a=>{while(par.get(a)!==a){par.set(a,par.get(par.get(a)));a=par.get(a);}return a;};
  for(const e of all){for(const v of [E[2*e],E[2*e+1]])if(!par.has(v))par.set(v,v);const a=f(E[2*e]),b=f(E[2*e+1]);if(a!==b)par.set(a,b);}
  const cl=new Map();for(const e of all){const r_=f(E[2*e]);cl.set(r_,(cl.get(r_)||0)+EW[e]);}
  const keepE=e=>cl.get(f(E[2*e]))>=150;good=good.filter(keepE);weak=weak.filter(keepE);
  const by=new Map();for(const e of good.concat(weak)){const n=sname(ES[e]);if(n)by.set(n,(by.get(n)||0)+EW[e]);}
  return F.gaps={good,weak,km:(sumE(good,e=>1)+sumE(weak,e=>1))/1000,top:[...by.entries()].sort((a,b)=>b[1]-a[1]).slice(0,5).map(q=>q[0])};}
function drawFocGaps(c){if(!S.nwGap)return;const G=focGaps();if(!G)return;const w=Math.max(2.6,Math.min(7,V.s*7));c.setLineDash([4,4]);
  for(const[ed,col] of [[G.weak,'#a8a49a'],[G.good,'#121212']]){if(!ed.length)continue;c.beginPath();edgesPath(c,ed);c.strokeStyle='#fff';c.lineWidth=w+2.5;c.stroke();c.strokeStyle=col;c.lineWidth=w;c.stroke();}c.setLineDash([]);}
function gapSection(){const F=focusOf();if(!F)return '';const G=S.nwGap?focGaps():null;
  return '<section><div class="tgl">'+tog('t-nwgap',!!S.nwGap,F.k==='walk'?'רחובות טובים קרובים שלא מחוברים':'שבילים קרובים שלא מחוברים',F.k==='walk'?'רחובות עם ציון 60 ומעלה, עד 400 מ׳ מהסביבה, שלא שייכים לאף סביבת הליכה, ברצף של 150 מ׳ לפחות: אזורים שהיו יכולים להיות חלק ממנה אם החיבור אליהם היה טוב יותר':'שבילים עד 400 מ׳ מהרשת שלא מחוברים אליה. כתום כהה: שביל טוב בשני כיוונים; בהיר: שביל חלש')+'</div>'+
    (G?'<p class="note">'+(G.km?G.km.toFixed(1)+' ק״מ, בעיקר ב'+esc(G.top.join(', '))+'. מסומנים בקו מקווקו.':'אין כאלה עד 400 מ׳.')+'</p>':'')+
    '</section>';}
function bindGap(p){const t=p.querySelector('#t-nwgap');if(t)t.onchange=()=>{S.nwGap=t.checked;bump();const en=S.ent;if(en.t==='bnet')netCard(en.t,en.i,true);else nwCard(en.t,en.i,true);};}

/* ---------- businesses in a walking environment: only where the surroundings are pleasant ---------- */
// a business belongs to the environment when the street it stands on (nearest within 40 m) is part of it with a score of 60+, and no busy
// road is within 30 m (30+ buses an hour, or a main road scoring under 50): not at a busy junction, not on a mall's main road; and, today,
// not within 25 m of the Purple or Green line works areas (the municipal polygons cover the carriageway; shop address points sit 15-20 m from the centreline). Highlighted:
// in a garden, on a car-free street, or on a quiet street.
// light-rail works areas of the Purple and Green lines (municipal layers, out_fut rail): inside a polygon or within R m of its edge. Today only;
// in 2031 the lines run and the street is rebuilt.
function onWorks(x,y,R){for(const q of FRAIL){if(x<q.bb[0]-R||x>q.bb[2]+R||y<q.bb[1]-R||y>q.bb[3]+R)continue;if(inRing(q.r,x,y))return q;const r=q.r,n=r.length;
  for(let k=0;k<n;k+=2){const j=(k+2)%n;if(segDistW(x,y,r[k],r[k+1],r[j],r[j+1])<=R)return q;}}return null;}
const BIZ=new Set(['cafe','food','pharmacy']);
let EGRID=null;
function edgeGrid(){if(EGRID)return EGRID;const C=40,g=new Map();for(let e=0;e<M;e++){const k=Math.floor(EMX[e]/C)+','+Math.floor(EMY[e]/C);let a=g.get(k);if(!a)g.set(k,a=[]);a.push(e);}return EGRID={C,g};}
function edgesNear(x,y,R){const{C,g}=edgeGrid(),n=Math.ceil((R+40)/C),cx=Math.floor(x/C),cy=Math.floor(y/C),out=[];
  for(let i=-n;i<=n;i++)for(let j=-n;j<=n;j++){const a=g.get((cx+i)+','+(cy+j));if(!a)continue;for(const e of a){const p=E[2*e],q=E[2*e+1];const d=segDistW(x,y,NXY[2*p],NXY[2*p+1],NXY[2*q],NXY[2*q+1]);if(d<=R)out.push([e,d]);}}return out;}
const busyEdge=e=>EBUSP[e]/2>=30||(ROADSID.has(ES[e])&&NW2[e]<50);
// 0 = not part of the environment; 1 = part of it; 2 = part of it, in a garden / car-free / quiet street (the reason in .why)
function bizClass(F,x,y){const near=edgesNear(x,y,40);if(!near.length)return{c:0};let best=near[0];for(const q of near)if(q[1]<best[1])best=q;const e=best[0];
  if(EN_W[e]!==F.i||NW2[e]<60)return{c:0,why:'not'};
  for(const[e2,d] of near)if(d<=30&&busyEdge(e2))return{c:0,why:'busy'};
  if(!S.future&&onWorks(x,y,25))return{c:0,why:'rail'};
  const g=inGreen(x,y)||inGreen(x+12,y)||inGreen(x-12,y)||inGreen(x,y+12)||inGreen(x,y-12);
  if(g)return{c:2,why:'בגינה או בפארק'};if(EPED[e]===1)return{c:2,why:'ברחוב בלי מכוניות'};if(CF.noise&&CF.noise[e]>=0.7)return{c:2,why:'ברחוב שקט'};return{c:1};}
function poiKeep(k,x,y){const F=focusOf();if(!F)return 1;if(F.k==='walk'&&BIZ.has(k)){const key=k+':'+x+','+y;F.biz=F.biz||new Map();let v=F.biz.get(key);if(v==null){v=bizClass(F,x,y);F.biz.set(key,v);}return v.c;}return nearFoc(F,x,y)?1:0;}
function poiWhy(k,x,y){const F=focusOf();if(!F||F.k!=='walk'||!BIZ.has(k))return '';const v=F.biz&&F.biz.get(k+':'+x+','+y);return v&&v.c===2?v.why:'';}

/* ---------- walking connectors: paths, stairs, plazas and car-free streets, and gardens that shorten a walk between streets ----------
   For someone on foot a path is a street, only quieter and greener. Part of the walking and cycling lenses, not a layer of its own:
   walking-only edges get a faint green edge and connecting gardens (scripts/connectors.py, conn.json) a slightly deeper green; in the
   cycling lens only the gardens a bike path runs through. One quiet line in the legend. */
const CONN=J('d-conn').gardens,CONN_RULE=J('d-conn').rule;
const WALKONLY=dec(J('d-conn').walkonly,Uint8Array);
for(const g of CONN){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const r of g.r)for(let k=0;k<r.length;k+=2){x0=Math.min(x0,r[k]);x1=Math.max(x1,r[k]);y0=Math.min(y0,r[k+1]);y1=Math.max(y1,r[k+1]);}g.bb=[x0,y0,x1,y1];}
const GCONN=new Map();CONN.forEach((g,i)=>{if(g.gi>=0)GCONN.set(g.gi,i);});
const CONN_FILL='#d9e5cc',WALK_HALO='rgba(60,140,85,.22)';
const connWalk=()=>!S.origin&&(S.mode==='walk'||(S.lens==='walk'&&(S.mode==='score'||S.mode==='shade')));
const connBike=()=>!S.origin&&!connWalk()&&(S.mode==='bike'||(S.lens==='bike'&&S.mode==='score'));
const connOn=()=>connWalk()||connBike();
function drawConnGardens(c){if(!connOn())return;const bike=connBike();const[X0,Y0,X1,Y1]=viewRect(20/V.s);c.beginPath();let n=0;
  for(const g of CONN){if(bike&&!g.bike)continue;if(g.bb[2]<X0||g.bb[0]>X1||g.bb[3]<Y0||g.bb[1]>Y1)continue;n++;
    for(const r of g.r){c.moveTo(sx(r[0]),sy(r[1]));for(let k=2;k<r.length;k+=2)c.lineTo(sx(r[k]),sy(r[k+1]));c.closePath();}}
  if(!n)return;c.fillStyle=CONN_FILL;c.fill();}
function drawWalkHalo(c,lw){if(!connWalk())return;strokeEdges(c,e=>WALKONLY[e]===1,WALK_HALO,lw+Math.min(3.5,Math.max(1.5,V.s*6)));}
function connLegend(){if(!connOn())return '';
  return '<div class="lg-n" data-tip="'+esc(connTip())+'">'+(connBike()?'ירוק עדין: גינה ששביל אופניים עובר בה ומחבר רחובות':'ירוק עדין: שבילים, רחובות בלי רכב וגינות שמקצרות הליכה')+'</div>';}
function connTip(){const R=CONN_RULE;return 'גן, גינה או חורשה ציבוריים ('+nice(R.min_area)+' מ״ר ומעלה) שהליכה דרכם בין שני רחובות קצרה לפחות ב-'+R.min_save+' מ׳ מהדרך מסביב ברחובות, ולפחות פי '+R.min_ratio+'. גדרות ושעות פתיחה לא מופיעים בשום שכבה פתוחה, ולכן גינה שננעלת בלילה נספרת.';}
function connText(i){const g=CONN[GCONN.get(i)];if(!g)return null;const pair=g.s[0]&&g.s[1]&&g.s[0]!==g.s[1]?'בין '+g.s[0]+' ל'+g.s[1]:g.s[0]||g.s[1]?'ליד '+(g.s[0]||g.s[1]):'';
  return{save:g.save,line:(pair?pair+': ':'')+nice(g.d)+' מ׳ דרך הגינה, '+(g.net>=2000?'יותר מ-2 ק״מ':nice(g.net)+' מ׳')+' מסביב ברחובות'+(g.bike?'. שביל אופניים עובר בגינה.':'.')};}
/* ways: begin */
/* ---------- the ways that are not streets (pipeline/paths_v32.py, conn.json `ways`): bicycle paths that run on their own, footbridges, underpasses, footpaths.
   Drawn in every map view: a quiet grey line, and green when the lens is walking or cycling. Long dashes for a bicycle path, dots for a way on foot,
   and a bridge keeps its two sides. They have no score, so they never take a colour of the score. k: 1 bicycle path, 2 footbridge, 3 footbridge
   with a path, 4 underpass, 5 footpath, 6 underpass with a path ---------- */
const WAYS=(()=>{const D_=J('d-conn').ways;if(!D_)return null;const L=polys(D_),n=L.n,bb=new Float32Array(4*n);for(let i=0;i<n;i++){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let k=L.st[i];k<L.st[i+1];k+=2){a=Math.min(a,L.xy[k]);c=Math.max(c,L.xy[k]);b=Math.min(b,L.xy[k+1]);d=Math.max(d,L.xy[k+1]);}bb.set([a,b,c,d],4*i);}
  const foot=k=>k===2||k===4||k===5,bridge=k=>k===2||k===3,under=k=>k===4||k===6,rides=k=>k===1||k===3||k===6;
  const NM=['','שביל אופניים','גשר להולכי רגל','גשר להולכי רגל ולאופניים','מעבר תת-קרקעי להולכי רגל','שביל להולכי רגל','מעבר תת-קרקעי להולכי רגל ולאופניים'];
  /* how strongly way i speaks now: 0 not drawn, 1 quiet, 2 strong */
  const role=()=>connWalk()?'walk':connBike()?'bike':'';
  function level(i,r){const k=D_.k[i],ch=D_.ch[i],z=V.s,on=r==='walk'||r==='bike'&&rides(k);
    if(z<0.17&&ch<(on?700:1500)||z<0.42&&z>=0.17&&ch<(on?60:150))return 0;return on&&!(r==='walk'&&k===1&&z<0.17)?2:1;}
  const path=(c,i)=>{const a=L.st[i];c.moveTo(sx(L.xy[a]),sy(L.xy[a+1]));for(let k=a+2;k<L.st[i+1];k+=2)c.lineTo(sx(L.xy[k]),sy(L.xy[k+1]));};
  const lanes=()=>S.mode==='bike'&&!S.bscore&&!netOn()&&V.s>=LANE_S;
  let lgK='';/* a row of the legend can come and go with the zoom */
  function draw(c){const LV_=lanes(),r=role(),lk=r+(V.s>=0.42)+LV_;if(lk!==lgK){lgK=lk;setTimeout(updateLegend,0);}const[X0,Y0,X1,Y1]=viewRect(30/V.s),G=new Map();
    for(let i=0;i<n;i++){if(bb[4*i+2]<X0||bb[4*i]>X1||bb[4*i+3]<Y0||bb[4*i+1]>Y1)continue;const lv=level(i,r);if(!lv||LV_&&D_.k[i]===1)continue;const k=D_.k[i],q=lv*10+(bridge(k)?2:under(k)?3:foot(k)?1:0);let a=G.get(q);if(!a)G.set(q,a=[]);a.push(i);}
    c.save();for(const q of [...G.keys()].sort((a,b)=>(a%10===2)-(b%10===2)||a-b)){const lv=Math.floor(q/10),t=q%10,col=lv===2?'#2f7d4f':'#8b8f7f',w=(lv===2?1.25:1)*clamp(0.9+V.s*0.9,1,2.6),I=G.get(q);
      const all=(cl,wd,ds,cap)=>{c.beginPath();for(const i of I)path(c,i);c.strokeStyle=cl;c.lineWidth=wd;c.setLineDash(ds||[]);c.lineCap=cap||'round';c.stroke();};
      if(t===2&&V.s>=0.3){all(lv===2?'#2f7d4f':'#6b675d',w+5.4,null,'butt');all('#fff',w+3.2,null,'butt');}else all('rgba(251,250,247,.9)',w+2.2);
      const by=f=>{const J_=I.filter(i=>f(D_.k[i]));if(!J_.length)return;const S_=I.splice(0,I.length,...J_);if(foot(D_.k[J_[0]]))all(col,w*1.25,[0.01,w*2.6]);else all(col,w,[w*3.6,w*2.4],'butt');I.splice(0,I.length,...S_);};by(foot);if(!LV_)by(k=>!foot(k));}
    c.restore();}
  /* the names of bridges, once streets have names */
  function labels(C,tw,on,font){const r=role();if(V.s<(r?0.6:0.85))return;const seen=new Set();for(let i=0;i<n;i++){if(!D_.n[i]||seen.has(D_.n[i])||!level(i,r))continue;const p=mid(i),x=sx(p[0]),y=sy(p[1]);if(!on(x,y,0))continue;seen.add(D_.n[i]);const f=font('600'),w=tw(D_.n[i],f);
    C.push({p:31,layer:4,r:[x-w/2-3,y-25,x+w/2+3,y-9],draw:()=>{const X=lc;X.font=f;X.textAlign='center';X.textBaseline='middle';X.lineWidth=3.4;X.strokeStyle='rgba(255,255,255,.95)';X.strokeText(D_.n[i],x,y-17);X.fillStyle=r?'#2f7d4f':'#44403c';X.fillText(D_.n[i],x,y-17);}});}}
  let lc=null;const useCtx=c=>{lc=c;};
  function mid(i){const a=L.st[i],b=L.st[i+1];let T_=0;for(let k=a+2;k<b;k+=2)T_+=Math.hypot(L.xy[k]-L.xy[k-2],L.xy[k+1]-L.xy[k-1]);let s=0;for(let k=a+2;k<b;k+=2){const d=Math.hypot(L.xy[k]-L.xy[k-2],L.xy[k+1]-L.xy[k-1]);if(s+d>=T_/2){const f=d?(T_/2-s)/d:0;return[L.xy[k-2]+(L.xy[k]-L.xy[k-2])*f,L.xy[k-1]+(L.xy[k+1]-L.xy[k-1])*f];}s+=d;}return[L.xy[a],L.xy[a+1]];}
  const ends=i=>{const a=L.st[i],b=L.st[i+1];return[[L.xy[a],L.xy[a+1]],[L.xy[b-2],L.xy[b-1]]];};
  /* the way under the pointer, when it is nearer than the nearest street. A bridge wins over the path that crosses it */
  function hit(x,y){if(S.origin||macro())return null;const tol=7/V.s,r=role();let best=-1,bd=tol;for(let i=0;i<n;i++){if(x<bb[4*i]-tol||x>bb[4*i+2]+tol||y<bb[4*i+1]-tol||y>bb[4*i+3]+tol||!level(i,r))continue;let d=1e9;for(let k=L.st[i];k<L.st[i+1]-2;k+=2)d=Math.min(d,segDistW(x,y,L.xy[k],L.xy[k+1],L.xy[k+2],L.xy[k+3]));if(D_.k[i]!==1)d=Math.max(0,d-2/V.s);if(d<bd){bd=d;best=i;}}
    if(best<0||nearestEdgeAt(x,y,Math.max(0.5,bd))>=0)return null;return{t:'way',i:best};}
  const name=i=>D_.n[i]||NM[D_.k[i]]+(D_.g[i]?' · '+D_.g[i]:'');
  const facts=i=>[D_.n[i]?NM[D_.k[i]]:'',nice(D_.len[i])+' מ׳',rides(D_.k[i])?['כיוון אחד','דו-כיווני',''][D_.two[i]]:'',D_.w[i]?'רוחב '+(D_.w[i]/10)+' מ׳':'',D_.y[i]?'נבנה ב-'+D_.y[i]:''].filter(Boolean);
  const label=i=>[name(i),facts(i).join(' · ')+' · לחצו לפרטים'];
  /* what a bridge or an underpass saves: the walk between its two ends along the streets, and over it. The street network does not have it */
  function saves(i){const k=D_.k[i];if(!bridge(k)&&!under(k))return null;const[a,b]=ends(i),p=nearestNode(a[0],a[1],120),q=nearestNode(b[0],b[1],120);if(!p||!q||p.n===q.n)return null;const d=dijkstra([p.n],[0],4000)[q.n],w=D_.len[i]+p.d+q.d,net=d<4000?d:Infinity;return net>w+100?{net,way:w}:null;}
  function card(i){const p=mid(i),x=p[0],y=p[1],E_=ends(i),sd=E_.map(e=>nearestNode(e[0],e[1],400)).filter(Boolean),sv=saves(i),k=D_.k[i];S.ent={t:'way',i};bump();
    const T_=[[nice(D_.len[i])+' מ׳','אורך']];if(sv)T_.push([sv.net===Infinity?'4 ק״מ ומעלה':nice(sv.net)+' מ׳','אותה הליכה ברחובות, בלי '+(under(k)?'המעבר':'הגשר')]);if(D_.w[i])T_.push([D_.w[i]/10+' מ׳','רוחב השביל']);if(D_.y[i])T_.push([String(D_.y[i]),'שנת הבנייה']);
    const foot_='<section class="foot">'+svLink(x,y)+src('מקור: '+D_.src+'. '+(rides(k)?'':'השכבות לא אומרות אם מותר לרכוב כאן. ')+'לדרכים שאינן רחובות אין ציון באטלס, וזמני ההליכה בו מחושבים בלעדיהן.')+'</section>',hd=head(name(i),D_.n[i]?NM[k]:'דרך שאינה רחוב');
    if(!sd.length){showCard(hd+'<section>'+tiles(T_.slice(0,3))+'</section>'+foot_);return;}
    const dist=dijkstra(sd.map(o=>o.n),sd.map(o=>o.d),1600),cat=catchment(dist),st=stationsWithin(dist,15,null),bus=stopsWithin(dist,300),rail=st.filter(q=>q.t<=10);
    if(isMobile()){const t=fitBB([bb[4*i]-90,bb[4*i+1]-90,bb[4*i+2]+90,bb[4*i+3]+90],24);flyTo(t.cx,t.cy,Math.min(t.s,Math.max(V.s,0.6)),450);}
    showCard(hd+placeLead({kind:'site',lbl:NM[k],a:0},x,y,cat,st)+'<section>'+tiles(T_.slice(0,3))+'</section><section>'+sitePlan(x,y,name(i),'#2f7d4f')+'</section>'+PCL.html('way'+i+':'+S.future,PCL.garden({x,y,a:0,i:-1},{dist,cat,rail,bus}))+foot_,q=>PCL.bind(q));}
  /* the way that is pointed at, and the one whose card is open */
  function mark(c,i,on){c.save();c.lineCap='round';c.lineJoin='round';c.beginPath();path(c,i);if(on){c.strokeStyle='#121212';c.lineWidth=Math.max(7,V.s*9);c.stroke();c.strokeStyle='#fff';c.lineWidth=Math.max(3,V.s*5);c.stroke();}else{c.strokeStyle='rgba(18,18,18,.55)';c.lineWidth=Math.max(4,V.s*7);c.stroke();}c.restore();}
  function legend(){if(S.origin)return '';const r=role(),col=r?'#2f7d4f':'#8b8f7f',row=(cl,t,cc)=>'<span><i class="ln'+cl+'" style="border-color:'+(cc||col)+';border-top-width:2px"></i>'+t+'</span>';
    return '<div class="lg-k lg-w2" data-tip="'+esc('דרכים שאינן רחובות: שבילי אופניים בפארקים, בטיילת ועל גשרים, גשרים ומעברים להולכי רגל. אין להם ציון, ולכן הם לא בצבעי הציון. מקור: '+D_.src+'. לשבילי הליכה בתוך פארקים אין שכבה עירונית.')+'">'+(lanes()?'':row('','שביל אופניים, לא לאורך רחוב'))+row(' dot','גשר או שביל להולכי רגל',r==='bike'?'#8b8f7f':null)+(r==='bike'&&S.mode==='score'&&V.s>=0.42?'<span><i class="ln wb"></i>רחוב עם שביל אופניים</span>':'')+'</div>';}
  /* cycling lens, close up: a street that has a bicycle path carries it as a white dashed line */
  function onStreets(c,lw){if(role()!=='bike'||S.mode!=='score'||V.s<0.42)return;c.save();c.lineCap='butt';c.setLineDash([5,4]);strokeEdges(c,e=>EBK[e]>0,'rgba(255,255,255,.95)',Math.max(1.1,lw*0.32));c.restore();}
  return{draw,labels,useCtx,hit,label,card,mark,legend,onStreets,mid,ends,saves,name,L,D:D_,level,role};})();
/* ways: end */
/* ---------- water and parks the green layer misses (scripts/water_parks.py, conn.json) ----------
   water: the municipal streams layer (504) — the Yarkon, the Yarkon and Ayalon channel, the Yarkon lake — in the sea's colour.
   parks: land-use parcels typed public open space or park (layer 514) that the green layer (551) misses, kept where most of the
   parcel is park on Google Maps (a check, not a tracing), and the western garden of MUZA; they join the green fill. ---------- */
{const CJ=J('d-conn');BL.water=CJ.water?polys(CJ.water):null;
  if(CJ.parks){const P2=polys(CJ.parks),G0=BL.green;const cnt=new Uint16Array(G0.n+P2.n);cnt.set(G0.cnt);cnt.set(P2.cnt,G0.n);
    const xy=new Int16Array(G0.xy.length+P2.xy.length);xy.set(G0.xy);xy.set(P2.xy,G0.xy.length);const st=new Int32Array(cnt.length+1);
    for(let i=0;i<cnt.length;i++)st[i+1]=st[i]+cnt[i]*2;BL.green={cnt,xy,ex:null,st,n:cnt.length};}
  if(CJ.muza)GARDENS.push(CJ.muza);}
const WATER_EDGE='#b9cfdc';
function drawWater(c){const L=BL.water;if(!L)return;c.beginPath();trace(c,L,null,true,null,false);c.fillStyle=TOK.sea;c.fill('evenodd');c.strokeStyle=WATER_EDGE;c.lineWidth=0.8;c.stroke();}
/* cards: hit testing, card shell and helpers, every entity card */
/* ---------- hit testing ---------- */
function hitTest(px,py){const x=wx(px),y=wy(py),R=11;let best=null,bd=R;const m=S.mode;
  const test=(t,i,xx,yy)=>{const d=Math.hypot(sx(xx)-px,sy(yy)-py);if(d<bd){bd=d;best={t,i};}};
  for(const c of CLUSTERS){if(Math.hypot(sx(c.x)-px,sy(c.y)-py)<=c.r+2)return{t:'cluster',c};}
  const st=P.rail_future;for(let i=0;i<st.n.length;i++){if(stationOn(i)&&PLACED.st.has(i))test('station',i,st.xy[2*i],st.xy[2*i+1]);}
  if(best)return best;
  if(destOn())DEST.forEach((o,i)=>{if(PLACED.dest.has(i))test('dest',i,o.x,o.y);});if(best)return best;
  PLACES.forEach((o,i)=>{if(PLACED.place.has(i))test('place',i,o.x,o.y);});if(best)return best;
  for(const[i,r] of PLACED.garden){if(px>=r[0]&&px<=r[2]&&py>=r[1]&&py<=r[3])return{t:'garden',i};}
  for(const[i,r] of PLACED.hood){if(px>=r[0]-2&&px<=r[2]+2&&py>=r[1]-2&&py<=r[3]+2)return{t:'hood',i};}
  if(m==='bus'&&V.s>=0.42)for(let i=0;i<NSTOP;i++)test('stop',i,BUSSTOPS.xy[2*i],BUSSTOPS.xy[2*i+1]);
  if(!best){const h=hitLinkEdge(x,y);if(h)return h;}
  if(!best){const h=hitNet(x,y);if(h)return h;}
  if(laneCandOn()&&S.showCand&&CAND.length&&!best){const e=nearestEdgeAt(x,y,Math.max(10,9/V.s));if(e>=0){const i=CAND.findIndex(k=>k.ed.includes(e));if(i>=0)return{t:'cand',i};}}
  if(m==='car'){LOTS.forEach((o,i)=>{if(o.k===0){const side=Math.max(V.s<0.11?3:5,Math.sqrt(Math.max(o.a,200))*V.s)/2;if(Math.abs(sx(o.x)-px)<=side+2&&Math.abs(sy(o.y)-py)<=side*V.tk+2){bd=0;best={t:'lot',i};}}else if(ZB()>=1)test('lot',i,o.x,o.y);});if(ZB()>=1)AHZ.forEach((o,i)=>test('ahz',i,o.x,o.y));}
  if(m==='walk'&&S.access&&ZB()>=1){ACC.toilets.forEach((o,i)=>{if(o.d>0)test('toilet',i,o.x,o.y);});ACC.play.forEach((o,i)=>test('play',i,o.x,o.y));ACC.parks.forEach((o,i)=>test('apark',i,o.x,o.y));ACC.beaches.forEach((o,i)=>{if(/נגיש/.test(o.t))test('beach',i,o.x,o.y);});}
  hitInterventions(px,py,test);
  if(!best&&WAYS){const h=WAYS.hit(x,y);if(h)return h;}
  if(S.future&&!best){const h=hitFutLine(x,y);if(h)return h;}
  if(m==='build'){if(S.build.has('afford'))AFF.forEach((o,i)=>test('afford',i,o.x,o.y));if(S.build.has('permits')&&V.s>=0.5)PERM.rows.forEach((q,i)=>test('permits',i,q[0],q[1]));
    if(S.build.has('constr'))CONSTR.forEach((o,i)=>test('constr',i,o.x,o.y));}
  for(const pc of PCATS){if(!S.pois.has(pc.k)||pc.k==='dest')continue;const s=poiSet(pc.k),n=s.xy.length/2;for(let i=0;i<n;i++){if(s.g&&s.g[i])continue;if(!poiKeep(pc.k,s.xy[2*i],s.xy[2*i+1]))continue;test(pc.k,i,s.xy[2*i],s.xy[2*i+1]);}}
  if(best)return best;
  if(m==='build'){if(S.build.has('constr'))for(let i=0;i<CONSTR.length;i++){for(const r of CONSTR[i].r)if(inRing(r,x,y))return{t:'constr',i};}
    if(S.build.has('taba')){let bi=-1,ba=1e18;TABA.forEach((t,i)=>{for(const r of t.r)if(inRing(r,x,y)&&t.area<ba){ba=t.area;bi=i;}});if(bi>=0)return{t:'taba',i:bi};}}
  return null;}
function entXY(en){const{t,i}=en;if(t==='station')return[P.rail_future.xy[2*i],P.rail_future.xy[2*i+1]];if(t==='stop')return[BUSSTOPS.xy[2*i],BUSSTOPS.xy[2*i+1]];if(t==='lot')return[LOTS[i].x,LOTS[i].y];if(t==='ahz')return[AHZ[i].x,AHZ[i].y];if(t==='way')return WAYS.mid(i);return null;}
/* short hover label for clickable objects */
function hitLabel(h){const{t,i}=h;const st=P.rail_future;{const r=labelInterventions(t,i)||labelFuture(t,i)||labelNetHit(t,i)||labelGate(t,i);if(r)return r;}
  if(t==='cluster')return[nice(h.c.n)+' '+h.c.label,'לחצו כדי להתקרב'];
  if(t==='hood')return[HOODS[i].name,'לחצו כדי להתמקד בשכונה'];
  if(t==='station'){const l=st.l[i];return['תחנת '+st.n[i],(l==='rail'?'רכבת ישראל':'הקו '+l+(l==='אדום'?'':' · עתידי'))+' · לחצו לכרטיס התחנה'];}
  if(t==='stop'){const n=stopRoutes(i).length;return['תחנת אוטובוס '+BUSSTOPS.n[i],n+' קווים · '+Math.round(BUSSTOPS.peak[i]/2)+' יציאות בשעת שיא · לחצו לראות את הקווים'];}
  if(t==='lot'){const o=LOTS[i];return[o.k===0?'חניון לא מקורה':'חניון מקורה או תת-קרקעי',(o.a?nice(o.a)+' מ״ר':'')+' · לחצו לפרטים'];}
  if(t==='ahz'){const o=AHZ[i];return['חניון '+o.n,(o.v?nice(o.v)+' מקומות · ':'')+esc(o.t||'')];}
  if(t==='toilet'){const o=ACC.toilets[i];return['שירותים ציבוריים',o.d>0?o.d+' תאי נכים':'ללא תא נכים רשום'];}
  if(t==='play')return['גן משחקים נגיש',ACC.play[i].n];if(t==='apark')return[ACC.parks[i].n||'גינה','מסומנת כנגישה בשכבת השטחים הירוקים'];if(t==='beach')return[ACC.beaches[i].n,ACC.beaches[i].t];
  if(t==='constr')return['אתר בנייה פעיל',CONSTR[i].use||''];if(t==='permits'){const r=PERM.rows[i];return[PERM.stages[r[2]],(r[3]?r[3]+' יח״ד · ':'')+'לחצו לפרטים'];}if(t==='taba')return[TABA[i].n||'תכנית','בהליך תכנון'];if(t==='afford')return[AFF[i].n,'דיור בהישג יד'];
  if(t==='cand'){const k=CAND[i];return['הצעה לנת״צ: '+k.n,k.bph+' אוטובוסים לשעה · עד '+fmtSec(k.dps)+' לכל אוטובוס · לחצו לפרטים'];}
  if(t==='place')return[PLACES[i].n,DICON[PLACES[i].c].l+' · לחצו לטווח ההליכה'];
  if(t==='way')return WAYS.label(i);
  if(t==='garden'){const g=GARDENS[i],cn=connOn()&&connText(i);return[g.n,g.t+' · '+nice(g.a)+' מ״ר'+(g.hrs?' · '+g.hrs:'')+(cn?' · מקצרת הליכה ב-'+nice(cn.save)+' מ׳':'')+' · לחצו לפרטים'];}
  if(t==='dest')return[DEST[i].n,DICON[DCAT[i]].l+' · לחצו לנגישות ברגל, באופניים, בתחבורה ציבורית וברכב'];
  const s=poiSet(t),why=poiWhy(t,s.xy[2*i],s.xy[2*i+1]);return[(s.n&&s.n[i])||PC[t].label,PC[t].label+(why?' · '+why:'')];}

/* ---------- card shell ---------- */
/* one card at a time. A card opened from inside another card (a station from a street, a street from an environment) remembers where it
   came from: a line at its top, Esc and the browser's back button return one step, to the same scroll and map view. A pick on the map, in
   the area panel or in the search starts afresh. × closes the card and goes back to the area. */
const NAV={stack:[],cur:null,src:'map',quiet:false,m0:null,m1:null};
{const from=ev=>{const t=ev.target;NAV.src=t&&t.closest&&(t.closest('#card')||t.closest('.ms[data-src="card"]'))?'card':'map';};
  document.addEventListener('pointerdown',from,true);document.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' ')from(ev);},true);
  document.addEventListener('click',()=>{clearTimeout(uitT);uit.style.display='none';},true);}
function navKey(){const e=S.ent;return !e?'?':e.t==='road'?'road:'+(S.prof?S.prof.i+'/'+S.prof.sid+'/'+S.prof.edges[0]:''):e.t==='seg'?'seg:'+e.e:e.t==='point'?'point':e.t+':'+e.i;}
function entIn(h){const e=S.ent,xy=e.t==='point'?S.origin&&[S.origin.x,S.origin.y]:entXY(e);if(e.t==='road')return S.prof.edges.some(q=>EHOOD[q]===h);if(e.t==='seg')return EHOOD[e.e]===h;if(!xy)return true;const o=hoodAt(xy[0],xy[1]);return !!o&&o.i===h;}
function hoodRelease(){if(S.selHood<0||!S.ent)return;const h=S.selHood;if(!NAV.quiet&&!NAV.stack.length&&entIn(h))NAV.stack.push({hood:h,key:'hood:'+h,title:HOODS[h].name,top:$('#panel').dataset.tab==='area'?$('#pbody').scrollTop:0,v:{cx:V.cx,cy:V.cy,s:V.s},mode:S.mode,m0:null,m1:null});
  S.selHood=-1;AREA=null;vpKey='';computeArea();bump();}
function navOpen(q){if(q.hood!=null){selectHood(q.hood);return;}const e=q.ent;if(e.t==='road')openProfile(q.prof,false);else if(e.t==='seg')segmentCard(e.e);else if(e.t==='point')setOrigin(q.o.x,q.o.y,q.o.label,q.o.n,q.o.o);else openEntity({t:e.t,i:e.i});}
function keepTop(t){const b=$('#pbody');b.scrollTop=t;requestAnimationFrame(()=>{b.scrollTop=t;});}
function navBack(){const q=NAV.stack.pop();if(!q)return false;NAV.quiet=true;try{navOpen(q);if(q.cf&&S.prof)focusComp(S.prof,q.cf);if(S.mode!==q.mode)setMode(q.mode,true);protoLensSync();}finally{NAV.quiet=false;}
  NAV.m0=q.m0;NAV.m1=q.m1;keepTop(q.top);flyTo(q.v.cx,q.v.cy,q.v.s);return true;}
/* a card may switch the map mode for its own needs (a station's bus lines): the mode goes back when the card closes */
function cardMode(k){if(S.mode===k)return;if(NAV.m0===null)NAV.m0=S.mode;NAV.m1=k;setMode(k,true);protoSubSync();}
function modeBack(){const m=NAV.m0;NAV.m0=null;if(m!==null&&S.mode===NAV.m1&&S.mode!==m){setMode(m,true);protoSubSync();}}
/* a street always opens as its own card, from the map, a list or the search */
function openStreetAt(e){if(EROAD[e]>=0)openRoad(EROAD[e]);else if(goodName(SNAMES[ES[e]]))openStreet(ES[e],e);else segmentCard(e);}
/* the open card follows the lens chosen above the map */
function cardLens(){if(!S.ent||!$('#card').innerHTML)return;const q=NAV.quiet;NAV.quiet=true;try{if(S.ent.t==='road'&&S.prof)profileCard(S.prof);else if(S.ent.t==='seg')segmentCard(S.ent.e);}finally{NAV.quiet=q;}}
function showCard(html,after){const t=S.ent&&S.ent.t,key=navKey(),open=!!$('#card').innerHTML&&NAV.cur,same=open&&NAV.cur.key===key,top=same?$('#pbody').scrollTop:0;
  if(!same&&!NAV.quiet){if(open&&NAV.src==='card'&&$('#panel').dataset.tab==='sel'){const at=NAV.stack.findIndex(q=>q.key===key);if(at>=0)NAV.stack.length=at;else{NAV.stack.push({...NAV.cur,cf:NAV.src==='card'&&$('#cdet')&&!$('#cdet').hidden&&$('#cdet').previousElementSibling?$('#cdet').previousElementSibling.dataset.ck:null,top:$('#pbody').scrollTop,v:{cx:V.cx,cy:V.cy,s:V.s},mode:S.mode,m0:NAV.m0,m1:NAV.m1});if(NAV.stack.length>12)NAV.stack.shift();}}else{const b=NAV.stack[0];NAV.stack.length=0;if(b&&b.hood!=null&&S.selHood<0&&entIn(b.hood))NAV.stack.push(b);}}
  if(!same&&!NAV.quiet&&open)modeBack();
  if(t!=='dest')S.dest=-1;if(S.selRoutes){S.selRoutes=null;S.routeFocus=-1;}if(t!=='road'&&S.prof)closeRoad(true);
  if(S.origin&&t!=='point'){S.origin=null;S.odist=null;S.nearest=null;recolor();updateLegend();renderPanel();updateHint();}
  hoodRelease();const p=$('#card');p.innerHTML=html;const h3=p.querySelector('.ch h3');NAV.cur={key,ent:{...S.ent},prof:t==='road'?S.prof:null,o:t==='point'?{...S.origin}:null,title:h3?h3.textContent:''};
  if(NAV.stack.length){const b=document.createElement('button');b.type='button';b.className='navb';const q=NAV.stack[NAV.stack.length-1];b.textContent=(q.hood!=null?'→ חזרה לשכונה: ':'→ חזרה אל ')+q.title;b.onclick=()=>navBack();p.prepend(b);}
  GROUND.head(p);if(!same||!NAV.quiet)setTab('sel');keepTop(top);const x=$('#c-close');if(x)x.onclick=()=>closeCard();if(after)after(p);updateLegend();if(isMobile()&&sheetLevel()===0)setSheet(1);}
function closeCard(silent){const wasRoad=S.ent&&S.ent.t==='road';S.ent=null;S.dest=-1;if(S.selRoutes){S.selRoutes=null;S.routeFocus=-1;}$('#card').innerHTML='';NAV.stack.length=0;NAV.cur=null;if(wasRoad)closeRoad(true);bump();if(!silent||$('#panel').dataset.tab==='sel')setTab('area');modeBack();updateLegend();}
const head=(t,sub,col)=>'<div class="ch'+(t.length<=12?' hx':'')+'"'+(col?' style="--c:'+col+'"':'')+'><div><h3>'+esc(t)+'</h3>'+(sub?'<div class="sub">'+sub+'</div>':'')+'</div><button class="x" id="c-close" aria-label="סגירה" data-tip="סגירת הכרטיס וחזרה לנתוני האזור">×</button></div>';
const onCol=c=>{const m=(String(c).match(/[\d.]+/g)||[0,0,0]).slice(0,3).map(v=>{v=+v/255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4;}),L=.2126*m[0]+.7152*m[1]+.0722*m[2];return 'background:'+c+';color:'+(L>.33?'#121212;text-shadow:none':'#fff');};
const tiles=arr=>'<div class="tiles">'+arr.filter(Boolean).map(([v,l,tip])=>'<div'+(tip?' data-tip="'+esc(tip)+'"':'')+'><b class="num">'+v+'</b><span>'+l+'</span></div>').join('')+'</div>';
const kv=rows=>'<div class="kv">'+rows.filter(Boolean).map(([k,v])=>'<span>'+k+'</span><b>'+v+'</b>').join('')+'</div>';
const how=t=>'<details class="fold srcs"><summary><span>איך זה מחושב</span></summary><p class="src">'+t+'</p></details>';
const fold=(t,h,n)=>'<details class="fold"><summary><span>'+t+'</span>'+(n!=null?'<b class="num">'+n+'</b>':'')+'</summary><div>'+h+'</div></details>';
const src=t=>'<details class="fold srcs"><summary><span>מקורות ואיך חישבנו</span></summary><p class="src">'+t+'</p></details>';
const lbl=(t,r)=>'<div class="lbl"><span>'+t+'</span>'+(r?'<span>'+r+'</span>':'')+'</div>';
const lonlat=(x,y)=>[CORE.proj.lon0+x/CORE.proj.kx,CORE.proj.lat0+y/CORE.proj.ky];
const svLink=(x,y)=>{const[lo,la]=lonlat(x,y);return '<a class="ext" href="https://www.google.com/maps/@?api=1&map_action=pano&viewpoint='+la.toFixed(6)+','+lo.toFixed(6)+'" target="_blank" rel="noopener" data-tip="פותח את Google Street View בנקודה הזו, בלשונית חדשה">Street View ↗</a>';};
const hbar=(v,max,col,txt)=>{const q=txt.split(' · ');return '<div class="v-br on"><div><span>'+q[0]+'</span><span class="ab"><i style="width:'+Math.min(100,v/max*100).toFixed(1)+'%;background:'+col+'"></i></span><b class="num">'+(q[1]||'')+'</b></div></div>';};

/* ---------- walking helpers ---------- */
function catchment(dist){const r={p5:0,p10:0,p15:0};for(let j=0;j<NA;j++){const t=(dist[ANODE[j]]+AOFF[j])/80;if(t<=5)r.p5+=APOP[j];if(t<=10)r.p10+=APOP[j];if(t<=15)r.p15+=APOP[j];}return r;}
function stopsWithin(dist,lim){const sn=snapXY('stops',BUSSTOPS.xy);const ids=[];for(let i=0;i<NSTOP;i++){if(sn.node[i]<0)continue;if(dist[sn.node[i]]+sn.off[i]<=lim)ids.push(i);}
  const rs=new Set();let peak=0;for(const i of ids){peak+=BUSSTOPS.peak[i];for(const r of stopRoutes(i))rs.add(r);}
  return{ids,routes:sortRoutes([...rs]),peakH:peak/2};}
const nLines=rs=>new Set(rs.map(ri=>RT.routes[ri].s+'|'+RT.routes[ri].a)).size;
function sortRoutes(a){return a.sort((p,q)=>RT.routes[q].pk-RT.routes[p].pk||(parseInt(RT.routes[p].s)||999)-(parseInt(RT.routes[q].s)||999));}
function stationsWithin(dist,lim,ex){const st=P.rail_future,res=[];for(let i=0;i<st.n.length;i++){const t=(dist[st.node[i]]+st.off[i])/80;if(t<=lim&&st.n[i]!==ex)res.push({i,t});}return res.sort((a,b)=>a.t-b.t);}
function gtfsRail(x,y,kinds){let day=0,peak=0;for(const r of GT.rail){if(!kinds.includes(r.kind))continue;if(Math.hypot(r.x-x,r.y-y)<=250){day+=r.day;peak+=r.peak;}}return{day,peakH:peak/2};}
function countXY(xy,dist,lim,key){const sn=snapXY(key,xy);let c=0;for(let i=0;i<sn.node.length;i++){if(sn.node[i]<0)continue;if(dist[sn.node[i]]+sn.off[i]<=lim)c++;}return c;}
/* routes passing near a street segment (geometric match on GTFS shapes) */
function routesAtEdge(e){const x=EMX[e],y=EMY[e],a=E[2*e],b=E[2*e+1];const ux=NXY[2*b]-NXY[2*a],uy=NXY[2*b+1]-NXY[2*a+1],ul=Math.hypot(ux,uy)||1;const res=[];
  for(let ri=0;ri<RT.routes.length;ri++){if(RT.routes[ri].t!==3)continue;let hit=false;
    for(let p=RFIRST[ri];p<RFIRST[ri+1]&&!hit;p++){for(let k=RPST[p];k<RPST[p+1]-2;k+=2){const x0=RXY[k],y0=RXY[k+1],x1=RXY[k+2],y1=RXY[k+3];if(Math.min(x0,x1)>x+20||Math.max(x0,x1)<x-20||Math.min(y0,y1)>y+20||Math.max(y0,y1)<y-20)continue;
      if(segDistW(x,y,x0,y0,x1,y1)<=16){const vx=x1-x0,vy=y1-y0,vl=Math.hypot(vx,vy)||1;if(Math.abs((vx*ux+vy*uy)/(vl*ul))>0.7){hit=true;break;}}}}
    if(hit)res.push(ri);}
  return sortRoutes(res);}
function routeList(rs,max){max=max||40;return '<div class="rl">'+rs.slice(0,max).map((ri,k)=>{const r=RT.routes[ri];return '<button class="rt" data-ri="'+ri+'" data-tip="'+esc(r.a+' · '+r.pk+' נסיעות בין 7:00 ל-9:00 · '+fmt.format(r.day)+' ביום')+'"><b>'+esc(r.s)+'</b><span>'+esc(r.d)+'</span><em class="num">'+Math.round(r.pk/2)+'/ש׳</em></button>';}).join('')+(rs.length>max?'<p class="note">ועוד '+(rs.length-max)+' קווים בתדירות נמוכה</p>':'')+'</div>';}
function bindRoutes(p,rs,on){S.selRoutes=rs.slice(0,40);S.routeFocus=-1;bump();if(on)p.querySelectorAll('.rt').forEach(b=>{b.onmouseenter=()=>on(+b.dataset.ri);b.onmouseleave=()=>on(S.routeFocus);});
  p.querySelectorAll('.rt').forEach(b=>b.onclick=()=>{const ri=+b.dataset.ri;S.routeFocus=S.routeFocus===ri?-1:ri;p.querySelectorAll('.rt').forEach(x=>x.classList.toggle('on',+x.dataset.ri===S.routeFocus));if(on)on(S.routeFocus);bump();});}

/* ---------- clean walking-catchment mini map ---------- */
function catchCanvas(id,x,y,dist,R){const cv2=document.getElementById(id);if(!cv2)return;const r=cv2.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1),w=r.width,h=r.height;cv2.width=w*dpr;cv2.height=h*dpr;const c=cv2.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);
  R=R||1250;const s=Math.min(w,h)/(2*R),X=xx=>w/2+(xx-x)*s,Y=yy=>h/2-(yy-y)*s;c.fillStyle='#f6f4ef';c.fillRect(0,0,w,h);
  const{xy,st}=BL.green;c.fillStyle='#e3ead7';c.beginPath();for(let i=0;i<BL.green.n;i++){const a=st[i];if(Math.abs(xy[a]-x)>R*1.6||Math.abs(xy[a+1]-y)>R*1.6)continue;c.moveTo(X(xy[a]),Y(xy[a+1]));for(let k=a+2;k<st[i+1];k+=2)c.lineTo(X(xy[k]),Y(xy[k+1]));c.closePath();}c.fill();
  if(BL.water){const W_=BL.water;c.fillStyle=TOK.sea;c.beginPath();for(let i=0;i<W_.n;i++){const a=W_.st[i];c.moveTo(X(W_.xy[a]),Y(W_.xy[a+1]));for(let k=a+2;k<W_.st[i+1];k+=2)c.lineTo(X(W_.xy[k]),Y(W_.xy[k+1]));c.closePath();}c.fill('evenodd');}
  c.lineCap='round';const bands=[[0,5,'#1a7a43',2.6],[5,10,'#5fae5c',2.2],[10,15,'#b7d98b',1.8],[15,1e9,'#dcd7cc',1]];
  for(let bi=3;bi>=0;bi--){const[a0,a1,col,lw]=bands[bi];c.strokeStyle=col;c.lineWidth=lw;c.beginPath();for(let e=0;e<M;e++){const a=E[2*e],b=E[2*e+1];const ax=NXY[2*a],ay=NXY[2*a+1];if(Math.abs(ax-x)>R*1.5||Math.abs(ay-y)>R*1.5)continue;const t=(dist[a]+dist[b])/2/80;if(t<a0||t>=a1)continue;c.moveTo(X(ax),Y(ay));c.lineTo(X(NXY[2*b]),Y(NXY[2*b+1]));}c.stroke();}
  const rs=P.rail_future;for(let i=0;i<rs.n.length;i++){const a2=X(rs.xy[2*i]),b2=Y(rs.xy[2*i+1]);if(a2<-5||a2>w+5||b2<-5||b2>h+5)continue;const col=LINECOL[rs.l[i]]||'#121212';c.beginPath();c.arc(a2,b2,4.2,0,7);c.fillStyle='#fff';c.fill();c.strokeStyle=col;c.lineWidth=2.2;c.stroke();}
  c.beginPath();c.arc(w/2,h/2,7,0,7);c.fillStyle='#121212';c.fill();c.strokeStyle='#fff';c.lineWidth=2.5;c.stroke();
  const bar=500*s;c.fillStyle='#44423d';c.fillRect(10,h-12,bar,2);c.font='500 12px '+SANS();c.textAlign='left';c.fillText('500 מ׳',12,h-16);}
const catchLegend='<div class="slegend">'+[['#1a7a43','עד 5 דק׳'],['#5fae5c','5–10'],['#b7d98b','10–15 דק׳ הליכה']].map(([c,t])=>'<span><i style="background:'+c+'"></i>'+t+'</span>').join('')+'</div>';
const lineChip=l=>{const m={'אדום':['#d1253a','הקו האדום · פועל'],'סגול':['#7c4ea6','הקו הסגול · בתכנון וביצוע'],'ירוק':['#24995a','הקו הירוק · בתכנון וביצוע'],'rail':['#3b3935','רכבת ישראל · פועלת']}[l]||['#999',l];return '<span class="chip2" style="background:'+m[0]+'">'+m[1]+'</span>';};

/* ---------- station card ---------- */
function stationCard(i){const st=P.rail_future,l=st.l[i],nm=st.n[i],x=st.xy[2*i],y=st.xy[2*i+1];const op=l==='אדום'||l==='rail';
  const dist=dijkstra([st.node[i]],[st.off[i]],2000);const cat=catchment(dist);const bus=stopsWithin(dist,300);
  const g=op?gtfsRail(x,y,l==='rail'?[2]:[0]):null;const tr=stationsWithin(dist,10,nm);
  S.ent={t:'station',i};bump();
  showCard(head((l==='rail'?'תחנת רכבת ':'תחנת ')+nm.replace(/^רכבת ישראל · /,''),lineChip(l))+
    PCL.html('st'+i+':'+S.future,PCL.station(i,{dist,cat,bus,g,op}))+
    (tr.length?'<section>'+lbl('מעבר לתחנות אחרות','עד 10 דק׳ הליכה')+'<div class="xfer">'+tr.slice(0,6).map(q=>'<button data-st="'+q.i+'" style="--c:'+(LINECOL[st.l[q.i]]||'#121212')+'" data-tip="לחצו לכרטיס התחנה"><i></i>'+esc(st.n[q.i])+'<em>'+fmtMin(q.t)+'</em></button>').join('')+'</div></section>':'')+
    '<section class="tight">'+(bus.routes.length?fold('קווי האוטובוס עד 300 מ׳',routeList(bus.routes,8),nLines(bus.routes)):'')+
      '<p class="note">'+(NBIKE[st.node[i]]<15?'שביל אופניים צמוד לתחנה.':'שביל האופניים הקרוב: '+NBIKE[st.node[i]]+' מ׳.')+'</p></section>'+
    '<section class="foot">'+svLink(x,y)+src('מיקום: GIS עיריית תל אביב-יפו · תדירויות וקווים: GTFS משרד התחבורה (פורסם 17.12.2026) · תושבים: אומדן לפי אזורים סטטיסטיים 2022.')+'</section>',
    p=>{PCL.bind(p);p.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{const j=+b.dataset.st;stationCard(j);flyTo(st.xy[2*j],st.xy[2*j+1],Math.max(V.s,0.6));});
      p.querySelectorAll('.rt').forEach(b=>b.onclick=()=>{cardMode('bus');S.selRoutes=bus.routes.slice(0,8);S.routeFocus=+b.dataset.ri;p.querySelectorAll('.rt').forEach(x=>x.classList.toggle('on',x===b));bump();});});}

/* ---------- bus stop card ---------- */
function stopCard(i){const rs=sortRoutes(stopRoutes(i));S.ent={t:'stop',i};const x=BUSSTOPS.xy[2*i],y=BUSSTOPS.xy[2*i+1];const top=rs.slice(0,10);
  const nn=nearestNode(x,y,400),dist=nn?dijkstra([nn.n],[nn.d],1600):null;
  showCard(head('תחנת אוטובוס: '+BUSSTOPS.n[i],'קוד תחנה '+BUSSTOPS.code[i])+
    PCL.html('stop'+i,PCL.stop(i,{x,y,rs,dist,cat:dist?catchment(dist):null}))+
    '<section>'+lbl('הקווים בתחנה','לחצו על קו לבודד אותו')+routeList(rs,12)+'</section>'+
    '<section class="foot">'+svLink(x,y)+src('מקור: GTFS של משרד התחבורה, לוח הזמנים של יום שלישי 22.12.2026. מסלול כל קו לפי התוואי הנפוץ ביותר שלו. מהירות: מיקומי אוטובוסים ממאגר Open Bus של הסדנא לידע ציבורי, 14–17.12.2026.')+'</section>',
    p=>{PCL.bind(p);const L=rs.slice(0,12),mini=f=>routesCanvas('rc',x,y,f>=0&&!top.includes(f)?top.concat([f]):top,f);bindRoutes(p,L,mini);mini(-1);});}
function routesCanvas(id,x,y,rs,focus){const cv2=document.getElementById(id);if(!cv2)return;const r=cv2.getBoundingClientRect(),dpr=Math.min(2,window.devicePixelRatio||1),w=r.width,h=r.height;cv2.width=w*dpr;cv2.height=h*dpr;const c=cv2.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);
  let R=1500;for(const ri of rs)for(let p=RFIRST[ri];p<RFIRST[ri+1];p++)for(let k=RPST[p];k<RPST[p+1];k+=2){const d=Math.max(Math.abs(RXY[k]-x),Math.abs(RXY[k+1]-y));if(d>R)R=d;}R=Math.min(R*1.05,6500);
  const s=Math.min(w/(2*R),h/(2*R)),X=xx=>w/2+(xx-x)*s,Y=yy=>h/2-(yy-y)*s;c.fillStyle='#e9e5db';c.fillRect(0,0,w,h);
  c.beginPath();trace2(c,BL.city,X,Y);c.fillStyle='#fbfaf7';c.fill();
  c.strokeStyle='#e2ddd2';c.lineWidth=0.6;c.beginPath();for(let e=0;e<M;e+=2){const a=E[2*e],b=E[2*e+1];c.moveTo(X(NXY[2*a]),Y(NXY[2*a+1]));c.lineTo(X(NXY[2*b]),Y(NXY[2*b+1]));}c.stroke();
  c.lineCap='round';c.lineJoin='round';
  const line=(ri,col,w)=>{c.beginPath();for(let p=RFIRST[ri];p<RFIRST[ri+1];p++){const a=RPST[p],b=RPST[p+1];c.moveTo(X(RXY[a]),Y(RXY[a+1]));for(let q=a+2;q<b;q+=2)c.lineTo(X(RXY[q]),Y(RXY[q+1]));}c.strokeStyle='#fff';c.lineWidth=w+2;c.stroke();c.strokeStyle=col;c.lineWidth=w;c.stroke();};
  const hot=focus!=null&&focus>=0;for(const ri of rs)if(ri!==focus)line(ri,hot?'#cfcabd':'#77746c',1.8);if(hot)line(focus,'#121212',3.4);
  c.beginPath();c.arc(w/2,h/2,6,0,7);c.fillStyle='#121212';c.fill();c.strokeStyle='#fff';c.lineWidth=2.5;c.stroke();
  const km=R>3000?2000:1000,bar=km*s;c.fillStyle='#44423d';c.fillRect(10,h-12,bar,2);c.font='500 12px '+SANS();c.textAlign='left';c.fillText((km/1000)+' ק״מ',12,h-16);}
function trace2(c,L,X,Y){const{xy,st}=L;for(let i=0;i<L.n;i++){const a=st[i];c.moveTo(X(xy[a]),Y(xy[a+1]));for(let k=a+2;k<st[i+1];k+=2)c.lineTo(X(xy[k]),Y(xy[k+1]));c.closePath();}}

/* ---------- street segment card ---------- */
function streetName(e){const nm=SNAMES[ES[e]];return goodName(nm)?nm:'מקטע רחוב';}
const PARK=LZ.park?dec(LZ.park,Uint8Array):null,PSRC=LZ.park_src?dec(LZ.park_src,Uint8Array):null,PNET=LZ.park_net?dec(LZ.park_net,Uint8Array):null,CFW=LZ.cf?dec(LZ.cf,Uint8Array):null,CFREE=LZ.cf_free?dec(LZ.cf_free,Uint8Array):null;
function curbSec(e){if(!PARK)return '';const p=PARK[e],sr=PSRC[e],c=CFW[e];
  const SRC={1:'נגזר מהשכבות העירוניות',2:'נמדד בתצלום האוויר העירוני 2023',3:'הערכה'};
  const pv=p===255?'לא הוערך (כביש ראשי)':({0:'אין',1:'בצד אחד',2:'בשני הצדדים',3:'יש, לא ידוע באיזה צד'})[p]+(SRC[sr]?' <small>· '+SRC[sr]+'</small>':'');
  const rows=[['חניה ברחוב',pv]];if(p>=1&&p<=3&&PNET[e]<=100)rows.push(['אורך חניה בבלוק','כ-'+PNET[e]+'% <small>· הערכה, בלי 12 מ׳ ליד כל צומת</small>']);
  if(c>0){const fr=CFREE[e]<255?' · '+(CFREE[e]/10).toFixed(1)+' מ׳ פנויים':'';rows.push(['רכיבה נגד הכיוון',({1:'אפשרית',2:'גבולית',3:'צר מדי',4:'לא ידוע, לא נמדד'})[c]+fr]);}
  return '<section>'+lbl('חניה ורוחב','רחוב בלי שביל')+kv(rows)+(c>0?'<p class="note">רכיבה נגד הכיוון ברחוב חד-סטרי: 3 מ׳ פנויים בין המכוניות החונות מספיקים, 2.6 מ׳ הוא המינימום החריג (התקן הבלגי, 1998). בבדיקה בתצלום האוויר: חניה בצד אחד משאירה 4–5.5 מ׳, חניה משני הצדדים 2.4–3.5 מ׳.</p>':'')+'</section>';}
function segmentCard(e){const a=E[2*e],b=E[2*e+1],n=a,x=EMX[e],y=EMY[e];const nm=streetName(e);const h=HOODS[EHOOD[e]];
  const whole=EROAD[e]>=0||goodName(SNAMES[ES[e]]);S.ent={t:'seg',e};bump();
  const sub='מקטע אחד ברחוב'+(h?' · '+esc(h.name):''),up=whole?'<button type="button" class="backnw seg-up" id="seg-road">לכרטיס הרחוב כולו ←</button>':'';
  const btns='<div class="btns"><button class="go" id="seg-iso" data-tip="צובע את המפה לפי דקות הליכה מהנקודה הזו, ומראה את היעדים הקרובים">מה בהליכה מכאן</button></div>';
  const after=p=>{$('#seg-iso').onclick=()=>setOrigin(x,y,nm);if(whole)$('#seg-road').onclick=()=>openStreetAt(e);};
  if(S.mode==='bus'){const rs=routesAtEdge(e);
    return showCard(head(nm,sub,colRG(SCORE[e]))+'<section>'+up+tiles([[Math.round(EBUSP[e]/2),'אוטובוסים בשעת שיא','נסיעות מתוכננות בשני הכיוונים, ממוצע לשעה בין 7:00 ל-9:00'],[EBL[e]?'יש':'אין','נתיב תחבורה ציבורית','לפי שכבת הנת״צים העירונית'],[nLines(rs),'קווים עוברים כאן','כל קו נספר פעם אחת, בלי קשר לכיוון']])+
      (obOK(e)?kv([['מהירות ממוצעת בפועל (7–9)','<span style="color:'+colSpeed(OBV[e])+'">'+OBV[e]+' קמ״ש</span>'],ob0OK(e)?['מוקדם בבוקר (5–6:30)',OBV0[e]+' קמ״ש']:null,['מהזמן מתחת ל-10 קמ״ש',OBC[e]+'%'],['מעברי אוטובוס שנמדדו',fmt.format(OBN[e])]]):(OB&&EBUSP[e]>0?'<p class="note">אין מספיק מדידות מהירות במקטע הזה.</p>':''))+
      (EBUSP[e]>=120&&!EBL[e]?'<p class="note warn">עוברים כאן '+Math.round(EBUSP[e]/2)+' אוטובוסים בשעת שיא ואין נת״צ לפי השכבה העירונית.</p>':'')+'</section>'+
      (rs.length?'<section>'+lbl('הקווים שעוברים במקטע','לחצו על קו לבודד אותו')+routeList(rs)+'</section>':'')+'<section class="foot">'+btns+src('מקור: GTFS משרד התחבורה (22.12.2026); נת״צים: GIS עיריית תל אביב-יפו; מהירות בפועל: מיקומי אוטובוסים ממאגר Open Bus של הסדנא לידע ציבורי, 14–17.12.2026, כולל עצירות בתחנות וברמזורים.')+'</section>',p=>{after(p);bindRoutes(p,rs);});}
  const sc=LS.score[e],l0=S.lens?LENS[S.lens]:null,F0=NARR.facts([e],null);NARR.lead(F0);const rows=l0?'<p class="lsent">'+mlHTML(NARR.lensLine(F0,l0.k))+'</p>'+lensComps(l0.k).map(c=>compRow(c,CF[c.k][e],compText(c.k,e),false,S.future?CFT[c.k][e]:null)).join(''):'';
  let extra='';
  if(S.mode==='bike'){const bi=bikeAt(x,y,12),ba=bi>=0?BATTR[bi]:null;extra='<section>'+lbl('שביל אופניים')+(ba?kv([['סוג',esc(ba[4]==='BIKE TRAIL'?'שביל':ba[4]||'שביל')+(ba[3]?' · '+esc(ba[3]):'')],['רוחב',ba[0]?ba[0]+' מ׳':'אין נתון'],['כיוון',esc(ba[1]||'אין נתון')],['שנת ביצוע',ba[2]||'אין נתון']]):'<p class="note">אין שביל ברחוב. השביל הקרוב: '+NBIKE[n]+' מ׳.</p>')+'</section>';}
  if(S.mode==='car')extra='<section>'+lbl('רכב וחניה')+kv([['רעש תנועה על המדרכה',LRI(ENDB[e]+' dB')],['תנועה',vehTxt(e)],['חניה ציבורית עד 400 מ׳',nice((NPSP[a]+NPSP[b])/2)+' מקומות*'],['חניונים פתוחים עד 200 מ׳',nice(Math.round((NSURF[a]+NSURF[b])*5/100)*100)+' מ״ר']])+'<p class="note">* בחניוני אחוזות החוף ובחניונים מורשים שציינו קיבולת. חניה ברחוב לא נכללת.</p></section>';
  if((S.mode==='bike'||S.lens==='bike')&&!EBK[e])extra+=curbSec(e);
  if(S.mode==='walk'&&!S.access&&!S.wnet){const d=S.svc==='basket'?BASKET:D[S.svc];extra='<section>'+lbl('זמן הליכה',S.svc==='basket'?'לכל 7 הצרכים':CAT[S.svc].label)+kv([[S.svc==='basket'?'עד שכל הצרכים בהישג יד':'ל'+CAT[S.svc].one,fmtMin((d[a]+d[b])/160)]])+'</section>';}
  if(S.mode==='build'){const q=buildNear(x,y,100);extra='<section>'+lbl('בנייה ותכנון','עד 100 מ׳ מהמקטע')+kv([['אתרי בנייה',q.c],['בקשות והיתרים',q.p],['יחידות דיור בבקשות',nice(q.u)]])+'</section>';}
  if(S.mode==='rail'){const d=S.future?D.rail_future:D.rail_now;extra='<section>'+lbl('מסילה','תחנה קרובה')+kv([['הליכה לתחנת רכבת או רק״ל',fmtMin((d[a]+d[b])/160)]])+'</section>';}
  {const nb=S.showNbr&&(S.mode==='bike'||S.lens==='bike')?NBCAND.findIndex(k=>k.ed.includes(e)):-1,nw=S.showNwk&&S.lens==='walk'?NWCAND.findIndex(k=>k.ed.includes(e)):-1,bc=S.showCand&&(S.mode==='bike'||S.lens==='bike')?BCAND.findIndex(k=>k.ed.includes(e)):-1;
   if(nb>=0||nw>=0||bc>=0)extra='<section>'+lbl('המקטע הזה בהצעה','לחצו לפרטים')+'<div class="srank">'+(bc>=0?'<button data-bcand="'+bc+'"><i class="rk" style="background:'+CAND_COL+'">'+(bc+1)+'</i><span>חוליה חסרה: '+esc(linkName(BCAND[bc].n))+'</span><b class="num">'+fmtM(BCAND[bc].gain)+'</b></button>':'')+(nb>=0?candRows(NBCAND,[nb],'nb','bike'):'')+(nw>=0?candRows(NWCAND,[nw],'nw','walk'):'')+'</div></section>'+extra;}
  if(S.mode==='shade')extra='<section>'+kv([['צל עצים',SH[e]+'% מהמקטע'],['עצים עירוניים עד 15 מ׳',ETREES[e]]])+'</section>';
  const lead=['bike','car','shade','walk','rail','build'].includes(S.mode)||S.showNbr&&S.lens==='bike'||S.showNwk&&S.lens==='walk';
  showCard(head(nm,sub,colRG(sc))+(up?'<section class="tight">'+up+'</section>':'')+(lead?extra:'')+'<section>'+verdict(k=>LS[k][e],sc)+scoreStrip({tot:sc,tot0:S.future?LST.score[e]:null,val:k=>LS[k][e],val0:S.future?k=>LST[k][e]:null,ref:k=>CITY.lens[k],city:CITY.lens.score})+'<div class="crs">'+rows+'</div>'+(S.lens==='walk'||!S.lens?crashLine([e]):'')+'</section>'+(lead?'':extra)+
    '<section class="foot">'+btns+src('מקורות: GIS עיריית תל אביב-יפו (רחובות, עסקים, חופות עצים, שבילי אופניים, רחובות הולכי רגל); משרד התחבורה (ספירות תנועה, GTFS); Open Bus; תאונות: הלמ״ס.')+'</section>',p=>{after(p);bindInterventions(p);p.querySelectorAll('.cr.click[data-lens]').forEach(el=>el.onclick=()=>{setLens(el.dataset.lens);segmentCard(e);if($('#panel').dataset.tab==='area')renderPanel();});});}

/* ---------- parking cards ---------- */
function lotCard(i){const o=LOTS[i];S.ent={t:'lot',i};bump();const open=o.k===0;
  showCard(head(open?'חניון לא מקורה':'חניון מקורה או תת-קרקעי',(o.n&&o.n!=='חניון'?esc(o.n)+' · ':'')+'חניון מורשה')+'<section>'+(open&&o.a?'<div class="ax-c in solo">'+(o.a>=PITCH*0.4?ARG.V_.pitches(o.a):ARG.V_.plot(o.a,'#77746c'))+'</div>':'')+tiles([[o.a?nice(o.a):'—','מ״ר שטח המגרש','כפי שנרשם ברישיון העסק. מגרש כדורגל תקני: 105×68 מ׳ = 7,140 מ״ר'],[o.v?nice(o.v):'לא צוין','מקומות חניה','כפי שנרשם ברישוי']])+
    '<p class="note">'+(open?'סוג החניון לפי סעיף 8.6ב בצו רישוי עסקים, שאינו כולל חניונים מקורים או תת-קרקעיים.':'לפי סעיף 8.6ז בצו רישוי עסקים: חניון מקורה או תת-קרקעי.')+'</p></section><section class="foot">'+svLink(o.x,o.y)+src('מקור: שכבת החניונים הציבוריים המורשים, עיריית תל אביב-יפו.')+'</section>');}
function ahzCard(i){const o=AHZ[i];S.ent={t:'ahz',i};bump();showCard(head('חניון '+o.n,esc(o.a))+'<section>'+tiles([[o.v?nice(o.v):'—','מקומות חניה']])+'<p class="note">'+esc(o.t||'')+'</p></section><section class="foot">'+svLink(o.x,o.y)+src('מקור: שכבת חניוני הלילה לתושבים, עיריית תל אביב-יפו.')+'</section>');}
/* ---------- accessibility cards ---------- */
function toiletCard(i){const o=ACC.toilets[i];showCard(head('שירותים ציבוריים',esc(o.m||''))+'<section>'+tiles([[o.d,'תאי נכים'],[o.t?esc(o.t):'—','נגישות לפי השכבה']])+(o.h?kv([['שעות פתיחה',esc(o.h)]]):'')+'</section><section class="foot">'+svLink(o.x,o.y)+src('מקור: שכבת מתקני השירותים הציבוריים, עיריית תל אביב-יפו.')+'</section>');}
function simpleCard(t,sub,col,x,y,source){showCard(head(t,sub)+'<section class="foot">'+svLink(x,y)+src(source)+'</section>');}
/* ---------- project cards ---------- */
function constrCard(i){const o=CONSTR[i];S.ent={t:'constr',i};bump();
  showCard(head('אתר בנייה פעיל',o.use?esc(o.use):'')+'<section>'+tiles([[o.units!=null?o.units:'—','יח״ד מבוקשות'],[o.fl!=null?o.fl:'—','קומות מגורים'],[o.park!=null?o.park:'—','מקומות חניה מבוקשים']])+kv([['שלב הבנייה',esc(o.st||'אין נתון')],['סוג הבקשה',esc(o.typ||'—')],['תחילת עבודות',o.start||'אין נתון'],['תיק',esc(o.tik)]])+'</section><section class="foot">'+svLink(o.x,o.y)+src('מקור: שכבת אתרי הבנייה, עיריית תל אביב-יפו. יח״ד, קומות וחניה כפי שנרשמו בתיאור הבקשה.')+'</section>');}
function permitCard(i){const r=PERM.rows[i];S.ent={t:'permits',i};bump();const url=Array.isArray(r[9])?PERM.url.replace('{0}',r[9][0]).replace('{1}',r[9][1]):r[9];
  showCard(head(r[5]||'בקשה להיתר בנייה','<span class="chip2" style="background:'+PSTG_COL[r[2]]+'">'+PERM.stages[r[2]]+'</span>')+'<section>'+tiles([[r[3]||'—','יחידות דיור'],[r[6]||'—','הוגשה'],[r[7]||'—','היתר']])+kv([['סוג',esc(r[4]||'—')],['תמ״א 38',r[8]?'כן':'לא']])+
    (url?'<p><a class="ext" href="'+esc(url)+'" target="_blank" rel="noopener">הדמיות בארכיון הבנייה העירוני ↗</a></p>':'')+'</section><section class="foot">'+src('מקור: שכבת בקשות והיתרי בנייה, עיריית תל אביב-יפו.')+'</section>');}
function tabaCard(i){const t=TABA[i];S.ent={t:'taba',i};bump();
  showCard(head(t.n||'תכנית','תכנית '+esc(t.id)+' · בהליך תכנון')+'<section>'+tiles([[nice(t.area/1000),'דונם'],[t.aff||'—','יח״ד בהישג יד'],[t.dep||'—','הפקדה']])+kv([['שלב',esc(t.st)],['שינוי סטטוס אחרון',t.chg||'—'],['התחדשות עירונית',t.renew?'כן':'לא צוין']])+
    (t.url?'<p><a class="ext" href="'+esc(t.url)+'" target="_blank" rel="noopener">מסמכי התכנית ↗</a></p>':'')+'</section><section class="foot">'+src('מקור: שכבת תוכניות בניין עיר, עיריית תל אביב-יפו (סטטוס "בתכנון").')+'</section>');}
function affCard(i){const o=AFF[i];showCard(head(o.n,esc(o.a))+'<section>'+tiles([[o.u,'יח״ד בהישג יד'],[esc(o.st),'סטטוס']])+'</section><section class="foot">'+src('מקור: שכבת פרויקטי דיור בהישג יד, עיריית תל אביב-יפו.')+'</section>');}

/* ---------- destination card: every mode, parking as space ---------- */
function destCard(i){const o=DEST[i];S.dest=i;S.ent={t:'dest',i};bump();const nn=nearestNode(o.x,o.y,400);if(!nn)return;
  const dist=dijkstra([nn.n],[nn.d],4000);const cat=catchment(dist);let b15=0;for(let j=0;j<NA;j++){if((dist[ANODE[j]]+AOFF[j])<=3750)b15+=APOP[j];}
  const bus=stopsWithin(dist,500),rail=stationsWithin(dist,10,null);const n=nn.n;
  let openA=0,openN=0,covN=0,sp=0,ah=0,ahN=0;for(const q of LOTS){if(Math.hypot(q.x-o.x,q.y-o.y)>400)continue;if(q.k===0){openA+=q.a;openN++;}else covN++;sp+=q.v;}
  for(const q of AHZ){if(Math.hypot(q.x-o.x,q.y-o.y)<=400){ah+=q.v||0;ahN++;}}
  const hd=hoodAt(o.x,o.y);
  const openL=LOTS.filter(q=>q.k===0&&Math.hypot(q.x-o.x,q.y-o.y)<=400);
  showCard(head(o.n,DICON[DCAT[i]].l+(hd?' · '+esc(hd.name):''))+placeLead({kind:'place',lbl:DICON[DCAT[i]].l,a:0,n:o.n},o.x,o.y,cat,rail)+'<section>'+sitePlan(o.x,o.y,o.n,'#57534e')+'</section>'+
    PCL.html('dst'+i+':'+S.future,PCL.dest(o,{dist,cat,b15:Math.round(b15/1000)*1000,bus,rail,openA,openL,spaces:ah+sp}))+
    '<section class="foot">'+svLink(o.x,o.y)+src('מקורות: שמות מקומות וחניונים: GIS עיריית תל אביב-יפו; תחבורה: GTFS משרד התחבורה; תושבים: אומדן לפי אזורים סטטיסטיים 2022.')+'</section>',
    p=>PCL.bind(p));
  flyTo(o.x,o.y,Math.max(V.s,0.9));}

/* ---------- garden / place: who lives within a short walk ---------- */
/* a few words on a place (a garden, a park, a site): what it is, where, how it meets its neighbourhood, and the one or two
   streets around it that stand out for better or worse. No figures; the tiles below carry them (Ido, 23.12.2026) */
function placeLead(m,x,y,cat,st){if(!m)return '';const h=hoodAt(x,y),A=m.a||0,R=Math.max(140,Math.sqrt(A)/2+90),by=new Map();
  for(let e=0;e<M;e++){const dx=EMX[e]-x,dy=EMY[e]-y;if(Math.abs(dx)>R||Math.abs(dy)>R||Math.hypot(dx,dy)>R)continue;const k=ES[e];if(!SNAMES[k])continue;
    const o=by.get(k)||{k,ed:[],L:0,veh:0,xg:0,act:0,ped:0,sx:0,sy:0};o.ed.push(e);const w=EW[e];o.L+=w;o.veh+=(EPED[e]===1?0:EVEH[e]*100)*w;o.xg+=CF.xing[e]*w;o.act+=LACT[e]/10*w;o.ped+=(EPED[e]===1?1:0)*w;o.sx+=dx*w;o.sy+=dy*w;by.set(k,o);}
  const S0=[...by.values()].filter(o=>o.L>=60).map(o=>({...o,veh:o.veh/o.L,xg:o.xg/o.L,act:o.act/o.L,ped:o.ped/o.L,ax:o.sx/o.L,ay:o.sy/o.L}));
  const dirW=o=>Math.abs(o.ax)>Math.abs(o.ay)?(o.ax>0?'ממזרח':'ממערב'):(o.ay>0?'מצפון':'מדרום');const sl=o=>ML(SNAMES[o.k],{ed:o.ed});
  const T=m.t&&m.t!=='גן'&&m.t!=='גינה'?m.t:'';const what=m.kind==='garden'?(T?(A>=30000?T+' גדולה':T):A>=30000?'פארק גדול':A>=8000?'גן ציבורי גדול':A&&A<2000?'גינה קטנה':'גן שכונתי'):(m.lbl||'מקום');
  const inName=h&&m.n&&(h.name.includes(m.n)||m.n.includes(h.name));
  const out=[what+(h&&!inName?' ב'+(/^(שכונת|נווה|נוה|קרית|קריית|רמת|כפר|גבעת|יד|תל|הדר|צפון|דרום|לב|יפו)/.test(h.name)?'':'שכונת ')+NARR.hoodLink(h.name):'')+'.'];
  const bad=S0.filter(o=>o.veh>=15000&&o.xg<0.45).sort((a,b)=>b.veh-a.veh)[0];
  const good=S0.filter(o=>o.act>=10||o.ped>=0.5&&o.act>=4).sort((a,b)=>b.act-a.act)[0];
  if(bad)out.push('כדי להגיע '+dirW(bad)+' צריך לחצות את '+sl(bad)+', כביש עמוס שקשה לחצות.');
  if(good&&(!bad||good.k!==bad.k))out.push((good.ped>=0.5?sl(good)+', בלי מכוניות ועם עסקים, נמצא ממש ליד.':sl(good)+' '+dirW(good)+' הוא רחוב חי, עם עסקים פתוחים לרחוב.'));
  const s0=st&&st[0];if(s0&&s0.t<=6){const l=P.rail_future.l[s0.i],fut=l==='סגול'||l==='ירוק';if(!fut||S.future)out.push('תחנת '+P.rail_future.n[s0.i]+(l==='rail'?' של רכבת ישראל':' של הקו ה'+l)+' במרחק הליכה קצר.');}
  if(cat.p5<1500&&m.kind==='garden'&&A<100000)out.push('מעט תושבים גרים במרחק חמש דקות הליכה ממנו.');
  else if(cat.p5>=7000)out.push('הרבה תושבים גרים במרחק הליכה של כמה דקות.');
  if(out.length<2)return '';
  return '<section><p class="pl-lead">'+mlHTML(out.join(' '))+'</p></section>';}
function walkPlaceCard(title,sub,col,x,y,extraTiles,source,meta){const nn=nearestNode(x,y,400);if(!nn)return;const dist=dijkstra([nn.n],[nn.d],1600);const cat=catchment(dist);
  const st=stationsWithin(dist,15,null);const bus=stopsWithin(dist,300);
  const rail=st.filter(q=>q.t<=10);
  showCard(head(title,sub)+placeLead(meta,x,y,cat,st)+'<section>'+sitePlan(x,y,title,col)+'</section>'+(extraTiles?'<section>'+tiles(extraTiles)+'</section>':'')+
    PCL.html('pl'+title+':'+S.future,PCL.garden({x,y,a:meta&&meta.a||0,i:meta&&meta.gi!=null?meta.gi:-1,acc:meta&&meta.acc},{dist,cat,rail,bus}))+
    '<section class="foot">'+svLink(x,y)+src(source)+'</section>',p=>PCL.bind(p));}
function gardenCard(i){const g=GARDENS[i];S.ent={t:'garden',i};bump();
  if(g.muza){walkPlaceCard(g.n,esc(g.t)+' · '+esc(g.hrs),'#2f7d4f',g.x,g.y,g.tiles,g.src,{kind:'site',lbl:g.t||'אתר',a:0});return;}
  walkPlaceCard(g.n,esc(g.t),'#2f7d4f',g.x,g.y,null,'מקור: שכבת השטחים הירוקים והגנים הציבוריים, עיריית תל אביב-יפו; תושבים: אומדן לפי אזורים סטטיסטיים 2022.',{kind:'garden',a:g.a,t:g.t,n:g.n,gi:i,acc:g.acc});}
function placeCard(i){const o=PLACES[i];S.ent={t:'place',i};bump();walkPlaceCard(o.n,DICON[o.c].l,'#57534e',o.x,o.y,null,'מקור: שכבת שמות המקומות, עיריית תל אביב-יפו; תושבים: אומדן לפי אזורים סטטיסטיים 2022.',{kind:'place',lbl:DICON[o.c].l,a:0});}
function openEntity(hit){const{t,i}=hit;hideTip();
  if(t==='cluster'){flyTo(hit.c.x,hit.c.y,Math.min(8,Math.max(V.s*2.4,0.55)));return;}
  if(t==='hood')return pickHood(i);
  S.ent={t,i};
  if(t==='fix')return fixCard(i);
  if(t==='cand')return candCard(i);
  if(t==='bcand')return bikeCandCard(i);
  if(t==='nbcand'||t==='nwcand')return nbrCard(t,i);
  if(t==='bnet')return netCard(t,i);
  if(t==='gate')return gateCard(i);if(t==='gchain')return chainCard(gateKindOn()||'walk',i);
  if(t==='bnw'||t==='wnw')return nwCard(t,i);
  if(t==='fbike')return futBikeCard(i,false);
  if(t==='pbike')return futBikeCard(i,true);
  if(t==='xcand')return crossCard(i);
  if(t==='garden')return gardenCard(i);if(t==='way')return WAYS.card(i);if(t==='place')return placeCard(i);
  if(t==='station')return stationCard(i);if(t==='stop')return stopCard(i);if(t==='lot')return lotCard(i);if(t==='ahz')return ahzCard(i);if(t==='dest')return destCard(i);
  if(t==='constr')return constrCard(i);if(t==='permits')return permitCard(i);if(t==='taba')return tabaCard(i);if(t==='afford')return affCard(i);if(t==='toilet')return toiletCard(i);
  if(t==='play'){const o=ACC.play[i];return simpleCard(o.n||'גן משחקים','גן משחקים המסומן כנגיש','#f59e0b',o.x,o.y,'מקור: שכבת גני המשחקים, עיריית תל אביב-יפו (שדה נגישות).');}
  if(t==='apark'){const o=ACC.parks[i];return simpleCard(o.n||'גינה',(o.a?nice(o.a)+' מ״ר · ':'')+'מסומנת כנגישה','#2f9e5b',o.x,o.y,'מקור: שכבת השטחים הירוקים והגנים הציבוריים, עיריית תל אביב-יפו (שדה נגישות).');}
  if(t==='beach'){const o=ACC.beaches[i];return simpleCard(o.n,esc(o.t),'#0e7490',o.x,o.y,'מקור: שכבת החופים, עיריית תל אביב-יפו.');}
  const s=poiSet(t);simpleCard((s.n&&s.n[i])||PC[t].label,PC[t].label,PC[t].col,s.xy[2*i],s.xy[2*i+1],'מקור: GIS עיריית תל אביב-יפו.');}

/* street profile: build the chainage/bin profile of any street, open and close it */
const SEDGES=new Map();function streetEdges(sid){let a=SEDGES.get(sid);if(!a){const l=[];for(let e=0;e<M;e++)if(ES[e]===sid)l.push(e);a=Int32Array.from(l);SEDGES.set(sid,a);}return a;}
function streetVal(k,ed){
  if(k==='dest')return fmtMin(meanE(ed,e=>LDEST[e]/10))+' בממוצע ל-7 הצרכים';
  if(k==='cross'){let mx=0;for(const e of ed)if(EPED[e]!==1)mx=Math.max(mx,LBLOCK[e]);return mx?'הבלוק הארוך: '+nice(mx)+' מ׳ (הערכה)':'רחוב הולכי רגל';}
  if(k==='front')return (ed.reduce((s,e)=>s+LACT[e]/10*EW[e],0)/ed.reduce((s,e)=>s+EW[e],0)).toFixed(1)+' עסקים פעילים ל-100 מ׳';
  if(k==='shade')return Math.round(meanE(ed,e=>SH[e]))+'% בצל עצים';
  if(k==='path'){const w=shareE(ed,e=>EBK[e]);if(!w)return 'אין שביל';return Math.round(w)+'% עם שביל'+dlt(w,shareE(ed,e=>EBIKE[e]),1,'%')+' · '+Math.round(shareE(ed,e=>EBK[e]&&BDK[e]===2))+'% בשני כיוונים · '+Math.round(shareE(ed,e=>EBK[e]&&BQK[e]>=10))+'% ברמת הכביש';}
  if(k==='street'){const n=shareE(ed,e=>!EBK[e]);if(!n)return 'שביל לכל האורך';return Math.round(n)+'% בלי שביל · '+Math.round(shareE(ed,e=>!EBK[e]&&(ETYPE[e]&8)))+'% חד-סטרי';}
  if(k==='net'||k==='comf'){const v=meanN(ed,e=>CF[k][e]);return v===v?Math.round(v*100)+' מתוך 100':'—';}
  if(k==='freq')return Math.round(shareE(ed,e=>CF.freq[e]>=0.99))+'% עם אוטובוס או רכבת כל 5 דק׳ לכל היותר';
  if(k==='sw'){if(!LSWD)return 'לא נמדד';const v=ed.filter(e=>LSWD[e]<254).map(e=>LSWD[e]).sort((a,b)=>a-b);return v.length?'חציון '+(v[v.length>>1]/10).toFixed(1)+' מ׳ במדרכה הצרה (הערכה)':'רחוב בלי רכב';}
  if(k==='wid'){const v=ed.filter(e=>LCORR[e]>0).map(e=>LCORR[e]).sort((a,b)=>a-b);return v.length?'חציון '+v[v.length>>1]+' מ׳ בין חזיתות הבניינים (הערכה)':'לא נמדד';}
  if(k==='acc'){const A=S.future?FMAJ:LMAJ;return Math.round(shareE(ed,e=>A[e]<=400))+'% עד 400 מ׳ מתחנה מרכזית';}
  if(k==='speed'){const ok=ed.filter(e=>obOK(e));return ok.length>2?Math.round(ok.reduce((a,e)=>a+EW[e],0)/ok.reduce((a,e)=>a+EW[e]/OBV[e],0))+' קמ״ש בפועל בבוקר':'אין מספיק מדידות';}
  if(k==='xing'){const n=ed.filter(e=>EPED[e]!==1);if(!n.length)return 'רחוב בלי רכב';return Math.round(shareE(n,e=>CF.xing[e]<0.3))+'% מהרחוב קשה לחצות (מתחת ל-30)';}
  if(k==='lot')return Math.round(shareE(ed,e=>LLOT[e]>0))+'% מהרחוב לצד חניון לא מקורה';
  if(k==='rapid'){const R=S.future?FRAILM:LRAILM;return Math.round(shareE(ed,e=>R[e]<=500))+'% עד 500 מ׳ מתחנת רכבת או רק״ל';}
  if(k==='pri'){const need=ed.filter(e=>EBUSP[e]/2>=6);if(!need.length)return 'לא נבדק: פחות מ-6 אוטובוסים בשעה';let l=0,t=0;for(const e of need){t+=EW[e];if(EBL[e])l+=EW[e];}return Math.round(l/t*100)+'% נת״צ במקטעים העמוסים';}
  return '';}
function roadBusBins(r){const nb=r.bins.length,peak=new Float32Array(nb),lane=new Uint8Array(nb);
  r.edges.forEach((e,k)=>{const b=roadBin(r,k);peak[b]=Math.max(peak[b],EBUSP[e]/2);if(EBL[e])lane[b]=1;});return{peak,lane};}
/* the drawing in the drawer, never the icon of a button that sits above it */
const illSvg=()=>[...drawerEl.querySelectorAll('svg')].find(v=>!v.closest('button'))||null;
let LASTILL=null;
function openProfile(r,fit){if(S.dview==='walk')setDrawer(false);S.prof=r;S.road=r.i;renderDrawer();LASTILL={r,sv:illSvg()};if(drawerOpen())setDrawer(false);profileCard(r);
  if(fit!==false){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const e of r.edges){x0=Math.min(x0,EMX[e]);x1=Math.max(x1,EMX[e]);y0=Math.min(y0,EMY[e]);y1=Math.max(y1,EMY[e]);}
    setTimeout(()=>{const t=fitBB([x0-120,y0-120,x1+120,y1+120],30);flyTo(t.cx,t.cy,Math.min(t.s,r.i>=0?1.2:Math.max(V.s,0.6)));},40);}dirty=true;}
function openRoad(i){openProfile(ROADS[i]);}
function openStreet(sid,e0){const r=streetProfile(sid,e0);if(r)openProfile(r);}
function setDrawer(on){if(on)renderDrawer();else if(S.dview==='walk')WALK.leave();drawerEl.classList.toggle('on',!!on);const b=$('#card .illthumb');if(b){b.setAttribute('aria-expanded',String(!!on));b.querySelector('.illcap').textContent=on?'האיור פתוח מתחת למפה · לחצו לסגירה':'איור הרחוב · לחצו להגדלה';}if(on)setSheet(0);else if(isMobile()&&SHEET===0&&S.ent)setSheet(1);dirty=true;}
function closeRoad(fromCard){S.road=-1;S.prof=null;S.cfocus=null;S.cursor=null;if(drawerOpen())setDrawer(false);dirty=true;if(!fromCard&&S.ent&&S.ent.t==='road')closeCard();}
/* ---------- the same profile for any named street, built in the browser the way the main axes are built offline:
   the stretch of that name around the clicked segment (fragments up to 350 m apart are joined), chainage along it,
   50 m bins, cross streets and rail stations ---------- */
const PROFC=new Map();
function streetProfile(sid,e0){const all=streetEdges(sid);if(!all.length)return null;
  const ck=PROFC.get(sid);if(ck)for(const r of ck)if(r.edges.includes(e0==null?all[0]:e0))return r;
  // nodes and components of this street's own edges
  const nid=new Map(),nodes=[];const ni=n=>{let k=nid.get(n);if(k==null){k=nodes.length;nid.set(n,k);nodes.push(n);}return k;};
  const par=[];const find=a=>{while(par[a]!==a){par[a]=par[par[a]];a=par[a];}return a;};
  for(const e of all){const a=ni(E[2*e]),b=ni(E[2*e+1]);while(par.length<nodes.length)par.push(par.length);const ra=find(a),rb=find(b);if(ra!==rb)par[ra]=rb;}
  const comp=new Map();for(const e of all){const c=find(nid.get(E[2*e]));if(!comp.has(c))comp.set(c,{ed:[],len:0,nd:new Set()});const q=comp.get(c);q.ed.push(e);q.len+=EW[e];q.nd.add(nid.get(E[2*e]));q.nd.add(nid.get(E[2*e+1]));}
  const start=find(nid.get(E[2*(e0==null?all[0]:e0)]));const keep=new Set([start]),bridges=[];const nx=k=>NXY[2*nodes[k]],ny=k=>NXY[2*nodes[k]+1];
  for(let changed=true;changed;){changed=false;let best=null;
    for(const[c,q] of comp){if(keep.has(c)||q.len<30)continue;for(const kc of keep)for(const a of comp.get(kc).nd)for(const b of q.nd){const d=Math.hypot(nx(a)-nx(b),ny(a)-ny(b));if(d<=350&&(!best||d<best.d))best={c,a,b,d};}}
    if(best){keep.add(best.c);bridges.push(best);changed=true;}}
  const ed=[];for(const c of keep)ed.push(...comp.get(c).ed);
  // chainage: shortest path along the street (double sweep for the two ends)
  const nn=nodes.length,adjL=Array.from({length:nn},()=>[]);for(const e of ed){const a=nid.get(E[2*e]),b=nid.get(E[2*e+1]);adjL[a].push([b,EW[e]]);adjL[b].push([a,EW[e]]);}
  for(const br of bridges){adjL[br.a].push([br.b,br.d]);adjL[br.b].push([br.a,br.d]);}
  const sp=src=>{const d=new Float64Array(nn).fill(Infinity),done=new Uint8Array(nn);d[src]=0;for(;;){let u=-1,bd=Infinity;for(let i=0;i<nn;i++)if(!done[i]&&d[i]<bd){bd=d[i];u=i;}if(u<0)break;done[u]=1;for(const[v,w] of adjL[u])if(d[u]+w<d[v])d[v]=d[u]+w;}return d;};
  const far=d=>{let k=-1,m=-1;for(let i=0;i<nn;i++)if(isFinite(d[i])&&d[i]>m){m=d[i];k=i;}return k;};
  const n0=nid.get(E[2*ed[0]]);let a_=far(sp(n0)),da=sp(a_),b_=far(da);
  let ax=nx(a_),ay=ny(a_),bx=nx(b_),by=ny(b_);const vert=Math.abs(by-ay)>=Math.abs(bx-ax);
  if((vert&&by<ay)||(!vert&&bx<ax)){[a_,b_]=[b_,a_];da=sp(a_);[ax,ay,bx,by]=[bx,by,ax,ay];}
  const pos=new Uint16Array(ed.length);let len=0;ed.forEach((e,j)=>{const p=(da[nid.get(E[2*e])]+da[nid.get(E[2*e+1])])/2;pos[j]=Math.round(isFinite(p)?p:0);len=Math.max(len,pos[j]);});
  // 50 m bins: [pos, node, shade %, businesses within 40 m, trees, bike, noise class, bus stops within 40 m]
  const nb=Math.floor(len/50)+1,bins=new Array(nb).fill(null),be=Array.from({length:nb},()=>[]);ed.forEach((e,j)=>be[Math.min(nb-1,Math.floor(pos[j]/50))].push(e));
  for(let k=0;k<nb;k++){const ee=be[k];if(!ee.length)continue;let cx=0,cy=0,wl=0,sh=0,act=0,tr=0,bk=0,no=0;
    for(const e of ee){cx+=EMX[e];cy+=EMY[e];wl+=EW[e];sh+=SH[e]*EW[e];act=Math.max(act,EACT40[e]);tr+=ETREES[e];bk=Math.max(bk,EBIKE[e]);no=Math.max(no,ENOISE[e]);}
    cx/=ee.length;cy/=ee.length;let node=E[2*ee[0]],bd=Infinity;for(const e of ee)for(const n of [E[2*e],E[2*e+1]]){const d=Math.hypot(NXY[2*n]-cx,NXY[2*n+1]-cy);if(d<bd){bd=d;node=n;}}
    let nbus=0;for(let i=0;i<NSTOP;i++)if(Math.abs(BUSSTOPS.xy[2*i]-cx)<40&&Math.abs(BUSSTOPS.xy[2*i+1]-cy)<40&&Math.hypot(BUSSTOPS.xy[2*i]-cx,BUSSTOPS.xy[2*i+1]-cy)<=40)nbus++;
    bins[k]=[k*50,node,Math.round(sh/wl),act,tr,bk,no,nbus];}
  // cross streets
  const kn=new Set();for(const e of ed){kn.add(E[2*e]);kn.add(E[2*e+1]);}const inc=new Map();
  for(const n of kn)for(let q=off[n];q<off[n+1];q++){const e=ade[q],s2=ES[e];if(s2===sid||SLEN[s2]<=200||!goodName(SNAMES[s2]))continue;if(!inc.has(s2))inc.set(s2,new Set());inc.get(s2).add(n);}
  const xs=[];for(const[s2,nds] of inc){let q=0;for(const n of nds)q+=da[nid.get(n)];xs.push([Math.round(q/nds.size),SNAMES[s2],SLEN[s2]]);}
  xs.sort((p,q)=>q[2]-p[2]);const gap=clamp(len/8,60,260),chosen=[];for(const r of xs)if(chosen.every(c=>Math.abs(r[0]-c[0])>gap))chosen.push(r);chosen.sort((p,q)=>p[0]-q[0]);
  // rail stations within 180 m
  const st=[],SP=P.rail_future;for(let i=0;i<SP.n.length;i++){let bd=Infinity,bj=-1;ed.forEach((e,j)=>{const d=Math.hypot(EMX[e]-SP.xy[2*i],EMY[e]-SP.xy[2*i+1]);if(d<bd){bd=d;bj=j;}});if(bd<180)st.push([pos[bj],SP.n[i],SP.l[i]]);}st.sort((p,q)=>p[0]-q[0]);
  const hc=new Map();for(const e of ed){const h=EHOOD[e];if(h<255)hc.set(h,(hc.get(h)||0)+EW[e]);}
  const r={i:-1,sid,name:protoDisp(sid),raw:SNAMES[sid],len:Math.max(len,1),dir:vert?'ns':'we',bins,xs:chosen.map(c=>[c[0],c[1]]),st,hoods:[...hc.entries()].sort((p,q)=>q[1]-p[1]).slice(0,4).map(([h])=>HOODS[h].name),edges:Int32Array.from(ed),pos,link:new Int32Array(0)};
  if(!PROFC.has(sid))PROFC.set(sid,[]);PROFC.get(sid).push(r);return r;}
/* per 50 m stretch of the open street, from its edges: bike path share and best quality, car-free share, one-way share */
function binAgg(r){if(r._agg)return r._agg;const nb=r.bins.length,a=Array.from({length:nb},()=>({w:0,bike:0,q:0,ped:0,ow:0,two:0}));
  r.edges.forEach((e,j)=>{const k=roadBin(r,j),o=a[k];o.w+=EW[e];if(EBK[e]){o.bike+=EW[e];o.q=Math.max(o.q,BQK[e]);if(BDK[e]===2)o.two+=EW[e];if(S.future&&FYEAR[e]&&!EBIKE[e])o.nw=Math.max(o.nw||0,FYEAR[e]);}if(EPED[e]===1)o.ped+=EW[e];if(ETYPE[e]&8)o.ow+=EW[e];});
  return r._agg=a.map(o=>o.w?{bike:o.bike/o.w>0.4,q:o.q,two:o.two>o.bike/2,ped:o.ped/o.w>0.5,ow:o.ow/o.w>0.5,nw:o.nw||0}:null);}

/* drawer: the profile drawer under the map (illustration or charts) */
const drawerEl=$('#drawer');const drawerOpen=()=>drawerEl.classList.contains('on');const drawerH=()=>drawerEl.offsetHeight||260;
function renderDrawer(){const r=S.prof;if(!r)return;if(S.dview==='walk'){WALK.render();return;}if(drawerEl.classList.contains('wk-on')){const v=S.dview;WALK.leave();S.dview=v;}const w=Math.max(320,mapEl.clientWidth),LW=106,R=14,iw=w-LW-R-14;const bins=r.bins;const nb=bins.length;
  const X=pos=>w-LW-((pos+25)/Math.max(r.len,50))*iw;const bw=Math.max(1,iw/nb-1);
  const rows=[['הצטלבויות',34],['צל',28],['עסקים פעילים',28],['אוטובוסים בשיא',28],['נת״צ',8],['שביל אופניים',8]].concat(S.future||binRail(r).some(Boolean)?[['רק״ל',8]]:[]).concat([['ללא רכב',8],['חד-סטרי',8],['רעש',8],['סל יומי',26]]);const BB=roadBusBins(r);const mBus=Math.max(30,...BB.peak);let y=6;const Y={};rows.forEach(([n,h])=>{Y[n]=[y,h];y+=h+6;});const H2=y+6;
  const mAct=Math.max(5,...bins.filter(Boolean).map(b=>b[3]));
  const HH=S.dview!=='chart'?illHeight(r):H2;let s='<svg viewBox="0 0 '+w+' '+HH+'" style="height:'+HH+'px;direction:ltr" id="dsvg">';
  if(S.dview!=='chart')s+=illBody(r,w,LW,iw,X,HH,BB);else{
  rows.forEach(([n,h])=>{s+='<text x="'+(w-8)+'" y="'+(Y[n][0]+h/2+4)+'" font-size="12" fill="#44423d" text-anchor="end" font-weight="600">'+n+'</text>';if(n!=='הצטלבויות')s+='<line x1="'+(w-LW-iw)+'" x2="'+(w-LW)+'" y1="'+(Y[n][0]+h)+'" y2="'+(Y[n][0]+h)+'" stroke="#ebe9e4"/>';});
  const[cy]=Y['הצטלבויות'];
  {let lastX=1e9;[...r.xs].sort((a,b)=>X(b[0])-X(a[0])).forEach(([p,nm])=>{const x=X(p);s+='<line x1="'+x+'" x2="'+x+'" y1="'+(cy+16)+'" y2="'+(H2-4)+'" stroke="#d8d4cb" stroke-dasharray="2 3"/>';const tw=nm.length*6.6+8;if(lastX-x<tw)return;lastX=x;s+='<text x="'+x+'" y="'+(cy+12)+'" font-size="12" fill="#44423d" text-anchor="middle">'+esc(nm)+'</text>';});}
  r.st.forEach(([p,nm,l])=>{const x=X(p),col=LINECOL[l]||'#121212';const fut=l==='סגול'||l==='ירוק';s+='<circle cx="'+x+'" cy="'+(cy+26)+'" r="5" fill="'+(fut?'#fff':col)+'" stroke="'+col+'" stroke-width="2"/>';});
  const[sy0,sh]=Y['צל'];bins.forEach(b=>{if(!b)return;s+='<rect x="'+(X(b[0])-bw/2)+'" y="'+(sy0+sh-b[2]/100*sh)+'" width="'+bw+'" height="'+(b[2]/100*sh)+'" fill="'+colShade(b[2])+'"/>';});
  const[ay,ah]=Y['עסקים פעילים'];bins.forEach(b=>{if(!b)return;const hh=b[3]/mAct*ah;s+='<rect x="'+(X(b[0])-bw/2)+'" y="'+(ay+ah-hh)+'" width="'+bw+'" height="'+hh+'" fill="#44423d"/>';});
  const AG=binAgg(r);const[by,bh]=Y['שביל אופניים'];bins.forEach((b,k)=>{const g=AG[k];if(!b||!g||!g.bike)return;s+='<rect x="'+(X(b[0])-bw/2-.5)+'" y="'+by+'" width="'+(bw+1)+'" height="'+bh+'" fill="'+(g.q>=10?'#3fa664':g.q>=7?'#8cc79f':'#cfe3c3')+'"/>';});
  if(Y['רק״ל']){const RR=binRail(r);const[ry,rh]=Y['רק״ל'];bins.forEach((b,k)=>{const g=RR[k];if(!b||!g)return;s+='<rect x="'+(X(b[0])-bw/2-.5)+'" y="'+ry+'" width="'+(bw+1)+'" height="'+rh+'" fill="'+LINECOL[g.l]+'"'+(g.surf?'':' fill-opacity=".35"')+'/>';});}
  const[py,ph]=Y['ללא רכב'];bins.forEach((b,k)=>{const g=AG[k];if(!b||!g||!g.ped)return;s+='<rect x="'+(X(b[0])-bw/2-.5)+'" y="'+py+'" width="'+(bw+1)+'" height="'+ph+'" fill="#1f8a4c"/>';});
  const[oy,oh]=Y['חד-סטרי'];bins.forEach((b,k)=>{const g=AG[k];if(!b||!g||!g.ow||g.ped)return;s+='<rect x="'+(X(b[0])-bw/2-.5)+'" y="'+oy+'" width="'+(bw+1)+'" height="'+oh+'" fill="#8a8478"/>';});
  const[uy,uh]=Y['אוטובוסים בשיא'];bins.forEach((b,k)=>{if(!b||!BB.peak[k])return;const hh=BB.peak[k]/mBus*uh;s+='<rect x="'+(X(b[0])-bw/2)+'" y="'+(uy+uh-hh)+'" width="'+bw+'" height="'+hh+'" fill="#77746c"/>';});s+='<text x="'+(w-LW-iw+2)+'" y="'+(uy+10)+'" font-size="12" fill="#77746c" text-anchor="start">'+Math.round(mBus)+'/ש׳</text>';
  const[ly2,lh2]=Y['נת״צ'];bins.forEach((b,k)=>{if(!b||!BB.lane[k])return;s+='<rect x="'+(X(b[0])-bw/2-.5)+'" y="'+ly2+'" width="'+(bw+1)+'" height="'+lh2+'" fill="'+TOK.ill.yel+'"/>';});
  const[ny,nh]=Y['רעש'];bins.forEach(b=>{if(!b)return;s+='<rect x="'+(X(b[0])-bw/2-.5)+'" y="'+ny+'" width="'+(bw+1)+'" height="'+nh+'" fill="'+NCOL[b[6]]+'"/>';});
  const[ky,kh]=Y['סל יומי'];bins.forEach(b=>{if(!b)return;const v=Math.min(20,BASKET[b[1]]/80);s+='<circle cx="'+X(b[0])+'" cy="'+(ky+kh-v/20*kh)+'" r="2.4" fill="'+colMin(v)+'"/>';});
  const ends=r.dir==='ns'?['דרום','צפון']:['מערב','מזרח'];
  s+='<text x="'+(w-LW)+'" y="'+(H2-1)+'" font-size="12" fill="#77746c" text-anchor="start">'+ends[0]+' ←</text><text x="'+(w-LW-iw)+'" y="'+(H2-1)+'" font-size="12" fill="#77746c" text-anchor="start">← '+ends[1]+'</text>';
  }
  s+='<line id="dcur" x1="0" x2="0" y1="0" y2="'+HH+'" stroke="#d4220f" stroke-width="1.5" visibility="hidden"/></svg>';
  drawerEl.innerHTML='<div class="dh"><div><h4>'+esc(r.name)+'</h4><small class="num">'+(r.len/1000).toFixed(r.len<1000?2:1)+' ק״מ'+(S.future?' · <b class="futtag">2031</b>':'')+' · צל '+Math.round(meanE(r.edges,e=>SH[e]))+'% · שביל אופניים ב-'+Math.round(shareE(r.edges,e=>EBK[e]))+'% מהאורך'+dlt(shareE(r.edges,e=>EBK[e]),shareE(r.edges,e=>EBIKE[e]),1,'%')+' · עד '+Math.round(Math.max(0,...BB.peak))+' אוטובוסים בשעת שיא</small></div><div style="display:flex;gap:8px;align-items:center"><small id="dval" style="min-width:180px;text-align:left"></small><div class="seg2" role="group" aria-label="סוג התצוגה"><button data-v="chart" aria-pressed="'+(S.dview==='chart')+'" data-tip="כל נתון בשורה משלו, לאורך הרחוב">גרפים</button><button data-v="ill" aria-pressed="'+(S.dview!=='chart')+'" data-tip="מבט מלמעלה על הרחוב כולו: עצים, שטחים ירוקים, שביל אופניים, נת״צ ואוטובוסים">איור</button><button data-v="walk" aria-pressed="false" data-tip="חתך הרחוב בגובה העיניים, בלוק אחרי בלוק">הליכה</button></div><button class="x" id="d-x" aria-label="סגירת הפרופיל">×</button></div></div>'+s+(w<700&&S.dview!=='chart'?'<p class="src ill-src">איור סכמטי. עצים, ירוק, שבילים, רמזורים, תחנות וכיכרות במקומם לפי השכבות העירוניות. מספר הנתיבים משוער: אין שכבה פתוחה שלהם.</p>':'');
  $('#d-x').onclick=()=>setDrawer(false);drawerEl.querySelectorAll('.seg2 button').forEach(b=>b.onclick=()=>{if(b.dataset.v==='walk'){WALK.open(r);return;}S.dview=b.dataset.v;renderDrawer();});
  const svg=$('#dsvg');svg.addEventListener('pointermove',ev=>{const rc=svg.getBoundingClientRect();const x=(ev.clientX-rc.left)/rc.width*w;let best=null,bd=1e9;bins.forEach(b=>{if(!b)return;const d=Math.abs(X(b[0])-x);if(d<bd){bd=d;best=b;}});if(!best)return;
    const cur=$('#dcur');cur.setAttribute('x1',X(best[0]));cur.setAttribute('x2',X(best[0]));cur.setAttribute('visibility','visible');S.cursor=best[1];dirty=true;
    const kk=bins.indexOf(best);const PL=pointLens(r)[kk],P0=S.future?pointLens(r,true)[kk]:null;$('#dval').innerHTML=(PL?'<span class="ptsc">'+[['score','ציון כאן'],['walk','הליכה'],['bike','אופניים'],['transit','תח״צ']].map(([k,l])=>'<span><i style="background:'+colRG(PL[k])+';color:'+(PL[k]>0.3&&PL[k]<0.75?'#121212':'#fff')+'">'+Math.round(PL[k]*100)+'</i>'+l+(P0?dlt(PL[k],P0[k]):'')+'</span>').join('')+'</span>':'')+'<b>'+(best[0]/1000).toFixed(2)+' ק״מ</b> · צל '+best[2]+'% · '+best[3]+' עסקים · '+Math.round(BB.peak[kk])+' אוטובוסים/ש׳'+(BB.lane[kk]?' (נת״צ)':'');});
  svg.addEventListener('pointerleave',()=>{S.cursor=null;$('#dcur').setAttribute('visibility','hidden');$('#dval').textContent='';dirty=true;});}
/* the lens scores of each 50 m stretch of the open street, for the point under the cursor */
function pointLens(r,today){const key=today?'_pl0':'_pl',SRC=today?LST:LS;if(r[key])return r[key];const nb=r.bins.length,acc=Array.from({length:nb},()=>({score:[0,0],walk:[0,0],bike:[0,0],transit:[0,0]}));
  r.edges.forEach((e,j)=>{const k=roadBin(r,j);for(const q of ['score','walk','bike','transit']){const v=SRC[q][e];if(v===v){acc[k][q][0]+=v*EW[e];acc[k][q][1]+=EW[e];}}});
  return r[key]=acc.map(a=>a.score[1]?{score:a.score[0]/a.score[1],walk:a.walk[0]/(a.walk[1]||1),bike:a.bike[0]/(a.bike[1]||1),transit:a.transit[0]/(a.transit[1]||1)}:null);}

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
    out[k]={cx:X0,cy:Y0,dx,dy,trees,gT:g(1),gB:g(-1),bike,bq:AG?AG.q:0,ow:AG?AG.ow:false,ped:ped[k]/wl[k]>0.5,part:part[k]/wl[k]>0.5,corr:cs.length?cs[cs.length>>1]:0,blvd:wb,stops,sig};});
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
  // the carriageway, bin by bin. There is no open layer of lanes: two lanes a direction only where the data shows a busy road (30+ buses
  // an hour at peak, or a corridor of 32 m+ between buildings off a boulevard), otherwise one; a one-way street gets its lanes in one band;
  // light rail on the street takes the middle and leaves one lane a side; a street closed to cars is paving, a partial closure paving with
  // a shared lane. The room the road does not take is sidewalk.
  const RL=binRail(r);
  // lanes a direction from the evidence, then the majority of the five pieces around, so the road does not jump every 50 m
  const raw=bins.map((b,k)=>{const d=D[k];if(!b||!d)return 0;const pk=BB.peak[k]||0;return d.blvd?(pk>=30?2:1):(pk>=30||d.corr>=32?2:1);});
  const LPD=raw.map((v,k)=>{if(!v)return 0;let a=0,c=0;for(let j=k-2;j<=k+2;j++)if(raw[j]){c++;if(raw[j]===2)a++;}return a*2>c?2:1;});
  const G=bins.map((b,k)=>{const d=D[k];if(!b||!d)return null;const rl=RL[k],rail=!!(rl&&rl.surf);
    if(d.ped)return{kind:'ped',rail};if(d.part)return{kind:'part',rail};
    let lpd=LPD[k]||1;if(rail)lpd=1;
    if(d.ow&&!d.blvd&&!rail){const lh=14;return{kind:'road',ow:true,lpd,lh,mH:0,yT:Y.mid-lpd*lh/2,yB:Y.mid+lpd*lh/2,rail};}
    const mH=rail||d.blvd?22:0,lh=Math.min(14,(28-mH/2)/lpd);return{kind:'road',lpd,lh,mH,yT:Y.mid-mH/2-lpd*lh,yB:Y.mid+mH/2+lpd*lh,rail};});
  let pav='',shr='',shd='';
  bins.forEach((b,k)=>{const d=D[k],g=G[k];if(!b||!d)return;const xc=X(b[0]),x=xc-bw/2,ww=bw+0.6;
    sw+='<rect x="'+x+'" y="'+Y.sT+'" width="'+ww+'" height="'+(Y.road-Y.sT)+'"/><rect x="'+x+'" y="'+Y.bB+'" width="'+ww+'" height="'+(Y.gB-Y.bB)+'"/>';
    if(d.gT)gr+='<rect x="'+x+'" y="'+Y.gT+'" width="'+ww+'" height="'+(Y.sT-Y.gT)+'"/>';if(d.gB)gr+='<rect x="'+x+'" y="'+Y.gB+'" width="'+ww+'" height="'+(Y.end-Y.gB)+'"/>';
    if(g.kind!=='road'){pav+='<rect x="'+x+'" y="'+Y.road+'" width="'+ww+'" height="'+(Y.roadB-Y.road)+'"/>';
      if(g.kind==='part'){shr+='<rect x="'+x+'" y="'+(Y.mid-8)+'" width="'+ww+'" height="16"/>';shd+='M'+(x+ww)+' '+(Y.mid-8)+'H'+x+'M'+(x+ww)+' '+(Y.mid+8)+'H'+x;}}
    else{sw+='<rect x="'+x+'" y="'+Y.road+'" width="'+ww+'" height="'+(Y.roadB-Y.road)+'"/>';rd+='<rect x="'+x+'" y="'+g.yT.toFixed(1)+'" width="'+ww+'" height="'+(g.yB-g.yT).toFixed(1)+'"/>';
      if(d.blvd&&!g.rail){med+='<rect x="'+x+'" y="'+(Y.mid-11)+'" width="'+ww+'" height="22"/>';const mb=d.bike===0;walk+='<rect x="'+x+'" y="'+(mb?Y.mid-10:Y.mid-5)+'" width="'+ww+'" height="'+(mb?9:10)+'"/>';}
      const ln=y=>'M'+(x+ww)+' '+y.toFixed(1)+'H'+x;
      if(g.ow){for(let i=1;i<g.lpd;i++)dash+=ln(g.yT+i*g.lh);}
      else{if(!g.mH)dash+=ln(Y.mid);for(let i=1;i<g.lpd;i++){dash+=ln(g.yT+i*g.lh);if(!(BB.lane[k]&&i===g.lpd-1))dash+=ln(g.yB-i*g.lh);}}
      if(BB.lane[k])yel+=ln(g.yB-g.lh);}
    if(d.bike!=null&&d.bike===0&&d.blvd&&!d.ped&&!(G[k]&&G[k].rail)){bk+='<rect x="'+x+'" y="'+(Y.mid+1)+'" width="'+ww+'" height="9"/>';bkd+='M'+(x+ww)+' '+(Y.mid+1.6)+'H'+x+'M'+(x+ww)+' '+(Y.mid+9.4)+'H'+x;}
    else if(d.bike!=null){const y0=d.bike<0?Y.bB:Y.bT;if(d.bq<7)bkp+='<rect x="'+x+'" y="'+y0+'" width="'+ww+'" height="10"/>';else bk+='<rect x="'+x+'" y="'+y0+'" width="'+ww+'" height="10"/>';bkd+='M'+(x+ww)+' '+(y0+.6)+'H'+x+'M'+(x+ww)+' '+(y0+9.4)+'H'+x;}
    const cap=bw>=34?2:1,cnt={};for(const[al,sd,pp,dm,t] of d.trees){const key=d.blvd&&pp<6?0:sd;cnt[key]=(cnt[key]||0)+1;if(cnt[key]>cap||dm<2.5)continue;const cxp=xc-al*k1,rr=clamp(dm*0.42,5,10);let yy;
      if(d.blvd&&pp<6){if(G[k]&&G[k].rail)continue;yy=Y.mid+(t%2?-11:11);}else yy=sd>0?Y.road-6:Y.roadB+6;tr+=treeUse(cxp,yy,rr,t);}
    for(const[al,sd] of d.stops){const xs=xc-al*k1;stp+='<use href="#stp" x="'+(xs-5).toFixed(1)+'" y="'+(sd>0?Y.sT+5:Y.sB+6)+'" width="10" height="8"/>';}});
  // bike symbols and bus-lane diamonds, along each continuous run
  {const run=(test,cb)=>{let a=null;bins.forEach((b,k)=>{const on=b&&D[k]&&test(k);if(on&&a==null)a=k;if((!on||k===bins.length-1)&&a!=null){const e=on?k:k-1;cb(a,e);a=null;}});};
    run(k=>D[k].bike===0&&D[k].blvd&&!D[k].ped,(a,e)=>{const x0=X(bins[a][0])+bw/2,x1=X(bins[e][0])-bw/2;for(let x=x0-24;x>x1+10;x-=120)bkI+='<use href="#bk" x="'+(x-8).toFixed(1)+'" y="'+(Y.mid+1.5)+'" width="16" height="8"/>';});
    run(k=>D[k].bike!=null&&D[k].bike>=0&&!(D[k].bike===0&&D[k].blvd),(a,e)=>{const x0=X(bins[a][0])+bw/2,x1=X(bins[e][0])-bw/2;for(let x=x0-24;x>x1+10;x-=120)bkI+='<use href="#bk" x="'+(x-8).toFixed(1)+'" y="'+(Y.bT+1)+'" width="16" height="8"/>';});
    run(k=>D[k].bike!=null&&D[k].bike<0,(a,e)=>{const x0=X(bins[a][0])+bw/2,x1=X(bins[e][0])-bw/2;for(let x=x0-24;x>x1+10;x-=120)bkI+='<use href="#bk" x="'+(x-8).toFixed(1)+'" y="'+(Y.bB+1)+'" width="16" height="8"/>';});
    run(k=>G[k]&&G[k].kind==='road'&&G[k].ow,(a,e)=>{const x0=X(bins[a][0])+bw/2,x1=X(bins[e][0])-bw/2;if(x0-x1<70)return;const g=G[a];for(let x=x0-40;x>x1+30;x-=260)ow+='<text x="'+x.toFixed(1)+'" y="'+(g.yT+g.lh/2+3.5).toFixed(1)+'" font-size="10" fill="#fff" font-weight="700" text-anchor="middle">חד-סטרי</text>';});
    run(k=>BB.lane[k]&&G[k]&&G[k].kind==='road',(a,e)=>{const x0=X(bins[a][0])+bw/2,x1=X(bins[e][0])-bw/2;const g=G[a];for(let x=x0-18;x>x1+6;x-=56){const yc=g.yB-g.lh/2;dia+='<path d="M'+x.toFixed(1)+' '+(yc-4).toFixed(1)+'l6 4-6 4-6-4z"/>';}});
    run(k=>G[k]&&G[k].kind!=='road',(a,e)=>{const x0=X(bins[a][0])+bw/2,x1=X(bins[e][0])-bw/2;if(x0-x1<80)return;const part=G[a].kind==='part',rail=G[a].rail;
      for(let x=x0-50;x>x1+40;x-=300)ow+='<text x="'+x.toFixed(1)+'" y="'+(rail?Y.road+11:part?Y.mid-11:Y.mid+4)+'" font-size="10.5" fill="#6b5e45" font-weight="700" text-anchor="middle">'+(part?'סגירה חלקית לרכב':'ללא רכב')+'</text>';});}
  // buses: density follows buses per hour at peak; outer lanes, or the bus lane where there is one
  {let acc=0.5,alt=0;bins.forEach((b,k)=>{const d=D[k],g=G[k];if(!b||!d||!g||g.kind!=='road')return;const pk=BB.peak[k];if(pk<1)return;acc+=bw/clamp(1500/pk,20,400);
    while(acc>=1){acc-=1;const xb=X(b[0])+bw/2-acc*bw-9;const lane=g.ow?0:BB.lane[k]?(alt++%3<2?1:0):(alt++%2);const yb=(lane===1?g.yB-g.lh/2-4:g.yT+g.lh/2-4).toFixed(1);bus+='<use href="#bus" x="'+xb.toFixed(1)+'" y="'+yb+'" width="18" height="8"/>';}});}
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
     '<g fill="'+cBike+'">'+bk+'</g><g fill="#dfeadb" stroke="'+cBike+'" stroke-width="1.2" stroke-dasharray="3 2">'+bkp+'</g><path d="'+bkd+'" stroke="#fff" stroke-width="1" stroke-dasharray="4 3" fill="none"/><g>'+bkI+'</g>'+xsRects.join('')+'<g fill="#fff" opacity=".95">'+zb+'</g><g>'+bus+'</g>'+ow+'<g>'+tr+'</g><g>'+stp+'</g><g>'+tl+'</g>';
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
    s+='<rect x="'+(x-6).toFixed(1)+'" y="'+(ym-5)+'" width="12" height="10" rx="2" fill="'+col+'" stroke="#fff" stroke-width="1.2"/><text x="'+(x-9).toFixed(1)+'" y="'+(ym+4)+'" font-size="11" font-weight="'+(q.kind?700:500)+'" fill="'+col+'" text-anchor="start" stroke="#fff" stroke-width="3" paint-order="stroke" direction="rtl">'+esc(q.n)+'</text>';});}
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
  const wide=w>=700,ly=H2-22;let lx=w-LW-iw+64;
  const lg=[['tree','עצים (חופות)'],['green','שטח ירוק'],['bike','שביל אופניים'],['bikep','שביל ישן על המדרכה'],['dia','נת״צ'],['bus','אוטובוסים, לפי התדירות בשיא'],['stp','תחנת אוטובוס'],['tl','רמזור']];
  if(wide)lg.forEach(([t,n])=>{s+=t==='tree'?treeUse(lx+6,ly-4,6,0):t==='green'?'<rect x="'+lx+'" y="'+(ly-9)+'" width="12" height="10" fill="'+cGreen+'"/>':t==='bike'?'<rect x="'+(lx-2)+'" y="'+(ly-10)+'" width="20" height="11" fill="'+cBike+'"/><use href="#bk" x="'+lx+'" y="'+(ly-9)+'" width="16" height="8"/>':t==='bikep'?'<rect x="'+(lx-2)+'" y="'+(ly-10)+'" width="20" height="11" fill="#dfeadb" stroke="'+cBike+'" stroke-dasharray="3 2"/>':
    t==='dia'?'<rect x="'+(lx-2)+'" y="'+(ly-10)+'" width="18" height="11" fill="'+cRoad+'"/><path d="M'+(lx+7)+' '+(ly-8)+'l5 3.5-5 3.5-5-3.5z" fill="none" stroke="'+cYel+'" stroke-width="1.6"/>':t==='bus'?'<use href="#bus" x="'+lx+'" y="'+(ly-8)+'" width="18" height="8"/>':t==='stp'?'<use href="#stp" x="'+lx+'" y="'+(ly-8)+'" width="10" height="8"/>':'<use href="#tl" x="'+(lx+2)+'" y="'+(ly-12)+'" width="6" height="13"/>';
    const ox=t==='bike'||t==='bikep'||t==='bus'||t==='dia'?24:16;s+='<text x="'+(lx+ox)+'" y="'+ly+'" font-size="12" fill="#44423d" text-anchor="start">'+n+'</text>';lx+=ox+n.length*6.2+16;});
  if(wide)s+='<text x="'+(w-LW-iw)+'" y="'+(H2-6)+'" font-size="12" fill="#77746c" text-anchor="start">איור סכמטי. אין שכבה פתוחה של נתיבים: שניים לכל כיוון רק כשיש 30+ אוטובוסים בשעה או רחוב רחב, אחרת אחד; רכבת קלה ברחוב, רחוב סגור לרכב וסגירה חלקית לפי השכבות העירוניות. עצים, ירוק, שבילים, רמזורים, תחנות וכיכרות במקומם.</text>';
  const ends=r.dir==='ns'?['דרום','צפון']:['מערב','מזרח'];
  s+='<text x="'+(w-LW)+'" y="'+ly+'" font-size="12" fill="#77746c" text-anchor="end">'+ends[0]+' ←</text><text x="'+(w-LW-iw)+'" y="'+ly+'" font-size="12" fill="#77746c" text-anchor="start">← '+ends[1]+'</text>';
  return s;}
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
  return '<div class="sx"><div class="sx-t" style="'+onCol(colRG(T))+'" data-tip="'+esc('ציון משולב, מתוך 100: ממוצע שלוש העדשות, כל אחת מול תקן קבוע. מקום שקשה לחצות מוגבל בציון שלו.'+(o.city!=null?' ממוצע העיר: '+n(o.city)+'.':''))+'"><b class="num">'+n(T)+'</b><span>'+(S.future?'2031':'ציון')+(o.tot0!=null?dlt(T,o.tot0):'')+'</span></div>'+
    LENSES.map(l=>{const v=o.val(l.k),c=o.ref?o.ref(l.k):NaN,on=S.lens===l.k;return '<button type="button" class="sx-l'+(on?' on':'')+'" data-lens="'+l.k+'" aria-pressed="'+on+'" data-lx="'+l.k+'" data-tip="'+esc(l.tip+(c===c?' ממוצע העיר: '+n(c)+'.':'')+' '+(on?'לחצו לסגירה':'לחצו לצבוע לפיה את המפה ולראות ממה היא מורכבת'))+'">'+LENSICO[l.k]+'<span>'+l.short+'</span><b class="num">'+n(v)+(o.val0?dlt(v,o.val0(l.k)):'')+'</b><i class="sx-b"><i style="width:'+(v===v?Math.max(3,v*100):0).toFixed(0)+'%;background:'+colRG(v)+'"></i>'+(c===c?'<u style="right:'+(c*100).toFixed(1)+'%"></u>':'')+'</i></button>';}).join('')+'</div>';}
function compRow(c,v,txt,click,v0){return '<div class="cr sub'+(click?' click':'')+'"'+(click?' role="button" tabindex="0" data-ck="'+c.k+'"':'')+' data-tip="'+esc(c.tip)+(click?' · לחצו לפירוט לאורך הרחוב ולסימון במפה':'')+'"><span class="cn">'+c.label+(c.w?' <small class="w">'+c.w+'</small>':'')+(v0!=null?dlt(v,v0):'')+'</span><span class="cb"><i style="width:'+(v===v?Math.max(3,v*100):0).toFixed(0)+'%;background:'+(v===v?colRG(v):'#d8d3c8')+'"></i></span><span class="cv">'+txt+'</span></div>';}
function crashLine(ed){let p=0,s=0;for(const e of ed){p+=CRPED[e];s+=CRSEV[e];}if(!p)return '';
  return '<p class="note" data-tip="תאונות דרכים עם נפגעים שבהן נפגע הולך או הולכת רגל, לפי קובצי הלמ״ס '+CRYRS[0]+'–'+CRYRS[1]+'. לא נכנס לציון: תאונה תלויה גם בכמות ההולכים, ואין נתון עליה.">'+p+' תאונות עם נפגעי רגל ב-'+LRI(CRYRS[0]+'\u2060–\u2060'+CRYRS[1])+(s?', '+(s===1?'אחת מהן קשה או קטלנית':'מהן '+s+' קשות או קטלניות'):'')+'. סימון בלבד, לא חלק מהציון.</p>';}
function bindRows(p,r){p.querySelectorAll('.cr.click[data-ck]').forEach(el=>{const go=()=>focusComp(r,el.dataset.ck);el.onclick=go;el.onkeydown=ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();go();}};});
  p.querySelectorAll('.sx-l').forEach(el=>el.onclick=()=>{setLens(el.dataset.lens);cardLens();if($('#panel').dataset.tab==='area')renderPanel();});}
/* ---------- one card for every street (main axis or not): the open lens along it, the three lenses, 3 numbers ---------- */
function profileCard(r){S.ent={t:'road',i:r.i,sid:r.sid};bump();const ed=r.edges,sv=binVals(r,e=>SCORE[e]);
  const tot=meanN(ed,e=>LS.score[e]),tot0=meanN(ed,e=>LST.score[e]);
  S.cfocus=null;const F=NARR.of(r),l0=S.lens?LENS[S.lens]:null;NARR.lead(F);
  const rows=l0?'<p class="lsent">'+mlHTML(NARR.lensLine(F,l0.k))+'</p>'+lensComps(l0.k).map(c=>compRow(c,meanN(ed,e=>CF[c.k][e]),streetVal(c.k,ed),true,S.future?meanN(ed,e=>CFT[c.k][e]):null)).join('')+(l0.k==='walk'?crashLine(ed):''):'';
  let args='';try{args=ARG.html('s'+r.sid+'/'+r.edges[0]+S.future+(S.lens||''),ARG.streetClaims(r));}catch(e){console.error(e);}
  const L=r.len;showCard(head(r.name,(r.i>=0?'ציר ראשי':'רחוב')+' · '+(L/1000).toFixed(L<1000?2:1)+' ק״מ'+(r.hoods&&r.hoods.length?' · '+esc(r.hoods.slice(0,3).join(', ')):''),colRG(tot))+
    '<section>'+verdict(k=>meanN(ed,e=>LS[k][e]),tot)+scoreStrip({tot,tot0:S.future?tot0:null,val:k=>meanN(ed,e=>LS[k][e]),val0:S.future?k=>meanN(ed,e=>LST[k][e]):null,ref:k=>CITY.lens[k],city:CITY.lens.score})+'<div class="crs">'+rows+'</div></section>'+args+
    '<section class="st-main">'+lbl('ציון '+lensName()+' לאורך הרחוב','כל פס: 50 מ׳')+compStrip(r,sv,colScore,'ציון '+lensName()+' לאורך הרחוב')+'</section><section id="cdet" hidden></section>'+(S.future?futureStreet(r):'')+
    '<section class="foot">'+src('מקורות: GIS עיריית תל אביב-יפו; GTFS משרד התחבורה; Open Bus; תאונות: הלמ״ס. הספים והמשקלות: עמוד המתודולוגיה. ממוצעים לפי אורך.')+'</section>',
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
const nearXs=(r,p)=>{let a=null,b=null;for(const x of r.xs){if(x[0]<=p)a=x;else if(!b)b=x;}if(a&&b&&a[1]!==b[1])return 'בין '+a[1]+' ל'+(/^[הב]/.test(b[1])?'':'-')+b[1];const c=a||b;return c?'ליד '+c[1]:Math.round(p)+' מ׳ מתחילת הרחוב';};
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
  else if(k==='cross'){if(F.blockAt&&F.block>F.std)key='<b>'+m_(F.block)+' בלי מקום לחצות</b>: '+W(F.blockAt[0],F.blockAt[1])+'.';
    T=[[F.block?nice(F.block):'—','מ׳ בבלוק הארוך','בלי רמזור או צומת מלא באמצע'],[pct(e=>CF.cross[e]>=0.99),'מהרחוב עומד בתקן','100 מ׳ ברחוב מקומי, 200 מ׳ בכביש ראשי']];}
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
      if(med===med){if(wi>=0&&ww[wi]<med-0.5)key='<b>הכי צר</b>: '+at2(wi)+', '+ww[wi].toFixed(1)+' מ׳.';T=[[med.toFixed(1),'מ׳ במדרכה הצרה, חציון'],[pct(e=>val(e)>=2.5,ed.filter(e=>val(e)===val(e))),'מהרחוב עם מדרכה של 2.5 מ׳ ומעלה','אומדן: מגרש הדרך פחות הכביש לפי כלל האיור']];}}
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
    const dist=dijkstra([E[2*ed[ed.length>>1]]],[0],2400),sw=stationsWithin(dist,30,null).filter(q=>S.future||!FST.has(q.i)).slice(0,4);
    T=[[F.rail>5000?'—':fmtMin(F.rail/80),'הליכה בממוצע לתחנה',S.future?'כולל הקו הסגול והירוק':'רכבת ורק״ל שפועלות היום'],[pct(e=>A[e]<=500),'מהרחוב עד 500 מ׳']];
    if(sw.length)more=lbl(S.future?'תחנות קרובות':'תחנות שפועלות היום','הליכה מאמצע הרחוב')+'<div class="xfer">'+sw.map(q=>'<button data-st="'+q.i+'" style="--c:'+(LINECOL[St.l[q.i]]||'#121212')+'"><i></i>'+esc(St.n[q.i])+'<em>'+fmtMin(q.t)+'</em></button>').join('')+'</div>';O.stations=sw.map(q=>q.i);}
  else if(k==='noise'){const dist=new Float32Array(7);for(const e of ed)dist[ENOISE[e]]+=EW[e];const NC=['#e7e3da'].concat([1,0.8,0.55,0.3,0.1,0].map(colRG)),tot=dist.reduce((a,b)=>a+b,0)||1;val=e=>ENOISE[e]||NaN;col=x=>NC[Math.round(x)]||'#e7e3da';
    more=lbl('אורך הרחוב לפי עוצמת הרעש')+'<div class="bars">'+[1,2,3,4,5,6].map(q=>'<div class="br"><span>'+NOISE_DB[q]+'</span><span class="bb"><i style="width:'+(dist[q]/tot*100).toFixed(0)+'%;background:'+NC[q]+'"></i></span><b class="num">'+Math.round(dist[q]/tot*100)+'%</b></div>').join('')+'</div><p class="note">חישוב, לא מדידה במיקרופון. טעות אופיינית: כ-1 dB ליד ספירה, ועד 3 dB ברחוב קטן בלי ספירה.</p>';}
  const v=vals(),any=v.some(x=>x===x),bin=new Map();r.edges.forEach((e,j)=>bin.set(e,roadBin(r,j)));O.edge=e=>{const q=v[bin.get(e)];return q===q?col(q):'#d6d1c6';};
  el.innerHTML=lbl(c.label+' לאורך הרחוב',any?'כל פס: 50 מ׳':'')+(any?compStrip(r,v,col,c.label+' לאורך הרחוב'):'<p class="note">הרכיב לא נבדק ברחוב הזה.</p>')+(key?'<p class="ck-s">'+key+'</p>':'')+(any&&T.length?tiles(T):'')+(any?more:'')+how(esc(c.tip));el.hidden=false;GROUND.detail(el,k);
  {const at=$('#card [data-ck="'+k+'"]');if(at)at.after(el);}bindStrip(el,r,v,say);
  el.querySelectorAll('[data-stop]').forEach(b=>b.onclick=()=>stopCard(+b.dataset.stop));el.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>stationCard(+b.dataset.st));
  S.cfocus=O;dirty=true;
  /* bring the detail into view, but never push its own row under the search box */
  {const B=$('#pbody'),row=$('#card [data-ck="'+k+'"]'),cb=B.getBoundingClientRect(),q=$('.srch'),lid=cb.top+(q?q.offsetHeight:0)+(row&&row.classList.contains('ax-f')?44:0)/* the strip of the claims sticks there too */,need=el.getBoundingClientRect().bottom-cb.bottom+8;if(need>0&&row&&B.scrollBy)B.scrollBy({top:Math.min(need,row.getBoundingClientRect().top-lid-4),behavior:calmUI()?'auto':'smooth'});}}
/* map overlay for the open criterion */
function drawCompFocus(c){const F=S.cfocus,r=S.prof;if(!F||!r)return;const lw=Math.max(5,V.s*12);
  c.beginPath();for(const e of r.edges){const a=E[2*e],b=E[2*e+1];c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));}c.strokeStyle='#fff';c.lineWidth=lw+4;c.stroke();
  for(const e of r.link){const a=E[2*e],b=E[2*e+1];c.beginPath();c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));c.strokeStyle='#a8a29e';c.lineWidth=lw*0.6;c.stroke();}
  for(const e of r.edges){const a=E[2*e],b=E[2*e+1];c.beginPath();c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));c.strokeStyle=F.edge(e);c.lineWidth=lw;c.stroke();}
  const rr=clamp(2+V.s*3,3,6);if(F.pts)for(const[x,y,col] of F.pts)dot(c,sx(x),sy(y),rr,col,'#fff',1.2);
  if(F.stops)for(const i of F.stops){const x=sx(BUSSTOPS.xy[2*i]),y=sy(BUSSTOPS.xy[2*i+1]);dot(c,x,y,6,'#fff','#121212',2.4);if(V.s>=0.5){c.font='600 12px '+SANS();c.textAlign='left';c.textBaseline='middle';c.lineWidth=3;c.strokeStyle='rgba(255,255,255,.95)';c.strokeText(BUSSTOPS.n[i],x+9,y);c.fillStyle='#121212';c.fillText(BUSSTOPS.n[i],x+9,y);}}
  if(F.stations)for(const i of F.stations){const st=P.rail_future,x=sx(st.xy[2*i]),y=sy(st.xy[2*i+1]);dot(c,x,y,8,'#fff',LINECOL[st.l[i]]||'#121212',3);}
  if(F.lots)for(const i of F.lots){const o=LOTS[i],x=sx(o.x),y=sy(o.y);if(o.k===0){const side=Math.max(5,Math.sqrt(Math.max(o.a,200))*V.s);c.fillStyle='rgba(18,18,18,.78)';c.fillRect(x-side/2,y-side*V.tk/2,side,side*V.tk);}else dot(c,x,y,4,'#77746c','#fff',1.2);}
  if(F.pois){c.font='600 12px '+SANS();c.textAlign='center';c.textBaseline='bottom';const mid=r.edges[Math.floor(r.edges.length/2)];const n=E[2*mid];
    for(const q of F.pois){const p=P[q];let bi=-1,bd=1e9;for(let i=0;i<p.n.length;i++){const d=Math.hypot(p.xy[2*i]-NXY[2*n],p.xy[2*i+1]-NXY[2*n+1]);if(d<bd){bd=d;bi=i;}}if(bi<0)continue;const x=sx(p.xy[2*bi]),y=sy(p.xy[2*bi+1]);dot(c,x,y,5,'#fff','#121212',2);if(V.s>=0.3){c.lineWidth=3;c.strokeStyle='rgba(255,255,255,.95)';c.strokeText(CAT[q].one,x,y-7);c.fillStyle='#121212';c.fillText(CAT[q].one,x,y-7);}}}}

/* ui: tooltips, hover & click, modes, legend, area panel, mobile sheet, controls, point analysis */
/* ================= tooltips ================= */
const tipEl=$('#tip'),uit=$('#uitip');
function showTip(px,py,html,dark){tipEl.innerHTML=html;tipEl.className='tip'+(dark?' dark':'');tipEl.style.display='block';const tw=tipEl.offsetWidth;tipEl.style.left=clamp(px,tw/2+6,W-tw/2-6)+'px';tipEl.style.top=Math.max(py,tipEl.offsetHeight+18)+'px';}
function hideTip(){tipEl.style.display='none';cv.style.cursor='';}
let uitT=null;
document.addEventListener('pointerover',e=>{if(e.pointerType&&e.pointerType!=='mouse')return;const t=e.target.closest&&e.target.closest('[data-tip]');if(!t){uit.style.display='none';return;}
  clearTimeout(uitT);uitT=setTimeout(()=>{uit.textContent=t.dataset.tip;uit.style.display='block';const r=t.getBoundingClientRect(),w=uit.offsetWidth,h=uit.offsetHeight;let x=r.left+r.width/2-w/2;x=clamp(x,8,window.innerWidth-w-8);let y=r.bottom+8;if(y+h>window.innerHeight-6)y=r.top-h-8;uit.style.left=x+'px';uit.style.top=y+'px';},260);});
document.addEventListener('pointerout',e=>{const t=e.target.closest&&e.target.closest('[data-tip]');if(t&&!t.contains(e.relatedTarget)){clearTimeout(uitT);uit.style.display='none';}});
document.addEventListener('scroll',()=>{uit.style.display='none';},true);

/* ================= hover & click on the map ================= */
function buildNear(x,y,R){let p=0,u=0,c=0;for(const r of PERM.rows)if(Math.hypot(r[0]-x,r[1]-y)<=R){p++;u+=r[3]||0;}for(const o of CONSTR)if(Math.hypot(o.x-x,o.y-y)<=R)c++;return{p,u,c};}
function streetTip(e){const nm=streetName(e),m=S.mode;let h='<b>'+esc(nm)+'</b>';
  if(m==='bus'){h+='<div class="k"><span>אוטובוסים בשעת שיא</span><span>'+Math.round(EBUSP[e]/2)+'</span><span>נת״צ</span><span>'+(EBL[e]?'יש':'אין')+'</span>'+(obOK(e)?'<span>מהירות בפועל</span><span>'+OBV[e]+' קמ״ש</span><span>מתחת ל-10 קמ״ש</span><span>'+OBC[e]+'% מהזמן</span>':'')+'</div><small>לחצו לראות את הקווים שעוברים כאן</small>';return h;}
  if(m==='walk'&&!S.access){const d=S.svc==='basket'?BASKET:D[S.svc];return h+'<small>'+fmtMin((d[E[2*e]]+d[E[2*e+1]])/160)+' '+(S.svc==='basket'?'עד שכל 7 הצרכים בהישג יד':'ל'+CAT[S.svc].one)+'</small>';}
  if(m==='walk'&&S.wnet){const v=LS.walk[e];return h+'<small>ציון הליכה '+(v===v?Math.round(v*100):'—')+(EN_W[e]>=0?' · בתוך סביבת הליכה':' · מחוץ לסביבות ההליכה')+'</small>';}
  if(m==='walk')return h+'<small>'+(EPED[e]===1?'רחוב הולכי רגל':EPED[e]===2?'סגירה חלקית לרכב':'אין נתון על רוחב מדרכה, הנמכות או שיפוע')+'</small>';
  if(m==='rail'){const d=S.future?D.rail_future:D.rail_now;return h+'<small>'+fmtMin((d[E[2*e]]+d[E[2*e+1]])/160)+' הליכה לתחנה הקרובה</small>';}
  if(m==='bike'&&S.bscore&&!S.bnet){const v=LS.bike[e];return h+'<small>ציון אופניים '+(v===v?Math.round(v*100):'—')+(S.future?dlt(v,LST.bike[e]):'')+' · '+(EBIKE[e]?'יש שביל':'אין שביל'+(CFW&&CFW[e]>0?' · נגד הכיוון: '+['','אפשרי','גבולי','צר מדי','לא נמדד'][CFW[e]]:''))+'</small>';}
  if(m==='bike')return h+'<small>'+(EBIKE[e]?'יש שביל אופניים ברחוב':'אין שביל · הקרוב '+nice((NBIKE[E[2*e]]+NBIKE[E[2*e+1]])/2)+' מ׳')+'</small>';
  if(m==='shade')return h+'<small>'+SH[e]+'% מהמקטע מוצל · '+ETREES[e]+' עצים עד 15 מ׳</small>';
  if(m==='car')return h+'<small>'+compText('noise',e)+' · '+nice((NPSP[E[2*e]]+NPSP[E[2*e+1]])/2)+' מקומות חניה ציבוריים עד 400 מ׳</small>';
  if(m==='build'){const q=buildNear(EMX[e],EMY[e],100);return h+'<small>עד 100 מ׳: '+q.c+' אתרי בנייה · '+q.p+' בקשות והיתרים · '+nice(q.u)+' יח״ד</small>';}
  const cs=S.lens?lensComps(S.lens):LENSES;return h+'<div class="ck">'+cs.map(c=>{const v=S.lens?CF[c.k][e]:LS[c.k][e];return '<span style="background:'+(v===v?colRG(v):'#d8d3c8')+'">'+(v!==v?'·':Math.round(v*100))+'</span><em>'+c.label+(S.future?dlt(v,S.lens?CFT[c.k][e]:LST[c.k][e]):'')+'</em><i>'+(S.lens?compText(c.k,e):'')+'</i>';}).join('')+'</div>';}
const roadOn=()=>!S.origin&&!macro()&&['score','walk','shade','car','bike'].includes(S.mode);
function setHover(h){const a=S.hover,same=a&&h&&a.e===h.e&&a.road===h.road&&a.street===h.street&&a.way===h.way&&(a.hood&&a.hood.i)===(h.hood&&h.hood.i);if(!same){S.hover=h;dirty=true;}}
function hoverAt(px,py){const hit=hitTest(px,py);
  if(hit){const[t,s]=hitLabel(hit);setHover(hit.t==='hood'?{hood:HOODS[hit.i]}:hit.t==='way'?{way:hit.i}:null);showTip(px,py,'<b>'+esc(t)+'</b>'+(s?'<small>'+s+'</small>':''),false);cv.style.cursor='pointer';return;}
  const x=wx(px),y=wy(py);
  const hoodTip=()=>{const hd=hoodAt(x,y);setHover(hd?{hood:hd}:null);if(hd){showTip(px,py,'<b>'+esc(hd.name)+'</b><small>לחצו כדי להתמקד בשכונה</small>',false);cv.style.cursor='pointer';}else hideTip();};
  if(S.origin){const nn=nearestNode(x,y,Math.max(25,14/V.s));if(nn){const t=S.odist[nn.n]/80;showTip(px,py,'<b>'+(t<=20?fmtMin(t):'יותר מ-20 דק׳')+' הליכה מהנקודה שבחרתם</b><small>לחצו כדי להזיז את הנקודה לכאן</small>',false);}else hideTip();return;}
  if(macro()&&!S.inspect)return hoodTip();
  {const lk=hitLinkEdge(x,y);if(lk){const[t,s2]=labelInterventions(lk.t,lk.i)||[];if(t){showTip(px,py,'<b>'+esc(t)+'</b><small>'+s2+'</small>',false);cv.style.cursor='pointer';return;}}}
  const e=nearestEdgeAt(x,y,Math.max(10,9/V.s));
  if(e>=0&&S.inspect){setHover({e});showTip(px,py,streetTip(e),true);cv.style.cursor='pointer';return;}
  if(e>=0&&S.mode==='bus'&&EBUSP[e]>0){setHover({e});showTip(px,py,streetTip(e),false);cv.style.cursor='pointer';return;}
  if(e>=0&&ZB()>=2&&roadOn()&&EROAD[e]<0){const sid=ES[e],nm=SNAMES[sid];if(goodName(nm)){setHover({street:sid});showTip(px,py,'<b>'+esc(nm)+'</b><small>לחצו לפרופיל הרחוב</small>',false);cv.style.cursor='pointer';return;}}
  if(e>=0&&roadOn()&&EROAD[e]>=0){const r=ROADS[EROAD[e]];setHover({road:r.i});showTip(px,py,'<b>'+esc(r.name)+'</b><small>ציר ראשי · '+(r.len/1000).toFixed(1)+' ק״מ · לחצו לפרופיל הרחוב</small>',false);cv.style.cursor='pointer';return;}
  if(ZB()<=1&&!S.inspect)return hoodTip();
  setHover(null);hideTip();}
function pickHood(i){if(S.origin)clearOrigin();else if($('#card').innerHTML)closeCard(true);selectHood(i,true);}
/* a click always replaces whatever card is open: no need to close it first */
function clickAt(px,py){const hit=hitTest(px,py);if(hit){openEntity(hit);return;}const x=wx(px),y=wy(py);
  if(S.origin){const nn=nearestNode(x,y,Math.max(25,14/V.s));if(nn)setOrigin(x,y,null,nn.n,nn.d);return;}
  if(macro()&&!S.inspect){const h=hoodAt(x,y);if(h)pickHood(h.i);return;}
  const e=nearestEdgeAt(x,y,Math.max(10,9/V.s));
  if(e>=0){if(S.inspect||(S.mode==='bus'&&EBUSP[e]>0)){segmentCard(e);return;}
    if(roadOn()&&(EROAD[e]>=0||ZB()>=2&&goodName(SNAMES[ES[e]]))){openStreetAt(e);return;}}
  if(ZB()<=1&&!S.inspect){const h=hoodAt(x,y);if(h)pickHood(h.i);}}

/* ================= modes ================= */
const PROTO_LENSES=[[null,'משולב','שלוש העדשות יחד, מול תקן קבוע'],['walk','הליכה','נוח ובטוח ללכת כאן?'],['bike','אופניים','הרשת רציפה ובטוחה?'],['transit','תחבורה ציבורית','כמה מהר ותכוף?']];
const PROTO_SUB={walk:[['walk','דקות לצרכים ומסלולים'],['shade','צל עצים'],['car','חניונים ותנועה']],bike:[['bike','שבילים לפי איכות']],transit:[['bus','אוטובוסים ומהירות'],['rail','רכבת ורק״ל']]};
function protoSubSync(){const el=$('#sublayers');if(!el)return;const L=PROTO_SUB[S.lens]||[];
  if(!L.length){el.innerHTML='';el.hidden=true;return;}el.hidden=false;
  el.innerHTML='<span class="sl-t">שכבות בעדשה</span>'+L.map(([k,l])=>'<button data-sm="'+k+'" aria-pressed="'+(S.mode===k)+'">'+l+'</button>').join('');
  el.querySelectorAll('button[data-sm]').forEach(bt=>bt.onclick=()=>{const k=bt.dataset.sm;NAV.m0=null;setMode(S.mode===k?'score':k,true);protoLensSync();cardLens();});}
function protoLensSync(){if(typeof STRT!=='undefined')STRT.sync();$$('#modes button[data-l]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.l||null)===S.lens)));protoSubSync();}
function buildModeBar(){$('#modes').innerHTML='<div class="lensbar" role="group" aria-label="עדשה">'+PROTO_LENSES.map(([k,l,t])=>'<button data-l="'+(k||'')+'" aria-pressed="'+(S.lens===k)+'" data-tip="'+esc(t)+'">'+l+'</button>').join('')+'</div>'+
    '<div id="yr" class="yr" role="group" aria-label="מתי"><button data-y="0" aria-pressed="'+(!S.future)+'" data-tip="המצב היום">היום</button><button data-y="1" aria-pressed="'+(!!S.future)+'" data-tip="אותה מפה בעוד חמש שנים: רק מה שבביצוע או בתכנית העבודה, עם מועד ומקור. הקו הסגול והירוק, שבילי אופניים ובנייה מאושרת"><span class="yr-l">עוד 5 שנים · </span>2031</button></div>';
  $$('#modes button[data-l]').forEach(b=>b.onclick=()=>{const k=b.dataset.l||null;NAV.m0=null;if(S.mode!=='score')setMode('score',true);if(S.lens!==k)setLens(k);protoLensSync();cardLens();renderPanel();updateHint();});protoSubSync();$$('#yr button').forEach(b=>b.onclick=()=>setFuture(+b.dataset.y===1));}
function setMode(k,keepCard){if(!keepCard)NAV.m0=null;if(S.origin)clearOrigin(true);S.mode=k;if(!keepCard&&$('#card').innerHTML)closeCard(true);if(!keepCard){S.selRoutes=null;S.routeFocus=-1;}
  recolor();updateLegend();if($('#panel').dataset.tab!=='sel')setTab('area');else renderPanel();updateHint();}
function updateHint(){const m=$('#hint');let t='';
  if(S.arg);
  else if(S.origin)t='זמני הליכה מהנקודה שבחרתם. לחיצה במקום אחר מזיזה אותה. <button class="linkish" id="h-clr">חזרה</button>';
  else if(S.inspect)t='בדיקת רחוב: ריחוף מציג את נתוני המקטע, לחיצה פותחת כרטיס.';
  else if(S.mode==='bus')t=V.s<0.42?'התקרבו כדי לראות תחנות. לחצו על רחוב כדי לראות אילו קווים עוברים בו.':'לחצו על תחנה או על רחוב כדי לראות את הקווים.';
  else if(S.mode==='rail')t='לחצו על תחנה לטווח ההליכה, לתדירות ולקישוריות.';
  else if(ZB()===0&&S.mode==='car')t='בתצוגת העיר מוצגים רק החניונים הפתוחים, בקנה מידה. התקרבו כדי לראות את שאר החניונים.';
  else if(ZB()===0&&S.mode==='walk'&&S.access)t='התקרבו כדי לראות את המקומות הנגישים.';
  else if(macro())t=S.selHood<0&&!S.arg?'לחצו על שכונה כדי להתמקד בה':'';
  else if(S.mode==='shade'&&ZB()<2)t='התקרבו לשכונה כדי לראות את כתמי הצל של העצים.';

  if(m.dataset.t!==t){m.innerHTML=t;m.dataset.t=t;m.hidden=!t;const b=$('#h-clr');if(b)b.onclick=()=>{clearOrigin();};m.classList.remove('gone');clearTimeout(hintT);if(!S.origin)hintT=setTimeout(()=>m.classList.add('gone'),6000);}}
let hintT=null;

/* ================= legend: one small fixed key ================= */
function updateLegend(){const L=$('#legend'),k=streetKind();let h='';
  /* while a claim is on the map the key explains the claim, or steps aside */
  if(S.arg){const g=S.arg.leg;L.style.display=g?'':'none';L.classList.remove('more');L.innerHTML=g?'<div class="lg-a">'+g.map(([q,l])=>q==='h'?'<b>'+esc(l)+'</b>':q==='ramp'?'<div class="lg-bar" style="background:linear-gradient(to left,'+[0,.2,.4,.55,.7,.85,1].map(colRG).join(',')+')"></div><div class="lg-t"><span>'+l[0]+'</span><span>'+l[1]+'</span></div>':'<span><i style="background:'+q+'"></i>'+esc(l)+'</span>').join('')+'</div>':'';return;}L.style.display='';
  const grad=f=>'<div class="lg-bar" style="background:linear-gradient(to left,'+[0,.2,.4,.55,.7,.85,1].map(f).join(',')+')"></div>';
  const RGk=(a,b,c)=>grad(colRG)+'<div class="lg-t"><span>'+a+'</span><span>'+b+'</span><span>'+c+'</span></div>';
  const MINk=(t)=>'<b>'+t+'</b>'+grad(t=>colMin(t*20))+'<div class="lg-t"><span>0 דק׳</span><span>10</span><span>20+</span></div>';
  if(k==='iso')h=MINk('דקות הליכה מהכתובת');
  else if(k==='delta')h='<b data-tip="ההפרש בין הציון בעוד חמש שנים לציון היום, רק במקטעים שמשתפרים ב-'+DIMP+' נקודות ומעלה">כמה הרחוב ישתפר עד 2031</b>'+grad(f=>DELTA_COL(f))+'<div class="lg-t"><span>+'+DIMP+'</span><span>+15</span><span>+30</span></div>';
  else if(k==='score'&&S.showCand&&S.lens&&!S.origin&&!S.ent&&!S.prof)h='<b>ציון '+lensName()+(S.future?' ב-2031':'')+', מול תקן</b>'+RGk('0','50','100')+'<div class="lg-k"><span><i style="background:'+CAND_COL+';border-radius:'+(S.lens==='walk'?'50%':'1px')+'"></i>'+({walk:'מעבר חצייה מוצע (אמצע הבלוק)',bike:'חוליה חסרה',transit:'הצעה לנת״צ'})[S.lens]+'</span>'+((S.lens==='bike'&&S.showNbr)||(S.lens==='walk'&&S.showNwk)?'<span><i style="background:repeating-linear-gradient(90deg,'+CAND_COL+' 0 3px,transparent 3px 6px)"></i>'+(S.lens==='bike'?'חיבור שכונה לאופניים':'חיבור שכונה להליכה')+'</span>':'')+'</div>'+FUTK();
  else if(k==='score')h='<b data-tip="'+(S.lens?esc(LENS[S.lens].tip):'ממוצע עדשות ההליכה, האופניים והתחבורה הציבורית')+' הציון נמדד מול תקן קבוע, לא יחסית לעיר.">ציון '+lensName()+(S.future?' ב-2031':'')+', מול תקן</b>'+RGk('0','50','100')+FUTK();
  else if(k==='walk')h=MINk('הליכה '+(S.svc==='basket'?'לכל 7 הצרכים':'ל'+esc(CAT[S.svc].one)));
  else if(k==='railiso')h=MINk('הליכה לתחנת רכבת או רק״ל');
  else if(k==='shade')h='<b>אחוז מהמקטע בצל עצים</b>'+RGk('0','30%','60%+');
  else if(k==='noise')h='<b data-tip="רעש התנועה המחושב על המדרכה ביום, לפי ספירות תנועה 2015–2026">תנועת רכב (רעש על המדרכה)</b>'+RGk(LRI('75+ dB'),'65','שקט');
  else if(k==='pspace')h='<b>מקומות חניה ציבוריים עד 400 מ׳</b>'+grad(colNeu)+'<div class="lg-t"><span>0</span><span>50</span><span>3,000+</span></div>';
  const keys=a=>'<div class="lg-k">'+a.map(([c,t,sq])=>'<span><i style="background:'+c+(sq?';border-radius:1px':'')+'"></i>'+t+'</span>').join('')+'</div>';
  if(S.origin){}
  else if(S.mode==='bus')h=(S.busSpeed&&OB?'<b data-tip="מהירות ממוצעת בפועל, כולל עצירות בתחנות וברמזורים. רוחב הקו = מספר האוטובוסים">מהירות אוטובוסים בפועל, 7–9</b>'+grad(colRG)+'<div class="lg-t"><span>5 קמ״ש</span><span>15</span><span>25+</span></div>':'<b>אוטובוסים בשעה, בשעת שיא</b><div class="lg-w">'+[[5,1],[20,1.6],[45,2.6],[80,3.6],[130,4.8]].map(([v,w])=>'<span><i style="height:'+(w*1.6)+'px;background:#77746c"></i>'+v+'</span>').join('')+'</div>')+keys([[TOK.ill.yel,'נת״צ']].concat(CAND.length&&S.showCand?[['#121212','הצעה לנת״צ']]:[]));
  else if(S.mode==='rail')h=(S.railIso?h:'<b>קווי מסילה</b>')+keys([['#d1253a','הקו האדום'],['#3b3935','רכבת ישראל'],['#7c4ea6','הקו הסגול'+(S.future?'':' (בביצוע)')],['#24995a','הקו הירוק'+(S.future?'':' (בביצוע)')]]);
  else if(netOn())h=netLegend();
  else if(S.mode==='bike'&&S.bscore)h='<b data-tip="'+esc(LENS.bike.tip)+' ברחוב בלי שביל הרחוב עצמו שווה עד 55, ועוד עד 10 על נוחות. חד-סטרי שאפשר לרכוב בו נגד הכיוון שווה כמו רחוב שקט דו-סטרי.">ציון אופניים'+(S.future?' ב-2031':'')+', מול תקן</b>'+RGk('0','50','100')+keys([].concat(S.showCand?[[CAND_COL,'חוליה חסרה']]:[]).concat(S.showNbr?[['repeating-linear-gradient(90deg,'+CAND_COL+' 0 3px,transparent 3px 6px)','חיבור שכונה לאופניים']]:[]));
  else if(S.mode==='bike')h=netLegend()+keys([].concat(S.showCand?[[CAND_COL,'חוליה חסרה']]:[]).concat(S.showNbr?[['repeating-linear-gradient(90deg,'+CAND_COL+' 0 3px,transparent 3px 6px)','חיבור שכונה לאופניים']]:[]));
  else if(S.mode==='car')h+=keys([['#121212','חניון לא מקורה, בקנה מידה',1],['#8d8980','מקורה או תת-קרקעי',1],['#77746c','אחוזות החוף ותושבים']]);
  else if(S.mode==='walk'&&S.access)h=keys([['#1f8a4c','רחוב הולכי רגל'],['#121212','שירותים עם תא נכים',1],['#121212','גן משחקים נגיש'],['#5f9c4f','גינה נגישה'],['#8d8980','חוף נגיש']]);
  else if(S.mode==='build')h=keys([['#121212','אתר בנייה'],[PSTG_COL[0],PERM.stages[0]],[PSTG_COL[1],PERM.stages[1]],[PSTG_COL[2],PERM.stages[2]],['#a8a49a','תכנית בתכנון']]);
  h+=connLegend();if(WAYS&&!netOn())h+=WAYS.legend();
  L.innerHTML=h;L.style.display=h?'block':'none';
  /* on a phone the legend shows its scale only; a tap opens the rest */
  L.classList.toggle('more',[...L.children].some(e=>!e.matches('b,.lg-bar,.lg-t')));if(!L.dataset.tap){L.dataset.tap=1;L.addEventListener('click',()=>{if(innerWidth<=640){L.classList.toggle('open');legendMoved();}});}legendMoved();}
/* map labels keep out from under the legend, so a legend that changes size redraws them */
function legendMoved(){const L=$('#legend');const z=L.offsetWidth+'x'+L.offsetHeight;if(z!==L.dataset.sz){L.dataset.sz=z;VER++;dirty=true;}}

/* ================= area statistics (what is on screen, or the chosen neighbourhood) ================= */
let AREA=null,vpTimer=null,vpKey='';
function scheduleVP(){clearTimeout(vpTimer);vpTimer=setTimeout(()=>{if(S.arg&&/^city/.test(S.arg.key||'')&&S.selHood<0)return;const k=S.selHood>=0?'h'+S.selHood:[V.cx,V.cy,V.s,V.tk].map(v=>v.toFixed(1)).join(',');if(k===vpKey&&AREA)return;vpKey=k;computeArea();const t=$('#panel').dataset.tab;if(t==='area')renderPanel();else if(t==='layers')renderLayers();updateHint();},140);}
function inArea(){if(S.selHood<0&&S.arg&&/^city/.test(S.arg.key||''))return()=>true;if(S.selHood>=0){const h=S.selHood;return(x,y,e)=>e!=null?EHOOD[e]===h:(()=>{const hh=hoodAt(x,y);return hh&&hh.i===h;})();}const[x0,y0,x1,y1]=viewRect(0);return(x,y)=>x>=x0&&x<=x1&&y>=y0&&y<=y1;}
function computeArea(){const f=inArea(),ed=[];let len=0;for(let e=0;e<M;e++){if(f(EMX[e],EMY[e],e)){ed.push(e);len+=EW[e];}}
  const ad=[];let pop=0;if(S.selHood>=0){for(const j of hoodIdx[S.selHood]){ad.push(j);pop+=APOP[j];}}else for(let j=0;j<NA;j++){if(f(AXY[2*j],AXY[2*j+1])){ad.push(j);pop+=APOP[j];}}
  const hc=new Map();for(const e of ed){const h=EHOOD[e];if(h<255)hc.set(h,(hc.get(h)||0)+EW[e]);}
  const hoods=[...hc.entries()].sort((a,b)=>b[1]-a[1]).filter(([h,l])=>l>len*0.12).map(([h])=>HOODS[h].name);
  AREA={ed:Int32Array.from(ed),len,ad:Int32Array.from(ad),pop,hoods,f};}
let FITS=0.06;
let CITY=null;
function cityRef(){const all=Int32Array.from({length:M},(_,i)=>i);CITY={all,comp:{},lens:{}};for(const c of COMP)CITY.comp[c.k]=meanN(all,e=>CF[c.k][e]);for(const k of ['score','walk','bike','transit'])CITY.lens[k]=meanN(all,e=>LS[k][e]);}
/* the whole city is on screen, or a claim about the whole city is being shown */
const cityView=()=>S.selHood<0&&(V.s<=FITS*1.2||!!(S.arg&&/^city/.test(S.arg.key||'')));
function areaTitle(){if(S.selHood>=0)return '<div class="ctx'+(HOODS[S.selHood].name.length<=12?' hx':'')+'"><div><span class="k">שכונה</span><h3>'+esc(HOODS[S.selHood].name)+'</h3><small class="num">'+nice(HPOP[S.selHood])+' תושבים'+(S.future&&LHOODS[S.selHood]?dlt(LHOODS[S.selHood].pop_f,LHOODS[S.selHood].pop,1):'')+' · '+(AREA.len/1000).toFixed(0)+' ק״מ רחובות</small></div><button class="x" id="hood-x" data-tip="חזרה למבט על האזור שבמפה">×</button></div>';
  const city=cityView();return '<div class="ctx'+(city?' hx':'')+'"><div><span class="k" data-tip="כל הנתונים בפאנל מחושבים רק לרחובות ולמקומות שנראים כרגע במפה. הזיזו או התקרבו כדי לשנות">'+(city?'כל העיר':'באזור שעל המסך')+'</span><h3>'+(city?'תל אביב-יפו':esc(AREA.hoods.slice(0,2).join(' · ')||'—')+(AREA.hoods.length>2?'<small class="more"> ועוד '+(AREA.hoods.length-2)+'</small>':''))+'</h3><small class="num">'+nice(Math.round(AREA.pop/100)*100)+' תושבים'+(S.future?dlt(Math.round((AREA.pop+areaUnits()*FUT.hh)/100)*100,Math.round(AREA.pop/100)*100,1):'')+' · '+(AREA.len/1000).toFixed(AREA.len<10000?1:0)+' ק״מ רחובות</small></div></div>';}

/* ---------- streets ranked in the area ---------- */
function streetRank(ed,valFn,minLen){const m=new Map();for(const e of ed){const s=ES[e],nm=SNAMES[s];if(!goodName(nm))continue;let o=m.get(s);if(!o){o={s,nm,len:0,v:0,e,el:0};m.set(s,o);}o.len+=EW[e];o.v+=valFn(e)*EW[e];if(EW[e]>o.el){o.el=EW[e];o.e=e;}}
  return [...m.values()].filter(o=>o.len>=(minLen||120)).map(o=>({...o,v:o.v/o.len}));}
function streetRows(list,fmtV,colFn){return '<div class="srank">'+list.map(o=>'<button data-e="'+o.e+'" data-s="'+o.s+'" class="rb" style="--v:'+(100*clamp(o.v,0,1)).toFixed(0)+'%;--c:'+colFn(o)+'"><i style="background:'+colFn(o)+'"></i><span>'+esc(protoDisp(o.s))+'</span><b class="num">'+fmtV(o)+'</b></button>').join('')+'</div>';}
/* the full lists live in their own tab (RANKS); from here they open for this area alone, or as the index of all of them */
function bindStreetList(mb){mb.querySelectorAll('[data-slist]').forEach(b=>b.onclick=()=>{if(b.dataset.slist==='all'){RANKS.index();setTab('lists');return;}const hd=S.selHood,city=hd<0&&cityView();
  RANKS.open(S.lens||'all',b.dataset.slist==='worst'?1:0,city?null:{key:hd>=0?'h'+hd:[V.cx,V.cy,V.s].map(v=>v.toFixed(2)).join(),name:hd>=0?HOODS[hd].name:(AREA.hoods.slice(0,2).join(' · ')||'האזור שעל המסך'),ed:Array.from(AREA.ed),mL:+b.dataset.ml});});}
function bindStreetRows(root){root.querySelectorAll('.srank button[data-s]').forEach(b=>b.onclick=()=>openStreetAt(+b.dataset.e));}

/* ================= panel: three tabs (area · selected · layers) ================= */
/* the folded head of the open card: its name, one sentence about the place and the ×. It takes over when the full head scrolls away.
   pinTop is the height of all that stays at the top of the panel; on a phone the search scrolls away to leave room for it */
function pinTop(){const s=$('.srch');const c=s&&getComputedStyle(s);return(c&&c.position==='sticky'&&c.display!=='none'?s.offsetHeight||68:0)+72;}
{const bar=$('#cbar'),box=$('#pbody'),pan=$('#panel');if(bar&&box&&pan){let hd=null,cl=null,q=0;const bx=bar.querySelector('.x');
  const root=()=>{const t=pan.dataset.tab;return t==='area'?$('#mbody'):t==='sel'?$('#card'):t==='lists'?$('#rkbody'):null;};
  const plain=el=>{if(!el)return '';const c=el.cloneNode(true);c.querySelectorAll('.fb-lk,.dl,button').forEach(n=>n.remove());return c.textContent.replace(/\s+/g,' ').trim();};
  const line=r=>{const t=plain(r.querySelector('.hp-lead .k1,.verdict,.pl-lead')),m=/^[\s\S]*?[.!?](?=\s|$)/.exec(t),s=m?m[0]:t;return s&&!/\?$/.test(s)?s:plain(r.querySelector('.axb-t'))||plain(hd.querySelector('.sub,small.num'));};
  const place=()=>{q=0;let on=false;if(hd&&hd.isConnected&&box.scrollTop>0)on=hd.getBoundingClientRect().bottom<=box.getBoundingClientRect().top+pinTop();bar.classList.toggle('on',on);};
  const fill=()=>{const r=root();box.style.setProperty('--pin',pinTop()+'px');hd=r?r.querySelector('.ch,.ctx'):null;if(hd){cl=hd.querySelector('.x')||r.querySelector('#rk-back');bar.querySelector('b').textContent=plain(hd.querySelector('h3'));bar.querySelector('p').textContent=line(r);const ak=hd.dataset.art||'',am=bar.querySelector('.cb-m');if(am.dataset.k!==ak){am.dataset.k=ak;am.hidden=!ak;am.innerHTML=ak?ART.mark(ak):'';}bx.hidden=!cl;const g=hd.style.getPropertyValue('--g');if(g)bar.style.setProperty('--g',g);else bar.style.removeProperty('--g');}place();};
  bx.onclick=()=>{if(cl)cl.click();};
  box.addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(place);},{passive:true});addEventListener('resize',fill);
  const mo=new MutationObserver(fill);for(const el of [$('#mbody'),$('#card'),$('#rkbody')])if(el)mo.observe(el,{childList:true});mo.observe(pan,{attributes:true,attributeFilter:['data-tab']});fill();}}
const TABTOP={};
function setTab(t){const P_=$('#panel'),B_=$('#pbody'),was=P_.dataset.tab;if(t==='sel'&&!$('#card').innerHTML)t='area';if(was!==t){TABTOP[was]=B_.scrollTop;}P_.dataset.tab=t;$$('#ptabs button').forEach(b=>{b.setAttribute('aria-selected',b.dataset.tab===t);if(b.dataset.tab==='sel')b.disabled=!$('#card').innerHTML;});
  if(t==='area')renderPanel();if(t==='layers')renderLayers();if(LISTTAB&&(t==='lists'||was==='lists'))LISTTAB(t);if(was!==t&&t!=='sel')keepTop(TABTOP[t]||0);}
let LISTTAB=null;/* set by RANKS */
$$('#ptabs button').forEach(b=>b.onclick=()=>{setTab(b.dataset.tab);if(sheetLevel()===0)setSheet(1);});
const tog=(id,on,label,tip)=>'<label class="sw" data-tip="'+esc(tip)+'"><input type="checkbox" id="'+id+'"'+(on?' checked':'')+'><span>'+label+'</span></label>';
/* the skyline above a neighbourhood's profile and the city's, from the same figures as the card */
function skyOf(h){const S_=HP.stats(),a=h>=0?S_[h]:null,t=S_.filter(q=>q.pop>=2000),m=k=>t.reduce((s,q)=>s+q[k]*q.pop,0)/t.reduce((s,q)=>s+q.pop,0),q=a||{dens:m('dens'),shade:m('shade'),act:m('act'),loud:m('loud')};
  const sea=!a||HOODS[h].rings.some(r=>{for(let i=0;i<r.length;i+=2)for(let k=0;k<BL.sea.n;k++)if(inRing(BL.sea.xy.subarray(BL.sea.st[k],BL.sea.st[k+1]),r[i]-120,r[i+1]))return true;return false;});return GROUND.skyline({dens:q.dens,shade:q.shade,act:q.act,loud:q.loud,sea,seed:101+(h+1)*7919});}
let SKYK=null;
function bindSky(mb){const k=mb.querySelector('.gsky');if(!k)return;const id=S.selHood+'';if(SKYK!==id){SKYK=id;GROUND.rush(k,1300);}k.onclick=()=>GROUND.rush(k,1300);}
function renderPanel(){if(!AREA)computeArea();const mb=$('#mbody');let h=areaTitle();const m=S.mode,ed=AREA.ed;
  if(S.origin){mb.innerHTML=h+'<section><p class="note">מוצגים זמני ההליכה מהכתובת שבחרתם. הפרטים בלשונית "נבחר".</p></section>';bindPanel(mb);return;}
  if(AREA.len<50){mb.innerHTML=h+'<section class="empty"><p>אין רחובות של העיר באזור שעל המסך.</p><button class="go" id="e-fit">חזרה לכל העיר</button></section>';$('#e-fit').onclick=()=>{const t=fitBB(FIT);flyTo(t.cx,t.cy,t.s);};return;}
  if(m==='score'){
    const bar=(v,cv)=>'<span class="cb"><i style="width:'+(v===v?Math.max(3,v*100):0).toFixed(0)+'%;background:'+(v===v?colRG(v):'#d8d3c8')+'"></i>'+(cv===cv?'<b class="cref" style="right:'+(cv*100).toFixed(1)+'%" data-tip="ממוצע העיר: '+Math.round(cv*100)+'"></b>':'')+'</span>';
    const city=cityView(),hd=S.selHood;
    if(hd>=0||city)try{h+=skyOf(hd);}catch(e){console.error(e);}
    if(hd>=0)h+=hoodProfileHTML(hd);else if(city)h+='<section class="hp"><div class="hp-txt"><div class="hp-lead"><p><b class="k1">את מי הרחוב הזה משרת, ואת מי הוא מעכב?</b> זו השאלה שלפיה קיבל כאן ציון כל רחוב בתל אביב-יפו. אפשר לבחור רחוב או שכונה, או להתחיל מכאן:</p></div></div></section>';
    const pkH=hd>=0&&HP.isPark(hd);if(pkH)try{h+=HP.parkHTML(hd);}catch(e){console.error(e);}
    h+='<section'+(pkH?' hidden':'')+'>'+scoreStrip({tot:meanN(ed,e=>LS.score[e]),tot0:S.future?meanN(ed,e=>LST.score[e]):null,val:k=>meanN(ed,e=>LS[k][e]),val0:S.future?k=>meanN(ed,e=>LST[k][e]):null,ref:city?null:k=>CITY.lens[k],city:city?null:CITY.lens.score});
    if(S.lens)h+='<div class="crs">'+lensComps(S.lens).map(c=>{const cv=meanN(ed,e=>CF[c.k][e]);return '<div class="cr sub n3" data-tip="'+esc(c.tip)+'"><span class="cn">'+c.label+(c.w?' <small class="w">'+c.w+'</small>':'')+(S.future?dlt(cv,meanN(ed,e=>CFT[c.k][e])):'')+'</span>'+bar(cv,CITY.comp[c.k])+'<span class="cv num">'+(cv===cv?Math.round(cv*100):'—')+'</span></div>';}).join('')+'</div>';
    h+='</section>';
    if(hd>=0&&!pkH)try{h+=ARG.html('h'+hd+S.future+(S.lens||''),ARG.hoodClaims(hd));}catch(e){console.error(e);}
    else if(city)try{h+=ARG.html('city'+S.future+(S.lens||''),ARG.cityClaims());}catch(e){console.error(e);}
    if(S.future)h+=futureSection(ed);
    if(S.lens==='walk')h+='<section><div class="tgl">'+tog('t-cand',S.showCand,'מעברי חצייה מוצעים','בלוקים ארוכים בכביש ראשי בלי מקום לחצות')+tog('t-nwk',S.showNwk,'חיבורי שכונה להליכה','רחובות שקטים בתוך השכונות, ליד סביבת הליכה, שאם ישתפרו יקרבו אליה הכי הרבה תושבים')+'</div></section>'+crossSection()+(S.showNwk?nbrSection(NWCAND,'walk'):'');
    if(S.lens==='bike')h+='<section><div class="tgl">'+tog('t-cand',S.showCand,'חוליות חסרות','מקטעים בלי שביל, עד 800 מ׳, שיחברו בין שני שבילים נפרדים')+tog('t-nbr',S.showNbr,'חיבורי שכונה לאופניים','שלב נוסף: רחובות בתוך השכונות שיחברו הכי הרבה תושבים לרשת השבילים')+'</div></section>'+bikeCandSection()+(S.showNbr?nbrSection(NBCAND,'bike'):'');
    if(S.lens==='transit')h+='<section><div class="tgl">'+tog('t-cand',S.showCand,'הצעות לנת״צ','מקטעים עמוסים ואיטיים בלי נת״צ')+'</div></section>'+candSection();
    const mL=ed.length>20000?500:ed.length>4000?300:150;/* a city or district list of 150 m alleys says little: longer floor over larger areas */const rk=streetRank(ed,e=>SCORE[e],mL);if(rk.length>=6){const best=[...rk].sort((a,b)=>b.v-a.v||b.len-a.len).slice(0,3),worst=[...rk].sort((a,b)=>a.v-b.v||b.len-a.len).slice(0,3);
      const R0=S.future?new Map(streetRank(ed,e=>LST[S.lens||'score'][e],mL).map(o=>[o.s,o.v])):null;const rv=o=>Math.round(o.v*100)+(R0&&R0.has(o.s)?dlt(o.v,R0.get(o.s)):'');
    h+='<section>'+lbl('הרחובות הטובים כאן','ציון '+lensName())+streetRows(best,rv,o=>colScore(o.v))+'<button class="ax-f" data-slist="best" data-ml="'+mL+'">לרשימה המלאה, מהטוב ביותר</button>'+lbl('הרחובות החלשים כאן','')+streetRows(worst,rv,o=>colScore(o.v))+'<button class="ax-f" data-slist="worst" data-ml="'+mL+'">לרשימה המלאה, מהגרוע ביותר</button><button class="ax-f" data-slist="all">כל הרשימות: שקט, צל, עסקים, מסלולים</button>'+'</section>';}
    if(hd>=0)h+='<section id="hfix">'+lbl('מה יתקן כאן','גודל השינוי')+'<div class="srank"></div></section>';
  }
  else if(m==='walk'){
    h+='<section><div class="seg2 s3"><button data-acc="0" aria-pressed="'+(!S.access&&!S.wnet)+'">זמן הליכה</button><button data-wn="1" aria-pressed="'+!!S.wnet+'" data-tip="סביבות הליכה: רשתות של רחובות טובים, שבילים, גנים וכיכרות שמחוברים זה לזה. כל רשת נפתחת כמקשה אחת">סביבות הליכה</button><button data-acc="1" aria-pressed="'+(S.access&&!S.wnet)+'" data-tip="רחובות הולכי רגל ומקומות שהעירייה סימנה כנגישים">נגישות</button></div></section>';
    if(S.wnet)h+=netSection('walk');
    else if(!S.access){const opts=[['basket','כל הצרכים']].concat(['food','pharmacy','clinic','kinder','school','park','cafe','bigpark','shelter'].map(k=>[k,CAT[k].label]));
      h+='<section>'+lbl('זמן הליכה אל')+'<div class="chips">'+opts.map(([k,l])=>'<button class="chip" data-svc="'+k+'" aria-pressed="'+(S.svc===k)+'">'+l+'</button>').join('')+'</div></section>';
      const d=S.svc==='basket'?BASKET:D[S.svc];let p5=0,p10=0,p15=0,pt=0;const worst={};for(const j of AREA.ad){const t=(d[ANODE[j]]+AOFF[j])/80,w=APOP[j];pt+=w;if(t<=5)p5+=w;if(t<=10)p10+=w;if(t<=15)p15+=w;
        if(S.svc==='basket'){let mk=null,mv=-1;for(const k of DAILY){const v=D[k][ANODE[j]];if(v>mv){mv=v;mk=k;}}worst[mk]=(worst[mk]||0)+w;}}
      pt=pt||1;h+='<section>'+lbl('תושבים בהישג יד','לפי אומדן אוכלוסייה')+hbar(p5,pt,colMin(3),'עד 5 דק׳ · '+Math.round(p5/pt*100)+'%')+hbar(p10,pt,colMin(9),'עד 10 דק׳ · '+Math.round(p10/pt*100)+'%')+hbar(p15,pt,colMin(14),'עד 15 דק׳ · '+Math.round(p15/pt*100)+'%');
      if(S.svc==='basket'){const w=Object.entries(worst).sort((a,b)=>b[1]-a[1]);if(w.length)h+='<p class="big-t" data-tip="לכל כתובת: איזה מבין 7 הצרכים הוא הרחוק ביותר, כלומר זה שקובע כמה צריך ללכת">הצורך הרחוק ביותר כאן: <b>'+CAT[w[0][0]].label+'</b>, עבור '+Math.round(w[0][1]/pt*100)+'% מהתושבים.</p>';}
      h+='</section>';}
    else{const fk=sumE(ed,e=>EPED[e]===1)/1000,pk=sumE(ed,e=>EPED[e]===2)/1000;const cnt=a=>a.filter(o=>AREA.f(o.x,o.y));const tl=cnt(ACC.toilets);
      h+='<section>'+tiles([[fk.toFixed(1),'ק״מ רחובות הולכי רגל','סגירה מלאה לרכב. עוד '+pk.toFixed(1)+' ק״מ בסגירה חלקית לפי תמרור.'],[tl.filter(o=>o.d>0).length,'שירותים עם תא נכים','מתוך '+tl.length+' מתקני שירותים ציבוריים באזור'],[cnt(ACC.play).length+cnt(ACC.parks).length,'גנים נגישים',cnt(ACC.play).length+' גני משחקים ו-'+cnt(ACC.parks).length+' גינות שסומנו כנגישים']])+'</section>'+
        '<section><p class="note warn">אין שכבה פתוחה ומאומתת על רוחב מדרכות, הנמכות מדרכה, שיפועים או חניות נכים ברחוב. לכן המפה לא מדרגת רחובות לפי נגישות, ומראה רק את מה שסומן במפורש.</p></section>';}}
  else if(m==='bus'){let ns=0,dep=0;for(let i=0;i<NSTOP;i++)if(AREA.f(BUSSTOPS.xy[2*i],BUSSTOPS.xy[2*i+1])){ns++;dep+=BUSSTOPS.peak[i]/2;}
    const busKm=sumE(ed,e=>EBUSP[e]>0)/1000,laneKm=sumE(ed,e=>EBL[e])/1000,busy=sumE(ed,e=>EBUSP[e]>=120),busyNo=sumE(ed,e=>EBUSP[e]>=120&&!EBL[e]);
    h+='<section><div class="tgl">'+(OB?tog('t-speed',S.busSpeed,'מהירות בפועל','צביעת רחובות האוטובוס לפי המהירות שנמדדה בבקרים של 14–17.12.2026, ממיקומי האוטובוסים במאגר Open Bus'):'')+tog('t-wk',S.weekend,'קווי סופ״ש','קווי "נעים בסופ״ש" של העירייה, שפועלים בשבת')+(CAND.length?tog('t-cand',S.showCand,'הצעות לנת״צ','מקטעים עמוסים בלי נת״צ שבהם האוטובוסים מאבדים הכי הרבה זמן בפקק, מסומנים בקו סגול מקווקו'):'')+'</div></section>';
    h+='<section>'+tiles([[nice(dep),'יציאות בשעת שיא',ns+' תחנות באזור. ממוצע לשעה בין 7:00 ל-9:00, לפי לוח הזמנים הרשמי'],[laneKm.toFixed(1),'ק״מ נת״צ','מתוך '+busKm.toFixed(1)+' ק״מ רחובות עם קווי אוטובוס כאן'],[busy?Math.round(busyNo/busy*100)+'%':'—','מהרחובות העמוסים בלי נת״צ','רחובות שעוברים בהם 60 אוטובוסים ומעלה בשעת שיא, בשני הכיוונים']])+'</section>';
    h+=ED_OB_AREA(ed);h+=candSection();
    const rk=streetRank(ed,e=>EBUSP[e]/2,80).filter(o=>o.v>=40);const noLane=rk.map(o=>({...o,lane:shareE(Array.from(ed).filter(e=>ES[e]===o.s),e=>EBL[e])})).filter(o=>o.lane<30).sort((a,b)=>b.v-a.v).slice(0,4);
    if(noLane.length)h+='<section>'+lbl('עמוסים ובלי נת״צ','אוטובוסים לשעה')+streetRows(noLane,o=>Math.round(o.v),o=>'#121212')+'</section>';}
  else if(m==='rail'){const st=P.rail_future;const inS=[];for(let i=0;i<st.n.length;i++)if(AREA.f(st.xy[2*i],st.xy[2*i+1])&&stationOn(i))inS.push(i);
    let p10n=0,p10f=0,pt=0;for(const j of AREA.ad){pt+=APOP[j];if((D.rail_now[ANODE[j]]+AOFF[j])/80<=10)p10n+=APOP[j];if((D.rail_future[ANODE[j]]+AOFF[j])/80<=10)p10f+=APOP[j];}pt=pt||1;
    h+='<section><div class="tgl">'+tog('t-iso',S.railIso,'טווח הליכה לתחנות','צביעת הרחובות לפי דקות הליכה לתחנה הקרובה')+'</div></section>';
    h+='<section>'+lbl('תושבים עד 10 דק׳ הליכה מתחנה')+hbar(p10n,pt,'#c9c4b8','היום · '+Math.round(p10n/pt*100)+'%')+hbar(p10f,pt,'#a8a29e','עם הסגול והירוק · '+Math.round(p10f/pt*100)+'%')+'</section>';
    if(inS.length){const rows=inS.map(i=>{const l=st.l[i],g=(l==='אדום'||l==='rail')?gtfsRail(st.xy[2*i],st.xy[2*i+1],l==='rail'?[2]:[0]):null;return{i,l,pk:g?g.peakH:-1};}).sort((a,b)=>b.pk-a.pk);
      h+='<section>'+lbl('תחנות כאן','רכבות לשעה בשיא')+'<div class="srank">'+rows.slice(0,10).map(o=>'<button data-st="'+o.i+'"><i style="background:'+(LINECOL[o.l]||'#121212')+';border-radius:50%"></i><span>'+esc(st.n[o.i])+'</span><b class="num">'+(o.pk>=0?Math.round(o.pk):'בביצוע')+'</b></button>').join('')+'</div></section>';}
    else h+='<section class="empty"><p>אין תחנות מסילה באזור שעל המסך.</p></section>';}
  else if(m==='bike'&&S.bnet)h+=netSegB()+netSection('bike');
  else if(m==='bike'){h+=netSegB();if(S.bscore)h+='<section class="tight">'+how((S.future?'ב-2031: ':'')+'כל רחוב צבוע לפי ציון האופניים שלו. ציון גבוה דורש שביל. ברחוב בלי שביל הרחוב עצמו שווה עד 55, ועוד עד 10 על נוחות. חד-סטרי שנמדד צר מדי לרכיבה נגד הכיוון שווה 30, וחד-סטרי שאפשר לרכוב בו נגד הכיוון שווה 55 כמו רחוב שקט דו-סטרי.')+'</section>';const km=sumE(ed,e=>EBK[e])/1000,sh=shareE(ed,e=>EBK[e]);
    h+='<section><div class="tgl">'+tog('t-cand',S.showCand,'חוליות חסרות','מקטעים בלי שביל, עד 800 מ׳, שיחברו בין שני שבילים נפרדים, מדורגים לפי כמה שביל יצטרף לרשת')+tog('t-nbr',S.showNbr,'חיבורי שכונה לאופניים','שלב נוסף: רחובות בתוך השכונות שיחברו הכי הרבה תושבים לרשת השבילים')+'</div></section>';
    h+='<section>'+tiles([[km.toFixed(1),'ק״מ רחוב עם שביל','אורך מקטעי הרחוב שיש בהם שביל או נתיב אופניים, לפי השכבה העירונית'],[Math.round(sh)+'%','מהרחובות כאן',Math.round(shareE(CITY.all,e=>EBK[e]))+'% בכל העיר'],[Math.round(shareE(ed,e=>EBK[e]&&BDK[e]===2))+'%','עם שביל בשני כיוונים','שביל דו-סטרי, או שני שבילים חד-סטריים משני צדי הרחוב']])+'</section>';
    const rk=streetRank(ed,e=>(NACT[E[2*e]]+NACT[E[2*e+1]])/2,250).map(o=>({...o,b:shareE(Array.from(ed).filter(e=>ES[e]===o.s),e=>EBIKE[e])})).filter(o=>o.b<20).sort((a,b)=>b.v-a.v).slice(0,4);
    h+=bikeNetSection(ed)+bikeCandSection()+(S.showNbr?nbrSection(NBCAND,'bike'):'');
    if(rk.length)h+='<section>'+lbl('רחובות מסחריים בלי שביל','עסקים ב-100 מ׳')+streetRows(rk,o=>Math.round(o.v),o=>'#121212')+'</section>';}
  else if(m==='shade'){const sh=meanE(ed,e=>SH[e]);h+='<section>'+tiles([[Math.round(sh)+'%','מאורך הרחובות מוצל',Math.round(meanE(CITY.all,e=>SH[e]))+'% בכל העיר',colRG(sh/60)],[Math.round(shareE(ed,e=>SH[e]<15))+'%','כמעט בלי צל','פחות מ-15% מהמקטע מוצל']])+'</section>';
    const rk=streetRank(ed,e=>SH[e],200).map(o=>({...o,a:meanE(Array.from(ed).filter(e=>ES[e]===o.s),e=>(NACT[E[2*e]]+NACT[E[2*e+1]])/2)})).filter(o=>o.a>=8).sort((a,b)=>a.v-b.v).slice(0,4);
    if(rk.length)h+='<section>'+lbl('רחובות מסחריים חשופים לשמש','% בצל')+streetRows(rk,o=>Math.round(o.v)+'%',o=>colRG(o.v/60))+'</section>';}
  else if(m==='car'){let oa=0,on=0,cn=0,av=0,an=0;for(const o of LOTS){if(!AREA.f(o.x,o.y))continue;if(o.k===0){oa+=o.a;on++;}else cn++;}for(const o of AHZ){if(AREA.f(o.x,o.y)){an++;av+=o.v||0;}}
    /* rethink-3: 'נוחות לנהגים' (streets coloured by public parking within 400 m) removed, spec section 9. The layer shows traffic only */ S.carView='traffic';
    h+='<section>'+(oa?'<div class="ax-c in solo">'+ARG.V_.pitches(oa)+'</div>':'')+tiles([[nice(oa),'מ״ר חניונים פתוחים',on+' חניונים מורשים לא מקורים (רישוי עסקים, סעיף 8.6ב)','#121212'],[nice(av),'מקומות חניה ציבוריים',an+' חניוני אחוזות החוף ותושבים, ו-'+cn+' חניונים מקורים או תת-קרקעיים'],[Math.round(shareE(ed,e=>ENOISE[e]>=4&&EPED[e]!==1))+'%','מהרחובות מעל '+LRI('65 dB'),Math.round(shareE(CITY.all,e=>ENOISE[e]>=4&&EPED[e]!==1))+'% בכל העיר']])+
      how('חניה ברחוב: אין נתון עירוני פתוח על מספר המקומות או על השטח שהם תופסים, ולכן היא לא מוצגת.')+'</section>';}
  else if(m==='build'){const rows=PERM.rows.filter(r=>AREA.f(r[0],r[1]));const units=[0,0,0,0,0],cnt=[0,0,0,0,0];for(const r of rows){cnt[r[2]]++;units[r[2]]+=r[3]||0;}const cs=CONSTR.filter(o=>AREA.f(o.x,o.y)).length,tb=TABA.filter(t=>AREA.f(t.x,t.y)).length,af=AFF.filter(o=>AREA.f(o.x,o.y));
    const items=[['constr','אתרי בנייה',cs,'#121212'],['permits','בקשות והיתרים',rows.length,'#77746c'],['taba','תכניות',tb,'#a8a49a'],['afford','דיור בהישג יד',af.length,'#fff']];
    h+='<section>'+lbl('מה להציג')+'<div class="chips">'+items.map(([k,l,n,c])=>'<button class="chip" data-b="'+k+'" aria-pressed="'+S.build.has(k)+'"><i style="background:'+c+'"></i>'+l+' <small class="num">'+nice(n)+'</small></button>').join('')+'</div></section>';
    const mu=Math.max(1,...units.slice(0,3));h+='<section>'+lbl('יחידות דיור בבקשות ובהיתרים')+[0,1,2].map(i=>hbar(units[i],mu,PSTG_COL[i],PERM.stages[i]+' · '+nice(units[i])+' יח״ד')).join('')+how('לפי מספר יחידות הדיור שנרשם בכל בקשה.')+'</section>';}
  if(destOn()){const dv=DEST.map((o,i)=>i).filter(i=>AREA.f(DEST[i].x,DEST[i].y));
    if(dv.length)h+='<section>'+lbl('יעדים כאן','נגישות בכל אמצעי')+'<div class="dests">'+dv.slice(0,10).map(i=>'<button data-d="'+i+'" data-tip="'+esc(DICON[DCAT[i]].l)+'">'+dIconSVG(DCAT[i])+esc(DEST[i].n)+'</button>').join('')+(dv.length>10?'<span class="note">ועוד '+(dv.length-10)+'. התקרבו או חפשו.</span>':'')+'</div></section>';}
  mb.innerHTML=h;bindPanel(mb);if(m==='score')ARG.bind(mb);}
function renderLayers(){const lb=$('#lbody');if(!AREA)computeArea();
  let h='<section>'+lbl('תצוגה')+'<div class="tgl col">'+tog('l-hood',S.hoodLines,'גבולות שכונות','קו דק סביב כל שכונה')+tog('l-can',!!S.canopy,'חופות עצים (צל)','כתמי הצל של העצים לפי סקר החופות 2024, מזום של שכונה. במצב צל הם מוצגים תמיד')+'</div></section>';
  const F=focusOf();h+='<section>'+lbl('מקומות על המפה',F?'כמה יש לאורך '+esc(F.name):'כמה יש באזור שעל המסך')+'<div class="chips">'+PCATS.filter(p=>p.k!=='dest').map(p=>{const s=poiSet(p.k),n=s.xy.length/2;let c=0;for(let i=0;i<n;i++){if(s.g&&s.g[i])continue;if(F?poiKeep(p.k,s.xy[2*i],s.xy[2*i+1]):AREA.f(s.xy[2*i],s.xy[2*i+1]))c++;}return '<button class="chip" data-p="'+p.k+'" aria-pressed="'+S.pois.has(p.k)+'">'+poiIcon(p)+p.label+' <small class="num">'+nice(c)+'</small></button>';}).join('')+'</div><p class="note">'+(F?(F.k==='walk'?'בתי קפה, מסעדות, מכולות ובתי מרקחת מוצגים רק כשהרחוב שהם עומדים עליו שייך לסביבה (ציון 60+) ואין עד 30 מ׳ מהם כביש עמוס (30+ אוטובוסים בשעה, או כביש ראשי בציון מתחת ל-50)'+(S.future?'':' או עד 25 מ׳ מהם אזור עבודות של הקו הסגול או הירוק')+'. מודגשים, בעיגול גדול עם מסגרת: בגינה, ברחוב בלי מכוניות או ברחוב שקט. שאר המקומות: עד 100 מ׳ מהסביבה. ':'מוצגים רק מקומות שעד '+F.R+' מ׳ מהדרך או מהרשת שבחרתם. ')+'סגירת הכרטיס מחזירה את כל המקומות. ':'')+'בזום רחוק נקודות צפופות מקובצות לעיגול עם מספר. לחיצה עליו מקרבת.</p></section>';
  lb.innerHTML=h;
  $('#l-hood').onchange=e=>{S.hoodLines=e.target.checked;bump();};$('#l-can').onchange=e=>{S.canopy=e.target.checked;bump();};
  lb.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const k=b.dataset.p;S.pois.has(k)?S.pois.delete(k):S.pois.add(k);bump();renderLayers();});}
function bindPanel(mb){const x=$('#hood-x');if(x)x.onclick=()=>selectHood(-1);if(typeof FIX!=='undefined'&&FIX.hoodSection)FIX.hoodSection(mb);
  mb.querySelectorAll('.sx-l').forEach(el=>el.onclick=()=>{setLens(el.dataset.lens);renderPanel();cardLens();});
  bindStreetList(mb);bindSky(mb);
  mb.querySelectorAll('[data-svc]').forEach(b=>b.onclick=()=>{S.svc=b.dataset.svc;recolor();updateLegend();renderPanel();});
  mb.querySelectorAll('[data-acc]').forEach(b=>b.onclick=()=>{S.access=b.dataset.acc==='1';S.wnet=false;if(S.ent&&S.ent.t==='wnw')closeCard(true);recolor();updateLegend();renderPanel();});
  mb.querySelectorAll('[data-wn]').forEach(b=>b.onclick=()=>{S.wnet=true;S.access=false;recolor();updateLegend();renderPanel();bump();});
  mb.querySelectorAll('[data-bnet]').forEach(b=>b.onclick=()=>{S.bnet=b.dataset.bnet==='1';S.bscore=b.dataset.bnet==='s';if(!S.bnet&&S.ent&&(S.ent.t==='bnet'||S.ent.t==='bnw'))closeCard(true);bump();updateLegend();renderPanel();});
  bindNet(mb);
  mb.querySelectorAll('[data-cv]').forEach(b=>b.onclick=()=>{S.carView=b.dataset.cv;recolor();updateLegend();renderPanel();});
  mb.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const k=b.dataset.b;S.build.has(k)?S.build.delete(k):S.build.add(k);bump();renderPanel();updateLegend();});
  mb.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>destCard(+b.dataset.d));
  mb.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{const i=+b.dataset.st;stationCard(i);});
  
  const tdl=$('#t-delta');if(tdl)tdl.onchange=()=>{S.showDelta=tdl.checked;recolor();updateLegend();renderPanel();};
  const ti=$('#t-iso');if(ti)ti.onchange=()=>{S.railIso=ti.checked;recolor();updateLegend();};
  const tw=$('#t-wk');if(tw)tw.onchange=()=>{S.weekend=tw.checked;bump();};
  const tcd=$('#t-cand');if(tcd)tcd.onchange=()=>{S.showCand=tcd.checked;bump();updateLegend();};
  const tnb=$('#t-nbr');if(tnb)tnb.onchange=()=>{S.showNbr=tnb.checked;bump();updateLegend();renderPanel();};
  const tnw=$('#t-nwk');if(tnw)tnw.onchange=()=>{S.showNwk=tnw.checked;bump();updateLegend();renderPanel();};
  mb.querySelectorAll('[data-cand]').forEach(b=>b.onclick=()=>candCard(+b.dataset.cand));bindInterventions(mb);
  const ts=$('#t-speed');if(ts)ts.onchange=()=>{S.busSpeed=ts.checked;bump();updateLegend();};
  bindStreetRows(mb);}
function selectHood(i,fly){if(S.mlHi)S.mlHi=null;/* a phrase lit in one neighbourhood's text does not stay on in the next */if(i>=0&&$('#card').innerHTML){if(S.origin)clearOrigin();else closeCard(true);}const moved=S.selHood!==i;S.selHood=i;AREA=null;vpKey='';bump();computeArea();if(moved)TABTOP.area=0;setTab('area');if(moved)keepTop(0);if(i>=0&&fly){const t=fitBB(HOODS[i].bb,40);flyTo(t.cx,t.cy,Math.min(t.s,1.4));}}

/* ================= mobile: the panel is a draggable bottom sheet ================= */
const isMobile=()=>window.innerWidth<=980;
let SHEET=1;const sheetLevel=()=>isMobile()?SHEET:2;
function setSheet(l){if(!isMobile())return;SHEET=l;const G=$('.ex-grid').clientHeight;const h=[116,Math.round(G*0.48),Math.round(G*0.9)][l];$('#panel').style.height=h+'px';}
{const hd=$('#sheet-h'),pn=$('#panel');let st=null;
  hd.addEventListener('pointerdown',e=>{if(!isMobile())return;st={y:e.clientY,h:pn.offsetHeight,t:performance.now()};hd.setPointerCapture(e.pointerId);pn.style.transition='none';});
  hd.addEventListener('pointermove',e=>{if(!st)return;const G=$('.ex-grid').clientHeight;pn.style.height=clamp(st.h-(e.clientY-st.y),96,G*0.94)+'px';});
  const end=e=>{if(!st)return;pn.style.transition='';const G=$('.ex-grid').clientHeight,h=pn.offsetHeight,dy=e.clientY-st.y;let l;
    if(Math.abs(dy)<6){l=SHEET===0?1:SHEET===1?2:0;}else{const sn=[116,G*0.48,G*0.9];l=sn.reduce((bi,v,i)=>Math.abs(v-h)<Math.abs(sn[bi]-h)?i:bi,0);}st=null;setSheet(l);};
  hd.addEventListener('pointerup',end);hd.addEventListener('pointercancel',end);
  window.addEventListener('resize',()=>{if(isMobile())setSheet(SHEET);else pn.style.height='';});}
/* ================= map controls ================= */
$('#zin').onclick=()=>flyTo(V.cx,V.cy,clampS(V.s*1.8));$('#zout').onclick=()=>flyTo(V.cx,V.cy,clampS(V.s/1.8));
$('#zfit').onclick=()=>{const t=fitBB(FIT);flyTo(t.cx,t.cy,t.s);};
$('#t3d').onclick=()=>{S.tilt=S.tilt?0:1;$('#t3d').setAttribute('aria-pressed',!!S.tilt);if(S.tilt){const s=Math.max(V.s,1.0);flyTo(V.cx,V.cy,s,900,0.55);}else flyTo(V.cx,V.cy,V.s,600,1);bump();};
$('#tins').onclick=()=>{S.inspect=!S.inspect;$('#tins').setAttribute('aria-pressed',S.inspect);updateHint();if(!S.inspect){S.hover=null;hideTip();dirty=true;}};

/* ================= point analysis (address search or "walk from here") ================= */
function setOrigin(x,y,label,node,offd){let n=node,o=offd;if(n==null){const nn=nearestNode(x,y,300);if(!nn)return;n=nn.n;o=nn.d;}
  S.origin={x,y,n,o,label:label||null,hood:hoodAt(x,y)};S.odist=dijkstra([n],[o]);computeNearest();recolor();updateLegend();renderPoint();updateHint();if(V.s<0.3)flyTo(x,y,0.42);}
function computeNearest(){const d=S.odist,res=[];for(const c of CATS){const p=P[c.k];let bi=-1,bt=Infinity,c15=0;const seen=new Set();
  for(let i=0;i<p.n.length;i++){const t=(d[p.node[i]]+p.off[i])/80;if(t<bt){bt=t;bi=i;}if(t<=15){const key=p.g[i]?'g'+p.n[i]:i;if(!seen.has(key)){seen.add(key);c15++;}}}res.push({k:c.k,i:bi,t:bt,c15});}S.nearest=res;}
function clearOrigin(silent){S.origin=null;S.odist=null;S.nearest=null;if($('#card').innerHTML)closeCard(true);if(!silent){recolor();updateLegend();renderPanel();updateHint();}}
function renderPoint(){const o=S.origin;if(!o)return;S.ent={t:'point'};const R=Object.fromEntries(S.nearest.map(r=>[r.k,r])),daily=DAILY.map(k=>R[k]);
  const row=r=>{const c=CAT[r.k],p=P[r.k];const nm=r.i>=0?((p.n[r.i]||'')+(p.a[r.i]?' · '+p.a[r.i]:'')):'';return '<div class="row"><span class="c">'+c.label+'</span><span class="t num">'+fmtMin(r.t)+'</span><span class="n">'+esc(nm)+'</span><span class="meter"><i style="width:'+Math.min(100,r.t/20*100).toFixed(1)+'%;background:'+colMin(r.t)+'"></i></span></div>';};
  let e=-1,bd=60;for(let q=0;q<M;q++){if(Math.abs(EMX[q]-o.x)>120||Math.abs(EMY[q]-o.y)>120||!goodName(SNAMES[ES[q]]))continue;const d=segD(o.x,o.y,q);if(d<bd){bd=d;e=q;}}
  showCard(head(o.label||'נקודה שבחרתם במפה',o.hood?esc(o.hood.name):'')+PCL.html('pt'+o.n+S.future,PCL.point(o,{R,daily,e,dist:S.odist}))+
    '<section>'+fold('כל המרחקים',daily.concat(['bus','rail_now','rail_future','bigpark','shelter'].map(k=>R[k])).map(row).join('')+
    '<p class="note">ברדיוס 15 דקות הליכה: '+fmt.format(R.food.c15)+' חנויות מזון, '+fmt.format(R.cafe.c15)+' בתי קפה ומסעדות, '+fmt.format(R.kinder.c15)+' גני ילדים, '+fmt.format(R.bus.c15)+' תחנות אוטובוס.</p>',12)+'</section>',
    p=>{PCL.bind(p);$('#c-close').onclick=()=>clearOrigin();});}
/* housing units with a permit or under construction in the area on screen (2031 residents, upper bound) */
function areaUnits(){let u=0;for(const r of PERM.rows)if((r[2]===1||r[2]===2)&&r[3]>0&&AREA.f(r[0],r[1]))u+=r[3];return u;}
const netSegB=()=>'<section><div class="seg2 s3"><button data-bnet="s" aria-pressed="'+(!S.bnet&&S.bscore)+'" data-tip="כל רחוב לפי ציון האופניים שלו, באותה סקאלה של הציון המשולב. ציון גבוה דורש שביל">ציון לכל רחוב</button><button data-bnet="0" aria-pressed="'+(!S.bnet&&!S.bscore)+'" data-tip="השבילים עצמם, לפי איכות">כל השבילים</button><button data-bnet="1" aria-pressed="'+!!S.bnet+'" data-tip="רשתות של שבילים טובים שמחוברים זה לזה, והדרכים הארוכות בתוכן. לחיצה על רשת פותחת אותה כמקשה אחת">הרשת החזקה</button></div></section>';

/* search: places, neighbourhoods, main roads, addresses */
/* ================= search: places, neighbourhoods, main roads, addresses ================= */
const norm=s=>s.replace(/["'״׳`\-–]/g,'').replace(/\s+/g,' ').trim();
const SN=ANAMES.map(norm);const byStreet=ANAMES.map(()=>[]);for(let j=0;j<NA;j++)byStreet[ASTR[j]].push(j);byStreet.forEach(a=>a.sort((x,y)=>ANUM[x]-ANUM[y]));
const alabel=j=>ANAMES[ASTR[j]]+' '+ANUM[j]+(AENT[j]&&AENT[j]!==' '&&AENT[j]!=='0'?AENT[j]:'');
let sugg=[],sel=-1;
$('#q').addEventListener('input',e=>{const q=norm(e.target.value),box=$('#sugg');if(q.length<2){box.style.display='none';sugg=[];return;}
  sugg=[];/* "הנמל" finds נמל תל אביב */const has=t=>{const n=norm(t);return n.includes(q)||(q.length>3&&q[0]==='ה'&&n.includes(q.slice(1)));};DEST.forEach((o,i)=>{if(has(o.n))sugg.push({t:'d',i,l:o.n,s:DICON[DCAT[i]].l});});
  const st=P.rail_future;const seenSt=new Set();st.n.forEach((n,i)=>{if(has(n)&&!seenSt.has(n)){seenSt.add(n);sugg.push({t:'s',i,l:'תחנת '+n,s:st.l[i]==='rail'?'רכבת':'קו '+st.l[i]});}});
  HOODS.forEach(h=>{if(HPOP[h.i]>=50&&has(h.name))sugg.push({t:'h',i:h.i,l:h.name,s:'שכונה'});});
  ROADS.forEach(r=>{const rv=String(r.raw).split(/\s+/).reverse().join(' '),al=[r.name,r.raw,rv,SNAMES0[r.sid]||'',String(r.name).replace(/^(דרך|שדרות|שד׳|שד')\s+/,'')].map(norm);if(al.some(x=>x.includes(q)))sugg.push({t:'r',i:r.i,l:r.name,s:'ציר ראשי'});});
  const m=q.match(/^(.*?)\s*(\d+)?\s*([א-ת])?$/),stn=(m&&m[1]||q).trim(),num=m&&m[2];
  /* any street (not only the main axes): opens its profile along the street */
  if(stn&&!num){const roadIds=new Set(ROADS.map(r=>r.sid)),hits=[];SNAMES.forEach((n,sid)=>{if(!goodName(n)||roadIds.has(sid)||!(SLEN[sid]>=60))return;const s=norm(n),rv=norm(SNAMES0[sid]);if(s.startsWith(stn)||rv.startsWith(stn))hits.push([0,s.length,sid]);else if(s.includes(stn)||rv.includes(stn))hits.push([1,s.length,sid]);});
    hits.sort((a,b)=>a[0]-b[0]||a[1]-b[1]).slice(0,4).forEach(h=>sugg.push({t:'st',i:h[2],l:SNAMES[h[2]],s:'רחוב · '+(SLEN[h[2]]>=1000?(SLEN[h[2]]/1000).toFixed(1)+' ק״מ':Math.round(SLEN[h[2]]/10)*10+' מ׳')}));}
  if(stn){const starts=[],inc=[];SN.forEach((s,i)=>{const rv=s.split(' ').reverse().join(' ');if(s.startsWith(stn)||rv.startsWith(stn))starts.push(i);else if(s.includes(stn)||rv.includes(stn))inc.push(i);});const streets=starts.sort((a,b)=>SN[a].length-SN[b].length).concat(inc).slice(0,5);
    for(const si of streets){let list=byStreet[si];if(num){list=list.filter(j=>String(ANUM[j]).startsWith(num));const ex=list.filter(j=>String(ANUM[j])===num);if(ex.length)list=ex;}for(const j of list.slice(0,num?8:3)){const l=alabel(j);if(sugg.some(g=>g.t==='a'&&g.l===l))continue;sugg.push({t:'a',i:j,l,s:AHOOD[j]<255?HOODS[AHOOD[j]].name:'כתובת'});if(sugg.length>=12)break;}if(sugg.length>=12)break;}}
  {const T={h:0,r:1,st:1,s:2,d:3,a:4},core=x=>norm(x).replace(/^(דרך|שדרות|תחנת|רחוב|שד) /,''),rk=g=>{const n=norm(g.l),c=core(g.l),z=num?q:stn;return (n===z||c===z?0:n.startsWith(z)||c.startsWith(z)?10:20)+T[g.t];};sugg=sugg.map((g,i)=>[rk(g),i,g]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2]);}
  sugg=sugg.slice(0,12);sel=sugg.length?0:-1;
  box.innerHTML=sugg.length?sugg.map((g,i)=>'<div role="option" data-i="'+i+'" class="'+(i===sel?'on':'')+'"><span>'+esc(g.l)+'</span><small>'+esc(g.s)+'</small></div>').join(''):'<div class="none"><span>לא נמצא</span><small>אפשר לחפש רחוב, כתובת (רחוב ומספר), שכונה, תחנה או יעד</small></div>';box.style.display='block';
  box.querySelectorAll('[data-i]').forEach(el=>el.onmousedown=ev=>{ev.preventDefault();pick(sugg[+el.dataset.i]);});});
$('#q').addEventListener('keydown',e=>{const box=$('#sugg');if(!sugg.length)return;if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();sel=(sel+(e.key==='ArrowDown'?1:-1)+sugg.length)%sugg.length;box.querySelectorAll('[data-i]').forEach((el,i)=>el.classList.toggle('on',i===sel));}
  if(e.key==='Enter'&&sel>=0){e.preventDefault();pick(sugg[sel]);}if(e.key==='Escape')box.style.display='none';});
$('#q').addEventListener('blur',()=>setTimeout(()=>$('#sugg').style.display='none',150));
function pick(g){$('#sugg').style.display='none';$('#q').value='';$('#q').blur();
  if(g.t==='d')destCard(g.i);else if(g.t==='s'){const st=P.rail_future;flyTo(st.xy[2*g.i],st.xy[2*g.i+1],Math.max(V.s,0.7));stationCard(g.i);}
  else if(g.t==='h')pickHood(g.i);else if(g.t==='r')openRoad(g.i);else if(g.t==='st'){const ed=streetEdges(g.i);openStreet(g.i,ed[ed.length>>1]);}
  else{const x=AXY[2*g.i],y=AXY[2*g.i+1];setOrigin(x,y,g.l,ANODE[g.i],AOFF[g.i]);flyTo(x,y,Math.max(V.s,0.45));}
  if(window.innerWidth<=980)mapEl.scrollIntoView({behavior:'smooth',block:'start'});}

/* the methods page below the map: every subject folds, the question first */
function method(){const R3=ARG.c3city();
  $('#method').innerHTML='<h3>איך זה חושב, ומה חסר</h3>'+
   '<div><h4>שלושת התנאים: מוצל, חי, שקט</h4><p>מדד שנבנה לאטלס בעקבות סקר "הרחובות הטובים" של מינהל התכנון, שבו צל, מגוון שימושים ושקט חזרו שוב ושוב כשאנשים תיארו רחוב אהוב. מקטע רחוב הוא <b>מוצל</b> כשלפחות חצי מהמדרכה בצל עצים, <b>חי</b> כשיש 6 עסקים פתוחים או יותר במרחק של עד 100 מ׳, ו<b>שקט</b> כשהרעש על המדרכה ביום הוא עד '+LRI('60 dB')+'. '+Math.round(R3.all*100)+'% מאורך הרחובות בעיר, '+Math.round(R3.km)+' ק״מ, עומדים בשלושתם. הספים הם בחירה של האטלס: עם סף רעש של '+LRI('65 dB')+' השיעור עולה לכ-10%. המדד לא נכנס לציון.</p>'+
   '<h4>הטיעונים בכרטיסים</h4><p>כל כותרת נבחרת ומנוסחת מהנתונים של אותו מקום: כמה הוא רחוק מהשכונה הטיפוסית, מתוך '+HP.stats().filter(q=>q.pop>=2000).length+' שכונות המגורים שיש בהן 2,000 תושבים ומעלה. "קיר" הוא כביש עמוס שקשה לחצות ושמשני צדיו שכונות שונות. מגרש כדורגל: 7,140 מ״ר. טויוטה קורולה: 4.63 על 1.78 מ׳, 8.2 מ״ר. האיורים בתוך הפסקאות מצוירים מהמספרים; המכוניות וההולכים שזזים על המפה הם להמחשה.</p><p>משפטי הפתיחה ב-'+PLACE_H.size+' שכונות וב-'+PLACE_S.size+' רחובות נכתבו ביד, לפי המקור שמקושר מתחתיהם: ברובם ויקיפדיה העברית. בשאר המקומות הפתיחה נבנית מהנתונים.</p><p>כל עסק נספר ברחוב של הכתובת שלו, בקטע הקרוב אליו. ל-99% מהעסקים ברישוי העירוני יש כתובת בשכבת הכתובות. לפני כן נספר כל עסק ברחוב הקרוב ביותר לנקודה שלו, וחנויות בפינה עברו לרחוב הצדדי: באצ״ל שבהתקווה נספרו 8 עסקים ל-100 מ׳ במקום 20.</p><p>בלוק שרשומים בו יותר מ-50 עסקים ל-100 מ׳ נספר כ-50: היתר יושבים בתוך בניין, כמו בתחנה המרכזית בלוינסקי או בדיזנגוף סנטר. הציון מלא כבר מ-15, ולכן הוא לא משתנה.</p><p>כשחצי מהעסקים של רחוב ומעלה, ו-15 לפחות, רשומים בכתובת אחת, הכרטיס אומר זאת ולא קורא לו רחוב מסחרי. גם זה משנה את הטקסט ולא את הציון, כי ברישוי אין הבחנה בין חנות שפתוחה לרחוב לבין חנות בתוך קניון.</p>'+
   (WAYS?'<h4>דרכים שאינן רחובות</h4><p>שבילי אופניים בפארקים, בטיילת ועל גשרים, גשרים ומעברים תת-קרקעיים להולכי רגל, ושבילי הליכה שלא נכללים ברשת הרחובות: '+nice(WAYS.D.k.length)+' קטעים, '+Math.round(WAYS.D.len.reduce((a,b)=>a+b,0)/1000)+' ק״מ. הם מופיעים בכל תצוגה של המפה: קו מקווקו הוא שביל אופניים, קו מנוקד הוא דרך להולכי רגל, ושני קווים מקבילים הם גשר. בהליכה וברכיבה הם ירוקים, ובשאר התצוגות אפורים. אין להם ציון, וזמני ההליכה באטלס מחושבים בלעדיהם. ברכיבה, ככל שמתקרבים, קו לבן באמצע הרחוב מסמן שיש בו שביל.</p><p>'+esc(WAYS.D.src)+'. לא מופיעים: שבילי הליכה בתוך פארקים, שאין להם שכבה עירונית, וגשרים ששייכים לבניין אחד (לב דיזנגוף, מגדל המוזיאון, מגדל נווה צדק, מלון קרלטון, הקריה ואיכילוב), כי אין מידע פתוח על מי רשאי לעבור בהם.</p>':'')+
   '<h4>הרשימות</h4><p>רחוב נכנס לרשימה אם אורכו 500 מ׳ ומעלה בתחום שנבחר; שכונה, אם יש בה 3 ק״מ רחובות. הערך הוא ממוצע לפי אורך. לכל רשימה יש בתחתית "איך זה מחושב".</p><p><b>תנאים לעסק</b> הוא חישוב של האטלס, לא נתון רשמי: '+RANKS.T.find(t=>t.id==='biz').how+'</p><p><b>מסלולים:</b> '+RANKS.T.find(t=>t.id==='rwalk').how+' באופניים: אותו חישוב, 2.5 עד 8 ק״מ, ובלי רכיבה נגד כיוון הנסיעה.</p><p><b>כיווני נסיעה:</b> מתוך שכבת הרחובות של העירייה ומתוך OpenStreetMap. כשהשניים סותרים זה את זה, או כשרק העירייה יודעת והאוטובוסים (GTFS) נוסעים נגד הכיוון הרשום, הכיוון לא נחשב ידוע והאטלס לא חוסם בו כלום: '+(()=>{let o=0,u=0;for(let e=0;e<M;e++)if(ETYPE[e]&8){o+=EW[e];if(!EDIR[e])u+=EW[e];}return (u/1000).toFixed(1)+' ק״מ מתוך '+nice(Math.round(o/1000));})()+' ק״מ של רחובות חד-סטריים. הכיוון משמש רק לרכיבה: בתצוגת הרחוב ובמסלולים. הוא לא נכנס לציון.</p>'+
   '<h4>המחקר שהאטלס מצטט</h4><ul>'+Object.values(RSC).filter((r,i,a)=>a.findIndex(q=>q[2]===r[2])===i).map(r=>'<li>'+ARG.rich(r[0])+' <a href="'+r[2]+'" target="_blank" rel="noopener">'+esc(r[1])+'</a></li>').join('')+'</ul>'+
   '<h4>ציון הרחוב: שלוש עדשות מול תקן</h4><p>כל מקטע רחוב מקבל ציון 0–100 בשלוש עדשות, וכל רכיב נמדד מול תקן קבוע מהמחקר ולא יחסית לעיר: 100 = עומד ביעד, 0 = רחוק ממנו. הציון המשולב הוא ממוצע שלוש העדשות, חוץ מכלל אחד: מקטע שקשה לחצות (רכיב חציית הרחוב מתחת ל-30) לא מקבל במשולב יותר מציון החצייה שלו ועוד 15, גם ב-2031.</p><ul>'+
   '<li><b>מונחים:</b> <b>מקטע</b> הוא חלק קצר של רחוב, בדרך כלל פחות מ-20 מ׳; בגרף לאורך רחוב כל פס הוא 50 מ׳. <b>שביל</b> הוא שביל אופניים לפי השכבה העירונית, ו<b>מקטע שביל</b> הוא שביל, או כמה שבילים שנוגעים זה בזה, שלא מחובר לשאר הרשת. מקטע רחוב בלי שביל מסומן "אין שביל". <b>חוליה חסרה</b> היא רק מקטע בלי שביל שמחבר בין שני שבילים נפרדים.</li>'+
   '<li><b>מפת הבסיס:</b> כחול: הים, הירקון, תעלת האילון ואגם הירקון, לפי שכבת הנחלים העירונית. ירוק: שכבת השטחים הירוקים והגנים הציבוריים, ועוד מגרשים שייעודם בשכבת ייעודי הקרקע שטח ציבורי פתוח או פארק ושרובם (60% ומעלה) מסומנים כפארק בגוגל מפות, ובוסתן מוז״א. גוגל שימש לבדיקה בלבד, לא לשרטוט. האגם של פארק דרום (בגין) לא מסומן: אין לו קו מתאר בשכבה עירונית.</li>'+
   LENSES.map(l=>'<li><b>'+l.label+':</b> '+lensComps(l.k).map(c=>c.label+' ('+(c.w||'בלי שביל: עד 65, ורחוב שקט עד 80')+')').join(', ')+'.</li>').join('')+
   '<li>אופניים: רחוב מקבל ציון גבוה רק עם שביל. בשביל לכיוון אחד, הכיוון השני נמדד כרכיבה עם התנועה לפי עומס הרחוב; שביל ישן שמשורטט על המדרכה מקבל פחות משביל ברמת הכביש. בלי שביל הציון עד 65 לפי עומס הרחוב, ורחוב שקט דו-סטרי או רחוב בלי רכב עד 80. ברחוב חד-סטרי שקט הרכיבה נגד הכיוון נמדדת לפי הרוחב הפנוי בין החונים, היכן שנמדד. רוחב המדרכה לא נמדד: אין לו נתון פתוח.</li>'+
   '<li>הליכה: רחוב בלי רכב מקבל לפחות 80 לפני נקודות הרעש, ושביל אופניים מופרד מוסיף 5. בציר ראשי חזית מתה מורידה; ברחוב מקומי עסקים רק מוסיפים. צל נמדד על המדרכות, ועצים באי תנועה שאי אפשר ללכת בו לא נספרים.</li>'+
   '<li><b>רעש:</b> מפת הרעש העירונית (תנועה של 2005–07) הוחלפה. התנועה בכל רחוב באה מספירות של משרד התחבורה, וברחוב בלי ספירה ממודל שנלמד מהן: אוטובוסים, זרימה משוערת ברשת, כיוון הרחוב, אורך ורוחב. ממנה מחושב הרעש על המדרכה לפי השיטה האירופית CNOSSOS-EU, עם חסימה של בניינים. במבחן על אזורים שהוסתרו מהמודל הטעות הממוצעת היא 1 dB מול חישוב מאותן ספירות. זה לא מבחן מול מיקרופון: אין מדידות רעש פתוחות ומכוילות בתל אביב. ברחוב קטן בלי ספירה הטעות יכולה להגיע ל-3 dB. לא נכללים רעש מסעדות, בנייה, מטוסים ורכבות.</li>'+
   '<li><b>השפעת הרעש על הציון:</b> עד 50 dB עוד 10 נקודות בהליכה, בין 55 ל-60 dB בלי שינוי, ומשם פחות 2 נקודות על כל dB, עד 30 ב-75 dB. באופניים שלושה רבעים מזה. הנקודות מוצגות פעם אחת, בסקירה הכללית של הרחוב.</li>'+
   '<li><b>עומס הרחוב</b> (חצייה ואופניים) נקבע לפי כלי רכב ביום. ברחוב בלי ספירה הסיווג נשען על האומדן ועל המפה הישנה יחד, בספים שהפרידו הכי טוב בין הרחובות שנספרו. רחוב שהמפה הישנה סימנה כשקט יורד בסיווג רק כשהאומדן גבוה פי 2 מהסף.</li>'+
   '<li>רכיב שלא נמדד במקטע (למשל מהירות אוטובוס בלי מספיק מדידות) יוצא מהחישוב, והמשקל שלו מתחלק בין השאר.</li>'+
   '<li><b>הליכה ורכיבה ברחוב בתלת-ממד:</b> קווי הבניינים ומספר הקומות, המרחק בין החזיתות, שבילי האופניים, הנת״צים, החניה, העצים וקוטר הצמרת, התחנות, הרמזורים והשמות באים מאותן שכבות. חזית של חנות מופיעה רק במקום שרשום בו עסק פתוח, ומעבר חצייה מצויר רק ברמזור, כי אין שכבה של מעברי חצייה. מספר הנתיבים משוער לפי סוג הרחוב, והם מוצרים היכן שלא נכנסו בין הבניינים. מראה החזיתות, עמודי התאורה, האנשים והמכוניות הם להמחשה: כמות המכוניות לפי כלי רכב ביום (בהנחה ששעת יום ממוצעת היא 6% מהיממה), האוטובוסים לפי שעת שיא, וההולכים לפי מספר העסקים הפתוחים. השמש והצל לפי מקום השמש מעל תל אביב ב-21 ביוני, בשעה שנבחרת בסרגל. אחוז הדרך בצל נמדד לאורך ההליכה עצמה, מול הבניינים והעצים שבהדמיה.</li>'+
   '<li><b>הסיפור שמלווה את ההליכה:</b> כל משפט נשען על שכבה שכבר באטלס, בנקודה שבה עומדים: בתי עסק פתוחים, תחנות ותדירות, גינות, מקומות ידועים, צל, רעש, שבילי אופניים ותנועה. במרשם העסקים אין הפרדה בין בתי קפה למסעדות, ולכן הם נספרים יחד. הקו האדום הוא רעש התנועה באותו מקטע: ככל שרועש יותר, הקו ארוך, עבה ואדום יותר.</li>'+
   '<li><b>הציור של החצייה:</b> הרוחב לפי מספר הנתיבים (OpenStreetMap, 3.25 מטר לנתיב; היכן שחסר, לפי סוג הרחוב), קצב ההליכה 1.2 מטר בשנייה, והמכוניות לפי כלי רכב ביום. אין נתונים פתוחים על תזמון הרמזורים, ולכן זמן ההמתנה ברמזור לא נכתב.</li>'+
   '<li><b>הציורים של המקומות הידועים:</b> צוירו לאטלס מול תצלומים של כל מבנה: קו המתאר, מספר הקומות בקירוב והצבעים. האנשים, המכוניות, מזג האוויר והעצים הם להמחשה. פסלים ויצירות אמנות שעומדים בכיכרות לא מצוירים. מקום שלא נמצא לו תצלום ברור נשאר עם הציור הכללי של סוג המקום, וגשר כזה מצויר לפי מה שעובר מתחתיו, נחל או כביש. השעון במגדל ביפו מראה את השעה בתל אביב.</li>'+
   '<li>תאונות עם הולכי רגל (הלמ״ס, '+CRYRS[0]+'–'+CRYRS[1]+') מוצגות כסימון בלבד ולא נכנסות לציון.</li></ul>'+
   '<h4>הרשת החזקה וסביבות ההליכה</h4><p>'+NET_RULE_BN+'</p><p>'+NET_RULE_B+'</p><p>'+NET_RULE_W+'</p><p>במצב אופניים, מרחוק כל רחוב עם שביל נצבע לפי איכות השביל, ומקרוב כל נתיב מצויר בנפרד לפי קו השביל בשכבה העירונית: קו כפול הוא שביל בשני כיוונים. השכבה לא אומרת לאיזה כיוון נוסע שביל חד-סטרי, ולכן אין חצים.</p>'+
   '<h4>הצעות: איפה השלמה אחת תתרום הכי הרבה</h4><ul><li><b>חוליות חסרות באופניים:</b> מקטע בלי שביל, עד 800 מ׳, שמחבר בין שני שבילים נפרדים. מדורגות לפי כמה שביל מצטרף לרשת על כל מטר שנסלל.</li><li><b>נת״צים:</b> מקטעים עמוסים ואיטיים בלי נת״צ, מדורגים לפי אורך הנת״צ הרציף שייווצר.</li><li><b>מעברי חצייה:</b> בלוקים ארוכים בכביש ראשי, מדורגים לפי התושבים בצד הפחות מאוכלס כפול החריגה מהתקן.</li></ul>'+
   '<h4>מקורות</h4><ul><li>שכבות ה-GIS של עיריית תל אביב-יפו: רחובות, מבנים, עסקים, חופות עצים 2024, שבילי אופניים, נת״צים, חניונים, רחובות הולכי רגל, נגישות, בנייה ותכנון.</li><li>מהירות מותרת: שכבה 387 ב-GIS העירוני, נטענה 6.12.2026 (נקראה 23.12.2026). משמשת בהצעות האטת התנועה ובחציית הרחוב (סעיף 39): ברחוב של 30 אפשר לחצות גם בלי מעבר.</li><li>הפרדה בין המסלולים, גדרות ומעקות: OpenStreetMap (קהילתי, Geofabrik 23.12.2026). כביש מחולק מזוהה לפי שני מסלולים חד-סטריים מנוגדים; גדרות ממופות ב-OSM רק ב-1.9 ק״מ, ולכן היעדר גדר במפה לא אומר שאין גדר.</li><li>מעברי חצייה: OpenStreetMap (קהילתי, 23.12.2026), 5,367 מעברים. מעבר באמצע בלוק מקצר את המרחק בין המעברים; מעבר שלא מופה לא נספר.</li><li>GTFS של משרד התחבורה (פורסם 17.12.2026), לוח הזמנים של יום שלישי 22.12.2026.</li><li>ספירות תנועה מזדמנות של משרד התחבורה, מאגר data.gov.il, עודכן 5.5.2026: 1,601 מקטעי רחוב עם ספירה מ-2015 ואילך. ספירות נתיבי איילון 2021.</li><li>Open Bus של הסדנא לידע ציבורי: מיקומי אוטובוסים בפועל, 14–17.12.2026, 7:00–9:00.</li><li>אוכלוסייה: אזורים סטטיסטיים 2022, מחולקים בין הבניינים לפי שטח הרצפה (אומדן).</li><li>תאונות דרכים עם נפגעים: קובצי הלמ״ס, '+CRYRS[0]+'–'+CRYRS[1]+', מאגר data.gov.il.</li></ul></div>'+
   '<div><h4>הנחות</h4><ul><li>הליכה ב-4.8 קמ״ש ברשת הרחובות; אופניים ב-15 קמ״ש. זמני ההגעה לא מתחשבים בכיווני נסיעה וברמזורים.</li><li>תחנות הקו הסגול והירוק לפי שכבות התכנון העירוניות.</li><li>חניון "לא מקורה": סעיף 8.6ב ברישוי עסקים, שאינו כולל חניונים מקורים או תת-קרקעיים.</li><li>מהירות בפועל: מרחק לאורך המסלול חלקי זמן בין שני דיווחי מיקום, כולל עצירות. מקטע עם פחות מ-'+OB_MIN+' מעברים מסומן "אין מספיק מדידות".</li></ul>'+
   '<h4>מה לא נכלל, כי אין נתון פתוח ומאומת</h4><ul><li>מספר מקומות החניה ברחוב.</li><li>רוחב ואיכות המדרכות, רוחב הכביש ומספר הנתיבים, המהירות בפועל, הנמכות מדרכה ושיפועים. רוחב החתך נמדד בעקיפין, בין חזיתות הבניינים.</li><li>מיקום מעברי החצייה. המרחק בין מעברים הוא הערכה לפי צמתים ורמזורים.</li><li>תל-אופן: התחנות עוד מופיעות בשכבה העירונית, אבל השירות <a href="https://www.globes.co.il/news/article.aspx?did=1001326927" target="_blank" rel="noopener">נסגר ב-2020</a>.</li><li>מספר הנוסעים בתחנות.</li><li>כמה יועיל נת״צ חדש: זה דורש מודל תנועה. המפה מראה איפה האוטובוסים עמוסים ואיטיים.</li><li>תמונות והדמיות של תחנות; במקומן יש קישור ל-Street View.</li></ul></div>';
  /* fold: every heading opens its own part */
  for(const d of [...$('#method').querySelectorAll(':scope>div')]){let cur=null;for(const n of [...d.childNodes]){if(n.nodeName==='H4'){cur=document.createElement('details');const q=document.createElement('summary');q.innerHTML=n.innerHTML;cur.append(q);d.insertBefore(cur,n);n.remove();}else if(cur)cur.append(n);}}}

/* boot: first render once fonts are ready */
/* ================= boot ================= */
function boot(){const t0=performance.now();
  for(const c of CATS){const p=P[c.k];const best=new Map();for(let i=0;i<p.node.length;i++){const n=p.node[i],o=p.off[i];if(!best.has(n)||o<best.get(n))best.set(n,o);}D[c.k]=dijkstra(Int32Array.from(best.keys()),Float32Array.from(best.values()));}
  BASKET=new Float32Array(N);for(let i=0;i<N;i++){let m=0;for(const k of DAILY){const v=D[k][i];if(v>m)m=v;}BASKET[i]=m;}
  computeComps();cityRef();window.__bootMs=performance.now()-t0;
  resize();const t=fitBB(FIT,20);V.cx=t.cx;V.cy=t.cy;V.s=t.s;FITS=t.s;
  buildModeBar();recolor();updateLegend();computeArea();renderPanel();updateHint();
  try{method();}catch(e){console.error(e);}
  $('#loading').classList.add('off');requestAnimationFrame(loop);}
window.addEventListener('resize',()=>{const r=mapEl.getBoundingClientRect();if(Math.abs(r.width-W)>1||Math.abs(r.height-H)>1){const c={...V};resize();Object.assign(V,c);dirty=true;if(S.prof)renderDrawer();}});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>setTimeout(boot,30));else setTimeout(boot,30);

/* rethink-proto: the street card opens with a thumbnail of the street illustration (spec 3, 15). A press opens the full drawer */
const PROTO_THUMB=(()=>{const card=document.getElementById('card');
  const put=()=>{if(!(S.ent&&S.ent.t==='road'&&S.prof))return;if(card.querySelector('.illthumb'))return;const ch=card.querySelector('.ch');/* while walking, the drawer holds the walk, not the illustration */const sv=S.dview==='walk'||drawerEl.classList.contains('wk-on')?(LASTILL&&LASTILL.r===S.prof?LASTILL.sv:null):illSvg();if(!ch||!sv)return;
    const b=document.createElement('button');b.type='button';b.className='illthumb';b.setAttribute('aria-label','פתיחת איור הרחוב המלא');b.setAttribute('aria-expanded',String(drawerOpen()));
    const c=sv.cloneNode(true);c.removeAttribute('id');c.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));c.setAttribute('preserveAspectRatio','xMidYMid meet');{const vb=(sv.getAttribute('viewBox')||'').split(/[ ,]+/).map(Number);if(vb.length===4&&vb[3]>60)c.setAttribute('viewBox',vb[0]+' '+(vb[1]+18)+' '+vb[2]+' '+(vb[3]-58));}c.style.cssText='display:block;width:100%;height:auto;max-height:140px';c.removeAttribute('width');c.removeAttribute('height');c.setAttribute('aria-hidden','true');
    const cap=document.createElement('span');cap.className='illcap';cap.textContent=drawerOpen()?'האיור פתוח מתחת למפה · לחצו לסגירה':'איור הרחוב · לחצו להגדלה';
    b.append(c,cap);b.onclick=()=>setDrawer(!drawerOpen());
    ch.after(b);};
  new MutationObserver(()=>put()).observe(card,{childList:true});
  return {put};})();

/* rethink-2: the street card answers "why" and "what would fix it" (spec 2, 5, 6, 15).
   A crossing row from the crossing component, and one list of the interventions that touch this street, each in its own unit */
const PROTO_FIX=(()=>{const card=document.getElementById('card');
  /* section 31: one list for every kind of fix, from the shared FIXES (the pipeline's lists, the street's own catalogue, the gateways) */
  const fixes=r=>{FIX.onStreet(r);const L=fixesFor(new Set(r.edges));
    if(!L.length)return '<section class="pf-fix"><div class="lbl"><span>מה יתקן</span><span>הצעות לפי השפעה</span></div><p class="pf-none">הנתונים לא מראים כאן בעיה שאחת ההצעות של האטלס פותרת.</p></section>';
    return '<section class="pf-fix"><div class="lbl"><span>מה יתקן</span><span>גודל השינוי</span></div>'+FIX.list(L,8)+'</section>';};
  const put=()=>{if(!(S.ent&&S.ent.t==='road'&&S.prof))return;if(card.querySelector('.pf-fix'))return;const r=S.prof,crs=card.querySelector('.crs');if(!crs)return;
    const w=document.createElement('div');w.innerHTML=fixes(r);const f=w.firstChild;(card.querySelector('.ax')||crs.closest('section')||crs).after(f);
    f.querySelectorAll('.pf-it[data-fix]').forEach(b=>b.onclick=()=>fixCard(+b.dataset.fix));
    NARR.dress(card,NARR.of(r));};
  new MutationObserver(()=>put()).observe(card,{childList:true});
  return {put};})();

/* rethink-proto route: the state lives in the address (spec section 15). #s=<street>&e=<edge> or #h=<hood>. Back and Esc go up one level */
const PROTO_ROUTE=(()=>{let applying=false,last='';
  const cur=()=>{if(S.ent&&S.ent.t==='road'&&S.prof&&S.prof.edges&&S.prof.edges.length){const e=S.prof.edges[0];return 's='+encodeURIComponent(SNAMES[ES[e]])+'&e='+e;}
    const b=NAV.stack[0],hb=S.selHood>=0?S.selHood:b&&b.hood!=null?b.hood:-1;return hb>=0?'h='+encodeURIComponent(HOODS[hb].name):'';};
  const mark=()=>cur()+'|'+(S.ent&&$('#card').innerHTML?navKey():'');
  const write=()=>{if(applying)return;const m=mark();if(m===last)return;last=m;const h=cur();history.pushState(null,'',location.pathname+location.search+(h?'#'+h:''));};
  const apply=()=>{applying=true;NAV.src='map';try{const q=new URLSearchParams(location.hash.slice(1));
      if(q.has('s')){let sid=SNAMES.indexOf(q.get('s'));const e=q.has('e')?+q.get('e'):NaN;if(sid<0)sid=SNAMES0.indexOf(q.get('s'));if(sid>=0){if(Number.isFinite(e)&&e<M)openStreetAt(e);else{const ed=streetEdges(sid);if(ed.length)openStreetAt(ed[ed.length>>1]);}}}
      else if(q.has('h')){const i=HOODS.findIndex(h=>h.name===q.get('h'));if(i>=0)selectHood(i,true);}
      else{if(S.origin)clearOrigin();else if(S.ent)closeCard();if(S.selHood>=0)selectHood(-1);}}finally{applying=false;last=mark();}};
  /* one step up: the large drawing, the open detail, the card this one was opened from, the card, the neighbourhood */
  const up=()=>{if(drawerOpen())setDrawer(false);else if(S.cfocus&&S.prof)focusComp(S.prof,S.cfocus.k);else if(navBack());else if(S.origin)clearOrigin();else if(S.ent)closeCard();else if(S.selHood>=0)selectHood(-1);write();};
  const pop=()=>{const has=/(^#|&)s=/.test(location.hash);if(drawerOpen())setDrawer(false);const tp=NAV.stack[NAV.stack.length-1];if(tp?!(tp.hood!=null&&has):S.ent&&!has&&!/(^#|&)h=/.test(location.hash)){applying=true;try{if(!navBack()){if(S.origin)clearOrigin();else closeCard();}}finally{applying=false;last=mark();}}else apply();};
  new MutationObserver(()=>setTimeout(write,0)).observe(document.getElementById('card'),{childList:true});
  setInterval(write,400);
  addEventListener('popstate',pop);
  addEventListener('keydown',ev=>{if(ev.key!=='Escape')return;if(ev.target&&ev.target.id==='q')return;up();});
  if(location.hash.length>1)setTimeout(apply,300);
  return {apply,up,write,cur};})();
/* story-modules: begin */
/* section 33: links inside free text. A phrase that names a place, a problem or a change carries its target
   with it: ML(label, target) returns the label wrapped in invisible markers (U+2063 id U+2064 label U+2063).
   esc() drops the markers and keeps the label, so any text can go anywhere; mlHTML() turns them into links.
   target: {ed: edges to light and frame} | {x, y} a point | {fix: fix id} opens its card | {gate: i} opens a gateway
   | {go: function} anything else. A click lights the place and frames it; hover lights it without moving the map. */
const ML_T=[];
function ML(label,t){label=String(label==null?'':label).replace(/[\u2063\u2064]/g,'');if(!label||!t)return label;
  if(t.ed&&!t.ed.length&&t.x==null&&t.fix==null&&t.gate==null&&!t.go)return label;ML_T.push(t);return '\u2063'+(ML_T.length-1)+'\u2064'+label+'\u2063';}
function mlText(s){return String(s==null?'':s).replace(/\u2063\d+\u2064([^\u2063]*)\u2063/g,'$1');}
function mlHTML(s){s=inSt(String(s==null?'':s));let out='',i=0;const re=/\u2063(\d+)\u2064([^\u2063]*)\u2063/g;let m;
  while((m=re.exec(s))){out+=esc(s.slice(i,m.index))+'<a class="ml" role="button" tabindex="0" data-ml="'+m[1]+'">'+esc(m[2])+'</a>';i=re.lastIndex;}return out+esc(s.slice(i));}
/* the edges of a street between two chainages, for a phrase like "בין X ל-Y" */
function mlSpan(r,a,b){const out=[];if(!r||!r.edges)return out;r.edges.forEach((e,j)=>{if(r.pos[j]>=a-1&&r.pos[j]<=b+1)out.push(e);});return out;}
const MLX=(()=>{let hov=null;
  const bb=t=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const add=(x,y)=>{x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);};
    if(t.ed)for(const e of t.ed){add(NXY[2*E[2*e]],NXY[2*E[2*e]+1]);add(NXY[2*E[2*e+1]],NXY[2*E[2*e+1]+1]);}if(t.x!=null)add(t.x,t.y);
    if(t.pts)for(const p of t.pts)add(p[0],p[1]);if(t.lines)for(const l of t.lines)for(let k=0;k<l.length;k+=2)add(l[k],l[k+1]);return isFinite(x0)?[x0,y0,x1,y1]:null;};
  function go(id){const t=ML_T[id];if(!t)return;
    if(S.dview==='walk')WALK.aside();
    if(t.go){t.go();return;}
    if(t.fix!=null){const i=typeof t.fix==='number'?t.fix:FIXID.get(t.fix);if(i!=null&&FIXES[i]){fixCard(i);return;}}
    if(t.gate!=null&&typeof gateCard==='function'){gateCard(t.gate);return;}
    S.mlHi={t,ent:S.ent};const b=bb(t);if(b){const pad=Math.max(90,0.25*Math.max(b[2]-b[0],b[3]-b[1]));const f=fitBB([b[0]-pad,b[1]-pad,b[2]+pad,b[3]+pad],30);flyTo(f.cx,f.cy,Math.min(f.s,2.4));}dirty=true;}
  const at=el=>el&&el.closest?el.closest('a.ml'):null;
  document.addEventListener('click',ev=>{const a=at(ev.target);if(!a)return;ev.preventDefault();ev.stopPropagation();go(+a.dataset.ml);},true);
  document.addEventListener('keydown',ev=>{if(ev.key!=='Enter'&&ev.key!==' ')return;const a=at(ev.target);if(!a)return;ev.preventDefault();go(+a.dataset.ml);},true);
  document.addEventListener('mouseover',ev=>{const a=at(ev.target);const t=a?ML_T[+a.dataset.ml]:null;const n=t&&(t.ed||t.x!=null||t.pts||t.lines)?t:null;if(n!==hov){hov=n;dirty=true;}});
  /* drawn over everything: the place in ink with a white casing, a ring for a point */
  function draw(c){const L=[];if(hov)L.push([hov,0.55]);const h=S.mlHi;if(h){if(h.ent!==S.ent)S.mlHi=null;else L.push([h.t,1]);}
    for(const[t,al]of L){const lw=Math.max(4,V.s*9);c.globalAlpha=al;
      if(t.ed&&t.ed.length){for(const[w,col]of[[lw+5,'#fff'],[lw,'#121212']]){c.beginPath();for(const e of t.ed){const a=E[2*e],b=E[2*e+1];c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));}c.strokeStyle=col;c.lineWidth=w;c.stroke();}}
      if(t.x!=null){const x=sx(t.x),y=sy(t.y);c.beginPath();c.arc(x,y,9,0,7);c.fillStyle='#fff';c.fill();c.lineWidth=3;c.strokeStyle='#121212';c.stroke();}
      if(t.lines&&t.lines.length){c.save();c.lineCap='round';c.lineJoin='round';for(const[w,col]of[[lw+4,'#fff'],[Math.max(3,lw*0.6),'#121212']]){c.beginPath();for(const l of t.lines){c.moveTo(sx(l[0]),sy(l[1]));for(let k=2;k<l.length;k+=2)c.lineTo(sx(l[k]),sy(l[k+1]));}c.strokeStyle=col;c.lineWidth=w;c.stroke();}c.restore();}
      if(t.pts)for(const p of t.pts){const x=sx(p[0]),y=sy(p[1]),r=Math.max(6,Math.min(16,(p[2]||8)*V.s));c.beginPath();c.arc(x,y,r,0,7);c.fillStyle='rgba(255,255,255,.85)';c.fill();c.lineWidth=2.5;c.strokeStyle='#121212';c.stroke();}
      c.globalAlpha=1;}}
  return {go,draw};})();
function mlOverlay(c){MLX.draw(c);}
/* section 33: one focus mode. When a feature shows one thing on the map (a link, a fix, a gateway or chain,
   a block of a street walk), everything else is washed back so that thing stands out; nothing is switched off
   in the state, so leaving the card, Esc or Back restores the map as it was. Stories keep their own wash. */
function focusOn(){if(typeof ARG!=='undefined'&&ARG.live())return true;if(S.story&&$('#panel').dataset.tab==='story')return false;
  if(S.mlHi&&S.mlHi.ent===S.ent)return true;const t=S.ent&&S.ent.t;if(t==='fix'||t==='gate'||t==='gchain')return true;
  return S.dview==='walk'&&!!S.prof&&typeof drawerOpen==='function'&&drawerOpen();}
function focusWash(c){if(!focusOn())return;c.fillStyle='rgba(251,250,247,'+ARG.washA().toFixed(3)+')';c.fillRect(0,0,W,H);
  const t=S.ent&&S.ent.t,w=Math.max(3,Math.min(9,V.s*9));
  if(t==='gate'&&typeof GATES!=='undefined'){const g=GATES[S.ent.i];if(!g)return;const G=GCH[g.mode];
    for(const j of [g.a,g.b])if(j>=0&&G[j])drawChainLines(c,G[j],'#121212',w*0.9);
    if(g.pl||(g.ed&&g.ed.length)){c.beginPath();if(g.pl)polyline(c,g.pl,0);else edgesPath(c,g.ed);c.strokeStyle='#fff';c.lineWidth=w+3;c.stroke();c.strokeStyle=colRG(g.score/100);c.lineWidth=w;c.stroke();}
    dot(c,sx(g.mx),sy(g.my),7,colRG(g.score/100),'#fff',2.5);}
  else if(t==='gchain'&&typeof GCH!=='undefined'){const k=(typeof gateKindOn==='function'&&gateKindOn())||'walk';const ch=GCH[k][S.ent.i];if(ch)drawChainLines(c,ch,'#121212',w);}}
/* story: a street told the way a walker meets it (spec section 30). Every sentence is built from that street's own data:
   crossings, width between the buildings, traffic, noise, shade, shops, the bike path, buses and rail. No figure is invented.
   The arithmetic of the score (points, thresholds, caps) stays in the hover text; the sentence says what is there and where */
const NARR=(()=>{
  const hash=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h);};
  const pick=(seed,arr)=>arr[seed%arr.length];
  const le=n=>(/^[א-ת]/.test(n)?'ל':'ל-')+n, me=n=>(/^[א-ת]/.test(n)?'מ':'מ-')+n;
  const veh=v=>v>=1000?'כ-'+nice(v):'פחות מאלף';
  const m=v=>nice(v)+' מ׳';
  const railM=(ed,A)=>{const ok=ed.filter(e=>A[e]<60000);return ok.length?meanE(ok,e=>A[e]):65000;};
  const median=a=>{if(!a.length)return 0;const s=[...a].sort((x,y)=>x-y);return s[s.length>>1];};
  /* how much of the street, in words */
  const part=f=>f>=0.95?'לכל אורכו':f>=0.8?'כמעט לכל אורכו':f>=0.6?'ברוב הרחוב':f>=0.4?'בכמחצית הרחוב':f>=0.3?'בכשליש מהרחוב':f>=0.2?'בכרבע מהרחוב':'בקטעים קצרים';
  const partF=(F,f)=>F.seg?(f>=0.5?'':'בחלק מהמקטע'):part(f);
  const times=(a,b)=>{const k=a/b;return k>=3.5?'פי '+Math.round(k):k>=2.75?'פי שלושה':k>=2.25?'פי שניים וחצי':k>=1.75?'פי שניים':k>=1.35?'פי אחד וחצי':'יותר';};

  /* every named street that meets this one, by chainage: the landmarks a walker counts */
  function crossings(r){if(r._xa)return r._xa;const own=new Set();for(const e of r.edges)own.add(ES[e]);const at=new Map();
    r.edges.forEach((e,j)=>{for(const n of [E[2*e],E[2*e+1]])if(!at.has(n))at.set(n,r.pos[j]);});
    const raw=[];for(const[n,p] of at)for(let q=off[n];q<off[n+1];q++){const e2=ade[q],s2=ES[e2];if(own.has(s2)||!goodName(SNAMES[s2])||SLEN[s2]<80)continue;raw.push([p,protoDisp(s2),n]);}
    raw.sort((a,b)=>a[0]-b[0]);const out=[];for(const x of raw){if(out.some(o=>o[1]===x[1]&&Math.abs(o[0]-x[0])<120))continue;out.push(x);}
    return r._xa=out;}
  const ends=r=>r.dir==='ns'?['הדרומי','הצפוני']:['המערבי','המזרחי'];
  /* "between X and Y" for a stretch [a,b] of chainage; a stretch with no named street on one side runs to that end */
  function where(r,a,b){const xs=crossings(r);let p=null,n=null;for(const x of xs){if(x[0]<=a+15)p=x;}for(const x of xs){if(x[0]>=b-15&&(!p||x[1]!==p[1])){n=x;break;}}
    const E2=ends(r);const L=p&&n?'בין '+p[1]+' '+le(n[1]):p?me(p[1])+' ועד הקצה '+E2[1]:n?'מהקצה '+E2[0]+' ועד '+n[1]:'';return L?ML(L,{ed:mlSpan(r,a,b)}):'';}
  function near(r,a){const xs=crossings(r);let b=null,bd=1e9;for(const x of xs){const d=Math.abs(x[0]-a);if(d<bd){bd=d;b=x;}}const L=b&&bd<160?'ליד '+b[1]:a<r.len*0.25?'בקצה '+ends(r)[0]:a>r.len*0.75?'בקצה '+ends(r)[1]:'באמצע הרחוב';return ML(L,{ed:mlSpan(r,a-60,a+60)});}

  /* the facts of a street (or of one block of it): length-weighted, from the same arrays that draw the map */
  function facts(ed,r){const L=ed.reduce((s,e)=>s+EW[e],0)||1;const car=ed.filter(e=>EPED[e]!==1&&EVSRC[e]<3);
    const F={ed,L,r,seg:!r,
      ped:shareE(ed,e=>EPED[e]===1)/100,part:shareE(ed,e=>EPED[e]===2)/100,
      veh:car.length?meanE(car,e=>EVEH[e]*100):0,counted:car.length?shareE(car,e=>EVSRC[e]>0)/100:0,
      quiet:shareE(ed,e=>ENDB[e]<=60)/100,db:meanE(ed,e=>ENDB[e]),shade:meanE(ed,e=>SH[e]),act:meanE(ed,e=>LACT[e]/10),
      corr:median(ed.filter(e=>LCORR[e]>0&&EPED[e]!==1).map(e=>LCORR[e])),
      main:shareE(ed,e=>PROTO_MAIN[e])/100,blvd:shareE(ed,e=>EWBLVD[e])/100,ow:shareE(ed,e=>ETYPE[e]&8)/100,
      /* the share with a bike path is bpath: F.bike is the cycling score, set below with the other lenses */
      bpath:shareE(ed,e=>EBK[e])/100,two:shareE(ed,e=>EBK[e]&&BDK[e]===2)/100,road:shareE(ed,e=>EBK[e]&&BQK[e]>=10)/100,old:shareE(ed,e=>EBK[e]&&BQK[e]<7)/100,
      bus:protoBusMed(ed),dest:meanE(ed,e=>LDEST[e]/10),lot:shareE(ed,e=>LLOT[e]>0)/100,
      rail:railM(ed,S.future?FRAILM:LRAILM),maj:meanE(ed,e=>(S.future?FMAJ:LMAJ)[e])};
    /* row: businesses per 100 m that line the street. Those of one address (a mall, a tower) are left out */
    F.one=r&&r.edges?oneAddress(ES[r.edges[0]]):null;F.row=F.one?(F.one.all-F.one.n)/Math.max(100,L)*100:F.act;
    {const busy=ed.filter(e=>EBUSP[e]/2>=6);F.busy=busy.length?busy.reduce((s,e)=>s+EW[e],0)/L:0;F.lane=busy.length?shareE(busy,e=>EBL[e])/100:0;
     const ok=ed.filter(e=>obOK(e));F.speed=ok.length>2?ok.reduce((a,e)=>a+EW[e],0)/ok.reduce((a,e)=>a+EW[e]/OBV[e],0):0;}
    for(const k of ['score','walk','bike','transit'])F[k]=meanN(ed,e=>LS[k][e]);
    for(const c of COMP)F['c_'+c.k]=meanN(ed,e=>CF[c.k][e]);
    {const n=ed.filter(e=>EPED[e]!==1);let mx=0;for(const e of n)if(LBLOCK[e]>mx)mx=LBLOCK[e];F.block=mx;F.std=F.main>0.5||F.blvd>0.5||F.veh>=15000?200:100;F.etb=shareE(ed,e=>ETYPE[e]===1)/100;
     if(r&&mx){const ps=[];r.edges.forEach((e,j)=>{if(LBLOCK[e]===mx&&EPED[e]!==1)ps.push(r.pos[j]);});ps.sort((a,b)=>a-b);let a=ps[0],b=ps[0];for(const p of ps){if(p-b<=60)b=p;}F.blockAt=[Math.max(0,a-25),b+25];}}
    F.needs=DAILY.map(q=>[q,meanE(ed,e=>(D[q][E[2*e]]+D[q][E[2*e+1]])/160)]).sort((a,b)=>b[1]-a[1]);
    return F;}

  /* the longest run of 50 m bins that meet a test, as [from,to] chainage */
  function run(r,test){let best=[0,-1],a=-1;r.bins.forEach((b,k)=>{const ok=b&&test(b,k);if(ok&&a<0)a=k;if((!ok||k===r.bins.length-1)&&a>=0){const z=ok?k:k-1;if(z-a>best[1]-best[0])best=[a,z];a=-1;}});
    return best[1]>=best[0]?[best[0]*50,best[1]*50+50]:null;}

  /* ---------- phrases: each returns the sentence and how much it moves the street, so the strongest point leads ---------- */
  const WHO=(db,sd)=>pick(sd+5,[(Math.round(db)-55)+' dB מעל סף המטרד של ארגון הבריאות העולמי',(Math.round(db)-55)+' dB יותר ממה שארגון הבריאות העולמי מגדיר כמטרד','הרבה מעל 55 dB, הסף של ארגון הבריאות העולמי']);
  const XW=F=>F.std===200?'בלי רמזור או צומת מלא':'בלי צומת באמצע';
  const GEHL=25;
  function walkBits(F,said){said=said||new Set();const r=F.r,out=[];const sd=hash(r&&r.name||'');
    if(F.ped>0.5){out.push({k:'ped',s:+1,w:3,t:pick(sd,['אין בו תנועת רכב, והמדרכה היא כל הרחוב','הרחוב סגור לרכב: הולכים באמצע, לא בשוליים'])});}
    /* crossing */
    if(F.ped<0.5&&F.block&&F.c_cross===F.c_cross){const x=F.block;
      const cw=Math.min(3,x/F.std-1);
      if(x>=F.std*1.5){const wh=r&&F.blockAt?where(r,F.blockAt[0],F.blockAt[1]):'';
        out.push({k:'cross',s:-1,w:cw,t:(wh?wh+' יש ':'יש כאן ')+m(x)+' '+XW(F)+', '+times(x,F.std)+' מהתקן ל'+(F.std===200?'כביש ראשי':'רחוב מקומי')});}
      else if(F.c_cross>=0.9&&F.c_xing>=0.6)out.push({k:'cross',s:+1,w:0.5,t:'יש צומת לחצות בו כל '+m(Math.max(60,Math.round(x/10)*10))+' לכל היותר'});}
    /* the road between the buildings */
    if(F.ped<0.5&&F.corr&&!said.has('corr')){if(F.corr>=45)out.push({k:'wid',s:-1,w:(1-(F.c_wid||0))*1.1,t:F.corr+' מ׳ מחזית לחזית, '+times(F.corr,GEHL)+' מהמרחק שבו עוד מזהים פנים מצד לצד'});
      else if(F.corr<=22&&F.veh<8000)out.push({k:'wid',s:+1,w:0.6,t:pick(sd+1,['רחוב צר, '+F.corr+' מ׳ מחזית לחזית: מזהים פנים מצד לצד','רק '+F.corr+' מ׳ בין הבניינים, רחוב בקנה מידה של הולכי רגל'])});}
    /* traffic and noise */
    if(F.ped<0.5&&F.db>=66)out.push({k:'noise',s:-1,w:(F.db-60)/8,t:'על המדרכה '+LRI(Math.round(F.db)+' dB')+', '+(F.bus>=30?'מהמכוניות ומהאוטובוסים':F.veh<1500?'מהרחובות שמסביב':'בעיקר מהמכוניות')});
    else if(F.db<=57&&F.ped<0.5)out.push({k:'noise',s:+1,w:0.7,t:'שקט: '+(F.veh?veh(F.veh)+' כלי רכב ביום ו-':'')+LRI(Math.round(F.db)+' dB')+' על המדרכה'});
    /* shade */
    if(F.shade<=25){const ex=r?run(r,b=>b[2]<10):null;out.push({k:'shade',s:-1,w:(30-F.shade)/22,t:(F.shade<1?'אין עץ אחד שמצל על המדרכה':'רק '+Math.round(F.shade)+'% מהמדרכות בצל עצים')+(F.shade>=1&&ex&&ex[1]-ex[0]>=150?'; '+where(r,ex[0],ex[1])+', '+m(ex[1]-ex[0])+', אין עץ אחד שמצל':'')});}
    else if(F.shade>=55)out.push({k:'shade',s:+1,w:(F.shade-45)/25,t:pick(sd+3,['עצים מצלים על '+Math.round(F.shade)+'% מהמדרכות','הולכים בצל: '+Math.round(F.shade)+'% מהמדרכות מתחת לחופות עצים'])});
    /* shops */
    if(F.row>=8&&!said.has('act')){const best=r?run(r,b=>b[3]>=6):null;out.push({k:'front',s:+1,w:Math.min(1.4,F.act/12),t:Math.round(F.act)+' עסקים פתוחים לרחוב בכל 100 מ׳'+(best&&best[1]-best[0]>=150?', והרצף הצפוף ביותר '+where(r,best[0],best[1]):'')});}
    else if(F.main>0.5&&F.act<2){const dead=r?run(r,b=>b[3]===0):null;out.push({k:'front',s:-1,w:0.9,t:dead&&dead[1]-dead[0]>=200?where(r,dead[0],dead[1])+', '+m(dead[1]-dead[0])+', אין עסק אחד שפתוח לרחוב':'כמעט אין עסקים שפתוחים לרחוב: קירות, גדרות וחניות'});}
    /* daily needs */
    if(F.dest>=11&&F.needs){const far=F.needs[0];out.push({k:'dest',s:-1,w:(F.dest-8)/6,t:'הצרכים היומיים רחוקים: '+CAT[far[0]].label+' '+fmtMin(far[1])+' הליכה'+(F.needs[1]&&F.needs[1][1]>=12?', '+CAT[F.needs[1][0]].label+' '+fmtMin(F.needs[1][1]):'')});}
    else if(F.needs){const far=F.needs[0][1],n5=F.needs.filter(x=>x[1]<=5).length;if(far<=7)out.push({k:'dest',s:+1,w:0.6,t:pick(sd+7,['כל שבעת הצרכים היומיים, ממכולת ועד גן ילדים, עד '+fmtMin(far)+' הליכה','מכולת, מרפאה, בית ספר וגן ילדים: הכול עד '+fmtMin(far)+' ברגל','אפשר לחיות כאן בלי רכב: כל הצרכים היומיים עד '+fmtMin(far)+' הליכה'])});else if(n5>=5)out.push({k:'dest',s:+1,w:0.4,t:n5+' משבעת הצרכים היומיים עד 5 דק׳ הליכה'});}
    /* open-air parking */
    if(F.lot>=0.2){out.push({k:'lot',s:-1,w:F.lot*1.5,t:'חניון פתוח לצד '+Math.round(F.lot*100)+'% מהרחוב'});}
    return out;}
  function bikeBit(F){const r=F.r;if(F.ped>0.5&&F.bpath<0.3)return {s:+1,t:'בלי מכוניות: רוכבים בנחת, גם בלי שביל'};
    if(F.bpath>=0.6){const kind=F.road>=0.5?'ברמת הכביש':F.old>=0.5?'ישן, משורטט על המדרכה':'על המדרכה';const dirs=F.two>=F.bpath*0.6?'דו-כיווני':'לכיוון אחד';
      const gap=r?run(r,(b,k)=>{const a=binAgg(r)[k];return a&&!a.bike;}):null;
      const net=F.c_net===F.c_net?(F.c_net>=0.9?', מחובר לרשת השבילים הגדולה בעיר':F.c_net<0.4?', אבל מנותק משאר הרשת':''):'';
      const gw=gap&&gap[1]-gap[0]>=150&&F.bpath<0.95?where(r,gap[0],gap[1]):'';
      return {s:F.road>=0.5&&F.two>=F.bpath*0.6?+1:0,t:('שביל '+dirs+' '+kind+' '+partF(F,F.bpath)).trim()+net+(gw?'. '+gw+' הוא נקטע':'')};}
    if(F.bpath>=0.2&&!F.seg)return {s:-1,t:'שביל רק '+part(F.bpath)+'. בשאר הרחוב רוכבים בכביש, עם '+veh(F.veh)+' כלי רכב ביום'};
    if(F.veh>=6000||F.bus>=20)return {s:-1,t:'אין שביל, ורוכבים בין '+veh(F.veh)+' כלי רכב ביום'+(F.bus>=6?' ו-'+Math.round(F.bus)+' אוטובוסים בשעת שיא':'')};
    if(F.ow>=0.5){const ed=F.ed.filter(e=>!EBK[e]&&CFW&&CFW[e]>0&&CFW[e]<4);const c=ed.length?Math.round(median(ed.map(e=>CFW[e]))):0;const fr=ed.filter(e=>CFREE&&CFREE[e]<255).map(e=>CFREE[e]/10);
      const fw=fr.length?median(fr).toFixed(1):null;
      return {s:c===1?+1:0,t:'רחוב חד-סטרי בלי שביל, עם '+veh(F.veh)+' כלי רכב ביום. '+(c===1?'בין המכוניות החונות נשארים '+(fw?fw+' מ׳':'מספיק מקום')+', אפשר לפתוח אותו לרכיבה נגד הכיוון':c===3?'החניה משני הצדדים משאירה '+(fw?fw+' מ׳':'מעט מקום')+', צר מדי לרכיבה נגד הכיוון':c===2?'בין החונים נשארים '+(fw?fw+' מ׳':'כ-3 מ׳')+': גבולי לרכיבה נגד הכיוון':'הרוחב בין החונים לא נמדד, ולא ידוע אם אפשר לרכוב נגד הכיוון')};}
    return F.veh<3000?{s:+1,t:'אין שביל, אבל התנועה דלילה: '+veh(F.veh)+' כלי רכב ביום, ואפשר לרכוב בכביש'}:{s:0,t:'אין שביל, והתנועה בינונית: '+veh(F.veh)+' כלי רכב ביום'};}
  function transitBit(F){const b=Math.round(F.bus),rail=F.rail,parts=[],more=[];let s=0;
    if(b>=20){parts.push(b+' אוטובוסים בשעת שיא לכל כיוון');if(F.lane>=0.8){parts.push(('עם נת״צ '+partF(F,F.lane).replace('לכל אורכו','לכל האורך')).trim());s=+1;}else if(F.lane>=0.2)parts.push((F.lane>=0.6?'עם נת״צ ':'נת״צ רק ')+partF(F,F.lane));else{parts.push('בלי נת״צ');s=-1;}
      if(F.speed)parts.push((F.speed<12?'וזוחלים ':'ונוסעים ')+Math.round(F.speed)+' קמ״ש בממוצע בבוקר');}
    else if(b>=6)parts.push(b+' אוטובוסים בשעת שיא לכל כיוון');
    else if(F.c_freq>=0.9)parts.push('אוטובוס כל כמה דקות בתחנה סמוכה');
    else{parts.push('מעט אוטובוסים');s=-1;}
    const fr=railM(F.ed,FRAILM);
    if(rail<=500){more.push((S.future?'ב-2031 ':'')+'תחנת רכבת או רק״ל '+(rail<=150?'ממש כאן':'עד '+m(rail)+' הליכה'));s=Math.max(s,0)+1;}
    else if(!S.future&&fr<=500&&rail>5000)more.push('היום אין תחנת רכבת או רק״ל בטווח הליכה; עם הקו הסגול והירוק תהיה תחנה '+(fr<=150?'ממש כאן':'במרחק כ-'+m(Math.round(fr/10)*10)));
    else if(!S.future&&fr<=500&&rail-fr>=300){const sd=hash(F.r?F.r.name:'');more.push(pick(sd,['התחנה הקרובה של רכבת או רק״ל רחוקה היום כ-'+m(Math.round(rail/100)*100)+' הליכה; עם הקו הסגול והירוק היא תהיה '+(fr<=150?'ממש כאן':'כ-'+m(Math.round(fr/10)*10)),'הרק״ל תשנה כאן הרבה: מכ-'+m(Math.round(rail/100)*100)+' הליכה לתחנה היום ל'+(fr<=150?'תחנה ממש כאן':'כ-'+m(Math.round(fr/10)*10))+' עם הקו הסגול והירוק']));}
    else if(rail>=1200)more.push('הרכבת או הרק״ל הקרובה '+(rail>=2000?'רחוקה, יותר מ-2 ק״מ הליכה':'כ-'+m(rail)+' הליכה'));
    return {s,t:parts.join(', ')+(more.length?'. '+more.join('. '):'')};}

  /* the lead under the score. No fixed template: the strongest observations lead, two or three of them,
     joined by what they are to each other; the kind of street opens only when it adds something */
  
  
  function said(F){const k=new Set();if(F.ped<=0.5&&(F.blvd>0.5||F.veh>=15000||F.row<10))k.add('veh');if(F.row>=10||F.ped>0.5&&F.row>=8)k.add('act');if(F.veh>=15000&&F.corr&&F.blvd<=0.5)k.add('corr');return k;}
  /* neighbourhoods on each side of a street: points 90 m off its edges */
  function sides(r){if(r._sides)return r._sides;const L=new Map(),Rt=new Map(),n=r.edges.length,st=Math.max(1,Math.floor(n/16));
    for(let j=0;j<n;j+=st){const e=r.edges[j],a=E[2*e],b=E[2*e+1];let dx=NXY[2*b]-NXY[2*a],dy=NXY[2*b+1]-NXY[2*a+1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
      for(const[sg,Mp]of[[1,L],[-1,Rt]])for(const d of [70,160]){const h=hoodAt(EMX[e]-dy*d*sg,EMY[e]+dx*d*sg);if(h)Mp.set(h.name,(Mp.get(h.name)||0)+1);}}
    const top=Mp=>[...Mp.entries()].sort((a,b)=>b[1]-a[1]).map(x=>x[0]);const o=[top(L),top(Rt)];o.n=[L,Rt];return r._sides=o;}
  /* bike paths of other streets that meet this one */
  function bikeCross(r){const own=new Set(r.edges),sid=r.sid!=null?r.sid:ES[r.edges[0]],got=new Map();
    for(const e of r.edges)for(const n of [E[2*e],E[2*e+1]])for(let q=off[n];q<off[n+1];q++){const e2=ade[q];if(own.has(e2)||!EBK[e2]||ES[e2]===sid)continue;const nm=SNAMES[ES[e2]];if(!goodName(nm))continue;if(!got.has(nm))got.set(nm,[]);got.get(nm).push(e2);}
    return [...got.entries()].slice(0,3);}
  const le0=n=>(/^[א-ת]/.test(n)?'ל':'ל-')+hoodLink(n);
  function hoodLink(name){const i=HOODS.findIndex(h=>h.name===name);return i<0?name:ML(name,{go:()=>selectHood(i)});}
  function stLink(o){return ML(o.name,{go:()=>{const p=streetProfile(o.sid);if(p)openProfile(p,true);}});}
  /* one pass over the network: every named street with its traffic, crossing, longest gap, length and centre */
  let ST=null;function streets(){if(ST)return ST;const A=new Map();
    for(let e=0;e<M;e++){const sid=ES[e];if(sid==null||sid>=SNAMES.length||EPED[e]===1)continue;let a=A.get(sid);if(!a)A.set(sid,a={sid,name:SNAMES[sid],L:0,v:0,vl:0,x:0,xl:0,cx:0,cy:0,blk:0,bl:0,et:0});
      const w=EW[e];a.L+=w;if(EVSRC[e]<3){a.v+=EVEH[e]*100*w;a.vl+=w;}const cx=CF.xing[e];if(cx===cx){a.x+=cx*w;a.xl+=w;}a.cx+=EMX[e]*w;a.cy+=EMY[e]*w;if(LBLOCK[e]>a.blk)a.blk=LBLOCK[e];a.bl+=EWBLVD[e]*w;if(ETYPE[e]===1)a.et+=w;}
    ST=[...A.values()].filter(a=>a.L>=500).map(a=>({sid:a.sid,name:a.name,len:a.L,veh:a.vl?a.v/a.vl:0,xing:a.xl?a.x/a.xl:NaN,x:a.cx/a.L,y:a.cy/a.L,blk:a.blk,blvd:a.bl/a.L,etb:a.et/a.L}));return ST;}
  const cen=r=>{let x=0,y=0,L=0;for(const e of r.edges){x+=EMX[e]*EW[e];y+=EMY[e]*EW[e];L+=EW[e];}return [x/L,y/L];};
  /* the shared finding: a busy road that is hard to cross, with a different neighbourhood on each side */
  function barrier(r,F){if(r._bar!==undefined)return r._bar;F=F||NARR.of(r);r._bar=null;if(F.ped>=0.5||!(F.veh>=15000||F.main>0.5)||!(F.c_xing<0.45))return null;
    const sd0=sides(r),[L,Rt]=sd0.n;let A=null,B=null,da=1,db=1;for(const[k,v]of L){const d=v-(Rt.get(k)||0);if(d>da){da=d;A=k;}}for(const[k,v]of Rt){const d=v-(L.get(k)||0);if(d>db&&k!==A){db=d;B=k;}}
    const weak=Array.from(r.edges).filter(e=>CF.xing[e]<0.3&&EPED[e]!==1);if(!A||!B)return null;
    return r._bar={a:A,b:B,ai:HOODS.findIndex(h=>h.name===A),bi:HOODS.findIndex(h=>h.name===B),weak,xing:F.c_xing,veh:F.veh,block:F.block};}
  /* a comparable road nearby that is easy to cross */
  function better(r,F){const[x,y]=cen(r),sid=r.sid!=null?r.sid:ES[r.edges[0]];let best=null,bd=1e9;
    const need=Math.max(0.5,F.c_xing+0.25);for(const o of streets()){if(o.sid===sid||o.len<600||!(o.xing>=need)||o.veh<F.veh*0.6||o.veh>F.veh*1.8)continue;const d=Math.hypot(o.x-x,o.y-y);if(d<4500&&d<bd){bd=d;best=o;}}return best;}
  /* the nearest street that works as a boulevard: a walkable median along most of it */
  function realBlvd(r){const[x,y]=cen(r),sid=r.sid!=null?r.sid:ES[r.edges[0]];let best=null,bd=1e9;for(const o of streets()){if(o.sid===sid||o.blvd<0.6||o.len<500)continue;const d=Math.hypot(o.x-x,o.y-y);if(d<bd){bd=d;best=o;}}return best;}
  /* every busy road that cuts a neighbourhood off from its neighbour, for the neighbourhood card */
  const BOF=new Map();function barriersOf(h){if(BOF.has(h))return BOF.get(h);const name=HOODS[h]&&HOODS[h].name,sids=new Set();
    for(let e=0;e<M;e++)if(EHOOD[e]===h&&EPED[e]!==1&&EVEH[e]*100>=12000&&goodName(SNAMES[ES[e]]))sids.add(ES[e]);
    const out=[];for(const sid of sids){const r=streetProfile(sid);if(!r)continue;const b=barrier(r);if(b&&(b.a===name||b.b===name))out.push({sid,name:SNAMES[sid],other:b.a===name?b.b:b.a,otherI:b.a===name?b.bi:b.ai,weak:b.weak,veh:b.veh,block:b.block,xing:b.xing});}
    out.sort((p,q)=>p.xing-q.xing);BOF.set(h,out);return out;}
  function more(F){const r=F.r,sd=hash(r&&r.name||''),o=[];if(F.ped>0.5)return o;
    if(F.shade>=55&&F.db>=66)o.push({k:'gn',s:-1,w:1.3,cover:['shade','noise'],l:'walk',t:pick(sd,['ירוק ורועש: עצים מצלים על '+Math.round(F.shade)+'% מהמדרכות, ועדיין '+LRI(Math.round(F.db)+' dB')+' על המדרכה','הצל כאן טוב, '+Math.round(F.shade)+'% מהמדרכות, אבל הרעש לא: '+LRI(Math.round(F.db)+' dB')+', '+WHO(F.db,sd)])});
    const bar=r?barrier(r,F):null;
    if(bar)o.push({k:'barrier',s:-1,w:1.6+(0.45-F.c_xing),cover:[],l:'walk',t:pick(sd+2,['הוא '+ML('חוצץ',{ed:bar.weak})+' בין '+hoodLink(bar.a)+' '+le0(bar.b),hoodLink(bar.a)+' ו'+hoodLink(bar.b)+' יושבות משני צדדיו, ו'+ML('המעבר ביניהן קשה',{ed:bar.weak}),'בין '+hoodLink(bar.a)+' '+le0(bar.b)+' עובר כאן כביש ש'+ML('קשה לחצות',{ed:bar.weak})+', וההליכה בין שתי השכונות נפגעת'])});
    if(r&&bar){const alt=better(r,F);if(alt)o.push({k:'alt',s:0,w:0.85,with:'barrier',cover:[],l:'walk',t:pick(sd+3,['לעומתו, ב'+stLink(alt)+' עוברים כ-'+nice(Math.round(alt.veh/100)*100)+' כלי רכב ביום, ועדיין יש שם מקום לחצות כל '+m(alt.blk)+' לכל היותר',stLink(alt)+', לא רחוק מכאן, מראה שאפשר אחרת: כ-'+nice(Math.round(alt.veh/100)*100)+' כלי רכב ביום, ומקום לחצות כל '+m(alt.blk)+' לכל היותר'])});}
    if(F.etb>=0.5&&F.blvd<0.3&&F.ped<0.5){const bv=realBlvd(r);o.push({k:'blvdx',s:-1,w:1.5,cover:[],l:'walk',t:pick(sd+5,['בשכבת הרחובות העירונית הוא רשום כשדרה, אבל אין בו שביל הליכה באמצע: '+veh(F.veh)+' כלי רכב ביום'+(F.corr?' ו-'+F.corr+' מ׳ מחזית לחזית':''),'שדרה רק בשם: העירייה מסווגת אותו כשדרה, אבל אין בו שביל הליכה באמצע, והוא מתפקד ככביש של '+veh(F.veh)+' כלי רכב ביום'])+(bv?'. '+pick(sd+6,['שדרה שעובדת נראית כמו ','להשוואה: ','כך נראית שדרה: '])+stLink(bv):'')});}
    if(r&&F.bpath<0.3){const xs=bikeCross(r);if(xs.length)o.push({k:'bikex',s:-1,w:0.75,cover:[],l:'bike',t:(xs.length>1?'שבילי ':'השביל של ')+xs.map((x,i)=>(i&&i===xs.length-1?' ו':i?', ':'')+ML(x[0],{ed:x[1]})).join('')+(xs.length>1?' חוצים':' חוצה')+' אותו, אבל לאורכו אין שביל שיחבר ביניהם'});}
    return o;}
  
  

  /* section 36: the opening is an overview, not a table in words (Ido's feedback, 23.12.2026). What the street is and does in
     the city, what it is like to be in it, and what would change it most, in plain words and with no figures; the figures go
     down to the lens lines and the crossing and noise boxes, where each one is explained. docs/profile-taste.md has the rules */
  const PARKY=/פארק|גן |גני |הירקון|חוף|טיילת/;
  function lead(F){const r=F.r,sd=hash(r?r.name:(F.ed[0]+''));F._kind=false;F._used=new Set();
    const O=LB.osm||{lanes:{},sq:[],ped:{}},pdO=r?O.ped[r.name]:null;
    const busy=F.veh>=15000||F.main>0.5,ped=F.ped>0.5||!!(pdO&&pdO[0]>=r.len*0.6&&F.veh<4000),blvd=F.blvd>0.5;
    const rn=r?(()=>{const s=new Set();for(const e of r.edges){s.add(E[2*e]);s.add(E[2*e+1]);}return [...s];})():[];
    const dTo=(x,y)=>{let d=1e9;for(const n of rn)d=Math.min(d,Math.hypot(NXY[2*n]-x,NXY[2*n+1]-y));return d;};
    const central=r&&(blvd?r.len>=1200&&(F.bus>=30||F.veh>=10000):r.len>=1500&&F.row>=10&&(F.row>=15||F.bus>=30));
    const word=ped?'רחוב בלי מכוניות':blvd?(central?'אחת השדרות המרכזיות בעיר':'שדרה'):F.veh>=40000?'כביש עמוס מאוד':busy?'כביש עמוס':F.row>=10?(central?'אחד הרחובות המסחריים המרכזיים בעיר':'רחוב מסחרי'):F.veh<3000?'רחוב מגורים שקט':'רחוב עירוני';
    const fem=!ped&&blvd;const bar=r&&!ped?barrier(r,F):null;let s1;
    if(bar){F._used.add('barrier');const pa=PARKY.test(bar.a),pb=PARKY.test(bar.b);
      if(pa!==pb){const park=pa?bar.a:bar.b,other=pa?bar.b:bar.a;s1=word+' ש'+ML(fem?'מנתקת':'מנתק',{ed:bar.weak})+' את '+hoodLink(other)+' מ'+hoodLink(park);}
      else s1=pick(sd,[word+' ש'+ML(fem?'חוצצת':'חוצץ',{ed:bar.weak})+' בין '+hoodLink(bar.a)+' '+le0(bar.b),word+' שעובר'+(fem?'ת':'')+' בין '+hoodLink(bar.a)+' '+le0(bar.b)+' ו'+ML(fem?'מפרידה':'מפריד',{ed:bar.weak})+' ביניהן']);}
    else if(r&&!ped&&busy&&F.c_xing<0.45&&(()=>{const[L0,R0]=sides(r).n;F._thru=[...L0.keys()].filter(k=>Math.min(L0.get(k),R0.get(k)||0)>=3).sort((a,b)=>Math.min(R0.get(b),L0.get(b))-Math.min(R0.get(a),L0.get(a))).slice(0,2);return F._thru.length;})()){
      const wk=Array.from(r.edges).filter(e=>CF.xing[e]<0.3&&EPED[e]!==1);F._used.add('barrier');
      s1=word+' '+pick(sd,['שעובר באמצע ','שחוצה את '])+and2(F._thru.map(hoodLink))+' ו'+ML(F._thru.length>1?'מפריד בין חלקיהן':'מפריד בין שני חלקיה',{ed:wk});}
    else if(ped)s1=F.row>=8?'רחוב בלי מכוניות, מלא עסקים פתוחים לרחוב':'רחוב בלי מכוניות';
    else if(blvd)s1=(central?'אחת השדרות המרכזיות בעיר, ':'שדרה ')+'עם שביל הליכה באמצע'+(F.row>=6?' וחנויות לאורכה':'');
    else if(F.row>=10)s1=central?pick(sd,['אחד הרחובות המסחריים המרכזיים בעיר, מלא חנויות ובתי קפה','רחוב מסחר מרכזי של העיר, עם חנויות ובתי קפה לאורכו']):pick(sd,['רחוב מסחרי חי','רחוב של חנויות ובתי קפה']);
    else if(F.veh<3000&&F.act<4)s1=F.quiet>=0.5?pick(sd,['רחוב מגורים שקט','רחוב מגורים קטן ושקט']):'רחוב מגורים';
    else s1=word;
    let half='';if(r&&r.len>=1500&&r.pos&&!F._noHalf){const xs0=crossings(r).filter(x=>x[0]>r.len*0.3&&x[0]<r.len*0.7).sort((p,q)=>Math.abs(p[0]-r.len/2)-Math.abs(q[0]-r.len/2));const cx0=xs0[0]||null,mid=cx0?cx0[0]:r.len/2,A0=[],B0=[];r.edges.forEach((e,j)=>(r.pos[j]<mid?A0:B0).push(e));
      const Fa=facts(A0,null),Fb=facts(B0,null),en=ends(r);
      const kw=f=>f.blvd>0.5?'שדרה של ממש, עם שביל הליכה באמצע':f.veh>=15000?'כביש עמוס':f.act>=10?'רחוב מסחרי חי':f.veh<4000&&f.quiet>=0.5?'רחוב שקט':'רחוב עירוני';
      let ka=kw(Fa),kb=kw(Fb);const BL='שדרה של ממש, עם שביל הליכה באמצע';
      if(pdO&&/^שדרות/.test(r.name)&&pdO[0]>=300){const dd=ed=>{let d=1e9;for(const e of ed)d=Math.min(d,Math.hypot(EMX[e]-pdO[1],EMY[e]-pdO[2]));return d;};if(dd(A0)<dd(B0))ka=BL;else kb=BL;F._prom=true;}
      if(ka!==kb){const TO={'הצפוני':'צפונה','הדרומי':'דרומה','המזרחי':'מזרחה','המערבי':'מערבה'};const pr=fem?'היא ':'הוא ';
        const la=cx0?ML('מהקצה '+en[0]+' ועד '+cx0[1],{ed:A0}):ML('בחלק '+en[0],{ed:A0}),lb=cx0?ML('מ'+cx0[1]+' '+TO[en[1]],{ed:B0}):ML('בחלק '+en[1],{ed:B0});
        half=la+' '+pr+ka+', ו'+lb+' '+pr+kb+'.';
        F._half=true;}}
    if(F._half&&!bar&&s1===word)s1='';
    if(F.etb>=0.5&&F.blvd<0.3&&!ped&&!F._half)s1=pick(sd+1,['שדרה רק בשם: ','רשום כשדרה, אבל בפועל '])+s1;
    
    /* what it is like: the good and the bad, as things, without figures */
    const good=[],bad=[];
    if(!ped&&(F.block>=F.std*3||F.c_xing<0.3))bad.push({w:3,t:pick(sd+2,['כמעט אין איפה לחצות','אין כמעט מקום בטוח לחצות'])});
    else if(!ped&&F.c_xing>=0.45&&F.veh<3000&&F.block>=F.std*1.8)bad.push({w:1.2,t:pick(sd+2,['קטע ארוך בלי רחוב שחוצה אותו','קטע ארוך בלי פנייה לרחוב אחר'])});
    else if(!ped&&(F.c_xing<0.45||F.block>=F.std*1.8))bad.push({w:2,t:'קשה לחצות'});
    else if(!ped&&F.veh>=6000&&F.c_xing>=0.7)good.push({w:1,t:'מעברים נוחים למרות התנועה'});
    /* a boulevard whose shops stand in its middle walk, not in the houses: kiosks and cafés within 10 m of the centre line */
    const midB=r&&r.pos&&F.blvd>0.5&&!ped?nearStreet(r,BIZG.length,(i,a)=>BIZXY[2*i+a],10).filter(([i])=>BIZG[i]>=1&&BIZG[i]<=5):[];
    const mall=r&&!ped?PLACES.find(o=>o.c==='shop'&&dTo(o.x,o.y)<=180):null;
    if(mall&&(F.act<4||F.one))bad.push({w:2.4,t:'העסקים מרוכזים ב'+ML(mall.n,{x:mall.x,y:mall.y})+' ולא פתוחים לרחוב'});
    else if(midB.length>=4&&F.act<4)good.push({w:1.6,t:ML('קיוסקים ובתי קפה',{pts:midB.map(([i])=>[BIZXY[2*i],BIZXY[2*i+1],14])})+' במרכז השדרה'});
    else if(!ped&&F.act<1.5&&(busy||F.veh>=6000))bad.push({w:2.2,t:pick(sd+3,['אין לאורכו עסקים שפתוחים לרחוב','אין חנויות או משהו שמזמין לעצור'])});
    else if(F.one&&!ped)bad.push({w:2,t:(F.one.n>=F.one.all*0.9?'כמעט כל העסקים מרוכזים ב':F.one.n>F.one.all/2?'רוב העסקים מרוכזים ב':'חצי מהעסקים מרוכזים ב')+ML('כתובת אחת',{pts:[[F.one.x,F.one.y,18]]})+' ולא לאורך הרחוב'});
    else if(F.row>=10&&!ped)good.push({w:1.4,t:'הרבה עסקים פתוחים לרחוב'});
    if(F.lot>=0.2)bad.push({w:1.6,t:'חניונים פתוחים במקום חזית'});
    if(F.db>=66.5&&!ped)bad.push({w:1.4,k:'noise',t:F.bus>=30?pick(sd+4,['הרעש של המכוניות והאוטובוסים מעיק על ההולכים','הרבה רעש ממכוניות ומאוטובוסים']):F.veh<1500?'רעש חזק מהרחובות שמסביב':pick(sd+4,['רעש חזק של תנועה','הרעש מהמכוניות חזק'])});else if(F.db<=57&&!ped)good.push({w:0.8,t:'שקט'});
    if(F.shade>=55)good.push({w:1.2,t:pick(sd+5,['צל טוב','מדרכות מוצלות','צל לאורך הדרך'])});else if(F.shade<=15)bad.push({w:1.1,k:'shade',t:pick(sd+5,['כמעט אין צל','המדרכות חשופות לשמש'])});
    /* OSM (Geofabrik 22.12.2026): squares and pedestrian areas that the street reaches, and lanes where they are tagged */
    let place='';if(r&&!ped&&!F._prom&&pdO&&pdO[0]>=150&&pdO[0]<=r.len*0.6&&dTo(pdO[1],pdO[2])<=60){let act=0;for(const n of rn)if(Math.hypot(NXY[2*n]-pdO[1],NXY[2*n+1]-pdO[2])<=150)act=Math.max(act,NACT[n]);
      place='חלק מ'+(fem?'השדרה':'הרחוב')+' הוא '+ML('מדרחוב',{x:pdO[1],y:pdO[2]})+(act>=10?', עם עסקים לאורכו':'')+'.';}
    if(!place&&r&&!ped&&LB.osm){let best=null;
      for(const q of O.sq){if(q[3]<800)continue;const rad=Math.sqrt(q[3])/2+35;let dm=1e9,act=0;
        for(const e of r.edges)for(const n of [E[2*e],E[2*e+1]]){const d=Math.hypot(NXY[2*n]-q[1],NXY[2*n+1]-q[2]);if(d<dm)dm=d;if(d<=rad+40)act=Math.max(act,NACT[n]);}
        if(dm<=rad&&(!best||q[3]>best.q[3]))best={q,act,dm};}
      if(best&&/^(כיכר|ככר|רחבת)/.test(best.q[0])){const q=best.q,nm=q[0];const L0=ML(nm||(q[3]>=1500?'כיכר רחבה בלי מכוניות':'רחבה בלי מכוניות'),{x:q[1],y:q[2]});
        /* a street that runs around the square (its nodes near the square on most sides) circles it, it does not open onto it */
        const rad=Math.sqrt(q[3])/2+60,secs=new Set();for(const e of r.edges)for(const n of [E[2*e],E[2*e+1]]){const dx=NXY[2*n]-q[1],dy=NXY[2*n+1]-q[2];if(Math.hypot(dx,dy)<=rad)secs.add(Math.floor((Math.atan2(dy,dx)+Math.PI)/(Math.PI/6))%12);}
        const around=secs.size>=9;
        place=(around?(fem?'השדרה מקיפה את ':'הרחוב מקיף את ')+L0+(best.act>=10?', ועסקים פתוחים אליה':''):pick(sd+9,['הרחוב נפתח אל '+L0,'ברחוב יש גם '+L0])+(best.act>=10?', עם עסקים סביבה':''))+'.';}
      else{const pd=O.ped[r.name];if(pd&&F.ped<0.2&&F.veh<5000&&pd[0]>=40&&pd[0]<=r.len*0.4){let dm=1e9,end=false,act=0;
        for(const e of r.edges)for(const n of [E[2*e],E[2*e+1]]){const d=Math.hypot(NXY[2*n]-pd[1],NXY[2*n+1]-pd[2]);if(d<dm)dm=d;if(d<=120)act=Math.max(act,NACT[n]);}
        const cnt=new Map();for(const e of r.edges)for(const n of [E[2*e],E[2*e+1]])cnt.set(n,(cnt.get(n)||0)+1);const eds=[...cnt].filter(x=>x[1]===1).map(x=>Math.hypot(NXY[2*x[0]]-pd[1],NXY[2*x[0]+1]-pd[2]));end=eds.length>0&&Math.min(...eds)<=90;
        if(dm<=60)place=(end?'בקצה הרחוב יש ':'ברחוב יש ')+ML('קטע בלי מכוניות',{x:pd[1],y:pd[2]})+(act>=10?', עם עסקים סביבו':'')+'.';}}
      const L=O.lanes[r.name];if(L&&!blvd&&L[0]>=r.len*0.4&&L[3]>=0.6&&F.veh<8000&&!busy)bad.push({w:1.8,k:'wide',t:(F.ow>0.5?'שני נתיבים או יותר בכיוון אחד':'שני נתיבים לכל כיוון')+', ומעט תנועה שצריכה אותם'});}
    if(F.bpath>=0.7){const al=F.bpath>=0.95?'לכל אורכו':'כמעט לכל אורכו';if(F.c_path>=0.7)good.push({w:1.1,t:'שביל אופניים טוב '+al});else if(F.old>=0.5)bad.push({w:1,t:'שביל אופניים ישן, על המדרכה'});}else if(busy&&F.bpath<0.3)bad.push({w:1,t:'אין שביל אופניים'});
    if(F.rail<=500){const st=P.rail_future;let best=-1,bd=1e9;for(let i=0;i<st.n.length;i++){if(!S.future&&(st.l[i]==='סגול'||st.l[i]==='ירוק'))continue;const n=st.node[i],d=dTo(NXY[2*n],NXY[2*n+1]);if(d<bd){bd=d;best=i;}}
      good.push({w:1,t:best>=0&&st.l[best]!=='rail'?'תחנת רק״ל קרובה':'תחנת רכבת קרובה'});}
    if(F.transit>=0.8&&F.bus>=10)good.push({w:0.9,t:'אוטובוסים תכופים'});
    good.sort((a,b)=>b.w-a.w);bad.sort((a,b)=>b.w-a.w);const G=good.slice(0,r&&r.len>=1500?3:2).map(x=>x.t),B=bad.slice(0,bar?2:3).map(x=>x.t);
    let s2='';if(G.length&&B.length)s2=pick(sd+6,['יש בו '+and2(G)+', אבל '+and2(B)+'.','יש כאן '+and2(G)+'; מנגד, '+and2(B)+'.']);
    else if(B.length)s2=cap1(and2(B))+'.';else if(G.length)s2='יש בו '+and2(G)+'.';
    if(fem)s2=s2.replace('יש בו ','יש בה ').replace('אין לאורכו','אין לאורכה').replace('לכל אורכו','לכל אורכה');
    if(place)s2+=(s2?' ':'')+(fem?place.replace('ברחוב יש','בשדרה יש').replace('הרחוב נפתח','השדרה נפתחת').replace('בקצה הרחוב','בקצה השדרה'):place);
    /* transit, only where it says something about the street: a main bus axis, or a future line along it */
    let s4='';if(r&&!ped){const st=P.rail_future,L={};for(let i=0;i<st.n.length;i++){const l=st.l[i];if(l!=='סגול'&&l!=='ירוק')continue;const n=st.node[i];if(dTo(NXY[2*n],NXY[2*n+1])<=200)L[l]=(L[l]||0)+1;}
      const fl=Object.keys(L).sort((a,b)=>L[b]-L[a])[0],axis=F.bus>=40;
      if(fl&&F.rail>700&&(F.veh>=6000||F.bus>=10))s4=L[fl]>=2?(axis?(fem?'זו':'זה')+' ציר אוטובוסים ראשי, ו':'')+'הקו ה'+fl+' שיעבור לאורכו צפוי לשנות את התחבורה בו.':(axis?(fem?'זו':'זה')+' ציר אוטובוסים ראשי, ו':'')+'תחנה של הקו ה'+fl+' תהיה ממש ליד.';
      else if(axis&&!F.lane)s4=(fem?'זו':'זה')+' ציר אוטובוסים ראשי, ואין בו נת״צ.';}
    if(s1&&!half&&!s2&&!s4&&r&&!bar){const hc=new Map();for(const e of r.edges){const h=EHOOD[e];if(h<HOODS.length)hc.set(h,(hc.get(h)||0)+EW[e]);}const h=[...hc].sort((p,q)=>q[1]-p[1])[0];if(h)s1+=', '+hoodLink(HOODS[h[0]].name);}
    return ((s1?cap1(s1)+'. ':'')+(half?half+' ':'')+s2+(s4?' '+s4:'')).replace(/\s+/g,' ').trim();}
  const and2=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' ו'+a[a.length-1];
  const cap1=t=>t;
  /* one line under each lens row: what the lead did not already say */
  function lensLine(F,k){if(!F._used)lead(F);const u=F._used;const rest=t=>t.split('. ').slice(1).join('. ');
    if(k==='bike'){const bx=more(F).find(x=>x.k==='bikex');const bt=bikeBit(F).t;if(bx&&!u.has('bikex'))return bx.t+'.';if(u.has('bike')){const r0=rest(bt);return r0?r0+'.':'';}return bt+'.';}
    if(k==='transit'){const t=transitBit(F).t;if(u.has('transit')){const r0=rest(t);return r0?r0+'.':'';}return t+'.';}
    const w0=walkBits(F,F._kind?said(F):new Set()).concat(more(F).filter(x=>x.l==='walk'&&!x.with)),w=w0.filter(x=>!u.has(x.k)&&x.k!=='cross'&&!(u.has('gn')&&(x.k==='shade'||x.k==='noise')));
    const g=w.filter(x=>x.s>0).sort((a,b)=>b.w-a.w)[0],b=w.filter(x=>x.s<0).sort((a,b)=>b.w-a.w)[0];
    if(b&&b.k==='gn')return b.t+'.';
    if(!g&&!b){const c=lensComps('walk').filter(q=>['dest','cross','shade','xing'].includes(q.k)).map(q=>[q.label,F['c_'+q.k]]).filter(q=>q[1]===q[1]).sort((p,q)=>q[1]-p[1]);return c.length>2?'הכי חזק כאן: '+c[0][0]+' ('+Math.round(c[0][1]*100)+' מתוך 100). הכי חלש: '+c[c.length-1][0]+' ('+Math.round(c[c.length-1][1]*100)+').':'';}
    if(g&&b)return g.t+'. '+(/(^| )אבל /.test(b.t)?'':pick(hash(F.r?F.r.name:'')+9,['אבל ','מנגד, ']))+b.t+'.';if(b)return b.t+'.';if(g)return g.t+'.';return '';}

  /* the crossing box: what crossing here takes, in metres, cars and the gaps between safe places to cross */
  
  
  /* "what would fix it": the place, what is there today, and what changes for whom */
  
  return {le0,sides,barrier,barriersOf,better,stLink,hoodLink,facts,lead,lensLine,where,near,crossings,bikeBit,run};})();
/* the street card and the segment card read the story: the lead replaces the lens-by-lens verdict (kept as its hover), a line under each lens */
NARR.of=r=>{const k=S.future?'_nf1':'_nf0';return r[k]||(r[k]=NARR.facts(Array.from(r.edges),r));};
NARR.dress=(card,F)=>{const vp=card.querySelector('p.verdict');if(vp&&!vp.dataset.narr){vp.dataset.tip=vp.textContent;vp.dataset.narr='1';{const q=F.r&&PLACE_S.get(F.r.name);/* a hand-written line that already tells the two ends apart */if(q&&/במערב|במזרח/.test(q[0]))F._noHalf=true;const t=NARR.lead(F),i=t.indexOf('. ');if(q){vp.innerHTML='<b class="k1">'+mlHTML(placeTxt(q[0]))+'</b> '+mlHTML(t);vp.insertAdjacentHTML('afterend',placeSrc(q));}else vp.innerHTML=i>0?'<b class="k1">'+mlHTML(t.slice(0,i+1))+'</b> '+mlHTML(t.slice(i+2)):'<b class="k1">'+mlHTML(t)+'</b>';}}
};
new MutationObserver(()=>{if(!(S.ent&&S.ent.t==='seg'))return;const card=document.getElementById('card');if(card.querySelector('p.verdict[data-narr]'))return;NARR.dress(card,NARR.facts([S.ent.e],null));}).observe(document.getElementById('card'),{childList:true});
/* section: the street seen standing in it, facade to facade (spec section 30). One model per block, read from the data:
   the width between the buildings (corr_m), building heights (floors), trees by side (canopy survey), shops by side (business
   licensing), the bike path and its side (municipal layer), bus lane and buses, light rail on the street, parking where it was
   derived or measured, one-way streets and car-free streets. The number of lanes follows the same rule as the top-down drawing,
   because there is no open lane layer; the sidewalks are what is left of the measured width, so they are drawn, never told */
const SEC=(()=>{
  const LANE=3.25,BUSW=3.5,PARKW=2.2,BIKE1=1.8,BIKE2=3,RAILW=7.4,SWMIN=1.6;
  /* blocks: the stretches between named cross streets; short ones merge, long ones split so no step is longer than 300 m */
  function blocks(r){if(r._blk)return r._blk;const xs=NARR.crossings(r).map(x=>x[0]).filter(p=>p>20&&p<r.len-20);const cut=[0];
    for(const p of xs)if(p-cut[cut.length-1]>=70)cut.push(p);if(r.len-cut[cut.length-1]<50&&cut.length>1)cut.pop();cut.push(r.len);
    const out=[];for(let i=0;i+1<cut.length;i++){const a=cut[i],b=cut[i+1],n=Math.max(1,Math.round((b-a)/300));for(let k=0;k<n;k++)out.push([a+(b-a)*k/n,a+(b-a)*(k+1)/n,n>1?k+1:0,n]);}
    const B=out.map(([a,b,part,of])=>{const ed=[];r.edges.forEach((e,j)=>{if(r.pos[j]>=a&&r.pos[j]<b+(b>=r.len?1:0))ed.push(e);});return{a,b,part,of,ed};}).filter(q=>q.ed.length);
    B.forEach(q=>{q.where=NARR.where(r,q.a,q.b)||NARR.near(r,(q.a+q.b)/2);q.mid=q.ed[q.ed.length>>1];});return r._blk=B;}
  const maj=(a,f)=>{const c=new Map();for(const e of a){const v=f(e);c.set(v,(c.get(v)||0)+EW[e]);}let b=null,bw=-1;for(const[v,w] of c)if(w>bw){bw=w;b=v;}return b;};
  /* what stands on each side of a block: storeys of the buildings and shops at street level, from the block's own edges */
  function sides(ed){let cx=0,cy=0;for(const e of ed){cx+=EMX[e];cy+=EMY[e];}cx/=ed.length;cy/=ed.length;const a=ed[0],b=ed[ed.length-1];
    let dx=EMX[b]-EMX[a],dy=EMY[b]-EMY[a];if(Math.hypot(dx,dy)<5){const n0=E[2*a],n1=E[2*a+1];dx=NXY[2*n1]-NXY[2*n0];dy=NXY[2*n1+1]-NXY[2*n0+1];}const dl=Math.hypot(dx,dy)||1;dx/=dl;dy/=dl;
    const seg=e=>[EMX[e],EMY[e]];const near=(x,y,lim)=>{let bd=1e9,bs=0;for(const e of ed){const d=segD(x,y,e);if(d<bd){bd=d;const m=seg(e);bs=dx*(y-m[1])-dy*(x-m[0]);}}return bd<=lim?bs:null;};
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const e of ed){x0=Math.min(x0,EMX[e]);x1=Math.max(x1,EMX[e]);y0=Math.min(y0,EMY[e]);y1=Math.max(y1,EMY[e]);}
    const fl={'-1':[],'1':[]},biz={'-1':0,'1':0};const L=BL.bld;
    for(let i=0;i<L.n;i++){const bx=BLD_CX[i],by=BLD_CY[i];if(bx<x0-60||bx>x1+60||by<y0-60||by>y1+60)continue;const s=near(bx,by,45);if(s==null)continue;fl[s>0?'-1':'1'].push(L.ex[i]||1);}
    for(let i=0;i<BIZG.length;i++){if(BIZG[i]<1||BIZG[i]>5)continue;const bx=BIZXY[2*i],by=BIZXY[2*i+1];if(bx<x0-45||bx>x1+45||by<y0-45||by>y1+45)continue;const s=near(bx,by,40);if(s==null)continue;biz[s>0?'-1':'1']++;}
    const med=a=>{if(!a.length)return 0;const q=[...a].sort((u,v)=>u-v);return q[q.length>>1];};
    return{dx,dy,cx,cy,fl:{'-1':med(fl['-1']),'1':med(fl['1'])},biz};}
  /* the model: strips from the left building to the right one, facing the direction of the street's chainage. side 1 = right */
  function model(r,blk){if(blk._m&&blk._mf===S.future)return blk._m;const ed=blk.ed,L=ed.reduce((s,e)=>s+EW[e],0)||1;
    const F=NARR.facts(ed,null),sd=sides(ed);const D=illData(r),RL=binRail(r),BB=roadBusBins(r);const kb=[];r.edges.forEach((e,j)=>{if(ed.includes(e)){const k=roadBin(r,j);if(!kb.includes(k))kb.push(k);}});
    const dd=kb.map(k=>D[k]).filter(Boolean);const rail=kb.some(k=>RL[k]&&RL[k].surf)?RL[kb.find(k=>RL[k]&&RL[k].surf)]:null,tunnel=!rail&&kb.some(k=>RL[k]&&!RL[k].surf)?RL[kb.find(k=>RL[k])]:null;
    const trees={'-1':0,'1':0};for(const d of dd)for(const t of d.trees)trees[String(t[1])]++;
    const bkSide=(()=>{const c={};for(const d of dd)if(d.bike!=null)c[d.bike]=(c[d.bike]||0)+1;let b=null,bn=0;for(const k in c)if(c[k]>bn){bn=c[k];b=+k;}return b;})();
    const pk=Math.max(0,...kb.map(k=>BB.peak[k]||0)),lane=kb.some(k=>BB.lane[k]);
    const corr=F.corr||0,blvd=F.blvd>0.5,ow=F.ow>0.5&&!blvd&&!rail,ped=F.ped>0.5,part=F.part>0.5;
    const lpd=ped||part?0:rail?1:blvd?(pk>=30?2:1):(pk>=30||corr>=32?2:1);
    const bike=F.bpath>0.4?{side:bkSide==null?1:bkSide,two:F.two>=F.bpath*0.6,road:F.road>=0.5,old:F.old>=0.5}:null;
    const pv=maj(ed,e=>PARK?PARK[e]:255),psrc=maj(ed,e=>PSRC?PSRC[e]:0);const park=ped||part||rail?0:pv===2?2:pv===1||pv===3?1:0;
    const st=[];const add=(k,w,o)=>st.push(Object.assign({k,w},o||{}));
    /* the carriageway, left to right */
    const road=[];
    if(ped)road.push({k:'paving',w:0,flex:1});
    else if(part){road.push({k:'paving',w:0,flex:1});}
    else{
      if(park===2)road.push({k:'park',w:PARKW,side:-1});
      if(bike&&bike.road&&bike.side===-1)road.push({k:'bike',w:bike.two?BIKE2:BIKE1,side:-1,two:bike.two});
      if(ow){for(let i=0;i<lpd;i++)road.push({k:'lane',w:LANE,dir:1,bus:lane&&i===lpd-1});}
      else{for(let i=0;i<lpd;i++)road.push({k:'lane',w:i===0&&lane?BUSW:LANE,dir:-1,bus:lane&&i===0});
        if(rail)road.push({k:'rail',w:RAILW,line:rail.l});else if(blvd)road.push({k:'median',w:Math.max(6,Math.min(14,corr*0.28||10)),walk:true,bike:bike&&bike.side===0});
        for(let i=0;i<lpd;i++)road.push({k:'lane',w:LANE,dir:1});}
      if(bike&&bike.road&&bike.side!==-1&&!(blvd&&bike.side===0))road.push({k:'bike',w:bike.two?BIKE2:BIKE1,side:1,two:bike.two});
      if(park>=1)road.push({k:'park',w:PARKW,side:1});}
    const rw=road.reduce((s,q)=>s+q.w,0);
    const swBike=bike&&!bike.road&&!(blvd&&bike.side===0)?{side:bike.side===-1?-1:1,w:bike.two?BIKE2:BIKE1,old:bike.old}:null;
    /* the width the sidewalks share: the road parcel (property line to property line) where the city zones one, else the building fronts, which take in front gardens */
    const rowW=ROWM?(()=>{const a=ed.filter(e=>ROWM[e]<255).map(e=>[ROWM[e],EW[e]]).sort((x,y)=>x[0]-y[0]);if(!a.length)return 0;const T=a.reduce((s,x)=>s+x[1],0);let c=0;for(const[v,w] of a){c+=w;if(c>=T/2)return v;}return 0;})():0;
    let tot=rowW>=6?rowW:(corr||0),est=!(rowW>=6||corr);if(!tot)tot=ped?14:rw+2*3.5+(swBike?swBike.w:0);
    let sw=(tot-rw-(swBike?swBike.w:0))/2;if(ped||part){sw=0;}else if(sw<SWMIN){sw=SWMIN;tot=rw+2*SWMIN+(swBike?swBike.w:0);est=true;}
    if(ped||part){add('sw',0,{side:-1,trees:trees['-1'],flex:1,paved:true,bike:bike?{w:bike.two?BIKE2:BIKE1,old:bike.old}:null,shared:part});}
    else{add('sw',sw+(swBike&&swBike.side===-1?swBike.w:0),{side:-1,trees:trees['-1'],bike:swBike&&swBike.side===-1?swBike:null});
      road.forEach(q=>st.push(q));
      add('sw',sw+(swBike&&swBike.side===1?swBike.w:0),{side:1,trees:trees['1'],bike:swBike&&swBike.side===1?swBike:null});}
    if(ped||part)st[0].w=tot;
    const M={st,tot,corr,rowW,est,lpd,ow,ped,part,blvd,rail,tunnel,lane,bus:Math.round(F.bus),pk,park,psrc,pv,bike,fl:sd.fl,biz:sd.biz,trees,shade:F.shade,db:F.db,veh:F.veh,F,blk,len:L};
    blk._m=M;blk._mf=S.future;return M;}
  /* change a model by a fix's ops: remove, add or convert strips; the freed width goes to the sidewalks unless an op says where */
  function apply(M0,ops){const M=JSON.parse(JSON.stringify({...M0,F:null,blk:null}));M.F=M0.F;M.blk=M0.blk;const st=M.st;let freed=0;
    const find=(k,side)=>{let idx=-1;st.forEach((q,i)=>{if(q.k!==k)return;if(side==null||side===0)idx=idx<0?i:idx;else if((q.side===side)||(q.dir===side&&q.k==='lane')||(q.k==='lane'&&q.bus&&side===q.dir)){if(side===1)idx=i;else if(idx<0)idx=i;}});return idx;};
    for(const o of ops||[]){
      if(o.op==='remove'&&o.strip==='swbike'){for(const q of st)if(q.k==='sw'&&q.bike){q.bike=null;q.wider=true;}}
      else if(o.op==='remove'){const i=o.strip==='lane'?find('lane',o.side):find(o.strip,o.side);if(i>=0){freed+=st[i].w;st.splice(i,1);}}
      else if(o.op==='convert'){const i=o.strip==='lane'?find('lane',o.side):find(o.strip,o.side);if(i<0)continue;const q=st[i];
        if(o.to==='bus'){q.k='lane';q.bus=true;q.isNew=true;}
        else if(o.to==='bike'){st[i]={k:'bike',w:o.w||q.w,side:o.side||1,two:!!o.two,isNew:true,prot:true};freed+=q.w-(o.w||q.w);}
        else if(o.to==='trees'){st[i]={k:'treepits',w:q.w,side:q.side,isNew:true};}
        else if(o.to==='paving'){st.length=0;st.push({k:'sw',w:M.tot,side:-1,flex:1,paved:true,trees:(M.trees['-1']||0)+(M.trees['1']||0),isNew:true,bike:M.bike?{w:BIKE2}:null});freed=0;break;}
        else if(o.to==='sidewalk'){freed+=q.w;st.splice(i,1);}}
      else if(o.op==='add'){const sw=st.filter(q=>q.k==='sw');const at=o.side===-1?0:st.length-1;
        if(o.strip==='trees'){sw.forEach(q=>{q.trees=Math.max(q.trees||0,2);q.newTrees=true;});}
        else if(o.strip==='bike'){const i=o.side===-1?1:st.length-1;st.splice(i,0,{k:'bike',w:o.w||(o.two?BIKE2:BIKE1),side:o.side||1,two:!!o.two,isNew:true,prot:true,contra:!!o.contra});const take=o.w||(o.two?BIKE2:BIKE1);freed-=take;}
        else if(o.strip==='crossing'){M.crossing=true;}
        else if(o.strip==='stop'){M.stop=true;}
        else if(o.strip==='slow'){M.slow=true;}}}
    if(freed){const sw=st.filter(q=>q.k==='sw'&&!q.flex);if(sw.length){sw.forEach(q=>{q.w+=freed/sw.length;q.wider=freed>0.5?true:q.wider;});}}
    M.after=true;return M;}

  /* ---------- drawing ---------- */
  const C={...TOK.ill,asph:'#8f8a82',asph2:'#a39e95',curb:'#bdb5a4',mark:'#f7f4ec',sky:'#fbfaf7',glass:'#c9d6dc',wall:'#e7e1d4',wall2:'#ded7c8',ink:'#121212',ink3:'#77746c',car:'#5d5a55',car2:'#77736c',rail:'#7c776f'};
  const person=(x,g,s,k)=>{const h=1.7*s,hr=0.13*s;const c=k%2?'#44423d':'#5e5b55';return '<g fill="'+c+'"><circle cx="'+x.toFixed(1)+'" cy="'+(g-h+hr).toFixed(1)+'" r="'+hr.toFixed(1)+'"/><rect x="'+(x-0.2*s).toFixed(1)+'" y="'+(g-h+2*hr+0.5).toFixed(1)+'" width="'+(0.4*s).toFixed(1)+'" height="'+(h-2*hr-0.5).toFixed(1)+'" rx="'+(0.15*s).toFixed(1)+'"/></g>';};
  const treeG=(x,g,s,big)=>{const h=(big?7:5.6)*s,r=(big?2.9:2.3)*s;return '<g><rect x="'+(x-0.18*s).toFixed(1)+'" y="'+(g-h*0.62).toFixed(1)+'" width="'+(0.36*s).toFixed(1)+'" height="'+(h*0.62).toFixed(1)+'" fill="#6e6151"/><circle cx="'+x.toFixed(1)+'" cy="'+(g-h+r*0.55).toFixed(1)+'" r="'+r.toFixed(1)+'" fill="#5f9c4f"/><circle cx="'+(x-r*0.45).toFixed(1)+'" cy="'+(g-h+r*0.25).toFixed(1)+'" r="'+(r*0.6).toFixed(1)+'" fill="#79b264"/></g>';};
  const carG=(x,g,s,bus)=>{const w=(bus?2.55:1.8)*s,h=(bus?3.1:1.45)*s;return '<g><rect x="'+(x-w/2).toFixed(1)+'" y="'+(g-h-0.3*s).toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="'+(0.35*s).toFixed(1)+'" fill="'+(bus?C.bus:C.car)+'"/><rect x="'+(x-w/2+0.2*s).toFixed(1)+'" y="'+(g-h-0.3*s+0.25*s).toFixed(1)+'" width="'+(w-0.4*s).toFixed(1)+'" height="'+(h*0.38).toFixed(1)+'" rx="'+(0.15*s).toFixed(1)+'" fill="'+(bus?'#3d6fcc':'#8c8a86')+'"/><rect x="'+(x-w/2+0.15*s).toFixed(1)+'" y="'+(g-0.45*s).toFixed(1)+'" width="'+(0.45*s).toFixed(1)+'" height="'+(0.4*s).toFixed(1)+'" fill="#222"/><rect x="'+(x+w/2-0.6*s).toFixed(1)+'" y="'+(g-0.45*s).toFixed(1)+'" width="'+(0.45*s).toFixed(1)+'" height="'+(0.4*s).toFixed(1)+'" fill="#222"/></g>';};
  const bikeG=(x,g,s)=>{const r=0.34*s;return '<g fill="none" stroke="#2f2d2a" stroke-width="'+Math.max(1,0.08*s).toFixed(1)+'"><circle cx="'+x.toFixed(1)+'" cy="'+(g-r).toFixed(1)+'" r="'+(r*0.35).toFixed(1)+'" fill="#2f2d2a"/><line x1="'+x.toFixed(1)+'" y1="'+(g-r).toFixed(1)+'" x2="'+x.toFixed(1)+'" y2="'+(g-1.1*s).toFixed(1)+'"/></g><circle cx="'+x.toFixed(1)+'" cy="'+(g-1.55*s).toFixed(1)+'" r="'+(0.13*s).toFixed(1)+'" fill="#2f2d2a"/><rect x="'+(x-0.22*s).toFixed(1)+'" y="'+(g-1.42*s).toFixed(1)+'" width="'+(0.44*s).toFixed(1)+'" height="'+(0.5*s).toFixed(1)+'" rx="'+(0.15*s).toFixed(1)+'" fill="#2f2d2a"/>';};
  const tramG=(x,g,s,col)=>{const w=2.65*s,h=3.4*s;return '<g><rect x="'+(x-w/2).toFixed(1)+'" y="'+(g-h-0.2*s).toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="'+(0.4*s).toFixed(1)+'" fill="'+col+'"/><rect x="'+(x-w/2+0.25*s).toFixed(1)+'" y="'+(g-h+0.2*s).toFixed(1)+'" width="'+(w-0.5*s).toFixed(1)+'" height="'+(h*0.4).toFixed(1)+'" rx="'+(0.15*s).toFixed(1)+'" fill="#e8eef1" opacity=".85"/></g>';};
  const LBL={sw:'מדרכה',lane:'נתיב',park:'חניה',bike:'שביל',median:'שדרה',rail:'רק״ל',paving:'',treepits:'עצים'};
  /* the SVG: true proportions (one scale across and up), the buildings cut at the top when tall */
  function draw(M,o){o=o||{};const Wp=o.w||640,Hp=o.h||250,pad=14,bw=Math.max(26,Wp*0.07);const gY=Hp-44;
    const items=M.st.map(q=>({...q,vw:q.w}));const cmp=o.compact!=null?o.compact:M.tot>50;
    /* a very wide street: the sidewalks are drawn shortened, with a break mark, so the carriageway stays readable; the dimension stays true */
    if(cmp&&M.tot>30)for(const q of items)if(q.k==='sw'&&!q.flex&&q.w>6){q.vw=6;q.brk=true;}
    const tot=items.reduce((s,q)=>s+q.vw,0)||M.tot;
    const maxH=Math.max(12,Math.max(M.fl['-1'],M.fl['1'])*3.2+2);let s=Math.min((Wp-2*pad-2*bw)/tot,(gY-18)/Math.min(maxH,o.compact?14:30));s=Math.max(s,2.2);
    const span=tot*s,x0=(Wp-span)/2;let x=x0;const P=[];
    let g='<svg class="xsec" viewBox="0 0 '+Wp+' '+Hp+'" role="img" aria-label="'+esc(o.label||'חתך הרחוב')+'" style="direction:ltr">';
    g+='<rect x="0" y="0" width="'+Wp+'" height="'+gY+'" fill="'+C.sky+'"/>';
    /* buildings */
    const bld=(side)=>{const fl=M.fl[String(side)]||0,biz=M.biz[String(side)]||0;const xL=side<0?0:x0+span,xR=side<0?x0:Wp,ww=xR-xL;
      if(!fl){return '<rect x="'+xL.toFixed(1)+'" y="'+(gY-1.2*s)+'" width="'+ww.toFixed(1)+'" height="'+(1.2*s)+'" fill="'+C.green+'"/>';}
      const h=Math.min(fl*3.2*s,gY-6),top=gY-h;let b='<rect x="'+xL.toFixed(1)+'" y="'+top.toFixed(1)+'" width="'+ww.toFixed(1)+'" height="'+h.toFixed(1)+'" fill="'+C.wall+'" stroke="'+C.bldEdge+'"/>';
      const fh=3.2*s;for(let k=1;k<fl&&gY-k*fh>top+2;k++){const y=gY-k*fh;b+='<line x1="'+xL.toFixed(1)+'" x2="'+xR.toFixed(1)+'" y1="'+y.toFixed(1)+'" y2="'+y.toFixed(1)+'" stroke="'+C.wall2+'"/>';}
      if(fl*3.2*s>gY-6)b+='<text x="'+(side<0?xL+4:xR-4)+'" y="'+(top+12)+'" font-size="12" fill="'+C.ink3+'" text-anchor="'+(side<0?'start':'end')+'">'+fl+' קומות</text>';
      const shop=biz>=2;b+='<rect x="'+xL.toFixed(1)+'" y="'+(gY-fh).toFixed(1)+'" width="'+ww.toFixed(1)+'" height="'+fh.toFixed(1)+'" fill="'+(shop?C.glass:C.wall2)+'"/>';
      if(shop){b+='<rect x="'+(side<0?xR-Math.min(ww,1.6*s):xL).toFixed(1)+'" y="'+(gY-fh).toFixed(1)+'" width="'+Math.min(ww,1.6*s).toFixed(1)+'" height="'+(0.35*s).toFixed(1)+'" fill="#77746c"/>';}
      return b;};
    g+=bld(-1)+bld(1);
    /* strips */
    for(const q of items){const w=q.vw*s,xa=x,xb=x+w;x=xb;q.x0=xa;q.x1=xb;
      const top=q.k==='sw'||q.k==='median'||q.k==='treepits'?gY-0.15*s:gY;
      let fill=q.k==='sw'||q.k==='paving'?C.side:q.k==='median'?C.median:q.k==='bike'?C.bike:q.k==='park'?C.asph2:q.k==='rail'?C.asph:q.k==='treepits'?C.side:C.asph;
      if(q.k==='sw'&&q.paved)fill=C.walkway;
      g+='<rect x="'+xa.toFixed(1)+'" y="'+top.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+(Hp-top-30).toFixed(1)+'" fill="'+fill+'"/>';
      if(q.k==='lane'&&q.bus)g+='<rect x="'+(xa+2).toFixed(1)+'" y="'+(gY+2)+'" width="'+(w-4).toFixed(1)+'" height="'+(Hp-gY-34)+'" fill="none" stroke="'+C.yel+'" stroke-width="2.5"/>';
      if(q.k==='sw'&&q.bike){const bw2=q.bike.w*s,bx=q.side<0?xb-bw2:xa;g+='<rect x="'+bx.toFixed(1)+'" y="'+(gY-0.15*s).toFixed(1)+'" width="'+bw2.toFixed(1)+'" height="'+(Hp-gY-30+0.15*s).toFixed(1)+'" fill="'+C.bike+'" opacity="'+(q.bike.old?0.45:0.8)+'"/>';P.push(['b',bx+bw2/2]);}
      if(q.k==='bike'){P.push(['b',(xa+xb)/2]);if(q.prot)g+='<rect x="'+(q.side<0?xb-0.3*s:xa).toFixed(1)+'" y="'+(gY-0.45*s).toFixed(1)+'" width="'+(0.3*s).toFixed(1)+'" height="'+(0.45*s).toFixed(1)+'" fill="'+C.curb+'"/>';}
      if(q.k==='lane'){P.push([q.bus?'B':'c',(xa+xb)/2,q.dir]);}
      if(q.k==='park')P.push(['p',(xa+xb)/2]);
      if(q.k==='rail'){g+='<line x1="'+(xa+1.4*s)+'" x2="'+(xa+1.4*s)+'" y1="'+(gY-5.6*s)+'" y2="'+gY+'" stroke="'+C.rail+'"/><line x1="'+(xb-1.4*s)+'" x2="'+(xb-1.4*s)+'" y1="'+(gY-5.6*s)+'" y2="'+gY+'" stroke="'+C.rail+'"/><line x1="'+(xa+1.4*s)+'" x2="'+(xb-1.4*s)+'" y1="'+(gY-5.4*s)+'" y2="'+(gY-5.4*s)+'" stroke="'+C.rail+'"/>';P.push(['t',xa+RAILW*s*0.3,LINECOL[q.line]||C.ink]);}
      if(q.k==='sw'||q.k==='median'||q.k==='treepits'){const nt=q.k==='treepits'?2:Math.min(2,q.trees||0);const nP=q.flex?4:Math.max(1,Math.min(3,Math.floor(q.w/2.2)));
        if(q.k==='median'&&q.walk)P.push(['w',(xa+xb)/2]);
        for(let i=0;i<nt;i++){const tx=nt===1?(q.side<0?xa+Math.min(w*0.75,w-1.2*s):xa+Math.max(w*0.25,1.2*s)):xa+w*(i+1)/(nt+1);g+=treeG(tx,gY,s,!q.newTrees&&q.k!=='treepits');}
        if(q.k==='sw'){for(let i=0;i<nP;i++)P.push(['w',xa+w*(i+0.5)/nP+(i%2?0.4:-0.4)*s]);if(M.slow&&!q.flex)P.push(['s',q.side<0?xb-0.6*s:xa+0.6*s]);}}
      if(q.brk){const bx=q.side<0?xa+w*0.3:xb-w*0.3;g+='<path d="M'+(bx-4)+' '+(gY+16)+'l6 -12M'+(bx+2)+' '+(gY+16)+'l6 -12" stroke="'+C.ink3+'" stroke-width="1.2" fill="none"/>';}
      if(q.isNew||q.wider)g+='<rect x="'+(xa+1).toFixed(1)+'" y="'+(gY+2)+'" width="'+(w-2).toFixed(1)+'" height="'+(Hp-gY-34)+'" fill="none" stroke="'+C.ink+'" stroke-width="2" stroke-dasharray="'+(q.isNew?'0':'5 3')+'"/>';}
    /* curbs and lane marks */
    let prev=null;for(const q of items){if(prev&&((prev.k==='sw'||prev.k==='median')!==(q.k==='sw'||q.k==='median'))){const xx=q.x0;g+='<rect x="'+(xx-0.12*s).toFixed(1)+'" y="'+(gY-0.15*s).toFixed(1)+'" width="'+(0.24*s).toFixed(1)+'" height="'+(0.2*s).toFixed(1)+'" fill="'+C.curb+'"/>';}
      if(prev&&prev.k==='lane'&&q.k==='lane'){const same=prev.dir===q.dir;g+='<line x1="'+q.x0.toFixed(1)+'" x2="'+q.x0.toFixed(1)+'" y1="'+(gY+3)+'" y2="'+(Hp-34)+'" stroke="'+(same?C.mark:C.yel)+'" stroke-width="2" stroke-dasharray="'+(same?'6 5':'0')+'"/>';}prev=q;}
    /* people, bikes, cars, buses, the tram */
    let k=0;for(const p of P){if(p[0]==='w')g+=person(p[1],gY-0.15*s,s,k++);else if(p[0]==='b')g+=bikeG(p[1],gY,s);else if(p[0]==='c'&&(k++%3!==1))g+=carG(p[1],gY,s,false);else if(p[0]==='B')g+=carG(p[1],gY,s,true);else if(p[0]==='p')g+=carG(p[1],gY,s,false);else if(p[0]==='t')g+=tramG(p[1],gY,s,p[2]);else if(p[0]==='s'){const r0=Math.max(7,0.4*s),py=gY-2.4*s;g+='<line x1="'+p[1]+'" x2="'+p[1]+'" y1="'+py+'" y2="'+gY+'" stroke="#6e6a63" stroke-width="1.5"/><circle cx="'+p[1]+'" cy="'+py+'" r="'+r0+'" fill="#fff" stroke="#c1121f" stroke-width="'+(r0*0.28)+'"/><text x="'+p[1]+'" y="'+(py+r0*0.38)+'" font-size="'+(r0*1.05)+'" font-weight="700" text-anchor="middle" fill="#121212">30</text>';}}
    if(M.crossing){const rd=items.filter(q=>q.k!=='sw');if(rd.length){const ra=rd[0].x0,rb=rd[rd.length-1].x1,n=Math.max(4,Math.round((rb-ra)/(1.2*s)));let z='';for(let i=0;i<n;i+=2)z+='<rect x="'+(ra+i*(rb-ra)/n).toFixed(1)+'" y="'+(gY+3)+'" width="'+((rb-ra)/n).toFixed(1)+'" height="10" fill="'+C.mark+'"/>';g+='<g>'+z+'</g>'+person(ra+(rb-ra)*0.35,gY,s,0)+person(ra+(rb-ra)*0.62,gY,s,1);}}
    /* labels under the ground: what each strip is; widths on hover */
    let smX=-1e9;const news=items.filter(q=>q.isNew||q.wider).map(q=>(q.x0+q.x1)/2);
    for(const q of items){const w=q.x1-q.x0;const t=q.k==='lane'?(q.bus?'נת״צ':'נתיב'):q.k==='sw'?(q.paved?(q.shared?'רחוב משותף':'רחוב בלי רכב'):q.bike?'מדרכה ושביל':'מדרכה'):LBL[q.k]||'';if(!t)continue;if(w<26){const mx=(q.x0+q.x1)/2,nw=q.isNew||q.wider;if(!nw&&(mx-smX<30||news.some(v=>Math.abs(v-mx)<30)))continue;smX=mx;if(w>=6&&(q.k==='park'||q.k==='treepits'||q.k==='bike'||q.isNew||q.wider))g+='<text x="'+((q.x0+q.x1)/2).toFixed(1)+'" y="'+(Hp-25)+'" font-size="10" fill="'+(q.isNew||q.wider?C.ink:C.ink3)+'" font-weight="'+(q.isNew||q.wider?700:400)+'" text-anchor="middle">'+t+'</text>';continue;}
      g+='<text x="'+((q.x0+q.x1)/2).toFixed(1)+'" y="'+(Hp-14)+'" font-size="12" fill="'+(q.isNew||q.wider?C.ink:C.ink3)+'" font-weight="'+(q.isNew||q.wider?700:400)+'" text-anchor="middle">'+t+'</text>';}
    /* the measured width */
    g+='<line x1="'+x0.toFixed(1)+'" x2="'+(x0+span).toFixed(1)+'" y1="'+(Hp-4)+'" y2="'+(Hp-4)+'" stroke="'+C.ink3+'"/><line x1="'+x0.toFixed(1)+'" x2="'+x0.toFixed(1)+'" y1="'+(Hp-8)+'" y2="'+Hp+'" stroke="'+C.ink3+'"/><line x1="'+(x0+span).toFixed(1)+'" x2="'+(x0+span).toFixed(1)+'" y1="'+(Hp-8)+'" y2="'+Hp+'" stroke="'+C.ink3+'"/>';
    g+='<text x="'+(Wp/2)+'" y="'+(gY-0.15*s-4>30?20:20)+'" font-size="12" fill="'+C.ink3+'" text-anchor="middle" style="direction:rtl">'+(M.est?'כ-':'')+Math.round(M.tot)+' מ׳ מחזית לחזית'+(M.est?' (משוער)':'')+'</text>';
    return g+'</svg>';}
  /* hover text for a section: every strip with its width, and what is measured and what is the drawing's rule */
  function tip(M){const parts=M.st.map(q=>(q.k==='lane'?(q.bus?'נת״צ':'נתיב'):q.k==='sw'?'מדרכה':LBL[q.k]||q.k)+' '+q.w.toFixed(1)+' מ׳');
    return 'החתך מצויר בקנה מידה אחד לרוחב ולגובה. נמדדו: הרוחב בין חזיתות הבניינים, גובה הבניינים בקומות, עצים ועסקים בכל צד, שביל האופניים, נת״צ, רק״ל'+(M.psrc===2?', והחניה (תצלום אוויר 2023)':M.psrc===1?', והחניה (נגזרת מהשכבות)':'')+'. מספר הנתיבים משוער לפי כמות האוטובוסים והרוחב, כי אין שכבה פתוחה של נתיבים, והמדרכות הן מה שנשאר. '+parts.join(' · ');}
  return {blocks,model,apply,draw,tip};})();
/* fixes: one list of what would fix a place, from small moves to big ones (spec section 31). Every fix has a data trigger and is
   proposed only where the data shows the problem. A record: {id,type,scale,lens,x,y,ed,lt,title,story,effect,basis,src,conf,visual,
   ops,rank,gain}. The chains-and-gateways work adds its gw- records with fixAdd(); this module owns FIXES, FIX_TYPES and the card */
/* internal references to the spec stay out of the card */
const noSec=t=>String(t||'').replace(/ ?\(?סעיף (20|27|29)\)?/g,'');
const FIXES=[],FIX_TYPES={},FIX_VIS={},FIXID=new Map();
/* "a protected lane on X between Y and X" says less than "on X, near Y" */
const tidyT=t=>{const m=/^(.+? (?:ב|על ))(.+?),? בין (.+) ל(.+)$/.exec(t||'');if(!m||m[3]===m[4])return t;const o=m[3]===m[2]?m[4]:m[4]===m[2]?m[3]:null;return o?m[1]+m[2]+', ליד '+o:t;};
function fixAdd(recs){const d=s=>!s?new Int32Array(0):typeof s==='string'?dec(s,Int32Array):Int32Array.from(s);
  for(const o of recs||[]){if(!o||!o.id||FIXID.has(o.id))continue;const f={...o,ed:o.ed||d(o.edges),lt:o.lt||d(o.lights)};delete f.edges;delete f.lights;
    if(f.x==null&&f.ed.length){const m=f.ed[f.ed.length>>1];f.x=EMX[m];f.y=EMY[m];}f.title=tidyT(f.title);f.i=FIXES.length;FIXES.push(f);FIXID.set(f.id,f.i);}}
let FIX_READY=false;
function fixesFor(set){if(!FIX_READY){FIX_READY=true;FIX.fromLists();}const out=[];for(const f of FIXES){for(const e of f.ed)if(set.has(e)){out.push(f);break;}}return out.sort((a,b)=>(b.rank||0)-(a.rank||0));}
const FIX=(()=>{
  /* the catalogue: label, size of the job (1 small: paint, signs, a stop, a fence; 2 medium: re-marking, a signal, a path; 3 large: a lane
     less, a street closed to cars), lenses, the trigger in words for the methods page, and what data is missing where there is none */
  Object.assign(FIX_TYPES,{
    crossing:{label:'מעבר חצייה',scale:2,lens:['walk'],when:'בלוק בכביש ראשי ארוך פי 1.5 מהתקן (200 מ׳) בלי רמזור או צומת מלא, מדורג לפי התושבים בצד הפחות מאוכלס כפול החריגה מהתקן.'},
    bus_lane:{label:'נת״צ',scale:1,lens:['transit'],when:'מקטעים עם 6+ אוטובוסים בשעה, בלי נת״צ, שבהם אוטובוס נוסע בשעת שיא לאט מבמוקדם בבוקר (Open Bus). צביעת נתיב קיים, בלי עבודות.'},
    bike_link:{label:'חוליה בשביל',scale:1,lens:['bike'],when:'מקטע בלי שביל, עד 800 מ׳, שמחבר שני שבילים נפרדים. מדורג לפי השביל שמצטרף לרשת על כל מטר שנסלל.'},
    contraflow:{label:'רכיבה נגד הכיוון',scale:1,lens:['bike'],when:'רחוב חד-סטרי שקט שבו נמדד רוחב פנוי בין החונים (תצלום אוויר 2023), ושמחבר תושבים לרשת השבילים.'},
    path_upgrade:{label:'הורדת השביל מהמדרכה לכביש',scale:2,lens:['bike','walk'],when:'שביל ישן על המדרכה ברחוב שיש בו חניה או שני נתיבים לכיוון: השביל יורד לכביש, מופרד, והמדרכה חוזרת להולכי רגל.'},
    road_diet:{label:'נתיב פחות',scale:3,lens:['bike','walk'],when:'שני נתיבים לכל כיוון (לפי כלל האיור) ופחות מ-20,000 כלי רכב ביום, בלי רק״ל: נתיב אחד לכיוון מספיק (מדריך ה-Road Diet של מינהל הכבישים הפדרלי בארה״ב, FHWA 2014). הנתיב שמתפנה הופך לשביל מוגן, או למדרכה ועצים כשיש כבר שביל.'},
    bus_paint:{label:'נת״צ',scale:1,lens:['transit'],when:'30+ אוטובוסים בשעת שיא לכל כיוון, שני נתיבים לכיוון ואין נת״צ: צביעת הנתיב הימני.'},
    pedestrian:{label:'רחוב בלי רכב',scale:3,lens:['walk'],when:'12+ עסקים פתוחים לרחוב בכל 100 מ׳ שלא מרוכזים בכתובת אחת, פחות מ-7,000 כלי רכב ביום ופחות מ-6 אוטובוסים בשעה, בלי רק״ל.'},
    trees:{label:'שורת עצים',scale:1,lens:['walk','bike'],when:'פחות מ-20% מהמדרכות בצל עצים. ברחוב עם חניה: עץ בכל שלישי ממקומות החניה; בלי חניה: רק כשהמדרכה המשוערת רחבה מ-3.5 מ׳.'},
    stop_move:{label:'הזזת תחנה',scale:1,lens:['transit','walk'],when:'תחנת אוטובוס בכביש שקשה לחצות, 50–250 מ׳ מהרמזור הקרוב: הזזה לצד הרמזור, כך שמי שיורד יכול לחצות שם.'},
    slow30:{label:'30 קמ״ש',scale:1,lens:['walk','bike'],when:'רחוב מקומי (לא ציר ראשי) שהמהירות המותרת ברובו 50 קמ״ש ומעלה לפי שכבת העירייה, עם 2,500–10,000 כלי רכב ביום ורעש של 63 dB ומעלה על המדרכה.'},
    calm30:{label:'הגבהות ברחוב של 30',scale:1,lens:['walk','bike'],when:'רחוב מקומי שהמהירות המותרת בו כבר 30 קמ״ש לפי שכבת העירייה, ובכל זאת עוברים בו 2,500–10,000 כלי רכב ביום והרעש על המדרכה 63 dB ומעלה: השלט קיים, והרחוב לא בנוי לו.'},
    coast_walk:{label:'דרך נעימה לחוף',scale:2,lens:['walk'],when:'קטע של עד 400 מ׳ מהחוף ברחוב עמוס (6,000+ כלי רכב ביום) שהולכים בו בשמש או בלי עסקים: מדרכה רחבה עם שורת עצים, וחזית פתוחה בקומת הקרקע.'},
    sidewalk:{label:'מדרכה רחבה',scale:2,lens:['walk'],when:'רחוב חד-סטרי עם חניה משני הצדדים ומדרכות צרות: ביטול החניה בצד אחד.'},
    lot_front:{label:'חזית במקום חניון',scale:3,lens:['walk'],when:'חניון פתוח לצד 20% ומעלה מהבלוק.'},
    noise_src:{label:'רעש מכביש סמוך',scale:2,lens:['walk'],when:'הרעש ברחוב מגיע מכביש ראשי עד 60 מ׳ ממנו, ולא מהרחוב עצמו.'},
    walk_link:{label:'חיבור שכונה להליכה',scale:2,lens:['walk'],when:'מקטעים שמחברים תושבים לסביבת הליכה נעימה.'},
    fence:{label:'הורדת גדר',scale:1,lens:['walk'],when:'',need:'אין שכבה פתוחה של גדרות ומעקות. OpenStreetMap (barrier=fence, מקור קהילתי) ייכנס אחרי מדידת הכיסוי במק.'},
    reroute:{label:'שינוי מסלול קו',scale:3,lens:['transit'],when:'',need:'דורש ספירות נוסעים לפי תחנה ומודל ביקושים. GTFS נותן רק תדירות ומסלול.'},
    speed_cam:{label:'אכיפת מהירות',scale:1,lens:['walk'],when:'',need:'אין נתון פתוח על המהירות בפועל. המהירות המותרת לפי רחוב ידועה משכבת העירייה (נטענה 6.12.2026).'}});
  const EASE={1:90,2:65,3:40};
  const resNear=(ed,R)=>{R=R||300;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const e of ed){x0=Math.min(x0,EMX[e]);x1=Math.max(x1,EMX[e]);y0=Math.min(y0,EMY[e]);y1=Math.max(y1,EMY[e]);}
    let s=0;for(let j=0;j<NA;j++){const x=AXY[2*j],y=AXY[2*j+1];if(x<x0-R||x>x1+R||y<y0-R||y>y1+R)continue;let ok=false;for(const e of ed){if(Math.abs(EMX[e]-x)>R+30||Math.abs(EMY[e]-y)>R+30)continue;if(segD(x,y,e)<=R){ok=true;break;}}if(ok)s+=APOP[j];}return s;};
  const rankOf=(scale,need,space)=>Math.round(((space==null?60:space)+EASE[scale]+2*need)/4);
  const lensDef=(ed,lens)=>{let d=0,n=0;for(const k of lens){const v=meanN(ed,e=>LS[k][e]);if(v===v){d+=1-v;n++;}}return n?d/n:0;};
  /* need: how far below the standard the very thing the fix mends is (its components, else its lenses), and how many people live by it */
  const COMPS={crossing:['xing','cross'],stop_move:['xing'],bus_lane:['speed','pri'],bus_paint:['speed','pri'],bike_link:['path','net'],contraflow:['street','net'],path_upgrade:['path'],road_diet:['path','wid','xing'],
    pedestrian:['noise','wid','xing'],trees:['shade'],slow30:['noise'],calm30:['noise'],sidewalk:['wid'],lot_front:['lot'],noise_src:['noise']};
  const compDef=(ed,type,lens)=>{const cs=COMPS[type];if(!cs)return lensDef(ed,lens);let d=0,n=0;for(const k of cs){const v=meanN(ed,e=>CF[k]?CF[k][e]:NaN);if(v===v){d+=1-v;n++;}}return n?d/n:lensDef(ed,lens);};
  const need=(ed,lens,res,type)=>clamp(Math.round(compDef(ed,type,lens)*60+Math.min(40,res/250)),0,100);
  const m=v=>nice(v)+' מ׳';
  /* the bike network a link joins: every edge of the path pieces it touches, so they light up together */
  const BCOMP=INT.edge_bcomp?dec(INT.edge_bcomp,Uint8Array):null;
  const joins=ed=>{if(!BCOMP)return new Int32Array(0);const cs=new Set();for(const e of ed)for(const n of [E[2*e],E[2*e+1]])for(let q=off[n];q<off[n+1];q++){const c=BCOMP[ade[q]];if(c<255&&EBIKE[ade[q]])cs.add(c);}
    const o=[];if(cs.size)for(let e=0;e<M;e++)if(cs.has(BCOMP[e])&&EBIKE[e])o.push(e);return Int32Array.from(o);};
  /* the lists the pipeline already ranked, in the one format */
  function fromLists(){const r=[];
    XCAND.forEach((k,i)=>r.push({id:'x-'+i,type:'crossing',scale:2,lens:['walk'],x:k.x,y:k.y,ed:k.ed,lt:new Int32Array(0),visual:'xsec',ops:[{op:'add',strip:'crossing'}],conf:'estimate',
      story:[ 'היום יש כאן '+ML(m(k.len),{ed:k.ed})+' '+(k.std>=200?'בלי רמזור או צומת מלא':'בלי צומת באמצע')+'. מעבר מרומזר באמצע הבלוק נותן לכ-'+nice(k.res)+' תושבים שגרים עד 300 מ׳ מקום לחצות.', 'תושבים שרוצים לעבור לצד השני הולכים עד קצה הבלוק: '+ML(m(k.len),{ed:k.ed})+' '+(k.std>=200?'בלי רמזור':'בלי צומת')+'. כ-'+nice(k.res)+' תושבים גרים עד 300 מ׳ מכאן, ומעבר אחד באמצע חוצה את המרחק לשניים.'][i%2],
      effect:[['המרחק הארוך בלי חצייה',m(k.len),m(Math.round(k.len/2))],['תושבים עד 300 מ׳',nice(k.res),nice(k.res)]],gain:{v:k.res,unit:'תושבים',label:'גרים עד 300 מ׳'},
      basis:'תקן המרווח: 200 מ׳ בכביש ראשי. המרחק בין מעברים הוא הערכה לפי צמתים ורמזורים: אין שכבה פתוחה של מעברי חצייה.',src:'GIS עיריית תל אביב-יפו: רחובות ורמזורים; אוכלוסייה לפי אזורים סטטיסטיים 2022',legacy:['xcand',i],rk:k.score}));
    CAND.forEach((k,i)=>{const tp=k.len/(k.vp/3.6),t0=k.len/(k.v0/3.6);r.push({id:'b-'+i,type:'bus_lane',scale:1,lens:['transit'],x:k.x,y:k.y,ed:k.ed,lt:new Int32Array(0),visual:'xsec',ops:[{op:'convert',strip:'lane',side:-1,to:'bus'}],conf:'measured',
      story:'בשעת שיא עוברים כאן '+k.bph+' אוטובוסים, וכל אחד מאבד '+fmtSec(Math.max(0,tp-t0))+' לעומת הבוקר המוקדם, כשהכביש ריק: '+nice(k.bmh)+' דקות נסיעה אבודות בכל שעה. נת״צ צבוע יכול להחזיר עד הזמן הזה, בלי עבודות.',
      effect:[['מהירות אוטובוס בשיא',Math.round(k.vp)+' קמ״ש','עד '+Math.round(k.v0)+' קמ״ש'],['דקות נסיעה אבודות בשעה',nice(k.bmh),'עד 0']],gain:{v:k.bmh,unit:'דקות',label:'נסיעה בכל שעה'},
      basis:'גבול עליון: המהירות מוקדם בבוקר, כשאין פקק. נת״צ לא מבטל רמזורים ועצירות.',src:'Open Bus, הסדנא לידע ציבורי: מיקומי אוטובוסים 14–17.12.2026',legacy:['cand',i],rk:1e6+k.bmh});});
    BCAND.forEach((k,i)=>{const lt=Int32Array.from(Array.from(joins(k.ed)).filter(e=>Math.hypot(EMX[e]-k.x,EMY[e]-k.y)<=600));r.push({id:'k-'+i,type:'bike_link',scale:1,lens:['bike'],x:k.x,y:k.y,ed:k.ed,lt,visual:'xsec',ops:[{op:'add',strip:'bike',side:1,two:true}],conf:'measured',
      story:'היום השביל נקטע כאן, ורוכבי האופניים יורדים לכביש או למדרכה. '+ML(m(k.len)+' של שביל',{ed:k.ed})+' יחברו '+fmtM(k.gain)+' של שבילים קיימים לרשת אחת.',
      effect:[['השביל','נקטע','רציף'],['שביל שמצטרף לרשת','—',fmtM(k.gain)]],gain:{v:k.gain,unit:'מ׳',label:'שביל מצטרף לרשת'},
      basis:'לפי שכבת השבילים העירונית. המחיר והתכנון של החוליה לא נבדקו.',src:'GIS עיריית תל אביב-יפו: שבילי אופניים',legacy:['bcand',i],rk:k.gain});});
    NBCAND.forEach((k,i)=>{const park=/park/.test(k.kind);r.push({id:'nb-'+i,type:'contraflow',scale:park?2:1,lens:['bike'],x:k.x,y:k.y,ed:k.ed,lt:new Int32Array(0),visual:'xsec',
      ops:(park?[{op:'remove',strip:'park',side:-1}]:[]).concat(/lane/.test(k.kind)?[{op:'add',strip:'bike',side:-1,w:1.5,contra:true}]:[{op:'add',strip:'bike',side:-1,w:1.2,contra:true}]),conf:k.meas?'measured':'estimate',
      story:NB_KIND[k.kind]+'. '+nice(k.gain)+' תושבים יוכלו להגיע מהבית לרשת השבילים בלי לרכוב בכביש עמוס או נגד התנועה בלי סימון.',
      effect:[['תושבים שמתחברים לרשת','—',nice(k.gain)],['רוחב פנוי בין החונים',k.meas?'נמדד':'לא נמדד',k.meas?'מספיק':'לבדוק בשטח']],gain:{v:k.gain,unit:'תושבים',label:'מתחברים לרשת השבילים'},
      basis:'3 מ׳ פנויים בין החונים מספיקים לרכיבה נגד הכיוון; 2.6 מ׳ מינימום חריג (התקן הבלגי, 1998).',src:'תצלום אוויר עירוני 2023 (מדידה), GIS עיריית תל אביב-יפו',legacy:['nbcand',i],rk:k.sc||0});});
    const NWT={wid:'sidewalk',shade:'trees',noise:'slow30',xing:'crossing',lot:'lot_front',noise_src:'noise_src'};
    NWCAND.forEach((k,i)=>{let t=NWT[k.fix]||'walk_link';if(t==='slow30'&&SPD&&k.ed&&k.ed.length&&SPD.of(ES[k.ed[0]]).share<0.5)t='calm30';const ops=t==='sidewalk'?[{op:'remove',strip:'park',side:-1}]:t==='trees'?[{op:'add',strip:'trees'}]:(t==='slow30'||t==='calm30')?[{op:'add',strip:'slow'}]:t==='crossing'?[{op:'add',strip:'crossing'}]:[];
      r.push({id:'nw-'+i,type:t,scale:FIX_TYPES[t].scale,lens:['walk'],x:k.x,y:k.y,ed:k.ed,lt:new Int32Array(0),visual:ops.length?'xsec':'path',ops,conf:'estimate',
      story:(t==='calm30'?'המהירות המותרת כאן כבר 30 קמ״ש לפי שכבת העירייה, והרחוב עדיין רועש: צמתים ומעברים מוגבהים':NW_FIX[k.fix])+'. '+nice(k.gain)+' תושבים יגורו קרוב יותר לסביבת הליכה נעימה.',effect:[['תושבים שמתקרבים לסביבת הליכה','—',nice(k.gain)]],gain:{v:k.gain,unit:'תושבים',label:'מתקרבים לסביבת הליכה'},
      basis:'חיבורי שכונה להליכה: מקום, קלות וצורך, הצורך פעמיים.',src:'GIS עיריית תל אביב-יפו; אוכלוסייה לפי אזורים סטטיסטיים 2022',legacy:['nwcand',i],rk:k.sc||0});});
    /* order inside each producer by its own score, then a common rank on the same three axes as section 20 */
    for(const f of r){const res=f.gain&&f.gain.unit==='תושבים'?f.gain.v:resNear(f.ed,300);f.rank=rankOf(f.scale,need(f.ed,f.lens,res,f.type),null);f.res=res;}
    fixAdd(r);}

  /* ---------- the catalogue on a street, block by block ---------- */
  const busyStop=(r,blk)=>{const out=[];const set=new Set(blk.ed);for(let i=0;i<NSTOP;i++){const x=BUSSTOPS.xy[2*i],y=BUSSTOPS.xy[2*i+1];let bd=1e9,be=-1;for(const e of blk.ed){if(Math.abs(EMX[e]-x)>60||Math.abs(EMY[e]-y)>60)continue;const d=segD(x,y,e);if(d<bd){bd=d;be=e;}}
      if(be<0||bd>25)continue;if(out.some(o=>BUSSTOPS.n[o.i]===BUSSTOPS.n[i]&&Math.hypot(BUSSTOPS.xy[2*o.i]-x,BUSSTOPS.xy[2*o.i+1]-y)<150))continue;let sd=1e9,sk=-1;for(let k=0;k<SIG.length/2;k++){const d=Math.hypot(SIG[2*k]-x,SIG[2*k+1]-y);if(d<sd){sd=d;sk=k;}}out.push({i,e:be,sd,sk});}return out;};
  function onStreet(r){const key='_fix'+S.future;if(r[key])return r[key];const B=SEC.blocks(r),out=[];
    const runs={};const push=(type,bi)=>{const q=runs[type];if(q&&q.b1===bi-1){q.b1=bi;q.list.push(bi);}else{if(q)out.push(build(r,B,type,q));runs[type]={b0:bi,b1:bi,list:[bi]};}};
    const have=new Set();for(const f of fixesFor(new Set(r.edges)))have.add(f.type+':'+f.ed[0]);const legacyEd=t=>{const s=new Set();for(const f of fixesFor(new Set(r.edges)))if(f.type===t)for(const e of f.ed)s.add(e);return s;};
    const candE=legacyEd('bus_lane'),xE=legacyEd('crossing');
    /* which end of the street meets the sea, if one does (Ido, 23.12.2026: a street from the beach into the city should be shaded and lively, not only crossable) */
    const seaEnd=(()=>{if(!SEAPTS){SEAPTS=[];for(let e=0;e<M;e++){const nm=SNAMES[ES[e]]||'';if(/טיילת|חוף /.test(nm))SEAPTS.push(EMX[e],EMY[e],150);}for(const g of GARDENS)if(/חוף/.test((g.n||'')+' '+(g.t||'')))SEAPTS.push(g.x,g.y,500);}
      const cnt=new Map();for(const e of r.edges)for(const n of [E[2*e],E[2*e+1]])cnt.set(n,(cnt.get(n)||0)+1);let best=-1,bd=1;
      r.edges.forEach((e,j)=>{for(const n of [E[2*e],E[2*e+1]]){if(cnt.get(n)!==1)continue;const x=NXY[2*n],y=NXY[2*n+1];for(let k=0;k<SEAPTS.length;k+=3){const d=Math.hypot(SEAPTS[k]-x,SEAPTS[k+1]-y)/SEAPTS[k+2];if(d<bd){bd=d;best=r.pos[j]<r.len/2?0:1;}}}});return best;})();
    B.forEach((b,bi)=>{const Mo=SEC.model(r,b),F=Mo.F;const isMain=F.main>0.5||F.blvd>0.5;const sw=Mo.st.filter(q=>q.k==='sw'&&!q.flex);const swW=sw.length?Math.min(...sw.map(q=>q.w)):0;
      if(Mo.lpd>=2&&!Mo.ow&&Mo.bus>=30&&!Mo.lane&&!b.ed.some(e=>candE.has(e)))push('bus_paint',bi);
      if(Mo.lpd>=2&&!Mo.ow&&!Mo.rail&&F.veh>0&&F.veh<20000&&!(Mo.bus>=30))push('road_diet',bi);
      if(F.act>=12&&F.veh<7000&&Mo.bus<6&&!Mo.rail&&!Mo.ped&&!inBuilding(b.ed))push('pedestrian',bi);
      if(Mo.bike&&!Mo.bike.road&&(Mo.park>=1||Mo.lpd>=2)&&!Mo.blvd)push('path_upgrade',bi);
      if(F.shade<20&&!Mo.ped&&(Mo.park>=1||swW>=3.5))push('trees',bi);
      if(!isMain&&F.veh>=2500&&F.veh<=10000&&F.db>=63&&F.act<8)push(SPD&&SPD.of(r.sid).share<0.5?'calm30':'slow30',bi);
      if(Mo.ow&&Mo.park===2&&swW<2.2)push('sidewalk',bi);
      if(F.lot>=0.2)push('lot_front',bi);
      if(seaEnd>=0&&(seaEnd===0?b.a<=400:r.len-b.b<=400)&&F.veh>=6000&&!Mo.ped&&F.shade<35&&F.act<3)push('coast_walk',bi);
      if(isMain&&F.c_xing<0.4)for(const s of busyStop(r,b))if(s.sd>50&&s.sd<250&&!have.has('stop:'+BUSSTOPS.n[s.i])){have.add('stop:'+BUSSTOPS.n[s.i]);out.push(stopFix(r,b,s));}});
    for(const t in runs)out.push(build(r,B,t,runs[t]));
    const fx=out.filter(Boolean);fixAdd(fx);return r[key]=fx.map(f=>FIXES[FIXID.get(f.id)]);}
  /* one record for a run of neighbouring blocks with the same trigger */
  function build(r,B,type,q){const bs=q.list.map(i=>B[i]),ed=[].concat(...bs.map(b=>b.ed)),M0=SEC.model(r,bs[0]),F=NARR.facts(ed,null);
    const a=bs[0].a,b=bs[bs.length-1].b,where=NARR.where(r,a,b)||NARR.near(r,(a+b)/2),len=Math.round(b-a);const T=FIX_TYPES[type];const res=resNear(ed,300);
    const id='cat-'+type+'-'+r.sid+'-'+Math.round(a);const base={id,type,scale:T.scale,lens:T.lens,ed:Int32Array.from(ed),lt:new Int32Array(0),visual:'xsec',where,blk:bs[0],r,conf:'estimate',res};
    const lanes=M0.lpd*2,sw=M0.st.filter(q=>q.k==='sw'&&!q.flex);const swNow=sw.reduce((s,q)=>s+q.w,0);let o;
    if(type==='bus_paint')o={ops:[{op:'convert',strip:'lane',side:-1,to:'bus'},{op:'convert',strip:'lane',side:1,to:'bus'}],
      story:Math.round(F.bus)+' אוטובוסים בכל כיוון בשעת שיא נוסעים כאן באותו נתיב עם כ-'+nice(F.veh)+' כלי רכב ביום. צביעת הנתיב הימני בכל כיוון לנת״צ, לאורך '+m(len)+', לא דורשת עבודות.',
      effect:[['נתיבים לאוטובוס','0','2'],['נתיבים לרכב פרטי',String(lanes),String(lanes-2)]],gain:{v:Math.round(F.bus)*2,unit:'אוטובוסים',label:'בשעת שיא, בשני הכיוונים'},
      basis:'מספר הנתיבים משוער לפי כלל האיור (30+ אוטובוסים בשעה או 32 מ׳ ומעלה בין הבניינים = שני נתיבים לכיוון).',src:'GTFS משרד התחבורה; GIS עיריית תל אביב-יפו: נת״צים'};
    else if(type==='road_diet'){const toBike=!M0.bike;o={ops:toBike?[{op:'convert',strip:'lane',side:-1,to:'bike',w:LANEW,two:false},{op:'convert',strip:'lane',side:1,to:'bike',w:LANEW}]:[{op:'remove',strip:'lane',side:-1},{op:'remove',strip:'lane',side:1},{op:'add',strip:'trees'}],
      story:'כ-'+nice(F.veh)+' כלי רכב ביום, '+(F.veh<15000?'הרבה ':'')+'פחות ממה שנתיב אחד לכל כיוון נושא. '+(toBike?'הנתיב השני בכל כיוון הופך לשביל מוגן, לאורך '+m(len)+', והרחוב מקבל שביל שאין בו היום.':'הנתיב השני בכל כיוון הופך למדרכה רחבה ולשורת עצים, לאורך '+m(len)+'.'),
      effect:toBike?[['נתיבי רכב',String(lanes),String(lanes-2)],['שביל מוגן','אין','בשני הכיוונים']]:[['נתיבי רכב',String(lanes),String(lanes-2)],['רוחב המדרכות יחד','כ-'+Math.round(swNow)+' מ׳','כ-'+Math.round(swNow+2*LANEW)+' מ׳']],
      gain:{v:res,unit:'תושבים',label:'גרים עד 300 מ׳'},basis:'נתיב אחד לכיוון נושא עד כ-20,000 כלי רכב ביום (FHWA, Road Diet Informational Guide, 2014). מספר הנתיבים היום משוער: אין שכבה פתוחה של נתיבים.',src:'ספירות תנועה, משרד התחבורה; כלל האיור'};}
    else if(type==='pedestrian')o={ops:[{op:'convert',strip:'lane',side:1,to:'paving'}],
      story:Math.round(F.act)+' עסקים פתוחים לרחוב בכל 100 מ׳, וכ-'+nice(F.veh)+' כלי רכב ביום בלבד. אם סוגרים את '+m(len)+' לרכב פרטי, כל הרוחב, '+Math.round(M0.tot)+' מ׳ מחזית לחזית, עובר להולכי רגל, עם פריקה וטעינה בשעות קבועות.',
      effect:[['מקום להולכי רגל','כ-'+Math.round(swNow)+' מ׳',Math.round(M0.tot)+' מ׳'],['כלי רכב ביום','כ-'+nice(F.veh),'פריקה וחירום בלבד']],gain:{v:Math.round(F.act*len/100),unit:'עסקים',label:'לאורך הקטע'},
      basis:'ברחובות מסחריים שנסגרו לרכב, כמו נחלת בנימין, המסחר נשאר. זו השוואה, לא תחזית.',src:'רישוי עסקים עירוני; ספירות תנועה, משרד התחבורה'};
    else if(type==='path_upgrade'){const fromPark=M0.park>=1;o={ops:(fromPark?[{op:'convert',strip:'park',side:1,to:'bike',w:2.2}]:[{op:'convert',strip:'lane',side:1,to:'bike',w:LANEW}]).concat([{op:'remove',strip:'swbike'}]),
      story:'השביל כאן '+(M0.bike.old?'ישן, משורטט על המדרכה':'על המדרכה')+', בין הולכי רגל לבין דלתות של מכוניות. '+(fromPark?'ביטול נתיב החניה בצד אחד':'נתיב רכב אחד')+' מפנה מקום לשביל מופרד בגובה הכביש, והמדרכה חוזרת להולכי רגל לאורך '+m(len)+'.',
      effect:[['שביל','על המדרכה','בכביש, מופרד'],fromPark?['מקומות חניה','צד אחד','—']:['נתיבי רכב',String(lanes),String(lanes-1)]],gain:{v:len,unit:'מ׳',label:'מדרכה שמתפנה'},
      basis:'מפלס השביל לפי שכבת השבילים העירונית; חניה '+(M0.psrc===2?'נמדדה בתצלום אוויר 2023':'נגזרה מהשכבות')+'.',src:'GIS עיריית תל אביב-יפו: שבילי אופניים'};}
    else if(type==='trees'){const inPark=M0.park>=1;o={ops:inPark?[{op:'convert',strip:'park',side:1,to:'trees'}]:[{op:'add',strip:'trees'}],
      story:(vr(id)?(F.shade<1?'אין עץ אחד שמצל על המדרכה':'רק '+Math.round(F.shade)+'% מהמדרכות בצל עצים')+' לאורך '+m(len)+'. ':'לאורך '+m(len)+' הולכים בשמש: '+(F.shade<1?'אף עץ לא מצל על המדרכה':'רק '+Math.round(F.shade)+'% מהמדרכות בצל')+'. ')+(inPark?'עץ בכל שלישי ממקומות החניה בצד אחד: כ-'+Math.round(len/16.5)+' עצים, על חשבון כ-'+Math.round(len/16.5)+' מקומות חניה.':'המדרכה רחבה מספיק לשורת עצים בלי לוותר על מקום.'),
      effect:[['עצים חדשים','—','כ-'+Math.round(len/(inPark?16.5:8))],inPark?['מקומות חניה בצד אחד','כ-'+Math.round(len/5.5),'כ-'+Math.round(len/5.5-len/16.5)]:['צל על המדרכה',Math.round(F.shade)+'%','יותר, תוך כמה שנים']],gain:{v:Math.round(len/(inPark?16.5:8)),unit:'עצים',label:'חדשים'},
      basis:'מקום חניה 5.5 מ׳; עץ בבור במקום חניה אחד מכל שלושה. הצל לפי סקר החופות 2024.',src:'סקר חופות העצים העירוני 2024; חניה '+(M0.psrc===2?'מתצלום אוויר 2023':'נגזרת מהשכבות')};}
    else if(type==='slow30')o={ops:[{op:'add',strip:'slow'}],
      story:vr(id)?'רחוב מקומי עם כ-'+nice(F.veh)+' כלי רכב ביום ו-'+Math.round(F.db)+' dB על המדרכה. הגבלה ל-30 קמ״ש עם הגבהות בצמתים מורידה רעש ומקצרת את מרחק העצירה.':'זה רחוב מגורים, אבל הוא נשמע כמו כביש: '+Math.round(F.db)+' dB על המדרכה מכ-'+nice(F.veh)+' כלי רכב ביום. 30 קמ״ש, עם הגבהות בצמתים, מורידים כ-2–3 dB ומקצרים את מרחק הבלימה.',
      effect:[['מהירות מותרת',SPD?SPD.of(r.sid).label:'לא ידוע','30 קמ״ש'],['רעש על המדרכה',Math.round(F.db)+' dB','כ-'+(Math.round(F.db)-2)+'–'+(Math.round(F.db)-3)+' dB']],gain:{v:res,unit:'תושבים',label:'גרים עד 300 מ׳'},
      basis:'ירידה מ-50 ל-30 קמ״ש מורידה את רעש התנועה בכ-2–3 dB (European Environment Agency, Noise in Europe 2020).',src:'מודל הרעש של האטלס; המהירות המותרת: '+(SPD?SPD.src:'לא ידועה')};
    else if(type==='calm30')o={ops:[{op:'add',strip:'slow'}],
      story:vr(id)?'השלט כאן כבר אומר 30 קמ״ש, אבל הרחוב עדיין נשמע כמו כביש: כ-'+nice(F.veh)+' כלי רכב ביום ו-'+Math.round(F.db)+' dB על המדרכה. הגבהות בצמתים ובמעברי החצייה, לאורך '+m(len)+', הן מה שגורם ל-30 להיות 30.':'המהירות המותרת ברחוב הזה 30 קמ״ש כבר היום, ובכל זאת עוברים בו כ-'+nice(F.veh)+' כלי רכב ביום והרעש על המדרכה '+Math.round(F.db)+' dB. מה שחסר הוא לא שלט אלא רחוב שמאט: צמתים מוגבהים ומעברי חצייה מוגבהים לאורך '+m(len)+'.',
      effect:[['מהירות מותרת','30 קמ״ש','30 קמ״ש'],['צמתים ומעברים מוגבהים','לא ידוע','בכל צומת']],gain:{v:res,unit:'תושבים',label:'גרים עד 300 מ׳'},
      basis:'השלט לבדו לא מוריד את המהירות בפועל; הגבהה בצמתים כן. אין נתון פתוח על המהירות בפועל ועל הגבהות קיימות, ולכן הרעש אחרי השינוי לא מוערך כאן.',src:'מודל הרעש של האטלס; '+(SPD?SPD.src:'')};
    else if(type==='sidewalk')o={ops:[{op:'remove',strip:'park',side:-1}],
      story:'רחוב חד-סטרי עם חניה משני הצדדים, והמדרכות כאן צרות. ביטול החניה בצד אחד, לאורך '+m(len)+', מוסיף כ-2 מ׳ למדרכות ומפנה מקום לעגלה, לכיסא גלגלים ולעצים.',
      effect:[['רוחב המדרכות יחד','כ-'+Math.round(swNow)+' מ׳','כ-'+Math.round(swNow+2.2)+' מ׳'],['מקומות חניה','שני צדדים','צד אחד']],gain:{v:res,unit:'תושבים',label:'גרים עד 300 מ׳'},
      basis:'רוחב המדרכה לא נמדד: הוא מה שנשאר מהרוחב בין החזיתות.',src:'חניה '+(M0.psrc===2?'מתצלום אוויר 2023':'נגזרת מהשכבות')};
    else if(type==='coast_walk'){const two=M0.lpd>=2,inPark=M0.park>=1;o={ops:two?[{op:'remove',strip:'lane',side:-1},{op:'add',strip:'trees'}]:inPark?[{op:'convert',strip:'park',side:1,to:'trees'}]:[{op:'add',strip:'trees'}],
      story:'הרחוב מוביל מהחוף אל העיר, אבל לאורך '+m(len)+' הולכים כאן בשמש ובלי עסקים, ליד כ-'+nice(F.veh)+' כלי רכב ביום. '+(two?'נתיב אחד פחות':inPark?'חניה בצד אחד פחות':'שורת עצים בשולי המדרכה')+' מפנה מקום למדרכה רחבה ומוצלת, וחזית פתוחה בקומת הקרקע של בניינים חדשים הופכת את הקטע לכניסה לחוף ולא רק לדרך אליו.',
      effect:[['צל על המדרכה',Math.round(F.shade)+'%','יותר, תוך כמה שנים'],two?['נתיבי רכב',String(lanes),String(lanes-1)]:inPark?['מקומות חניה','שני צדדים','צד אחד']:['עסקים פתוחים לרחוב',F.act<1?'כמעט אין':'מעט','חזית פתוחה בבנייה חדשה']],gain:{v:res,unit:'תושבים',label:'גרים עד 300 מ׳'},
      basis:'קו החוף לפי שכבת הים של האטלס; הצל לפי סקר החופות 2024; עסקים לפי רישוי עסקים. חזית פתוחה תלויה בתוכנית ובבנייה, ולא רק בעירייה.',src:'סקר חופות העצים העירוני 2024; רישוי עסקים עירוני; ספירות תנועה, משרד התחבורה'};}
    else if(type==='lot_front')o={ops:[],visual:'path',story:'חניון פתוח לצד '+Math.round(F.lot*100)+'% מהבלוק: קיר של מכוניות במקום חזית. בנייה בחזית החניון, עם עסקים בקומת הקרקע, מחזירה את הרחוב להולכי רגל.',
      effect:[['חזית לצד חניון',Math.round(F.lot*100)+'%','0%']],gain:{v:len,unit:'מ׳',label:'חזית'},basis:'שכבת החניונים העירונית: חניונים מורשים לא מקורים, 500 מ״ר ומעלה.',src:'GIS עיריית תל אביב-יפו: חניונים'};
    if(!o)return null;const f={...base,...o};{const ph=m(len),k0=f.story?f.story.indexOf(ph):-1;if(k0>=0)f.story=f.story.slice(0,k0)+ML(ph,{ed:base.ed})+f.story.slice(k0+ph.length);}f.title=T.label+' '+where;f.rank=rankOf(f.scale,need(ed,f.lens,res,type),null);return f;}
  const LANEW=3.25;let SEAPTS=null;
  const vr=id=>{let h=7;for(const c of String(id))h=(h*31+c.charCodeAt(0))|0;return (h>>>3)%2===0;};
  function stopFix(r,b,s){const n=BUSSTOPS.n[s.i];const res=resNear([s.e],300);return{id:'cat-stop_move-'+s.i,type:'stop_move',scale:1,lens:['transit','walk'],ed:Int32Array.from([s.e]),lt:new Int32Array(0),x:BUSSTOPS.xy[2*s.i],y:BUSSTOPS.xy[2*s.i+1],visual:'plan',stop:s.i,sig:s.sk>=0?[SIG[2*s.sk],SIG[2*s.sk+1]]:null,where:NARR.near(r,(b.a+b.b)/2),
    title:'הזזת התחנה '+n,story:ML('התחנה '+n,{x:BUSSTOPS.xy[2*s.i],y:BUSSTOPS.xy[2*s.i+1]})+' רחוקה '+m(Math.round(s.sd))+' מהרמזור הקרוב, בכביש שקשה לחצות. נוסעים שיורדים כאן וגרים בצד השני הולכים אל הרמזור וחוזרים, או חוצים בלי מעבר. הזזת התחנה לצד הרמזור חוסכת את ההליכה הזו.',
    effect:[['הליכה לרמזור',m(Math.round(s.sd)),'פחות מ-30 מ׳'],['יציאות בשעת שיא',String(Math.round(BUSSTOPS.peak[s.i]/2)),String(Math.round(BUSSTOPS.peak[s.i]/2))]],gain:{v:Math.round(s.sd),unit:'מ׳',label:'פחות הליכה לכל נסיעה'},
    basis:'מיקום התחנות לפי GTFS; רמזורים לפי השכבה העירונית. לא נבדק אם יש מקום לתחנה ליד הרמזור.',src:'GTFS משרד התחבורה; GIS עיריית תל אביב-יפו: רמזורים',conf:'estimate',rank:rankOf(1,need([s.e],['transit','walk'],res,'stop_move'),null),res};}

  /* ---------- the fix card: what is there, what changes, drawn ---------- */
  const SCALE=['','שינוי קטן','שינוי בינוני','שינוי גדול'];const CONF={measured:'נמדד',estimate:'הערכה',community:'מקור קהילתי'};
  function where(f){if(f.where!=null)return f.where;const m=f.ed[f.ed.length>>1];const sid=ES[m];f.street=goodName(SNAMES[sid])?protoDisp(sid):'';if(!f.street)return f.where='';const r=EROAD[m]>=0?ROADS[EROAD[m]]:streetProfile(sid,m);if(!r)return f.where='';
    const ps=[];r.edges.forEach((e,j)=>{if(f.ed.includes(e))ps.push(r.pos[j]);});if(!ps.length)return f.where='';const a=Math.min(...ps),b=Math.max(...ps);return f.where=(b-a<60?NARR.near(r,(a+b)/2):NARR.where(r,a,b));}
  const streetOf=f=>{if(f.street==null){if(f.r){f.street=goodName(f.r.name)?f.r.name:'';}else where(f);}return f.street||'';};
  /* outside its own street a fix is named with the street it is on */
  const nameOf=f=>{const t=mlText(titleOf(f)),st=streetOf(f);return st&&FIX_TYPES[f.type]&&!t.includes('ב'+st)&&!t.includes('על '+st)?FIX_TYPES[f.type].label+' ב'+st:t;};
  const titleOf=f=>f.title||((FIX_TYPES[f.type]?FIX_TYPES[f.type].label:'הצעה')+(where(f)?' '+where(f):streetOf(f)?' ב'+streetOf(f):''));
  /* the block the drawing stands in: the fix's own block, or the block of its middle edge on its street */
  function blockOf(f){if(f.blk&&f.r)return[f.r,f.blk];const m=f.ed[f.ed.length>>1];const sid=ES[m];const r=EROAD[m]>=0?ROADS[EROAD[m]]:goodName(SNAMES[sid])?streetProfile(sid,m):null;if(!r)return[null,null];const B=SEC.blocks(r);const b=B.find(q=>q.ed.includes(m))||B[0];return[r,b];}
  /* one drawing with a line to drag across it: today on its right, the street after the fix on its left */
  const beforeAfter=(a,b)=>'<div class="ba"><div class="ba-a">'+a+'</div><div class="ba-b">'+b+'</div><i class="ba-l" aria-hidden="true"></i><span class="ba-t">היום</span><span class="ba-t to">אחרי</span><input type="range" min="0" max="100" value="50" dir="ltr" aria-label="הזזה בין היום לבין אחרי התיקון" oninput="this.parentNode.classList.add(\'held\');this.parentNode.style.setProperty(\'--x\',this.value+\'%\')"></div>';
  function visual(f){if(FIX_VIS[f.visual])return '<div class="fx-vis" data-vis="'+f.visual+'"></div>';
    if(f.visual==='xsec'){const[r,b]=blockOf(f);if(!r||!b)return '';const M0=SEC.model(r,b),M1=SEC.apply(M0,f.ops);const w=isMobile()?360:330;
      return beforeAfter(SEC.draw(M0,{w,h:200,label:'החתך היום',compact:true}),SEC.draw(M1,{w,h:200,label:'החתך אחרי',compact:true}))+'<p class="note" data-tip="'+esc(SEC.tip(M0))+'">'+esc(b.where)+'. חתך סכמטי בקנה מידה: הרוחב בין החזיתות, הבניינים, העצים והשביל נמדדו; מספר הנתיבים משוער. מה שמשתנה מסומן במסגרת.</p>';}
    if(f.visual==='plan')return planStop(f);
    return '<p class="note">על המפה: המקטעים שהתיקון משנה בשחור'+(f.lt&&f.lt.length?', והרשת שהוא מחבר מוארת':'')+'.</p>';}
  /* a bus stop moved to the signal: the street from above, the stop now and after, the signal and the walk between them */
  function planStop(f){const i=f.stop;const x=BUSSTOPS.xy[2*i],y=BUSSTOPS.xy[2*i+1];let sx_=0,sy_=0,bd=1e9;for(let k=0;k<SIG.length/2;k++){const d=Math.hypot(SIG[2*k]-x,SIG[2*k+1]-y);if(d<bd){bd=d;sx_=SIG[2*k];sy_=SIG[2*k+1];}}
    const W2=340,H2=120,d=Math.max(60,bd),k=(W2-80)/d,y0=58;const xs=40+0,xg=40+bd*k;
    return '<svg class="xsec" viewBox="0 0 '+W2+' '+H2+'" role="img" aria-label="התחנה היום ואחרי" style="direction:ltr"><rect x="0" y="'+(y0-18)+'" width="'+W2+'" height="36" fill="'+TOK.ill.road+'"/><rect x="0" y="'+(y0-28)+'" width="'+W2+'" height="10" fill="'+TOK.ill.side+'"/><rect x="0" y="'+(y0+18)+'" width="'+W2+'" height="10" fill="'+TOK.ill.side+'"/>'+
      '<g>'+[0,1,2,3,4].map(q=>'<rect x="'+(xg-14+q*6)+'" y="'+(y0-17)+'" width="3.5" height="34" fill="#f7f4ec"/>').join('')+'</g><use href="#tl" x="'+(xg-3)+'" y="'+(y0-44)+'" width="6" height="13"/>'+
      '<g opacity=".45"><use href="#stp" x="'+(xs-5)+'" y="'+(y0-34)+'" width="10" height="8"/></g><text x="'+xs+'" y="'+(y0-38)+'" font-size="12" text-anchor="middle" fill="#77746c">היום</text>'+
      '<use href="#stp" x="'+(xg-22)+'" y="'+(y0-34)+'" width="10" height="8"/><text x="'+(xg-17)+'" y="'+(y0-38)+'" font-size="12" text-anchor="middle" fill="#121212" font-weight="700">אחרי</text>'+
      '<path d="M'+xs+' '+(y0+34)+'H'+xg+'" stroke="#121212" stroke-width="1.5" stroke-dasharray="4 3" marker-end="url(#fxa)"/><defs><marker id="fxa" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="8" markerHeight="8" orient="auto"><path d="M0 0L8 4L0 8z" fill="#121212"/></marker></defs>'+
      '<text x="'+((xs+xg)/2)+'" y="'+(y0+50)+'" font-size="12" text-anchor="middle" fill="#121212">'+m(Math.round(bd))+' עד הרמזור</text>'+ILL_DEFS+'</svg>';}
  function card(i){const f=FIXES[i];if(!f)return;S.ent={t:'fix',i};bump();const T=FIX_TYPES[f.type]||{label:'הצעה'};
    const eff=f.effect&&f.effect.length?'<table class="fx-eff"><thead><tr><th></th><th>היום</th><th>אחרי</th></tr></thead><tbody>'+f.effect.map(([l,a,b])=>'<tr><th>'+esc(l)+'</th><td>'+esc(a)+'</td><td><b>'+esc(b)+'</b></td></tr>').join('')+'</tbody></table>':'';
    const legacy=f.legacy?'<button type="button" class="backnw" id="fx-more">הנתונים המלאים של ההצעה ←</button>':'';
    showCard(head(titleOf(f),(streetOf(f)?esc(streetOf(f))+' · ':'')+SCALE[f.scale||2]+' · '+(CONF[f.conf]||'הערכה'))+'<section><p class="verdict">'+mlHTML(f.story||'')+'</p>'+visual(f)+eff+legacy+'</section>'+
      '<section class="foot">'+(f.basis?'<p class="note">'+esc(noSec(f.basis))+'</p>':'')+src('מקור: '+esc(noSec(f.src)||'האטלס'))+'</section>',p=>{const b=p.querySelector('#fx-more');if(b)b.onclick=()=>{const[t,j]=f.legacy;openEntity({t,i:j});};
        const v=p.querySelector('.fx-vis');if(v&&FIX_VIS[f.visual])FIX_VIS[f.visual](f,v);});
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const e of f.ed){x0=Math.min(x0,EMX[e]);x1=Math.max(x1,EMX[e]);y0=Math.min(y0,EMY[e]);y1=Math.max(y1,EMY[e]);}if(f.lt&&f.lt.length<4000)for(const e of f.lt){x0=Math.min(x0,EMX[e]);x1=Math.max(x1,EMX[e]);y0=Math.min(y0,EMY[e]);y1=Math.max(y1,EMY[e]);}
    if(isFinite(x0)){const t=fitBB([x0-150,y0-150,x1+150,y1+150],30);flyTo(t.cx,t.cy,Math.min(t.s,2.2));}dirty=true;}
  /* the street card's list: each fix as its place, a sentence and its size, opening the fix card */
  /* one row for a proposal, in every list: what and where, and how big a job it is (one to three blocks) */
  /* what is done to the street, as a sign that keeps doing it: a stripe is painted, a tree grows, a stop moves */
  const FXI=(()=>{const w=g=>'<svg class="fxi" viewBox="0 0 34 24" aria-hidden="true">'+g+'</svg>',road='<rect y="5" width="34" height="14" fill="#b8b3a9"/>',bar=(c,k)=>'<rect class="'+k+'" y="9" width="34" height="6" fill="'+c+'"/>',busS='<rect x="1" y="3" width="24" height="14" rx="2.5" fill="#2f7d5b"/><path d="M4 6h5v5H4zM11 6h5v5h-5zM18 6h5v5h-5z" fill="#e6f0f4"/><circle cx="7" cy="18" r="2.6" fill="#121212"/><circle cx="19" cy="18" r="2.6" fill="#121212"/>',tree='<g class="fgrow"><path d="M17 22V13" stroke="#7a6248" stroke-width="3"/><circle cx="17" cy="9" r="7.5" fill="#6fa563"/><circle cx="12" cy="12" r="4.5" fill="#7fb572"/><circle cx="22" cy="12" r="4.5" fill="#5f9657"/></g>';
    const zeb=road+[0,1,2,3,4].map(i=>'<rect class="fpop" style="--i:'+i+'" x="'+(5+i*5.2)+'" y="6.5" width="3" height="11" fill="#fff"/>').join(''),lane=road+bar('#7fbf97','fpaint'),buslane=road+bar('#e7a93f','fpaint'),I={crossing:zeb,passage:zeb,ramp:zeb,fence:'<g class="fdrop">'+[0,1,2,3,4].map(i=>'<path d="M'+(5+i*6)+' 5v14" stroke="#77746c" stroke-width="2"/>').join('')+'<path d="M2 8h30M2 15h30" stroke="#77746c" stroke-width="2"/></g>',
      bus_lane:buslane,bus_paint:buslane,bike_link:lane,contraflow:lane+'<path class="fback" d="M22 12h-9M16 8.6L12.6 12L16 15.4" stroke="#fff" stroke-width="2" fill="none"/>',path_upgrade:lane,walk_link:'<rect y="5" width="34" height="14" fill="#ddd5c5"/>'+bar('#6fa563','fpaint'),coast_walk:'<path class="fwave" d="M-8 9q4-5 8 0t8 0 8 0 8 0 8 0 8 0M-8 17q4-5 8 0t8 0 8 0 8 0 8 0 8 0" stroke="#5a9bb8" stroke-width="2.6" fill="none"/>',
      road_diet:road+'<path d="M0 12H34" stroke="#fff" stroke-dasharray="4 3"/><rect class="fslim" y="5" width="34" height="7" fill="#e3d8c2"/>',sidewalk:road+'<rect class="fslim" y="5" width="34" height="7" fill="#e3d8c2"/>',pedestrian:'<rect y="5" width="34" height="14" fill="#e3d8c2"/><g class="fwalk"><circle cx="9" cy="12" r="3.4" fill="#121212"/><circle cx="20" cy="9.5" r="3.4" fill="#c8452f"/><circle cx="27" cy="15" r="3.4" fill="#33689c"/></g>',
      trees:tree,stop_move:'<g class="fslide"><path d="M17 22V3" stroke="#121212" stroke-width="2.2"/><rect x="11" y="2" width="12" height="10" rx="2" fill="#2f7d5b"/><path d="M14 5h6v3h-6z" fill="#fff"/></g>',reroute:'<g class="fslide">'+busS+'</g>',
      slow30:'<g class="fbeat"><circle cx="17" cy="12" r="10" fill="#fff" stroke="#c8452f" stroke-width="3"/><text x="17" y="16" text-anchor="middle" font-size="10.5" font-weight="800" fill="#121212">30</text></g>',speed_cam:'<path d="M17 22V12" stroke="#77746c" stroke-width="3"/><rect x="8" y="3" width="18" height="10" rx="2" fill="#44423d"/><circle class="zb" cx="14" cy="8" r="2.8" fill="#f0c75e"/>',
      lot_front:'<g class="fgrow"><rect x="5" y="5" width="24" height="17" fill="#fffaf0" stroke="#7a6248"/><path d="M3 9l3-6h22l3 6z" fill="#c8452f"/><rect x="9" y="12" width="9" height="6" fill="#bcd9e2"/><rect x="21" y="12" width="5" height="10" fill="#7a6248"/></g>',noise_src:[6,12,18,24].map((x,i)=>'<rect class="zn" style="--d:-'+i*.4+'s" x="'+x+'" y="'+[9,4,7,11][i]+'" width="4" height="'+[13,18,15,11][i]+'" fill="#d9705c"/>').join('')};return t=>w(I[t]||tree);})();
  const row=(f,nm)=>'<button type="button" class="pf-it fx-it" data-fix="'+f.i+'" data-tip="'+esc(mlText((f.story||'').split('. ')[0])+'.')+'">'+FXI(f.type)+'<b>'+esc(nm(f))+'</b><span class="szk" data-tip="'+esc(SCALE[f.scale||2])+'" role="img" aria-label="'+esc(SCALE[f.scale||2])+'">'+[1,2,3].map(k=>'<i'+(k<=(f.scale||2)?' class="on"':'')+'></i>').join('')+'</span></button>';
  function list(fx,max){fx=fx.filter(f=>f.type!=='trees').concat(fx.filter(f=>f.type==='trees').slice(0,1));if(S.lens){const a=fx.filter(f=>((FIX_TYPES[f.type]||{}).lens||[]).includes(S.lens));if(a.length)fx=a;}const c={},K=fx.filter(f=>(c[f.type]=(c[f.type]||0)+1)<=2).slice(0,max||8),n=5;
    return K.slice(0,n).map(f=>row(f,titleOf)).join('')+(K.length>n?fold('עוד הצעות ברחוב',K.slice(n).map(f=>row(f,titleOf)).join(''),K.length-n):'');}
  /* the neighbourhood's own ranked list: every named street that runs through it, run through onStreet in small slices
     so the panel never freezes, cached per neighbourhood and year */
  const HC={};
  function hoodFixes(h,done){const key=h+':'+S.future;const c=HC[key];if(c){if(c.fx)return c.fx;c.cb=done;return null;}
    const sids=new Set();for(let e=0;e<M;e++)if(EHOOD[e]===h&&ES[e]>=0)sids.add(ES[e]);const q=[...sids],got=new Map();HC[key]={cb:done};
    const inHood=f=>{let n=0;for(const e of f.ed)if(EHOOD[e]===h)n++;return n*2>=f.ed.length;};
    const step=()=>{const t=performance.now();while(q.length&&performance.now()-t<30){const sid=q.pop();let r=null;try{r=streetProfile(sid);}catch(e){r=null;}if(!r)continue;
        let fx=[];try{fx=onStreet(r);}catch(e){fx=[];}for(const f of fx)if(f&&/^cat-/.test(f.id)&&inHood(f))got.set(f.id,f);}
      if(q.length){setTimeout(step,0);return;}const L=f=>{let s=0;for(const e of f.ed)s+=EW[e];return s;},K=f=>(f.rank||0)+Math.min(20,L(f)/50);const fx=[...got.values()].filter(f=>f.type==='stop_move'||L(f)>=80).sort((a,b)=>K(b)-K(a));HC[key].fx=fx;const cb=HC[key].cb;if(cb)cb(fx);};
    setTimeout(step,0);return null;}
  function hoodHTML(fx){if(!fx)return '<p class="pf-none">בודק את הרחובות של השכונה…</p>';if(!fx.length)return '<p class="pf-none">אין ברחובות השכונה הצעה שהנתונים מצביעים עליה.</p>';
    fx=fx.filter(f=>f.type!=='trees').concat(fx.filter(f=>f.type==='trees').slice(0,1));if(S.lens)fx=fx.filter(f=>((FIX_TYPES[f.type]||{}).lens||[]).includes(S.lens));if(!fx.length)return '<p class="pf-none">אין בשכונה הצעה לעדשה הזו שהנתונים מצביעים עליה.</p>';const c={},K=fx.filter(f=>(c[f.type]=(c[f.type]||0)+1)<=(f.type==='trees'?1:2)).slice(0,6);
    return K.map(f=>row(f,nameOf)).join('')+how((fx.length>K.length?nice(fx.length)+' הצעות ברחובות השכונה; כאן המובילות, עד שתיים מכל סוג. ':'')+'הריבועים: שינוי קטן, בינוני או גדול. הדירוג: מקום, קלות ביצוע וצורך, כמו בחיבורי השכונה, וגם האורך; קטעים קצרים מ-80 מ׳ לא נכנסים. כל רחוב מראה את כל ההצעות שלו בכרטיס שלו.');}
  function hoodSection(mb){const el=mb.querySelector('#hfix');if(!el)return;const h=S.selHood,bind=()=>el.querySelectorAll('[data-fix]').forEach(b=>b.onclick=()=>card(+b.dataset.fix));
    const fx=hoodFixes(h,f=>{const x=document.querySelector('#hfix');if(x&&S.selHood===h){x.querySelector('.srank').innerHTML=hoodHTML(f);x.querySelectorAll('[data-fix]').forEach(b=>b.onclick=()=>card(+b.dataset.fix));}});
    el.querySelector('.srank').innerHTML=hoodHTML(fx);bind();}
  return {fromLists,onStreet,card,list,titleOf,nameOf,hoodSection};})();
function fixCard(i){FIX.card(i);}
/* the map: the open fix bold, and what it connects lit in the strong end of the scale */
function fixOverlay(c){if(!(S.ent&&S.ent.t==='fix')||S.story)return;const f=FIXES[S.ent.i];if(!f)return;const lw=Math.max(5,V.s*12);
  const path=(ed)=>{c.beginPath();for(const e of ed){const a=E[2*e],b=E[2*e+1];c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));}};
  if(f.lt&&f.lt.length){path(f.lt);c.strokeStyle='#fff';c.lineWidth=lw*0.7+3;c.stroke();c.strokeStyle=colRG(0.95);c.lineWidth=lw*0.7;c.stroke();}
  path(f.ed);c.strokeStyle='#fff';c.lineWidth=lw+5;c.stroke();c.strokeStyle='#121212';c.lineWidth=lw;c.stroke();
  /* a stop that moves: where it is today in red, the signal, and the place beside the signal in green, with the walk saved between them */
  if(f.stop!=null){const X0=BUSSTOPS.xy[2*f.stop],Y0=BUSSTOPS.xy[2*f.stop+1],x=sx(X0),y=sy(Y0);
    if(f.sig){const[SX,SY]=f.sig,dl=Math.hypot(X0-SX,Y0-SY)||1,NX=SX+(X0-SX)/dl*18,NY=SY+(Y0-SY)/dl*18,nx=sx(NX),ny=sy(NY),gx=sx(SX),gy=sy(SY);
      c.save();c.setLineDash([6,5]);c.beginPath();c.moveTo(x,y);c.lineTo(nx,ny);c.strokeStyle='#121212';c.lineWidth=2;c.stroke();c.restore();
      dot(c,gx,gy,5,'#121212','#fff',2);dot(c,x,y,8,'#d4220f','#fff',2.5);dot(c,nx,ny,8,'#2e8b57','#fff',2.5);
      const lab=(t,px,py,col)=>{c.font='700 12px '+SANS();c.textAlign='center';c.textBaseline='bottom';c.lineWidth=3.5;c.strokeStyle='#fff';c.strokeText(t,px,py-11);c.fillStyle=col;c.fillText(t,px,py-11);};
      lab('התחנה היום',x,y,'#b01c0c');lab('המקום המוצע',nx,ny,'#1f6b40');c.font='600 11px '+SANS();c.textBaseline='top';c.lineWidth=3;c.strokeStyle='#fff';c.strokeText('רמזור',gx,gy+8);c.fillStyle='#121212';c.fillText('רמזור',gx,gy+8);}
    else dot(c,x,y,7,'#fff','#121212',2.5);}}
/* walk-data: begin */
/* the street in metres, for walking it (docs/ARCHITECTURE.md, street view): one smooth centre line, the strips of SEC.model laid along it, the real
   distance to the buildings on each side, and what stands beside it. Both views read this: the eye-level scene (street3d.js) and the
   plan under the map, so they always show the same street. u is metres from the centre line, right of the walking direction positive */
const WSTREET=(()=>{
  const STEP=4,GC=40;let BG=null;
  /* buildings by 40 m cells */
  function bgrid(){if(BG)return BG;BG=new Map();const L=BL.bld;for(let i=0;i<L.n;i++){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let k=L.st[i];k<L.st[i+1];k+=2){const x=L.xy[k],y=L.xy[k+1];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
      for(let gx=Math.floor(x0/GC);gx<=Math.floor(x1/GC);gx++)for(let gy=Math.floor(y0/GC);gy<=Math.floor(y1/GC);gy++){const k=gx+','+gy;let a=BG.get(k);if(!a)BG.set(k,a=[]);a.push(i);}}return BG;}
  function bldNear(x0,y0,x1,y1){const g=bgrid(),s=new Set();for(let gx=Math.floor(x0/GC);gx<=Math.floor(x1/GC);gx++)for(let gy=Math.floor(y0/GC);gy<=Math.floor(y1/GC);gy++){const a=g.get(gx+','+gy);if(a)for(const i of a)s.add(i);}return s;}
  /* distance along a ray to the first building wall, up to lim */
  function ray(x,y,dx,dy,lim){const L=BL.bld,ids=bldNear(Math.min(x,x+dx*lim),Math.min(y,y+dy*lim),Math.max(x,x+dx*lim),Math.max(y,y+dy*lim));let best=lim;
    for(const i of ids){const a=L.st[i],b=L.st[i+1];for(let k=a,j=b-2;k<b;j=k,k+=2){const ax=L.xy[j]-x,ay=L.xy[j+1]-y,bx=L.xy[k]-L.xy[j],by=L.xy[k+1]-L.xy[j+1];const den=dx*by-dy*bx;if(Math.abs(den)<1e-9)continue;const t=(ax*by-ay*bx)/den,q=(ax*dy-ay*dx)/den;if(t>0.05&&t<best&&q>=0&&q<=1)best=t;}}return best;}
  const gauss=(A,sg,st)=>{const n=A.length,R=Math.max(1,Math.ceil(3*sg/st)),w=[];for(let i=0;i<=R;i++)w.push(Math.exp(-0.5*(i*st/sg)**2));const o=new Float64Array(n);for(let i=0;i<n;i++){let s=0,t=0;for(let j=-R;j<=R;j++){const k=i+j;if(k<0||k>=n)continue;s+=A[k]*w[Math.abs(j)];t+=w[Math.abs(j)];}o[i]=s/t;}return o;};
  /* the centre line: chainage-weighted means of the street's own edges, twice: once to learn the direction, once with every edge laid along it */
  function centre(r){const P0=[];const all=Array.from(r.edges);const st=10,n=Math.max(2,Math.ceil(r.len/st)+1);
    const fit=(pts,sg)=>{const X=new Float64Array(n).fill(NaN),Y=new Float64Array(n).fill(NaN);pts.sort((a,b)=>a[0]-b[0]);let lo=0;
      for(let i=0;i<n;i++){const p=i*st;while(lo<pts.length&&pts[lo][0]<p-3*sg)lo++;let sx_=0,sy_=0,w=0;const loc=[];for(let k=lo;k<pts.length&&pts[k][0]<=p+3*sg;k++){const q=pts[k];const g=q[3]*Math.exp(-0.5*((q[0]-p)/sg)**2);loc.push([q[1],q[2],g]);sx_+=q[1]*g;sy_+=q[2]*g;w+=g;}
        if(w<1e-6)continue;let mx=sx_/w,my=sy_/w;/* a side spur of the same name should not pull the line: the far points count less */
        for(let it=0;it<2;it++){sx_=sy_=w=0;for(const q of loc){const d=Math.hypot(q[0]-mx,q[1]-my),g=q[2]/(1+(d/(sg+12))**4);sx_+=q[0]*g;sy_+=q[1]*g;w+=g;}mx=sx_/w;my=sy_/w;}X[i]=mx;Y[i]=my;}
      for(const A of [X,Y]){let a=-1;for(let i=0;i<n;i++)if(A[i]===A[i]){if(a>=0&&i-a>1)for(let k=a+1;k<i;k++)A[k]=A[a]+(A[i]-A[a])*(k-a)/(i-a);else if(a<0)for(let k=0;k<i;k++)A[k]=A[i];a=i;}if(a<0)A.fill(0);else for(let k=a+1;k<n;k++)A[k]=A[a];}
      return[X,Y];};
    all.forEach((e,j)=>P0.push([r.pos[j],EMX[e],EMY[e],EW[e]]));let[X,Y]=fit(P0,30);
    const P1=[];all.forEach((e,j)=>{const i=clamp(Math.round(r.pos[j]/st),1,n-2),tx=X[i+1]-X[i-1],ty=Y[i+1]-Y[i-1];let a=E[2*e],b=E[2*e+1];if((NXY[2*b]-NXY[2*a])*tx+(NXY[2*b+1]-NXY[2*a+1])*ty<0)[a,b]=[b,a];
      const m=Math.max(2,Math.ceil(EW[e]/5));for(let q=0;q<m;q++){const f=(q+.5)/m;P1.push([r.pos[j]+(f-.5)*EW[e],NXY[2*a]+(NXY[2*b]-NXY[2*a])*f,NXY[2*a+1]+(NXY[2*b+1]-NXY[2*a+1])*f,EW[e]/m]);}});
    [X,Y]=fit(P1,9);
    /* two carriageways, a loop or a spur of the same name can send the line back on itself: cut the detour, then ease what is still sharp */
    let L=[];for(let i=0;i<n;i++)L.push([X[i],Y[i],i*st]);
    for(let i=0;i<L.length-2;i++){let arc=0,cut=0;for(let j=i+1;j<L.length&&arc<700;j++){arc+=Math.hypot(L[j][0]-L[j-1][0],L[j][1]-L[j-1][1]);const d=Math.hypot(L[j][0]-L[i][0],L[j][1]-L[i][1]);if(arc>30&&(d<18&&d<arc*0.6||arc<120&&d<arc*0.3))cut=j;}if(cut)L.splice(i+1,cut-i-1);}
    /* even 5 m steps again, chainage carried along */
    {const o=[L[0]];for(let i=1;i<L.length;i++){const p=L[i-1],q=L[i],d=Math.hypot(q[0]-p[0],q[1]-p[1]),m=Math.max(1,Math.round(d/5));for(let k=1;k<=m;k++)o.push([p[0]+(q[0]-p[0])*k/m,p[1]+(q[1]-p[1])*k/m,p[2]+(q[2]-p[2])*k/m]);}L=o;}
    for(let it=0;it<400;it++){let bad=0;const mv=[];for(let i=1;i<L.length-1;i++){const ax=L[i][0]-L[i-1][0],ay=L[i][1]-L[i-1][1],bx=L[i+1][0]-L[i][0],by=L[i+1][1]-L[i][1],la=Math.hypot(ax,ay),lb=Math.hypot(bx,by);if(la<1e-6||lb<1e-6||Math.acos(clamp((ax*bx+ay*by)/la/lb,-1,1))>0.26){bad++;for(let k=Math.max(1,i-2);k<=Math.min(L.length-2,i+2);k++)mv.push([k,(L[k-1][0]+L[k+1][0])/2,(L[k-1][1]+L[k+1][1])/2]);}}if(!bad)break;for(const[k,x,y] of mv){L[k][0]=(L[k][0]+x)/2;L[k][1]=(L[k][1]+y)/2;}}
    /* a small street that forks or loops has no single chainage: walk its longest way through instead */
    if(!ROADS.includes(r)){let far=0,tot=0;for(const e of all){let d=1e9;for(const q of L)d=Math.min(d,Math.hypot(q[0]-EMX[e],q[1]-EMY[e]));tot+=EW[e];if(d>12)far+=EW[e];}if(far>tot*0.2){const Q=longest(r,all);if(Q)L=Q;}}
    return{X:L.map(q=>q[0]),Y:L.map(q=>q[1]),P:L.map(q=>q[2]),n:L.length};}
  function longest(r,all){const G=new Map(),add=(a,b,w)=>{if(!G.has(a))G.set(a,[]);G.get(a).push([b,w]);};let s0=-1,pm=1e9;all.forEach((e,j)=>{const a=E[2*e],b=E[2*e+1];add(a,b,EW[e]);add(b,a,EW[e]);if(r.pos[j]<pm){pm=r.pos[j];s0=a;}});
    const run=src=>{const D=new Map([[src,0]]),pr=new Map(),Q=new Set([src]);while(Q.size){let u=null,m=1e9;for(const v of Q)if(D.get(v)<m){m=D.get(v);u=v;}Q.delete(u);for(const[v,w] of G.get(u))if(!D.has(v)||D.get(v)>m+w){D.set(v,m+w);pr.set(v,u);Q.add(v);}}let f=src,m=0;for(const[v,d] of D)if(d>m){m=d;f=v;}return{f,m,pr};};
    const A=run(s0),B=run(A.f);if(B.m<12)return null;const path=[B.f];while(path[path.length-1]!==A.f)path.push(B.pr.get(path[path.length-1]));const near=n=>{let v=1e9;all.forEach((e,j)=>{if(E[2*e]===n||E[2*e+1]===n)v=Math.min(v,r.pos[j]);});return v;};if(near(path[0])>near(path[path.length-1]))path.reverse();
    const o=[[NXY[2*path[0]],NXY[2*path[0]+1]]];for(let i=1;i<path.length;i++){const x0=NXY[2*path[i-1]],y0=NXY[2*path[i-1]+1],x1=NXY[2*path[i]],y1=NXY[2*path[i]+1],m=Math.max(1,Math.round(Math.hypot(x1-x0,y1-y0)/5));for(let k=1;k<=m;k++)o.push([x0+(x1-x0)*k/m,y0+(y1-y0)*k/m]);}
    for(let it=0;it<3;it++)for(let i=1;i<o.length-1;i++){o[i][0]=(o[i-1][0]+2*o[i][0]+o[i+1][0])/4;o[i][1]=(o[i-1][1]+2*o[i][1]+o[i+1][1])/4;}return o.map((q,i)=>[q[0],q[1],r.len*i/(o.length-1)]);}
  function build(r){const key='_ws'+S.future;if(r[key])return r[key];
    const C0=centre(r);/* arc length, then even samples of 4 m, each with its chainage */
    const cum=new Float64Array(C0.n);for(let i=1;i<C0.n;i++)cum[i]=cum[i-1]+Math.hypot(C0.X[i]-C0.X[i-1],C0.Y[i]-C0.Y[i-1]);const len=cum[C0.n-1],n=Math.max(3,Math.floor(len/STEP)+1);
    let X=new Float64Array(n),Y=new Float64Array(n);const CH=new Float64Array(n);for(let i=0,k=0;i<n;i++){const s=Math.min(len,i*STEP);while(k<C0.n-2&&cum[k+1]<s)k++;const f=cum[k+1]>cum[k]?(s-cum[k])/(cum[k+1]-cum[k]):0;X[i]=C0.X[k]+(C0.X[k+1]-C0.X[k])*f;Y[i]=C0.Y[k]+(C0.Y[k+1]-C0.Y[k])*f;CH[i]=C0.P[k]+(C0.P[k+1]-C0.P[k])*f;}
    const tang=()=>{const tx=new Float64Array(n),ty=new Float64Array(n);for(let i=0;i<n;i++){const a=Math.max(0,i-2),b=Math.min(n-1,i+2);let dx=X[b]-X[a],dy=Y[b]-Y[a];const l=Math.hypot(dx,dy)||1;tx[i]=dx/l;ty[i]=dy/l;}return[tx,ty];};
    let[TX,TY]=tang();const B=SEC.blocks(r);const sOfP=p=>{let lo=0,hi=n-1;while(lo<hi){const m=(lo+hi)>>1;if(CH[m]<p)lo=m+1;else hi=m;}return lo*STEP;};
    const blocks=B.map((b,i)=>{const M=SEC.model(r,b);const st=M.st.filter(q=>q.k!=='sw').map(q=>({...q}));let rw=st.reduce((s,q)=>s+q.w,0);const car=!(M.ped||M.part);let u=-rw/2;for(const q of st){q.u0=u;u+=q.w;q.u1=u;}
      const sw=M.st.filter(q=>q.k==='sw'),bk={'-1':null,'1':null};if(car)for(const q of sw)if(q.bike)bk[q.side]={w:q.bike.w,old:!!q.bike.old,two:!!(M.bike&&M.bike.two)};
      return{i,b,M,rw:car?rw:0,car,st:car?st:[],bk,pedBike:!car&&M.bike?{w:M.bike.two?3:1.8,old:M.bike.old,two:M.bike.two}:null,s0:i?sOfP(b.a):0,s1:i<B.length-1?sOfP(b.b):(n-1)*STEP};});
    const bi=new Uint16Array(n);for(let i=0,k=0;i<n;i++){while(k<blocks.length-1&&i*STEP>=blocks[k].s1)k++;bi[i]=k;}
    /* the walls on both sides; where the drawn carriageway would run into them, the line moves to the middle of the real gap */
    const LIM=45,dl=new Float64Array(n),dr=new Float64Array(n),sh=new Float64Array(n);const cast=()=>{for(let i=0;i<n;i++){const nx=TY[i],ny=-TX[i];dr[i]=ray(X[i],Y[i],nx,ny,LIM);dl[i]=ray(X[i],Y[i],-nx,-ny,LIM);}};
    cast();for(let i=0;i<n;i++){const need=blocks[bi[i]].rw/2+1.8;let d=0;if(dl[i]<need&&dr[i]<need)d=(dr[i]-dl[i])/2;else if(dl[i]<need)d=Math.min(need-dl[i],dr[i]-need);else if(dr[i]<need)d=-Math.min(need-dr[i],dl[i]-need);sh[i]=clamp(d,-7,7);}
    const sg=gauss(sh,14,STEP);if(sg.some(v=>Math.abs(v)>0.15)){for(let i=0;i<n;i++){X[i]+=TY[i]*sg[i];Y[i]-=TX[i]*sg[i];}[TX,TY]=tang();cast();}
    /* where the drawing is still wider than the gap between the walls, its strips narrow to fit */
    for(const q of blocks){if(!q.car)continue;const g=[];for(let i=Math.round(q.s0/STEP);i<=Math.round(q.s1/STEP)&&i<n;i++)if(Math.min(dl[i],dr[i])>1.2)g.push([dr[i],dl[i]]);if(!g.length)continue;const pc=f=>{const v=g.map(f).sort((a,b)=>a-b);return v[Math.floor(v.length*0.12)];};
      const w=sd=>q.bk[sd]?q.bk[sd].w+0.35:0,f=clamp(Math.min((pc(v=>v[0])-1.4)/(q.rw/2+w(1)),(pc(v=>v[1])-1.4)/(q.rw/2+w(-1))),0.5,1);if(f<0.995){q.rw*=f;for(const z of q.st){z.u0*=f;z.u1*=f;}for(const sd of [1,-1])if(q.bk[sd])q.bk[sd].w*=f;}}
    /* sidewalks: from the curb to the wall, at most 5 m (the rest is a front yard, or paved where there are shops) */
    const outer=(D,side)=>{const raw=new Float64Array(n);for(let i=0;i<n;i++){const q=blocks[bi[i]],bkw=q.bk[side]?q.bk[side].w:0;const w=q.car?Math.max(1.3,Math.min(D[i]-q.rw/2-0.1,(q.M.biz[side]>=2?6.5:4.6)+bkw)):clamp(D[i],2.5,Math.max(4,q.M.tot/2));raw[i]=q.rw/2+w;}
      const mn=new Float64Array(n);for(let i=0;i<n;i++){let v=1e9;for(let j=-1;j<=1;j++)v=Math.min(v,raw[clamp(i+j,0,n-1)]);mn[i]=v;}return gauss(mn,4,STEP);};
    const oR=outer(dr,1),oL=outer(dl,-1);
    const W={r,n,STEP,len:(n-1)*STEP,X,Y,TX,TY,CH,dl,dr,oL,oR,bi,blocks,sOfP};
    const at=(A,s)=>{const f=clamp(s/STEP,0,n-1),i=Math.min(n-2,Math.floor(f)),t=f-i;return A[i]+(A[i+1]-A[i])*t;};W.at=at;
    W.pos=(s,u)=>{const x=at(X,s),y=at(Y,s);let tx=at(TX,s),ty=at(TY,s);const l=Math.hypot(tx,ty)||1;tx/=l;ty/=l;/* past the two ends the line goes on straight */const o=s<0?s:s>W.len?s-W.len:0;return[x+tx*o+ty*u,y+ty*o-tx*u,tx,ty];};
    W.blockAt=s=>blocks[bi[clamp(Math.round(s/STEP),0,n-1)]];
    /* s and u of a map point near the street */
    W.proj=(x,y,lim)=>{let bd=(lim||60)**2,bi_=-1;for(let i=0;i<n;i++){const d=(X[i]-x)**2+(Y[i]-y)**2;if(d<bd){bd=d;bi_=i;}}if(bi_<0)return null;const dx=x-X[bi_],dy=y-Y[bi_];return[bi_*STEP+dx*TX[bi_]+dy*TY[bi_],dx*TY[bi_]-dy*TX[bi_]];};
    junctions(W);furniture(W);lines(W);return r[key]=W;}
  /* where other streets meet this one: the curb is cut there, on the side they come from */
  function roadW(e){if(EVSRC[e]>2||EPED[e]===1)return 2.6;if(ETYPE[e]&8)return PROTO_MAIN[e]?7:4.6;return PROTO_MAIN[e]?10:6;}
  function junctions(W){const own=new Set([...W.r.edges,...W.r.link]);const nodes=new Set();for(const e of W.r.edges){nodes.add(E[2*e]);nodes.add(E[2*e+1]);}const J=[];
    for(const nd of nodes)for(let q=off[nd];q<off[nd+1];q++){const e=ade[q];if(own.has(e)||ES[e]===W.r.sid)continue;const p=W.proj(NXY[2*nd],NXY[2*nd+1],30);if(!p)continue;const m=adj[q];const ux=NXY[2*m]-NXY[2*nd],uy=NXY[2*m+1]-NXY[2*nd+1],l=Math.hypot(ux,uy)||1;const i=clamp(Math.round(p[0]/W.STEP),0,W.n-1);const c=(ux*W.TY[i]-uy*W.TX[i])/l;if(Math.abs(c)<0.35)continue;
      const path=EVSRC[e]>2||EPED[e]===1,w=roadW(e);J.push({s:p[0]+(ux*W.TX[i]+uy*W.TY[i])/l/Math.max(0.35,Math.abs(c))*W.blockAt(p[0]).rw/2,side:c>0?1:-1,w:Math.min(18,w/Math.max(0.5,Math.abs(c))),path,e,name:goodName(SNAMES[ES[e]])?protoDisp(ES[e]):''});}
    J.sort((a,b)=>a.s-b.s);W.J=J;
    const cut=side=>{const o=[];for(const j of J){if(j.side!==side||j.path)continue;const a=j.s-j.w/2-1.4,b=j.s+j.w/2+1.4;const l=o[o.length-1];if(l&&a<=l[1]+3)l[1]=Math.max(l[1],b);else o.push([a,b]);}return o;};W.cut={'1':cut(1),'-1':cut(-1)};
    /* one pole per named cross street at a corner */
    const seen=[];W.signs=[];for(const j of J){if(!j.name||j.path)continue;if(seen.some(q=>q[0]===j.name&&Math.abs(q[1]-j.s)<90))continue;seen.push([j.name,j.s]);W.signs.push({s:j.s-j.w/2-2,side:j.side,name:j.name});}}
  const inCut=(W,side,s,m)=>W.cut[side].some(([a,b])=>s>a-(m||0)&&s<b+(m||0));
  /* signals and stops, brought to the curb of this street */
  function furniture(W){const xs=[];const n=SIG.length/2;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<W.n;i++){x0=Math.min(x0,W.X[i]);x1=Math.max(x1,W.X[i]);y0=Math.min(y0,W.Y[i]);y1=Math.max(y1,W.Y[i]);}const inb=(x,y,m)=>x>x0-m&&x<x1+m&&y>y0-m&&y<y1+m;
    const sg=[];for(let i=0;i<n;i++){if(!inb(SIG[2*i],SIG[2*i+1],40))continue;const p=W.proj(SIG[2*i],SIG[2*i+1],32);if(p&&Math.abs(p[1])<W.blockAt(p[0]).rw/2+14)sg.push(p[0]);}sg.sort((a,b)=>a-b);
    let last=-1e9;for(const s of sg){if(s-last<22)continue;last=s;const near=[...W.cut['1'],...W.cut['-1']].filter(([a,b])=>s>a-16&&s<b+16);if(near.length){const a=Math.min(...near.map(q=>q[0])),b=Math.max(...near.map(q=>q[1]));for(const q of [a-2.4,b+2.4])if(q>2&&q<W.len-2&&xs.every(z=>Math.abs(z.s-q)>9))xs.push({s:q,sig:true});}else if(xs.every(z=>Math.abs(z.s-s)>9))xs.push({s,sig:true});}
    W.zebra=xs.filter(z=>W.blockAt(z.s).car).sort((a,b)=>a.s-b.s);
    W.stops=[];for(let i=0;i<NSTOP;i++){const x=BUSSTOPS.xy[2*i],y=BUSSTOPS.xy[2*i+1];if(!inb(x,y,30))continue;const p=W.proj(x,y,30);if(!p||p[0]<0||p[0]>W.len)continue;const b=W.blockAt(p[0]);if(Math.abs(p[1])>b.rw/2+14||!b.car)continue;const side=p[1]>=0?1:-1;if(W.stops.some(q=>q.side===side&&Math.abs(q.s-p[0])<18))continue;W.stops.push({s:p[0],side,name:BUSSTOPS.n[i],i});}
    /* places beside the street, named on their side */
    W.names=[];const addN=(x,y,nm,kind)=>{if(!inb(x,y,70))return;const p=W.proj(x,y,70);if(!p||p[0]<0||p[0]>W.len||Math.abs(p[1])<W.blockAt(p[0]).rw/2)return;const side=p[1]>=0?1:-1;if(W.names.some(q=>q.name===nm||(q.side===side&&Math.abs(q.s-p[0])<28)))return;W.names.push({s:p[0],u:p[1],side,name:nm,kind});};
    DEST.forEach(o=>addN(o.x,o.y,o.n,1));PLACES.forEach(o=>addN(o.x,o.y,o.n,0));}
  /* trees with their real place; a big joined canopy becomes a few trees inside its circle. Trunks never stand on the carriageway */
  function treesIn(W,s0,s1,wide){const out=[],C_=CAN.cell;const a=W.pos(clamp((s0+s1)/2,0,W.len),0),R=(s1-s0)/2+wide;const gx0=Math.max(0,Math.floor((a[0]-R)/C_)-CAN.x0),gx1=Math.min(CAN.nx-1,Math.floor((a[0]+R)/C_)-CAN.x0),gy0=Math.max(0,Math.floor((a[1]-R)/C_)-CAN.y0),gy1=Math.min(CAN.ny-1,Math.floor((a[1]+R)/C_)-CAN.y0);
    for(let gy=gy0;gy<=gy1;gy++)for(let gx=gx0;gx<=gx1;gx++){const cid=gy*CAN.nx+gx;for(let t=CAN.start[cid];t<CAN.start[cid+1];t++){const X=CAN.xy[2*t],Y=CAN.xy[2*t+1],d=CAN.r[t];if(d<3)continue;const m=d<=13?1:Math.min(26,Math.round((d/9.5)**2*0.62));
        for(let q=0;q<m;q++){const rr=m===1?0:Math.sqrt((q+.5)/m)*(d/2-3),an=q*2.39996+t;const x=X+rr*Math.cos(an),y=Y+rr*Math.sin(an);const p=W.proj(x,y,wide+20);if(!p)continue;let[s,u]=p;if(s<s0||s>=s1||Math.abs(u)>wide)continue;const b=W.blockAt(s);const dm=m===1?d:8+((t*7+q*13)%10)/4;
          if(b.car&&Math.abs(u)<b.rw/2+0.75){const md=b.st.find(k=>k.k==='median');if(md&&u>md.u0-1&&u<md.u1+1){u=Math.abs(u-(md.u0+md.u1)/2)<1.6?(u<(md.u0+md.u1)/2?md.u0+0.8:md.u1-0.8):clamp(u,md.u0+0.7,md.u1-0.7);}else{const sd=u>=0?1:-1;u=sd*(b.rw/2+0.75);if(inCut(W,sd,s,0.6))continue;}}
          const sd=u>=0?1:-1;const wall=(sd>0?W.at(W.dr,clamp(s,0,W.len)):W.at(W.dl,clamp(s,0,W.len)));if(wall<40&&Math.abs(Math.abs(u)-wall)<0.8)u=sd*Math.max(b.rw/2+0.75,wall-0.9);
          out.push({s,u,d:clamp(dm,2.6,13),id:t*31+q});}}}
    return out;}
  /* where a person walks or rides: down the sidewalk, around trunks and poles; the middle of a boulevard; the bike path, or the lane when there is none */
  function lines(W){const n=W.n,mk=f=>{const A=new Float64Array(n);for(let i=0;i<n;i++)A[i]=f(i,W.blocks[W.bi[i]]);return A;};
    const T=treesIn(W,-20,W.len+20,24);W.T=T;
    const side=sd=>{const A=mk((i,b)=>{const o=sd>0?W.oR[i]:W.oL[i];if(!b.car)return sd*o*0.42;const bk=b.bk[sd]?b.bk[sd].w:0,a=b.rw/2+bk+0.55;return sd*(a+Math.max(0.35,Math.min(2,(o-a)*0.52)));});let G=gauss(A,9,W.STEP);
      const ob=T.filter(t=>t.u*sd>0).map(t=>[t.s,t.u]).concat(W.stops.filter(q=>q.side===sd).map(q=>[q.s,sd*(W.blockAt(q.s).rw/2+1.5),1.5]));const D=new Float64Array(n);
      for(const[s,u,ex] of ob){const i=Math.round(s/W.STEP);if(i<0||i>=n)continue;const g=G[i]-u,need=1.25+(ex||0),o=sd>0?W.oR[i]:W.oL[i];if(Math.abs(g)>=need)continue;let dir=g>=0?1:-1;/* outward when there is room, else toward the curb */if(sd*(u+dir*need)>o-0.35&&!ex)dir=-dir;const v=u+dir*need-G[i];if(Math.abs(v)>Math.abs(D[i]))D[i]=v;}
      for(let i=0;i<n;i++)if(D[i])for(let j=-2;j<=2;j++){const k=i+j;if(k<0||k>=n)continue;const v=D[i]*Math.exp(-0.5*(j/1)**2);if(Math.abs(v)>Math.abs(D[k])&&j)D[k]=v;}
      const O=new Float64Array(n);for(let i=0;i<n;i++)O[i]=G[i]+D[i];
      /* never through a wall: where the sidewalk closes, the way steps off the curb, as it does in the street */
      const wl=sd>0?W.dr:W.dl,cp=new Float64Array(n);for(let i=0;i<n;i++){let v=1e9;for(let j=-2;j<=2;j++)v=Math.min(v,wl[clamp(i+j,0,n-1)]);cp[i]=Math.max(0.6,v-0.6);}
      const lim=()=>{for(let i=0;i<n;i++)if(O[i]*sd>cp[i])O[i]=sd*cp[i];};lim();const Z=gauss(O,3,W.STEP);for(let i=0;i<n;i++)O[i]=Z[i];lim();return O;};
    W.walk={'1':side(1),'-1':side(-1)};
    const hasMed=W.blocks.some(b=>b.car&&b.M.blvd&&b.st.some(q=>q.k==='median'));W.med=hasMed;
    if(hasMed)W.walk['0']=gauss(mk((i,b)=>{const m=b.car&&b.st.find(q=>q.k==='median');return m?(m.u0+m.u1)/2+(m.bike?(m.u1-m.u0)*0.22:0):W.walk['1'][i];}),7,W.STEP);
    /* riding: with a path, on it; without one, in the right-hand lane with the cars */
    W.ride=new Float64Array(n);W.onPath=new Uint8Array(n);for(let i=0;i<n;i++){const b=W.blocks[W.bi[i]];let u=0,p=0;
      if(!b.car){u=b.pedBike?0:W.oR[i]*0.2;p=b.pedBike?1:0;}
      else{const rd=b.st.find(q=>q.k==='bike'),md=b.st.find(q=>q.k==='median'&&q.bike);if(rd){u=(rd.u0+rd.u1)/2+(rd.two?0.7:0);p=1;}else if(md){u=(md.u0+md.u1)/2-(md.u1-md.u0)*0.22;p=1;}
        else if(b.bk['1']){u=b.rw/2+b.bk['1'].w/2+(b.bk['1'].two?0.7:0);p=1;}else if(b.bk['-1']){u=-(b.rw/2+b.bk['-1'].w/2)+(b.bk['-1'].two?0.7:0);p=1;}
        else{const ln=b.st.filter(q=>q.k==='lane'&&q.dir===1).pop()||b.st.filter(q=>q.k==='lane').pop();u=ln?ln.u1-(b.M.park>=1?1.05:0.8):0;}}
      W.ride[i]=u;W.onPath[i]=p;}
    W.ride=gauss(W.ride,5,W.STEP);}
  /* a building standing over the carriageway (a bridge between two wings): it starts above the traffic */
  function spans(W,Q,a,b){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let k=a;k<b;k+=2){x0=Math.min(x0,Q[k]);x1=Math.max(x1,Q[k]);y0=Math.min(y0,Q[k+1]);y1=Math.max(y1,Q[k+1]);}for(let i=0;i<W.n;i++){const x=W.X[i],y=W.Y[i];if(x<x0||x>x1||y<y0||y>y1)continue;let c=false;for(let k=a,j=b-2;k<b;j=k,k+=2){const yi=Q[k+1],yj=Q[j+1];if((yi>y)!==(yj>y)&&x<(Q[j]-Q[k])*(y-yi)/(yj-yi)+Q[k])c=!c;}if(c)return 1;}return 0;}
  function inGreen(x,y){const Q=BL.green;if(!GBB)GBB=polyBB(Q);for(let i=0;i<Q.n;i++){if(x<GBB[4*i]||x>GBB[4*i+2]||y<GBB[4*i+1]||y>GBB[4*i+3])continue;let c=false;for(let k=Q.st[i],j=Q.st[i+1]-2;k<Q.st[i+1];j=k,k+=2){const yi=Q.xy[k+1],yj=Q.xy[j+1];if((yi>y)!==(yj>y)&&x<(Q.xy[j]-Q.xy[k])*(y-yi)/(yj-yi)+Q.xy[k])c=!c;}if(c)return true;}return false;}
  /* everything within a stretch of the street, for the scene and the plan */
  function chunk(W,s0,s1,wide){wide=wide||110;const c=W.pos(clamp((s0+s1)/2,0,W.len),0),R=(s1-s0)/2+wide,x0=c[0]-R,y0=c[1]-R,x1=c[0]+R,y1=c[1]+R;const L=BL.bld,out={bld:[],roads:[],green:[],sand:[],sea:[],water:[]};const mid=(x,y)=>{const p=W.proj(x,y,wide+60);return p&&Math.abs(p[1])<=wide+30?p[0]:null;};
    const own=(s)=>s!=null&&(s>=s0||(s0<=0&&s<0))&&(s<s1||(s1>=W.len&&s>=s1));
    for(const i of bldNear(x0,y0,x1,y1)){const a=L.st[i],b=L.st[i+1];let mx=0,my=0;for(let k=a;k<b;k+=2){mx+=L.xy[k];my+=L.xy[k+1];}const m=(b-a)/2;if(!own(mid(mx/m,my/m)))continue;out.bld.push({i,xy:L.xy.subarray(a,b),fl:Math.max(1,L.ex[i]||1),over:spans(W,L.xy,a,b)});}
    const mine=new Set([...W.r.edges,...W.r.link]);for(let e=0;e<M;e++){if(EMX[e]<x0||EMX[e]>x1||EMY[e]<y0||EMY[e]>y1||mine.has(e))continue;if(!own(mid(EMX[e],EMY[e])))continue;const a=E[2*e],b=E[2*e+1];out.roads.push([NXY[2*a],NXY[2*a+1],NXY[2*b],NXY[2*b+1],roadW(e),EVSRC[e]>2||EPED[e]===1?1:0]);}
    const pol=(Q,bb,to)=>{if(!Q)return;for(let i=0;i<Q.n;i++){if(bb[4*i+2]<x0||bb[4*i]>x1||bb[4*i+3]<y0||bb[4*i+1]>y1)continue;to.push({i,xy:Q.xy.subarray(Q.st[i],Q.st[i+1])});}};
    if(!GBB)GBB=polyBB(BL.green);pol(BL.green,GBB,out.green);if(!BL.beach._bb)BL.beach._bb=polyBB(BL.beach);pol(BL.beach,BL.beach._bb,out.sand);if(BL.sea&&!BL.sea._bb)BL.sea._bb=polyBB(BL.sea);pol(BL.sea,BL.sea&&BL.sea._bb,out.sea);if(BL.water&&!BL.water._bb)BL.water._bb=polyBB(BL.water);pol(BL.water,BL.water&&BL.water._bb,out.water);
    out.trees=treesIn(W,s0<=0?-60:s0,s1>=W.len?W.len+60:s1,Math.min(wide,70));
    out.shops=[];for(let i=0;i<BIZG.length;i++){if(BIZG[i]<1||BIZG[i]>5)continue;const x=BIZXY[2*i],y=BIZXY[2*i+1];if(x<x0||x>x1||y<y0||y>y1)continue;const p=W.proj(x,y,45);if(!p||p[0]<s0||p[0]>=s1)continue;/* a business behind the front row belongs to another street */const wl=W.at(p[1]>=0?W.dr:W.dl,clamp(p[0],0,W.len));if(Math.abs(p[1])>wl+12)continue;out.shops.push({x,y,s:p[0],u:p[1],g:BIZG[i]});}
    return out;}
  /* tall buildings on the skyline, by floors */
  function skyline(x,y,R,minFl){const L=BL.bld,o=[];for(let i=0;i<L.n;i++){if(L.ex[i]<minFl||Math.hypot(BLD_CX[i]-x,BLD_CY[i]-y)>R)continue;o.push({i,xy:L.xy.subarray(L.st[i],L.st[i+1]),fl:L.ex[i]});}return o;}
  return {build,chunk,skyline,inCut,inGreen,roadW};})();
/* walk-data: end */
/* walk-view: begin */
/* the block seen from straight above, for the drawer while the map area shows the street at eye level. It is the same street record
   (WSTREET), so a tree, a stop or a wall stands in the same place in both. The start of the walk is on the right and the right-hand
   side of the street on top, as in the big illustration */
const WPLAN=(()=>{
  function draw(W,i,w,h){const b=W.blocks[i],p0=W.pos(b.s0,0),p1=W.pos(b.s1,0);let dx=p1[0]-p0[0],dy=p1[1]-p0[1];const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;
    const mx=(p0[0]+p1[0])/2,my=(p0[1]+p1[1])/2,k=clamp((w-36)/(L+8),h/96,h/44);const T=(x,y)=>[w/2-((x-mx)*dx+(y-my)*dy)*k,h/2-((x-mx)*dy-(y-my)*dx)*k],P=(s,u)=>{const q=W.pos(s,u);return T(q[0],q[1]);};
    const vis=s=>{const x=P(s,0)[0];return x>-30&&x<w+30;};let a=b.s0,z=b.s1;while(a>0&&vis(a))a-=4;while(z<W.len&&vis(z))z+=4;a=Math.max(0,a);z=Math.min(W.len,z);
    const f1=v=>v.toFixed(1),pt=q=>f1(q[0])+' '+f1(q[1]),val=(f,s)=>typeof f==='function'?f(s):f;
    const band=(s0,s1,uA,uB)=>{const n=Math.max(1,Math.ceil((s1-s0)/4));let d='';for(let q=0;q<=n;q++){const s=s0+(s1-s0)*q/n;d+=(q?'L':'M')+pt(P(s,val(uA,s)));}for(let q=n;q>=0;q--){const s=s0+(s1-s0)*q/n;d+='L'+pt(P(s,val(uB,s)));}return d+'Z';};
    const line=(s0,s1,u)=>{const n=Math.max(1,Math.ceil((s1-s0)/4));let d='';for(let q=0;q<=n;q++)d+=(q?'L':'M')+pt(P(s0+(s1-s0)*q/n,u));return d;};
    const poly=xy=>{let d='';for(let q=0;q<xy.length;q+=2)d+=(q?'L':'M')+pt(T(xy[q],xy[q+1]));return d+'Z';};
    const C=TOK.ill,D=WSTREET.chunk(W,a,z,Math.max(60,h/k/2+20));const pth=(d,fill,o)=>d?'<path d="'+d+'" fill="'+fill+'"'+(o||'')+'/>':'';let g='';
    g+=pth(D.sea.concat(D.water).map(o=>poly(o.xy)).join(''),TOK.sea)+pth(D.sand.map(o=>poly(o.xy)).join(''),'#efe3c6')+pth(D.green.map(o=>poly(o.xy)).join(''),C.green);
    /* cross streets under the sidewalk line of this one */
    let r1='',r2='';for(const q of D.roads){const s0=T(q[0],q[1]),s1=T(q[2],q[3]);const d='<path d="M'+pt(s0)+'L'+pt(s1)+'" stroke-width="';if(q[5])r1+=d+f1(2.6*k)+'" stroke="'+C.walkway+'"/>';else{r1+=d+f1((q[4]+4.4)*k)+'" stroke="'+C.side+'"/>';r2+=d+f1(q[4]*k)+'" stroke="'+C.road+'"/>';}}
    g+='<g fill="none" stroke-linecap="round">'+r1+r2+'</g>';
    g+=D.bld.map(o=>'<path d="'+poly(o.xy)+'"><title>'+(o.fl===1?'מבנה של קומה אחת':'בניין של '+o.fl+' קומות')+'</title></path>').join('').replace(/^/,'<g fill="'+C.bld+'" stroke="'+C.bldEdge+'" stroke-width="1">')+'</g>';
    const oR=s=>W.at(W.oR,s),oL=s=>-W.at(W.oL,s);
    for(const q of W.blocks){const s0=Math.max(q.s0,a),s1=Math.min(q.s1,z);if(s1-s0<0.5)continue;const hw=q.rw/2;g+=pth(band(s0,s1,oL,oR),q.car?C.side:C.walkway);
      if(q.pedBike)g+=pth(band(s0,s1,-q.pedBike.w/2,q.pedBike.w/2),q.pedBike.old?'#a8c9a6':C.bike);if(!q.car)continue;
      for(const sd of [1,-1]){const o=sd>0?oR:oL;for(const[c0,c1] of W.cut[sd]){const x=Math.max(c0,s0),y=Math.min(c1,s1);if(y>x)g+=pth(band(x,y,sd*(hw-0.2),s=>sd*(Math.abs(o(s))+0.6)),C.road);}
        if(q.bk[sd]){let x=s0;const put=(x0,x1)=>{if(x1-x0>0.5)g+=pth(band(x0,x1,sd*(hw+0.35),sd*(hw+0.35+q.bk[sd].w)),q.bk[sd].old?'#a8c9a6':C.bike);};for(const[c0,c1] of W.cut[sd]){if(c1<=s0||c0>=s1)continue;put(x,Math.min(c0,s1));x=Math.max(x,c1);}put(x,s1);}}
      g+=pth(band(s0,s1,-hw,hw),C.road);
      q.st.forEach((t,j)=>{const m=(t.u0+t.u1)/2,pv=q.st[j-1];
        if(t.k==='park')g+=pth(band(s0,s1,t.u0,t.u1),'#c9c4ba');else if(t.k==='bike')g+=pth(band(s0,s1,t.u0,t.u1),C.bike);
        else if(t.k==='median'){g+=pth(band(s0,s1,t.u0,t.u1),C.green);const v=Math.min(2.6,(t.u1-t.u0)*0.3);if(t.walk)g+=pth(band(s0,s1,m-v,m+v),C.walkway);if(t.bike)g+=pth(band(s0,s1,m-(t.u1-t.u0)*0.22-1.2,m-(t.u1-t.u0)*0.22+1.2),C.bike);}
        else if(t.k==='rail'){g+=pth(band(s0,s1,t.u0,t.u1),'#c4bdb0');for(const c of [m-1.85,m+1.85])for(const e of [-0.72,0.72])g+='<path d="'+line(s0,s1,c+e)+'" fill="none" stroke="#7c776f" stroke-width="1"/>';}
        if(pv&&pv.k==='lane'&&t.k==='lane'){const bus=pv.bus!==t.bus&&pv.dir===t.dir;g+='<path d="'+line(s0,s1,t.u0)+'" fill="none" stroke="'+(bus?C.yel:'#fff')+'" stroke-width="'+(bus?1.6:1.2)+'"'+(bus?'':' stroke-dasharray="'+f1(3*k)+' '+f1(4*k)+'"')+'/>';}});
      /* parked cars and one bus in its lane, so the strips explain themselves */
      for(const t of q.st){const m=(t.u0+t.u1)/2,sd=m>0?1:-1;if(t.k==='park')for(let x=Math.ceil(s0/5.7)*5.7+2.8;x<s1-2;x+=5.7){if((Math.round(x*7)%9)<1||WSTREET.inCut(W,sd,x,3.2)||W.zebra.some(o=>Math.abs(o.s-x)<7)||W.stops.some(o=>o.side===sd&&Math.abs(o.s-x)<10))continue;const c=P(x,m),n=P(x+1,m),an=Math.atan2(n[1]-c[1],n[0]-c[0])*180/Math.PI;g+='<rect x="'+f1(-2.1*k)+'" y="'+f1(-0.85*k)+'" width="'+f1(4.2*k)+'" height="'+f1(1.7*k)+'" rx="'+f1(0.5*k)+'" fill="#8d8a84" transform="translate('+pt(c)+') rotate('+f1(an)+')"/>';}
        if(t.k==='bike'||t.k==='lane'&&t.bus){for(let x=s0+18;x<s1-8;x+=t.k==='bike'?46:70){const c=P(x,m),sz=t.k==='bike'?Math.min(16,(t.u1-t.u0)*k*1.1):Math.min(34,11*k);g+='<use href="#'+(t.k==='bike'?'bk':'bus')+'" x="'+f1(c[0]-sz/2)+'" y="'+f1(c[1]-sz*(t.k==='bike'?0.31:0.22))+'" width="'+f1(sz)+'" height="'+f1(sz*(t.k==='bike'?0.625:0.444))+'"/>';}}}}
    /* crossings, only where there is a signal */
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
    g+='<g transform="translate(16 '+(h/2)+')"><circle r="11" fill="#fff" stroke="#dad7cf"/><path d="M0 -8 4 5 0 2.4 -4 5Z" fill="#121212" transform="rotate('+f1(na)+')"><title>צפון</title></path></g>';
    g+='<g transform="translate(10 '+(h-10)+')"><rect x="-4" y="-16" width="'+f1(m20+8)+'" height="21" fill="#fff" opacity=".85"/><path d="M0 0H'+f1(m20)+'M0 -3V3M'+f1(m20)+' -3V3" stroke="#44423d" fill="none"/><text x="'+f1(m20/2)+'" y="-5" font-size="12" text-anchor="middle" fill="#44423d" style="direction:rtl">20 מ׳</text></g>';
    g+='<g id="wk-you" style="display:none"><path d="M0 0 50 -29A58 58 0 0 1 50 29Z" fill="#121212" opacity=".2"/><circle r="7" fill="#121212" stroke="#fff" stroke-width="2.5"/></g>';
    return{svg:'<svg class="wk-plan" viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+esc('הבלוק '+b.b.where+' במבט מלמעלה. לחיצה מעבירה לנקודה')+'" style="direction:ltr">'+ILL_DEFS+'<rect width="'+w+'" height="'+h+'" fill="'+C.paper+'"/>'+g+'</svg>',
      /* a point of the drawing back to a place along the street */
      sAt:(px,py)=>{let bs=b.s0,bd=1e9;for(let s=a;s<=z;s+=2){const c=P(s,0),d=Math.abs(c[0]-px)+Math.abs(c[1]-py)*0.1;if(d<bd){bd=d;bs=s;}}return bs;},
      you:(x,y,hx,hy)=>{const c=T(x,y),e=T(x+hx,y+hy);return 'translate('+pt(c)+') rotate('+f1(Math.atan2(e[1]-c[1],e[0]-c[0])*180/Math.PI)+')';}};}
  return {draw};})();
/* the eye-level view over the map area. The 3D engine is its own file, loaded the first time someone goes down to the street */
const WSTAGE=(()=>{let view=null,box=null,W=null,r=null,loading=null,onMove=null,tk=0;
  const ok=()=>{if(ok.v==null){try{const c=document.createElement('canvas');ok.v=!!(window.WebGL2RenderingContext&&c.getContext('webgl2'));}catch(e){ok.v=false;}}return ok.v;};
  const calm=()=>!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  const load=()=>loading||(loading=new Promise((res,rej)=>{if(window.STREET3D)return res();const s=document.createElement('script');s.src='street3d.js';s.onload=()=>res();s.onerror=()=>{loading=null;rej(new Error('street3d'));};document.body.appendChild(s);}));
  const TIP='מהנתונים: קווי הבניינים ומספר הקומות, רוחב הרחוב, שבילי אופניים, נת״צ, חניה, עצים וגודל הצמרת, תחנות, רמזורים, עסקים פתוחים ושמות. משוער: מספר הנתיבים, לפי סוג הרחוב. להמחשה בלבד: מראה החזיתות, עמודי התאורה, המכוניות והאנשים. רוחב הכביש בחצייה: לפי מספר הנתיבים (OpenStreetMap, או אומדן), בהליכה של 1.2 מ׳ בשנייה. קצב המכוניות: הכמות היומית מחולקת על פני 06:00–22:00. אין נתון פתוח על זמני הרמזורים. כמות התנועה לפי כלי רכב ביום ואוטובוסים בשעה, וכמות ההולכים לפי העסקים הפתוחים. השמש עומדת במקום שבו היא נמצאת מעל תל אביב ב-21 ביוני, בשעה שבחרתם.';
  const IC={play:'<path d="M4 2.5v11l9-5.5z" fill="currentColor"/>',pause:'<path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" fill="currentColor"/>',walk:'<g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="8.6" cy="2.6" r="1.3" fill="currentColor" stroke="none"/><path d="M8.4 5.4 7.6 9.6l2.4 2 .6 3M7.6 9.6 5.4 14.4M8.4 5.6 5.6 7v2.2M8.6 5.8l2 2.2h1.8"/></g>',bike:'<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="3.6" cy="10.6" r="2.7"/><circle cx="12.4" cy="10.6" r="2.7"/><path d="M3.6 10.6 6.4 5.6h4.4l1.6 5M6.4 5.6l1.8 5 2.6-5M5.4 4.4h2M10.8 5.6l-.6-2h1.8"/></g>',side:'<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2 5h11M10 2.2 13 5l-3 2.8M14 11H3M6 8.2 3 11l3 2.8"/></g>',turn:'<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 14V6.5a3.5 3.5 0 0 1 7 0V10M9.5 7.6 12 10.2l2.5-2.6"/></g>',back:'<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M1.8 3.6 6 2l4 1.6L14.2 2v10.4L10 14l-4-1.6L1.8 14zM6 2v10.4M10 3.6V14"/></g>'};
  const ic=k=>'<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">'+IC[k]+'</svg>';
  function build(){if(box)return;box=document.createElement('div');box.className='w3';box.id='w3';box.innerHTML='<div class="w3-c"></div><p class="w3-load" role="status">יורדים לרחוב…</p>'+
      '<button type="button" class="w3-back" id="w3-back">'+ic('back')+'<span>חזרה למפה</span></button>'+
      '<div class="w3-bar" role="toolbar" aria-label="הליכה ברחוב"><button type="button" class="w3-play" id="w3-play" data-tip="רווח עוצר וממשיך, ↑ ↓ מתקדמות ונסוגות, ← → עוברות בלוק. גרירה מסתכלת סביב">'+ic('pause')+'<span></span></button>'+
      '<div class="seg2" role="group" aria-label="איך מתקדמים"><button type="button" data-m="walk">'+ic('walk')+'<span>הליכה</span></button><button type="button" data-m="ride">'+ic('bike')+'<span>רכיבה</span></button></div>'+
      '<button type="button" id="w3-turn" aria-label="להסתובב" data-tip="להסתובב וללכת לכיוון השני">'+ic('turn')+'</button><button type="button" id="w3-side" aria-label="לצד השני" data-tip="מעבר למדרכה שממול">'+ic('side')+'</button><button type="button" id="w3-rate" aria-pressed="false" data-tip="הקצב: אמיתי, פי שלושה או פי שמונה">×1</button></div>'+
      '<label class="w3-time" data-tip="השעה ביום, ב-21 ביוני: השמש והצל זזים לפיה"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="4"/><path d="M10 1.5v2.4M10 16.1v2.4M1.5 10h2.4M16.1 10h2.4M4 4l1.7 1.7M14.3 14.3 16 16M4 16l1.7-1.7M14.3 5.7 16 4"/></svg><input type="range" id="w3-h" min="6" max="22" step="0.25" aria-label="השעה ביום"><output class="num"></output></label>'+
      '<button type="button" class="w3-q" data-tip="'+esc(TIP)+'" aria-label="מה אמיתי כאן ומה להמחשה">?</button><p class="w3-cap"><span></span></p>';
    mapEl.insertBefore(box,drawerEl);
    box.querySelector('#w3-back').onclick=()=>setDrawer(false);box.querySelector('#w3-play').onclick=()=>toggle();box.querySelectorAll('.seg2 button').forEach(b=>b.onclick=()=>mode(b.dataset.m));
    box.querySelector('#w3-side').onclick=()=>{st.side=next();view&&view.side(st.side);say();};box.querySelector('#w3-turn').onclick=()=>turnBack();box.querySelector('#w3-rate').onclick=()=>{st.rate={1:3,3:8,8:1}[st.rate]||1;view&&view.rate(st.rate);say();};
    box.querySelector('#w3-h').oninput=e=>{st.hour=+e.target.value;view&&view.hour(st.hour);clock();};clock();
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
  function say(){if(!box)return;const p=box.querySelector('#w3-play'),v=st.mode==='ride'?['לרכוב','עצירה']:['ללכת','עצירה'];p.innerHTML=ic(st.play?'pause':'play')+'<span>'+v[st.play?1:0]+'</span>';box.querySelectorAll('.seg2 button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.m===st.mode)));
    box.querySelector('#w3-side').hidden=st.mode==='ride';const rt=box.querySelector('#w3-rate');rt.setAttribute('aria-pressed',String(st.rate>1));rt.textContent='×'+st.rate;rt.setAttribute('aria-label','קצב פי '+st.rate);}
  /* turn around: the other way along the street, on the sidewalk that is now on the right */
  /* riding: does the way you face run with the traffic here. Measured every few metres */
  let wayK='',wayV=1;function flow(s,dir){if(!W||!r)return 1;const k=r.name+'|'+Math.round(s/6)+'|'+dir+'|'+S.future;if(k!==wayK){wayK=k;const P=W.pos(clamp(s,0,W.len),0);wayV=rideWay(r.edges,P[0],P[1],P[2]*dir,P[3]*dir);}return wayV;}
  function turnBack(){if(!view)return;st.dir=-(st.dir||1);view.dir(st.dir);if(st.side!==0){st.side=-st.side;view.side(st.side);}if(!st.play)toggle(true);say();}
  function toggle(b){if(!view)return;st.play=b==null?!st.play:b;view.play(st.play);say();}
  /* getting on the bike turns you to the way the traffic runs, when only that way is open */
  function mode(m){st.mode=m;if(view){view.mode(m);if(m==='ride'){const s=view.state().s;if(flow(s,st.dir)<0&&flow(s,-st.dir)>0)turnBack();}if(!st.play)toggle(true);}say();cap(null);}
  let capT='',hint=0;function cap(q){const el=box&&box.querySelector('.w3-cap span');if(!el)return;if(q&&!hint)hint=performance.now()+9000;const t=st.mode==='ride'&&q&&flow(q.s,st.dir)<0?'נגד כיוון הנסיעה':q&&performance.now()<hint?'גררו כדי להסתכל סביב':q&&q.el>=2&&q.trod>=60?'בשעה '+hh(st.hour)+', '+Math.round(q.shade/q.trod*100)+'% מהדרך עד כאן בצל':st.mode==='ride'&&q&&q.path===false?'רכיבה על הכביש, אין כאן שביל':'';if(t!==capT){capT=t;el.textContent=t;el.parentNode.hidden=!t;}}
  /* o: street, place along it, called with the position on every frame */
  async function open(o){build();const my=++tk;onMove=o.onMove;st.mode=o.mode||'walk';r=o.r;W=WSTREET.build(r);st.dir=o.dir||1;st.side=W.med?0:st.dir;if(!STROLL.going)st.rate=1;st.play=false;thenF=null;drop();EYE.extAttach(box,r,W,st.mode);STROLL.start(box,r,st.mode);box.classList.add('on');box.classList.toggle('live',!!snapEl);mapEl.classList.add('street');fit();say();cap(null);
    try{await load();}catch(e){if(my===tk)fail();return;}if(my!==tk)return;
    /* let the drawer settle, so the first picture has its final size */
    await new Promise(q=>setTimeout(q,calm()?0:320));if(my!==tk)return;fit();mount(o.s||0,o.enter!==false&&!calm());}
  function mount(s,enter){const c=document.createElement('canvas');c.tabIndex=0;c.setAttribute('role','img');c.setAttribute('aria-label','הרחוב '+r.name+' בתלת-ממד, מגובה העיניים. גרירה מסתכלת סביב');box.querySelector('.w3-c').replaceChildren(c);
    fresh=true;try{view=STREET3D.mount(c,W,WSTREET,{s,mode:st.mode,side:st.side,enter,hour:st.hour,mobile:isMobile(),fromH:150,onMove:q=>{if(fresh){fresh=false;box.classList.add('live');unsnap();}cap(q);EYE.extMove(q);STROLL.move(q);onMove&&onMove(q);if(thenF){const f=thenF;thenF=null;const v0=view;snap();f();if(view===v0)unsnap();}},onEnd:()=>{st.play=false;then(()=>{if(!STROLL.end())say();});},onLost:lost});}catch(e){fail();return;}
    view.rate(st.rate);if(st.dir<0)view.dir(-1);if(!calm()){st.play=true;view.play(true);}say();}
  function lost(){close();if(drawerOpen())WALK.render();}
  /* no engine here: from now on the drawer shows the section at eye level instead */
  function fail(){ok.v=false;lost();}
  function drop(){if(view){view.dispose();view=null;}if(box)box.querySelector('.w3-c').replaceChildren();}
  function close(){tk++;thenF=null;drop();EYE.extDetach();STROLL.stop();W=r=null;onMove=null;if(box)box.classList.remove('on','live');mapEl.classList.remove('street');dirty=true;}
  /* the same place after the year or the street record changed */
  function refresh(){if(!r)return;const n=WSTREET.build(r);if(n===W||!view)return;const s=view.state(),p=s.play;W=n;drop();EYE.extAttach(box,r,W,st.mode);mount(s.s,false);if(!p)toggle(false);}
  function goto(s){if(!view)return;const d=Math.abs(s-view.state().s);if(d<150){view.goto(s);return;}const c=box.querySelector('.w3-c');c.classList.add('cut');setTimeout(()=>{if(view)view.goto(s,true);c.classList.remove('cut');},calm()?0:190);}
  return {open,close,goto,toggle,refresh,ok,then,flow:(W_,r_,s,d)=>{const P=W_.pos(clamp(s,0,W_.len),0);return rideWay(r_.edges,P[0],P[1],P[2]*d,P[3]*d);},get dir(){return st.dir;},get on(){return !!(box&&box.classList.contains('on'));},get view(){return view;},get r(){return r;},key:k=>view&&view.key(k),get mode(){return st.mode;}};})();
/* walk-view: end */
/* walk: a street block by block, as someone walking it meets it (spec section 30). The drawer under the map shows the section of
   the block, a line on what is here and what changed since the last block, and the whole street as a ribbon of blocks.
   Arrows, the keyboard and the mouse wheel step along it; the map follows */
const WALK=(()=>{let cur=null,lastWheel=0;
  const m=v=>nice(v)+' מ׳';
  const veh=v=>v>=1000?'כ-'+nice(v):'פחות מאלף';
  function ensure(){const r=S.prof;if(!r)return null;if(!cur||cur.r!==r)cur={r,B:SEC.blocks(r),i:0};return cur;}
  /* what is at the end of a block: a signal, a junction or nothing, at the next named street */
  function endOf(r,b,next){if(!next)return '';const xs=NARR.crossings(r);let x=null,bd=1e9;for(const q of xs){const d=Math.abs(q[0]-b.b);if(d<bd){bd=d;x=q;}}if(!x||bd>40)return '';
    const n=x[2],px=NXY[2*n],py=NXY[2*n+1];let sig=false;for(let k=0;k<SIG.length/2;k++)if(Math.abs(SIG[2*k]-px)<35&&Math.abs(SIG[2*k+1]-py)<35&&Math.hypot(SIG[2*k]-px,SIG[2*k+1]-py)<=30){sig=true;break;}
    return{name:x[1],sig};}
  /* the line for one block: what changed since the last one, then what is here, in the order a walker would notice it */
  function story(r,i){const B=cur.B,b=B[i],M=SEC.model(r,b),F=M.F,P=i>0?SEC.model(r,B[i-1]):null,PF=P&&P.F;const ch=[],here=[];
    if(P){if(M.ped&&!P.ped)ch.push('הרחוב נסגר לרכב');else if(!M.ped&&P.ped)ch.push('המכוניות חוזרות לרחוב');
      if(M.rail&&!P.rail)ch.push('הרק״ל עולה לרחוב ותופסת את אמצעו');else if(!M.rail&&P.rail)ch.push('הרק״ל יורדת מהרחוב');
      if(M.blvd&&!P.blvd)ch.push('הרחוב נפתח לשדרה, עם שביל הליכה באמצע');else if(!M.blvd&&P.blvd)ch.push('השדרה נגמרת');
      if(M.bike&&!P.bike)ch.push('מתחיל שביל אופניים'+(M.bike.road?' בגובה הכביש':' על המדרכה'));else if(!M.bike&&P.bike)ch.push('השביל נגמר, ורוכבי האופניים עוברים לכביש');
      if(M.lane&&!P.lane)ch.push('נתיב שמור לאוטובוסים מתחיל');else if(!M.lane&&P.lane&&M.bus>=6)ch.push('הנת״צ נגמר, והאוטובוסים נכנסים לפקק');
      if(M.ow&&!P.ow)ch.push('הרחוב הופך לחד-סטרי');else if(!M.ow&&P.ow&&!M.ped)ch.push('הרחוב חוזר להיות דו-סטרי');
      if(M.corr&&P.corr&&M.corr-P.corr>=10)ch.push('הרחוב מתרחב: '+M.corr+' מ׳ בין החזיתות, במקום '+P.corr);else if(M.corr&&P.corr&&P.corr-M.corr>=10)ch.push('הרחוב נצר: '+M.corr+' מ׳ בין החזיתות, במקום '+P.corr);
      if(F.shade-PF.shade>=25)ch.push('נכנסים לצל: '+Math.round(F.shade)+'% מהמדרכות בצל עצים');else if(PF.shade-F.shade>=25)ch.push('הצל נגמר: '+(F.shade<1?'אין עץ שמצל על המדרכה':'רק '+Math.round(F.shade)+'% מהמדרכות בצל'));
      if(F.act-PF.act>=5)ch.push('מתחילות חנויות: '+Math.round(F.act)+' עסקים פתוחים בכל 100 מ׳');else if(PF.act-F.act>=5&&F.act<2)ch.push('החנויות נגמרות');
      if(F.db-PF.db>=4)ch.push('הרעש עולה');else if(PF.db-F.db>=4)ch.push('נהיה שקט יותר');
      if(M.park!==P.park&&M.psrc>0&&!M.ped){if(M.park>P.park)ch.push(M.park===2?'חונים משני הצדדים':'מתחילה חניה ברחוב');else ch.push(M.park===0?'אין כאן חניה ברחוב':'החניה רק בצד אחד');}}
    if(M.ped)here.push(F.act>=8?Math.round(F.act)+' עסקים פתוחים לרחוב בכל 100 מ׳, ואין מכוניות':'אין כאן מכוניות');
    else{if(!PF||Math.abs(F.veh-PF.veh)>Math.max(2000,PF.veh*0.3))here.push(veh(F.veh)+' כלי רכב ביום');
      const fl=Math.max(M.fl['-1'],M.fl['1']);if(i===0&&fl)here.push('בניינים של '+(M.fl['-1']&&M.fl['1']&&M.fl['-1']!==M.fl['1']?Math.min(M.fl['-1'],M.fl['1'])+'–'+fl:fl)+' קומות'+(M.fl['-1']&&M.fl['1']?' משני הצדדים':' בצד אחד'));
      if(i===0&&F.shade>=50)here.push(Math.round(F.shade)+'% מהמדרכות בצל עצים');else if(i===0&&F.shade<15)here.push('כמעט בלי צל');
      if(i===0&&F.act>=8)here.push(Math.round(F.act)+' עסקים פתוחים בכל 100 מ׳');
      if(M.bus>=20&&(!P||Math.abs(M.bus-P.bus)>=10))here.push(M.bus+' אוטובוסים בשעת שיא לכל כיוון'+(M.lane?', בנת״צ':''));}
    const next=i+1<cur.B.length?cur.B[i+1]:null;const en=endOf(r,b,next);let end='';
    if(en&&!M.ped&&(F.main>0.5||F.blvd>0.5||F.veh>=8000))end=en.sig?['ב'+en.name+' יש רמזור לחצות.','רמזור ב'+en.name+'.','אפשר לחצות ברמזור ב'+en.name+'.'][i%3]:'ב'+en.name+' אין רמזור'+(F.veh>=15000?', ולחצות כאן פירושו לעבור '+(M.corr?M.corr+' מ׳ ':'')+'מול '+veh(F.veh)+' כלי רכב ביום.':'.');
    if(!ch.length&&!here.length&&i>0)here.push(['הבלוק דומה לקודם','אותו רחוב, בלי שינוי של ממש','עוד בלוק באותו אופי'][i%3]);
    const s=(ch.length?ch.slice(0,3).join('. ')+'. ':'')+(here.length?here.slice(0,2).join(', ')+'. ':'')+end;return s.replace(/\.\./g,'.').trim();}
  function factsLine(M){const F=M.F;const p=[m(Math.round(M.len))];if(!M.ped)p.push(veh(F.veh)+' כלי רכב ביום');p.push(LRI(Math.round(F.db)+' dB'));p.push('צל '+Math.round(F.shade)+'%');p.push(Math.round(F.act)+' עסקים ל-100 מ׳');return p.join(' · ');}
  /* the ribbon: the whole street as blocks in the colour of the score, the start on the right like the drawing above */
  function ribbon(r,w){const B=cur.B,L=r.len,h=46,pad=10,k=(w-2*pad)/L;let s='<svg class="wk-rib" viewBox="0 0 '+w+' '+h+'" style="direction:ltr" role="group" aria-label="הבלוקים לאורך הרחוב">';
    B.forEach((b,i)=>{const sc=meanN(b.ed,e=>LS[S.lens||'score'][e]);const x1=w-pad-b.a*k,x0=w-pad-b.b*k;const on=i===cur.i;
      s+='<rect data-i="'+i+'" x="'+(x0+0.5).toFixed(1)+'" y="'+(on?6:10)+'" width="'+Math.max(2,x1-x0-1).toFixed(1)+'" height="'+(on?22:14)+'" fill="'+(sc===sc?colRG(sc):MUTED)+'" stroke="'+(on?'#121212':'none')+'" stroke-width="2" style="cursor:pointer"><title>'+esc(b.where)+'</title></rect>';});
    const ends=r.dir==='ns'?['דרום','צפון']:['מערב','מזרח'];
    s+='<text x="'+(w-pad)+'" y="'+(h-4)+'" font-size="12" fill="#77746c" text-anchor="end">'+ends[0]+'</text><text x="'+pad+'" y="'+(h-4)+'" font-size="12" fill="#77746c" text-anchor="start">'+ends[1]+'</text>';
    const b=B[cur.i];s+='<text x="'+Math.min(w-84,Math.max(84,w-pad-(b.a+b.b)/2*k))+'" y="'+(h-4)+'" font-size="12" font-weight="700" fill="#121212" text-anchor="middle" style="direction:rtl">'+(cur.i+1)+' מתוך '+B.length+'</text>';
    s+='<g id="wk-rx" data-w="'+w+'" style="display:none"><path d="M0 8 -5 0H5Z" fill="#121212"/><path d="M0 6V29" stroke="#121212" stroke-width="2"/></g>';return s+'</svg>';}
  const seg=()=>'<div class="seg2" role="group" aria-label="סוג התצוגה"><button data-v="chart" aria-pressed="false" data-tip="כל נתון בשורה משלו, לאורך הרחוב">גרפים</button><button data-v="ill" aria-pressed="false" data-tip="מבט מלמעלה על הרחוב כולו">איור</button><button data-v="walk" aria-pressed="true" data-tip="הליכה או רכיבה ברחוב, מגובה העיניים">הליכה</button></div>';
  /* the drawer under the street: the ribbon of the whole street, and the block you are in from above with what there is to say about it.
     Without WebGL there is no street view, and the drawer keeps the section at eye level */
  let small=false;
  function render(){const c=ensure();if(!c)return;const r=c.r,b=c.B[c.i],M=SEC.model(r,b);const w=Math.max(320,mapEl.clientWidth);const mob=w<700,eye=WSTAGE.ok();
    const txt=story(r,c.i),n=c.B.length;if(eye){c.W=WSTREET.build(r);WSTAGE.refresh();}drawerEl.classList.toggle('wk-on',eye);drawerEl.classList.toggle('wk-min',eye&&small);
    const mh=mapEl.clientHeight,secW=mob?w-24:eye?Math.min(1040,Math.round(w*0.62)):Math.min(760,Math.round(w*0.58)),secH=eye?(mob?132:clamp(Math.round(mh*0.2),128,200)):(mob?200:236);
    c.plan=eye&&!small?WPLAN.draw(c.W,c.i,secW,secH):null;const rw=eye?w-24-(mob?104:224):w-24;
    const prev='<button type="button" class="go" id="wk-prev"'+(c.i===0?' disabled':'')+' aria-label="הבלוק הקודם">→'+(eye&&mob?'':' הקודם')+'</button>',nxt='<button type="button" class="go" id="wk-next"'+(c.i===n-1?' disabled':'')+' aria-label="הבלוק הבא">'+(eye&&mob?'':'הבא ')+'←</button>';
    const head='<h5>'+esc(b.where)+(b.of>1?' <small>חלק '+b.part+' מתוך '+b.of+'</small>':'')+'</h5>'+(eye&&WSTAGE.on?'<ol class="wk-story" aria-label="הסיפור עד כאן">'+STROLL.html()+'</ol>':'')+'<p class="wk-s">'+mlHTML(txt)+'</p>'+(eye?'':'<p class="wk-f">'+factsLine(M)+'</p>');
    drawerEl.innerHTML='<div class="dh"><div><h4>'+esc(r.name)+'</h4><small>'+(eye?'הבלוק הנוכחי במבט מלמעלה':'הליכה לאורך הרחוב, בלוק אחרי בלוק')+(S.future?' · <b class="futtag">2031</b>':'')+'</small></div><div class="wk-hb">'+(eye&&!WSTAGE.on?'<button type="button" class="go wk-in" id="wk-in">חזרה לרחוב</button>':'')+seg()+(eye?'<button type="button" class="x wk-fold" id="wk-fold" aria-expanded="'+!small+'" aria-label="'+(small?'הצגת הבלוק מלמעלה':'הסתרת הבלוק מלמעלה')+'" data-tip="'+(small?'הצגת הבלוק מלמעלה':'יותר מקום לרחוב')+'"><svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="'+(small?'M2 8l4-4 4 4':'M2 4l4 4 4-4')+'" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button>':'')+'<button class="x" id="d-x" aria-label="סגירת הפרופיל">×</button></div></div>'+
      '<div class="wk">'+(eye?'<div class="wk-row">'+prev+ribbon(r,rw)+nxt+'</div>':ribbon(r,rw))+(eye&&small?'':'<div class="wk-main" style="'+(eye?'--ph:'+secH+'px':'')+'"><div class="wk-sec"'+(eye?'':' data-tip="'+esc(SEC.tip(M))+'"')+'>'+(eye?c.plan.svg:SEC.draw(M,{w:secW,h:secH,label:'חתך הרחוב '+b.where}))+'</div>'+
      '<div class="wk-txt">'+head+(eye&&WSTAGE.on?EYE.panel(r,b):'')+(eye?'':'<div class="wk-nav">'+prev+nxt+'</div><p class="wk-h">חיצים במקלדת או גלילה מעל החתך זזים בלוק.</p>')+'</div></div>')+'</div>';
    $('#d-x').onclick=()=>setDrawer(false);drawerEl.querySelectorAll('.seg2 button').forEach(q=>q.onclick=()=>{if(q.dataset.v==='walk'){if(eye&&!WSTAGE.on)enter();return;}S.dview=q.dataset.v;renderDrawer();});
    $('#wk-prev').onclick=()=>go(c.i-1);$('#wk-next').onclick=()=>go(c.i+1);drawerEl.querySelectorAll('.wk-rib [data-i]').forEach(q=>q.onclick=()=>go(+q.dataset.i));
    if(eye){$('#wk-fold').onclick=()=>{small=!small;render();};const bi=$('#wk-in');if(bi)bi.onclick=()=>enter();const sv=drawerEl.querySelector('.wk-plan');if(sv)sv.addEventListener('click',ev=>{const R=sv.getBoundingClientRect(),k=secW/R.width,s=c.plan.sAt((ev.clientX-R.left)*k,(ev.clientY-R.top)*k);if(WSTAGE.view)WSTAGE.goto(s);else{c.at=null;enter(s);}});if(c.at)mark(c.at);if(WSTAGE.on)EYE.bindPanel(drawerEl);}
    else{const sec=drawerEl.querySelector('.wk-main');sec.addEventListener('wheel',ev=>{if(Math.abs(ev.deltaY)<8)return;ev.preventDefault();const t=performance.now();if(t-lastWheel<420)return;lastWheel=t;go(c.i+(ev.deltaY>0?1:-1));},{passive:false});}
    S.cursor=null;dirty=true;}
  /* where you stand: on the plan with the direction of the look, and on the ribbon */
  function mark(q){const c=cur;if(!c||!c.W)return;const y=document.getElementById('wk-you');if(y&&c.plan){y.style.display='';y.setAttribute('transform',c.plan.you(q.x,q.y,q.hx,q.hy));}const m=document.getElementById('wk-rx');if(m){m.style.display='';m.setAttribute('transform','translate('+(+m.dataset.w-10-c.W.at(c.W.CH,q.s)*(+m.dataset.w-20)/c.r.len).toFixed(1)+' 0)');}}
  function moved(q){const c=cur;if(!c||!c.W)return;c.at=q;const i=c.W.blockAt(q.s).i;if(i!==c.i){c.i=i;render();}else mark(q);}
  /* p: a turn from another street, the point where it starts and the way it heads */
  function enter(s,p){const c=ensure();if(!c)return;if(!WSTAGE.ok()){render();return;}c.W=WSTREET.build(c.r);if(S.mlHi)S.mlHi=null;let at=s!=null?s:c.at?c.at.s:c.W.blocks[c.i].s0+6,dir=1;
    if(p){const q=c.W.proj(p.x,p.y,80);if(q)at=clamp(q[0],3,c.W.len-3);const P=c.W.pos(at,0);dir=p.tx!=null?((c.W.proj(p.tx,p.ty,90)||[at])[0]>=at?1:-1):P[2]*p.dx+P[3]*p.dy>=0?1:-1;}
    const md=p&&p.mode?p.mode:S.lens==='bike'||S.mode==='bike'?'ride':'walk';
    /* a ride starts with the traffic: on a street that runs the other way, from the far end of it (or of the block that was picked) */
    if(!p&&md==='ride'&&WSTAGE.flow(c.W,c.r,at,1)<0&&WSTAGE.flow(c.W,c.r,at,-1)>0){dir=-1;if(s==null&&!c.at){const b=c.W.blocks[c.i+1];at=c.i&&b?b.s0-4:c.W.len-6;}}c.at=null;
    WSTAGE.open({r:c.r,s:at,dir,enter:!p||!!p.fly,mode:md,onMove:moved});render();}
  /* off the street and back to the map: when the drawer closes, when another tab opens, or when a link in the text points at the map */
  function leave(){if(WSTAGE.on){WSTAGE.close();frame();}drawerEl.classList.remove('wk-on','wk-min');S.dview='ill';}
  function aside(){if(!WSTAGE.on)return;WSTAGE.close();render();}
  function frame(fly){const c=cur;if(!c)return;const b=c.B[c.i];let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const e of b.ed){x0=Math.min(x0,EMX[e]);x1=Math.max(x1,EMX[e]);y0=Math.min(y0,EMY[e]);y1=Math.max(y1,EMY[e]);}
    const t=fitBB([x0-140,y0-140,x1+140,y1+140],30);if(fly!==false)flyTo(t.cx,t.cy,clamp(t.s,0.9,2.4),450);}
  function go(i){const c=ensure();if(!c)return;i=clamp(i,0,c.B.length-1);if(WSTAGE.view){WSTAGE.goto(c.W.blocks[i].s0+(i?3:6));return;}if(i===c.i&&drawerEl.querySelector('.wk'))return;c.i=i;c.at=null;render();frame();}
  function open(r,i,p){S.dview='walk';cur={r,B:SEC.blocks(r),i:i||0};/* a low window keeps its height for the street; the plan is one press away */small=isMobile()||mapEl.clientHeight<480;setDrawer(true);frame();if(WSTAGE.ok()){enter(null,p);/* on a phone the street gets the screen: the page scrolls to the map */if(isMobile()&&!p&&mapEl.scrollIntoView)mapEl.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}}
  document.addEventListener('keydown',ev=>{if(S.dview!=='walk'||!drawerOpen()||!cur)return;const t=ev.target;if(t&&(t.tagName==='INPUT'||t.tagName==='TEXTAREA'))return;
    if(ev.key==='ArrowLeft'){ev.preventDefault();go(cur.i+1);}else if(ev.key==='ArrowRight'){ev.preventDefault();go(cur.i-1);}
    else if(WSTAGE.view&&(ev.key==='ArrowUp'||ev.key==='ArrowDown')){ev.preventDefault();WSTAGE.key(ev.key==='ArrowUp'?1:-1);}
    else if(WSTAGE.view&&ev.key===' '&&!(t&&(t.tagName==='BUTTON'||t.getAttribute&&t.getAttribute('role')==='button'))){ev.preventDefault();WSTAGE.toggle();}});
  document.addEventListener('keyup',ev=>{if(WSTAGE.view&&(ev.key==='ArrowUp'||ev.key==='ArrowDown'))WSTAGE.key(0);});
  addEventListener('blur',()=>{if(WSTAGE.view)WSTAGE.key(0);});
  let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(S.dview==='walk'&&drawerOpen()&&cur)render();},180);});
  /* the street card offers the walk under the illustration */
  new MutationObserver(()=>{const card=document.getElementById('card');if(!(S.ent&&S.ent.t==='road'&&S.prof))return;if(card.querySelector('.wk-open'))return;const th=card.querySelector('.illthumb');if(!th)return;
    const b=document.createElement('button');b.type='button';b.className='wk-open';b.innerHTML=(S.lens==='bike'?'לרכוב לאורך הרחוב':'ללכת לאורך הרחוב')+' <span aria-hidden="true">←</span>';b.dataset.tip='ירידה לרחוב בתלת-ממד, מגובה העיניים. למטה אותו בלוק מלמעלה';b.onclick=()=>open(S.prof);th.after(b);}).observe(document.getElementById('card'),{childList:true});
  return {open,go,render,leave,aside,get cur(){return cur;},story};})();
/* the map while walking: the block you are in, outlined like a chosen segment */
function walkOverlay(c){if(S.dview!=='walk'||!drawerOpen()||!WALK.cur||WALK.cur.r!==S.prof)return;const b=WALK.cur.B[WALK.cur.i];if(!b)return;
  c.beginPath();for(const e of b.ed){const a=E[2*e],q=E[2*e+1];c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*q]),sy(NXY[2*q+1]));}
  c.strokeStyle='#121212';c.lineWidth=Math.max(9,V.s*18);c.stroke();c.strokeStyle='#fff';c.lineWidth=Math.max(4,V.s*8);c.stroke();
  const m=b.mid,at=WALK.cur.at,x=sx(at?at.x:EMX[m]),y=sy(at?at.y:EMY[m]);dot(c,x,y,7,'#d4220f','#fff',2.5);}
/* stories: four guided walks through the data, scrolled in the panel while the map follows (spec section 32). Every number is computed
   here from the same data that draws the map; a claim that rests on something else names its source, and an inference says so */
const STORY=(()=>{let on=null,io=null,act=-1,saved=null;
  /* a story borrows the lens and the year; leaving it gives them back */
  const restore=()=>{if(!saved)return;const s=saved;saved=null;if(!!s.fut!==!!S.future)setFuture(!!s.fut);if(s.lens!==S.lens){S.lens=s.lens;computeScore();recolor();updateLegend();if(typeof protoLensSync==='function')protoLensSync();}};
  const m=v=>nice(v)+' מ׳',km=v=>(v/1000).toFixed(1)+' ק״מ',veh=v=>'כ-'+nice(v);
  const road=n=>{const r=ROADS.find(q=>q.name===n);if(r)return r;const sid=SNAMES.indexOf(n);return sid>=0?streetProfile(sid):null;};
  const bbE=ed=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const e of ed){x0=Math.min(x0,EMX[e]);x1=Math.max(x1,EMX[e]);y0=Math.min(y0,EMY[e]);y1=Math.max(y1,EMY[e]);}return[x0,y0,x1,y1];};
  /* the neighbourhoods on each side of a street, by length: a point 90 m off each edge, left and right */
  function sides(r){const L={},R={};r.edges.forEach(e=>{const a=E[2*e],b=E[2*e+1];let dx=NXY[2*b]-NXY[2*a],dy=NXY[2*b+1]-NXY[2*a+1];const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;
      for(const[s,T] of [[1,L],[-1,R]]){const h=hoodAt(EMX[e]-s*dy*90,EMY[e]+s*dx*90);if(h)T[h.name]=(T[h.name]||0)+EW[e];}});
    const top=T=>Object.entries(T).sort((a,b)=>b[1]-a[1]).filter(q=>q[1]>150).map(q=>q[0]);return[top(L),top(R)];}
  const and=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' ו'+a[a.length-1];
  const secOf=(r,pick)=>{const B=SEC.blocks(r);const b=pick?pick(B):B[B.length>>1];return b?'<figure class="st-fig">'+SEC.draw(SEC.model(r,b),{w:330,h:190,compact:true,label:'חתך '+b.where})+'<figcaption>'+esc(r.name)+' '+esc(b.where)+', בגובה העיניים</figcaption></figure>':'';};
  const pctLen=(ed,f)=>Math.round(shareE(ed,f));
  /* ---------- the four stories ---------- */
  const LIB=[
  {id:'whole',kick:'העיר',title:'727 ק״מ של רחובות. כמה מהם באמת טובים?',dek:'שלוש בקשות פשוטות: צל, חיים, שקט. אחרי כל בקשה נשארים פחות.',build(){const all=CITY.all,D_=ARG.V_,C=ARG.c3city(),km_=ed=>sumE(ed,()=>1)/1000,T=km_(all),sh=C.ed[0],sl=C.edAll.concat(C.edM[2]),wh=C.edAll,bars=n=>{const R=[['כל הרחובות',T],['מוצלים',km_(sh)],['מוצלים וחיים',km_(sl)],['וגם שקטים',km_(wh)]].slice(0,n);return D_.bars(R.map((q,i)=>({l:q[0],v:q[1],c:i===n-1?colRG(0.95):'#c9c4b8'})),T,v=>Math.round(v)+' ק״מ');},p=x=>Math.round(x/T*100)+'%';
      const top=streetRank(wh,()=>1,200).sort((a,b)=>b.len-a.len).slice(0,5),edS=o=>wh.filter(e=>ES[e]===o.s),miss=[['צל',C.edM[0]],['עסקים',C.edM[1]],['שקט',C.edM[2]]].map(q=>[q[0],km_(q[1]),q[1]]).sort((a,b)=>b[1]-a[1]);
      const scene=(ed,col,w,o)=>()=>({layers:[{ed,col,w,ms:1500}],bb:FIT,wash:.76,...o});
      return[{t:'מתחילים מכולם',x:'בעיר יש **'+Math.round(T)+' ק״מ של רחובות**. נבקש מהם שלושה דברים בלבד, ונראה מי נשאר על המפה.',v:bars(1),s:{fut:0},m:()=>({layers:[{ed:all,col:'#77746c',w:.5,ms:1700}],bb:FIT,wash:.76})},
        {t:'בקשה ראשונה: צל',x:'לפחות חצי מהמדרכה בצל עצים. נשארו **'+Math.round(km_(sh))+' ק״מ**, '+p(km_(sh))+' מהעיר. ברחובות האהובים בישראל עצים וצל הם הדבר הראשון שאנשים מזכירים.',v:bars(2),s:{fut:0},m:scene(sh,'#5f9c4f',.7)},
        {t:'בקשה שנייה: שיהיה מה לעשות',x:'שישה עסקים פתוחים ומעלה, עד 100 מ׳. הרחובות השקטים והירוקים של הצפון ושל השכונות נעלמים, ונשארים **'+Math.round(km_(sl))+' ק״מ**.',v:bars(3),s:{fut:0},m:()=>({layers:[{ed:sl,col:'#121212',w:.9,ms:1500}],flow:[{ed:sl,kind:'walk',gap:26,v:26,max:26}],bb:FIT,wash:.76})},
        {t:'בקשה שלישית: שקט',x:'עד 60 dB על המדרכה, רעש שאפשר לדבר לידו. נשארו **'+Math.round(km_(wh))+' ק״מ**: '+p(km_(wh))+' מהרחובות.',v:bars(4),s:{fut:0},m:scene(wh,colRG(0.95),1.2)},
        {t:'הרחובות ששרדו',x:'הכי הרבה מטרים כאלה יש ב'+and(top.slice(0,4).map(o=>ML(protoDisp(o.s),{ed:edS(o)})))+'.',v:D_.bars(top.map(o=>({l:protoDisp(o.s),v:o.len,c:colRG(0.95)})),null,fmtM),s:{fut:0},m:()=>{const ed=[].concat(...top.map(edS));return{layers:[{ed:wh,col:'#a8a49a',w:.8},{ed,col:colRG(0.95),w:1.8,delay:400}],labels:top.map(o=>{const q=edS(o),e=q[q.length>>1];return{x:EMX[e],y:EMY[e],t:protoDisp(o.s)};}),bb:bbE(ed),wash:.5};}},
        {t:'מי עמדו במרחק בקשה אחת',x:'ל-'+Math.round(miss[0][1])+' ק״מ חסר רק **'+miss[0][0]+'**, ל-'+Math.round(miss[1][1])+' ק״מ רק '+miss[1][0]+', ול-'+Math.round(miss[2][1])+' ק״מ רק '+miss[2][0]+'. אלה הרחובות שהכי קל לתקן: צריך לשנות בהם דבר אחד.',v:D_.bars(miss.map((q,i)=>({l:'חסר רק '+q[0],v:q[1],c:['#121212','#77746c','#a8a49a'][i]})),null,v=>Math.round(v)+' ק״מ'),s:{fut:0},m:()=>({leg:miss.map((q,i)=>[['#121212','#77746c','#c9c4b8'][i],'חסר רק '+q[0]]).concat([[colRG(0.95),'הכול יחד']]),layers:miss.map((q,i)=>({ed:q[2],col:['#121212','#77746c','#c9c4b8'][i],w:.8,delay:i*350})).concat([{ed:wh,col:colRG(0.95),w:1,delay:1100}]),bb:FIT,wash:.76})}];}},
  {id:'links',kick:'אופניים',title:'המטרים הכי יקרים בעיר',dek:'קטעים קצרים בלי שביל, שבגללם קילומטרים שלמים עומדים לבד.',build(){const D_=ARG.V_,bk=Array.from(CITY.all).filter(e=>EBIKE[e]),nm=k=>goodName(k.n)?k.n:null,L=BCAND.map((k,i)=>({k,i})),T=L.slice(0,10),ln=T.reduce((a,o)=>a+o.k.len,0),gn=T.reduce((a,o)=>a+o.k.gain,0),N_=L.filter(o=>nm(o.k)).slice(0,3);if(N_.length<2)return null;
      return[{t:'רשת אחת, והרבה איים',x:'יש בעיר **'+Math.round(INT.bike_total_km)+' ק״מ של שבילים**, אבל רק '+Math.round(INT.bike_main_km)+' ק״מ מחוברים זה לזה. השאר מתחלק ל-'+(INT.bike_comps-1)+' קטעים נפרדים.',v:D_.bars([{l:'רשת אחת',v:INT.bike_main_km,c:'#121212'},{l:'איים',v:INT.bike_total_km-INT.bike_main_km,c:colRG(0.06)}],null,v=>Math.round(v)+' ק״מ'),s:{fut:0,lens:'bike'},m:()=>({...ARG.cityAll().find(o=>o.k==='net').m(),wash:.76})}]
        .concat(N_.map((o,j)=>{const k=o.k,ed=Array.from(k.ed),near=[];for(const e of bk)if(Math.hypot(EMX[e]-k.x,EMY[e]-k.y)<900)near.push(e);return{t:fmtM(k.len)+' ב'+k.n,x:'השלמה של **'+fmtM(k.len)+'** תחבר '+fmtM(k.gain)+' של שביל'+(k.main?' לרשת הגדולה':'')+'. '+(k.len<=30?'זו חציית צומת, וייתכן שהיא כבר מסומנת בשטח וחסרה בשכבה העירונית: שווה לבדוק.':'סביבה גרים '+nice(k.res)+' תושבים.'),v:D_.gap({t:fmtM(k.len),n:k.n}),s:{fut:0,lens:'bike'},go:{t:'להצעה: '+k.n,f:()=>bikeCandCard(o.i)},m:()=>({layers:[{ed:near,col:'#77746c',w:.8},{ed,col:colRG(0.05),w:2,delay:500}],flow:[{ed:near,kind:'bike',gap:50,v:58,max:10}],labels:[{x:k.x,y:k.y,t:fmtM(k.len),inv:1}],bb:[k.x-450,k.y-450,k.x+450,k.y+450],wash:.5})};}))
        .concat([{t:'כל העשר יחד',x:'**'+fmtM(ln)+' של שביל** יחברו עוד '+(gn/1000).toFixed(1)+' ק״מ. אלה עשר ההשלמות הראשונות בדירוג: כל אחת נבחרה לפי השביל שהיא מצרפת על כל מטר שנסלל.',v:D_.bars([{l:'סוללים',v:ln,c:colRG(0.05)},{l:'מתחבר',v:gn,c:colRG(0.95)}],null,fmtM),s:{fut:0,lens:'bike'},m:()=>({...ARG.cityAll().find(o=>o.k==='links').m(),wash:.76})}]);}},
  {id:'busrace',kick:'תחבורה ציבורית',title:'האוטובוס נגד האופניים',dek:'מה קורה למי שנוסעים בבוקר ברחובות העמוסים, ומה נתיב אחד משנה.',build(){if(!OB)return null;const D_=ARG.V_,A=ARG.cityAll(),bs=A.find(o=>o.k==='bus'),sp=A.find(o=>o.k==='speed');if(!bs||!sp)return null;const busy=Array.from(CITY.all).filter(e=>EBUSP[e]>=120),L=CAND.map((k,i)=>({k,i})).filter(o=>goodName(o.k.n)).sort((a,b)=>(b.k.run||0)-(a.k.run||0)).slice(0,3),k0=L[0]&&L[0].k;
      const R0=Math.round((1/OB.sum.ratio_nolane-1)*100),R1=Math.round((1/OB.sum.ratio_lane-1)*100);
      return[{t:'הרחובות שנושאים את העיר',x:'ב-'+Math.round(sumE(busy,()=>1)/1000)+' ק״מ של רחובות עוברים **60 אוטובוסים ומעלה** בשעת שיא. זה '+Math.round(sumE(busy,()=>1)/sumE(CITY.all,()=>1)*100)+'% מהרחובות בעיר.',v:D_.bus(60,false,14),s:{fut:0,lens:'transit'},m:()=>({layers:[{ed:busy,col:'#121212',w:1.1,ms:1500}],flow:[{ed:busy,kind:'bus',gap:90,v:44,max:22}],bb:FIT,wash:.76})},
        {t:sp.t,x:sp.p,v:sp.v,s:{fut:0,lens:'transit'},m:()=>({...sp.m(),wash:.76})},
        {t:'מה עושה נתיב',x:'הפקק של הבוקר מאריך את הנסיעה ב-**'+R0+'%** ברחובות בלי נת״צ, וב-'+R1+'% ברחובות עם נת״צ, לעומת הבוקר המוקדם. הנתיב לא מעלים את הפקק, אבל לוקח ממנו חלק.',v:D_.bars([{l:'בלי נת״צ',v:R0,c:colRG(0.06)},{l:'עם נת״צ',v:R1,c:colRG(0.9)}],null,v=>'+'+v+'%'),s:{fut:0,lens:'transit'},m:()=>({...bs.m(),wash:.76})}]
        .concat(k0?[{t:'איפה להתחיל: '+k0.n,x:'**'+k0.bph+' אוטובוסים בשעה** עוברים כאן בלי נת״צ, וכל אחד מאבד בפקק '+fmtSec(k0.dps)+'. '+(k0.touch?'השלמה כאן תאריך נת״צים קיימים לרצף של '+fmtM(k0.run)+'.':''),v:D_.bus(k0.bph,false,k0.vp),s:{fut:0,lens:'transit'},go:{t:'להצעה: נת״צ ב'+k0.n,f:()=>candCard(L[0].i)},m:()=>({layers:[{ed:busy,col:'#a8a49a',w:.7},{ed:Array.from(k0.ed),col:colRG(0.06),w:1.8,delay:400}],flow:[{ed:Array.from(k0.ed),kind:'bus',gap:44,v:36}],bb:bbE(Array.from(k0.ed)),wash:.5})}]:[]);}},
  {id:'levi',kick:'רחוב',title:'לוי אשכול: כביש באמצע שכונה',dek:'שביל אופניים טוב, אוטובוסים, ועדיין קשה לעבור מצד לצד.',build(){const r=road('לוי אשכול');if(!r)return null;const F=NARR.of(r),ed=Array.from(r.edges);const[sl,sr]=sides(r);
      const weak=ed.filter(e=>CF.xing[e]<0.3&&EPED[e]!==1);const fx=(FIX.onStreet(r),fixesFor(new Set(r.edges))).filter(f=>f.type==='crossing');
      const both=sl.filter(h=>sr.includes(h));
      return[{t:'הכביש',x:'לוי אשכול עובר '+km(r.len)+' בצפון העיר'+(both.length?', באמצע '+and(both.slice(0,2))+': אותן שכונות משני צדדיו':sl.length&&sr.length?', בין '+and(sl.slice(0,2))+' לבין '+and(sr.slice(0,2)):'')+'. עוברים בו '+veh(F.veh)+' כלי רכב ביום, ו-'+F.corr+' מ׳ מפרידים בין חזיתות הבניינים משני צדדיו.',v:ARG.V_.wall({a:(sl[0]||''),b:(sr[0]||''),road:r.name,n:Math.max(1,Math.round(r.len/Math.max(120,F.block||300))),veh:F.veh}),fl:'car',s:{fit:ed,hi:ed,lens:null}},
        {t:'מה עובד',x:'שביל אופניים '+(F.two>=F.bpath*0.6?'דו-כיווני ':'')+'עובר לאורך '+pctLen(ed,e=>EBK[e])+'% מהרחוב, ו-'+Math.round(F.bus)+' אוטובוסים לכל כיוון בשעת שיא. בעדשת האופניים הרחוב ירוק יחסית.',fl:'bike',s:{fit:ed,hi:ed,lens:'bike'}},
        {t:'החצייה',x:'בכ-'+pctLen(ed.filter(e=>EPED[e]!==1),e=>CF.xing[e]<0.3)+'% מהאורך קשה לחצות: רחוק, רחב ועמוס. '+(F.blockAt?NARR.where(r,F.blockAt[0],F.blockAt[1])+' יש '+m(F.block)+' בלי רמזור או צומת מלא, פי '+(F.block/200).toFixed(0)+' מהתקן לכביש ראשי.':'')+' זה מה שמוריד את הציון של הרחוב כולו.',s:{fit:weak.length?weak:ed,hi:weak,lens:'walk'},sec:secOf(r,B=>B.slice().sort((a,b)=>meanN(a.ed,e=>CF.xing[e])-meanN(b.ed,e=>CF.xing[e]))[0])},
        {t:'הרעש',x:'על המדרכה '+LRI(Math.round(F.db)+' dB')+', '+(Math.round(F.db)-55)+' dB מעל סף המטרד של ארגון הבריאות העולמי.',v:ARG.V_.wave(F.db),fl:'car',s:{fit:ed,hi:ed,lens:'walk'}},
        {t:'מה יתקן',x:fx.length?'שני מעברים מרומזרים באמצע הבלוקים הארוכים: '+fx.slice(0,2).map(f=>ML(mlText(FIX.titleOf(f)).replace('מעבר חצייה ',''),{fix:f.id})+', '+nice(f.res||0)+' תושבים עד 300 מ׳').join('; ')+'. שינוי בינוני, בלי לגעת במספר הנתיבים.':'הנתונים לא מראים כאן מעבר חסר.',s:{fit:fx.length?[].concat(...fx.slice(0,2).map(f=>Array.from(f.ed))):ed,hi:fx.length?[].concat(...fx.slice(0,2).map(f=>Array.from(f.ed))):ed,lens:'walk'},fix:fx[0]}];}},
  {id:'ibn',kick:'2031',title:'אבן גבירול והקו הירוק',dek:'מה הרק״ל תשנה בתחבורה הציבורית, ומה היא לא תשנה בהליכה.',build(){const r=road('אבן גבירול');if(!r)return null;const ed=Array.from(r.edges);const F=NARR.of(r);
      const t0=meanN(ed,e=>LST.transit[e]),t1=meanN(ed,e=>LSF.transit[e]),r0=meanE(ed,e=>LRAILM[e]),r1=meanE(ed,e=>FRAILM[e]);
      const st=[];const SP=P.rail_future;for(let i=0;i<SP.n.length;i++){if(SP.l[i]!=='ירוק')continue;let bd=1e9;for(const e of ed)bd=Math.min(bd,Math.hypot(EMX[e]-SP.xy[2*i],EMY[e]-SP.xy[2*i+1]));if(bd<200)st.push(i);}
      const yrs=[...new Set(st.map(i=>FST.get(i)).filter(Boolean).map(o=>String(o.d).slice(0,4)))].sort();
      return[{t:'היום',x:'אבן גבירול הוא ציר האוטובוסים של מרכז העיר: '+Math.round(F.bus)+' אוטובוסים לכל כיוון בשעת שיא, עם נת״צ לאורך רוב הרחוב, אבל הם נוסעים '+Math.round(F.speed)+' קמ״ש בממוצע בבוקר. תחנת הרכבת או הרק״ל הקרובה רחוקה היום כ-'+m(Math.round(r0/10)*10)+' הליכה, בממוצע לאורך הרחוב.',v:ARG.V_.bus(F.bus,F.lane>=0.8,F.speed),fl:'bus',s:{fit:ed,hi:ed,lens:'transit',fut:0}},
        {t:'הקו הירוק',x:(st.length>=2?'הקו הירוק של הרק״ל עובר לאורך הרחוב, עם '+st.length+' תחנות עד 200 מ׳ ממנו':'הקו הירוק של הרק״ל עובר בקרבת הרחוב')+(yrs.length?'. שנת הפתיחה לפי התכנון: '+yrs.join(', '):'')+'. אז התחנה הקרובה תהיה כ-'+m(Math.round(r1/10)*10)+' הליכה, וציון התחבורה הציבורית של הרחוב עולה מ-'+Math.round(t0*100)+' ל-'+Math.round(t1*100)+'.',v:ARG.V_.move(t0*100,t1*100,'היום','2031'),fl:'tram',s:{fit:ed,hi:ed,lens:'transit',fut:1,st}},
        {t:'מה לא משתנה',x:'הרק״ל לא משנה את מה שהולכי רגל פוגשים: '+veh(F.veh)+' כלי רכב ביום, '+LRI(Math.round(F.db)+' dB')+' על המדרכה, ו'+(F.shade<30?'רק '+Math.round(F.shade)+'% מהמדרכות בצל עצים':Math.round(F.shade)+'% מהמדרכות בצל')+'. ציון ההליכה נשאר '+Math.round(F.walk*100)+'.',fl:'car',s:{fit:ed,hi:ed,lens:'walk',fut:1},sec:secOf(r)},
        {t:'השאלה הפתוחה',x:'החתך העתידי של הרחוב לא פורסם כשכבה פתוחה, ולכן במצב 2031 האטלס משאיר את המדרכות, העצים והחזיתות כמו היום. מה יקבלו הולכי הרגל, מדרכה רחבה, עצים או שביל, תלוי בתכנון הזה, ולא בקו עצמו.',s:{fit:ed,hi:ed,lens:'walk',fut:1}}];}},
  {id:'bialik',kick:'רחוב',title:'למה ביאליק עובד',dek:'רחוב מגורים קצר, שקט ומוצל, שכל הצרכים בו קרובים.',build(){const r=road('ביאליק');if(!r)return null;const ed=Array.from(r.edges);const F=NARR.of(r);
      const near=F.needs?F.needs.filter(x=>x[1]<=5).length:0;const ref=road('אלנבי');const RF=ref?NARR.of(ref):null;
      const nd=new Set();for(const e of ed){nd.add(E[2*e]);nd.add(E[2*e+1]);}const touch=ref&&Array.from(ref.edges).some(e=>nd.has(E[2*e])||nd.has(E[2*e+1]));
      let lo=0,all=0;for(let e=0;e<M;e++){if(EPED[e]===1)continue;const v=LS.walk[e];if(v!==v)continue;all+=EW[e];if(v<F.walk)lo+=EW[e];}const pc=Math.round(lo/all*100);
      return[{t:'הרחוב',x:'ביאליק הוא רחוב של '+m(Math.round(r.len/10)*10)+' במרכז העיר. ציון ההליכה שלו '+Math.round(F.walk*100)+', גבוה מ-'+pc+'% מאורך הרחובות שיש בהם רכב בעיר.',fl:'walk',s:{fit:ed,hi:ed,lens:'walk'}},
        {t:'שקט',x:'עוברים בו '+veh(F.veh)+' כלי רכב ביום, ועל המדרכה '+LRI(Math.round(F.db)+' dB')+'.'+(RF?(touch?' '+ML('באלנבי',{ed:Array.from(ref.edges)})+', שביאליק יוצא ממנו: ':' '+ML('באלנבי',{ed:Array.from(ref.edges)})+': ')+veh(RF.veh)+' כלי רכב ו-'+LRI(Math.round(RF.db)+' dB')+'.':''),v:ARG.V_.wave(F.db),s:{fit:ed.concat(ref?Array.from(ref.edges):[]),hi:ed,lens:'walk'}},
        {t:'צל וקנה מידה',x:Math.round(F.shade)+'% מהמדרכות בצל עצים. הבניינים נמוכים, והחתך ברוחב שבו עוד רואים את הצד השני.',s:{fit:ed,hi:ed,lens:'walk'},sec:secOf(r)},
        {t:'הכול קרוב',x:near+' משבעת הצרכים היומיים, ממכולת ועד גן ילדים, עד 5 דקות הליכה. זה לא מעיד על הרחוב לבדו: זה מה שהשכונה סביבו נותנת.',v:F.needs?ARG.V_.ruler(F.needs):'',fl:'walk',s:{fit:ed,hi:ed,lens:'walk'}},
        {t:'מה חסר',x:'אין כמעט עסקים בקומת הקרקע, וזה בסדר לרחוב מגורים: ברחוב מקומי האטלס לא מוריד על כך. '+(F.blockAt?NARR.where(r,F.blockAt[0],F.blockAt[1])+' יש '+m(F.block)+' בלי צומת באמצע.':''),s:{fit:ed,hi:ed,lens:'walk'}}];}},
  {id:'namir',kick:'רחוב',title:'נמיר: שני קילומטרים בלי מקום לחצות',dek:'הקטע הארוך ביותר בעיר בלי רמזור, לצד אלפי תושבים.',build(){const r=road('דרך נמיר');if(!r)return null;const ed=Array.from(r.edges);const F=NARR.of(r);const[sl,sr]=sides(r);
      let mx=null;for(const k of XCAND)if(!mx||k.len>mx.len)mx=k;const fx=(FIX.onStreet(r),fixesFor(new Set(r.edges))).filter(f=>f.type==='crossing').sort((a,b)=>b.ed.length-a.ed.length);
      const blk=F.blockAt?r.edges.filter((e,j)=>r.pos[j]>=F.blockAt[0]&&r.pos[j]<=F.blockAt[1]):ed;const res=fx[0]?fx[0].res:0;
      return[{t:'הדרך',x:'דרך נמיר נושאת '+veh(F.veh)+' כלי רכב ביום, '+F.corr+' מ׳ מחזית לחזית'+(sl.length&&sr.length&&sl[0]!==sr[0]?', בין '+sl[0]+' לבין '+sr[0]:'')+'.',v:ARG.V_.face(F.corr),fl:'car',s:{fit:ed,hi:ed,lens:null}},
        {t:'הבלוק',x:(F.blockAt?NARR.where(r,F.blockAt[0],F.blockAt[1])+' יש ':'יש כאן ')+m(F.block)+' בלי רמזור או צומת מלא: פי '+Math.round(F.block/200)+' מהתקן לכביש ראשי'+(mx&&mx.n===r.raw?', והקטע הארוך ביותר כזה בעיר':'')+'. הולכי רגל שרוצים לעבור לצד השני הולכים עד קצה הבלוק וחוזרים.',s:{fit:blk,hi:blk,lens:'walk'},sec:secOf(r,B=>B.find(b=>b.ed.some(e=>blk.includes(e))))},
        {t:'מי גר כאן',x:res?nice(res)+' תושבים גרים עד 300 מ׳ מהבלוק הזה, לפי האוכלוסייה של אזורים סטטיסטיים 2022.':'',v:mx&&mx.side?ARG.V_.bars([{l:'צד אחד',v:mx.res-mx.side},{l:'הצד השני',v:mx.side,c:'#a8a49a'}],null,nice):'',s:{fit:blk,hi:blk,lens:'walk'}},
        {t:'מה עובד',x:Math.round(F.bus)+' אוטובוסים לכל כיוון בשעת שיא, עם נת״צ'+(F.lane>=0.8?' לכל האורך':'')+', ובממוצע '+Math.round(F.speed)+' קמ״ש בבוקר: בתחבורה ציבורית נמיר עובד.',v:ARG.V_.bus(F.bus,F.lane>=0.8,F.speed),fl:'bus',s:{fit:ed,hi:ed,lens:'transit'}},
        {t:'מה יתקן',x:fx.length?'מעברים מרומזרים באמצע הבלוק: '+fx.slice(0,2).map(f=>ML(mlText(FIX.titleOf(f)).replace('מעבר חצייה ',''),{fix:f.id})).join('; ')+'. הנת״צ והאוטובוסים נשארים כמו שהם.':'',s:{fit:fx.length?Array.from(fx[0].ed):blk,hi:fx.length?[].concat(...fx.slice(0,2).map(f=>Array.from(f.ed))):blk,lens:'walk'},fix:fx[0]}];}}];

  /* ---------- the panel: the list, and a story as sections that drive the map as they scroll into view ---------- */
  const body=()=>document.getElementById('stbody');
  function list(){on=null;act=-1;apply(null);restore();body().innerHTML='<section class="st-list"><div class="lbl"><span>סיפורים</span><span>גוללים, והמפה זזה איתם</span></div>'+LIB.map((s,i)=>'<button type="button" class="st-card" data-s="'+i+'"><span class="kick">'+esc(s.kick)+'</span><b>'+esc(s.title)+'</b><span>'+esc(s.dek)+'</span></button>').join('')+'</section>';
    body().querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>open(+b.dataset.s));}
  function open(i){if(!saved)saved={lens:S.lens,fut:S.future};const s=LIB[i];const steps=(s.build()||[]).filter(q=>q.x);if(!steps.length){list();return;}on={s,steps};act=-1;
    body().innerHTML='<article class="st"><button type="button" class="navb" id="st-back">→ כל הסיפורים</button><header><span class="kick">'+esc(s.kick)+'</span><h3>'+esc(s.title)+'</h3><p>'+esc(s.dek)+'</p></header>'+
      steps.map((q,k)=>'<section class="st-step ax-c" data-k="'+k+'"><span class="st-n">'+(k+1)+'/'+steps.length+'</span><h4>'+esc(q.t)+'</h4>'+(q.v?'<figure class="ax-v">'+q.v+'</figure>':'')+'<p class="ax-p">'+ARG.rich(q.x)+'</p>'+(q.sec||'')+(q.go?'<button type="button" class="ax-f st-go" data-go="'+k+'">'+esc(q.go.t)+'</button>':'')+(q.fix?'<button type="button" class="ax-f st-fix" data-fix="'+q.fix.i+'">לתיקון, לפני ואחרי</button>':'')+'</section>').join('')+
      '<footer class="st-end"><p class="note">כל מספר כאן מחושב בדפדפן מאותם נתונים שמציירים את המפה. המקורות והספים: עמוד המתודולוגיה.</p><button type="button" class="go" id="st-list">לסיפור הבא</button></footer></article>';
    $('#st-back').onclick=list;$('#st-list').onclick=()=>open((i+1)%LIB.length);body().querySelectorAll('.st-fix').forEach(b=>b.onclick=()=>{exitTo();fixCard(+b.dataset.fix);});body().querySelectorAll('.st-go').forEach(b=>b.onclick=()=>{const g=steps[+b.dataset.go].go;exitTo();g.f();});
    $('#pbody').scrollTop=0;watch();step(0);}
  function watch(){if(io)io.disconnect();const root=isMobile()?$('#pbody'):$('#pbody');io=new IntersectionObserver(es=>{let best=null;for(const x of es)if(x.isIntersecting&&(!best||x.intersectionRatio>best.intersectionRatio))best=x;if(best)step(+best.target.dataset.k);},{root,threshold:[0.35,0.6,0.85],rootMargin:'-10% 0px -35% 0px'});
    body().querySelectorAll('.st-step').forEach(el=>io.observe(el));}
  function step(k){if(!on||k===act)return;act=k;body().querySelectorAll('.st-step').forEach(el=>{const y=+el.dataset.k===k;el.classList.toggle('on',y);if(y)el.classList.add('in');});const q=on.steps[k];apply(q.s);if(q.m||q.fl){ARG.show(q.m?q.m():{flow:[{ed:q.s.hi,kind:q.fl,gap:q.fl==='bus'?56:28,v:q.fl==='bus'?44:q.fl==='walk'?26:q.fl==='bike'?58:78}],wash:0},!!q.m&&!(q.s.fit&&q.s.fit.length));if(S.arg)S.arg.story=true;}else ARG.clear();}
  /* the map for a step: the lens, today or 2031, the highlighted street, the rest washed out, framed */
  function apply(s){S.story=s;if(!s){dirty=true;return;}if(!!s.fut!==!!S.future)setFuture(!!s.fut);if((s.lens||null)!==S.lens){S.lens=s.lens||null;computeScore();recolor();updateLegend();if(typeof protoLensSync==='function')protoLensSync();}
    if(s.fit&&s.fit.length){const bb=bbE(s.fit);const t=fitBB([bb[0]-180,bb[1]-180,bb[2]+180,bb[3]+180],30);flyTo(t.cx,t.cy,Math.min(t.s,2),650);}dirty=true;}
  function exitTo(){if(io)io.disconnect();ARG.clear();S.story=null;on=null;act=-1;restore();dirty=true;}
  /* the tab */
  {const tabs=document.getElementById('ptabs'),lay=tabs.querySelector('[data-tab="layers"]');const b=document.createElement('button');b.dataset.tab='story';b.setAttribute('role','tab');b.setAttribute('aria-selected','false');b.dataset.tip='שבעה סיפורים מהנתונים, עם המפה';b.textContent='סיפורים';b.onclick=()=>{setTab('story');if(sheetLevel()===0)setSheet(1);};tabs.insertBefore(b,lay);
    const sb=document.createElement('div');sb.id='stbody';document.getElementById('pbody').appendChild(sb);
    tabs.addEventListener('click',ev=>{const t=ev.target.closest('button');if(!t)return;if(t.dataset.tab==='story'){if(!on)list();else if(S.story==null&&act>=0){const k=act;act=-1;step(k);}}else if(S.story){exitTo();}},true);}
  return {list,open,exit:exitTo,LIB,step:k=>step(k),get on(){return on;},get act(){return act;}};})();
/* the map in a story: everything washed out but the street of the step, drawn in the colour of the open lens */
function storyOverlay(c){const s=S.story;if(!s||$('#panel').dataset.tab!=='story'||!s.hi)return;c.fillStyle='rgba(251,250,247,.62)';c.fillRect(0,0,W,H);
  if(s.hi&&s.hi.length){const lw=Math.max(5,V.s*11);c.beginPath();for(const e of s.hi){const a=E[2*e],b=E[2*e+1];c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));}c.strokeStyle='#121212';c.lineWidth=lw+4;c.stroke();
    for(const e of s.hi){const a=E[2*e],b=E[2*e+1];c.beginPath();c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));c.strokeStyle=colScore(SCORE[e]);c.lineWidth=lw;c.stroke();}}
  if(s.st)for(const i of s.st){const SP=P.rail_future,x=sx(SP.xy[2*i]),y=sy(SP.xy[2*i+1]);dot(c,x,y,8,'#fff',LINECOL[SP.l[i]]||'#121212',3);}}
/* story-modules: end */
/* eyelevel: begin */
/* section 37: the street walk at eye level. While the drawer walks a street, the map becomes a pinhole camera 1.6 m above the
   ground (1.7 m on a bike) that moves along the street at walking pace (1.3 m/s) or riding pace (4.5 m/s), in either direction
   of the street, and the drawer shows the same block from above, with the area around it and what would improve it.
   Everything in the picture is read from the data that draws the map:
   - the ground is the block's section (SEC.model: measured width between the building fronts, sidewalks, bike path and its side,
     bus lane, light rail, boulevard, parking) swept along the street's centreline (edge midpoints averaged over ±7 m of chainage);
   - buildings are the municipal footprints raised by their storeys (3.2 m a storey); a ground floor is a shop front, with a sign
     and sometimes an awning, where a business point lies within 6 m of that wall, and a café puts tables out on the sidewalk;
   - trees are the crowns of the 2024 canopy survey at their measured diameter; signals and bus stops stand at their points;
   - moving traffic is spaced by the block's vehicles a day (16 daytime hours, 30 km/h) and its peak buses an hour;
   - junctions are the street's nodes where another street with cars meets it; at each one the picture names the cross streets,
     says whether they cross, branch off or whether this street ends or goes on under another name, and turns into any of them.
   Schematic, as in the drawing: the number of lanes, parked cars filling every parking strip, cross streets at a width taken from
   their building fronts, zebra crossings drawn only where a signal stands, people on the sidewalk (more where there are more
   shops), riders on bike paths, and light-rail trains every 6 minutes each way. */
const EYE=(()=>{
  const FL=3.2,EYEW=1.6,EYEB=1.7,VW=1.3,VB=4.5,NEAR=0.25,FAR=340,ST=2,TRAM_V=6.5,TRAM_HW=360;
  const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
  const SKY=hx('#f6f4ef'),GRND=hx('#e4dfd3'),HAZE=hx('#f2efe8');
  const SC={...TOK.ill,asph:'#8f8a82',asph2:'#a39e95',curb:'#c9c1b0',mark:'#f7f4ec',rail:'#9b968c',track:'#5d5850',glass:'#bccbd2',sand:'#efe6d2',sea:TOK.sea};
  const COL={};const rgb=k=>COL[k]||(COL[k]=hx(SC[k]||k));
  const CARS=['#e6e5e1','#dcdad5','#c2bfb9','#a29f99','#7f7c77','#5c5a56','#3d3c3a','#2c2c2e','#aab0b4','#8a9095','#4d5866','#7d4a44'];
  const TOPS=['#3d4a5c','#7a6f62','#c9c2b6','#5b6b5e','#8a5650','#2f2f33','#d9d4c9','#6f7f91','#a58f6c','#4a4440'],BOTS=['#2e3440','#4c4f55','#7b6f5f','#9aa0a6','#3b3a38','#5d5346'],SKIN=['#c99f86','#a77c62','#e0bfa6','#7d5a46','#b88b6f'],HAIR=['#2b2522','#4a3b30','#6b5a48','#1d1c1b','#8c8178'];
  const AWN=['#cfc6b4','#a9a091','#7e776d','#d8d0c0','#5f5b55'];
  let FF=null;const fontF=()=>FF||(FF=(getComputedStyle(document.body).fontFamily||'sans-serif'));
  const h1=n=>{const s=Math.sin(n*12.9898+78.233)*43758.5453;return s-Math.floor(s);};
  const pick=(a,v)=>a[Math.floor(v*a.length)%a.length];
  let on=false,want=true,r=null,mode='walk',c=0,u=null,dw=1,play=true,spd=2,yawOff=0,t=0,last=0,raf=0,cv=null,cx=null,hud=null,jel=null,Wc=0,Hc=0,DPR=1,dirty=true,drag=null,G=null,gKey='',hint=true,pend=null,NEARV=0,snd=false,AU=null,vk=0,spin=false,CU={k:'',v:0},jKey='',jArms=[];

  /* ---------- the street's centreline and its junctions ---------- */
  const armName=e=>EROAD[e]>=0&&ROADS[EROAD[e]]?ROADS[EROAD[e]].name:SNAMES[ES[e]];
  const armOk=e=>EROAD[e]>=0||goodName(SNAMES[ES[e]]);
  function centre(r){if(r._ecl)return r._ecl;const ed=r.edges,pos=r.pos,n=ed.length,at=new Map();
    for(let j=0;j<n;j++){const e=ed[j];for(const v of [E[2*e],E[2*e+1]]){let a=at.get(v);if(!a){a=[];at.set(v,a);}a.push(j);}}
    const nb=Math.ceil(r.len/ST)+2,X=new Float64Array(nb),Y=new Float64Array(nb),cn=new Float64Array(nb);
    const nodeC=(v,j)=>{let s=0,k=0;for(const q of at.get(v))if(q!==j){s+=pos[q];k++;}return k?s/k:null;};
    for(let j=0;j<n;j++){const e=ed[j],a=E[2*e],b=E[2*e+1],ca=nodeC(a,j),cb=nodeC(b,j);
      const sg=ca!=null&&cb!=null?(ca<=cb?1:-1):ca!=null?(ca<=pos[j]?1:-1):cb!=null?(cb>=pos[j]?1:-1):1;
      const L=EW[e],ax=NXY[2*a],ay=NXY[2*a+1],bx=NXY[2*b],by=NXY[2*b+1],ns=Math.max(1,Math.ceil(L/ST));
      for(let k=0;k<=ns;k++){const f=k/ns,ch=pos[j]+(f-0.5)*L*sg,x=ax+(bx-ax)*f,y=ay+(by-ay)*f;
        const i0=Math.max(0,Math.floor((ch-7)/ST)),i1=Math.min(nb-1,Math.ceil((ch+7)/ST));for(let i=i0;i<=i1;i++){X[i]+=x;Y[i]+=y;cn[i]++;}}}
    const ok=[];for(let i=0;i<nb;i++)if(cn[i]){X[i]/=cn[i];Y[i]/=cn[i];ok.push(i);}
    if(!ok.length){const e=ed[0];ok.push(0);X[0]=EMX[e];Y[0]=EMY[e];}
    for(let i=0,q=0;i<nb;i++){if(cn[i])continue;while(q+1<ok.length&&ok[q+1]<i)q++;const p=ok[q],nx=ok[Math.min(ok.length-1,q+1)];
      if(i<p||nx===p){X[i]=X[p];Y[i]=Y[p];}else if(i>nx){X[i]=X[nx];Y[i]=Y[nx];}else{const f=(i-p)/(nx-p);X[i]=X[p]+(X[nx]-X[p])*f;Y[i]=Y[p]+(Y[nx]-Y[p])*f;}}
    const sm=(A,w)=>{const o=new Float64Array(nb);for(let i=0;i<nb;i++){let s=0,k=0;for(let q=Math.max(0,i-w);q<=Math.min(nb-1,i+w);q++){s+=A[q];k++;}o[i]=s/k;}return o;};
    const XS=sm(X,5),YS=sm(Y,5),DX=new Float64Array(nb),DY=new Float64Array(nb);
    for(let i=0;i<nb;i++){const p=Math.max(0,i-3),q=Math.min(nb-1,i+3);let dx=XS[q]-XS[p],dy=YS[q]-YS[p];const l=Math.hypot(dx,dy);if(l<1e-6){dx=i?DX[i-1]:1;dy=i?DY[i-1]:0;}else{dx/=l;dy/=l;}DX[i]=dx;DY[i]=dy;}
    /* junctions: street nodes where a road with cars meets it, the side(s) it comes from, its half carriageway, a signal, and its
       arms (each road leaving the node, with its direction, for the names and the turns). A road that goes on in line with this
       one counts only at the street's two ends: that is where this street ends and goes on under another name */
    const own=new Set(ed),J=[];
    for(const[v,a] of at){let cv=0;for(const q of a)cv+=pos[q];cv/=a.length;const i=clamp(Math.round(cv/ST),0,nb-1);
      for(let q=off[v];q<off[v+1];q++){const e2=ade[q];if(own.has(e2)||ES[e2]===r.sid||EPED[e2]===1||EVSRC[e2]===3)continue;const w=E[2*e2]===v?E[2*e2+1]:E[2*e2];
        const vx=NXY[2*w]-NXY[2*v],vy=NXY[2*w+1]-NXY[2*v+1],vl=Math.hypot(vx,vy)||1,cs=(vx*DX[i]+vy*DY[i])/vl,par=Math.abs(cs)>0.8;
        if(par&&!((cv<20&&cs<0)||(cv>r.len-20&&cs>0)))continue;
        const side=(vx*DY[i]-vy*DX[i])>0?1:-1,hw=clamp((LCORR[e2]||14)/2-3.5,3,10);
        let j=J.find(o=>Math.abs(o.c-cv)<8);if(!j){j={c:cv,hw:par?3:hw,sides:new Set(),sig:false,n:v,arms:[]};J.push(j);}
        if(!par){j.sides.add(side);j.hw=Math.max(j.hw,hw);}j.arms.push({e:e2,v,w,ux:vx/vl,uy:vy/vl});}}
    for(const j of J){const px=NXY[2*j.n],py=NXY[2*j.n+1];for(let k=0;k<SIG.length/2;k++)if(Math.abs(SIG[2*k]-px)<30&&Math.abs(SIG[2*k+1]-py)<30&&Math.hypot(SIG[2*k]-px,SIG[2*k+1]-py)<=30){j.sig=true;break;}}
    J.sort((a,b)=>a.c-b.c);return r._ecl={X:XS,Y:YS,DX,DY,nb,J,JX:J.filter(j=>j.sides.size)};}
  function at(L,s){const f=clamp(s/ST,0,L.nb-1),i=Math.min(L.nb-2,Math.floor(f)),g=f-i,j=i+1;let dx=L.DX[i]*(1-g)+L.DX[j]*g,dy=L.DY[i]*(1-g)+L.DY[j]*g;const l=Math.hypot(dx,dy)||1;
    return{x:L.X[i]*(1-g)+L.X[j]*g,y:L.Y[i]*(1-g)+L.Y[j]*g,dx:dx/l,dy:dy/l};}
  const pt=(L,s,u)=>{const p=at(L,s);return[p.x+u*p.dy,p.y-u*p.dx];};
  /* the block's strips from left to right of the chainage, centred on the line */
  function lay(M){if(M._lay)return M._lay;const tot=M.st.reduce((s,q)=>s+q.w,0)||M.tot||14;let x=-tot/2;const o=[];for(const q of M.st){o.push({q,u0:x,u1:x+q.w});x+=q.w;}o.tot=tot;return M._lay=o;}
  /* the same block seen walking the other way: strips in reverse order, directions and sides flipped */
  function mir(M){if(M._mir)return M._mir;const st=M.st.slice().reverse().map(q=>{const o={...q};if(o.dir)o.dir=-o.dir;if(o.side)o.side=-o.side;return o;});return M._mir={...M,st,_lay:null,_mir:null};}
  function blockAt(s){const B=SEC.blocks(r);for(let i=0;i<B.length;i++)if(s<B[i].b||i===B.length-1)return i;return 0;}
  const bEnd=(B,i)=>i===B.length-1?r.len:B[i+1].a;
  /* where the camera stands across the street, walking with the chainage */
  function standAt(M){const Ls=lay(M),tot=Ls.tot;
    if(M.ped||M.part)return tot*(mode==='bike'?0.05:0.2);
    const med=Ls.find(o=>o.q.k==='median');
    if(mode==='walk'){if(med&&med.q.walk)return(med.u0+med.u1)/2;const s=Ls[Ls.length-1];if(s.q.k==='sw'){const kb=s.u0+(s.q.bike?s.q.bike.w:0);return kb+clamp((s.u1-kb)*0.45,0.9,3.2);}return tot/2-1.5;}
    let b=Ls.find(o=>o.q.k==='bike'&&(o.q.side===1||o.q.two));if(!b)b=Ls.find(o=>o.q.k==='bike');if(b)return(b.u0+b.u1)/2;
    const sb=Ls.find(o=>o.q.k==='sw'&&o.q.bike&&(o.q.side===1||o.q.bike.two));if(sb)return sb.q.side===1?sb.u0+sb.q.bike.w/2:sb.u1-sb.q.bike.w/2;
    if(med&&med.q.bike)return(med.u0+med.u1)/2;
    const ln=Ls.filter(o=>o.q.k==='lane'&&o.q.dir===1);if(ln.length)return ln[ln.length-1].u1-1.0;return tot/2-2;}
  const stand=M=>dw>0?standAt(M):-standAt(mir(M));

  /* ---------- spatial grids, built once ---------- */
  let BG=null,EG=null,ZG=null;const GC=80;
  const gk=(x,y)=>(Math.floor(x/GC)+2000)*8192+(Math.floor(y/GC)+2000);
  function grid(n,fx,fy){const m=new Map();for(let i=0;i<n;i++){const k=gk(fx(i),fy(i));let a=m.get(k);if(!a){a=[];m.set(k,a);}a.push(i);}return m;}
  function near(Gm,x,y,R,cb){const g0=Math.floor((x-R)/GC),g1=Math.floor((x+R)/GC),h0=Math.floor((y-R)/GC),h1_=Math.floor((y+R)/GC);
    for(let gx=g0;gx<=g1;gx++)for(let gy=h0;gy<=h1_;gy++){const a=Gm.get((gx+2000)*8192+(gy+2000));if(a)for(const i of a)cb(i);}}
  function grids(){if(BG)return;BG=grid(BL.bld.n,i=>BLD_CX[i],i=>BLD_CY[i]);EG=grid(M,e=>EMX[e],e=>EMY[e]);
    const zi=[];for(let i=0;i<BIZG.length;i++)if(BIZG[i]>=1&&BIZG[i]<=5)zi.push(i);const zg=grid(zi.length,k=>BIZXY[2*zi[k]],k=>BIZXY[2*zi[k]+1]);ZG={g:zg,i:zi};}
  /* the business group in front of a wall (0: none; 2: café or restaurant) */
  function shopNear(x,y){let g=0,bd=6.01;near(ZG.g,x,y,8,k=>{const i=ZG.i[k],d=Math.hypot(BIZXY[2*i]-x,BIZXY[2*i+1]-y);if(d<bd){bd=d;g=BIZG[i];}});return g;}

  /* ---------- the ground: polygons in world metres, in drawing order ---------- */
  function ground(r,s0,s1,cxW,cyW,R){const L=centre(r),out=[],stat=[];s0=Math.max(0,s0);s1=Math.min(r.len,s1);
    const add=(layer,col,pts,alpha)=>{let mx=0,my=0;const n=pts.length/2;for(let i=0;i<pts.length;i+=2){mx+=pts[i];my+=pts[i+1];}out.push({layer,col:rgb(col),pts,mx:mx/n,my:my/n,a:alpha||1});};
    const rib=(layer,col,a,b,u0,u1,alpha)=>{if(b-a<0.05)return;for(let p=a;p<b-0.01;p+=30){const q=Math.min(b,p+30),n=Math.max(1,Math.ceil((q-p)/3)),A=[],Bk=[];
      for(let k=0;k<=n;k++){const s=p+(q-p)*k/n,P=at(L,s);A.push(P.x+u0*P.dy,P.y-u0*P.dx);Bk.push(P.x+u1*P.dy,P.y-u1*P.dx);}
      const pts=A.slice();for(let k=Bk.length-2;k>=0;k-=2)pts.push(Bk[k],Bk[k+1]);add(layer,col,pts,alpha);}};
    const runs=(a,b,side,pad)=>{let iv=[[a,b]];for(const j of L.JX){const hit=side===0?true:side===2?j.sides.size>1:j.sides.has(side);if(!hit)continue;const x0=j.c-j.hw-(pad==null?1.5:pad),x1=j.c+j.hw+(pad==null?1.5:pad);
      const nx=[];for(const[p,q] of iv){if(x1<=p||x0>=q){nx.push([p,q]);continue;}if(x0>p)nx.push([p,x0]);if(x1<q)nx.push([x1,q]);}iv=nx;}return iv.filter(([p,q])=>q-p>0.4);};
    const sgn=v=>v<0?-1:1;
    /* green, water, sand */
    const bbH=(Lp,BBx,i)=>BBx[4*i+2]<cxW-R||BBx[4*i]>cxW+R||BBx[4*i+3]<cyW-R||BBx[4*i+1]>cyW+R;
    const polyL=(Lp,i)=>{const a=Lp.st[i],b=Lp.st[i+1],p=[];for(let k=a;k<b;k++)p.push(Lp.xy[k]);return p;};
    if(!GBB)GBB=polyBB(BL.green);for(let i=0;i<BL.green.n;i++)if(!bbH(BL.green,GBB,i))add(1,'green',polyL(BL.green,i));
    for(const[k,col] of [['beach','sand'],['sea','sea'],['water','sea']]){const Lp=BL[k];if(!Lp)continue;if(!Lp._bb)Lp._bb=polyBB(Lp);for(let i=0;i<Lp.n;i++)if(!bbH(Lp,Lp._bb,i))add(1,col,polyL(Lp,i));}
    /* other streets: a sidewalk band and the carriageway, extended into the junction */
    const own=new Set(r.edges);near(EG,cxW,cyW,R,e=>{if(own.has(e)||ES[e]===r.sid)return;if(Math.hypot(EMX[e]-cxW,EMY[e]-cyW)>R)return;const a=E[2*e],b=E[2*e+1];
      const ax=NXY[2*a],ay=NXY[2*a+1],bx=NXY[2*b],by=NXY[2*b+1];let dx=bx-ax,dy=by-ay;const l=Math.hypot(dx,dy);if(l<0.5)return;dx/=l;dy/=l;
      const quad=(layer,col,w,ext)=>add(layer,col,[ax-dx*ext+dy*w,ay-dy*ext-dx*w,bx+dx*ext+dy*w,by+dy*ext-dx*w,bx+dx*ext-dy*w,by+dy*ext+dx*w,ax-dx*ext-dy*w,ay-dy*ext+dx*w]);
      if(EPED[e]===1||EVSRC[e]===3){quad(2,'walkway',1.3,1.2);return;}const hw=clamp((LCORR[e]||14)/2-3.5,3,10);quad(2,'side',hw+2.8,hw*0.6);quad(4,'asph',hw,hw*0.9);});
    /* this street: each block's section swept along the centreline */
    const B=SEC.blocks(r);B.forEach((blk,bi)=>{if(blk.b<s0||blk.a>s1)return;const a=Math.max(s0,blk.a),b=Math.min(s1,bi===B.length-1?r.len:B[bi+1].a);const Mo=SEC.model(r,blk),Ls=lay(Mo);
      for(let k=0;k<Ls.length;k++){const{q,u0,u1}=Ls[k],mid=(u0+u1)/2,sd=q.side||sgn(mid);
        if(q.k==='sw'||q.k==='paving'||q.k==='treepits'){const col=q.paved||q.k==='paving'?'walkway':'side';for(const[p,z] of runs(a,b,q.flex?0:sd))rib(3,col,p,z,u0,u1);
          if(q.bike){const bw=q.bike.w,bu0=q.flex?-bw/2:q.side<0?u1-bw:u0,bu1=bu0+bw;for(const[p,z] of runs(a,b,q.flex?0:sd))rib(3,'bike',p,z,bu0,bu1,q.bike.old?0.5:0.85);}
          if(!q.flex){const cu=q.side<0?u1:u0;for(const[p,z] of runs(a,b,sd))rib(6,'curb',p,z,cu-0.12,cu+0.12);}}
        else if(q.k==='median'){for(const[p,z] of runs(a,b,2)){rib(3,'median',p,z,u0,u1);if(q.walk){const w=Math.min(4,(u1-u0)*0.4);rib(3,'walkway',p,z,mid-w/2,mid+w/2);}if(q.bike){const w=Math.min(3,(u1-u0)*0.25);rib(3,'bike',p,z,mid+2.2,mid+2.2+w,0.85);}
          rib(6,'curb',p,z,u0-0.1,u0+0.14);rib(6,'curb',p,z,u1-0.14,u1+0.1);}}
        else if(q.k==='park'){for(const[p,z] of runs(a,b,sd)){rib(5,'asph2',p,z,u0,u1);for(let s=p+1.2;s+4.6<z;s+=6.1){const hh=h1(Math.round(s*7)+bi*131+k);if(hh<0.13)continue;const[x,y]=pt(L,s+2.2,mid),P=at(L,s+2.2),fl=h1(hh*31)<0.5?1:-1;stat.push({k:'car',x,y,hx:P.dx*fl,hy:P.dy*fl,col:CARS[Math.floor(h1(hh*97)*CARS.length)]});}}}
        else if(q.k==='bike'){rib(5,'bike',a,b,u0,u1,0.9);if(q.prot){const cu=q.side<0?u0:u1;rib(6,'curb',a,b,cu-0.15,cu+0.15);}}
        else if(q.k==='rail'){rib(5,'rail',a,b,u0,u1);for(const tc of [mid-1.9,mid+1.9])for(const d of [-0.72,0.72])rib(6,'track',a,b,tc+d-0.05,tc+d+0.05);
          /* poles on both edges every 45 m, a cross arm, and the contact wire over each track from pole to pole */
          let prev=null;for(let s=Math.ceil(a/45)*45;s<b;s+=45){const A_=pt(L,s,u0+0.4),B_=pt(L,s,u1-0.4);stat.push({k:'pole',x:A_[0],y:A_[1],h:6.6,w:0.22,col:'#6d6962'},{k:'pole',x:B_[0],y:B_[1],h:6.6,w:0.22,col:'#6d6962'});
            stat.push({k:'wire',a:[A_[0],A_[1],6.3],b:[B_[0],B_[1],6.3],w:0.12,col:'#6d6962'});const T1=pt(L,s,mid-1.9),T2=pt(L,s,mid+1.9);
            if(prev)for(const[P0,P1] of [[prev[0],T1],[prev[1],T2]])stat.push({k:'wire',a:[P0[0],P0[1],5.9],b:[P1[0],P1[1],5.9],w:0.03,col:'#4a4844'});prev=[T1,T2];}}
        else{rib(5,'asph',a,b,u0,u1);}
        /* street lamps along each sidewalk's kerb, benches along a boulevard's walkway */
        if(q.k==='sw'&&!q.flex&&u1-u0>=2.2){const cu=q.side<0?u1-0.45:u0+0.45;for(const[p,z] of runs(a,b,sd))for(let s=Math.ceil((p+4)/32)*32+(sd>0?0:16);s<z-2;s+=32){const[x,y]=pt(L,s,cu),P=at(L,s);stat.push({k:'lamp',x,y,ax:-P.dy*sd,ay:P.dx*sd});}}
        if(q.k==='median'&&q.walk&&u1-u0>=6){const w=Math.min(4,(u1-u0)*0.4);for(const[p,z] of runs(a,b,2))for(let s=Math.ceil((p+6)/26)*26;s<z-3;s+=26)for(const sd2 of [-1,1]){const[x,y]=pt(L,s+sd2*4,mid+sd2*(w/2+0.6)),P=at(L,s);stat.push({k:'bench',x,y,hx:P.dx,hy:P.dy,nx:-P.dy*sd2,ny:P.dx*sd2});}}
        /* lane lines */
        if(q.k==='lane'&&k+1<Ls.length&&Ls[k+1].q.k==='lane'){const nq=Ls[k+1].q,cu=u1;
          if(nq.dir!==q.dir)for(const[p,z] of runs(a,b,0,0.5))rib(6,'mark',p,z,cu-0.08,cu+0.08);
          else for(const[p,z] of runs(a,b,0,0.5))for(let s=Math.ceil(p/9)*9;s<z;s+=9)rib(6,'mark',s,Math.min(z,s+3),cu-0.06,cu+0.06);}
        if(q.k==='lane'&&q.bus){for(const cu of [u0+0.25,u1-0.25])for(const[p,z] of runs(a,b,0,0.5))rib(6,'yel',p,z,cu-0.1,cu+0.1);}}
      /* zebra crossings where a signal stands: across this street on both sides of the junction, and across the side street */
      const road=Ls.filter(o=>o.q.k!=='sw'),ru0=road.length?road[0].u0:0,ru1=road.length?road[road.length-1].u1:0,swL=Ls[0],swR=Ls[Ls.length-1];
      for(const j of L.JX){if(!j.sig||j.c<a-8||j.c>b+8||Mo.ped)continue;
        for(const zc of [j.c-j.hw-3.2,j.c+j.hw+3.2]){if(zc<a||zc>b)continue;for(let x=ru0+0.3;x+0.5<ru1;x+=1.0)rib(6,'mark',zc-1.8,zc+1.8,x,x+0.5);}
        for(const sd of j.sides){const sw=sd>0?swR:swL;if(!sw||sw.q.k!=='sw')continue;const uu0=sd>0?sw.u0+0.5:Math.max(sw.u0,sw.u1-4.5),uu1=sd>0?Math.min(sw.u1,sw.u0+4.5):sw.u1-0.5;if(uu1-uu0<1.5)continue;
          for(let s=j.c-j.hw+0.3;s+0.5<j.c+j.hw;s+=1.0)rib(6,'mark',s,s+0.5,uu0,uu1);}}});
    out.sort((p,q)=>p.layer-q.layer);return{polys:out,stat};}

  /* ---------- camera ---------- */
  let cam={x:0,y:0,z:EYEW,fx:1,fy:0,rx:0,ry:-1,f:600,hor:200};
  function place(){const L=centre(r),bi=blockAt(c),blk=SEC.blocks(r)[bi],Mo=SEC.model(r,blk),tu=clearU(stand(Mo));if(u==null)u=tu;
    const P=at(L,c),A=at(L,clamp(c+10*dw,0,r.len));let hx_=(P.dx+A.dx)*dw,hy_=(P.dy+A.dy)*dw;const hl=Math.hypot(hx_,hy_)||1;hx_/=hl;hy_/=hl;
    const yaw=Math.atan2(hy_,hx_)+yawOff,fx=Math.cos(yaw),fy=Math.sin(yaw);
    const ph=c/0.75*Math.PI,uu=u+(mode==='bike'?0:0.022*vk*Math.sin(ph/2));cam.x=P.x+uu*P.dy;cam.y=P.y-uu*P.dx;cam.z=mode==='bike'?EYEB+0.01*vk*Math.sin(t*1.7):EYEW+0.032*vk*Math.sin(ph);cam.fx=fx;cam.fy=fy;cam.rx=fy;cam.ry=-fx;
    cam.f=0.5*Math.max(Wc,Hc*1.25)/Math.tan(37*Math.PI/180);cam.hor=Hc*0.46;cam.tu=tu;return bi;}
  /* nothing to walk into: a point inside a footprint, within 0.9 m of a wall, or at a trunk is blocked, and the walker steps
     aside toward the road (or away from it) until clear, looking 1.5 m ahead so the swerve starts before the obstacle */
  function blockedAt(x,y){let hit=false;const{xy,st}=BL.bld;near(BG,x,y,40,i=>{if(hit||Math.abs(BLD_CX[i]-x)>70||Math.abs(BLD_CY[i]-y)>70)return;const a=st[i],n=(st[i+1]-a)/2;let ins=false;
      for(let q=0,w=n-1;q<n;w=q++){const xi=xy[a+2*q],yi=xy[a+2*q+1],xj=xy[a+2*w],yj=xy[a+2*w+1];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/((yj-yi)||1e-9)+xi))ins=!ins;
        const ex=xj-xi,ey=yj-yi,f=clamp(((x-xi)*ex+(y-yi)*ey)/((ex*ex+ey*ey)||1),0,1);if(Math.hypot(xi+ex*f-x,yi+ey*f-y)<0.9){hit=true;return;}}if(ins)hit=true;});
    if(hit)return true;const g0=CAN.cell,gx=Math.floor(x/g0)-CAN.x0,gy=Math.floor(y/g0)-CAN.y0;
    for(let yy=gy-1;yy<=gy+1;yy++)for(let xx=gx-1;xx<=gx+1;xx++){if(xx<0||yy<0||xx>=CAN.nx||yy>=CAN.ny)continue;const cid=yy*CAN.nx+xx;for(let k=CAN.start[cid];k<CAN.start[cid+1];k++)if(Math.hypot(CAN.xy[2*k]-x,CAN.xy[2*k+1]-y)<0.75)return true;}
    return false;}
  function clearU(tu){const cc=clamp(c+dw*1.5,0,r.len),key=Math.round(cc*2)+'|'+dw+'|'+mode+'|'+tu.toFixed(1);if(CU.k===key)return CU.v;const P=at(centre(r),cc);let v=tu;
    const ok=w=>!blockedAt(P.x+w*P.dy,P.y-w*P.dx);
    if(!ok(tu)){const tw=tu>0?-1:1;v=null;for(let k=1;k<=16&&v==null;k++)for(const sg of [tw,-tw]){const w=tu+sg*k*0.3;if(ok(w)){v=w;break;}}if(v==null)v=tu;}
    CU={k:key,v};return v;}
  /* camera space: l right, d ahead, h up */
  const toC=(x,y,z)=>{const dx=x-cam.x,dy=y-cam.y;return[dx*cam.rx+dy*cam.ry,dx*cam.fx+dy*cam.fy,z-cam.z];};
  function clipNear(P){const o=[];const n=P.length;for(let i=0;i<n;i++){const A=P[i],B=P[(i+1)%n],ia=A[1]>=NEAR,ib=B[1]>=NEAR;if(ia)o.push(A);if(ia!==ib){const f=(NEAR-A[1])/(B[1]-A[1]);o.push([A[0]+(B[0]-A[0])*f,NEAR,A[2]+(B[2]-A[2])*f]);}}return o;}
  function path(P){if(P.length<3)return false;const W2=Wc/2,f=cam.f,hr=cam.hor;cx.beginPath();
    for(let i=0;i<P.length;i++){const q=P[i],X=W2+q[0]/q[1]*f,Y=hr-q[2]/q[1]*f;i?cx.lineTo(X,Y):cx.moveTo(X,Y);}cx.closePath();return true;}
  const fogK=d=>{const f=clamp((d-50)/(FAR-50),0,1);return Math.pow(f,1.25)*0.9;};
  const mix=(c3,d,sh)=>{const k=fogK(d),s=sh==null?1:sh;return 'rgb('+Math.round(c3[0]*s*(1-k)+HAZE[0]*k)+','+Math.round(c3[1]*s*(1-k)+HAZE[1]*k)+','+Math.round(c3[2]*s*(1-k)+HAZE[2]*k)+')';};
  function poly3(pts3,col){const C=clipNear(pts3.map(p=>toC(p[0],p[1],p[2])));if(!path(C))return;cx.fillStyle=col;cx.fill();}
  /* a line in the world, its width in metres at its own distance */
  function line3(A,B,wm,col){let a=toC(A[0],A[1],A[2]),b=toC(B[0],B[1],B[2]);if(a[1]<NEAR&&b[1]<NEAR)return;
    if(a[1]<NEAR||b[1]<NEAR){const f=(NEAR-a[1])/(b[1]-a[1]),m=[a[0]+(b[0]-a[0])*f,NEAR,a[2]+(b[2]-a[2])*f];if(a[1]<NEAR)a=m;else b=m;}
    const W2=Wc/2,f=cam.f,hr=cam.hor;cx.beginPath();cx.moveTo(W2+a[0]/a[1]*f,hr-a[2]/a[1]*f);cx.lineTo(W2+b[0]/b[1]*f,hr-b[2]/b[1]*f);
    cx.lineWidth=Math.max(0.6,wm*f/((a[1]+b[1])/2));cx.strokeStyle=col;cx.lineCap='round';cx.stroke();}

  /* ---------- objects standing on the ground ---------- */
  const PLA=['#f2eee6','#ede7db','#e9e2d3','#f4f1ea','#e4dccd','#efe8dc'],MIDC=['#e0d8c9','#d6cdbd','#cfc6b6','#dcd6cc','#c9c3b8'],CONC=['#c8c3ba','#bdb8af','#b3aea6','#cfcac2'],STONE=['#dcc9a6','#d2bd97','#e2d2b3','#c9b48d'];
  /* a building's look from its storeys and where it stands: low plastered houses (often with the city's long balconies, some on
     columns), mid-rise blocks, concrete slabs from ten storeys, glass towers from twenty, and stone in Jaffa and the old quarters */
  const STY=new Map();
  function bStyle(i,fl){let o=STY.get(i);if(o)return o;const z=h1(i*1.37+0.5),h=hoodAt(BLD_CX[i],BLD_CY[i]),old=!!h&&/יפו|עג.מי|נווה צדק|כרם התימנים|מנשי/.test(h.name);
    const kind=fl>=20?3:fl>=10?2:old&&fl<=4?4:fl<=5?0:1,pal=[PLA,MIDC,CONC,null,STONE][kind];
    o={kind,base:kind===3?hx('#aab8c0'):hx(pick(pal,h1(i*2.1))),balc:(kind===0&&z<0.7)||(kind===1&&z<0.45),pil:(kind===0||kind===1)&&fl>=3&&h1(i*3.3)<0.3};STY.set(i,o);return o;}
  
  /* oriented box: centre x,y, heading hx,hy, len, w, z0..z1, colour; bands on the long sides [z0,z1,colour]; a panel on the
     front face (face 1) and on the back face (face 3): {z0,z1,col,in} inset from the corners, or lights {z0,z1,col,lights:1} */
  function box(o,d,items){const{x,y,hx:ax,hy:ay,len,w,z0,z1,col}=o,lx=ax*len/2,ly=ay*len/2,wx=ay*w/2,wy=-ax*w/2;
    const C=[[x-lx-wx,y-ly-wy],[x+lx-wx,y+ly-wy],[x+lx+wx,y+ly+wy],[x-lx+wx,y-ly+wy]];const base=hx(col);
    items.push({d,draw:()=>{const faces=[];for(let i=0;i<4;i++){const A=C[i],B=C[(i+1)%4],ex=B[0]-A[0],ey=B[1]-A[1],nx=-ey,ny=ex;
        const mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;if((cam.x-mx)*nx+(cam.y-my)*ny<=0)continue;const nl=Math.hypot(nx,ny)||1;faces.push([A,B,Math.hypot(cam.x-mx,cam.y-my),0.8+0.2*((nx*-0.6+ny*-0.8)/nl),i]);}
      faces.sort((p,q)=>q[2]-p[2]);if(o.alpha)cx.globalAlpha=o.alpha;
      const quad=(A,B,f0,f1,za,zb,c3,sh)=>{const P=(f)=>[A[0]+(B[0]-A[0])*f,A[1]+(B[1]-A[1])*f];const p=P(f0),q=P(f1);poly3([[p[0],p[1],za],[q[0],q[1],za],[q[0],q[1],zb],[p[0],p[1],zb]],mix(c3,d,sh));};
      for(const[A,B,dd,sh,i] of faces){quad(A,B,0,1,z0,z1,base,sh);if(d>140)continue;
        if(o.bands&&(i===0||i===2))for(const b of o.bands)quad(A,B,b[3]||0.03,1-(b[3]||0.03),b[0],b[1],hx(b[2]),sh);
        const pn=i===1?o.front:i===3?o.back:null;if(pn){if(pn.lights){quad(A,B,0.08,0.24,pn.z0,pn.z1,hx(pn.col),1);quad(A,B,0.76,0.92,pn.z0,pn.z1,hx(pn.col),1);}else quad(A,B,pn.in||0.06,1-(pn.in||0.06),pn.z0,pn.z1,hx(pn.col),sh);}}
      if(z1<cam.z)poly3(C.map(p=>[p[0],p[1],z1]),mix(o.roof?hx(o.roof):base,d,1.06));cx.globalAlpha=1;}});}
  /* a frustum: two rectangles one over the other (a car's cabin), sides in glass, the roof in the body colour */
  function cabin(o,d,items){const mk=(len,w,off)=>{const cx_=o.x+o.hx*off,cy_=o.y+o.hy*off,lx=o.hx*len/2,ly=o.hy*len/2,wx=o.hy*w/2,wy=-o.hx*w/2;return[[cx_-lx-wx,cy_-ly-wy],[cx_+lx-wx,cy_+ly-wy],[cx_+lx+wx,cy_+ly+wy],[cx_-lx+wx,cy_-ly+wy]];};
    const Bt=mk(o.l0,o.w0,o.off0),Tp=mk(o.l1,o.w1,o.off1),za=o.z0,zb=o.z1,body=hx(o.col),gl=hx(o.glass||'#4d555b');
    items.push({d,draw:()=>{const mxc=(Bt[0][0]+Bt[2][0])/2,myc=(Bt[0][1]+Bt[2][1])/2,fs=[];
      for(let i=0;i<4;i++){const a=Bt[i],b=Bt[(i+1)%4],a2=Tp[i],b2=Tp[(i+1)%4];const ux=b[0]-a[0],uy=b[1]-a[1],vx=a2[0]-a[0],vy=a2[1]-a[1],vz=zb-za;
        let nx=uy*vz,ny=-ux*vz,nz=ux*vy-uy*vx;const fx_=(a[0]+b[0])/2-mxc,fy_=(a[1]+b[1])/2-myc;if(nx*fx_+ny*fy_<0){nx=-nx;ny=-ny;nz=-nz;}
        const px=(a[0]+b[0]+a2[0]+b2[0])/4,py=(a[1]+b[1]+a2[1]+b2[1])/4,pz=(za+zb)/2;if((cam.x-px)*nx+(cam.y-py)*ny+(cam.z-pz)*nz<=0)continue;
        const nl=Math.hypot(nx,ny,nz)||1;fs.push([i,Math.hypot(cam.x-px,cam.y-py),0.78+0.22*((nx*-0.6+ny*-0.8)/nl)+0.1*nz/nl,a,b,a2,b2]);}
      fs.sort((p,q)=>q[1]-p[1]);for(const[i,dd,sh,a,b,a2,b2] of fs)poly3([[a[0],a[1],za],[b[0],b[1],za],[b2[0],b2[1],zb],[a2[0],a2[1],zb]],mix(gl,d,sh));
      if(zb<cam.z)poly3(Tp.map(p=>[p[0],p[1],zb]),mix(body,d,1.04));}});}
  function car(o,items){const d=Math.hypot(o.x-cam.x,o.y-cam.y);if(o.moving&&d<60)NEARV+=(o.bus?3.5:1)/Math.max(9,d*d);if(d>FAR*0.75)return;if(o.moving&&d<(o.bus?9:5))return;
    if(o.bus){bus(o,d,items);return;}
    items.push({d:d+0.02,draw:()=>{const C=clipNear([[-1,-2.4],[1,-2.4],[1,2.4],[-1,2.4]].map(([a,b])=>toC(o.x+o.hx*b+o.hy*a,o.y+o.hy*b-o.hx*a,0.02)));if(path(C)){cx.fillStyle='rgba(40,36,30,.22)';cx.fill();}}});
    if(d<70)for(const[a,b] of [[1.35,0.8],[1.35,-0.8],[-1.35,0.8],[-1.35,-0.8]])box({x:o.x+o.hx*a+o.hy*b,y:o.y+o.hy*a-o.hx*b,hx:o.hx,hy:o.hy,len:0.64,w:0.24,z0:0,z1:0.64,col:'#2a2826'},d+0.01,items);
    box({...o,len:4.4,w:1.78,z0:0.3,z1:0.96,front:d<60?{z0:0.66,z1:0.8,col:'#efe9d8',lights:1}:null,back:d<60?{z0:0.74,z1:0.84,col:'#9c2f27',lights:1}:null},d,items);
    cabin({x:o.x,y:o.y,hx:o.hx,hy:o.hy,col:o.col,l0:2.6,w0:1.66,off0:-0.2,l1:1.6,w1:1.36,off1:-0.38,z0:0.96,z1:1.46},d-0.01,items);}
  function bus(o,d,items){items.push({d:d+0.02,draw:()=>{const C=clipNear([[-1.4,-6.2],[1.4,-6.2],[1.4,6.2],[-1.4,6.2]].map(([a,b])=>toC(o.x+o.hx*b+o.hy*a,o.y+o.hy*b-o.hx*a,0.02)));if(path(C)){cx.fillStyle='rgba(40,36,30,.24)';cx.fill();}}});
    if(d<90)for(const[a,b] of [[4.1,1.15],[4.1,-1.15],[-3.0,1.15],[-3.0,-1.15]])box({x:o.x+o.hx*a+o.hy*b,y:o.y+o.hy*a-o.hx*b,hx:o.hx,hy:o.hy,len:1.0,w:0.32,z0:0,z1:1.0,col:'#2a2826'},d+0.01,items);
    box({...o,len:12,w:2.55,z0:0.32,z1:3.1,col:'#ecebe6',roof:'#d6d4ce',bands:[[0.36,0.95,SC.bus,0.01],[1.2,2.55,'#46505a',0.04]],front:{z0:0.95,z1:2.8,col:'#3c454d',in:0.05},back:{z0:0.7,z1:0.95,col:'#9c2f27',lights:1}},d,items);}
  /* a light-rail train: three sections that follow the track's curve, the line's colour as a stripe under the windows */
  function tram(o,items){const L=centre(r),d=Math.hypot(o.x-cam.x,o.y-cam.y);if(d>FAR*0.8)return;
    for(let k=0;k<3;k++){const s=o.s-o.dir*k*10.9;if(s<0||s>r.len)continue;const P=at(L,s),x=P.x+o.u*P.dy,y=P.y-o.u*P.dx,dd=Math.hypot(x-cam.x,y-cam.y);if(dd<6)continue;
      box({x,y,hx:P.dx*o.dir,hy:P.dy*o.dir,len:10.5,w:2.65,z0:0.35,z1:3.5,col:'#efeeea',roof:'#cfcdc7',bands:[[0.75,0.98,o.col,0.02],[1.25,2.75,'#3f4850',0.05]],front:k===0?{z0:1.0,z1:3.0,col:'#353d44',in:0.06}:null,back:k===2?{z0:1.0,z1:3.0,col:'#353d44',in:0.06}:null},dd,items);
      if(dd<120)box({x,y,hx:P.dx,hy:P.dy,len:1.6,w:1.2,z0:3.5,z1:3.9,col:'#55524d'},dd-0.05,items);}}
  function pole(o,d,items){items.push({d,draw:()=>{const rx=cam.rx*o.w/2,ry=cam.ry*o.w/2;poly3([[o.x-rx,o.y-ry,0],[o.x+rx,o.y+ry,0],[o.x+rx,o.y+ry,o.h],[o.x-rx,o.y-ry,o.h]],mix(hx(o.col),d));
    if(o.head){const hw=0.18;poly3([[o.x-cam.rx*hw,o.y-cam.ry*hw,o.h-0.95],[o.x+cam.rx*hw,o.y+cam.ry*hw,o.h-0.95],[o.x+cam.rx*hw,o.y+cam.ry*hw,o.h],[o.x-cam.rx*hw,o.y-cam.ry*hw,o.h]],mix([42,41,39],d));}}});}
  let SHD=[],OVER=0;
  function tree(t,items){const x=CAN.xy[2*t],y=CAN.xy[2*t+1],d=Math.hypot(x-cam.x,y-cam.y);if(d>FAR*0.8)return;const R=Math.max(1.2,CAN.r[t]/2),th=clamp(R*0.75,1.9,4.2),zc=th+R*0.85;
    if(d<R*1.05){OVER=Math.max(OVER,1-d/(R*1.05));}
    if(d<110)SHD.push([x+R*0.25,y+R*0.35,R*0.92,d]);
    const q=toC(x,y,0);if(q[1]<NEAR+0.5)return;if(Math.abs(q[0]/q[1])*cam.f>Wc/2+cam.f*CAN.r[t]/q[1]+40)return;
    items.push({d,draw:()=>{const W2=Wc/2,f=cam.f,X=W2+q[0]/q[1]*f,tw=Math.max(1,0.34*f/q[1]),yb=cam.hor-(0-cam.z)/q[1]*f,yt=cam.hor-(th+R*0.3-cam.z)/q[1]*f;
      if(d>1.4){cx.fillStyle=mix([104,92,77],d);cx.fillRect(X-tw/2,yt,tw,yb-yt);}
      if(q[1]<R*0.9)return;const Yc=cam.hor-(zc-cam.z)/q[1]*f,Rp=R*f/q[1],sw=Math.sin(t*0.8+x*0.05)*Rp*0.018;
      if(Rp<5){cx.fillStyle=mix([79,138,70],d);cx.beginPath();cx.ellipse(X+sw,Yc,Rp,Rp*0.9,0,0,7);cx.fill();return;}
      const blob=(ox,oy,rr,c3)=>{cx.fillStyle=mix(c3,d);cx.beginPath();cx.ellipse(X+sw*(1+oy)+ox*Rp,Yc+oy*Rp,rr*Rp,rr*Rp*0.86,0,0,7);cx.fill();};
      const k=h1(t*0.71);blob(0,0.05,0.95,[70,126,62]);for(let m=0;m<5;m++){const a=k*6.28+m*1.256;blob(Math.cos(a)*0.45,Math.sin(a)*0.32-0.05,0.55,m%2?[78,140,69]:[66,120,60]);}
      blob(-0.25,-0.32,0.48,[104,164,88]);blob(0.18,-0.42,0.32,[124,180,102]);}});}
  /* a person, drawn facing the camera: shadow, legs that swing when walking, body, arms, head with hair */
  function person(o,items){const d=Math.hypot(o.x-cam.x,o.y-cam.y);if(d>130||d<1.3)return;const q=toC(o.x,o.y,0);if(q[1]<NEAR+0.8)return;const sc=cam.f/q[1],X=Wc/2+q[0]*sc;if(X<-40||X>Wc+40)return;
    items.push({d,draw:()=>{const H=o.h,Y=z=>cam.hor-(z-cam.z)*sc,m=v=>v*sc;const vx=(o.x-cam.x)/d,vy=(o.y-cam.y)/d,sid=o.mv?Math.abs(o.hx*vy-o.hy*vx):0,ph=o.ph,sw=o.mv?Math.sin(ph):0;
      cx.fillStyle='rgba(40,36,30,'+(0.2*(1-fogK(d))).toFixed(3)+')';cx.beginPath();cx.ellipse(X,Y(0),m(0.3),Math.max(0.5,m(0.3)*cam.z/q[1]),0,0,7);cx.fill();
      const hip=H*0.5,sh=H*0.81,lw=Math.max(0.8,m(0.12)),bot=mix(hx(o.bot),d),top=mix(hx(o.top),d),skin=mix(hx(o.skin),d);
      cx.lineCap='round';cx.strokeStyle=bot;cx.lineWidth=lw;
      for(const k of [-1,1]){const fx=m(0.07*k+0.2*sw*k*sid),lift=o.mv?Math.max(0,0.06*sw*k):0;cx.beginPath();cx.moveTo(X+m(0.07*k),Y(hip));cx.lineTo(X+fx,Y(0.04+lift));cx.stroke();}
      cx.fillStyle=top;cx.beginPath();cx.moveTo(X-m(0.17),Y(hip-0.02));cx.lineTo(X+m(0.17),Y(hip-0.02));cx.lineTo(X+m(0.21),Y(sh));cx.quadraticCurveTo(X,Y(sh+0.05),X-m(0.21),Y(sh));cx.closePath();cx.fill();
      cx.strokeStyle=top;cx.lineWidth=Math.max(0.7,m(0.09));for(const k of [-1,1]){cx.beginPath();cx.moveTo(X+m(0.2*k),Y(sh-0.03));cx.lineTo(X+m(0.23*k-0.14*sw*k*sid),Y(hip+0.02));cx.stroke();}
      const hr=Math.max(0.8,m(0.105)),hy_=Y(H*0.915);cx.fillStyle=mix(hx(o.hair),d);cx.beginPath();cx.ellipse(X,hy_-hr*0.12,hr*1.02,hr*1.02,0,0,7);cx.fill();
      cx.fillStyle=skin;cx.beginPath();cx.ellipse(X,hy_+hr*0.1,hr*0.9,hr*0.92,0,0,7);cx.fill();
      if(o.bag&&sc>12){cx.fillStyle=mix([70,64,58],d);cx.fillRect(X+m(0.18),Y(hip+0.05),m(0.14),m(0.22));}}});}
  /* a rider: two wheels seen at their angle to the camera, the frame, and a rider leaning over the bars */
  function rider(o,items){const d=Math.hypot(o.x-cam.x,o.y-cam.y);if(d>140||d<2.2)return;const q=toC(o.x,o.y,0);if(q[1]<NEAR+1)return;if(Math.abs(q[0]/q[1])*cam.f>Wc/2+60)return;
    items.push({d,draw:()=>{const P=(a,z)=>[o.x+o.hx*a,o.y+o.hy*a,z],R=0.34,ink=mix([50,48,46],d),vx=(o.x-cam.x)/d,vy=(o.y-cam.y)/d,si=Math.max(0.08,Math.abs(o.hx*vy-o.hy*vx));
      cx.fillStyle='rgba(40,36,30,'+(0.18*(1-fogK(d))).toFixed(3)+')';const g=toC(o.x,o.y,0.01);if(g[1]>NEAR){const s0=cam.f/g[1];cx.beginPath();cx.ellipse(Wc/2+g[0]*s0,cam.hor-(0.01-cam.z)*s0,Math.max(1,s0*0.6*si+s0*0.2),Math.max(0.5,s0*0.2*cam.z/g[1]),0,0,7);cx.fill();}
      for(const a of [0.55,-0.55]){const w=toC(...P(a,R));if(w[1]<NEAR)continue;const s=cam.f/w[1];cx.beginPath();cx.ellipse(Wc/2+w[0]*s,cam.hor-(R-cam.z)*s,Math.max(0.6,R*s*si),R*s,0,0,7);cx.strokeStyle=ink;cx.lineWidth=Math.max(0.7,0.05*s);cx.stroke();}
      line3(P(-0.55,R),P(-0.12,0.95),0.04,ink);line3(P(-0.12,0.95),P(0.45,1.02),0.04,ink);line3(P(0.45,1.02),P(0.55,R),0.04,ink);line3(P(-0.12,0.95),P(0.05,R),0.04,ink);
      const top=mix(hx(o.top),d),bot=mix(hx(o.bot),d);line3(P(-0.1,1.0),P(0.12,0.38+0.12*Math.sin(o.ph)),0.12,bot);line3(P(-0.05,1.0),P(0.2,1.5),0.3,top);line3(P(0.2,1.48),P(0.44,1.05),0.08,top);
      const hd=toC(...P(0.27,1.68));if(hd[1]>NEAR){const s=cam.f/hd[1];cx.fillStyle=mix(hx(o.hair),d);cx.beginPath();cx.ellipse(Wc/2+hd[0]*s,cam.hor-(1.68-cam.z)*s,Math.max(0.8,0.11*s),Math.max(0.8,0.11*s),0,0,7);cx.fill();}}});}
  function buildings(items){const R=FAR*0.85;const{xy,st,ex}=BL.bld;
    near(BG,cam.x,cam.y,R,i=>{const d0=Math.hypot(BLD_CX[i]-cam.x,BLD_CY[i]-cam.y);if(d0>R)return;const a=st[i],b=st[i+1],n=(b-a)/2;if(n<3)return;
      let area=0;for(let q=0;q<n;q++){const p=a+2*q,s=a+2*((q+1)%n);area+=xy[p]*xy[s+1]-xy[s]*xy[p+1];}const sg=area>0?1:-1;const fl=Math.max(1,ex[i]||1),h=fl*FL,Sy=bStyle(i,fl),base=Sy.base;
      for(let q=0;q<n;q++){const p=a+2*q,s=a+2*((q+1)%n);const x0=xy[p],y0=xy[p+1],x1=xy[s],y1=xy[s+1];let nx=(y1-y0)*sg,ny=-(x1-x0)*sg;const wl=Math.hypot(nx,ny);if(wl<0.6)continue;nx/=wl;ny/=wl;
        if((cam.x-x0)*nx+(cam.y-y0)*ny<=0.05)continue;const dm=Math.hypot((x0+x1)/2-cam.x,(y0+y1)/2-cam.y);const pieces=dm<90?Math.max(1,Math.ceil(wl/7)):dm<180?Math.max(1,Math.ceil(wl/20)):1;
        const sh=0.8+0.2*(nx*-0.6+ny*-0.8);
        for(let k=0;k<pieces;k++){const f0=k/pieces,f1=(k+1)/pieces,ax=x0+(x1-x0)*f0,ay=y0+(y1-y0)*f0,bx=x0+(x1-x0)*f1,by=y0+(y1-y0)*f1,mx=(ax+bx)/2,my=(ay+by)/2,d=Math.hypot(mx-cam.x,my-cam.y);
          const C0=toC(ax,ay,0),C1=toC(bx,by,0);if(C0[1]<NEAR&&C1[1]<NEAR)continue;
          if(C0[1]>NEAR&&C1[1]>NEAR){const X0=C0[0]/C0[1],X1=C1[0]/C1[1],lim=Wc/2/cam.f+0.2;if((X0>lim&&X1>lim)||(X0<-lim&&X1<-lim))continue;}
          const shop=d<120?shopNear(mx+nx*3,my+ny*3):0,pl=Math.hypot(bx-ax,by-ay),sd=h1(i*7.3+q*1.7+k);
          /* café tables out on the sidewalk, close up */
          if(shop===2&&d<50&&pl>3)for(let m=0;m<Math.min(2,Math.floor(pl/3.5));m++){const f=(m+0.5)/Math.max(1,Math.min(2,Math.floor(pl/3.5))),tx=ax+(bx-ax)*f+nx*1.7,ty=ay+(by-ay)*f+ny*1.7,dd=Math.hypot(tx-cam.x,ty-cam.y);
            box({x:tx,y:ty,hx:nx,hy:ny,len:0.7,w:0.7,z0:0.7,z1:0.75,col:'#6a645b'},dd,items);box({x:tx,y:ty,hx:nx,hy:ny,len:0.08,w:0.08,z0:0,z1:0.7,col:'#4a4640'},dd+0.01,items);
            for(const e2 of [-0.62,0.62])box({x:tx+(by-ay)/pl*e2,y:ty-(bx-ax)/pl*e2,hx:nx,hy:ny,len:0.42,w:0.42,z0:0.42,z1:0.46,col:'#8a8378'},dd+0.02,items);}
          items.push({d,draw:()=>{const col=mix(base,d,sh);poly3([[ax,ay,0],[bx,by,0],[bx,by,h],[ax,ay,h]],col);
            const band=(z0,z1,c3,f0,f1)=>{const p=f=>[ax+(bx-ax)*f,ay+(by-ay)*f],P0=p(f0==null?0:f0),P1=p(f1==null?1:f1);poly3([[P0[0],P0[1],z0],[P1[0],P1[1],z0],[P1[0],P1[1],z1],[P0[0],P0[1],z1]],c3);};
            if(d<80)band(0,0.32,mix(base,d,sh*0.8));
            if(Sy.kind===3&&d<170){const lc=mix([118,132,140],d,sh);for(let fz=1;fz<Math.min(fl,45);fz++)band(fz*FL-0.1,fz*FL+0.12,lc);}
            if(d>95)return;
            if(!shop&&Sy.pil&&d<85){band(0,2.7,mix(base,d,sh*0.42));const nc=Math.max(1,Math.round(pl/3.6));for(let m=0;m<=nc;m++){const f=m/nc;band(0,2.7,mix(base,d,sh),Math.max(0,f-0.18/pl),Math.min(1,f+0.18/pl));}}
            if(shop){poly3([[ax,ay,0],[bx,by,0],[bx,by,3.0],[ax,ay,3.0]],mix(rgb('glass'),d,sh*0.95));
              if(d<55){const nm=Math.max(1,Math.round(pl/2.4));for(let m=1;m<nm;m++){const f=m/nm,px=ax+(bx-ax)*f,py=ay+(by-ay)*f,ux=(bx-ax)/pl*0.05,uy=(by-ay)/pl*0.05;poly3([[px-ux,py-uy,0],[px+ux,py+uy,0],[px+ux,py+uy,3.0],[px-ux,py-uy,3.0]],mix([111,107,100],d,sh));}}
              poly3([[ax,ay,3.0],[bx,by,3.0],[bx,by,3.6],[ax,ay,3.6]],mix([63,61,57],d,sh));
              if(pl>2.5){const g0=0.5-Math.min(0.32,1.6/pl),g1=1-g0,p0x=ax+(bx-ax)*g0,p0y=ay+(by-ay)*g0,p1x=ax+(bx-ax)*g1,p1y=ay+(by-ay)*g1;poly3([[p0x,p0y,3.18],[p1x,p1y,3.18],[p1x,p1y,3.42],[p0x,p0y,3.42]],mix([233,228,217],d,sh));}
              if(sd<0.55&&d<80)poly3([[ax,ay,2.95],[bx,by,2.95],[bx+nx*1.3,by+ny*1.3,2.45],[ax+nx*1.3,ay+ny*1.3,2.45]],mix(hx(pick(AWN,sd*1.8)),d,0.92));}
            if(d<75&&Sy.kind!==3){const f0=shop||Sy.pil?1:0,top=Math.min(fl,14);
              if(Sy.balc){const glass=mix([93,98,102],d,sh),lite=mix(base,d,Math.min(1.14,sh*1.1)),shd=mix(base,d,sh*0.66),ox=nx*0.9,oy=ny*0.9;
                for(let fz=Math.max(1,f0);fz<top;fz++){const z=fz*FL;band(z+1.15,z+2.6,glass,0.06,0.94);
                  if(cam.z<z+0.05)poly3([[ax,ay,z+0.05],[bx,by,z+0.05],[bx+ox,by+oy,z+0.05],[ax+ox,ay+oy,z+0.05]],shd);
                  poly3([[ax+ox,ay+oy,z+0.05],[bx+ox,by+oy,z+0.05],[bx+ox,by+oy,z+1.05],[ax+ox,ay+oy,z+1.05]],lite);}}
              else{const wc=Sy.kind===2?mix([104,110,115],d,sh):Sy.kind===4?mix(base,d,sh*0.6):mix(base,d,sh*0.74),ww=Sy.kind===4?0.9:Sy.kind===2?1.6:1.2;const nw=Math.floor(pl/3);if(nw>=1){const off0=(pl-nw*3)/2;
                for(let fz=f0;fz<top;fz++){const z0=fz*FL+(Sy.kind===4?0.8:0.95),z1=z0+(Sy.kind===4?1.6:1.35);for(let w=0;w<nw;w++){const t0=(off0+w*3+1.5-ww/2)/pl,t1=(off0+w*3+1.5+ww/2)/pl;band(z0,z1,wc,t0,t1);}}}}}}});}}});}
  /* moving traffic, by lane: cars and buses; trains on the light-rail strip */
  function traffic(items,bi0){const B=SEC.blocks(r),L=centre(r);for(let bi=Math.max(0,bi0-2);bi<B.length;bi++){const blk=B[bi];if(blk.a>c+FAR*0.75)break;if(blk.b<c-FAR*0.6)continue;
    const Mo=SEC.model(r,blk);if(Mo.ped||Mo.part)continue;const Ls=lay(Mo),span=Math.max(20,bEnd(B,bi)-blk.a);const F=Mo.F;
    for(const dir of Mo.ow?[1]:[-1,1]){const lanes=Ls.filter(o=>o.q.k==='lane'&&o.q.dir===dir);if(!lanes.length)continue;
      const busL=lanes.find(o=>o.q.bus),gen=lanes.filter(o=>!o.q.bus),flow=(F.veh||0)/16*(Mo.ow?1:0.5),vC=8.3,vB=6.5;
      const put=(lane,dens,v,bus,seed)=>{if(dens<=0)return;const n=Math.floor(span*dens+h1(seed));for(let k=0;k<n;k++){const jit=h1(seed*7+k)*0.6;let s=((k+jit)/n*span+dir*v*t)%span;if(s<0)s+=span;s+=blk.a;
        const mid=(lane.u0+lane.u1)/2,P=at(L,s);car({x:P.x+mid*P.dy,y:P.y-mid*P.dx,hx:P.dx*dir,hy:P.dy*dir,col:CARS[Math.floor(h1(seed+k*3.1)*CARS.length)],bus,moving:true},items);}};
      gen.forEach((ln,li)=>put(ln,flow/3600/vC/gen.length,vC,false,bi*101+li*13+(dir+2)*7));
      const pk=Mo.pk||0;if(pk>0){const ln=busL||(dir===1?gen[gen.length-1]:gen[0]);if(ln)put(ln,pk/3600/vB,vB,true,bi*53+(dir+2)*29+5);}}}
    /* trains: every TRAM_HW seconds each way along the whole street, drawn where the block under them has the rail strip */
    const per=TRAM_V*TRAM_HW;for(const dir of [1,-1]){let s0=(h1(r.sid*3.7+dir)*per+dir*TRAM_V*t)%per;if(s0<0)s0+=per;
      for(let s=s0-per*Math.ceil((c+FAR)/per+1);s<c+FAR;s+=per){if(s<c-FAR*0.5||s<0||s>r.len)continue;const bi=blockAt(s),Mo=SEC.model(r,B[bi]),rs=lay(Mo).find(o=>o.q.k==='rail');if(!rs)continue;
        const mid=(rs.u0+rs.u1)/2,P=at(L,s);tram({s,dir,u:mid+1.9*dir,x:P.x+(mid+1.9*dir)*P.dy,y:P.y-(mid+1.9*dir)*P.dx,col:LINECOL[rs.q.line]||'#77746c'},items);}}}
  /* people on the sidewalks and the boulevard walkway (more where there are more shops), riders on bike paths, people at stops */
  function crowd(items){const B=SEC.blocks(r),L=centre(r),R=125;
    for(let bi=0;bi<B.length;bi++){const blk=B[bi],a=blk.a,b=bEnd(B,bi);if(b<c-R||a>c+R)continue;const Mo=SEC.model(r,blk),Ls=lay(Mo),F=Mo.F||{},span=Math.max(10,b-a),act=Math.min(20,F.act||0);
      const strips=[];for(const o of Ls){const q=o.q;
        if(q.k==='sw'){const bw=q.bike?q.bike.w:0;let p0=o.u0,p1=o.u1;if(q.flex){p0+=0.6;p1-=0.6;}else if(q.side<0){p1-=bw+0.55;p0+=0.4;}else{p0+=bw+0.55;p1-=0.4;}if(p1-p0>0.4)strips.push([p0,p1,1]);
          if(q.bike)strips.push(q.flex?[-q.bike.w/2+0.4,q.bike.w/2-0.4,2,q.bike.two]:q.side<0?[o.u1-bw+0.35,o.u1-0.35,2,q.bike.two,-1]:[o.u0+0.35,o.u0+bw-0.35,2,q.bike.two,1]);}
        else if(q.k==='median'&&q.walk){const mid=(o.u0+o.u1)/2,w=Math.min(4,(o.u1-o.u0)*0.4);strips.push([mid-w/2+0.4,mid+w/2-0.4,1]);}
        else if(q.k==='paving')strips.push([o.u0+0.5,o.u1-0.5,1]);
        else if(q.k==='bike')strips.push([o.u0+0.35,o.u1-0.35,2,q.two,q.side||1]);}
      strips.forEach((sp,si)=>{const[p0,p1,kind]=sp,seedB=bi*977+si*131;
        const dens=kind===1?(Mo.ped?2.6:1)*(1.2+0.95*act):0.8;const n=Math.min(48,Math.floor(span/100*dens+h1(seedB)));
        for(let k=0;k<n;k++){const z=seedB*13+k*7.1,mv=kind===2||h1(z)<0.72,v=kind===2?3.6+h1(z+5)*1.6:1.1+h1(z+1)*0.45,dr=kind===2?(sp[3]?(h1(z+2)<0.5?1:-1):(sp[4]||1)):(h1(z+2)<0.5?1:-1);
          let s=h1(z+3)*span;if(mv){s=(s+dr*v*t)%span;if(s<0)s+=span;}s+=a;if(Math.abs(s-c)>R)continue;if(L.JX.some(j=>Math.abs(s-j.c)<j.hw+1.2))continue;let uu=p0+(p1-p0)*h1(z+4);
          const P=at(L,s);let x=P.x+uu*P.dy,y=P.y-uu*P.dx;if(Math.hypot(x-cam.x,y-cam.y)<1.6)continue;
          const o={x,y,hx:P.dx*dr,hy:P.dy*dr,mv,ph:(s*(kind===2?1.4:2.3))%(Math.PI*2),h:1.56+h1(z+6)*0.3,top:pick(TOPS,h1(z+7)),bot:pick(BOTS,h1(z+8)),skin:pick(SKIN,h1(z+9)),hair:pick(HAIR,h1(z+10)),bag:h1(z+11)<0.25};
          if(kind===2)rider(o,items);else person(o,items);}});}
    for(let i=0;i<NSTOP;i++){const x=BUSSTOPS.xy[2*i],y=BUSSTOPS.xy[2*i+1];if(Math.abs(x-cam.x)>120||Math.abs(y-cam.y)>120)continue;const P=at(L,c),n=1+Math.floor(h1(i*5.3)*3);
      for(let k=0;k<n;k++){const z=i*31+k*3.3,o_=(k-n/2)*0.8+h1(z)*0.4;person({x:x+P.dx*o_+P.dy*(h1(z+1)-0.5)*0.8,y:y+P.dy*o_-P.dx*(h1(z+1)-0.5)*0.8,hx:P.dx,hy:P.dy,mv:false,ph:0,h:1.55+h1(z+2)*0.3,top:pick(TOPS,h1(z+3)),bot:pick(BOTS,h1(z+4)),skin:pick(SKIN,h1(z+5)),hair:pick(HAIR,h1(z+6)),bag:h1(z+7)<0.4},items);}}}

  /* ---------- one frame ---------- */
  function render(){if(!on||!cx||Wc<10||Hc<10)return;const bi=place();
    const key=r.sid+'|'+Math.round(c/40)+'|'+S.future+'|'+dw;if(key!==gKey){gKey=key;const P=at(centre(r),clamp(c+dw*FAR*0.4,0,r.len));G=ground(r,c-FAR-40,c+FAR+40,P.x,P.y,FAR*0.95);}
    cx.setTransform(DPR,0,0,DPR,0,0);const hr=cam.hor;{const sk=cx.createLinearGradient(0,0,0,hr);sk.addColorStop(0,'rgb(214,224,230)');sk.addColorStop(0.7,'rgb(236,238,236)');sk.addColorStop(1,'rgb('+HAZE.join(',')+')');cx.fillStyle=sk;}cx.fillRect(0,0,Wc,hr+1);cx.fillStyle='rgb('+GRND.join(',')+')';cx.fillRect(0,hr,Wc,Hc-hr);
    for(const g of G.polys){const d=Math.hypot(g.mx-cam.x,g.my-cam.y);if(d>FAR*1.4&&g.layer>1)continue;const P=[];for(let i=0;i<g.pts.length;i+=2)P.push(toC(g.pts[i],g.pts[i+1],0));const C=clipNear(P);if(!path(C))continue;
      cx.globalAlpha=g.a;cx.fillStyle=mix(g.col,g.layer===1?Math.max(60,d*0.5):d);cx.fill();}cx.globalAlpha=1;
    const hz=cx.createLinearGradient(0,hr-2,0,hr+Math.max(24,Hc*0.06));hz.addColorStop(0,'rgba('+HAZE.join(',')+',.95)');hz.addColorStop(1,'rgba('+HAZE.join(',')+',0)');cx.fillStyle=hz;cx.fillRect(0,hr-2,Wc,Math.max(26,Hc*0.06)+2);
    const items=[];SHD=[];OVER=0;buildings(items);
    const R=FAR*0.8,g0=CAN.cell;{const gx0=Math.max(0,Math.floor((cam.x-R)/g0)-CAN.x0),gx1=Math.min(CAN.nx-1,Math.floor((cam.x+R)/g0)-CAN.x0),gy0=Math.max(0,Math.floor((cam.y-R)/g0)-CAN.y0),gy1=Math.min(CAN.ny-1,Math.floor((cam.y+R)/g0)-CAN.y0);
      for(let gy=gy0;gy<=gy1;gy++)for(let gx=gx0;gx<=gx1;gx++){const cid=gy*CAN.nx+gx;for(let k=CAN.start[cid];k<CAN.start[cid+1];k++)tree(k,items);}}
    for(const o of G.stat){if(o.k==='wire'){const mx=(o.a[0]+o.b[0])/2,my=(o.a[1]+o.b[1])/2,d=Math.hypot(mx-cam.x,my-cam.y);if(d>FAR*0.7)continue;items.push({d:d-0.2,draw:()=>line3(o.a,o.b,o.w,mix(hx(o.col),d))});continue;}
      const d=Math.hypot(o.x-cam.x,o.y-cam.y);if(d>FAR*0.8)continue;if(o.k==='car')car(o,items);
      else if(o.k==='lamp'){if(d>160)continue;pole({x:o.x,y:o.y,h:6.2,w:0.13,col:'#5f5c57'},d,items);items.push({d:d-0.01,draw:()=>{const col=mix([95,92,87],d);line3([o.x,o.y,6.1],[o.x+o.ax*1.5,o.y+o.ay*1.5,6.35],0.07,col);line3([o.x+o.ax*1.3,o.y+o.ay*1.3,6.3],[o.x+o.ax*1.8,o.y+o.ay*1.8,6.3],0.16,mix([70,68,64],d));}});}
      else if(o.k==='bench'){if(d>70)continue;box({x:o.x,y:o.y,hx:o.hx,hy:o.hy,len:1.8,w:0.45,z0:0.4,z1:0.46,col:'#8a7458'},d,items);box({x:o.x-o.nx*0.22,y:o.y-o.ny*0.22,hx:o.hx,hy:o.hy,len:1.8,w:0.06,z0:0.5,z1:0.85,col:'#7d684f'},d+0.01,items);
        for(const e of [-0.75,0.75])box({x:o.x+o.hx*e,y:o.y+o.hy*e,hx:o.hx,hy:o.hy,len:0.08,w:0.4,z0:0,z1:0.4,col:'#4a4640'},d+0.02,items);}
      else pole(o,d,items);}
    signs(items);
    for(let k=0;k<SIG.length/2;k++){const x=SIG[2*k],y=SIG[2*k+1];if(Math.abs(x-cam.x)>180||Math.abs(y-cam.y)>180)continue;pole({x,y,h:3.9,w:0.14,col:'#4a4844',head:true},Math.hypot(x-cam.x,y-cam.y),items);}
    for(let i=0;i<NSTOP;i++){const x=BUSSTOPS.xy[2*i],y=BUSSTOPS.xy[2*i+1];if(Math.abs(x-cam.x)>180||Math.abs(y-cam.y)>180)continue;const d=Math.hypot(x-cam.x,y-cam.y);const P=at(centre(r),c);
      box({x,y,hx:P.dx,hy:P.dy,len:3.4,w:1.4,z0:0.05,z1:2.5,col:'#b9c6cc',alpha:0.5},d,items);pole({x:x+P.dx*2.2,y:y+P.dy*2.2,h:2.9,w:0.1,col:SC.bus,head:false},d-0.05,items);}
    NEARV=0;traffic(items,bi);crowd(items);
    for(const[x,y,R_,d] of SHD){const P=[];for(let k=0;k<14;k++){const a=k/14*6.2832;P.push(toC(x+Math.cos(a)*R_,y+Math.sin(a)*R_*0.9,0.015));}const C=clipNear(P);if(!path(C))continue;cx.fillStyle='rgba(38,48,30,'+(0.17*(1-fogK(d))).toFixed(3)+')';cx.fill();}
    items.sort((p,q)=>q.d-p.d);for(const it of items)it.draw();
    if(OVER>0.02){const g=cx.createLinearGradient(0,0,0,Hc*0.42);g.addColorStop(0,'rgba(62,112,56,'+(0.85*Math.min(1,OVER*1.6)).toFixed(2)+')');g.addColorStop(1,'rgba(62,112,56,0)');cx.fillStyle=g;cx.fillRect(0,0,Wc,Hc*0.42);}
    planMark();hudTick(bi);sound(bi);}

  /* ---------- the sound of the street: off until asked for. Traffic is a low rumble at the block's noise level (CNOSSOS dB on
     the sidewalk), tyres hiss louder as cars and buses pass close, birds sing where the street is quiet and shaded, and footsteps
     (or wind, riding) follow your pace. Built from noise and tones in the browser; nothing is recorded */
  function auInit(){if(AU)return AU;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return null;const a=new AC(),sr=a.sampleRate,buf=a.createBuffer(1,sr*2,sr),dd=buf.getChannelData(0);let l=0;
    for(let i=0;i<dd.length;i++){const w=Math.random()*2-1;l=(l+0.02*w)/1.02;dd[i]=l*3.5;}
    const wb=a.createBuffer(1,sr*2,sr),wd=wb.getChannelData(0);for(let i=0;i<wd.length;i++)wd[i]=Math.random()*2-1;
    const mk=(b,type,f,q)=>{const s0=a.createBufferSource();s0.buffer=b;s0.loop=true;const fl=a.createBiquadFilter();fl.type=type;fl.frequency.value=f;if(q)fl.Q.value=q;const g=a.createGain();g.gain.value=0;s0.connect(fl);fl.connect(g);s0.start();return{fl,g};};
    const master=a.createGain();master.gain.value=0.7;master.connect(a.destination);const rum=mk(buf,'lowpass',520),hiss=mk(wb,'bandpass',2400,0.7),wind=mk(wb,'lowpass',900);
    rum.g.connect(master);hiss.g.connect(master);wind.g.connect(master);AU={a,master,rum,hiss,wind,nextBird:0,wb};return AU;}
  function chirp(A,when,f0,f1,dur,vol){const o=A.a.createOscillator(),g=A.a.createGain();o.type='sine';o.frequency.setValueAtTime(f0,when);o.frequency.exponentialRampToValueAtTime(f1,when+dur);
    g.gain.setValueAtTime(0,when);g.gain.linearRampToValueAtTime(vol,when+dur*0.2);g.gain.exponentialRampToValueAtTime(0.0001,when+dur);o.connect(g);g.connect(A.master);o.start(when);o.stop(when+dur+0.02);}
  function stepSound(A,when,vol){const s0=A.a.createBufferSource();s0.buffer=A.wb;const fl=A.a.createBiquadFilter();fl.type='lowpass';fl.frequency.value=700;const g=A.a.createGain();
    g.gain.setValueAtTime(vol,when);g.gain.exponentialRampToValueAtTime(0.0001,when+0.09);s0.connect(fl);fl.connect(g);g.connect(A.master);s0.start(when,Math.random()*1.5,0.1);}
  function sound(bi){if(!snd||!AU)return;const A=AU,now=A.a.currentTime,Mo=SEC.model(r,SEC.blocks(r)[bi]),F=Mo.F||{},db=F.db||55;
    const base=clamp((db-50)/26,0,1),near=clamp(NEARV*6,0,1);
    A.rum.g.gain.setTargetAtTime(0.05+0.5*base*base+0.25*near,now,0.4);A.rum.fl.frequency.setTargetAtTime(380+500*base+500*near,now,0.4);
    A.hiss.g.gain.setTargetAtTime(0.012+0.11*near+0.03*base,now,0.15);
    A.wind.g.gain.setTargetAtTime(mode==='bike'?0.06*vk*spd/2:0,now,0.3);
    const quiet=db<60&&(F.shade||0)>=35;if(quiet&&now>A.nextBird){const f=2600+Math.random()*1800,n=2+Math.floor(Math.random()*4);for(let k=0;k<n;k++)chirp(A,now+k*0.13,f*(1+0.08*Math.sin(k)),f*1.25,0.09,0.035*(1-base));A.nextBird=now+1.2+Math.random()*(db<55?2.5:5);}}
  function soundOn(v){snd=v;if(v){const A=auInit();if(!A){snd=false;return;}if(A.a.state==='suspended')A.a.resume();A.master.gain.setTargetAtTime(0.7,A.a.currentTime,0.2);}
    else if(AU)AU.master.gain.setTargetAtTime(0,AU.a.currentTime,0.15);}
  let lastStep=0;
  /* ---------- loop, input ---------- */
  const atEnd=()=>dw>0?c>=r.len-0.01:c<=0.01;
  function loop(ts){raf=0;if(!on)return;const dt=last?Math.min(0.1,(ts-last)/1000):0;last=ts;const vmax=(mode==='bike'?VB:VW)*spd;
    vk+=((play?1:0)-vk)*Math.min(1,dt*2.6);if(vk<0.002&&!play)vk=0;
    if(vk>0){c=clamp(c+dw*vmax*vk*dt,0,r.len);const bi=blockAt(c);if(WALK.cur&&WALK.cur.r===r&&WALK.cur.i!==bi)WALK.follow(bi);if(atEnd()){play=false;vk=0;hudSync();}}
    if(snd&&AU&&mode==='walk'&&vk>0.25&&Math.abs(c-lastStep)>=0.74){lastStep=c;stepSound(AU,AU.a.currentTime+0.01,0.05*vk);}
    t+=dt;if(!drag&&(play||spin)&&Math.abs(yawOff)>0.001){yawOff*=Math.pow(spin?0.18:0.35,dt);if(spin&&Math.abs(yawOff)<0.01){spin=false;yawOff=0;}}
    if(u!=null){const tu=cam.tu==null?u:cam.tu,stp=vmax*vk*dt*0.45+0.6*dt;u+=clamp(tu-u,-stp,stp);}
    render();raf=requestAnimationFrame(loop);}
  const kick=()=>{dirty=true;if(!raf&&on)raf=requestAnimationFrame(loop);};
  function size(){if(!cv)return;const mr=mapEl.getBoundingClientRect();let h=mr.height;if(drawerOpen()&&drawerEl.offsetHeight){const top=drawerEl.offsetTop;if(top>40&&top<h)h=top;}
    h=Math.max(120,h);DPR=Math.min(window.devicePixelRatio||1,1.5);Wc=mr.width;Hc=h;cv.style.height=h+'px';cv.width=Math.round(Wc*DPR);cv.height=Math.round(Hc*DPR);
    hud.style.maxWidth=(Wc-24)+'px';hud.style.bottom=Math.max(8,mr.height-h+10)+'px';if(jel){jel.style.height=h+'px';}jKey='';kick();}
  function build(){if(cv)return;cv=document.createElement('canvas');cv.id='eye';cv.setAttribute('role','img');cv.setAttribute('aria-label','הרחוב בגובה העיניים');cx=cv.getContext('2d');
    hud=document.createElement('div');hud.id='eyehud';jel=document.createElement('div');jel.id='eyej';mapEl.appendChild(cv);mapEl.appendChild(jel);mapEl.appendChild(hud);
    cv.addEventListener('pointerdown',ev=>{drag={x:ev.clientX,y0:yawOff};try{cv.setPointerCapture(ev.pointerId);}catch(e){}hint=false;hudSync();kick();});
    cv.addEventListener('pointermove',ev=>{if(!drag)return;yawOff=clamp(drag.y0-(ev.clientX-drag.x)/Math.max(200,Wc)*2.2,-Math.PI,Math.PI);kick();});
    const up=()=>{drag=null;kick();};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
    cv.addEventListener('wheel',ev=>{ev.preventDefault();if(Math.abs(ev.deltaY)<2)return;step(ev.deltaY>0?3:-3);hint=false;},{passive:false});
    jel.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-arm]');if(!b)return;ev.preventDefault();const a=jArms[+b.dataset.arm];if(a)turn(a);});
    window.addEventListener('resize',()=>{if(on)size();});
    if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>{if(on)size();}).observe(drawerEl);}
  function step(ds){c=clamp(c+ds*dw,0,r.len);const bi=blockAt(c);if(WALK.cur&&WALK.cur.i!==bi)WALK.follow(bi);kick();}

  /* ---------- junctions: the cross street named over the picture, a turn button on each side ---------- */
  /* the next junction ahead, from 90 m (120 m on a bike) until the far side of it, with its arms sorted to right, left and ahead */
  function nextJ(){const L=centre(r),look=mode==='bike'?130:90;let best=null;
    for(const j of L.J){const rel=(j.c-c)*dw;if(rel<-(j.hw+1.5)||rel>look)continue;if(!best||rel<best.rel)best={j,rel};}if(!best)return null;
    const j=best.j,o=armsOf(j);return{j,rel:best.rel,...o,end:dw>0?j.c>r.len-20:j.c<20};}
  /* a junction's named arms, as the walker sees them: to the right, to the left, straight ahead (behind ones are dropped) */
  function armsOf(j){const L=centre(r),P=at(L,j.c),hx_=P.dx*dw,hy_=P.dy*dw,R=[],Lf=[],A=[];const seen=new Map();
    /* straight on is one arm only: of those within about 40 degrees, the most aligned, a main street first when two are nearly even, and
       on a bike one that may be ridden into before one that may not. The others there are slight turns to their side */
    const cand=[];for(const a of j.arms){if(!armOk(a.e)||(r.i>=0&&EROAD[a.e]===r.i))continue;const nm=armName(a.e);if(nm===r.name)continue;const dot=a.ux*hx_+a.uy*hy_,cr=a.ux*hy_-a.uy*hx_;if(dot<-0.75)continue;cand.push({...a,name:nm,dot,cr,no:mode==='bike'&&!rideArm(a)});}
    const rank=a=>a.dot+(EROAD[a.e]>=0?0.12:0)-(a.no?1:0);let best=null;for(const a of cand)if(a.dot>0.75&&(!best||rank(a)>rank(best)))best=a;
    /* a street met twice on one side is named once, by the arm that is open */
    for(const a of cand){const k=a===best?'A':a.cr>0?'R':'L',was=seen.get(k+a.name);a.soft=k!=='A'&&a.dot>0.5;if(was){if(was.no&&!a.no)Object.assign(was,a);continue;}seen.set(k+a.name,a);(k==='R'?R:k==='L'?Lf:A).push(a);}
    return{R,L:Lf,A};}
  /* a junction arm one may ride into: along the traffic, or on the street's other carriageway when that one runs this way */
  function rideArm(a){if(rideOut(a.e,a.v))return true;const vx=NXY[2*a.v],vy=NXY[2*a.v+1];for(const q of streetEdges(ES[a.e])){if(q===a.e)continue;const x=EMX[q]-vx,y=EMY[q]-vy,al=x*a.ux+y*a.uy,ac=Math.abs(x*a.uy-y*a.ux);if(ac<4||ac>28||al<-12||al>45)continue;
      const n0=E[2*q],n1=E[2*q+1],dx=NXY[2*n1]-NXY[2*n0],dy=NXY[2*n1+1]-NXY[2*n0+1],c=(dx*a.ux+dy*a.uy)/(Math.hypot(dx,dy)||1);if(Math.abs(c)>0.8&&rideOut(q,c>0?n0:n1))return true;}return false;}
  /* how far off the line a street ahead leaves: straight on, or a slight right or left */
  const veer=a=>a.dot>0.94?'ישר':a.cr>0?'קצת ימינה':'קצת שמאלה';
  /* street-name plates at the near corner of each junction ahead, on the side the street leaves to */
  function signs(items){const L=centre(r);for(const j of L.JX){const rel=(j.c-c)*dw;if(rel<0||rel>75)continue;const o=armsOf(j);
    for(const[sd,list] of [[1,o.R],[-1,o.L]]){if(!list.length)continue;const s=j.c-dw*(j.hw+1.2),Mo=SEC.model(r,SEC.blocks(r)[blockAt(s)]),Ls=lay(Mo),road=Ls.filter(q=>q.q.k!=='sw');if(!road.length)continue;
      const ue=sd*dw>0?road[road.length-1].u1+0.5:road[0].u0-0.5,[x,y]=pt(L,s,ue),d=Math.hypot(x-cam.x,y-cam.y),nm=list[0].name;
      items.push({d,draw:()=>{const q=toC(x,y,0);if(q[1]<1)return;const sc=cam.f/q[1],X=Wc/2+q[0]*sc,Y=z=>cam.hor-(z-cam.z)*sc;
        cx.fillStyle=mix([80,78,74],d);cx.fillRect(X-Math.max(0.6,0.04*sc),Y(2.75),Math.max(1.2,0.08*sc),Y(0)-Y(2.75));const fs=0.2*sc;if(fs<4)return;
        cx.font='700 '+fs.toFixed(1)+'px '+fontF();const mt=cx.measureText?cx.measureText(nm):null,tw=((mt&&mt.width)||nm.length*fs*0.55)+fs*0.9;
        cx.fillStyle='rgba(255,255,255,'+(1-fogK(d)).toFixed(2)+')';cx.fillRect(X-tw/2,Y(3.15),tw,Y(2.75)-Y(3.15));cx.strokeStyle=mix([40,40,40],d);cx.lineWidth=Math.max(0.6,0.012*sc);cx.strokeRect(X-tw/2,Y(3.15),tw,Y(2.75)-Y(3.15));
        cx.fillStyle=mix([20,20,20],d);cx.textAlign='center';cx.textBaseline='middle';cx.fillText(nm,X,(Y(3.15)+Y(2.75))/2);}});}}}
  /* the compass way a direction points (map y is north): the way a turn leads, and the way you are going */
  const WAYS=['מזרחה','צפון-מזרחה','צפונה','צפון-מערבה','מערבה','דרום-מערבה','דרומה','דרום-מזרחה'];
  const way=(dx,dy)=>WAYS[((Math.round(Math.atan2(dy,dx)/(Math.PI/4))%8)+8)%8];
  const ARW={R:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 20V12a3 3 0 0 1 3-3h8M14 5l4 4-4 4"/></svg>',L:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 20V12a3 3 0 0 0-3-3H6M10 5 6 9l4 4"/></svg>',A:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20V5M7 10l5-5 5 5"/></svg>',
    AR:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 20v-6l8.5-8.5M10 5h7v7"/></svg>',AL:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 20v-6L7.5 5.5M14 5H7v7"/></svg>',no:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M7.5 12h9"/></svg>'};
  function jTick(){if(!jel)return;const J=on?nextJ():null;const key=J?J.j.c+'|'+dw+'|'+mode+'|'+(J.rel>J.j.hw+2?Math.round(J.rel/5):'in')+'|'+Hc:'none|'+Hc;if(key===jKey)return;jKey=key;
    if(!J||(!J.R.length&&!J.L.length&&!J.A.length&&!J.end)){jel.innerHTML='';jArms=[];return;}
    const nm=r.name,same=J.R.length&&J.L.length&&J.R.some(a=>J.L.some(b=>b.name===a.name)),and=a=>a.length<2?a[0]:a.slice(0,-1).join(', ')+' ו'+a[a.length-1];
    const rN=J.R.map(a=>a.name),lN=J.L.map(a=>a.name),cross=[...new Set(rN.concat(lN))];
    /* the terms, exactly: a street that goes on both sides crosses; one that starts at this street branches off to one side;
       this street either goes on through the junction, ends at it, or goes on in line under another name */
    const parts=[];
    if(same)parts.push(J.R.find(a=>lN.includes(a.name)).name+' חוצה את '+nm);
    else{if(rN.length&&lN.length)parts.push(and(rN)+' יוצא ימינה, '+and(lN)+' שמאלה');else if(rN.length)parts.push(and(rN)+' יוצא ימינה');else if(lN.length)parts.push(and(lN)+' יוצא שמאלה');}
    const on_=J.A[0];
    if(J.end)parts.push(!on_?nm+' מסתיים כאן':on_.no?nm+' מסתיים כאן, ואין המשך ישר ברכיבה':nm+' ממשיך '+(on_.dot>0.94?'ישר ':'')+'בשם '+on_.name);else if(cross.length)parts.push(nm+' ממשיך ישר');
    const title=cross.length?cross.slice(0,2).join(' · '):J.A.length?J.A[0].name:'סוף '+nm,dist=J.rel>J.j.hw+2?'בעוד '+nice(Math.max(5,Math.round(J.rel/5)*5))+' מ׳':'בצומת';
    jArms=[];const btn=(a,k)=>{if(a.no)return '<span class="ej-t ej-no ej-'+k+'" data-tip="'+esc(a.name+' חד-סטרי לכיוון השני, ואין בו שביל דו-כיווני')+'">'+ARW.no+'<span><small>נגד כיוון הנסיעה</small><b>'+esc(a.name)+'</b></span></span>';const vr=k==='A'?veer(a):'',ar=(k==='A'?vr!=='ישר':a.soft)?(a.cr>0?ARW.AR:ARW.AL):ARW[k];const go=ext&&STROLL.next()&&STROLL.recOf(a.e)===STROLL.next();jArms.push(a);return '<button type="button" class="ej-t ej-'+k+(go?' ej-go':'')+'" data-arm="'+(jArms.length-1)+'" aria-label="'+esc((k==='R'?'לפנות ימינה ל':k==='L'?'לפנות שמאלה ל':'להמשיך '+vr+' ל')+a.name+', '+way(a.ux,a.uy))+'">'+ar+'<span><small>'+(k==='A'?vr:(a.soft?'קצת ':'')+(k==='R'?'ימינה':'שמאלה'))+', '+(go?'המסלול':way(a.ux,a.uy))+'</small><b>'+esc(a.name)+'</b></span></button>';};
    jel.innerHTML='<div class="ej-top"><div class="ej-b"><b>'+esc(title)+'</b><small>'+esc(dist+(J.j.sig?' · רמזור':'')+(J.end?' · '+parts[parts.length-1]:''))+'</small></div>'+(J.A.length?'<div class="ej-a">'+J.A.map(a=>btn(a,'A')).join('')+'</div>':'')+'</div>'+
      (J.R.length?'<div class="ej-side ej-sr">'+J.R.slice(0,3).map(a=>btn(a,'R')).join('')+'</div>':'')+(J.L.length?'<div class="ej-side ej-sl">'+J.L.slice(0,3).map(a=>btn(a,'L')).join('')+'</div>':'');}
  /* turn: open the cross street's own walk where the arm leaves this street, heading away from the junction */
  function turn(a){const e=a.e;let r2=null;try{r2=EROAD[e]>=0?ROADS[EROAD[e]]:streetProfile(ES[e],e);}catch(err){r2=null;}if(!r2||!r2.edges||!r2.edges.length)return false;
    const L2=centre(r2),vx=NXY[2*a.v],vy=NXY[2*a.v+1];let bi=0,bd=1e18;for(let i=0;i<L2.nb;i++){const d=(L2.X[i]-vx)**2+(L2.Y[i]-vy)**2;if(d<bd){bd=d;bi=i;}}
    const sv=clamp(bi*ST,0,r2.len),P=at(L2,sv);let d2=(P.dx*a.ux+P.dy*a.uy)>=0?1:-1;if(sv<4)d2=1;else if(sv>r2.len-4)d2=-1;
    const half=lay(SEC.model(r,SEC.blocks(r)[blockAt(c)])).tot/2,c2=clamp(sv+d2*(half+2),0,r2.len);
    const B2=SEC.blocks(r2);let i2=0;for(let k=0;k<B2.length;k++)if(c2>=B2[k].a)i2=k;
    if(ext){const P2=at(L2,c2),m=mode==='bike'?'ride':'walk';jKey='';openProfile(r2,false);WALK.open(r2,i2,{x:P2.x,y:P2.y,dx:P2.dx*d2,dy:P2.dy*d2,mode:m});return true;}
    pend={r:r2,c:c2,dir:d2,mode,yaw0:Math.atan2(cam.fy,cam.fx)};jKey='';openProfile(r2,false);WALK.open(r2,i2);return true;}

  /* ---------- what you pass: gardens, squares, landmarks, stations and stops near the street, by chainage ---------- */
  function passList(){if(r._epass)return r._epass;const L=centre(r),out=[];let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<L.nb;i++){x0=Math.min(x0,L.X[i]);x1=Math.max(x1,L.X[i]);y0=Math.min(y0,L.Y[i]);y1=Math.max(y1,L.Y[i]);}
    const near_=(x,y,R)=>{if(x<x0-R||x>x1+R||y<y0-R||y>y1+R)return null;let b=-1,bd=R*R;for(let i=0;i<L.nb;i+=2){const d=(L.X[i]-x)**2+(L.Y[i]-y)**2;if(d<bd){bd=d;b=i;}}return b<0?null:{s:b*ST,side:((x-L.X[b])*L.DY[b]-(y-L.Y[b])*L.DX[b])>0?1:-1};};
    const add=(x,y,R,label,k)=>{const q=near_(x,y,R);if(q)out.push({s:q.s,side:q.side,label,k});};
    for(const g of GARDENS||[]){if(!g.n||!goodName(g.n))continue;const rr=Math.sqrt((g.a||0)/Math.PI);add(g.x,g.y,rr+30,(g.t&&!g.n.startsWith(g.t)&&!/^(כיכר|גן|גינ|פארק|שדר|חורש|טיילת|רחבת)/.test(g.n)?g.t+' ':'')+g.n,'g');}
    const O=(typeof LB!=='undefined'&&LB.osm)||null;if(O&&O.sq)for(const[n,x,y,a] of O.sq)if(n&&!(GARDENS||[]).some(g=>g.n&&n.includes(g.n)))add(x,y,Math.sqrt(a/Math.PI)+25,n,'q');
    for(const o of PLACES||[])add(o.x,o.y,60,o.n,'p');
    const RN=P.rail_now;if(RN)for(let i=0;i<RN.n.length;i++)add(RN.xy[2*i],RN.xy[2*i+1],90,'תחנת '+(RN.l[i]==='rail'?'רכבת':'רק״ל')+' '+RN.n[i],'r');
    for(let i=0;i<NSTOP;i++){const n=BUSSTOPS.n[i]||'';add(BUSSTOPS.xy[2*i],BUSSTOPS.xy[2*i+1],22,/^תחנת /.test(n)?'אוטובוס ב'+n:'תחנת אוטובוס '+n,'b');}
    const seen=new Set();return r._epass=out.sort((a,b)=>a.s-b.s).filter(o=>{const k=o.label;if(seen.has(k))return false;seen.add(k);return true;});}
  /* the line over the buttons: where you are, what you pass, and the street you just crossed */
  function passing(){const L=centre(r),here=[];for(const o of passList()){const rel=(o.s-c)*dw;if(rel<-25||rel>45)continue;here.push(o);}
    here.sort((a,b)=>(a.k==='b')-(b.k==='b')||Math.abs(a.s-c)-Math.abs(b.s-c));const side=o=>o.side*dw>0?'מימין ':'משמאל ';
    const bits=here.slice(0,2).map(o=>side(o)+o.label);
    let crossed=null;for(const j of L.J){const rel=(j.c-c)*dw;if(rel<-(j.hw+1.5)&&rel>-(j.hw+40)){const o=armsOf(j),n=[...new Set(o.R.concat(o.L).map(a=>a.name))];if(n.length)crossed=n[0];}}
    return{bits,crossed};}
  /* ---------- the controls: one small row under the picture ---------- */
  const IC={play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/></svg>',pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" stroke="none"/></svg>',
    again:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/></svg>',walk:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="13" cy="4.5" r="1.8" fill="currentColor" stroke="none"/><path d="M12 8l-2.5 5 3 2.5 1 5M9.5 13l-2.5 6M12 8l3.5 2.5L17 9"/></svg>',
    bike:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="16" r="3.5"/><circle cx="18" cy="16" r="3.5"/><path d="M6 16l4-7h5l3 7M10 9l2 7h-6M14 6h2.5"/></svg>',
    back:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7H5V3M5 7a8 8 0 1 1-1 7"/></svg>',snd:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4zM15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>',mute:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4zM16 9.5l5 5M21 9.5l-5 5"/></svg>',up:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/></svg>'};
  function hudSync(){if(!hud)return;const end=atEnd();stKey='';
    hud.innerHTML='<div class="eh-st" aria-live="polite"></div><div class="eh-row" role="toolbar" aria-label="ההליכה">'+
      '<button type="button" class="eh-b eh-play" aria-label="'+(play?'לעצור':end?'מההתחלה':(mode==='bike'?'לרכוב':'ללכת'))+'" data-tip="'+(play?'לעצור (רווח)':end?'מההתחלה':'להמשיך (רווח)')+'">'+(play?IC.pause:end?IC.again:IC.play)+'</button>'+
      '<button type="button" class="eh-b eh-mode" aria-label="'+(mode==='bike'?'לעבור להליכה':'לעבור לרכיבה')+'" data-tip="'+(mode==='bike'?'רכיבה בשביל, ובלי שביל בשולי הנתיב הימני. לחיצה: הליכה':'הליכה על המדרכה. לחיצה: רכיבה')+'">'+(mode==='bike'?IC.bike:IC.walk)+'</button>'+
      '<button type="button" class="eh-b eh-spd" aria-label="מהירות פי '+spd+'" data-tip="'+(spd===1?'בזמן אמת':'פי '+spd+' מהזמן האמיתי')+'. לחיצה משנה">'+(spd===1?'×1':'×'+spd)+'</button>'+
      '<button type="button" class="eh-b eh-snd" aria-pressed="'+snd+'" aria-label="'+(snd?'להשתיק':'להשמיע את הרחוב')+'" data-tip="'+(snd?'להשתיק':'להשמיע את הרחוב: רעש התנועה לפי הנתונים, רכבים שעוברים, ציפורים ברחוב שקט')+'">'+(snd?IC.snd:IC.mute)+'</button>'+
      '<button type="button" class="eh-b eh-back" aria-label="להסתובב" data-tip="להסתובב וללכת לכיוון השני">'+IC.back+'</button>'+
      '<button type="button" class="eh-b eh-up" aria-label="המפה מלמעלה" data-tip="חזרה למפה מלמעלה (Esc)">'+IC.up+'</button></div>'+
      (hint?'<div class="eh-h">גוררים את התמונה כדי להסתכל לצדדים. בצומת, לוחצים על שם הרחוב כדי לפנות אליו</div>':'');
    hud.querySelector('.eh-play').onclick=()=>{if(atEnd()){c=dw>0?0:r.len;u=null;WALK.follow(blockAt(c));}play=!play;hint=false;hudSync();kick();};
    hud.querySelector('.eh-mode').onclick=()=>{mode=mode==='bike'?'walk':'bike';u=null;CU.k='';hudSync();kick();WALK.render();};
    hud.querySelector('.eh-spd').onclick=()=>{spd=spd===1?2:spd===2?4:1;hudSync();};
    hud.querySelector('.eh-back').onclick=()=>uturn();hud.querySelector('.eh-snd').onclick=()=>{soundOn(!snd);hudSync();};
    hud.querySelector('.eh-up').onclick=()=>{want=false;stop();WALK.render();WALK.frame();};
    hudTick(blockAt(c));}
  function uturn(){dw=-dw;u=null;yawOff=Math.PI*0.999;spin=true;gKey='';jKey='';CU.k='';hudSync();WALK.render();kick();}
  /* the block in a line, as you would feel it: how loud, how shaded, how many shops, and for a rider whether there is a path */
  function feel(bi){const B=SEC.blocks(r),Mo=SEC.model(r,B[bi]),F=Mo.F||{},db=Math.round(F.db||0),out=[];
    if(db)out.push(LRI(db+' dB')+', '+(db>=70?'רועש מאוד':db>=65?'רועש':db>=58?'המיה של תנועה':'שקט'));
    const sh=Math.round(F.shade||0);out.push(sh>=60?'מוצל':sh>=30?'צל חלקי, '+sh+'%':sh<10?'בלי צל':'מעט צל');
    const a=Math.round(F.act||0);if(a>=12)out.push('חנויות ובתי קפה בכל הדרך');else if(a>=5)out.push(a+' עסקים ב-100 מ׳');else if(!Mo.ped)out.push('כמעט בלי עסקים');
    if(mode==='bike'){const Ls=lay(Mo);out.push(Ls.some(o=>o.q.k==='bike')?'שביל בגובה הכביש':Ls.some(o=>o.q.k==='sw'&&o.q.bike)?'שביל על המדרכה':Ls.some(o=>o.q.k==='median'&&o.q.bike)?'שביל באמצע השדרה':Mo.ped?'בלי מכוניות':'בלי שביל, בין '+(F.veh>=1000?'כ-'+nice(Math.round(F.veh/1000)*1000):'מעט')+' כלי רכב ביום');}
    return out.join(' · ');}
  function ahead(bi){const B=SEC.blocks(r),nx=bi+dw;if(nx<0||nx>=B.length)return '';const rel=dw>0?bEnd(B,bi)-c:c-B[bi].a;if(rel>45)return '';
    if(dw<0||!WALK.cur||WALK.cur.r!==r)return '';let s='';try{s=mlText(WALK.story(r,nx)||'');}catch(e){s='';}const f=s.split('. ')[0];if(!f||/דומה|בלי שינוי|באותו אופי/.test(f))return '';return 'בבלוק הבא: '+f.replace(/\.$/,'');}
  let stKey='';
  function hudTick(bi){jTick();const el=hud&&hud.querySelector('.eh-st');if(!el)return;const p=passing(),done=dw>0?c:r.len-c;
    const txt=(p.crossed?'חציתם את '+p.crossed+(p.bits.length?' · ':''):'')+p.bits.join(' · '),fe=feel(bi),nx=ahead(bi);const k=r.name+'|'+txt+'|'+fe+'|'+nx+'|'+Math.round(done/25)+'|'+dw+'|'+Math.round(c/20);if(k===stKey)return;stKey=k;
    const Ph=at(centre(r),c),wy=way(Ph.dx*dw,Ph.dy*dw);
    el.innerHTML='<b>'+esc(r.name)+' '+wy+'</b> <span>'+nice(Math.round(done/5)*5)+' מ׳ מתוך '+nice(Math.round(r.len/10)*10)+'</span><em>'+esc(fe)+'</em>'+(txt?'<i>'+esc(txt)+'</i>':'')+(nx?'<i class="eh-nx">'+esc(nx)+'</i>':'');}
  /* ---------- the drawer: the same block from above, the area around it, and what would improve it ---------- */
  let PT=null;
  
  function planMark(){const g=document.getElementById('eyeme');if(!g||!PT||PT.r!==r)return;const[X,Y]=PT.T(cam.x,cam.y);
    const fl=Math.atan2(cam.fy,cam.fx),hf=Math.atan(Wc/2/cam.f);const pnt=a=>{const[x2,y2]=PT.T(cam.x+Math.cos(a)*70,cam.y+Math.sin(a)*70);return x2.toFixed(1)+' '+y2.toFixed(1);};
    g.querySelector('circle').setAttribute('cx',X.toFixed(1));g.querySelector('circle').setAttribute('cy',Y.toFixed(1));
    g.querySelector('.cone').setAttribute('d','M'+X.toFixed(1)+' '+Y.toFixed(1)+'L'+pnt(fl+hf)+'L'+pnt(fl-hf)+'Z');}
  /* the area: the neighbourhood on each side where you stand, with the opening of its profile (its links work on the map), and
     the fixes the catalogue proposes on this block */
  const LEAD=new Map();
  function leadOf(h){if(LEAD.has(h))return LEAD.get(h);let t='';try{t=HP.text(h)||'';}catch(e){t='';}const m=t.match(/<div class="hp-lead">([\s\S]*?)<\/div>/)||t.match(/<p>[\s\S]*?<\/p>/);const v=m?(m[1]||m[0]):'';LEAD.set(h,v);return v;}
  function panel(r_,b){if(!on||r_!==r)return '';const L=centre(r),hs=[];for(const sd of [dw,-dw]){const[x,y]=pt(L,c,sd*45);const h=hoodAt(x,y);if(h&&!hs.includes(h))hs.push(h);}
    let s='';if(hs.length){const nm=hs.map(h=>h.name),ld=leadOf(HOODS.indexOf(hs[0]));
      s+='<section class="eyx"><h6>'+(hs.length>1?'מימין '+esc(nm[0])+', משמאל '+esc(nm[1]):esc(nm[0]))+'</h6>'+(ld?'<div class="eyx-t">'+ld+'</div>':'')+'</section>';}
    let fx=[];try{if(FIX.onStreet)FIX.onStreet(r);fx=fixesFor(new Set(b.ed)).slice(0,3);}catch(e){fx=[];}
    if(fx.length)s+='<section class="eyx"><h6>מה ישפר את הקטע הזה</h6><div class="eyfx">'+fx.map(f=>'<button type="button" class="eyfx-it" data-fix="'+f.i+'"><b>'+esc(mlText(FIX.titleOf(f)))+'</b><span>'+esc(mlText((f.story||'').split('. ')[0]).replace(/\.$/,''))+'.</span></button>').join('')+'</div></section>';
    return s;}
  

  /* ---------- over the 3D street: the same junction names and turns, what you pass, and the drawer's area, following the 3D walker ---------- */
  let ext=false,xst=null,xW=null,xKey='',xC=-1e9,xD=0;
  function extAttach(box,r_,W,m){grids();if(!jel){jel=document.createElement('div');jel.id='eyej';jel.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-arm]');if(!b)return;ev.preventDefault();const a=jArms[+b.dataset.arm];if(a)WSTAGE.then(()=>{if(!STROLL.turned(a))turn(a);});});}
    if(jel.parentNode!==box)box.appendChild(jel);if(!xst){xst=document.createElement('div');xst.className='eh-st w3-st';xst.setAttribute('aria-live','polite');}if(xst.parentNode!==box)box.appendChild(xst);
    xW=W;r=r_;mode=m==='ride'?'bike':'walk';ext=true;on=true;dw=1;c=0;jel.style.display='block';jel.innerHTML='';xst.innerHTML='';jKey='';xKey='';xC=-1e9;xD=0;}
  /* q: the 3D walker's state. Its place and its way along this street's own centre line */
  function extMove(q){if(!ext||!r||!xW)return;const L=centre(r);let bi=0,bd=1e18;for(let i=0;i<L.nb;i++){const d=(L.X[i]-q.x)**2+(L.Y[i]-q.y)**2;if(d<bd){bd=d;bi=i;}}
    c=clamp(bi*ST+(q.x-L.X[bi])*L.DX[bi]+(q.y-L.Y[bi])*L.DY[bi],0,r.len);const P=xW.pos(clamp(q.s,0,xW.len),0),P2=at(L,c);dw=(P[2]*P2.dx+P[3]*P2.dy)*(q.dir||1)>=0?1:-1;mode=q.ride?'bike':'walk';
    if(Math.abs(c-xC)<1.5&&dw===xD)return;xC=c;xD=dw;jTick();}
  function extStatus(){if(!xst)return;const bi=blockAt(c),p=passing(),done=dw>0?c:r.len-c,txt=(p.crossed?'חציתם את '+p.crossed+(p.bits.length?' · ':''):'')+p.bits.join(' · '),fe=feel(bi),nx=ahead(bi);
    const Ph=at(centre(r),c),wy=way(Ph.dx*dw,Ph.dy*dw),k=r.name+'|'+wy+'|'+txt+'|'+fe+'|'+nx+'|'+Math.round(done/10);if(k===xKey)return;xKey=k;
    /* only what one passes right now; the block's own figures are in the drawer below */
    xst.innerHTML=txt?'<i>'+esc(txt)+'</i>':'';}
  function extDetach(){if(!ext)return;ext=false;on=false;xW=null;if(jel){jel.innerHTML='';jel.style.display='none';}if(xst)xst.innerHTML='';jKey='';xKey='';}

  /* ---------- on and off ---------- */
  function start(r_,i,keep){grids();build();const B=SEC.blocks(r_);const same=r===r_;r=r_;
    if(pend&&pend.r===r_){c=pend.c;dw=pend.dir;mode=pend.mode;u=null;const L2=centre(r_),P=at(L2,c),A=at(L2,clamp(c+10*dw,0,r_.len)),ny=Math.atan2((P.dy+A.dy)*dw,(P.dx+A.dx)*dw);let dy_=pend.yaw0-ny;while(dy_>Math.PI)dy_-=2*Math.PI;while(dy_<-Math.PI)dy_+=2*Math.PI;yawOff=dy_;spin=true;vk=0.6;pend=null;stKey='';CU.k='';}
    else if(!keep||!same){c=B[i||0]?B[i||0].a+(i?2:6):0;dw=1;u=null;yawOff=0;vk=0;spin=false;stKey='';CU.k='';mode=S.lens==='bike'?'bike':'walk';t=0;}
    on=true;want=true;gKey='';jKey='';if(snd&&AU)soundOn(true);mapEl.classList.add('eyeon');cv.style.display='block';hud.style.display='flex';stKey='';jel.style.display='block';play=true;last=0;hudSync();WALK.render();size();setTimeout(()=>{if(on)size();},380);kick();if(hint)setTimeout(()=>{if(on&&hint){hint=false;hudSync();}},8000);}
  function stop(){if(!on)return;on=false;if(AU)AU.master.gain.setTargetAtTime(0,AU.a.currentTime,0.1);if(raf)cancelAnimationFrame(raf);raf=0;last=0;mapEl.classList.remove('eyeon');if(cv){cv.style.display='none';hud.style.display='none';jel.style.display='none';jel.innerHTML='';}jKey='';if(typeof bump==='function')bump();}
  /* the walk drawer moved to block i (buttons, ribbon, keys): stand at its start, in the direction of the walk */
  
  function sync(){const ok=S.dview==='walk'&&drawerOpen()&&WALK.cur&&WALK.cur.r===S.prof;if(!ok){stop();return;}if(on&&r!==WALK.cur.r)start(WALK.cur.r,WALK.cur.i);}
  window.__eyeSync=sync;
  window.addEventListener('keydown',ev=>{if(!on||ext)return;const tg=ev.target;if(tg&&(tg.tagName==='INPUT'||tg.tagName==='TEXTAREA'))return;
    if(ev.key==='Escape'){ev.preventDefault();ev.stopImmediatePropagation();want=false;stop();WALK.render();WALK.frame();}
    else if(ev.key==='ArrowUp'){ev.preventDefault();step(4);}else if(ev.key==='ArrowDown'){ev.preventDefault();step(-4);}
    else if(ev.key===' '&&tg===document.body){ev.preventDefault();play=!play;last=0;hudSync();kick();}},true);
  /* a link in the drawer's text shows its place on the map: leave the picture first */
  window.addEventListener('click',ev=>{if(!on||ext)return;const a=ev.target&&ev.target.closest?ev.target.closest('a.ml'):null;if(!a||!drawerEl.contains(a))return;want=false;stop();},true);
  function bindPanel(root){root.querySelectorAll('.eyfx-it').forEach(b=>b.onclick=()=>{WALK.aside();FIX.card(+b.dataset.fix);});}
  const X_={ST,centre,at,passList,nextJ,rideArm,turn,way:(r_,s,d)=>{const p=at(centre(r_),s);return way(p.dx*d,p.dy*d);},blockOf:(r_,s)=>{const B=SEC.blocks(r_);for(let i=0;i<B.length;i++)if(s<B[i].b||i===B.length-1)return i;return 0;},get r(){return r;},get c(){return c;},get dw(){return dw;}};
  return{X:X_,panel,bindPanel,extAttach,extMove,extDetach};})();
/* stroll: begin */
/* the story of a walk, told where you stand (street view). One sentence at a time over the street, a line for the noise that grows longer, thicker
   and redder with it, a crossing drawn at its real width with cars at their real rate, and the edges of the picture warm or calm by the score of the place.
   The drawer keeps the story so far. At the end of a street the walk goes on: straight on where there is such a street, otherwise the most pleasant
   turn. A trip is a whole way (a way of the lists, a bicycle ride): its streets one after the other, to its end. */
const STROLL=(()=>{let box=null,nar=null,mood=null,pill=null,on=false,q0=null,B=null,fired=null,last=0,lastC=0,cur=null,LOG=[],trip=null,been=[],raf=0,X=null,nz=0,nzT=0,said='',quietC=0;
  const still=()=>calmUI(),NUM=['','אחד','שני','שלושה','ארבעה','חמישה','שישה','שבעה','שמונה','תשעה','עשרה'],num=n=>NUM[n]||String(n);
  const m5=v=>Math.max(5,Math.round(v/5)*5);
  /* a street in a sentence: with the word street, unless its name has a word of its own */
  const st_=n=>!n?'רחוב בלי שם':/^(דרך|שדרות|שד׳|כיכר|ככר|כביש|נתיבי|מעלה|סמטת|סמטה|ה?טיילת|רחבת|מדרחוב|רחוב|משעול|מבוא|גשר)/.test(n)?n:'רחוב '+n;
  /* ---------- the street as a run of 10 m bins: noise, shade, lens scores, cars, path ---------- */
  function prof(r){const k='_strl'+S.future;if(r[k])return r[k];const n=Math.ceil(r.len/10)+1,o={n,db:new Float32Array(n),sh:new Float32Array(n),walk:new Float32Array(n),bike:new Float32Array(n),veh:new Float32Array(n),path:new Float32Array(n)},w=new Float32Array(n);
    r.edges.forEach((e,j)=>{const a=Math.max(0,Math.floor((r.pos[j]-26)/10)),b=Math.min(n-1,Math.ceil((r.pos[j]+26)/10));for(let i=a;i<=b;i++){const g=EW[e]*Math.exp(-0.5*((i*10-r.pos[j])/11)**2);w[i]+=g;o.db[i]+=g*ENDB[e];o.sh[i]+=g*SH[e];const s=LS.walk[e],t=LS.bike[e];o.walk[i]+=g*(s===s?s:.5);o.bike[i]+=g*(t===t?t:.5);o.veh[i]+=g*(EPED[e]===1?0:EVEH[e]*100);o.path[i]+=g*(EBK[e]?1:0);}});
    for(let i=0;i<n;i++){let j=i;if(!w[j]){let d=1;while(d<n&&!w[Math.max(0,i-d)]&&!w[Math.min(n-1,i+d)])d++;j=w[Math.max(0,i-d)]?Math.max(0,i-d):Math.min(n-1,i+d);}if(j!==i&&w[j]>0)for(const a of [o.db,o.sh,o.walk,o.bike,o.veh,o.path])a[i]=j<i?a[j]:a[j]/w[j];else if(w[i])for(const a of [o.db,o.sh,o.walk,o.bike,o.veh,o.path])a[i]/=w[i];}
    return r[k]=o;}
  const val=(P_,k,c)=>P_[k][clamp(Math.round(c/10),0,P_.n-1)];
  /* cars: a day's count is spread over 06:00-22:00 */
  const every=v=>{const s=57600/Math.max(1,v);return s>=90?'כל '+(s>=170?Math.round(s/60)+' דקות':'שתי דקות'):s>=7?'כל '+(s>=20?m5(s):Math.round(s))+' שניות':'';};
  const cars=v=>v<700?'כמעט אין כאן מכוניות':every(v)?'מכונית עוברת כאן '+every(v):'עוברות כאן כ-'+Math.round(v/960)+' מכוניות בדקה';
  const loud=d=>d<=55?'שקט':d<=60?'רחוב רגוע':d<=65?'המיה של תנועה':d<=70?'רועש':'רועש מאוד';
  /* ---------- the story of one street, one way, by place ---------- */
  function beats(r,dw,md){const P_=prof(r),out=[],L=EYE.X.centre(r),at=(c,t,k,pr,o)=>out.push({c,t,k,pr:pr||1,...o});const hand=s=>s*dw>0?'מימינך':'משמאלך';
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let i=0;i<L.nb;i++){x0=Math.min(x0,L.X[i]);x1=Math.max(x1,L.X[i]);y0=Math.min(y0,L.Y[i]);y1=Math.max(y1,L.Y[i]);}
    const near=(x,y,R)=>{if(x<x0-R||x>x1+R||y<y0-R||y>y1+R)return null;let b=-1,bd=R*R;for(let i=0;i<L.nb;i++){const d=(L.X[i]-x)**2+(L.Y[i]-y)**2;if(d<bd){bd=d;b=i;}}return b<0?null:{c:b*EYE.X.ST,side:((x-L.X[b])*L.DY[b]-(y-L.Y[b])*L.DX[b])>0?1:-1,d:Math.sqrt(bd)};};
    const pts=(k,R)=>{const s=P[k],o=[];for(let i=0;i<s.xy.length/2;i++){const p=near(s.xy[2*i],s.xy[2*i+1],R);if(p)o.push({...p,i});}return o.sort((a,b)=>(a.c-b.c)*dw);};
    /* places to sit: groups with no more than 24 m between one and the next */
    {const C=pts('cafe',30);let g=[];const flush=()=>{if(!g.length)return;const a=g.filter(p=>p.side*dw>0).length,b=g.length-a,n=g.length,sp=Math.abs(g[n-1].c-g[0].c);const c=g[0].c;
        if(n===1)at(c,hand(g[0].side)+' בית קפה או מסעדה.','cafe',1);
        else if(n<=4)at(c,a&&b?'לצידך '+num(n)+' בתי קפה ומסעדות, משני צדי הרחוב.':hand(g[0].side)+' '+num(n)+' בתי קפה ומסעדות.','cafe',2);
        else if(sp<22)at(c,hand(g[0].side)+', בכתובת אחת, '+n+' בתי קפה ומסעדות.','cafe',2);
        else at(c,'מכאן מתחיל רצף: '+n+' בתי קפה ומסעדות ב-'+m5(sp+10)+' המטרים הבאים.','cafe',3);g=[];};
      for(const p of C){if(g.length&&(Math.abs(p.c-g[g.length-1].c)>24||Math.abs(p.c-g[0].c)>140))flush();g.push(p);}flush();}
    /* stations: one line on the way, and one at the door */
    {const s=P.rail_now,seen=new Set();for(let i=0;i<s.n.length;i++){const p=near(s.xy[2*i],s.xy[2*i+1],95);if(!p||seen.has(s.n[i]))continue;seen.add(s.n[i]);const nm=s.l[i]==='rail'?'תחנת הרכבת '+s.n[i]:'תחנת הרק״ל '+s.n[i];at(p.c,nm+(p.d<45?' ממש כאן, '+hand(p.side)+'.':' '+m5(p.d)+' מ׳ מכאן, '+hand(p.side)+'.'),'rail',5);if(p.c*dw+(dw<0?r.len:0)>190)at(p.c-dw*130,'עוד כ-130 מ׳: '+nm+'.','rail1',2);}}
    if(S.future){const s=P.rail_future;for(let i=0;i<s.n.length;i++){if(s.l[i]!=='סגול'&&s.l[i]!=='ירוק')continue;const p=near(s.xy[2*i],s.xy[2*i+1],80);if(p)at(p.c,'כאן תעמוד תחנת '+s.n[i]+' של הקו ה'+s.l[i]+'.','rail',4);}}
    /* buses: how long one waits at rush hour */
    {const seen=new Set();for(let i=0;i<NSTOP;i++){const h=BUSSTOPS.peak[i]/2;if(h<8)continue;const p=near(BUSSTOPS.xy[2*i],BUSSTOPS.xy[2*i+1],24);if(!p||(p.side*dw<0))continue;const k=Math.round(p.c/60);if(seen.has(k))continue;seen.add(k);const w=60/h;at(p.c,'תחנת אוטובוס. בשעת שיא '+(w<1.5?'עוצר כאן אוטובוס כמעט כל דקה.':'עוצר כאן אוטובוס כל '+(w<2.5?'שתי':Math.round(w))+' דקות.'),'bus',h>=20?2:1);}}
    /* gardens, squares and landmarks beside the street */
    {const gov=new Set(PLACES.filter(p=>p.c==='gov').map(p=>p.n)),nm=l=>l.replace(/^חורשה (?=[^ ])/,'חורשת ').replace(/^גינה (?=[^ ])/,'גינת ').replace(/^פארק גדול /,'פארק ');
      for(const o of EYE.X.passList()){if(o.k==='g')at(o.s,hand(o.side)+' '+nm(/^(גן|גינ|פארק|כיכר|חורש|בוסתן|טיילת)/.test(o.label)?o.label:'גינה '+o.label)+'.','green',3);else if(o.k==='q')at(o.s,o.label+' '+hand(o.side)+'.','green',3);else if(o.k==='p'&&!gov.has(o.label))at(o.s,hand(o.side)+' '+o.label+'.','place',2);}
      for(const o of DEST){const p=near(o.x,o.y,110);if(p)at(p.c,p.d<45?'הגעת אל '+o.n+'.':hand(p.side)+' '+o.n+'.','dest',4);}}
    /* what changes along the way: shade, noise, the bicycle path */
    {const n=P_.n,st=dw>0?1:-1,i0=dw>0?0:n-1,go=md==='bike'?'רוכבים':'הולכים',V=(A,k)=>A[k%A.length];let inS=null,db=null,pt=null,ls=-99,ld=-99,a_=0,b_=0,c_=0,d_=0;
      for(let q=0,i=i0;q<n;q++,i+=st){const a=P_.sh[i],d=P_.db[i],pa=P_.path[i]>0.5,v=P_.veh[i];if(inS==null){inS=a>=45;db=d;pt=pa;continue;}
        if(!inS&&a>=52&&q-ls>7){at(i*10,V(['נכנסים לצל. העצים סוגרים מעל המדרכה.','שוב צל, ונעים יותר ללכת.'.replace('ללכת',md==='bike'?'לרכוב':'ללכת'),'עצים גדולים משני צדי הדרך, ורוב המדרכה בצל.'],a_++),'shade',3);inS=true;ls=q;}
        else if(inS&&a<=22&&q-ls>7){at(i*10,V(['הצל נגמר. מכאן '+go+' בשמש.','יוצאים מהצל.','כאן אין עצים שיסתירו את השמש.'],b_++),'sun',3);inS=false;ls=q;}
        if(d-db>=5&&q-ld>12){at(i*10,V(['נהיה רועש יותר','הרעש חוזר','מכאן צריך להרים את הקול'],c_++)+why(r,i*10,P_),'loud',3);db=d;ld=q;}else if(db-d>=5&&q-ld>12){at(i*10,V(d<=60?['הרעש נשאר מאחור.','נהיה שקט. אפשר לדבר בלי להרים את הקול.']:['קצת פחות רועש.','הרעש יורד.'],d_++),'calm',3);db=d;ld=q;}
        if(md==='bike'&&pa!==pt){let L_=0;for(let k=i;k>=0&&k<n&&(P_.path[k]>.5)===pa;k+=st)L_+=10;if(L_>=60){at(i*10,pa?'מתחיל כאן שביל אופניים.':'השביל נגמר כאן. ממשיכים בין המכוניות'+(v>=8000?', ויש מהן הרבה.':'.'),pa?'path':'nopath',4);pt=pa;}}}}
    /* stretches with nothing to tell get what is most felt there */
    {const have=out.map(b=>b.c).sort((a,b)=>a-b),used=new Set();const step=95;for(let c=dw>0?45:r.len-45;c>20&&c<r.len-20;c+=dw*step){if(have.some(v=>Math.abs(v-c)<42))continue;const T=feelAt(r,P_,c,md);const t=T.find(z=>!used.has(z[0]));if(!t)continue;used.add(t[0]);if(used.size>5)used.clear();at(c,t[1],'feel',1);}}
    /* one thing at a time: of two that fall together the stronger is told, and small things keep quiet beside big ones */
    out.sort((a,b)=>b.pr-a.pr);const keep=[];for(const b of out)if(!keep.some(o=>Math.abs(o.c-b.c)<(b.pr===1?34:b.k===o.k?30:13)))keep.push(b);return keep.sort((a,b)=>(a.c-b.c)*dw);}
  /* why it is loud: the cars of this street, or a road close by */
  function why(r,c,P_){const v=val(P_,'veh',c);if(v>=9000)return '. '+cars(v)+'.';const L=EYE.X.centre(r),p=EYE.X.at(L,c);let best=null;for(let e=0;e<M;e++){if(EVEH[e]<150||EPED[e]===1)continue;const d=Math.hypot(EMX[e]-p.x,EMY[e]-p.y);if(d>170||r.edges.includes(e))continue;const w=EVEH[e]/(d+20);if(!best||w>best.w)best={w,e};}
    const n=best&&(EROAD[best.e]>=0?ROADS[EROAD[best.e]].name:goodName(SNAMES[ES[best.e]])?protoDisp(ES[best.e]):'');return n?', בגלל '+st_(n)+'.':'. '+cars(v)+'.';}
  function feelAt(r,P_,c,md){const v=val(P_,'veh',c),sh=val(P_,'sh',c),db=val(P_,'db',c),s=val(P_,md==='bike'?'bike':'walk',c),bi=EYE.X.blockOf(r,c);let M_=null;try{M_=SEC.model(r,SEC.blocks(r)[bi]);}catch(e){}const T=[];
    if(v>0)T.push(['cars',cars(v)+'.',Math.abs(Math.log10(Math.max(300,v)/3000))]);else T.push(['cars','אין כאן מכוניות בכלל.',1.2]);
    if(sh>=55)T.push(['shade','רוב המדרכה כאן בצל עצים.',.8]);else if(sh<8)T.push(['shade','אין כאן כמעט צל. בצהרי קיץ זה מורגש.',.7]);
    if(M_&&!M_.ped){const f=Math.max(M_.fl['-1'],M_.fl['1']);if(M_.corr&&M_.corr<=14)T.push(['wide','רחוב צר: '+M_.corr+' מ׳ מבניין לבניין.',.5]);else if(M_.corr>=38)T.push(['wide','הרחוב רחב מאוד: '+M_.corr+' מ׳ מבניין לבניין.',.6]);if(f>=12)T.push(['tall','הבניינים כאן גבוהים, עד '+f+' קומות.',.4]);}
    const a=M_&&M_.F?M_.F.act:0;if(a>=12)T.push(['shops','חלון ראווה כמעט בכל כמה צעדים.',.8]);else if(M_&&a<1&&v>=8000)T.push(['shops','אין כאן אף חנות, רק תנועה.',.6]);
    if(s>=.75)T.push(['mood',md==='bike'?'נעים לרכוב כאן.':'נעים ללכת כאן.',.45]);else if(s<=.3)T.push(['mood',md==='bike'?'לא נעים לרכוב כאן.':'לא נעים ללכת כאן.',.55]);
    return T.sort((x,y)=>y[2]-x[2]);}

  /* ---------- the crossing ahead: how wide, how long on the road, how many cars ---------- */
  const recOf=e=>EROAD[e]>=0?ROADS[EROAD[e]]:streetProfile(ES[e],e);
  /* does a street carry traffic both ways: two-way edges, or two carriageways that run against each other */
  function bothWays(r){if(r._2w!=null)return r._2w;let one=0,all=0,f=0,b=0;const L=EYE.X.centre(r);r.edges.forEach((e,j)=>{if(EPED[e]===1)return;all+=EW[e];if(!(ETYPE[e]&8))return;one+=EW[e];if(EDIR[e]!==1&&EDIR[e]!==2)return;const p=EYE.X.at(L,r.pos[j]),a=E[2*e],c=E[2*e+1],d=((NXY[2*c]-NXY[2*a])*p.dx+(NXY[2*c+1]-NXY[2*a+1])*p.dy)*(EDIR[e]===1?1:-1);if(d>0)f+=EW[e];else b+=EW[e];});return r._2w=one<all*.5||Math.min(f,b)>.25*Math.max(f,b);}
  /* the road one crosses: lanes and metres. Lanes by OSM where at least 40% of the street is tagged (3.25 m each), otherwise the drawing's own estimate */
  function roadOf(e){const k=e+'|'+S.future;if(roadOf.m.has(k))return roadOf.m.get(k);let w=0,n=0;try{const r=recOf(e),j=r.edges.indexOf(e),B_=SEC.blocks(r),c=j>=0?r.pos[j]:0;const b=B_.find(z=>c<z.b)||B_[B_.length-1],M_=SEC.model(r,b);w=M_.ped?0:M_.st.filter(z=>z.k!=='sw').reduce((s,z)=>s+z.w,0);
      const O=LB.osm&&LB.osm.lanes&&LB.osm.lanes[r.name];if(w&&O&&O[0]>=r.len*.4){n=Math.max(1,Math.round(O[1]*(bothWays(r)?2:1)));w=n*3.25+(n>=5?2:0);}}catch(x){w=0;}
    if(!w)w=EPED[e]===1?0:EVEH[e]>=80?10:6;const o={w,n:n||Math.max(1,Math.round(w/3.3)),osm:!!n};roadOf.m.set(k,o);return o;}roadOf.m=new Map();
  function crossing(q){const J=EYE.X.nextJ();if(!J||J.rel>(q.ride?48:30)||J.rel<-1)return null;const h=q.side*(q.dir||1);const A=q.ride||!h?J.R.concat(J.L):h>0?J.R:J.L;const C=A.filter(a=>EPED[a.e]!==1&&EVSRC[a.e]!==3);if(!C.length)return null;const a=C.reduce((x,y)=>EVEH[y.e]>EVEH[x.e]?y:x),v=EVEH[a.e]*100,rd=roadOf(a.e),w=Math.round(rd.w);if(!w)return null;
    const x=CF.xing[a.e],g=x===x?x:v<3000?.9:.5;return{a,v,w,n:rd.n,osm:rd.osm,ride:q.ride,s:Math.max(1,Math.round(w/(q.ride?3.2:1.2))),sig:J.j.sig,g:v<1500?Math.max(g,.85):g,key:a.name+'|'+Math.round(J.j.c)+'|'+q.ride+'|'+(q.dir||1)};}
  function crossText(z,ride){const n=z.a.name,r=z.sig?', יש רמזור':', בלי רמזור',wd=(z.osm&&z.n>=3?z.n+' נתיבים, ':'')+'כ-'+z.w+' מ׳',flow=z.v<1500?'כמעט אין מכוניות':every(z.v)?'מכונית '+every(z.v):'כ-'+Math.round(z.v/960)+' מכוניות בדקה';
    const sec=ride?'':', '+(z.s===1?'שנייה אחת':z.s===2?'שתי שניות':z.s+' שניות')+(z.g>=.75||z.v<1500?'':' מצד לצד');
    if(z.g>=.75||z.v<1500)return n+': '+(ride?'צומת קל. ':'חצייה קלה. ')+wd+' של כביש'+sec+', ו'+flow+(z.sig?', ויש רמזור.':'.');
    if(z.g>=.45)return n+': '+wd+' של כביש'+sec+r+'. '+flow+'.';
    return (ride?'צומת קשה. ':'כאן קשה לחצות. ')+n+': '+wd+' של כביש'+sec+', '+flow+r+'.';}
  function drawCross(z,dt){const c=nar.querySelector('.nar-x'),W_=c.clientWidth,H_=c.clientHeight;if(!W_)return;const dp=Math.min(2,devicePixelRatio||1);if(c.width!==Math.round(W_*dp)){c.width=Math.round(W_*dp);c.height=Math.round(H_*dp);}const g=c.getContext('2d');g.setTransform(dp,0,0,dp,0,0);g.clearRect(0,0,W_,H_);
    const k=Math.min(9.5,(W_-64)/Math.max(8,z.w)),rw=z.w*k,xr=W_/2+rw/2,xl=xr-rw,n=z.n,lw=rw/n;
    g.fillStyle='#e9e4d8';g.fillRect(0,0,W_,H_);g.fillStyle='#8f8b83';g.fillRect(xl,0,rw,H_);g.strokeStyle='#cfcabf';g.lineWidth=2;g.beginPath();g.moveTo(xl,0);g.lineTo(xl,H_);g.moveTo(xr,0);g.lineTo(xr,H_);g.stroke();
    g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=1.4;g.setLineDash([7,8]);g.beginPath();for(let i=1;i<n;i++){g.moveTo(xl+i*lw,0);g.lineTo(xl+i*lw,H_);}g.stroke();g.setLineDash([]);
    const y0=H_/2-9,y1=H_/2+9;g.fillStyle='#f4f1ea';for(let x=xl+3;x<xr-2;x+=Math.max(5,k*.95))g.fillRect(x,y0,Math.max(2.6,k*.48),18);
    /* the walker: at the curb until the road is clear for the time it takes (with a signal, the cars stop) */
    const rate=z.v/57600,cl=Math.max(14,k*4.3),cw=Math.max(6,Math.min(lw*.62,k*1.8)),sp=k*11;z.t=(z.t||0)+dt;z.cars=z.cars||[];const busy=z.p>0&&z.p<1;
    const hold=z.sig&&busy;if(!still()&&!hold&&Math.random()<Math.min(.9,rate*dt)){const i=Math.floor(Math.random()*n);if(!z.cars.some(q=>q.i===i&&q.y<cl*1.4))z.cars.push({i,y:-cl,c:['#f4f1ea','#2c2a27','#9a3a2c','#3f5f86','#b9b4a8','#d8c48a'][Math.floor(Math.random()*6)]});}
    for(const q of z.cars){const stop=z.sig&&busy&&q.y+cl<(H_/2-11)&&q.y+cl+sp*dt*3>=(H_/2-13);if(!stop)q.y+=sp*dt;const x=xl+(q.i+.5)*lw-cw/2,up=q.i<n/2,y=up?H_-q.y-cl:q.y;g.fillStyle=q.c;g.beginPath();g.roundRect?g.roundRect(x,y,cw,cl,2.5):g.rect(x,y,cw,cl);g.fill();g.fillStyle='rgba(30,30,30,.55)';g.fillRect(x+1.5,y+cl*(up?.24:.58),cw-3,cl*.18);}
    z.cars=z.cars.filter(q=>q.y<H_+cl);
    if(z.p==null){z.p=0;z.w8=1.2;}if(z.p===0){z.w8-=dt;const clear=z.sig?z.cars.every(q=>q.y>H_*.5||q.y+cl<H_/2-12):z.cars.length===0&&(z.v<6000||Math.random()<dt*.6);if(z.w8<=0&&clear)z.p=1e-4;}else{z.p+=dt/Math.max(2,z.s);if(z.p>=1){z.p=0;z.w8=1.6;}}
    if(still())z.p=.5;const px=xr+11-(rw+22)*z.p,py=H_/2+(z.p>0?Math.sin(z.t*9)*1.1:0);g.fillStyle='#fff';g.beginPath();g.arc(px,py,8.5,0,7);g.fill();g.fillStyle='#121212';g.beginPath();g.arc(px,py-2.4,2.7,0,7);g.fill();g.beginPath();g.ellipse(px,py+3.2,4,2.8,0,0,7);g.fill();}

  /* ---------- the noise: a line as long, as thick and as red as it is loud ---------- */
  function drawNoise(dt){const c=nar.querySelector('.nar-n'),W_=c.clientWidth,H_=c.clientHeight;if(!W_)return;nz+=(nzT-nz)*Math.min(1,dt*1.8);const dp=Math.min(2,devicePixelRatio||1);if(c.width!==Math.round(W_*dp)){c.width=Math.round(W_*dp);c.height=Math.round(H_*dp);}const g=c.getContext('2d');g.setTransform(dp,0,0,dp,0,0);g.clearRect(0,0,W_,H_);
    const u=clamp((nz-48)/28,0,1),L=W_*(.12+.88*Math.pow(u,1.15)),th=1.6+u*u*13,am=still()?0:u*u*(H_/2-th/2-1),t=performance.now()/1000,col=colRG(clamp(1-(nz-52)/20,0,1));
    g.strokeStyle='#e6e2d8';g.lineWidth=1.5;g.lineCap='round';g.beginPath();g.moveTo(2,H_/2);g.lineTo(W_-2,H_/2);g.stroke();
    g.strokeStyle=col;g.lineWidth=th;g.lineJoin='round';g.beginPath();const x1=W_-2-th/2;for(let i=0;i<=60;i++){const f=i/60,x=x1-(L-th)*f,e=Math.sin(Math.PI*Math.min(1,f*1.02));const y=H_/2+am*e*(Math.sin(f*L/13+t*9)*.55+Math.sin(f*L/7.3-t*13)*.45);i?g.lineTo(x,y):g.moveTo(x,y);}g.stroke();}

  /* ---------- the frame ---------- */
  function build(b){box=b;if(!nar){nar=document.createElement('div');nar.className='w3-nar';nar.innerHTML='<canvas class="nar-x" role="img" aria-label="החצייה שלפניך"></canvas><p class="nar-t" aria-live="polite"></p><div class="nar-z" data-tip="הרעש על המדרכה כאן: ככל שרועש יותר, הקו ארוך, עבה ואדום יותר. חישוב מנפחי התנועה, 06:00–20:00"><canvas class="nar-n" aria-hidden="true"></canvas><span></span></div>';
      mood=document.createElement('div');mood.className='w3-mood';pill=document.createElement('div');pill.className='w3-trip';pill.hidden=true;pill.addEventListener('click',e=>{const b_=e.target.closest('button');if(!b_)return;if(b_.dataset.t==='x')endTrip();else if(b_.dataset.t==='back')leg(trip.i,false);else if(b_.dataset.t==='list')home();});}
    for(const n of [mood,nar,pill])if(n.parentNode!==box)box.appendChild(n);}
  function tick(){if(!on)return;raf=requestAnimationFrame(tick);const n=performance.now(),dt=Math.min(.08,(n-(tick.t||n))/1000);tick.t=n;drawNoise(dt);if(X)drawCross(X,dt);}
  function start(b,r,md){build(b);on=true;B=null;q0=null;X=null;cur=null;nar.classList.remove('xing');if(!hold)nar.querySelector('.nar-t').textContent='';said='';cancelAnimationFrame(raf);tick.t=0;raf=requestAnimationFrame(tick);
    if(!trip&&!hold){been=[];LOG=[];}hold=false;been.push(r);if(been.length>8)been.shift();pilled();}
  let hold=false;
  function stop(){on=false;cancelAnimationFrame(raf);X=null;q0=null;B=null;if(!hold){trip=null;been=[];if(pill)pill.hidden=true;}}
  function say(t,k,pr){if(!t||t===said)return;said=t;const p=nar.querySelector('.nar-t');p.classList.remove('in');void p.offsetWidth;p.textContent=t;p.classList.add('in');last=performance.now();cur={k,pr:pr||1};if(k!=='x'&&k!=='sys')LOG.unshift(t);else if(k==='sys')LOG.unshift(t);if(LOG.length>40)LOG.length=40;paint();}
  /* the story so far, in the drawer */
  function paint(){const el=document.querySelector('.wk-story');if(el)el.innerHTML=html();}
  const html=()=>LOG.length?LOG.slice(0,7).map((t,i)=>'<li'+(i?' style="opacity:'+Math.max(.35,1-.16*i).toFixed(2)+'"':'')+'>'+esc(t)+'</li>').join(''):'<li>הסיפור נכתב תוך כדי הליכה.</li>';

  /* ---------- every step ---------- */
  function move(q){if(!on||!EYE.X.r)return;const r=EYE.X.r,c=EYE.X.c,dw=EYE.X.dw,md=q.ride?'bike':'walk',P_=prof(r);const key=(r.i>=0?'r'+r.i:'s'+r.sid+'/'+r.edges[0])+dw+md+S.future;
    if(!B||B.key!==key){const first=!B;B={key,L:beats(r,dw,md)};fired=new Set();for(const b of B.L)if((b.c-c)*dw<-3)fired.add(b);lastC=c;
      if(first){const w=EYE.X.way(r,c,dw);say(cont?cont:trip&&trip.i===0?'יוצאים לדרך, '+trip.t+'. '+(trip.len/1000).toFixed(1)+' ק״מ, כ-'+Math.round(trip.len/(md==='bike'?250:80))+' דקות.':(md==='bike'?'רוכבים ב':'הולכים ב')+st_(r.name)+', '+w+'. '+(feelAt(r,P_,c,md)[0]||['',''])[1],'sys',3);cont='';}}
    nzT=val(P_,'db',c);if(!nz)nz=nzT;const lb=nar.querySelector('.nar-z span'),l=loud(nzT);if(lb.textContent!==l)lb.textContent=l;
    const s=val(P_,md,c);mood.style.setProperty('--m',colRG(s));mood.style.opacity=clamp(Math.abs(s-.5)*1.7,0,.8).toFixed(2);mood.classList.toggle('hot',s<.32);
    const now=performance.now(),idle=now-last;
    /* a crossing takes the stage from 30 m before it until the far curb */
    const z=crossing(q);if(z){if(!X||X.key!==z.key){X=z;nar.classList.add('xing');nar.style.setProperty('--cr',colRG(z.g));nar.classList.toggle('low',box.clientHeight<480);say(crossText(z,q.ride),'x',4);if(z.g<.45)LOG.unshift('קשה לחצות את '+z.a.name+'.');paint();}}else if(X){X=null;nar.classList.remove('xing');}
    /* the beats one passes; a stronger one may cut in, the rest wait their turn */
    if(!z){let b=null;for(const o of B.L){if(fired.has(o))continue;const rel=(o.c-c)*dw;if(rel>(q.ride?14:7))break;if(rel<-(q.ride?40:18)){fired.add(o);continue;}if(!b||o.pr>b.pr)b=o;}
      if(b&&(idle>4200||cur&&b.pr>cur.pr+1&&idle>1500||cur&&cur.k==='x')){fired.add(b);say(b.t,b.k,b.pr);}}
    if(trip)along(q);}

  /* ---------- going on: at the end of a street ---------- */
  let cont='';
  function onward(){const r=EYE.X.r;if(!r)return false;const W_=WALK.cur&&WALK.cur.W,q=WSTAGE.view&&WSTAGE.view.state();if(!W_||!q)return false;const dir=q.dir||1,E_=W_.pos(dir>0?W_.len:0,0),hx=E_[2]*dir,hy=E_[3]*dir,md=q.ride?'bike':'walk';
    const own=new Set(r.edges),nd=new Set();let seed=-1,bd=60;for(const e of r.edges)for(const v of [E[2*e],E[2*e+1]]){const d=Math.hypot(NXY[2*v]-E_[0],NXY[2*v+1]-E_[1]);if(d<bd){bd=d;seed=v;}}if(seed<0)return false;
    /* the junction may be a few nodes wide */
    const Q=[[seed,0]];nd.add(seed);while(Q.length){const[v,d]=Q.pop();for(let k=off[v];k<off[v+1];k++){const e=ade[k],w=adj[k];if(d+EW[e]<=32&&!nd.has(w)&&(own.has(e)||!goodName(SNAMES[ES[e]]))){nd.add(w);Q.push([w,d+EW[e]]);}}}
    const O=[];for(const v of nd)for(let k=off[v];k<off[v+1];k++){const e=ade[k],w=adj[k];if(own.has(e)||ES[e]===r.sid||nd.has(w))continue;const l=Math.hypot(NXY[2*w]-NXY[2*v],NXY[2*w+1]-NXY[2*v+1])||1,ux=(NXY[2*w]-NXY[2*v])/l,uy=(NXY[2*w+1]-NXY[2*v+1])/l,a={e,v,w,ux,uy};a.dot=ux*hx+uy*hy;a.cr=ux*hy-uy*hx;if(a.dot<-.6)continue;if(q.ride&&!EYE.X.rideArm(a))continue;const nm=EROAD[e]>=0?ROADS[EROAD[e]].name:goodName(SNAMES[ES[e]])?protoDisp(ES[e]):'';if(!nm)continue;let r2;try{r2=recOf(e);}catch(x){continue;}if(!r2||r2.len<50)continue;
      /* how pleasant it is: the lens over the first 200 m that way */
      let t=0,s=0,p=w,pe=e;const seen=new Set([e]);for(let g=0;g<18&&t<200;g++){const z=LS[md][pe];s+=(z===z?z:.4)*EW[pe];t+=EW[pe];let bx=-1,bdot=.3;for(let j=off[p];j<off[p+1];j++){const f=ade[j];if(seen.has(f)||ES[f]!==ES[e])continue;const x=NXY[2*adj[j]]-NXY[2*p],y=NXY[2*adj[j]+1]-NXY[2*p+1],h=Math.hypot(x,y)||1,dd=(x*ux+y*uy)/h;if(dd>bdot){bdot=dd;bx=j;}}if(bx<0)break;pe=ade[bx];seen.add(pe);p=adj[bx];}
      a.s=s/Math.max(1,t);a.name=nm;a.r=r2;a.old=been.includes(r2);O.push(a);}
    if(!O.length)return false;const fresh=O.filter(a=>!a.old),L=fresh.length?fresh:O;const str=L.filter(a=>a.dot>.75).sort((a,b)=>(b.dot+(EROAD[b.e]>=0?.12:0))-(a.dot+(EROAD[a.e]>=0?.12:0)))[0];const pick=str||L.sort((a,b)=>(b.s+.25*b.dot)-(a.s+.25*a.dot))[0];
    cont=str?'ממשיכים ישר, ומכאן הרחוב נקרא '+pick.name+'.':r.name+' נגמר. ממשיכים '+(pick.cr>0?'ימינה':'שמאלה')+' ל'+st_(pick.name)+(L.length>1?', הדרך הנעימה יותר מכאן.':'.');hold=true;const ok=EYE.X.turn(pick);if(!ok){hold=false;cont='';}return ok;}
  /* the 3D view reached an end: true when the walk goes on */
  function end(){if(trip){if(trip.off)return onward();if(trip.i<trip.L.length-1)return leg(trip.i+1,true);arrive();return false;}if(onward())return true;say('כאן הרחוב נגמר, ואין לאן להמשיך. אפשר להסתובב.','sys',5);return false;}
  /* a turn that was chosen by hand */
  function turned(a){if(trip){const n=trip.L[trip.i+1];let r2=null;try{r2=recOf(a.e);}catch(e){}if(n&&r2===n.r&&!trip.off){hold=true;leg(trip.i+1,true);return true;}trip.off=true;}hold=true;cont='פונים ל'+st_(a.name)+'.';return false;}

  /* ---------- a trip: a whole way, street after street ---------- */
  /* edges in any order become one path from end to end; from: the node it starts at, when known */
  function order(ed,from){const G=new Map(),add=(a,b,e)=>{let l=G.get(a);if(!l)G.set(a,l=[]);l.push([b,e]);};for(const e of ed){add(E[2*e],E[2*e+1],e);add(E[2*e+1],E[2*e],e);}
    const far=src=>{const D_=new Map([[src,0]]),pr=new Map(),Q=[src];while(Q.length){let k=0;for(let i=1;i<Q.length;i++)if(D_.get(Q[i])<D_.get(Q[k]))k=i;const v=Q.splice(k,1)[0];for(const[w,e]of G.get(v)){const d=D_.get(v)+EW[e];if(!D_.has(w)||d<D_.get(w)-1e-6){if(!D_.has(w))Q.push(w);D_.set(w,d);pr.set(w,[v,e]);}}}let f=src,m=0;for(const[v,d]of D_)if(d>m){m=d;f=v;}return{f,m,pr};};
    let a=from;if(a==null||!G.has(a)){let best=null;const seen=new Set();for(const v of G.keys()){if(seen.has(v))continue;const x=far(v);seen.add(v);for(const k of x.pr.keys())seen.add(k);const y=far(x.f);if(!best||y.m>best.m)best={m:y.m,a:x.f};}a=best.a;}
    const t=far(a),N_=[t.f],P_=[];let v=t.f;while(v!==a){const[p,e]=t.pr.get(v);P_.push(e);N_.push(p);v=p;}return{nd:N_.reverse(),ed:P_.reverse()};}
  function legs(o,md){const L=[];let k=null;o.ed.forEach((e,i)=>{let r=null;try{r=recOf(e);}catch(x){}if(!r)return;if(!k||k.r!==r){k={r,a:o.nd[i],b:o.nd[i+1],len:0};L.push(k);}k.b=o.nd[i+1];k.len+=EW[e];});
    /* a few metres of another street at a junction are not a leg */
    for(let i=L.length-1;i>=0;i--)if(L[i].len<36&&L.length>1){if(i<L.length-1)L[i+1].a=L[i].a;else L[i-1].b=L[i].b;L.splice(i,1);}for(let i=L.length-1;i>0;i--)if(L[i].r===L[i-1].r){L[i-1].b=L[i].b;L[i-1].len+=L[i].len;L.splice(i,1);}
    return L;}
  const nameOf=r=>st_(goodName(r.name)||r.i>=0?r.name:'');
  /* o: {ed, from, t (what it is called), mode, back (function: where the button at its end leads)} */
  function go(o){const p=order(o.ed,o.from);if(o.mode==='ride'&&o.from==null){let w=0,g=0;p.ed.forEach((e,i)=>{if(rideOut(e,p.nd[i]))w+=EW[e];if(rideOut(e,p.nd[i+1]))g+=EW[e];});if(g>w){p.nd.reverse();p.ed.reverse();}}
    const L=legs(p,o.mode);if(!L.length)return false;const len=L.reduce((s,l)=>s+l.len,0);/* a way that ends on a bit of a ring one cannot walk along ends at the street before it */while(L.length>1&&!walkable(L[L.length-1]))L.pop();trip={L,i:0,t:o.t,to:o.to||'',mode:o.mode,len,done:0,off:false,back:o.back||null};been=[];LOG=[];return leg(0,false,true);}
  function leg(i,auto,first){while(i<trip.L.length&&!walkable(trip.L[i]))i++;if(i>=trip.L.length){arrive();return false;}
    trip.i=i;trip.off=false;trip.done=trip.L.slice(0,i).reduce((s,l)=>s+l.len,0);const l=trip.L[i],B_=SEC.blocks(l.r);let k=0;if(auto)cont='ממשיכים ל'+nameOf(l.r)+'.';hold=true;openProfile(l.r,false);WALK.open(l.r,k,{x:NXY[2*l.a],y:NXY[2*l.a+1],tx:NXY[2*l.b],ty:NXY[2*l.b+1],mode:trip.mode,fly:!!first});return true;}
  function walkable(l){const W_=WSTREET.build(l.r),a=pr(W_,l.a),b=pr(W_,l.b);return a!=null&&b!=null&&Math.abs(b-a)>=8;}
  const pr=(W_,v)=>{const p=W_.proj(NXY[2*v],NXY[2*v+1],90);return p?clamp(p[0],0,W_.len):null;};
  function along(q){const l=trip.L[trip.i],W_=WALK.cur&&WALK.cur.W;if(!l||!W_||WALK.cur.r!==l.r){pilled();return;}if(l.W!==W_){l.W=W_;l.s0=pr(W_,l.a);l.s1=pr(W_,l.b);l.dir=l.s1>=l.s0?1:-1;}
    const f=clamp((q.s-l.s0)/((l.s1-l.s0)||1),0,1);trip.at=trip.done+f*l.len;pilled();if(trip.off||trip.over)return;
    if(!X&&!trip.half&&trip.at>trip.len/2){trip.half=1;say('חצי הדרך מאחוריך.','sys',4);}if(!X&&!trip.near&&trip.len-trip.at<260&&trip.len>900){trip.near=1;say('עוד '+Math.round((trip.len-trip.at)/50)*50+' מ׳'+(trip.to?' עד '+trip.to:' לסוף המסלול')+'.','sys',4);}
    if(q.play&&q.dir===l.dir&&(l.s1-q.s)*l.dir<=3.5){if(trip.i<trip.L.length-1)WSTAGE.then(()=>leg(trip.i+1,true));else arrive();}}
  function arrive(){trip.over=true;trip.at=trip.len;WSTAGE.toggle(false);say((trip.to?'הגעת אל '+trip.to:'הגעת לסוף המסלול')+'. '+(trip.len/1000).toFixed(1)+' ק״מ, '+trip.L.length+' רחובות.','sys',6);pilled();}
  function endTrip(){trip=null;pilled();}
  function home(){const f=trip&&trip.back;setDrawer(false);if(f)f();}
  let pk='';function pilled(){if(!pill)return;pill.hidden=!trip;if(!trip){pk='';return;}const d=trip.at||0,k=trip.i+'|'+Math.round(d/50)+'|'+trip.off+'|'+!!trip.over;if(k===pk)return;pk=k;
    pill.innerHTML='<span class="tr-t"><b>'+esc(trip.t)+'</b><small>'+(trip.off?'יצאת מהמסלול':(d/1000).toFixed(1)+' מתוך '+(trip.len/1000).toFixed(1)+' ק״מ')+'</small></span>'+(trip.over&&trip.back?'<button type="button" data-t="list">חזרה למסלול</button>':trip.off?'<button type="button" data-t="back">חזרה למסלול</button>':'')+'<button type="button" class="tr-x" data-t="x" aria-label="לא לעקוב אחרי המסלול" data-tip="להמשיך ללכת בלי המסלול">×</button><i style="width:'+(100*d/trip.len).toFixed(1)+'%"></i>';}
  /* the arm of a junction that the trip takes */
  const next=()=>{if(!trip||trip.off||trip.over)return null;const n=trip.L[trip.i+1],l=trip.L[trip.i];return n&&l&&WALK.cur&&WALK.cur.r===l.r&&l.s1!=null&&Math.abs(l.s1-(WSTAGE.view?WSTAGE.view.state().s:0))<130?n.r:null;};
  return{start,stop,move,end,turned,go,leg,order,legs,beats,prof,crossText,roadOf,html,next,onward,get trip(){return trip;},get log(){return LOG;},get on(){return on;},get going(){return hold;},set hold(v){hold=v;},recOf};})();
/* stroll: end */
/* eyelevel: end */
/* flows: walking and cycling chains (רצפים) and the gateways between them (מעברים), section 29.
   Reads gate.json (pipeline/flows_v29.py). Chains of the walking environments and the cycling networks
   are drawn by drawNet; this module adds the car-free chains, the gateways, their card and their fixes. */
const GJ=J('d-gate');
const GCH={walk:GJ.chains.walk.map((c,i)=>({...c,i,ed:dec(c.ed,Int32Array),pl:polys(c.pl)})),bike:GJ.chains.bike.map((c,i)=>({...c,i,ed:dec(c.ed,Int32Array),pl:polys(c.pl)}))};
for(const k of ['walk','bike'])for(const c of GCH[k]){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const add=(x,y)=>{x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);};
  for(const e of c.ed)add(EMX[e],EMY[e]);if(c.pl)for(let k2=0;k2<c.pl.xy.length;k2+=2)add(c.pl.xy[k2],c.pl.xy[k2+1]);c.bb=[x0,y0,x1,y1];c.c=[(x0+x1)/2,(y0+y1)/2];}
const GATES=GJ.gates.map((g,i)=>{const o={...g,i,ed:dec(g.ed,Int32Array),pl:g.pl?polys(g.pl):null};const xs=[g.x],ys=[g.y];if(o.pl)for(let k=0;k<o.pl.xy.length;k+=2){xs.push(o.pl.xy[k]);ys.push(o.pl.xy[k+1]);}
  o.bb=[Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];
  // the point the card and the marker stand on: the worst crossing, else the middle of the way
  const wc=g.cross.filter(c=>c[6]===2&&!c[1])[0]||g.cross.filter(c=>c[6]===2)[0];o.mx=wc?wc[4]:g.x;o.my=wc?wc[5]:g.y;return o;});
const GFIX=(GJ.fixes||[]).map(f=>({...f,ed:dec(f.edges||'',Int32Array),lt:dec(f.lights||'',Int32Array)}));
const GFIX_BY=new Map(GFIX.map(f=>[f.id,f]));
if(typeof fixAdd==='function')fixAdd(GJ.fixes||[]);                      // the shared fix list (story modules)
if(typeof FIX_TYPES!=='undefined')Object.assign(FIX_TYPES,{ramp:{label:'רמפה מתונה',scale:2,lens:['walk','bike'],icon:'M3 19h18M5 19l14-10M15 9h4v4'},passage:{label:'מעבר ישיר',scale:1,lens:['walk','bike'],icon:'M4 12h16M14 6l6 6-6 6M4 6v12'}});
if(typeof FIX_VIS!=='undefined')FIX_VIS.profile=(fix,el)=>{const g=GATES[fix.gate];if(g)el.innerHTML=gateProfile(g,fix);};
const GATE_HOW={walk:'ברגל',bike:'באופניים'};
const gateName=g=>'מ'+g.an+' ל'+g.bn;
const gateKindOn=()=>netOn();
const gateVisible=(g,k)=>g.mode===k&&bbIn(g.bb);
const chainSel=()=>S.ent&&S.ent.t==='gchain'?S.ent.i:-1;
const gateSel=()=>S.ent&&S.ent.t==='gate'?S.ent.i:-1;

/* the car-free chains: their network edges and their own path lines (park paths that are not streets) */
function drawChainLines(c,ch,col,w){if(ch.ed.length){c.beginPath();edgesPath(c,ch.ed);c.strokeStyle='#fff';c.lineWidth=w+2.5;c.stroke();c.strokeStyle=col;c.lineWidth=w;c.stroke();}
  if(ch.pl){c.beginPath();for(let i=0;i<ch.pl.n;i++)polyline(c,ch.pl,i);c.strokeStyle='#fff';c.lineWidth=w+2.5;c.stroke();c.strokeStyle=col;c.lineWidth=w;c.stroke();}}
function drawGates(c,k){const w=Math.max(3,Math.min(9,V.s*9)),gs=gateSel(),cs=chainSel(),G=GCH[k];
  // free chains (not in the environments or networks drawn by drawNet)
  G.forEach(ch=>{if(ch.kind!=='free'||!bbIn(ch.bb))return;c.globalAlpha=(gs>=0||cs>=0)&&cs!==ch.i?0.35:1;drawChainLines(c,ch,NWCOL[k][2],w*0.85);c.globalAlpha=1;});
  if(gs>=0&&GATES[gs].mode===k){const g=GATES[gs];for(const j of [g.a,g.b])if(j>=0){const ch=G[j];drawChainLines(c,ch,'#121212',w*0.9);}}
  if(cs>=0){drawChainLines(c,G[cs],'#121212',w*0.9);}
  // gateways: the way itself in the colour of its score, and a marker where it hurts most
  const show=g=>gateVisible(g,k)&&(cs<0||g.a===cs||g.b===cs)&&(gs<0||g.i===gs);
  const lw=Math.max(2.4,Math.min(7,V.s*7));
  GATES.forEach(g=>{if(!show(g)||!g.pl)return;c.beginPath();polyline(c,g.pl,0);c.strokeStyle='#fff';c.lineWidth=lw+3;c.stroke();c.strokeStyle=colRG(g.score/100);c.lineWidth=lw;c.setLineDash(g.score<50?[]:[6,4]);c.stroke();c.setLineDash([]);});
  const r=Math.max(5,Math.min(11,V.s*11));c.font='700 '+Math.round(r*1.05)+'px '+SANS();c.textAlign='center';c.textBaseline='middle';
  GATES.forEach(g=>{if(!show(g))return;if(ZB()<1&&g.score>=50&&gs!==g.i)return;const x=sx(g.mx),y=sy(g.my);
    dot(c,x,y,r+(g.i===gs?2:0),colRG(g.score/100),g.i===gs?'#121212':'#fff',g.i===gs?2.5:2);
    if(r>=8){c.fillStyle=onCol(colRG(g.score/100)).includes('color:#fff')?'#fff':'#121212';c.fillText(String(g.score),x,y+0.5);}});}
function hitGate(x,y){const k=gateKindOn();if(!k)return null;const tol=Math.max(10,11/V.s);let best=null,bd=tol;
  GATES.forEach(g=>{if(g.mode!==k)return;const d=Math.hypot(x-g.mx,y-g.my);if(d<bd){bd=d;best={t:'gate',i:g.i};}
    if(g.pl&&!best)for(let j=0;j<g.pl.xy.length-2;j+=2){const dd=segDistW(x,y,g.pl.xy[j],g.pl.xy[j+1],g.pl.xy[j+2],g.pl.xy[j+3]);if(dd<tol*0.6&&dd<bd){bd=dd;best={t:'gate',i:g.i};}}});
  if(best)return best;
  for(const ch of GCH[k]){if(ch.kind!=='free')continue;if(ch.pl)for(let i=0;i<ch.pl.n;i++)for(let j=ch.pl.st[i];j<ch.pl.st[i+1]-2;j+=2)if(segDistW(x,y,ch.pl.xy[j],ch.pl.xy[j+1],ch.pl.xy[j+2],ch.pl.xy[j+3])<tol*0.7)return{t:'gchain',i:ch.i};
    for(const e of ch.ed){const a=E[2*e],b=E[2*e+1];if(segDistW(x,y,NXY[2*a],NXY[2*a+1],NXY[2*b],NXY[2*b+1])<tol*0.7)return{t:'gchain',i:ch.i};}}
  return null;}
function labelGate(t,i){if(t==='gate'){const g=GATES[i];return[gateName(g),'מעבר בין רצפים '+GATE_HOW[g.mode]+' · ציון '+g.score+' · לחצו לפירוט'];}
  if(t==='gchain'){const k=gateKindOn()||'walk',ch=GCH[k][i];if(!ch)return null;return[ch.name.slice(0,2).join(' · '),'רצף בלי מכוניות · '+fmtM(ch.len)+' · לחצו לפירוט'];}return null;}

/* the elevation along the gateway, and for a ramp the way it would climb */
function gateProfile(g,fix){const P=g.prof;if(!P||P.length<2)return '';const W0=300,H0=104,pad=20;const L=P[P.length-1][0];
  const lim=fix&&fix.type==='ramp'?(fix.effect.find(r=>/שיפוע/.test(r[0]))||[0,0,5])[2]:null;
  const big=Math.max(g.up,g.dn),need=lim?big/(lim/100):0,Lx=Math.max(L,need);
  const zs=P.flatMap(p=>[p[1],p[2]]);const z0=Math.min(...zs),z1=Math.max(...zs,z0+4);
  const X=d=>pad+(W0-2*pad)*d/Lx,Y=z=>H0-pad-(H0-2*pad)*(z-z0)/(z1-z0);
  const line=(j,st)=>'<polyline fill="none" '+st+' points="'+P.map(p=>X(p[0]).toFixed(1)+','+Y(p[j]).toFixed(1)).join(' ')+'"/>';
  let s='<svg class="gprof" viewBox="0 0 '+W0+' '+H0+'" role="img" aria-label="'+esc('גובה לאורך המעבר: '+Math.round(z0)+' עד '+Math.round(z1)+' מ׳ מעל הים, לאורך '+fmtM(L))+'">';
  s+='<line x1="'+pad+'" x2="'+(W0-pad)+'" y1="'+(H0-pad)+'" y2="'+(H0-pad)+'" stroke="#d6d1c6"/>';
  if(lim){const up=g.up>=g.dn,zA=up?P[0][1]:P[0][1],zB=up?zA+big:zA-big;s+='<polyline fill="none" stroke="#121212" stroke-width="2" stroke-dasharray="5 4" points="'+X(0)+','+Y(zA).toFixed(1)+' '+X(need).toFixed(1)+','+Y(zB).toFixed(1)+'"/>'+
    '<text x="'+X(need).toFixed(1)+'" y="'+(Y(zB)-6).toFixed(1)+'" text-anchor="middle" font-size="12" font-weight="700" fill="#121212" style="direction:rtl">רמפה ב-'+lim+'%: '+fmtM(need)+'</text>';}
  s+=line(2,'stroke="#b9b3a6" stroke-width="1.5"')+line(1,'stroke="'+colRG(g.score/100)+'" stroke-width="3"');
  s+='<text x="'+(W0-4)+'" y="12" text-anchor="start" font-size="12" fill="#6b6860" style="direction:rtl">'+Math.round(z1)+' מ׳ מעל הים</text><text x="'+(W0-4)+'" y="'+(H0-4)+'" text-anchor="start" font-size="12" fill="#6b6860" style="direction:rtl">'+Math.round(z0)+' מ׳ מעל הים · '+(lim?'הדרך היום: ':'')+fmtM(L)+'</text></svg>';
  return s;}

const GATE_RULE='רצף = רחובות ושבילים שאפשר ללכת או לרכוב בהם ברצף בלי להתחכך בחלקים הפחות טובים של העיר: סביבות ההליכה ורשתות השבילים, ועוד קטעים בלי מכוניות (הטיילת, שבילי פארקים, רחובות הולכי רגל) של 800 מ׳ ומעלה ברגל ו-1.5 ק״מ באופניים. מעבר = הדרך הטובה ביותר מרצף אחד לאחר, עד 700 מ׳ ברגל ו-1 ק״מ באופניים, וגם הכניסות מהטיילת ומהפארקים לרחוב טוב בעיר. הציון יורד על חציית כביש סואן (בלי רמזור יותר מאשר עם), עלייה, ירידה מהאופניים, רכיבה בלי שביל לצד תנועה, מקטע חלש ועקיפה. גובה: Copernicus GLO-30 של סוכנות החלל האירופית, 30 מ׳, ונבדק מול מודל שני (AWS Terrain Tiles); רק עלייה של כמה מטרים לאורך המעבר אמינה ברזולוציה הזו. אין נתון פתוח על זמני רמזורים, מדרגות ועומס הולכי רגל.';
function gateCard(i){const g=GATES[i];if(!g)return;S.ent={t:'gate',i};bump();const col=colRG(g.score/100),L=PCL.gate(g);
  showCard(head(gateName(g),'מעבר בין רצפים '+GATE_HOW[g.mode]+(g.lm?' · '+esc(g.lm):''),col)+
    '<section><p class="verdict"><b class="k1">'+(g.score>=75?'המעבר מחבר בין הרצפים.':g.score>=50?'עוברים, אבל משלמים על זה בדרך.':'כאן הרצף נשבר.')+'</b> '+(g.len?fmtM(g.len)+' '+GATE_HOW[g.mode]+' מ'+esc(g.an)+' ל'+esc(g.bn)+'.':'')+'</p>'+
    '<div class="sx one"><div class="sx-t" style="'+onCol(col)+'" data-tip="0–100 מול ספים קבועים: חצייה, עלייה, ירידה מהאופניים, רכיבה בלי שביל, מקטע חלש, עקיפה"><b class="num">'+g.score+'</b><span>ציון המעבר</span></div></div></section>'+
    PCL.html('gt'+i,L)+
    (L.rest&&L.rest.length?'<section>'+lbl('עוד הצעות כאן')+'<div class="srank">'+L.rest.map(j=>'<button data-fix="'+j+'"><i style="background:#121212"></i><span>'+esc(mlText(FIX.titleOf(FIXES[j])))+'</span></button>').join('')+'</div></section>':'')+
    '<section>'+lbl('מה המעבר מחבר')+'<p class="ngrp">'+[g.a,g.b].filter(j=>j>=0).map(j=>{const ch=GCH[g.mode][j];return '<button class="chip sm" data-gch="'+j+'">'+esc(ch.name.slice(0,2).join(' · '))+' · '+fmtM(ch.len)+'</button>';}).join('')+(g.b<0?'<span class="chip sm">'+esc(g.bn)+'</span>':'')+'</p></section>'+
    '<section class="foot">'+src(GATE_RULE+' מקורות: רשת הרחובות, שבילי האופניים, הרמזורים והשטחים הירוקים של עיריית תל אביב-יפו; תנועה: ספירות משרד התחבורה ומודל; תאונות: למ״ס.')+'</section>',
    p=>{PCL.bind(p);p.querySelectorAll('[data-fix]').forEach(b=>b.onclick=()=>fixCard(+b.dataset.fix));p.querySelectorAll('[data-gch]').forEach(b=>b.onclick=()=>chainCard(g.mode,+b.dataset.gch));});
  const t=fitBB([g.bb[0]-150,g.bb[1]-150,g.bb[2]+150,g.bb[3]+150],40);flyTo(t.cx,t.cy,Math.min(t.s,1.8));}
function chainCard(k,i){const ch=GCH[k][i];if(!ch)return;S.ent={t:'gchain',i};bump();
  const gs=GATES.filter(g=>g.mode===k&&(g.a===i||g.b===i)).sort((a,b)=>a.score-b.score);
  showCard(head(ch.name.slice(0,2).join(' · '),(ch.kind==='free'?'רצף בלי מכוניות':ch.kind==='env'?'סביבת הליכה':'רשת שבילים')+' · '+fmtM(ch.len),NWCOL[k][2])+
    '<section>'+tiles([[fmtM(ch.len),'אורך הרצף',ch.kind==='free'?'רחובות ושבילים בלי מכוניות שמחוברים זה לזה, כולל שבילי אופניים בפארקים שאינם ברשת הרחובות':''],[gs.length,'מעברים','לרצפים אחרים ולרחובות טובים בעיר'],[gs.filter(g=>g.score<50).length,'מעברים שוברים','ציון מתחת ל-50']])+'</section>'+
    (gs.length?'<section>'+lbl('המעברים, החלשים קודם','ציון')+'<div class="srank">'+gs.slice(0,8).map(g=>'<button data-gate="'+g.i+'"><i style="background:'+colRG(g.score/100)+'"></i><span>'+esc(gateName(g))+' <small>'+(g.len?fmtM(g.len):'צמודים')+'</small></span><b class="num">'+g.score+'</b></button>').join('')+'</div></section>':'')+
    '<section class="foot">'+src(GATE_RULE)+'</section>',p=>p.querySelectorAll('[data-gate]').forEach(b=>b.onclick=()=>gateCard(+b.dataset.gate)));
  const t=fitBB([ch.bb[0]-100,ch.bb[1]-100,ch.bb[2]+100,ch.bb[3]+100],40);flyTo(t.cx,t.cy,Math.min(t.s,1.2));}
/* the panel: gateways ranked by how much fixing them would matter (score × residents near the ends) */
function gateSection(k){const all=GATES.filter(g=>g.mode===k),here=all.filter(g=>!AREA||AREA.f(g.mx,g.my)),bad=here.filter(g=>g.score<50);
  if(!here.length)return '';
  return '<section>'+lbl('מעברים בין רצפים','ציון')+'<p class="note">'+here.length+' מעברים'+(AREA?' כאן':' בעיר')+', מתוכם '+bad.length+' שוברים את הרצף (מתחת ל-50). הסדר לפי מה שהתיקון ישנה: ציון נמוך ותושבים רבים ליד הקצוות.</p><div class="srank">'+
    here.slice(0,10).map(g=>'<button data-gate="'+g.i+'"><i style="background:'+colRG(g.score/100)+'"></i><span>'+esc(gateName(g))+' <small>'+esc(g.story.split(':').slice(1).join(':').split('.')[0].trim())+'</small></span><b class="num">'+g.score+'</b></button>').join('')+'</div></section>';}
function bindGates(root){root.querySelectorAll('[data-gate]').forEach(b=>b.onclick=()=>gateCard(+b.dataset.gate));}
const GATE_LEG=k=>'<div class="lg-k"><span><i style="background:'+NWCOL[k][2]+'"></i>רצף בלי מכוניות: טיילת, שביל בפארק</span><span><i style="background:'+colRG(0.15)+';border-radius:50%"></i>מעבר בין רצפים, בצבע הציון שלו</span></div>';
/* the masthead street: a sidewalk, a bike lane and a traffic lane seen from above, moving at the atlas's own speeds
   (walking 4.8 km/h, bikes 15, buses 14: the mean measured on busy streets in the morning). The chosen lens lights its lane */
const STRT=(()=>{const el=document.getElementById('strt');if(!el)return{sync(){}};const PX=5;/* pixels to a metre */
  const lane=(cls,n,kmh,mk,rev)=>{const W_=Math.max(700,el.clientWidth||1400)+80,t=W_/(kmh/3.6*PX);let h='';for(let i=0;i<n;i++)h+='<i class="'+(rev&&i%2?'r':'')+'" style="--t:'+t.toFixed(1)+'s;--d:'+(-(i+((i*7)%5)/7)/n*t).toFixed(1)+'s">'+mk(i)+'</i>';return '<div class="'+cls+'">'+h+'</div>';};
  const ped=i=>'<svg width="14" height="12" viewBox="0 0 22 22"><ellipse cx="11" cy="11" rx="4" ry="7.5" fill="'+['#121212','#77746c','#a3a097','#4a4742'][i%4]+'"/><circle cx="11" cy="11" r="3.6" fill="'+['#d9b38c','#8a5a3c','#e6c7a6','#3b2a20'][(i*3)%4]+'"/></svg>';
  const bike=()=>'<svg width="24" height="10" viewBox="0 0 24 10"><path d="M1 5h22" stroke="#121212" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="11" cy="5" rx="3.4" ry="4.4" fill="#fff" stroke="#121212" stroke-width="1.2"/><circle cx="11.5" cy="5" r="2" fill="#121212"/></svg>';
  const bus=i=>i%4===0?'<svg width="58" height="12" viewBox="0 0 58 12"><rect width="58" height="12" rx="2.4" fill="#1f4fa8"/><rect x="4" y="2.6" width="42" height="6.8" rx="1.4" fill="#3d6fcc"/><rect x="51" y="1.4" width="4" height="9.2" rx="1.2" fill="#0c1f44"/></svg>':'<svg width="22" height="10" viewBox="0 0 22 10"><rect width="22" height="10" rx="3" fill="'+['','#fbfaf6','#77746c','#121212'][i%4]+'"/><rect x="6" y="1.4" width="3" height="7.2" rx="1" fill="#a8a49a"/><rect x="14.5" y="1.4" width="3.4" height="7.2" rx="1" fill="#a8a49a"/></svg>';
  const tram=()=>'<svg width="150" height="13" viewBox="0 0 150 13"><rect width="150" height="13" rx="4" fill="#121212"/>'+[4,41,78,115].map(x=>'<rect x="'+x+'" y="2.6" width="30" height="7.8" rx="1.4" fill="#f6f4ee"/>').join('')+'</svg>';
  function build(){const w=el.clientWidth||1400;el.innerHTML=lane('sl w',Math.round(w/62),4.8,ped,true)+lane('sl b',Math.round(w/210),15,bike)+lane('sl c',Math.round(w/120),14,bus)+lane('sl t',Math.max(1,Math.round(w/620)),14,tram);sync();}
  function sync(){el.dataset.lens=S.lens||'';el.classList.toggle('fut',!!S.future);}
  let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(build,300);});build();return{sync};})();
/* place-texts: begin */
/* who a place is, in one or two sentences written by hand from a named source, each read on 23.12.2026 (docs/RESEARCH.md):
   name → [text, [source titles or [label, link]]]. {name} or {name|shown text} is a link to that street. No figures here: those come
   from the atlas's own data, in the claims below. A place without an entry opens with the computed lead */
const PLACE_H=new Map([
  ['לב תל-אביב',['כאן תל אביב התחילה. {שדרות רוטשילד} היא השדרה הראשונה של העיר ועד היום עמוד השדרה של השכונה, ו{הרצל|רחוב הרצל} היה הראשון שתוכנן כדי שעיר תצמח סביבו.',['שדרות רוטשילד','רחוב הרצל (תל אביב)']]],
  ['הצפון הישן – החלק הדרומי',['הרשת שתכנן פטריק גדס בשנות העשרים עדיין עובדת כאן. רחובות מסחר ארוכים נמתחים מדרום לצפון, רחובות ושדרות יורדים אל הים, וביניהם רחובות פנימיים קטנים.',['תוכנית גדס']]],
  ['הצפון הישן – החלק הצפוני',['{נורדאו|שדרות נורדאו} היו פעם הקצה הצפוני של תל אביב. היום הן ציר ירוק בין {אבן גבירול} לחוף, בלב שכונה שנבנתה לפי תוכנית גדס.',['שדרות נורדאו','תוכנית גדס']]],
  ['הצפון החדש – החלק הדרומי',['כאן המסחר יושב על הקצה. האכסדרה הארוכה של {אבן גבירול} עוברת בגבול המערבי; פנימה השכונה נבנתה ברובה למגורים.',['הצפון החדש']]],
  ['הצפון החדש – סביבת ככר המדינה',['הכיכר הגדולה בישראל היא גם הלב המסחרי של האזור. ברוב הצפון החדש המסחר ברחוב מצומצם, וכאן הוא מקיף את הכיכר שתכננו אוסקר נימאייר, ישראל לוטן ואבא אלחנני.',['כיכר המדינה','הצפון החדש']]],
  ['הצפון החדש – החלק הצפוני',['שכונת מגורים עם רחוב אחד שיושבים בו: {יהודה המכבי}. יש בו בתי קפה ומסעדות, ובחלק המזרחי שלו נמצאת אחת משתי חזיתות המסחר הגדולות של הצפון החדש.',['הצפון החדש','רחובות תל אביב-יפו']]],
  ['בבלי',['הרחובות כאן הם מדף ספרים: הזוהר, בן סירא, סנהדרין, המשנה. השכונה התחילה כשיכון עממי בסוף שנות החמישים, על אדמות הכפר ג׳מאסין.',['שיכון בבלי']]],
  ['צמרות איילון',['מגדלים בתוך ירק, מאחורי קירות. קירות אקוסטיים ממערב וממזרח מגינים על השכונה מהרעש של {דרך נמיר} ושל נתיבי איילון.',['פארק צמרת']]],
  ['כרם התימנים',['סמטאות צרות, בתים צמודים וחצרות פנימיות. השכונה קמה בחומרים זולים, ומשנות התשעים נבנים בה בתי מידות והביקוש אליה גדל.',['כרם התימנים']]],
  ['נוה צדק',['השכונה שכמעט נהרסה. היא הייתה השכונה היהודית הרשמית הראשונה מחוץ לחומות יפו, ורק בסוף שנות השמונים נגנזה התוכנית להרוס אותה ובמקומה באה תוכנית שימור.',['נווה צדק']]],
  ['גני שרונה',['מושבה חקלאית של טמפלרים, שהעיר צמחה סביבה. אחר כך ישבו בבתים שלטונות המנדט ומשרדי ממשלה, ואחרי שימור הם נפתחו כמתחם של מסעדות וחנויות.',['שרונה (מושבה)']]],
  ['מונטיפיורי',['שכונה שקרויה על שם פרדס. הוא היה הראשון בארץ שיהודים נטעו וטיפלו בו, והשכונה שקמה במקומו הייתה עצמאית עד שנות הארבעים.',['שכונת מונטיפיורי']]],
  ['צפון יפו',['השכונה של שוק הפשפשים. השוק צמח ליד {יפת|רחוב יפת}, שבחלקו הצפוני עובר בתוואי החומות של העיר העתיקה.',['יפו']]],
  ['יפו העתיקה, נמל יפו',['הגבעה שממנה יפו התחילה. היא משקיפה על הים ונוחה להגנה, ומה שנקרא היום העיר העתיקה הוא מה שהיה פעם בתוך החומות.',['יפו']]],
  ['עג׳מי וגבעת עליה',['רחובות צרים ובתים צפופים בין {יפת|רחוב יפת} לים. בתים מהתקופה העות׳מאנית עומדים ליד בתים חדשים, וערבים ויהודים גרים כאן זה ליד זה. גבעת עלייה, בדרום, התחילה ככפר דייגים.',["עג'מי",'גבעת עלייה']]],
  ['צהלון ושיכוני חסכון',['שיכוני רכבת שנבנו לעולים חדשים. הם קמו בשנות החמישים והשישים בין {שדרות ירושלים} לעג׳מי, באזור שהיו בו קודם בתים של תושבים ערבים.',['שיכוני חיסכון']]],
  ['יפו ג׳ ונוה גולן',['שיכונים שנבנו למפונים משכונות עוני. ביניהם נשאר פרדס דכה, מתחם ותיק שהשכונות קמו סביבו.',['היסטוריה של תל אביב','פרדס דכה']]],
  ['מכללת יפו תל אביב ודקר',['השיכונים כאן סודרו סביב גינות. הם נבנו בשנות החמישים לעולים מבולגריה, ליד רחובות ותיקים של יפו עם חצרות של עצי פרי.',["יפו א' (דקר)"]]],
  ['יפו ד׳ (גבעת התמרים)',['קצה העיר בדרום. מצד אחד בת ים, מצד שני חולון ונתיבי איילון.',["יפו ד'"]]],
  ['תכנית ל׳',['שכונה שנקראת על שם אות. לפי גרסה אחת זו Plan L, תוכנית מימי המנדט לאזור שמצפון לירקון. במשך שנים נאבקו התושבים ברעש של שדה דב.',['שכונת למד']]],
  ['נוה עופר',['שכונה שקיבלה שם חדש יחד עם השיקום. קודם קראו לה תל כביר; בשנות השבעים נבנו בה שיכונים חדשים, והשם הוחלף כדי לשנות גם את התדמית.',['נווה עופר']]],
  ['פלורנטין',['מלאכה, מסחר ומגורים על אותו רחוב: כך היא תוכננה מההתחלה. רחובות צרים, בניינים צמודים בשורה וחצרות פנימיות, על שטח שהיה פרדס.',['פלורנטין']]],
  ['נוה שאנן',['שכונה שתוכננה בצורת מנורה. האדריכל יוסף טישלר צייר אותה כך בשנות העשרים; היום היא גם הבית של התחנה המרכזית החדשה.',['נווה שאנן (תל אביב)','רחוב לוינסקי']]],
  ['שפירא',['שכונה שהייתה שנים מחוץ לעיר. היא קמה בשנות העשרים, קרויה על שם סוחר קרקעות מדטרויט, ובמפה מאמצע שנות הארבעים היא עוד מסומנת מחוץ לגבול תל אביב.',['שכונת שפירא']]],
  ['קרית שלום',['דרכים גדולות סוגרות עליה משלושה צדדים. {קיבוץ גלויות|דרך קיבוץ גלויות} מצפון, דרך בן צבי מדרום ונתיבי איילון ממזרח. הדיירים הראשונים דווקא דרשו לקרב אותה לתל אביב.',['קריית שלום']]],
  ['נחלת יצחק',['מושבה חקלאית שהפכה לשכונה של מגדלים. יהודים מקובנה הקימו אותה בשנות העשרים ממזרח לנחל איילון, ובמקום בית חרושת לשמן עומדים היום מגדלי תל אביב.',['נחלת יצחק (מזרח תל אביב)','מגדלי תל אביב']]],
  ['ביצרון ורמת ישראל',['שתי שכונות משני צידי {משה דיין|דרך משה דיין}. ביצרון קרויה על שם עזרה ובצרון, חברת השיכון העירונית שבנתה אותה.',['ביצרון (שכונה)']]],
  ['רמת הטייסים',['שיכונים נמוכים בתוך גינות. הבתים בני שתיים או שלוש קומות, עם גגות רעפים, ובמרכז גינת אשרמן והאנדרטה לטייסים.',['רמת הטייסים']]],
  ['יד אליהו',['שכונה לחיילים משוחררים שגדלה להיות מהגדולות בעיר. {לה גוארדיה} הוא הרחוב הראשי שלה, וחוצה אותה ממזרח למערב.',['יד אליהו']]],
  ['התקוה',['שכונה צפופה עם שוק משלה. {אצ״ל|רחוב האצ״ל} הוא הרחוב הראשי, וגן התקווה ניטע בשנות החמישים כדי לתת לה שטח ירוק.',['שכונת התקווה']]],
  ['עזרא והארגזים',['בכל חורף היה נחל איילון מנתק את עזרא מתל אביב. הארגזים שלידה התרחבה בלי שהוקמו בה תשתיות, והיום נבנית בה שכונה חדשה.',['שכונת עזרא','שכונת הארגזים','אחים דוניץ']]],
  ['כפיר',['שכונה שזכתה בפרס על התכנון שלה. אורה ויעקב יער וע. הלל תכננו אותה במקום בתים ישנים בני קומה אחת של כפר שלם, וקיבלו את פרס רוקח.',['נווה כפיר']]],
  ['נוה ברבור, כפר שלם מערב',['בניינים רבי קומות ליד כפר שלם. הם נבנו בשנות השבעים, אחרי שתושבים פונו מחלקים של הכפר, שקם על שטח הכפר הערבי סלמה.',['נווה ברבור','סלמה (יפו)']]],
  ['נוה אליעזר וכפר שלם מזרח',['שכונה שנבנית מחדש. היא הוקמה בשנות השבעים על חורבות הכפר הערבי סלמה, ובשנים האחרונות פינוי-בינוי גדול מוסיף בה מאות דירות.',['נווה אליעזר']]],
  ['נוה חן',['שכונה עם שתי כניסות ראשיות. האחת מ{הטייסים|דרך הטייסים}, השנייה מ{מח״ל|רחוב מח״ל}, וממערב רק כניסה קטנה דרך {סנפיר}.',['נווה חן']]],
  ['ניר אביב',['כאן מתחילים קווי האוטובוס. מסוף הטייסים יושב בשכונה, ובגן גיורא שעל {הטייסים|דרך הטייסים} משוחזרת גת מהתקופה הביזנטית.',['מסוף הטייסים','גת כפר שלם']]],
  ['רמת אביב ג׳',['שכונה שהתחילה בהגרלות. היא תוכננה בתחילת שנות השבעים לזוגות צעירים ולזכאי דיור, והרבה מהדירות חולקו בהגרלה.',["רמת אביב ג'"]]],
  ['נוה אביבים וסביבתה',['שכונה מתוכננת של שנות השבעים, בין {חיים לבנון} ל{דרך נמיר}. הבתים הראשונים קמו בשנות השישים והאחרונים רק בשנות התשעים.',['נווה אביבים']]],
  ['רמת-אביב',['ראש העיר רצה כאן בתים פרטיים; גולדה מאיר התעקשה על שיכונים, וניצחה. כך קמה בשנות החמישים "רמת אביב הירוקה", לעולים חדשים.',['רמת אביב']]],
  ['אפקה',['שכונה שנבנתה בשנות החמישים למפקדי ההגנה. היום היא מהיוקרתיות בעיר.',['אפקה']]],
  ['כוכב הצפון',['שכונה של שנות התשעים שנגסה בשכנה שלה. כשהיא קמה, הצד הדרומי של {ש״י עגנון} עבר אליה מתוכנית ל׳.',['שכונת למד']]],
  ['נופי ים',['שתי שכונות חדשות משני צידי {לוי אשכול}. הרחובות של הגוש הגדול מתחברים רק אליו, גם אם {איינשטיין} עובר ממש לידם, וכל התנועה מתנקזת לציר אחד.',[['Time Out, "הגוש הגדול"','https://timeout.co.il/הגוש-הגדול/'],['גלובס, במאקו','https://www.mako.co.il/finances-real-estate/Article-eaee7c2ea743091027.htm']]]],
  ['צוקי אביב',['רצועה בין {דרך נמיר} לחוף הים. הבנייה התחילה בשנות השמונים סביב אזורי חן, והואצה בעשורים האחרונים.',['צוקי אביב']]],
  ['תל ברוך',['שכונה מלפני קום המדינה, מצפון לירקון. ראשוניה באו מטורקיה ומבולגריה, והיום שדרות קק״ל חוצות אותה לשני חלקים.',['תל ברוך']]],
  ['תל ברוך צפון',['החלק החדש של תל ברוך. הבנייה כאן התחילה רק בסוף שנות התשעים.',['תל ברוך']]],
  ['מעוז אביב',['שכונה עם אגודה שיתופית משלה. היא נבנתה בשנות החמישים לאנשי צבא וביטחון, והתכנון של זאב רכטר זכה בפרס רוקח.',['מעוז אביב']]],
  ['נאות אפקה ב׳',['הגבעה של השכונה הייתה קו הגנה טורקי במלחמת העולם הראשונה. בשנות השישים קמו סביבה שיכונים, ואחר כך גם הבניינים הגבוהים יותר של גבעת הפרחים.',['נאות אפקה']]],
  ['הדר-יוסף',['שכונה ששמה זוכר גשר. ג׳סר אל-הדאר הוא הגשר שליד עשר טחנות; חלקו השני של השם הוא על שם יוסף אלישר, שרכש כאן אדמות. בפועל היא נמשכת עד הירקון.',['הדר יוסף']]],
  ['המשתלה',['הנקודה הגבוהה ביותר בעיר נמצאת כאן. השכונה נבנתה בשנות התשעים במקום המשתלה העירונית, על הגבול עם רמת השרון.',['המשתלה','דרך משה סנה']]],
  ['גני צהלה, רמות צהלה',['שתי שכונות בנות של צהלה, משני צידי {צה״ל|רחוב צה״ל}. הדיירים הראשונים היו בעיקר זוגות צעירים שזכו בהגרלה.',['צהלה']]],
  ['צהלה',['השכונה של קציני צבא הקבע, שנחשבת היום לאחת היוקרתיות בישראל. גם השם שלה בא מצה״ל.',['צהלה']]],
  ['נוה שרת',['מעברה שהפכה לשכונה. היא התחילה כ"יד המעביר", חיה שנים בצל צהלה היוקרתית שלידה, ועכשיו פינוי-בינוי גדול משנה אותה.',['נווה שרת']]],
  ['נוה דן',['השכונה של נהגי האוטובוס. היא נבנתה לחברי קואופרטיב דן, ורבים מהתושבים הראשונים היו נהגים.',['שיכון דן']]],
  ['רמת החייל',['השכונה שתל אביב לא רצתה. היא קמה אחרי מלחמת העצמאות למשוחררים, לאלמנות ולנכים; העירייה סירבה לספח אותה, רמת גן דווקא רצתה, ומשרד הפנים הכריע.',['רמת החייל']]],
  ['גבעת הרצל, אזור המלאכה-יפו',['אזור של מלאכה ומסחר יותר מאשר של מגורים. גבעת הרצל יושבת בין פלורנטין, שפירא ויפו.',['גבעת הרצל']]]]);
const PLACE_S=new Map([
  ['שדרות רוטשילד',['השדרה הראשונה של תל אביב, שנולדה מוואדי שהיה קשה לבנות בו.',['שדרות רוטשילד']]],
  ['אלנבי',['פעם קראו לו דרך הים, והוא עדיין יורד מכיכר המושבות אל החוף.',['רחוב אלנבי']]],
  ['אבן גבירול',['הגבול בין הצפון הישן לצפון החדש, עם אכסדרה מסחרית ארוכה.',['הצפון החדש']]],
  ['המלך ג׳ורג׳',['לפני שהיה רחוב הוא היה הדרך מיפו לכפר סומייל.',["רחוב המלך ג'ורג' (תל אביב)"]]],
  ['דיזנגוף',['ציר המסחר הארוך של תוכנית גדס, מ{אבן גבירול} ועד הנמל.',['רחוב דיזנגוף']]],
  ['בן יהודה',['אחד מרחובות המסחר הארוכים שתוכנית גדס מתחה מדרום לצפון.',['תוכנית גדס']]],
  ['בן גוריון',['הציר הירוק שתוכנן לחצות את רחובות המסחר ולהוביל אל הים.',['תוכנית גדס']]],
  ['נורדאו',['פעם הקצה הצפוני של תל אביב.',['שדרות נורדאו']]],
  ['נחלת בנימין',['מדרחוב ויריד אמנים בצפון, חנויות בדים לכל האורך.',['נחלת בנימין']]],
  ['הרצל',['הרחוב הראשון של תל אביב, שתוכנן כדי שעיר תצמח סביבו.',['רחוב הרצל (תל אביב)']]],
  ['שינקין',['הרחוב שבשנות השמונים היה לשם של סגנון חיים.',['רחוב שינקין','תל אביב-יפו']]],
  ['לוינסקי',['שני רחובות באחד: שוק תבלינים ומעדניות במערב, התחנה המרכזית החדשה במזרח.',['רחוב לוינסקי']]],
  ['יפת',['הדרך שהקיפה את חומות יפו, ואחר כך הדרך לעזה.',['רחוב יפת']]],
  ['שדרות ירושלים',['השדרה שמושל יפו פתח מקנאה בשדרה של תל אביב.',['רחובות תל אביב-יפו']]],
  ['דרך נמיר',['פעם קראו לה דרך חיפה, וזה עדיין התפקיד שלה: הכניסה הראשית לעיר מצפון.',['דרך נמיר']]],
  ['דרך בגין',['חלק מהדרך ההיסטורית מיפו לשכם. עד תחילת המאה הזאת קראו לה דרך פתח תקווה.',['דרך בגין (תל אביב)']]],
  ['לה גוארדיה',['הרחוב הראשי של יד אליהו.',['יד אליהו']]],
  ['יהודה המכבי',['רחוב של מגורים, בתי קפה ומסעדות.',['רחובות תל אביב-יפו']]],
  ['אצ״ל',['הרחוב הראשי של שכונת התקווה.',['שכונת התקווה']]]]);
/* {name|shown} → a link that opens the street; a source given as a title is a Hebrew Wikipedia article */
const placeTxt=t=>t.replace(/\{([^}|]+)(?:\|([^}]+))?\}/g,(m,n,v)=>{const i=SNAMES.indexOf(n);return i<0?(v||n):NARR.stLink({sid:i,name:v||n});});
const placeSrc=q=>q&&q[1]?'<div class="hp-src">'+q[1].map(s=>{const a=typeof s==='string'?['ויקיפדיה, "'+s+'"','https://he.wikipedia.org/wiki/'+s.replace(/ /g,'_')]:s;return '<a href="'+esc(encodeURI(a[1]))+'" target="_blank" rel="noopener">'+esc(a[0])+'</a>';}).join(' · ')+'</div>':'';
/* place-texts: end */
/* hood-profile: begin */
/* hood-profile (spec section 33): the neighbourhood told in free text at the top of the area panel, built from the atlas's own
   figures. What it is like, what works, what is missing and what would fix it, and a neighbour or look-alike only where the gap
   says something. Every phrase that names a place, a problem or a fix is a link: hover or tap shows it on the map (HPL below),
   and a fix opens its own card with the before and after. Reads only what the atlas already holds; no new data. */
const HP=(()=>{
  const NH=HOODS.length,RES=2000;
  const ED=(()=>{const a=HOODS.map(()=>[]);for(let e=0;e<M;e++){const h=EHOOD[e];if(h<NH)a[h].push(e);}return a.map(x=>Int32Array.from(x));})();
  /* the city splits some neighbourhoods into parts (הצפון הישן – החלק הצפוני / הדרומי, נאות אפקה א׳ / ב׳): one group per name */
  const base=n=>n.replace(/\s+–\s+(החלק|סביבת).*$/,'').replace(/\s+[אב]׳$/,'').trim();
  const GRP=HOODS.map(h=>base(h.name));
  /* neighbours: street edges that run from one neighbourhood into the other (at least two) */
  const ADJ=HOODS.map(()=>new Map());
  for(let e=0;e<M;e++){const a=NHOOD[E[2*e]],b=NHOOD[E[2*e+1]];if(a<NH&&b<NH&&a!==b){ADJ[a].set(b,(ADJ[a].get(b)||0)+1);ADJ[b].set(a,(ADJ[b].get(a)||0)+1);}}
  const inH=(x,y)=>{const h=hoodAt(x,y);return h?h.i:-1;};
  let PRE=null;
  function pre(){if(PRE)return PRE;
    const lots=HOODS.map(()=>[]),gard=HOODS.map(()=>[]),gates=HOODS.map(()=>[]),chain=HOODS.map(()=>new Map());
    LOTS.forEach(o=>{if(o.k!==0)return;const h=inH(o.x,o.y);if(h>=0)lots[h].push(o);});
    GARDENS.forEach(g=>{if(g.a<500)return;const h=inH(g.x,g.y);if(h>=0)gard[h].push(g);});
    GATES.forEach(g=>{const h=inH(g.mx,g.my);if(h>=0)gates[h].push(g);});
    for(const ch of GCH.walk){for(const e of ch.ed){const h=EHOOD[e];if(h<NH)chain[h].set(ch.i,(chain[h].get(ch.i)||0)+EW[e]);}}
    /* the farthest daily need for most residents (as in the walking panel) */
    const far=HOODS.map((H,h)=>{const w={};for(const j of hoodIdx[h]){let mk=null,mv=-1;for(const k of DAILY){const v=D[k][ANODE[j]];if(v>mv){mv=v;mk=k;}}if(mk)w[mk]=(w[mk]||0)+APOP[j];}
      const s=Object.entries(w).sort((a,b)=>b[1]-a[1]);return s.length?s[0][0]:null;});
    PRE={lots,gard,gates,chain,far};return PRE;}
  /* the figures, per neighbourhood and year */
  let ST=null,STF=-1;
  function stats(){if(ST&&STF===S.future)return ST;STF=S.future;const P_=pre(),rail=S.future?D.rail_future:D.rail_now;
    ST=HOODS.map((H,h)=>{const ed=ED[h],xh=X.hoods[h]||{},lz=LHOODS[h]||{},pop=HPOP[h],len=sumE(ed,()=>1),km=len/1000;
      let r10=0,n10=0,pt=0;for(const j of hoodIdx[h]){const w=APOP[j];pt+=w;if(rail&&(rail[ANODE[j]]+AOFF[j])/80<=10)r10+=w;if(BASKET&&(BASKET[ANODE[j]]+AOFF[j])/80<=10)n10+=w;}
      const act=(xh.biz||[]).slice(1,6).reduce((a,b)=>a+b,0);let ch=0;for(const v of P_.chain[h].values())ch+=v;let lot=0;for(const o of P_.lots[h])lot+=o.a;
      return{h,pop,area:xh.area_km2||NaN,dens:xh.area_km2?pop/xh.area_km2:NaN,km,
        score:meanN(ed,e=>LS.score[e]),walk:meanN(ed,e=>LS.walk[e]),bike:meanN(ed,e=>LS.bike[e]),transit:meanN(ed,e=>LS.transit[e]),
        good:shareE(ed,e=>LS.score[e]>=0.6),shade:meanE(ed,e=>SH[e]),xing:meanN(ed,e=>CF.xing[e]),loud:shareE(ed,e=>ENDB[e]>65&&EPED[e]!==1),busy:shareE(ed,e=>EVSRC[e]<3&&EVEH[e]>=100),
        bikep:shareE(ed,e=>EBK[e]),act:km?act/km:NaN,inter:xh.inter_km2,rail10:pt?r10/pt*100:NaN,need10:pt?n10/pt*100:NaN,
        g300:lz.res_green300_pct==null?NaN:lz.res_green300_pct,gpp:lz.green_m2_per_res==null?NaN:lz.green_m2_per_res,
        gppF:lz.green_m2_per_res_f,units:lz.units||0,popF:lz.pop_f||pop,lot,lotN:P_.lots[h].length,chainKm:ch/1000,chainShare:len?ch/len*100:0};});
    return ST;}
  const isRes=s=>s.pop>=RES;
  /* where a value stands among the residential neighbourhoods: 0 lowest, 1 highest */
  function pct(k,v){const a=stats().filter(isRes).map(s=>s[k]).filter(x=>x===x);if(!a.length||v!==v)return NaN;let lo=0,eq=0;for(const x of a){if(x<v)lo++;else if(x===v)eq++;}return(lo+eq/2)/a.length;}
  function med(k){const a=stats().filter(isRes).map(s=>s[k]).filter(x=>x===x).sort((p,q)=>p-q);return a.length?a[a.length>>1]:NaN;}
  
  const sr=(h,fn,min)=>streetRank(ED[h],fn,min||250);
  const top=(a,f)=>a.length?a.reduce((p,q)=>f(q)>f(p)?q:p):null;
  const pc=v=>Math.round(v)+'%';
  const and=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' ו'+a[a.length-1];
  /* "ב" before a name: the article falls (בצפון הישן), except where ה is part of the name */
  
  /* ---------- links: each phrase carries what it shows on the map ---------- */
  /* every phrase goes through the shared links of section 33 (ML): edges light up, a place is ringed, a fix or a gateway opens its card */
  const OPEN={nwc:i=>nbrCard('nwcand',i),nb:i=>nbrCard('nbcand',i),bcand:i=>bikeCandCard(i),xcand:i=>crossCard(i),cand:i=>candCard(i)};
  const L=(txt,spec)=>{if(!spec)return txt;let t=null;
    if(spec.open)t=spec.open.t==='gate'?{gate:spec.open.i}:{go:()=>OPEN[spec.open.t](spec.open.i)};
    else if(spec.hood!=null)t={go:()=>selectHood(spec.hood,true)};
    else if(spec.go)t={go:spec.go};
    else if(spec.ed&&spec.ed.length)t={ed:Array.from(spec.ed)};
    else if(spec.pts&&spec.pts.length){const p=spec.pts.reduce((a,b)=>b[2]>a[2]?b:a);t={x:p[0],y:p[1]};}
    return t?ML(txt,t):txt;};
  const stEd=(h,sid)=>ED[h].filter(e=>ES[e]===sid);
  const Ls=(h,o)=>L(o.nm,{ed:stEd(h,o.s)});
  const circ=a=>({pts:a.map(o=>[o.x,o.y,Math.max(12,Math.sqrt((o.a||300)/Math.PI))])});
  /* one fact per subject: where the neighbourhood stands among the residential ones (v: 0 weakest, 1 strongest), a sentence for
     a strength, a sentence for a weakness, and the fix the atlas's ranked lists point to */
  function facts(h){const s=stats()[h],P_=pre(),out=[];const add=(k,v,good,bad,fix)=>{if(v===v)out.push({k,v,good,bad,fix});};
    const comm=sr(h,e=>(NACT[E[2*e]]+NACT[E[2*e+1]])/2,200);
    add('need10',pct('need10',s.need10),
      ()=>(s.need10>=99?'הכל':'כמעט הכל')+' קרוב ברגל: '+pc(s.need10)+' מהתושבים מגיעים תוך 10 דקות לכל שבעת הצרכים היומיים, מהמכולת ועד בית הספר.',
      ()=>{const f=P_.far[h];return pc(100-s.need10)+' מהתושבים הולכים יותר מ-10 דקות לפחות לאחד הצרכים היומיים'+(f&&CAT[f]?', ולרובם הרחוק הוא '+CAT[f].label:'')+'.';},
      ()=>nwFix(h,['wid','xing','noise']));
    const mainC=top(comm.filter(o=>o.v>=8),o=>o.v*Math.min(o.len,800));
    add('act',pct('act',s.act),
      ()=>'הרחובות חיים: '+Math.round(s.act)+' עסקים פעילים לכל ק״מ רחוב'+(mainC?', והכי הרבה ב'+Ls(h,mainC):'')+'.',
      ()=>'רוב הרחובות הם מגורים בלבד, '+Math.round(s.act)+' עסקים לק״מ רחוב'+(mainC?', והמסחר מתכנס ל'+Ls(h,mainC):'')+'.',
      ()=>nwFix(h,['lot']));
    const shadeSt=top(sr(h,e=>SH[e],300),o=>o.v),sunEd=ED[h].filter(e=>SH[e]<15&&EPED[e]!==1),
      sunC=top(comm.filter(o=>o.v>=8).map(o=>({...o,sh:meanE(stEd(h,o.s),e=>SH[e])})).filter(o=>o.sh<20),o=>o.v);
    add('shade',pct('shade',s.shade),
      ()=>L('רוב המדרכות מוצלות',{ed:ED[h].filter(e=>SH[e]>=45)})+', '+pc(s.shade)+' מהן בצל עצים'+(shadeSt&&shadeSt.v>=45?', ו'+Ls(h,shadeSt)+' מוצל כמעט לכל אורכו':'')+'.',
      ()=>'רק '+pc(s.shade)+' מהמדרכות בצל, ו'+L('יש רחובות חשופים לגמרי לשמש',{ed:sunEd})+(sunC?', ביניהם '+Ls(h,sunC)+', שהוא רחוב מסחרי':'')+'.',
      ()=>null);
    if(s.pop>=RES){const big=top(P_.gard[h].filter(g=>g.n),g=>g.a);
      add('g300',(pct('g300',s.g300)+pct('gpp',s.gpp))/2,
        ()=>pc(s.g300)+' מהתושבים גרים עד 5 דקות הליכה מגן ציבורי'+(big?', והגדול שבהם '+L((big.t&&!big.n.startsWith(big.t)?big.t+' ':'')+big.n,circ([big])):'')+'.',
        ()=>L('מעט גנים',circ(P_.gard[h]))+': '+(s.gpp===s.gpp?(s.gpp<1?'פחות ממ״ר':Math.round(s.gpp)+' מ״ר')+' לתושב, ו-':'')+pc(100-s.g300)+' מהתושבים רחוקים מ-300 מ׳ מגן.',
        ()=>({none:'לגן חדש אין באטלס הצעה, כי אין שכבה פתוחה של מגרשים שאפשר להפוך לגן.'}));}
    const bikeEd=ED[h].filter(e=>EBK[e]),bikeSt=top(sr(h,e=>EBK[e]?1:0,300).filter(o=>o.v>0.6),o=>o.len),
      noBikeC=top(comm.filter(o=>o.v>=8&&o.len>=300).map(o=>({...o,b:shareE(stEd(h,o.s),e=>EBK[e])})).filter(o=>o.b<20),o=>o.v);
    add('bikep',(pct('bikep',s.bikep)+pct('bike',s.bike))/2,
      ()=>'לאופניים יש כאן רשת: '+L(pc(s.bikep)+' מהרחובות',{ed:bikeEd})+' עם שביל'+(bikeSt?', ו'+Ls(h,bikeSt)+' הוא עמוד השדרה':'')+'.',
      ()=>'רק '+L(pc(s.bikep)+' מהרחובות',{ed:bikeEd})+' עם שביל אופניים'+(noBikeC?', ו'+Ls(h,noBikeC)+', הרחוב המסחרי, בלי':'')+'.',
      ()=>bikeFix(h));
    const st=nearSt(h);
    add('rail10',pct('rail10',s.rail10),
      ()=>{const nm=[...new Set(st.slice(0,3).map(o=>o.n.split(' · ').pop()))].slice(0,2);return pc(s.rail10)+' מהתושבים עד 10 דקות הליכה מ'+(nm.length?L((nm.length>1?'תחנות ':'תחנת ')+and(nm),{pts:st.slice(0,2).map(o=>[o.x,o.y,14])}):'תחנת רכבת או רק״ל')+'.';},
      ()=>{const f=futRail(h),fs=nearSt(h,true).filter(o=>o.fut);return 'הרכבת רחוקה: רק '+pc(s.rail10)+' מהתושבים עד 10 דקות הליכה מתחנה'+(!S.future&&f-s.rail10>=10?', ו'+L('הקו הסגול והירוק',{pts:fs.map(o=>[o.x,o.y,14])})+' יקרבו אותה ל-'+pc(f)+' ב-2031':'')+'.';},
      ()=>busFix(h));
    const bus=top(sr(h,e=>EVSRC[e]<3?EVEH[e]:0,300),o=>o.v),xg=xcandIn(h)[0];
    add('xing',pct('xing',s.xing),
      ()=>'רוב הרחובות צרים ושקטים, וקל לחצות אותם.',
      ()=>(bus&&bus.v>=80?Ls(h,bus)+', עם כ-'+nice(bus.v*100)+' כלי רכב ביום, קשה לחצייה':'הכבישים כאן קשים לחצייה')+(xg?', וב'+(xg.k.n)+' יש '+L('בלוק של '+fmtM(xg.k.len)+' בלי מעבר',{ed:xg.k.ed}):'')+'.',
      ()=>xg?{t:'xcand',i:xg.i,title:'מעבר חצייה ב'+xg.k.n,why:nice(xg.k.side)+' תושבים גרים בצד שלו שצריך לחצות'}:nwFix(h,['xing']));
    const loudEd=ED[h].filter(e=>ENDB[e]>65&&EPED[e]!==1),loudSt=top(sr(h,e=>EPED[e]===1?0:ENDB[e],200),o=>o.v);
    add('loud',1-pct('loud',s.loud),
      ()=>'הרחובות שקטים: רק '+L(pc(s.loud)+' מהם',{ed:loudEd})+' רועשים יותר מ-'+LRI('65 dB')+'.',
      ()=>L(pc(s.loud)+' מאורך הרחובות',{ed:loudEd})+' רועש יותר מ-'+LRI('65 dB')+(loudSt?', הכי הרבה '+Ls(h,loudSt)+' ('+LRI(Math.round(loudSt.v)+' dB')+')':'')+'.',
      ()=>nwFix(h,['noise','noise_src']));
    const chs=[...P_.chain[h].entries()].sort((a,b)=>b[1]-a[1]),ch0=chs[0]?GCH.walk[chs[0][0]]:null,chEd=ED[h].filter(e=>chs.some(([i])=>GCH.walk[i].ed.includes(e)));
    if(s.km>=3)add('chain',pct('chainShare',s.chainShare),
      ()=>'אפשר ללכת כאן ברצף: '+L(s.chainKm.toFixed(1)+' ק״מ מהרחובות',{ed:chEd})+' שייכים ל'+(ch0?(ch0.kind==='free'?'רצף בלי מכוניות של '+(ch0.name.slice(0,2).join(' ו')):'סביבת ההליכה של '+(ch0.name.slice(0,2).join(' ו'))):'רצף הליכה')+', בלי לצאת לרחוב חלש.',
      ()=>s.chainKm<0.3?L('הרחובות הטובים',{ed:ED[h].filter(e=>LS.walk[e]>=0.7)})+' מפוזרים ולא מתחברים לרצף שאפשר ללכת בו.':'רק '+L(pc(s.chainShare)+' מהרחובות',{ed:chEd})+' שייכים לרצף הליכה; השאר מפוזרים.',
      ()=>nwFix(h,['wid','noise','xing']));
    const gw=P_.gates[h].filter(g=>g.score<50).sort((a,b)=>a.score-b.score)[0];
    if(gw)out.push({k:'gate',v:0.26+gw.score/1000,good:()=>'',
      bad:()=>L('המעבר '+gateName(gw),gw.ed.length?{ed:gw.ed}:{pts:[[gw.mx,gw.my,1]]})+' '+GATE_HOW[gw.mode]+' שובר את הרצף: '+((gw.story.split(':').slice(1).join(':')||gw.story).split('.')[0].trim())+'.',
      fix:()=>{const f=(gw.fix||[]).map(id=>GFIX_BY.get(id)).filter(Boolean)[0];return{t:'gate',i:gw.i,title:f?f.title:'המעבר '+gateName(gw),why:'המעבר עולה מ-'+gw.score+(f&&f.effect&&f.effect[0]?' ל-'+f.effect[0][2]:'')};}});
    if(s.lot>=2000)out.push({k:'lot',v:1-pct('lot',s.lot),good:()=>'',
      bad:()=>{const f=s.lot/7140;return L((s.lotN>1?s.lotN+' חניונים פתוחים':'חניון פתוח'),circ(P_.lots[h]))+(s.lotN>1?' תופסים ':' תופס ')+nice(s.lot)+' מ״ר'+(f>=1.5?', כמו '+Math.round(f)+' מגרשי כדורגל':f>=0.6?', כמעט מגרש כדורגל':'')+', בלי חזית לרחוב.';},fix:()=>nwFix(h,['lot'])});
    add('inter',pct('inter',s.inter),
      ()=>'הבלוקים קצרים, '+Math.round(s.inter)+' צמתים לקמ״ר, וקל לקצר בהם.',
      ()=>'הבלוקים גדולים, '+Math.round(s.inter)+' צמתים לקמ״ר, והדרך ברגל ארוכה מהקו הישר.',()=>null);
    return out;}
  /* fixes, from the lists the atlas already ranks */
  function nwFix(h,kinds){const o=NWCAND.map((k,i)=>({k,i})).filter(o=>o.k.hood===h&&goodName(o.k.n)&&o.k.n!=='רחוב בלי שם'&&(!kinds||kinds.includes(o.k.fix)))[0];
    return o?{t:'nwc',i:o.i,title:NW_FIX[o.k.fix]+' ב'+o.k.n,why:'זה יצרף '+nice(o.k.gain)+' תושבים לסביבת הליכה'}:null;}
  function bikeFix(h){const o=NBCAND.map((k,i)=>({k,i})).filter(o=>o.k.hood===h)[0];if(o)return{t:'nb',i:o.i,title:NB_KIND[o.k.kind]+' ב'+o.k.n,why:'זה יחבר '+nice(o.k.gain)+' תושבים לרשת השבילים'};
    const b=BCAND.map((k,i)=>({k,i})).filter(o=>inH(o.k.x,o.k.y)===h)[0];return b?{t:'bcand',i:b.i,title:'השלמת השביל ב'+linkName(b.k.n),why:fmtM(b.k.len)+' של שביל יצרפו '+fmtM(b.k.gain)+' לרשת'}:null;}
  function busFix(h){const o=CAND.map((k,i)=>({k,i})).filter(o=>inH(o.k.x,o.k.y)===h).sort((a,b)=>(b.k.run||0)-(a.k.run||0))[0];
    return o?{t:'cand',i:o.i,title:'נת״צ ב'+o.k.n,why:o.k.bph+' אוטובוסים לשעה נוסעים שם בשיא '+o.k.vp+' קמ״ש, ומוקדם בבוקר '+o.k.v0+' קמ״ש'}:null;}
  function xcandIn(h){return XCAND.map((k,i)=>({k,i})).filter(o=>inH(o.k.x,o.k.y)===h);}
  /* rail stations within or near the neighbourhood (today's, or 2031's in the 2031 view; all with fut) */
  function nearSt(h,all){const st=P.rail_future,c=HOODS[h].c,out=[],seen=new Set();for(let i=0;i<st.n.length;i++){const l=st.l[i],fut=l==='סגול'||l==='ירוק';if(!all&&!S.future&&fut)continue;
      const x=st.xy[2*i],y=st.xy[2*i+1],d=Math.hypot(x-c[0],y-c[1]),ins=inH(x,y)===h;if(ins||d<900)out.push({n:st.n[i],x,y,d:ins?0:d,fut});}
    return out.sort((a,b)=>a.d-b.d).filter(o=>!seen.has(o.n)&&seen.add(o.n));}
  function futRail(h){let r=0,pt=0;for(const j of hoodIdx[h]){pt+=APOP[j];if((D.rail_future[ANODE[j]]+AOFF[j])/80<=10)r+=APOP[j];}return pt?r/pt*100:NaN;}
  /* peers: other parts of the same neighbourhood, then neighbours, then look-alikes; similarity on density, active frontage, intersections and busy roads */
  const FEAT=[['dens',v=>Math.log(1+v)],['act',v=>v],['inter',v=>v],['busy',v=>v]];
  function peers(h){const S_=stats(),me=S_[h],res=S_.filter(isRes);const z=FEAT.map(([k,f])=>{const a=res.map(s=>f(s[k])).filter(x=>x===x),m=a.reduce((p,q)=>p+q,0)/a.length,sd=Math.sqrt(a.reduce((p,q)=>p+(q-m)**2,0)/a.length)||1;return s=>(f(s[k])-m)/sd;});
    const dist=s=>Math.sqrt(z.reduce((p,f)=>{const d=f(s)-f(me);return p+(d===d?d*d:4);},0));
    const sib=S_.filter(s=>s.h!==h&&GRP[s.h]===GRP[h]&&s.pop>=500).map(s=>({s,why:'sib'}));
    const adj=[...ADJ[h].entries()].filter(([j,n])=>n>=2&&S_[j].pop>=(me.pop>=RES?RES:500)&&!sib.some(o=>o.s.h===j)).map(([j])=>S_[j]).sort((a,b)=>dist(a)-dist(b)).slice(0,2).map(s=>({s,why:'adj'}));
    const used=new Set([h,...sib.map(o=>o.s.h),...adj.map(o=>o.s.h)]);
    const like=me.pop>=RES?res.filter(s=>!used.has(s.h)).sort((a,b)=>dist(a)-dist(b)).slice(0,Math.max(0,4-sib.length-adj.length)).map(s=>({s,why:'like'})):[];
    return sib.concat(adj,like).slice(0,4);}
  /* a peer's lead in real units, said only where it is large: [measure, peer value, this value, sentence] */
  const GAP={rail10:[(p,b,a)=>p+' '+b+' מהתושבים גרים עד 10 דקות מרכבת או רק״ל, וכאן '+a,v=>pc(v),20],
    shade:[(p,b,a)=>p+' '+b+' מהמדרכות בצל, וכאן '+a,v=>pc(v),12],
    act:[(p,b,a)=>p+' יש '+b+' עסקים לק״מ רחוב, וכאן '+a,v=>Math.round(v),0.5],
    need10:[(p,b,a)=>p+' '+b+' מהתושבים מגיעים לכל הצרכים היומיים תוך 10 דקות, וכאן '+a,v=>pc(v),15],
    bikep:[(p,b,a)=>p+' '+b+' מהרחובות עם שביל, וכאן '+a,v=>pc(v),10],
    g300:[(p,b,a)=>p+' '+b+' מהתושבים עד 300 מ׳ מגן, וכאן '+a,v=>pc(v),15]};
  
  function gap(h,weakKeys){const me=stats()[h];let best=null;
    for(const o of peers(h))for(const k of weakKeys){const g=GAP[k];if(!g)continue;if(k==='rail10'&&o.why==='like')continue;/* distance to rail is about where, not what a place is like: only neighbours */const a=me[k],b=o.s[k];if(!(a===a&&b===b))continue;const d=k==='act'?(b-a)/Math.max(a,1):b-a;if(d<g[2])continue;
      const sc=k==='act'?d*20:d;if(!best||sc>best.sc)best={sc,o,k,a,b};}
    return best;}
  /* ---------- the neighbourhood as a whole: its sides, contrasts between measures, cut paths ---------- */
  /* sides: the border shared with residential neighbourhoods (sampled every 50 m, 80 m outwards) and the streets that cross it,
     split by compass quarter from the neighbourhood's centre */
  
  const sideOf=(dx,dy)=>{const a=Math.atan2(dy,dx)*180/Math.PI;return a>=-45&&a<45?0:a>=45&&a<135?1:a>=-135&&a<-45?3:2;};
  let SIDES=null;
  function sides(){if(SIDES)return SIDES;
    SIDES=HOODS.map((H,h)=>{const c=H.c,S4=[0,1,2,3].map(()=>({km:0,nb:new Map(),out:new Set(),ed:[]}));
      for(const r of H.rings)for(let k=0;k+3<r.length;k+=2){const x0=r[k],y0=r[k+1],x1=r[k+2],y1=r[k+3],L0=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.round(L0/50));
        for(let q=0;q<n;q++){const f=(q+0.5)/n,mx=x0+(x1-x0)*f,my=y0+(y1-y0)*f,dx=mx-c[0],dy=my-c[1],d=Math.hypot(dx,dy)||1;
          const j=inH(mx+dx/d*80,my+dy/d*80);if(j>=0&&j!==h&&HPOP[j]>=500){const s=S4[sideOf(dx,dy)];s.km+=L0/n/1000;s.nb.set(j,(s.nb.get(j)||0)+L0/n);}}}
      return S4;});
    for(let e=0;e<M;e++){const a=E[2*e],b=E[2*e+1],ha=NHOOD[a],hb=NHOOD[b];if(ha===hb)continue;
      for(const[hin,hout,nout] of [[ha,hb,b],[hb,ha,a]]){if(hin>=NH||hout>=NH||HPOP[hout]<500)continue;const c=HOODS[hin].c,s=SIDES[hin][sideOf(EMX[e]-c[0],EMY[e]-c[1])];s.out.add(nout);s.ed.push(e);}}
    return SIDES;}
  let SIDE_MED=null;
  function sideMed(){if(SIDE_MED!=null)return SIDE_MED;const a=[];stats().forEach((s,h)=>{if(!isRes(s))return;for(const q of sides()[h])if(q.km>=0.4)a.push(q.out.size/q.km);});a.sort((p,q)=>p-q);SIDE_MED=a.length?a[a.length>>1]:NaN;return SIDE_MED;}
  /* the roads that cut it off from a neighbour: the same finding as the street card (NARR.barriersOf, section 33), with the
     side it lies on and how many streets cross to that neighbour; and sides with too few crossings where no road is to blame */
  function barriers(h){const md=sideMed(),c=HOODS[h].c,S4=sides()[h],out=[];let bs=[];try{bs=NARR.barriersOf(h)||[];}catch(e){bs=[];}
    bs=[...bs].sort((p,q)=>q.veh*(1-q.xing)-p.veh*(1-p.xing));
    /* a stretch under 200 m does not cut a neighbourhood off */
    bs=bs.filter(b=>(b.weak||[]).reduce((a,e)=>a+EW[e],0)>=200);
    for(const b of bs.slice(0,3)){const ed=b.weak&&b.weak.length?b.weak:[];let x=0,y=0,n0=0;for(const e of ed){x+=EMX[e];y+=EMY[e];n0++;}if(!n0)continue;
      const side=sideOf(x/n0-c[0],y/n0-c[1]),q=S4[side],cross=new Set(),ced=[];for(const e of q.ed){const a=E[2*e],bb=E[2*e+1],o=NHOOD[a]===h?bb:a;if(NHOOD[o]===b.otherI){cross.add(o);ced.push(e);}}
      const km=(q.nb.get(b.otherI)||0)/1000;out.push({side,road:b,n:cross.size,ced,km,rate:km>0.2?cross.size/km:NaN});}
    const done=new Set(out.map(o=>o.side));
    S4.forEach((q,i)=>{if(done.has(i)||q.km<0.5)return;const r=q.out.size/q.km;if(r<0.45*md)out.push({side:i,n:q.out.size,ced:q.ed,km:q.km,rate:r,nb:[...q.nb.entries()].sort((a,b)=>b[1]-a[1]).map(([j])=>j).slice(0,2)});});
    return out;}
  /* ---------- the text ---------- */
  /* the one or two roads that cut the place off: the park next door first */
  function cutsOf(h){const nm=HOODS[h].name,bw=barriers(h).filter(w=>w.road).slice(0,2),PK=/פארק|גן |גני |הירקון|חוף|טיילת/;
      let cut=bw.map(w=>({road:NARR.stLink({sid:w.road.sid,name:w.road.name}),other:w.road.other,park:PK.test(w.road.other),side:w.side}));
      /* a busy road between this place and the park next to it: a barrier of the park whose far side is this neighbourhood */
      const pj=[...ADJ[h].keys()].filter(j=>j!==h&&PK.test(HOODS[j].name)&&HPOP[j]<2000);let pc0=null;
      for(const j of pj){let bs=[];try{bs=NARR.barriersOf(j)||[];}catch(e){}let bl=0;for(const b of bs){const r=streetProfile(b.sid);if(!r)continue;const sn=NARR.sides(r).n;if((sn[0].get(nm)||0)+(sn[1].get(nm)||0)>=2&&r.len>bl){bl=r.len;pc0={road:NARR.stLink({sid:b.sid,name:b.name}),other:HOODS[j].name,park:true,side:-1,veh:b.veh};}}if(pc0)break;}
      if(pc0)cut=[pc0].concat(cut.filter(c=>!c.park)).slice(0,2);
    return cut;}
  /* a park that the map counts as a neighbourhood (few residents, a park's name): the park itself, its paths and the way in from the city */
  function parkLead(h){const nm=HOODS[h].name;let path=0,bike=0,all=0;for(const e of ED[h]||[]){const l=EW[e]||0;all+=l;if(EPED[e]===1||EVSRC[e]>2)path+=l;if(EBIKE[e])bike+=l;}
    {let pk=null;try{pk=park(h);}catch(e){}if(pk){path=Math.max(path,pk.plen);bike=Math.max(bike,pk.kinds[1]||0);all=Math.max(all,path);}}
    const cut=cutsOf(h),P0=[nm+' '+pk0(h,['הוא פארק ולא שכונת מגורים','הוא פארק, ומעט מאוד אנשים גרים בו'])+', ולכן מה שחשוב כאן הוא השבילים שבתוכו והדרך להגיע אליו מהעיר.'];
    const good=[];const kmT=m=>m>=10000?Math.round(m/1000)+' ק״מ':(m/1000).toFixed(1)+' ק״מ';if(path>=1500)good.push('רשת של '+kmT(path)+' שבילים בלי מכוניות'+(bike>=path*0.6?', רובם שבילי אופניים':''));else if(bike>=1000)good.push('שבילי אופניים');
    if(good.length)P0.push('יש בו '+good.join(' ו')+'.');
    if(cut.length){const c0=cut[0],c1=cut[1];P0.push('החיסרון הוא הכניסה: '+(c1&&c1.road!==c0.road?c0.road+' ו'+c1.road+' מפרידים אותו מ'+NARR.hoodLink(c0.other)+(c1.other!==c0.other?' ומ'+NARR.hoodLink(c1.other):''):c0.road+' מפריד אותו מ'+NARR.hoodLink(c0.other))+', ומי שבא משם צריך לחצות כביש עמוס.');}
    return P0;}
  const pk0=(seed,arr)=>arr[Math.abs(seed)%arr.length];
  const isPark=h=>{const nm=HOODS[h].name;return HPOP[h]<800&&/^(פארק|גן |גני |חורשת|חורש )/.test(nm);};
  function lead(h){if(isPark(h))return parkLead(h);const s=stats()[h],nm=HOODS[h].name,res=s.pop>=RES;
    const comm=sr(h,e=>(NACT[E[2*e]]+NACT[E[2*e+1]])/2,200).filter(o=>o.v>=8).sort((a,b)=>b.v*Math.min(b.len,800)-a.v*Math.min(a.len,800)).slice(0,2);
    const ip=pct('inter',s.inter),ap=pct('act',s.act);
    /* section 36: the overview opens, with no figures: what the place has going for it, what holds it back, and what it is like.
       The figures follow, one subject to a paragraph */
    const pk=(seed,arr)=>arr[Math.abs(seed)%arr.length];const P0=[];if(s.pop>=0){const P_=pre(),PK=/פארק|גן |גני |הירקון|חוף|טיילת/;
      const parks=[...ADJ[h].keys()].filter(j=>j!==h&&PK.test(HOODS[j].name)&&HPOP[j]<2000).map(j=>NARR.hoodLink(HOODS[j].name));
      const bigG=top(P_.gard[h].filter(g=>g.n&&g.a>=30000),g=>g.a);if(bigG&&!parks.length)parks.push(L((bigG.t&&!bigG.n.startsWith(bigG.t)?bigG.t+' ':'')+bigG.n,circ([bigG])));
      const st0=nearSt(h).filter(o=>o.d<500).slice(0,1).map(o=>L('תחנת '+o.n.split(' · ').pop(),{pts:[[o.x,o.y,14]]}));
      const has=parks.slice(0,1).concat(st0);const comm0=comm.slice(0,1).map(o=>Ls(h,o));
      const cut=cutsOf(h);
      const sideW0=['ממזרח','מצפון','ממערב','מדרום'],sideW=new Proxy(sideW0,{get:(a,k)=>k==='-1'?'':a[k]});
      if(has.length&&cut.length){const c0=cut[0],c1=cut[1];
        P0.push(nm+' '+pk(h,['יושבת ליד ','צמודה ל','נמצאת ממש ליד '])+and(has)+', אבל '+(res?pk(h+1,['הפוטנציאל הזה לא ממומש','רוב התושבים לא נהנים מזה כמו שהיו יכולים']):'הפוטנציאל הזה לא ממומש')+': '+
          (c0.park?c0.road+' '+pk(h+3,['מנתק אותה מ','מפריד בינה לבין '])+NARR.hoodLink(c0.other)+(c1?', ו'+c1.road+' '+sideW[c1.side]+' מפריד '+(c1.park?'מ':'בינה לבין ')+NARR.hoodLink(c1.other):'')
            :c0.road+' '+sideW[c0.side]+(c1?' ו'+c1.road+' '+sideW[c1.side]:'')+' '+(c1?'מנתקים':'מנתק')+' אותה '+(c1&&c1.other!==c0.other?'מ'+NARR.hoodLink(c0.other)+' ומ'+NARR.hoodLink(c1.other):'מ'+NARR.hoodLink(c0.other)))+'.');}
      else if(cut.length){const c0=cut[0],c1=cut[1];
        if(c1&&c1.side===c0.side)P0.push(nm+' חסומה '+sideW[c0.side]+': '+c0.road+' ו'+c1.road+' מנתקים אותה מ'+NARR.hoodLink(c0.other)+(c1.other!==c0.other?' ומ'+NARR.hoodLink(c1.other):'')+'.');
        else P0.push(nm+' '+pk(h,['תחומה בכבישים: ','חסומה מצד אחד: '])+c0.road+' '+sideW[c0.side]+' '+pk(h+2,['מפריד בינה לבין ','מנתק אותה מ'])+NARR.hoodLink(c0.other)+(c1?', ו'+c1.road+' '+sideW[c1.side]+' עושה אותו דבר':'')+'.');}
      else if(has.length)P0.push(nm+' '+pk(h,['נהנית מ','קרובה ל'])+and(has)+'.');
      P0.push((ip>=0.6?'רשת צפופה של רחובות קצרים':ip<=0.35?'בלוקים גדולים, בלי רשת רחובות של ממש':'רשת רחובות רגילה')+(ap>=0.65&&comm0.length?', עם רחובות מסחר חיים כמו '+and(comm.map(o=>Ls(h,o))):ap<=0.35?', וכמעט בלי חזיתות מסחר':comm0.length?', והמסחר מתרכז ב'+and(comm.map(o=>Ls(h,o))):'')+'.');}
    if(s.pop<500){const b=(X.hoods[h]||{}).biz||[],off=b[6]||0,tot=b.reduce((a,c)=>a+c,0)||1;P0.push('כמעט לא גרים כאן אנשים'+(off/tot>0.3?': זה אזור של משרדים ותעסוקה':s.shade>35?', ורובו ירוק':'')+'.');}
    return P0;}
  /* after a hand-written opening: what cuts the place off today, in one short sentence */
  function cutLine(h){const c=cutsOf(h).slice(0,2);if(!c.length)return '';const to=c.map(o=>NARR.hoodLink(o.other)),two=c.length>1,one=two&&c[0].other===c[1].other,rd=c[0].road+(two?' ו'+c[1].road:'');
    return h%2?rd+(two?' מנתקים':' מנתק')+' אותה היום מ'+to[0]+(two&&!one?' ומ'+to[1]:'')+'.':'ברגל, '+rd+(two?' מפרידים':' מפריד')+' בינה לבין '+to[0]+(two&&!one?' ו'+to[1]:'')+'.';}
  /* the opening: the first sentence stands out, the rest explains */
  function text(h){const P0=lead(h),q=PLACE_H.get(HOODS[h].name);if(q){const T=placeTxt(q[0]),i=T.indexOf('. '),a=i>0?T.slice(0,i+1):T,b=i>0?T.slice(i+2):'';const cut=/סוגרות|משני צידי|מתנקזת|חוצות/.test(q[0])?'':cutLine(h);
      return '<div class="hp-lead"><p><b class="k1">'+mlHTML(a)+'</b> '+mlHTML(b)+(cut?' '+mlHTML(cut):'')+'</p>'+placeSrc(q)+'</div>';}
    return '<div class="hp-lead"><p><b class="k1">'+mlHTML(P0[0]||'')+'</b> '+mlHTML(P0.slice(1).join(' '))+'</p></div>';}
  function html(h){return h<0||h>=NH?'':'<section class="hp"><div class="hp-txt">'+text(h)+'</div></section>';}
  /* a park scored as a park (Ido, 23.12): the residential-street score says nothing about a park. Five parts, each 0..1, each with
     the ways, roads or points that make it good or bad, so the panel can light them on the map:
       paths      how much of the park is within 100 m of a way without cars (the city's bicycle-path and bridge layers, footpaths,
                  car-free edges): 90% and up = 1
       quiet      traffic noise along those ways, estimated from the nearest roads' measured sidewalk level, 3 dB less for every
                  doubling of distance: 55 dB and under = 1, 70 dB and up = 0
       shade      not measured: the city's 2024 canopy survey covers street sidewalks only, so the part is shown as missing and its
                  weight goes to the others
       entrances  the busy roads on the park's edge, by how often they let people cross into the park: a crossing every 250 m = 1
       business   kiosks, cafés, shops and places to go out inside the park (business registry): half for how many there are against
                  the length of its ways (one for every 700 m = full), half for the share that stands within 60 m of a way */
  const PARKW={paths:0.3,quiet:0.2,shade:0.15,entr:0.2,biz:0.15};
  const PKC={};
  function park(h){if(!isPark(h))return null;if(PKC[h])return PKC[h];const cl=v=>Math.max(0,Math.min(1,v));const ed=ED[h];
    /* the ways: the separate way layer (a way counts when most of its points are in the park) and the car-free edges */
    const lines=[],kinds={};let wlen=0;
    if(typeof WAYS!=='undefined'&&WAYS){const L_=WAYS.L,D_=WAYS.D;for(let i=0;i<L_.n;i++){let a=0,t=0;for(let k=L_.st[i];k<L_.st[i+1];k+=2){t++;if(inH(L_.xy[k],L_.xy[k+1])===h)a++;}
      if(!t||a*2<t)continue;lines.push(Array.from(L_.xy.subarray(L_.st[i],L_.st[i+1])));wlen+=D_.len[i];kinds[D_.k[i]]=(kinds[D_.k[i]]||0)+D_.len[i];}}
    const cf=[];let clen=0;for(const e of ed)if(EPED[e]===1||EVSRC[e]>2){cf.push(e);clen+=EW[e];lines.push([NXY[2*E[2*e]],NXY[2*E[2*e]+1],NXY[2*E[2*e+1]],NXY[2*E[2*e+1]+1]]);}
    /* points every 25 m along every way, each with its length share */
    const P=[];for(const ln of lines)for(let k=2;k<ln.length;k+=2){const x0=ln[k-2],y0=ln[k-1],x1=ln[k],y1=ln[k+1],d=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.round(d/25));for(let q=0;q<n;q++){const f=(q+0.5)/n,fa=q/n,fb=(q+1)/n;P.push([x0+(x1-x0)*f,y0+(y1-y0)*f,d/n,x0+(x1-x0)*fa,y0+(y1-y0)*fa,x0+(x1-x0)*fb,y0+(y1-y0)*fb]);}}
    const plen=wlen+clen;
    /* paths: a 50 m grid over the park, the share of it within 100 m of a way */
    const bb=HOODS[h].bb;let g=0,gn=0;for(let x=bb[0]+25;x<bb[2];x+=50)for(let y=bb[1]+25;y<bb[3];y+=50){if(inH(x,y)!==h)continue;gn++;for(const p of P){if(Math.abs(p[0]-x)<=100&&Math.abs(p[1]-y)<=100&&Math.hypot(p[0]-x,p[1]-y)<=100){g++;break;}}}
    const cover=gn?g/gn:0,paths=P.length?cl(cover/0.9):0;
    /* quiet: the loudest road reaching each point */
    const loud=[];for(let e=0;e<M;e++){if(!(ENDB[e]>=58)||EPED[e]===1||EVSRC[e]>2)continue;if(EMX[e]<bb[0]-300||EMX[e]>bb[2]+300||EMY[e]<bb[1]-300||EMY[e]>bb[3]+300)continue;loud.push(e);}
    let qs=0,ql=0;const noisyP=[],quietP=[],by=new Map();
    for(const p of P){let L0=50,src=-1;for(const e of loud){if(Math.abs(EMX[e]-p[0])>320||Math.abs(EMY[e]-p[1])>320)continue;const d=Math.max(6,segD(p[0],p[1],e)),Lv=ENDB[e]-10*Math.log10(d/6);if(Lv>L0){L0=Lv;src=e;}}
      qs+=cl((70-L0)/15)*p[2];ql+=p[2];if(L0>=65){noisyP.push(p);if(src>=0){const k=ES[src];by.set(k,(by.get(k)||0)+p[2]);}}else if(L0<=57)quietP.push(p);}
    const loudBy=[...by.entries()].filter(([sid])=>goodName(SNAMES[sid])).sort((a,b)=>b[1]-a[1]).map(([sid,l])=>({sid,name:SNAMES[sid],l}));
    const quiet=ql?qs/ql:NaN;const nl=noisyP.reduce((a,p)=>a+p[2],0),qtl=quietP.reduce((a,p)=>a+p[2],0);
    /* the way in: each busy road on the edge, and the crossings it has into the park */
    let bw=[];try{bw=barriers(h).filter(w=>w.road&&w.km>0.2);}catch(e){bw=[];}
    let ek=0,es=0;const roads=[];for(const w of bw){const r=cl((w.rate===w.rate?w.rate:0)/4);ek+=w.km;es+=r*w.km;roads.push({name:w.road.name,sid:w.road.sid,n:w.n,km:w.km,rate:w.rate,v:r,ed:Array.from(ed).filter(e=>ES[e]===w.road.sid)});}
    roads.sort((a,b)=>a.v-b.v);const entr=ek?es/ek:1;
    /* businesses inside the park, and how many stand by one of its ways */
    const biz=[];let near=0;
    for(let i=0;i<BIZG.length;i++){const gI=BIZG[i];if(gI<1||gI>5)continue;const x=BIZXY[2*i],y=BIZXY[2*i+1];if(x<bb[0]||x>bb[2]||y<bb[1]||y>bb[3]||inH(x,y)!==h)continue;let ok=false;for(const p of P)if(Math.abs(p[0]-x)<=60&&Math.abs(p[1]-y)<=60&&Math.hypot(p[0]-x,p[1]-y)<=60){ok=true;break;}if(ok)near++;biz.push([x,y,ok,gI]);}
    const bizV=biz.length?0.5*cl(biz.length/Math.max(1,plen/700))+0.5*near/biz.length:0;
    const parts={paths,quiet,shade:NaN,entr,biz:bizV};let tot=0,wt=0;for(const k in PARKW){const v=parts[k];if(v===v){tot+=v*PARKW[k];wt+=PARKW[k];}}
    return PKC[h]={tot:wt?tot/wt:NaN,parts,cover,plen,wlen,clen,kinds,lines,noisyP,quietP,nl,qtl,ql,loudBy,roads,biz,near};}
  /* the park's own score in the panel, in place of the street score: the number, the five parts, and one sentence for each with
     the ways, roads or businesses it is about lit on the map */
  function parkHTML(h){const p=park(h);if(!p)return '';const n=v=>v===v?Math.round(v*100):'—',pc=v=>Math.round(v*100)+'%',km=m=>m>=1000?(m/1000).toFixed(m>=10000?0:1)+' ק״מ':nice(Math.round(m/10)*10)+' מ׳';
    const nm=HOODS[h].name,bar=v=>'<span class="cb"><i style="width:'+(v===v?Math.max(3,v*100):0).toFixed(0)+'%;background:'+(v===v?colRG(v):'#d8d3c8')+'"></i></span>';
    const seg=a=>a.map(q=>[q[3],q[4],q[5],q[6]]);
    const bike=p.kinds[1]||0,br=(p.kinds[2]||0)+(p.kinds[3]||0),un=(p.kinds[4]||0)+(p.kinds[6]||0);
    const T={};
    T.paths=pc(p.cover)+' מהפארק נמצא עד 100 מ׳ מ'+ML('שביל בלי מכוניות',{lines:p.lines})+'. '+(bike?'יש בו '+km(bike)+' של שבילי אופניים':'אין בו שביל אופניים')+(br?', וגשרים להולכי רגל ':'')+(un?(br?'ומעברים תת-קרקעיים':', ומעברים תת-קרקעיים'):'')+'. שבילים להולכי רגל בלבד חסרים ברובם בשכבות העירוניות, ולכן הכיסוי האמיתי גבוה יותר.';
    const q0=p.ql?p.qtl/p.ql:0,lb=p.loudBy[0];
    T.quiet=(q0<0.05?'כמעט אף שביל כאן לא שקט (עד 57 dB)':pc(q0)+' מאורך השבילים שקט, עד 57 dB')+(p.nl>=100?', ו-'+ML(km(p.nl)+' מהם רועשים',{lines:seg(p.noisyP)})+(lb?' בגלל '+ML(lb.name,{ed:Array.from(ED[h]).filter(e=>ES[e]===lb.sid)}):''):'')+'. זו הערכה לפי הרעש שנמדד במדרכות של הכבישים הקרובים, פחות 3 dB על כל הכפלה של המרחק.';
    T.shade='לא נמדד. סקר החופות של העירייה מודד רק מדרכות של רחובות, ולא שבילים בפארקים, ולכן החלק הזה לא נכנס לציון.';
    T.entr=p.roads.length?p.roads.map(r=>ML(r.name,{ed:r.ed})+': '+(r.n?(r.n===1?'מעבר אחד':r.n+' מעברים')+' לאורך '+km(r.km*1000):'אין מעבר לאורך '+km(r.km*1000))).join('; ')+'. מעבר כל 250 מ׳ או פחות מקבל את מלוא הציון.':'אין כביש עמוס לאורך הגבולות של הפארק, ואפשר להגיע אליו מהרחובות שמסביב בלי לחצות כביש כזה.';
    const B=p.biz.length;
    T.biz=B?ML(B===1?'עסק אחד':B+' עסקים',{pts:p.biz.map(b=>[b[0],b[1],8])})+(B===1?' רשום':' רשומים')+' בתוך הפארק'+(()=>{const c={};for(const b of p.biz)c[b[3]]=(c[b[3]]||0)+1;const G=(X&&X.grp)||[];const a=Object.entries(c).sort((x,y)=>y[1]-x[1]).map(([g,k])=>k+' '+(G[g]||'').replace(/^קפה ומסעדות$/,'בתי קפה ומסעדות').replace(/^מזון$/,'חנויות מזון').replace(/^קמעונאות$/,'חנויות').replace(/^שירותים$/,'עסקי שירותים').replace(/^בילוי ותרבות$/,'מקומות בילוי ותרבות'));return a.length>1?': '+a.slice(0,-1).join(', ')+' ו-'+a[a.length-1]:'';})()+'. '+(B===1?(p.near?'הוא נמצא':'הוא לא נמצא'):p.near===B?'כולם נמצאים':p.near===1?'רק אחד מהם נמצא':p.near?p.near+' מהם נמצאים':'אף אחד מהם לא נמצא')+' עד 60 מ׳ משביל.':'אין בפארק עסקים רשומים: לא קיוסק ולא בית קפה.';
    const RW=[['paths','שבילים'],['quiet','שקט'],['shade','צל'],['entr','כניסות מהעיר'],['biz','עסקים בפארק']];
    return '<section class="pk"><div class="pk-h"><div class="sx-t" style="'+onCol(colRG(p.tot))+'" data-tip="'+esc('ציון של פארק, מתוך 100: שבילים 30, שקט 20, צל 15, כניסות מהעיר 20, עסקים 15. חלק שלא נמדד לא נספר, והמשקל שלו מתחלק בין האחרים.')+'"><b class="num">'+n(p.tot)+'</b><span>ציון הפארק</span></div>'+
      '<p class="note">לפארק יש ציון משלו, כי ציון השכונות מודד רחובות של מגורים. כאן נספרים השבילים, השקט, הכניסות מהעיר והעסקים שבתוך הפארק.</p></div>'+
      '<div class="crs">'+RW.map(([k,lb_])=>{const v=p.parts[k];return '<div class="cr sub n3"><span class="cn">'+lb_+' <small class="w">'+Math.round(PARKW[k]*100)+'</small></span>'+bar(v)+'<span class="cv num">'+n(v)+'</span></div><p class="pk-t">'+mlHTML(T[k])+'</p>';}).join('')+'</div></section>';}

  return{html,lead,park,parkHTML,isPark,stats,facts,peers,pct,med,barriers,kit:{ED,ADJ,RES,pre,inH,nearSt,futRail,nwFix,bikeFix,busFix,xcandIn,OPEN,gap,sideMed}};})();
function hoodProfileHTML(h){try{return HP.html(h);}catch(e){console.error(e);return '';}}
/* hood-profile: end */
/* art: begin */
/* the known places of the city, drawn (docs/ARCHITECTURE.md, section 34). One flat drawing per place, 400 by 180, ground at 158, made for the
   atlas after looking at photographs of each building: the outline, the storeys and the colours are the building's, the people and the weather
   are not data. A place that could not be checked against a photograph keeps the ground of its kind (GROUND). Works of art that stand in the
   squares are not drawn. The same drawing gives the card's head and, cropped to its subject (the last four numbers), the small mark that
   stays with the title when the card is scrolled */
const ART=(()=>{
  const r=(x,y,w,h,f,a)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+f+'"'+(a?' '+a:'')+'/>',p=(d,f,a)=>'<path d="'+d+'" fill="'+(f||'none')+'"'+(a?' '+a:'')+'/>',c=(x,y,R,f,a)=>'<circle cx="'+x+'" cy="'+y+'" r="'+R+'" fill="'+f+'"'+(a?' '+a:'')+'/>',e=(x,y,a,b,f,z)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+f+'"'+(z?' '+z:'')+'/>',l=(d,s,w,a)=>'<path d="'+d+'" fill="none" stroke="'+s+'" stroke-width="'+(w||2)+'"'+(a?' '+a:'')+'/>';
  const rep=(n,f)=>{let s='';for(let i=0;i<n;i++)s+=f(i);return s;},at=(x,y,g,s)=>'<g transform="translate('+x+' '+y+')'+(s&&s!==1?' scale('+s+')':'')+'">'+g+'</g>',T=(k,t,d,g)=>'<g class="pa-'+k+'" style="--t:'+t+'s;--d:-'+d+'s">'+g+'</g>',A='stroke-linecap="round"';
  const K={red:'#c8452f',blue:'#33689c',green:'#2f7d5b',och:'#d08a2c',ink:'#121212',st:'#ecd9b4',st2:'#d9be8f',st3:'#c2a36f',wh:'#fffdf7',co:'#ded8cc',co2:'#c4bdaf',co3:'#a49d90',gl:'#9fc3cf',gl2:'#7ba6b6',dk:'#4a4742',tile:'#c8583a',tile2:'#a94730',lf:'#6fa563',lf2:'#5f9657',lf3:'#8fc181',tr:'#7a6248',sea:'#6fa9c2',sea2:'#8fbfd2',sand:'#efd9a8',road:'#8f8b83',gr:'#a9cf95',pv:'#e2d8c6',wood:'#b98a58',lit:'#f0c75e'};
  /* windows in a grid, a few of them lit */
  const win=(x,y,n,m,dx,dy,w,h,f,on)=>rep(n*m,i=>{const q=i%n,k=Math.floor(i/n),o=on&&(i*7+k*3)%on===0;return r(+(x+q*dx).toFixed(1),+(y+k*dy).toFixed(1),w,h,o?K.lit:f,o?'class="gwin" style="--d:-'+(i*.83%6).toFixed(1)+'s"':'');});
  const arch=(x,y,w,h,f,a)=>p('M'+x+' '+(y+h)+'V'+(y+w/2)+'a'+w/2+' '+w/2+' 0 0 1 '+w+' 0V'+(y+h)+'z',f,a);
  const tree=(x,y,s,k)=>at(x,y,l('M0 0V-16',K.tr,3.4)+c(0,-27,13,[K.lf,K.lf2,K.lf3][k||0])+c(-9,-20,8.5,[K.lf3,K.lf,K.lf][k||0])+c(9,-21,8.5,[K.lf2,K.lf3,K.lf2][k||0]),s||1);
  const palm=(x,y,h,s)=>at(x,y,l('M0 0Q3 -'+h*.5+' 0 -'+h,K.tr,3.2)+at(0,-h,'<g class="pa-y" style="--d:-'+(x%5)+'s">'+rep(7,i=>{const a=[-172,-150,-118,-90,-62,-30,-8][i]*Math.PI/180,X=(Math.cos(a)*17).toFixed(1),Y=(Math.sin(a)*13+7).toFixed(1);return l('M0 0Q'+(Math.cos(a)*11).toFixed(1)+' '+(Math.sin(a)*15-3).toFixed(1)+' '+X+' '+Y,i%2?K.lf2:K.lf,3.4,A);})+'</g>'),s||1);
  const cyp=(x,y,h)=>p('M'+x+' '+y+'q-'+h*.16+' -'+h*.35+' 0 -'+h+'q'+h*.16+' '+h*.65+' 0 '+h+'z',K.lf2);
  const bush=(x,y,s)=>at(x,y,c(-7,-5,7,K.lf2)+c(6,-6,8,K.lf)+c(0,-8,7,K.lf3),s||1);
  const man=(x,y,f,s)=>at(x,y,l('M-2 0V-8M2 0V-8',K.ink,2.4)+r(-4,-18,8,11,f,'rx="2.5"')+c(0,-22,3.6,K.ink),s||1);
  const walk=(y,t,d,f,s)=>T('m',t,d,man(0,y,f,s)),back=(y,t,d,f,s)=>T('l',t,d,man(0,y,f,s));
  const bike=(y,t,d,f)=>T('m',t,d,at(0,y,'<circle cx="-8" cy="-6" r="6" fill="none" stroke="'+K.ink+'" stroke-width="1.8"/><circle cx="9" cy="-6" r="6" fill="none" stroke="'+K.ink+'" stroke-width="1.8"/>'+l('M-8 -6L-2 -14H6L9 -6M-2 -14L2 -6',K.ink,1.8)+l('M-3 -16L2 -26L8 -17',f,4.4,A)+c(3.5,-31,3.6,K.ink)));
  const car=(y,t,d,f,b)=>T(b?'l':'m',t,d,at(0,y,p('M-15 -4q0 -5 5 -5l4 -5h11l5 5q6 0 6 5z',f)+p('M-4 -9l2.6 -3.6h7.4l3.4 3.6z','#e6f0f4')+c(-8,-3.5,3.4,K.ink)+c(9,-3.5,3.4,K.ink)));
  const cloud=(x,y,s,d)=>'<g class="pa-c" style="--d:-'+(d||0)+'s">'+at(x,y,p('M0 14h50a9 9 0 0 0-5 -16a15 15 0 0 0-26 -4a11 11 0 0 0-17 8a7 7 0 0 0-2 12z','#fff','opacity=".85"'),s||1)+'</g>';
  const sun=(x,y,R)=>c(x,y,R||13,'#f6d27a');
  const sea=(y,h,f)=>r(-60,y,520,h,f||K.sea)+rep(Math.max(1,Math.floor(h/11)),i=>'<g class="pa-s'+(i%2?' b':'')+'" style="--t:'+(7+i*2)+'s">'+l('M-60 '+(y+5+i*11)+rep(18,()=>'q8 -5 16 0t16 0'),'#fff',1.6,'opacity="'+(.75-i*.12).toFixed(2)+'"')+'</g>');
  const boat=(x,y,s,f,d)=>'<g class="pa-b" style="--d:-'+(d||0)+'s">'+at(x,y,p('M-22 -8H22L15 3H-15z',f)+r(-22,-10,44,3,K.wh)+r(-4,-19,12,10,K.wh)+r(-2,-17,8,4,K.gl2)+l('M-9 -9V-31M-9 -29L8 -19',K.dk,1.5),s||1)+'</g>';
  const flag=(x,y,h)=>l('M'+x+' '+y+'V'+(y-h),K.co3,1.6)+'<g class="pa-f">'+at(x,y-h,r(0,0,15,10,'#fff')+r(0,1.4,15,1.6,'#2d62b3')+r(0,7,15,1.6,'#2d62b3'))+'</g>';
  const jet=(x,y,h,d)=>'<g class="pa-j" style="--d:-'+(d||0)+'s">'+l('M'+x+' '+y+'V'+(y-h)+'M'+x+' '+(y-h+3)+'q-7 -3 -8 '+(h*.7)+'M'+x+' '+(y-h+3)+'q7 -3 8 '+(h*.7),'#fff',2,A)+'</g>';
  const lamp=(x,y,h)=>l('M'+x+' '+y+'V'+(y-h),K.dk,1.8)+c(x,y-h-3,3.4,K.lit);
  const g0=(f,g)=>r(-60,158,520,24,f)+(g||''),plaza=()=>g0(K.pv,l('M-60 166H460M-60 174H460','#d2c6b1',1)),lawn=()=>g0(K.gr),street=()=>g0(K.pv)+r(-60,165,520,17,K.road)+l('M-60 173.5H460','#fff',1.4,'stroke-dasharray="12 10"');
  const roof=(x,y,w,h,f,o)=>p('M'+(x-(o||4))+' '+y+'L'+(x+h)+' '+(y-h)+'H'+(x+w-h)+'L'+(x+w+(o||4))+' '+y+'z',f||K.tile);
  const sky=()=>[[0,34,30],[34,22,46],[60,30,26],[96,20,58],[120,34,34],[160,24,44],[330,26,50],[360,30,34]].map(([x,w,h])=>r(x,158-h,w,h,'#cfd8d6')).join('');
  const awn=(x,y,w,f,n)=>{const k=w/(n||6);return rep(n||6,i=>p('M'+(x+i*k).toFixed(1)+' '+y+'h'+k.toFixed(1)+'v9a'+(k/2).toFixed(1)+' '+(k/2).toFixed(1)+' 0 0 1-'+k.toFixed(1)+' 0z',i%2?K.wh:f));};
  const crate=(x,y,F)=>r(x,y,30,12,K.wood)+rep(5,i=>c(x+4+i*5.6,y-1,3.6,F))+rep(4,i=>c(x+7+i*5.6,y-5.4,3.4,F));
  /* the 7 bridges seen in photographs, and two plain ones for the rest: over a river, over a road */
  const river=()=>r(-60,136,520,46,K.gr)+p('M-60 182V150Q80 140 200 150T460 148V182z',K.sea)+'<g class="pa-s" style="--t:9s">'+l('M-60 164'+rep(18,()=>'q8 -4 16 0t16 0'),'#fff',1.5,'opacity=".6"')+'</g>';
  const ayalon=()=>g0(K.road,l('M-60 169H460','#fff',1.4,'stroke-dasharray="14 12"'))+car(167,9,2,K.red)+car(167,9,6.5,'#f2efe6')+car(179,11,1,K.blue,1)+car(179,11,6,K.ink,1);
  const rail=(d,s,n,x0,x1,y,h)=>l(d,s,1.8)+rep(n,i=>{const x=x0+(x1-x0)*i/(n-1);return l('M'+x.toFixed(1)+' '+y(x).toFixed(1)+'v-'+h,s,1.1);});

  const D={
  /* ---------- squares, culture ---------- */
  rabin:['#e8eef0',()=>cloud(20,20,1,3)+cloud(320,34,.8,9)+plaza()+r(92,24,216,100,'#d3c9b6')+r(92,20,216,6,'#b9ad97')+r(150,12,88,8,'#c9bea9')+win(97,30,18,10,11.8,9.2,8.6,6.2,'#63727a',19)+r(104,124,192,20,'#4e5a60')+rep(9,i=>r(108+i*23,124,4,20,'#d3c9b6'))+r(38,136,324,7,'#cfc4af')+r(38,143,324,3,'#b3a78f')+rep(6,i=>r(46+i*6,146,70-i*12,2.4,'#c4b8a1'))+r(44,146,312,12,'#dccfb8')+rep(3,i=>flag(24+i*20,158,64))+e(286,161,44,6.5,'#cfc4af')+e(286,160,40,5,K.sea2)+jet(278,160,17,0)+jet(294,160,20,.5)+tree(150,160,.95,1)+tree(216,160,.7,2)+walk(172,34,6,K.red)+walk(176,41,22,K.blue)+back(170,38,14,K.green),[78,6,244,164]],
  dizengoff:['#e6eef0',()=>cloud(170,14,1.1,5)+plaza()+p('M-10 158V62H86Q112 62 112 88V158z',K.wh)+rep(4,i=>p('M-10 '+(76+i*20)+'H88Q104 '+(76+i*20)+' 106 '+(86+i*20)+'H-10z','#59646a')+r(-10,86+i*20,118,2,'#d9d3c6'))+p('M410 158V54H312Q286 54 286 80V158z',K.wh)+rep(4,i=>p('M410 '+(68+i*21)+'H314Q296 '+(68+i*21)+' 292 '+(79+i*21)+'H410z','#59646a')+r(290,79+i*21,120,2,'#d9d3c6'))+r(128,84,58,74,'#f3ecdd')+win(134,92,4,4,13,16,8,9,'#7b8a90',5)+r(196,72,74,86,'#efe6d4')+win(203,80,5,5,13,15,8,8,'#7b8a90',7)+tree(122,160,1.05,0)+tree(168,160,1.15,2)+tree(232,160,1.15,1)+tree(280,160,1,0)+e(200,164,62,9,'#cdbfa6')+e(200,162.5,55,6.6,K.sea2)+jet(180,163,17,.3)+jet(200,163,26,0)+jet(220,163,17,.8)+man(96,172,K.red)+man(108,173,K.och)+walk(177,37,9,K.blue)+bike(178,19,12,K.green),[108,62,184,116]],
  habima:['#dfe9ee',()=>cloud(30,20,1.1,4)+cloud(300,12,.8,9)+plaza()+r(176,40,184,118,'#f1ece0')+p('M176 40L206 26H372L360 40z','#fffdf7')+rep(5,i=>l('M176 '+(60+i*20)+'H360','#dcd4c3',1))+p('M58 158V66Q58 54 118 54T178 66V158z','#e9e3d5')+p('M58 78Q118 66 178 78V142Q118 130 58 142z',K.gl)+rep(11,i=>l('M'+(64+i*11)+' '+(77-Math.sin((i+.5)/11*Math.PI)*6).toFixed(1)+'V'+(141-Math.sin((i+.5)/11*Math.PI)*6).toFixed(1),'#e9f2f4',1.8))+l('M58 100Q118 88 178 100M58 121Q118 109 178 121','#e9f2f4',1.4)+r(84,142,68,16,'#50606a')+rep(5,i=>r(88+i*13,143,9,15,K.lit,'opacity=".75"'))+r(290,120,44,38,'#6b7980')+rep(3,i=>tree(214+i*26,160,.68,i))+walk(171,35,3,K.red)+back(175,39,20,K.blue)+man(140,166,K.ink)+man(152,167,K.och),[50,22,190,140]],
  amir:['#e3ecf0',()=>cloud(262,14,1,3)+cloud(20,24,.8,8)+plaza()+p('M30 158V52L250 34L326 48V158z','#eeebe3')+p('M30 158V96L84 120L58 158z','#d9d5ca')+p('M84 120L142 88L172 158H58z','#e3dfd4')+p('M142 88L250 34L262 96L172 158z','#f7f5ee')+p('M250 34L326 48V158H238L262 96z','#dcd8cd')+p('M30 52L142 88L84 120L30 96z','#f3f0e8')+l('M142 88L30 52M250 34L142 88L84 120L58 158M262 96L142 88M262 96L238 158M172 158L142 88','#c6c0b3',1)+p('M96 56l26 -2v9l-26 2z','#59676e')+p('M156 52l34 -3v9l-34 3z','#59676e')+p('M84 146l14 -13l10 13z','#59676e')+p('M206 58l22 -3l2 12l-20 3z','#59676e')+p('M196 158V120L226 112V158z','#59676e')+p('M200 158V123L211 120V158z',K.lit,'opacity=".7"')+p('M286 74h26v7h-26z','#59676e')+tree(350,160,1.15,0)+tree(378,160,.9,2)+walk(171,36,8,K.red)+back(176,40,21,K.blue)+man(182,166,K.och)+man(272,168,K.green),[58,28,212,134]],
  muza:['#e0ecee',()=>cloud(40,18,1,4)+cloud(290,30,.8,11)+lawn()+r(116,122,168,36,'#f6f3ea')+rep(9,i=>arch(123+i*17.6,132,12,26,'#7f9aa3'))+p('M136 122A64 62 0 0 1 264 122z','#fffdf7')+p('M200 60A64 62 0 0 1 264 122H226Q228 86 200 60z','#e6e1d5')+l('M168 122Q172 84 200 60M232 122Q228 84 200 60M147 92Q200 76 253 92','#d2ccbe',1.1)+palm(64,160,66)+palm(330,160,54)+tree(36,160,1,1)+tree(92,160,.8,0)+tree(306,160,.85,2)+tree(366,160,1.1,0)+walk(172,38,11,K.red)+walk(173,38,12.4,K.och,.7),[122,54,156,110]],
  anu:['#e6ebea',()=>cloud(250,14,1,5)+plaza()+r(46,48,250,62,'#e5dfd1')+rep(9,i=>l('M'+(74+i*28)+' 48V110','#cfc7b6',1))+l('M46 79H296','#cfc7b6',1)+r(200,56,42,24,'#4b5560')+r(204,60,34,16,K.gl2)+r(80,110,190,9,'#a59d8d')+r(96,119,158,39,'#54605f')+rep(6,i=>r(102+i*26,122,20,33,K.gl2,'opacity=".7"'))+r(108,119,7,39,'#c9c1b0')+r(236,119,7,39,'#c9c1b0')+r(296,66,64,92,'#d8d1c1')+rep(3,i=>l('M296 '+(88+i*23)+'H360','#c2baa8',1))+rep(4,i=>r(128-i*7,146+i*3,94+i*14,3,'#d5ccb9'))+tree(26,160,1.1,1)+bush(62,160,1.1)+bush(330,160,1)+walk(172,36,5,K.blue)+man(150,168,K.red),[88,44,180,120]],
  indep:['#e8ecea',()=>cloud(40,22,1,2)+plaza()+r(20,80,86,78,'#efe4cf')+win(30,90,4,3,18,20,10,12,'#84949a',5)+r(306,72,86,86,'#e8dcc4')+win(316,82,4,3,18,22,10,12,'#84949a',4)+r(128,44,152,114,K.wh)+r(128,44,36,114,'#ece7da')+p('M176 66H268V74H176zM176 92H268V100H176z','#59646a')+r(138,60,16,8,'#59646a')+r(138,86,16,8,'#59646a')+r(178,122,88,36,'#d9d3c5')+rep(5,i=>r(184+i*16,126,11,32,'#4a5358'))+rep(3,i=>r(176-i*4,152+i*2,92+i*8,2.4,'#c9c2b2'))+flag(290,120,54)+tree(118,162,1.35,0)+tree(296,162,1.25,2)+man(150,170,K.red)+man(162,171,K.blue)+walk(175,37,12,K.och),[120,38,172,126]],
  bialik:['#f2ecdc',()=>cloud(24,16,.9,3)+plaza()+r(10,72,84,86,'#e9b549')+win(20,82,3,3,24,24,13,15,'#fff6df',4)+r(10,68,84,5,'#d49c30')+r(306,66,90,92,'#efe6d6')+win(318,76,3,3,24,26,12,15,'#8c989c',5)+r(118,64,164,94,K.wh)+r(112,60,176,6,'#e2dccd')+win(126,74,3,3,16,27,9,15,'#7f8c91')+win(238,74,3,3,16,27,9,15,'#7f8c91')+p('M170 158V52Q200 40 230 52V158z','#fffdf7')+p('M168 52Q200 38 232 52V58Q200 45 168 58z','#d9d2c2')+rep(5,i=>r(175+i*11,66,5,24,'#8a969a'))+p('M166 96Q200 108 234 96V103Q200 116 166 103z','#d9d2c2')+rep(6,i=>r(174+i*10,108,3.6,50,'#e8e2d4'))+r(186,122,28,36,'#7a6a58')+palm(104,160,78)+palm(298,160,86)+e(200,166,74,10.5,'#cbbda2')+e(200,164.4,66,8,'#6d9f8a')+rep(5,i=>e(156+i*22,164+i%2*2.4,7,2,K.lf3))+man(98,172,K.red)+man(306,172,K.blue),[108,36,184,140]],
  dallal:['#e2eef0',()=>cloud(300,18,1,6)+cloud(24,26,.8,2)+plaza()+r(46,72,308,86,'#f3dfa9')+roof(46,74,100,26,K.tile,6)+roof(254,74,100,26,K.tile,6)+r(146,68,108,90,'#fbf6e8')+r(142,64,116,6,'#e2d6b8')+win(58,86,4,2,22,34,12,19,'#4f8a86')+win(268,86,4,2,22,34,12,19,'#4f8a86')+arch(184,76,13,30,'#b98a4b')+arch(203,76,13,30,'#b98a4b')+arch(186.5,79,8,26,'#4a4742')+arch(205.5,79,8,26,'#4a4742')+arch(182,116,36,42,'#d9b67c')+arch(188,122,24,36,'#5a4c3c')+lamp(160,158,46)+lamp(240,158,46)+rep(4,i=>{const x=[84,122,278,316][i];return at(x,162,l('M0 0V-13',K.tr,3)+c(0,-23,12.5,K.lf2)+c(-7,-19,7,K.lf)+rep(4,k=>c([-6,4,8,-2][k],[-25,-29,-18,-17][k],2.4,'#ec8f2e')));})+walk(173,35,7,K.red)+back(176,41,22,K.blue),[136,56,128,108]],
  cinema:['#dfeaf1',()=>cloud(40,16,1,4)+cloud(300,24,.7,9)+plaza()+p('M60 158V70H92V56H120V70H176V158z','#f0e4c8')+p('M210 158V62H244V50H276V62H322V158z','#ecdfc0')+p('M120 78H214V122L166 140L120 122z',K.red)+p('M120 78L166 140L214 78z','#e0573f')+r(186,24,9,134,'#d14a34')+p('M195 24L222 44V52L195 40z','#b93a27')+rep(4,i=>r(128+i*20,132,14,26,'#7a2a1e'))+arch(76,120,22,38,'#a8432f')+arch(292,116,20,42,'#a8432f')+r(236,72,30,42,K.blue)+r(240,76,22,24,'#8fb8d6')+r(280,78,8,80,'#c8452f')+l('M60 96H120M210 92H236M288 92H322','#d8c8a4',1)+walk(171,34,4,K.ink)+back(176,38,17,K.green)+man(150,166,K.och)+man(110,168,K.blue),[58,20,178,142]],
  noga:['#e8eaec',()=>cloud(290,14,1,4)+street()+r(24,66,76,92,'#e3d7c1')+win(34,76,3,4,22,20,13,11,'#7b8a90',5)+r(100,46,220,112,'#f4f2ec')+rep(5,i=>l('M100 '+(64+i*19)+'H320','#e0dcd1',1))+r(100,42,220,5,'#d2ccbf')+r(124,66,18,12,'#5d7a8a')+r(196,78,58,44,'#4c5a62')+rep(3,i=>r(200+i*18,82,14,36,K.gl2))+r(176,122,98,6,'#c9c2b3')+r(184,128,82,30,'#59524a')+rep(5,i=>r(188+i*16,130,12,28,K.lit,'opacity=".8"'))+p('M170 118h110l8 8H162z','#e4e0d6')+tree(338,160,1.1,0)+tree(372,160,1,1)+man(222,163,K.red)+man(236,163,K.blue)+walk(164,33,8,K.och),[164,66,138,96]],
  /* ---------- Jaffa ---------- */
  clock:['#dcebf2',()=>cloud(36,20,1.1,3)+cloud(290,28,1,10)+plaza()+r(-10,96,120,62,'#ead6ae')+rep(5,i=>arch(2+i*21,120,13,38,'#8d7452'))+win(4,102,5,1,21,20,9,12,'#8d7452')+r(290,88,120,70,'#e4cc9e')+rep(5,i=>arch(300+i*21,116,13,42,'#8d7452'))+win(302,95,5,1,21,20,9,13,'#8d7452')+r(176,64,48,94,K.st)+r(170,150,60,8,K.st3)+r(172,110,56,4,K.st3)+r(172,70,56,4,K.st3)+arch(191,120,18,38,'#7c5f3e')+arch(192,80,16,28,'#4c6f92')+l('M200 82V108M192 94H208','#d9e4ec',1.2)+r(180,36,40,34,K.st)+r(176,33,48,4,K.st3)+c(200,52,13,K.wh)+c(200,52,13,'none','stroke="'+K.st3+'" stroke-width="2"')+rep(12,i=>'<path transform="rotate('+i*30+' 200 52)" d="M200 41.4v'+(i%3?1.8:3.4)+'" stroke="#121212" stroke-width="1"/>')+'<g data-clock></g>'+r(188,21,24,12,K.st)+arch(195,23,10,10,'#7c5f3e')+p('M184 21L200 6L216 21z','#3f8068')+l('M200 6V-1',K.dk,1.4)+walk(170,33,5,K.red)+back(174,37,19,K.blue)+man(146,170,K.och)+man(262,171,K.green),[146,-2,108,108]],
  jaffa:['#dbeaf0',()=>cloud(40,16,1.1,4)+cloud(286,30,.8,9)+p('M60 150L108 116L160 92L250 90L306 112L372 150z','#a9b98a')+[[96,116,34,30],[126,102,30,40],[232,104,36,38],[262,112,38,34],[292,122,34,26]].map(([x,y,w,h],i)=>r(x,y,w,h,[K.st,'#e6d0a4','#eedcb8',K.st,'#e2ca9a'][i])+arch(x+5,y+12,7,12,'#8d7452')+arch(x+w-13,y+12,7,12,'#8d7452')).join('')+r(152,76,84,64,'#e3b98c')+r(148,73,92,4,'#c99a6a')+win(160,88,5,1,15,0,7,14,'#7c5f3e')+r(182,36,20,42,'#dba877')+r(179,56,26,3,'#c08d5d')+r(179,34,26,3,'#c08d5d')+arch(187,40,10,15,'#7c5f3e')+p('M182 34L192 16L202 34z','#c08d5d')+l('M192 16V8M189 11H195',K.dk,1.4)+cyp(142,130,34)+cyp(246,122,30)+palm(116,142,34,.9)+palm(318,146,38,.9)+tree(74,152,.8,1)+tree(344,154,.75,0)+p('M-60 158V148Q60 138 130 146T300 146T460 148V158z','#d9c08e')+sea(156,26)+boat(66,164,.7,K.blue,1)+boat(330,166,.6,K.red,2.4),[128,8,132,122]],
  port:['#dcebef',()=>cloud(60,16,1,3)+cloud(300,24,.8,8)+[[40,'#e3d3b2'],[132,'#d7c39a'],[224,'#e3d3b2']].map(([x,f],i)=>r(x,82,90,52,f)+p('M'+(x-4)+' 82L'+(x+45)+' 60L'+(x+94)+' 82z',['#8e9aa0','#9a7058','#8e9aa0'][i])+r(x+30,100,30,34,'#5e4c3a')+r(x+8,98,14,12,'#7f9198')+r(x+68,98,14,12,'#7f9198')).join('')+r(326,96,40,38,K.st)+arch(336,108,14,26,'#8d7452')+r(-60,134,520,12,'#cbb891')+r(-60,142,520,4,'#a8946a')+rep(9,i=>r(20+i*46,138,4,14,'#7c6a4c'))+sea(148,34)+boat(86,160,1.05,K.blue,0)+boat(170,163,1.15,K.red,1.6)+boat(254,160,1,K.green,.9)+boat(330,164,1.1,K.och,2.2)+walk(134,34,9,K.ink,.85)+back(134,40,24,K.red,.85),[64,56,172,124]],
  flea:['#f4e9d3',()=>plaza()+r(10,40,120,118,'#e8d2a5')+r(136,28,124,130,'#dcc08d')+r(266,44,124,114,'#ead7ae')+[22,58,94].map(x=>arch(x,52,18,34,'#7f9198')).join('')+[150,186,222].map(x=>arch(x,42,20,36,'#7f9198')).join('')+[280,316,352].map(x=>arch(x,56,18,32,'#7f9198')).join('')+awn(6,96,128,K.green,8)+awn(134,92,130,K.red,8)+awn(264,98,130,K.blue,8)+l('M0 24Q100 48 200 26T400 28',K.dk,1)+rep(11,i=>c(18+i*37,30+Math.abs(Math.sin(i*1.4))*9,3.4,K.lit,'class="gwin" style="--d:-'+(i*.7).toFixed(1)+'s"'))+at(40,158,r(-14,-22,28,4,K.tile2)+l('M-12 -18V0M12 -18V0M-12 -22V-42M12 -22V-42M-12 -40H12M-12 -32H12',K.tile2,2.6))+at(92,158,r(-12,-30,24,30,'#8a5a3a')+r(-9,-27,18,7,'#b98a58')+r(-9,-17,18,7,'#b98a58')+c(0,-23.5,1.4,K.lit)+c(0,-13.5,1.4,K.lit)+c(0,-39,9,K.lit)+r(-1.5,-32,3,3,K.dk))+at(178,158,r(-26,-46,52,38,'#a63c2c')+r(-20,-40,40,26,'none','stroke="#f0c75e" stroke-width="2"')+p('M0 -38L12 -27L0 -16L-12 -27z','#f0c75e'))+at(236,158,l('M0 0V-44',K.dk,2.4)+p('M-13 -44L-7 -60H7L13 -44z','#e9b549')+e(0,0,9,2.4,K.dk))+at(300,158,'<circle cx="0" cy="-15" r="14" fill="none" stroke="'+K.dk+'" stroke-width="2.4"/><circle cx="38" cy="-15" r="14" fill="none" stroke="'+K.dk+'" stroke-width="2.4"/>'+l('M0 -15L12 -34H30L38 -15M12 -34L20 -15L30 -34M9 -39H16',K.green,2.6))+walk(173,33,6,K.red)+back(176,38,19,K.blue),[140,86,104,78]],
  hassan:['#dcebf1',()=>cloud(230,22,1.1,4)+cloud(20,40,.8,10)+lawn()+r(120,104,160,54,'#e9d8b2')+rep(16,i=>r(121+i*10,99,5,6,'#e9d8b2'))+r(120,122,160,2.4,'#cdb88a')+rep(6,i=>arch(130+i*25,128,13,30,'#8d7452'))+p('M182 100a24 22 0 0 1 48 0z',K.wh)+l('M206 78V68',K.dk,1.6)+r(262,84,20,74,'#e2cfa4')+p('M260 84a12 11 0 0 1 24 0z','#efe2c2')+r(142,30,18,74,'#e9d8b2')+r(140,62,22,3,'#cdb88a')+r(136,42,30,5,'#cdb88a')+r(145,24,12,18,'#e2cfa4')+p('M143 24a8 9 0 0 1 16 0z',K.wh)+l('M151 15V7',K.dk,1.4)+palm(92,160,62)+palm(306,160,56)+palm(330,160,44)+bush(60,160,1.2)+bush(356,160,1.1)+walk(172,36,10,K.blue),[96,4,196,156]],
  church:['#dfeaef',()=>cloud(250,18,1.1,2)+cloud(20,30,.8,9)+lawn()+r(120,98,110,60,'#d98a72')+p('M112 98L175 78L238 98z','#8f9a94')+rep(4,i=>arch(130+i*24,112,12,26,K.wh)+arch(132+i*24,115,8,22,'#6f7f86')).slice(0)+r(214,64,40,94,'#d17c63')+r(210,60,48,5,K.wh)+r(210,98,48,4,K.wh)+arch(224,70,20,26,K.wh)+arch(227,74,14,22,'#6f7f86')+arch(224,116,20,42,'#7c4a3a')+p('M218 60V50H250V60z','#d98a72')+p('M216 50L234 14L252 50z','#5f7a72')+c(234,13,4,K.lit)+l('M234 9V-3M230 1H238',K.dk,1.6)+p('M96 158V116Q108 100 122 116V158z','#cf7a60')+arch(104,126,10,18,K.wh)+palm(74,160,60)+palm(288,160,66)+tree(320,160,1.15,1)+tree(44,160,1.05,0)+tree(354,160,.9,2),[150,-4,124,124]],
  hatachana:['#e3edef',()=>cloud(280,16,1.1,5)+cloud(20,28,.8,1)+g0('#d9ccb2')+r(76,92,214,66,'#f0d79c')+r(132,54,92,40,'#f0d79c')+r(128,50,100,5,'#c9a864')+r(72,89,222,5,'#c9a864')+win(144,64,4,1,19,0,11,20,'#5f7a5e')+rep(9,i=>arch(84+i*23,116,13,42,'#6d5a40'))+p('M58 106H308L318 114H48z','#8b7355')+rep(8,i=>l('M'+(58+i*36)+' 114V158','#8b7355',2.6))+tree(28,160,1.3,1)+tree(356,160,1.4,0)+l('M-60 166H460M-60 174H460','#6b6862',2)+rep(26,i=>r(-60+i*20,164,5,13,'#a08860'))+l('M-60 166H460M-60 174H460','#55524b',2)+man(120,158,K.red,.95)+man(196,158,K.blue,.95)+man(250,158,K.ink,.95),[92,42,176,122]],
  nevemes:['#e1ecea',()=>cloud(60,14,1,4)+[[52,40,34],[92,22,30],[128,52,38],[262,30,34],[304,46,40],[352,26,32]].map(([x,y,w])=>r(x,y,w,90,'#cfdad8')+win(x+5,y+7,Math.floor((w-6)/8),7,8,10.6,5,6,'#e6eeec')).join('')+r(-60,118,520,64,K.gr)+p('M118 182L188 118H208L252 182z','#dcc9a8')+p('M252 182L208 118H220L316 182z','#7fae8c')+l('M220 118L316 182M208 118L252 182','#fff',1.2,'opacity=".7"')+rep(9,i=>{const u=i/8,y=180-60*(1-(1-u)*(1-u)*.98),q=(180-y)/62,x0=136+(191-136)*q,x1=226+(203-226)*q;return l('M'+x0.toFixed(0)+' '+y.toFixed(0)+'H'+x1.toFixed(0),'#a08860',+(4.4-3.2*q).toFixed(1));})+l('M146 182L193.5 118M218 182L201.5 118','#6b655a',2.4)+r(330,96,90,40,'#b9835a')+p('M322 98L374 80L430 98z','#8a5a3a')+r(346,108,16,16,'#5f6f74')+tree(96,140,1.25,0)+tree(46,150,1.5,2)+tree(290,136,1.1,1)+bush(128,150,.9)+bush(330,152,1.1)+man(180,132,K.red,.7)+man(191,133,K.blue,.7)+T('m',26,5,man(0,176,K.och))+at(262,152,'<g>'+'<circle cx="-8" cy="-6" r="6" fill="none" stroke="'+K.ink+'" stroke-width="1.8"/><circle cx="9" cy="-6" r="6" fill="none" stroke="'+K.ink+'" stroke-width="1.8"/>'+l('M-8 -6L-2 -14H6L9 -6',K.ink,1.8)+l('M-3 -16L2 -26L8 -17',K.green,4.4,A)+c(3.5,-31,3.6,K.ink)+'</g>',.8),[116,84,176,98]],
  /* ---------- markets and streets ---------- */
  carmel:['#f3e8d2',()=>r(-60,30,150,128,'#e6d3b1')+r(310,26,150,132,'#dfcaa3')+win(-2,42,4,2,22,26,12,16,'#84949a')+win(322,38,4,2,22,26,12,16,'#84949a')+r(150,64,100,94,'#efe4cd')+win(160,72,4,3,22,20,11,12,'#9aa8ac')+g0('#cfc6b6')+p('M-10 74L128 92V108L-10 100z',K.red)+p('M410 70L272 92V108L410 98z',K.green)+p('M-10 50L110 78V92L-10 74z','#efe2c4')+p('M410 46L290 78V92L410 70z','#e9b549')+rep(5,i=>l('M'+(4+i*26)+' '+(76+i*3.4).toFixed(1)+'V'+(100+i*1.8).toFixed(1),'#fff',5,'opacity=".55"'))+rep(5,i=>l('M'+(396-i*26)+' '+(72+i*4).toFixed(1)+'V'+(98+i*2).toFixed(1),'#fff',5,'opacity=".55"'))+crate(4,140,K.red)+crate(38,140,K.och)+crate(72,142,K.lf)+crate(100,146,'#7b4a86')+crate(366,140,'#e9b549')+crate(332,140,K.lf2)+crate(298,142,K.red)+crate(270,146,K.och)+r(0,152,132,8,'#8a6a44')+r(268,152,132,8,'#8a6a44')+man(176,158,K.blue,.8)+man(196,157,K.red,.75)+man(214,158,K.och,.8)+man(230,157,K.green,.75)+walk(174,33,4,K.ink)+back(177,37,20,K.blue),[0,72,136,92]],
  hatikva:['#efe7da',()=>r(-60,50,520,108,'#e4d9c5')+win(20,66,12,2,31,26,17,14,'#8b999d',6)+g0('#cfc6b6')+p('M-10 34Q50 6 110 34T230 34T350 34T470 34V46Q410 18 350 46T230 46T110 46T-10 46z','#fffdf7')+[50,170,290].map(x=>l('M'+(x+60)+' 42V158','#8e9a9c',4)).join('')+awn(6,102,96,K.red,6)+awn(118,102,104,K.blue,6)+awn(238,102,104,K.och,6)+crate(10,144,K.lf)+crate(44,144,K.red)+at(140,158,r(-14,-20,60,20,'#b0a58f')+r(-10,-28,14,8,K.dk)+'<g class="pa-j" style="--d:0s">'+l('M-3 -30q-4 -7 0 -12t0 -12M6 -30q-4 -7 0 -12t0 -12','#fff',2.4,'opacity=".9"')+'</g>')+crate(246,144,K.och)+crate(280,144,'#7b4a86')+crate(314,144,K.lf2)+man(206,158,K.red)+man(228,158,K.green)+walk(173,34,8,K.blue)+back(176,39,21,K.ink),[100,92,140,72]],
  nahalat:['#f3e9d4',()=>cloud(20,14,.9,4)+plaza()+r(-20,76,96,82,'#e9dcc4')+win(-10,86,4,3,22,22,12,14,'#84949a',5)+r(320,70,100,88,'#e2d3b6')+win(330,80,4,3,22,24,12,15,'#84949a',4)+r(92,44,214,114,'#f2d68f')+p('M92 44V30H132V44M172 44V22H226V44M266 44V30H306V44z','#f2d68f')+rep(4,i=>r(93+i*10,25,6,6,'#f2d68f')+r(267+i*10,25,6,6,'#f2d68f'))+rep(5,i=>r(174+i*10.6,17,6,6,'#f2d68f'))+arch(190,30,18,30,'#fffaf0')+at(199,58,l('M0 0V-12','#a07c3a',2)+rep(5,i=>l('M0 -12Q'+[-6,-4,0,4,6][i]+' -20 '+[-9,-7,0,7,9][i]+' '+[-12,-18,-21,-18,-12][i],'#a07c3a',1.6)))+[104,268].map(x=>arch(x,52,18,28,'#fffaf0')+arch(x+3,56,12,24,'#6f7f86')+r(x-6,80,30,4,'#5b5348')+rep(6,i=>l('M'+(x-4+i*5.2)+' 80v-11','#5b5348',1.2))+arch(x,94,18,28,'#6f7f86')).join('')+[150,232].map(x=>arch(x,60,16,28,'#6f7f86')+arch(x,98,16,26,'#6f7f86')).join('')+r(188,78,22,30,'#6f7f86')+r(182,106,34,4,'#5b5348')+rep(7,i=>l('M'+(184+i*5)+' 106v-10','#5b5348',1.2))+arch(188,120,22,38,'#7c5f3e')+[56,128,252,326].map((x,i)=>at(x,160,l('M0 0V-34',K.dk,2)+p('M-22 -30L0 -44L22 -30z',[K.red,K.blue,K.green,K.och][i])+r(-18,-12,36,12,K.wood)+rep(4,k=>c(-12+k*8,-14,2.8,[K.lit,K.red,K.sea,K.lf][(k+i)%4])))).join('')+walk(174,33,9,K.ink)+back(176,37,22,K.red),[130,12,138,138]],
  sarona:['#e3edec',()=>r(40,16,46,142,'#c9d6da')+win(45,22,5,11,8,12,5,8,'#e4edef')+r(98,34,34,124,'#bccbd0')+win(102,40,4,9,7.6,12,4.6,8,'#e4edef')+r(318,24,44,134,'#c9d6da')+win(323,30,5,10,8,12,5,8,'#e4edef')+lawn()+r(136,92,128,66,'#f3e3bd')+roof(136,94,128,36,K.tile,8)+r(188,60,24,18,'#f3e3bd')+p('M184 62L200 48L216 62z',K.tile2)+r(195,65,10,12,'#5c7f62')+[150,176,212,238].map(x=>r(x,104,13,18,'#5f6f74')+r(x-5,104,5,18,'#4f8a5b')+r(x+13,104,5,18,'#4f8a5b')).join('')+[150,238].map(x=>r(x,132,13,16,'#5f6f74')+r(x-5,132,5,16,'#4f8a5b')+r(x+13,132,5,16,'#4f8a5b')).join('')+arch(191,130,18,28,'#6a543a')+r(30,118,66,40,'#efdcb0')+roof(30,120,66,22,K.tile,6)+r(42,128,11,14,'#5f6f74')+r(72,128,11,14,'#5f6f74')+cyp(118,160,64)+tree(286,160,1.35,0)+tree(326,160,1.1,2)+bush(268,160,.9)+man(300,168,K.red)+man(310,169,K.blue)+walk(174,37,14,K.och),[126,42,150,120]],
  dcenter:['#e2eaed',()=>cloud(24,18,1,3)+street()+r(204,18,62,96,'#cfc6b7')+rep(11,i=>rep(5,k=>p('M'+(204+k*12.4+(i%2?0:-2)).toFixed(1)+' '+(22+i*8.4).toFixed(1)+'h11v5q-5.5 3 -11 0z',k%2?'#b3a896':'#a69a86')))+p('M202 20Q235 10 268 20V24H202z','#bdb29f')+p('M184 158V104Q184 92 204 92H352Q372 92 372 112V158z',K.wh)+p('M184 118Q184 108 200 108H372V116H184zM184 138H372V146H184z','#5b666c')+r(20,96,118,62,K.wh)+r(20,108,118,8,'#5b666c')+r(20,130,118,8,'#5b666c')+r(78,56,30,40,'#7ba6b6')+rep(5,i=>l('M78 '+(62+i*7)+'H108','#c9dde3',1.2))+r(132,100,60,18,'#f2efe6')+r(136,103,52,10,K.gl2)+rep(5,i=>l('M'+(144+i*9)+' 103v10','#f2efe6',1.4))+r(132,117,60,3,'#bdb6a8')+rep(6,i=>r(210+i*26,146,18,12,K.lit,'opacity=".7"'))+car(170,10,3,K.red)+car(180,12,7,K.blue,1)+walk(162,30,8,K.ink,.9),[140,8,196,150]],
  azrieli:['#dbe8ee',()=>cloud(14,30,1,3)+cloud(326,16,.9,8)+g0(K.road,l('M-60 169H460','#fff',1.4,'stroke-dasharray="14 12"'))+r(-60,150,520,8,'#c4bdaf')
    +r(104,10,66,144,'#f3f5f3')+p('M104 11q33 -9 66 0v5q-33 -9 -66 0z','#cfd6d6')+rep(10,k=>{const a=(k-4.5)/10*2.7,x=137+33*Math.sin(a),w=33*.27*Math.cos(a)*.66;return rep(16,q=>r(+(x-w/2).toFixed(1),+(19+q*8.2-Math.cos(a)*3).toFixed(1),+w.toFixed(1),5.2,q*k%23===7?K.lit:'#8297a1'));})+p('M158 13q8 1 12 3V154h-12z','#23343c','opacity=".1"')
    +p('M184 154V34L206 24L226 34V154z','#f3f5f3')+p('M206 24L226 34V154H206z','#dde2e1')+rep(14,q=>rep(3,k=>{const x=186.6+k*6.6,y=40.6+q*8.2-(k+.4)*3;return p('M'+x+' '+y.toFixed(1)+'l4.4 -2v5.2l-4.4 2z','#8297a1');})+rep(3,k=>{const x=208.4+k*6.2,y=33.6+q*8.2+k*3;return p('M'+x.toFixed(1)+' '+y.toFixed(1)+'l4.2 2v5.2l-4.2 -2z','#748993');}))
    +r(240,42,62,112,'#f3f5f3')+win(244.5,47,7,13,7.9,8.1,5,5.2,'#8297a1',19)+r(298,42,6,112,'#dde2e1')
    +r(90,138,226,18,'#b9c4c7')+rep(13,i=>r(96+i*17,141,12,11,K.gl2))+car(167,8,1,K.red)+car(167,8,5,'#f2efe6')+car(179,10,3,K.blue,1)+car(179,10,8,K.ink,1),[92,2,222,160]],
  tlvmall:['#e4eaec',()=>cloud(20,20,1,2)+street()+r(150,14,82,112,'#d7dbda')+rep(9,i=>r(154+(i%2)*4,20+i*11.4,34,5.4,'#7f8f96')+r(196+(i%3)*4,20+i*11.4,28,5.4,'#7f8f96'))+r(262,30,54,96,'#c6cdcd')+win(268,36,5,9,9.6,10,6,6,'#8d9ca2',11)+p('M70 158V112Q200 78 330 112V158z','#5e6b70')+rep(13,i=>l('M'+(82+i*20)+' '+(110-Math.sin((i+.5)/13*Math.PI)*15).toFixed(1)+'V158','#a9b6ba',1.6))+p('M56 116Q200 74 344 116V108Q200 64 56 108z','#f4f4f0')+rep(14,i=>l('M'+(66+i*20.6).toFixed(1)+' '+(107-Math.sin((i+.5)/14*Math.PI)*20).toFixed(1)+'v8','#b8c2c4',1.4))+rep(7,i=>r(110+i*28,134,16,24,K.lit,'opacity=".6"'))+tree(36,160,1.1,0)+tree(368,160,1.1,1)+walk(162,31,6,K.red,.9)+car(180,12,5,K.blue,1),[80,10,244,150]],
  ramat:['#e3edf0',()=>cloud(280,16,1,6)+plaza()+r(50,70,300,88,'#efe3cc')+rep(14,i=>r(60+i*20.6,78,11,10,'#dfeaf0'))+r(210,48,78,60,K.gl2)+rep(6,i=>l('M'+(223+i*13)+' 48V108','#dbe8ec',1.4))+rep(3,i=>l('M210 '+(63+i*15)+'H288','#dbe8ec',1.4))+r(160,98,92,60,'#e2d2b2')+r(174,112,64,46,'#53636b')+rep(4,i=>r(178+i*15,116,11,42,K.gl2))+[64,98,262,298].map(x=>r(x,120,26,38,'#6d6257')+r(x+3,124,20,26,K.lit,'opacity=".6"')+r(x-2,116,30,5,K.red)).join('')+e(200,169,70,7,'#d2c4a8')+e(200,168,64,5.4,K.sea2)+palm(36,160,56)+palm(366,160,60)+man(144,166,K.red)+man(156,167,K.blue)+walk(176,37,7,K.och),[140,42,172,120]],
  /* ---------- parks ---------- */
  yarkon:['#dcece6',()=>cloud(60,14,1.1,4)+cloud(280,22,.9,10)+rep(9,i=>r(40+i*38,54-(i*17%26),18+i*5%10,60,'#c9d7d6'))+rep(12,i=>c(-6+i*36,104+i%3*3,20+i*5%7,[K.lf,K.lf2,K.lf3][i%3]))+r(-60,108,520,22,K.gr)+tree(40,124,1.25,1)+tree(340,122,1.35,0)+tree(376,126,1,2)+p('M-60 128Q80 118 200 126T460 124V182H-60z',K.sea)+'<g class="pa-s" style="--t:9s">'+l('M-60 140'+rep(18,()=>'q8 -4 16 0t16 0'),'#fff',1.5,'opacity=".6"')+'</g><g class="pa-s b" style="--t:12s">'+l('M-60 172'+rep(18,()=>'q8 -4 16 0t16 0'),'#fff',1.5,'opacity=".5"')+'</g>'+T('m',64,14,'<g class="pa-b">'+at(0,156,p('M-30 -6H30L22 6H-22z',K.red)+r(-30,-8,60,3,K.wh)+man(-10,-5,K.ink,.85)+man(8,-5,K.och,.85)+l('M4 -12L-18 8',K.wood,2.4,A),1.1)+'</g>')+T('l',78,30,'<g class="pa-b">'+at(0,146,p('M-26 -5H26L19 5H-19z','#e9b549')+r(-26,-7,52,3,K.wh)+man(-4,-4,K.blue,.8)+man(10,-4,K.green,.8),.9)+'</g>')+at(214,162,'<g class="pa-b">'+p('M-30 -6H30L22 6H-22z',K.green)+r(-30,-8,60,3,K.wh)+man(-10,-5,K.red,.85)+man(9,-5,K.blue,.85)+l('M4 -12L22 8',K.wood,2.4,A)+'</g>',1.2),[160,102,110,78]],
  begin:['#dcebef',()=>cloud(40,18,1,3)+cloud(300,14,.8,9)+rep(11,i=>c(-4+i*40,118,17+i*5%8,[K.lf2,K.lf,K.lf3][i%3]))+r(-60,122,520,10,K.gr)+palm(70,128,54)+palm(104,128,44)+palm(330,128,58)+r(150,46,8,80,'#8f999d')+r(296,46,8,80,'#8f999d')+l('M-20 60L154 50L300 50L430 60','#5b5f61',1.6)+sea(130,52)+T('m',15,5,l('M0 52L-34 132','#5b5f61',1.2)+at(-42,150,l('M8 -18L-4 -22M-4 -22L-8 -10L4 0',K.red,5,A)+c(-3,-29,4.4,K.ink)+p('M-14 0H12l5 -3','none','stroke="'+K.och+'" stroke-width="3.6" stroke-linecap="round"')+l('M-16 4q-14 -3 -22 -14M-18 6q-16 2 -26 -4','#fff',2.2,A)))+at(228,154,l('M8 -18L-4 -22M-4 -22L-8 -10L4 0',K.blue,5,A)+c(-3,-29,4.4,K.ink)+l('M-14 1H14l5 -4',K.red,3.6,A)+l('M8 -18L44 -102','#5b5f61',1.2)+l('M-16 5q-14 -3 -22 -14M-18 7q-16 2 -26 -4','#fff',2.2,A)),[150,40,170,130]],
  meir:['#e0ecdf',()=>rep(8,i=>r(30+i*46,70-(i*19%30),26,90,'#d6dfd6'))+lawn()+rep(3,i=>at([60,336,118][i],160,l('M0 0Q-4 -30 2 -56',K.tr,8)+l('M0 -34L-18 -52M1 -40L20 -58',K.tr,5)+c(0,-78,30,K.lf2)+c(-26,-64,22,K.lf)+c(26,-66,23,K.lf3)+c(4,-94,18,K.lf),[1.15,1.2,.8][i]))+tree(280,160,1.1,2)+palm(236,158,80)+e(200,164,86,12,'#cbbda2')+e(200,162.4,78,9.6,'#5f9a8c')+rep(7,i=>e(140+i*20,161+i%3*2.6,8,2.4,K.lf3))+rep(3,i=>at(158+i*38,160+i%2*3,rep(3,k=>l('M0 0Q'+[-4,0,4][k]+' -4 '+[-5,0,5][k]+' -7','#e79ab5',2.6,A))))+man(104,176,K.red)+man(296,176,K.blue)+walk(178,38,15,K.och),[112,60,176,116]],
  clore:['#dbeaf0',()=>cloud(60,16,1,3)+cloud(270,26,.9,8)+sea(108,26)+r(248,72,12,40,'#e9d8b2')+r(244,78,20,3,'#cdb88a')+p('M247 72a7 8 0 0 1 14 0z',K.wh)+p('M-60 182V138Q60 122 180 130T460 126V182z',K.gr)+p('M-60 182V166Q120 148 260 158T460 156V182z','#97c283')+[48,84,300,334,366].map((x,i)=>palm(x,136+i%2*3,40+i*7%18)).join('')+at(196,150,p('M-34 0L-18 -14H18L34 0z','#d9705c')+p('M-18 -14H18L22 -11H-22z','#fff','opacity=".5"')+man(-10,-3,K.blue,.8)+man(8,-3,K.och,.8))+at(118,66,'<g class="pa-y">'+p('M0 -22L14 0L0 22L-14 0z',K.red)+p('M0 -22L14 0H-14z',K.lit)+l('M0 22Q6 52 34 88',K.dk,1)+'</g>')+man(156,158,K.green)+bike(176,17,6,K.blue),[52,36,180,134]],
  atzmaut:['#dbeaf0',()=>cloud(40,16,1.1,3)+cloud(290,24,.8,9)+sea(98,84)+boat(330,112,.7,K.red,1)+p('M-60 182V112Q40 96 130 108Q196 116 210 150L226 182z',K.gr)+p('M130 108Q196 116 210 150L226 182H196Q190 134 130 118z','#d8b987')+tree(26,118,1.2,1)+tree(70,112,1.4,0)+tree(112,114,1.1,2)+l('M150 150h30M156 150v8M174 150v8M150 142h30',K.tr,3)+man(162,150,K.red,.95)+man(172,150,K.blue,.95),[20,66,210,116]],
  reading:['#dce9ee',()=>cloud(40,18,1,4)+cloud(300,30,.8,9)+r(150,86,120,60,'#e6e1d6')+r(150,82,120,5,'#c6bfb1')+r(176,66,64,22,'#d8d2c5')+rep(8,i=>r(158+i*14,94,8,42,'#8c9aa0'))+r(214,8,16,78,'#d9d3c7')+[14,34,54].map(y=>r(214,y,16,10,K.red)).join('')+'<g class="pa-c">'+p('M222 4q8 -10 22 -7q12 -8 22 0q-10 8 -20 5q-12 6 -24 2z','#fff','opacity=".9"')+'</g>'+r(270,108,60,38,'#d8d2c5')+win(276,114,4,2,13,14,8,8,'#8c9aa0')+r(-60,144,520,14,'#e6d3a4')+sea(156,26)+tree(116,146,.9,1)+palm(94,146,40)+walk(150,34,6,K.red,.8),[136,0,204,148]],
  lighthouse:['#dbe9ef',()=>cloud(50,20,1.1,4)+cloud(280,34,.9,9)+p('M-60 158V150H140L160 140H250L280 150H460V158z','#d9c08e')+sea(156,26)+r(160,136,82,8,'#c9c2b3')+p('M182 136L186 34H216L220 136z',K.wh)+[46,74,102].map((y,i)=>p('M'+(185.5-i*.9).toFixed(1)+' '+y+'H'+(216.5+i*.9).toFixed(1)+'v13H'+(185-i*.9).toFixed(1)+'z','#2c2a27')).join('')+r(180,28,42,6,'#4a4742')+r(190,12,22,16,'#cfe3ea')+l('M197 12V28M205 12V28','#4a4742',1.4)+p('M187 12L201 3L215 12z','#4a4742')+'<g class="pa-o">'+p('M212 16L330 -6V44z','#f6d27a','opacity=".45"')+p('M190 16L72 -6V44z','#f6d27a','opacity=".3"')+'</g>'+r(196,120,10,16,'#4a4742')+boat(70,166,.8,K.blue,1)+bush(262,150,.8),[132,0,138,138]],
  /* ---------- sea ---------- */
  gordon:['#d8ebf1',()=>cloud(40,18,1.1,3)+sun(340,34,15)+sea(100,34)+r(-60,96,120,8,'#c9b48a')+r(-60,132,520,50,K.sand)+at(206,146,l('M-26 0V-40M26 0V-40M-26 -4L26 -36M26 -4L-26 -36',K.tr,4)+r(-36,-78,72,40,K.wh)+r(-36,-54,72,6,K.blue)+r(-28,-72,22,14,'#5d7a86')+r(6,-72,22,14,'#5d7a86')+p('M-44 -78L0 -96L44 -78z',K.red)+l('M30 -38L62 0','#7a6248',3.4)+l('M0 -96V-112',K.dk,1.6)+'<g class="pa-f">'+r(0,-112,16,10,K.wh)+'</g>')+[74,120,300,344].map((x,i)=>at(x,164+i%2*6,l('M0 0V-30',K.wh,2.4)+p('M-24 -28Q0 -52 24 -28z',[K.red,K.och,K.blue,K.green][i])+p('M-8 -28Q0 -52 8 -28z',K.wh,'opacity=".8"')+r(-20,-3,22,3,K.wh))).join('')+man(160,172,K.och)+man(262,170,K.red)+c(212,156,2.4,K.ink,'class="pa-t"'),[140,28,136,126]],
  frishman:['#dcebf0',()=>cloud(280,16,1,3)+sea(92,40)+rep(10,i=>l('M'+(150+i*22)+' 96V'+(58+i*7%16),'#8c999d',1.4))+p('M120 100Q240 90 420 98V104H120z','#a59b88')+r(-60,130,520,52,K.sand)+[60,146,232,318].map((x,i)=>at(x,164+i%2*4,l('M-26 0V-26M0 0V-28M26 0V-26',K.tr,3.4)+p('M-40 -24L0 -48L40 -24z','#a58e74')+l('M-40 -24L0 -48L40 -24M0 -48V-24','#7a6248',1.6)+r(-18,-4,24,3,K.wh))).join('')+man(104,174,K.red)+man(278,176,K.blue)+walk(178,38,11,K.och),[180,108,116,70]],
  namal:['#dae9ee',()=>cloud(60,18,1.1,4)+cloud(300,26,.8,10)+r(282,46,9,60,'#d9d3c7')+[50,64,78].map(y=>r(282,y,9,7,K.red)).join('')+r(252,92,70,16,'#ddd7ca')+sea(104,40)+[[-20,'#d8dedd'],[70,'#c8452f']].map(([x,f],i)=>r(x,72,84,66,i?'#efe6d6':'#e6ddca')+p('M'+(x-3)+' 74L'+(x+42)+' 54L'+(x+87)+' 74z',i?'#7c8a90':'#8d9a9e')+r(x+12,96,60,42,'#58656b')+rep(4,k=>r(x+16+k*14,100,10,34,K.lit,'opacity=".55"'))+r(x+8,90,68,6,i?K.blue:K.red)).join('')+p('M-60 182V140Q0 130 50 140T150 140T250 140T350 140T460 138V182z',K.wood)+rep(6,i=>l('M-60 '+(147+i*7)+'Q0 '+(137+i*7)+' 50 '+(147+i*7)+'T150 '+(147+i*7)+'T250 '+(147+i*7)+'T350 '+(147+i*7)+'T460 '+(145+i*7),'#96683a',1.3))+bike(158,16,4,K.red)+walk(168,31,9,K.blue)+back(172,35,20,K.och)+boat(360,122,.8,K.blue,1),[0,48,176,130]],
  pool:['#d9ebf0',()=>[[30,70,40],[78,52,34],[118,64,30],[240,46,44],[292,60,36]].map(([x,y,w],i)=>r(x,y,w,72,['#d9cdb8','#cbbfa9','#e2d7c4','#d3c7b1','#dccfb9'][i])+win(x+5,y+6,Math.floor((w-6)/8),6,8,10,5,6,'#93a2a6')).join('')+rep(9,i=>l('M'+(150+i*9)+' 122V'+(74+i*9%22),'#8c999d',1.3))+r(-60,120,520,14,'#c9a878')+rep(5,i=>at(40+i*78,124,l('M0 0V-20',K.wh,2)+p('M-16 -18L0 -28L16 -18z',K.wh)))+p('M-60 134H460V182H-60z','#4aaed0')+rep(4,i=>l('M-60 '+(143+i*11)+'H460',i%2?K.red:'#fff',2.6,'stroke-dasharray="7 5"'))+T('m',26,6,at(0,150,c(0,0,4.6,K.ink)+l('M-5 1H-24','#d9a27a',5,A)+'<g class="gsw">'+l('M-6 0Q4 -14 16 -2','#d9a27a',3.6,A)+'</g>'+l('M-26 0q-5 -4 -9 0','#fff',2.4,A)))+T('l',34,17,at(0,172,c(0,0,4.6,K.red)+l('M5 1H24','#d9a27a',5,A)+l('M6 0Q-4 -13 -16 -2','#d9a27a',3.6,A)+l('M26 0q5 -4 9 0','#fff',2.4,A)))+at(190,161,c(0,0,4.6,K.ink)+l('M-5 1H-24','#d9a27a',5,A)+l('M-6 0Q4 -14 16 -2','#d9a27a',3.6,A)+l('M-26 0q-5 -4 -9 0','#fff',2.4,A))+l('M330 126V148M342 126V148M330 126q-6 0 -6 8M342 126q-6 0 -6 8','#dfe6e8',3,A),[150,60,150,116]],
  opera:['#dbe9ef',()=>cloud(30,20,1.1,4)+r(330,34,36,124,'#cdd6d8')+win(335,40,4,11,8,10.6,5,6,'#a9b8bd')+plaza()+p('M110 158V26H190V40H206V56H222V72H240V88H262V104H284V120H304V158z',K.wh)+rep(13,i=>{const y=32+i*9.6,w=y<40?72:y<56?88:y<72?104:y<88?122:y<104?144:y<120?166:186;return r(116,+y.toFixed(1),w,4.8,'#7c8c93');})+rep(22,i=>{const x=122+i*8.4,t=x<190?28:x<206?42:x<222?58:x<240?74:x<262?90:x<284?106:122;return l('M'+x.toFixed(1)+' '+t+'V156',K.wh,2.4);})+r(110,150,194,8,'#d9d2c4')+rep(3,i=>at(60+i*140,160,l('M-20 0V-18M20 0V-18',K.wood,3)+p('M-28 -17L0 -31L28 -17z','#c9a878')))+palm(98,160,44)+palm(318,160,50)+walk(173,34,8,K.red)+bike(177,17,4,K.blue),[98,20,214,140]],
  /* ---------- sport ---------- */
  bloom:['#dce9ed',()=>cloud(40,16,1,3)+cloud(300,20,.8,9)+plaza()+p('M40 104Q200 44 360 104L352 118H48z','#c9cfcf')+l('M56 98Q200 18 344 98','#eef1f0',5)+l('M66 100Q200 34 334 100','#eef1f0',3)+rep(13,i=>{const x=80+i*20,k=(x-200)/144,a=98-40*(1-k*k),b=100-33*(1-k*k)*1;return l('M'+x+' '+a.toFixed(0)+'L'+(x+10)+' '+(b+4).toFixed(0)+'L'+(x+20)+' '+(98-40*(1-((x+20-200)/144)**2)).toFixed(0),'#eef1f0',1.8);})+p('M30 112L200 92L370 112L356 146H44z',K.wh)+p('M30 112L112 102L88 146H44z','#e4e4df')+p('M112 102L200 92L176 146H88z','#f3f3ee')+p('M200 92L288 102L262 146H176z','#dfe0db')+p('M288 102L370 112L356 146H262z','#eeeee9')+rep(15,i=>l('M'+(54+i*21)+' 146L'+(60+i*19.8).toFixed(0)+' 158','#b5bab8',3.4))+r(40,144,320,3,'#c5c9c6')+walk(170,30,3,K.blue)+walk(172,30,4.6,K.och)+back(176,34,16,K.red)+man(120,168,K.red)+man(132,169,K.och)+flag(28,158,50)+tree(384,160,.9,0),[24,34,190,126]],
  menora:['#e0e9ec',()=>cloud(280,14,1.1,4)+plaza()+p('M52 158V104H348V158z','#8fa0a6')+rep(20,i=>r(58+i*14.6,110,10,44,K.gl2))+l('M52 126H348M52 142H348','#dfe6e8',1.6)+p('M34 104Q200 82 366 104L352 76Q200 56 48 76z','#d3cabb')+rep(16,i=>{const x=44+i*20.8,b=104-Math.sin((i+.5)/16*Math.PI)*11,t=76-Math.sin((i+.5)/16*Math.PI)*10;return p('M'+x.toFixed(1)+' '+b.toFixed(1)+'L'+(x+4+(200-x)*.04).toFixed(1)+' '+t.toFixed(1)+'h7L'+(x+10).toFixed(1)+' '+b.toFixed(1)+'z','#b3a996');})+p('M48 76Q200 56 352 76L340 70Q200 48 60 70z','#e9e3d6')+r(168,126,64,32,'#4a5358')+rep(4,i=>r(172+i*15,130,11,28,K.lit,'opacity=".75"'))+palm(374,160,50)+walk(170,30,2,K.och)+walk(172,30,3.6,K.blue)+back(176,35,18,K.red)+at(120,170,c(0,-8,8,'#d9772f')+l('M-8 -8H8M0 -16V0M-6 -14Q0 -8 -6 -2M6 -14Q0 -8 6 -2',K.ink,1.1)),[110,46,180,114]],
  drivein:['#dfe8ec',()=>cloud(40,18,1,4)+plaza()+p('M70 158V58L190 44V158z','#4d5b62')+rep(5,i=>l('M'+(90+i*20)+' '+(56-i*2.4).toFixed(1)+'V158','#7f939b',1.8))+rep(4,i=>l('M70 '+(80+i*20)+'L190 '+(70+i*22),'#7f939b',1.8))+p('M190 44L340 62V158H190z','#e7e9e6')+p('M210 70L320 80V122L210 118z','#fbfaf5')+p('M330 61L340 62V158H330z','#5a686e')+rep(4,i=>r(200+i*24,134,16,24,'#5a686e'))+tree(48,160,1,1)+tree(366,160,1,0)+at(150,172,c(0,-8,8,'#d9772f')+l('M-8 -8H8M0 -16V0',K.ink,1.1))+walk(174,32,6,K.red),[66,36,200,126]],
  track:['#dcebe6',()=>cloud(50,18,1.1,3)+rep(9,i=>r(30+i*42,66-(i*13%22),20,50,'#cbd7d6'))+[66,340].map(x=>l('M'+x+' 128V32','#8f999d',4)+r(x-14,18,28,18,'#6d777b')+rep(6,i=>c(x-9+i%3*9,23+Math.floor(i/3)*8,2.8,K.lit))).join('')+p('M100 116L120 78H290L310 116z','#cdc6b6')+rep(5,i=>l('M'+(117-i*3.4)+' '+(84+i*7)+'H'+(293+i*3.4),'#b1a995',1.6))+r(-60,114,520,70,'#8dbb77')+rep(6,i=>r(-60+i*88,114,44,24,'#9cc886'))+p('M-60 182V142Q200 126 460 142V182z','#c8644a')+rep(4,i=>l('M-60 '+(150+i*9)+'Q200 '+(134+i*9)+' 460 '+(150+i*9),'#f6e6da',1.5))+T('m',11,2,at(0,158,l('M-8 0L0 -10L9 -3M0 -10L2 -22',K.ink,3,A)+l('M2 -22L-7 -15M2 -21L11 -16',K.blue,3,A)+c(4,-27,3.8,K.ink)))+T('m',12,4,at(0,172,l('M-8 0L0 -10L9 -3M0 -10L2 -22',K.ink,3,A)+l('M2 -22L-7 -15M2 -21L11 -16',K.red,3,A)+c(4,-27,3.8,K.ink)))+at(196,164,l('M-8 0L0 -10L9 -3M0 -10L2 -22',K.ink,3.4,A)+l('M2 -22L-7 -15M2 -21L11 -16',K.och,3.4,A)+c(4,-28,4.2,K.ink),1.3),[150,84,110,92]],
  football:['#dcebe6',()=>cloud(50,16,1.1,3)+[44,356].map(x=>l('M'+x+' 130V26','#8f999d',4)+r(x-15,12,30,18,'#6d777b')+rep(6,i=>c(x-9+i%3*9,17+Math.floor(i/3)*8,2.8,K.lit))).join('')+p('M74 112L94 66H306L326 112z','#cdd3d3')+rep(6,i=>l('M'+(91-i*3)+' '+(73+i*7)+'H'+(309+i*3),'#fff',2.6,'stroke-dasharray="3.4 3"'))+p('M88 66L104 52H296L312 66z','#8d999c')+r(-60,112,520,70,'#8dbb77')+rep(6,i=>p('M'+(-60+i*88)+' 182L'+(-20+i*74)+' 112H'+(17+i*74)+'L'+(-16+i*88)+' 182z','#9cc886'))+l('M-60 122H460M200 122V182','#fff',2)+'<ellipse cx="200" cy="152" rx="44" ry="14" fill="none" stroke="#fff" stroke-width="2"/>'+man(140,154,K.och)+man(180,168,K.red)+man(252,158,K.och)+man(290,172,K.red)+'<g class="pa-t">'+c(212,160,4,K.wh,'stroke="#121212" stroke-width="1"')+'</g>',[112,54,176,126]],
  /* ---------- learning, prayer, care ---------- */
  tau:['#e4ece6',()=>cloud(40,16,1,4)+cloud(300,24,.8,9)+lawn()+r(108,118,190,40,'#c98d68')+r(108,114,190,5,'#a66c4a')+r(150,128,106,30,'#4a4742')+rep(5,i=>r(156+i*20,131,15,27,'#6d7d84'))+[[112,176],[218,282]].map(([a,b],k)=>{const m=(a+b)/2+(k?2:-2);return p('M'+(a+2)+' 116Q'+(a+4)+' 84 '+(a-14)+' 54H'+(b+14)+'Q'+(b-4)+' 84 '+(b-2)+' 116z','#c1805a')+p('M'+(m+8)+' 54H'+(b+14)+'Q'+(b-4)+' 84 '+(b-2)+' 116H'+(m+6)+'z','#ab6d4a')+e(m,54,(b-a)/2+14,6,'#d79c78')+e(m,54,(b-a)/2+8,3.6,'#8a5438')+rep(4,i=>l('M'+(a-8+i*3)+' '+(68+i*12)+'H'+(b+8-i*3),'#a66c4a',1));}).join('')+tree(60,160,1.35,0)+tree(26,160,1.1,1)+tree(346,160,1.35,2)+tree(382,160,1,0)+walk(172,36,8,K.blue)+man(196,170,K.red)+man(208,171,K.och),[98,44,206,118]],
  expo:['#dce9ee',()=>cloud(230,14,1,5)+plaza()+p('M150 158V92L342 78V158z','#5f8790')+rep(9,i=>l('M'+(168+i*20)+' '+(91-i*1.5).toFixed(1)+'V158','#a7c5cb',1.8))+l('M150 118L342 110M150 138L342 134','#a7c5cb',1.6)+r(300,74,52,84,'#d8d2c4')+p('M44 28L372 70V84L150 96z','#7a8488')+p('M44 28L372 70L352 58L70 24z','#98a2a5')+rep(8,i=>l('M'+(84+i*34)+' '+(33+i*4.4).toFixed(1)+'L'+(156+i*24)+' '+(95-i*1.2).toFixed(1),'#646e72',1.2))+l('M130 158L104 62M130 158L172 80','#eef0ee',5)+man(214,160,K.red)+man(226,160,K.blue)+walk(172,34,7,K.och)+back(176,38,20,K.green)+tree(376,160,.9,0),[40,20,220,142]],
  open:['#e4ecec',()=>cloud(270,18,1,4)+lawn()+r(230,96,140,62,'#e9ddc0')+win(238,104,8,3,16,17,10,9,'#7f9198',7)+r(130,28,86,130,'#efe2c2')+r(164,28,28,130,K.gl2)+rep(12,i=>l('M164 '+(38+i*10)+'H192','#e6eef0',1.6))+l('M178 28V158','#e6eef0',1.6)+win(136,40,2,9,12,12.6,8,6,'#7f9198')+r(214,60,16,98,'#dccdaa')+tree(94,160,1.3,0)+tree(52,160,1.1,1)+tree(300,162,1.1,2)+tree(350,162,1.2,0)+walk(173,36,9,K.blue)+man(150,170,K.red),[118,24,166,138]],
  synag:['#dcebf2',()=>cloud(30,18,1.1,3)+r(190,6,96,96,'#c9d0d1')+win(196,12,9,9,10,10,6,6,'#93a2a8',13)+plaza()+[[48,92],[148,112],[268,92]].map(([x,w],i)=>{const h=i===1?102:84,y=158-h;return arch(x,y,w,h,K.wh)+arch(x+10,y+12,w-20,h-12,'#e6dfcd')+rep(3,k=>arch(x+w/2-20+k*15,y+h-44+(k%2?-4:0),10,26,'#54667a'))+rep(9,k=>c(x+18+(k*31%(w-36)),y+24+(k*17%26),2.2,'#b3a888'))+r(x+w/2-12,146,24,12,'#8a6a44');}).join('')+tree(24,160,1,0)+tree(384,160,1,1)+man(130,168,K.ink)+man(256,168,K.ink)+walk(174,36,14,K.blue),[138,48,126,112]],
  ichilov:['#e2ebee',()=>cloud(20,20,1,3)+street()+r(20,96,120,62,'#d9cfbd')+win(28,104,8,3,14,17,9,9,'#8294a0',7)+r(130,56,190,102,'#cfcabf')+rep(6,i=>r(130,66+i*15,190,9,'#6f9a9c')+rep(12,k=>r(142+k*15,66+i*15,3,9,'#cfcabf')))+r(130,52,190,5,'#aaa497')+p('M196 52L206 38H270L280 52z','#b9b3a6')+e(238,37,50,6.5,'#8f9797')+e(238,35,50,6,'#c5cbca')+l('M230 32v6M246 32v6M230 35h16','#fff',2)+at(238,20,'<g class="pa-b">'+p('M-16 -3q2 -7 12 -7q12 0 14 7q-3 5 -14 5q-10 0 -12 -5z',K.red)+l('M-15 -4L-34 -8M-34 -13v9',K.red,3,A)+l('M-24 -14H24','#4a4742',1.8)+p('M2 -8q6 0 7 5h-7z','#e6f0f4')+'</g>')+r(196,140,52,18,'#59666a')+r(214,142,16,6,K.red)+car(171,13,5,'#fffdf7')+tree(350,160,1.1,0)+tree(380,160,.9,2)+man(180,163,K.wh)+walk(163,32,9,K.blue,.95),[150,0,176,140]],
  dana:['#dfebf2',()=>cloud(280,16,1,5)+plaza()+p('M60 158V74L340 50V158z',K.wh)+rep(3,i=>p('M60 '+(98+i*20)+'L340 '+(82+i*24)+'V'+(91+i*24)+'L60 '+(106+i*20)+'z','#5f7a8a'))+rep(12,i=>l('M'+(82+i*22)+' 72V156','#e6e4dc',2))+at(300,72,rep(7,i=>'<circle transform="rotate('+i*51.4+')" cx="0" cy="-7.5" r="3.4" fill="'+[K.red,K.och,K.lit,K.lf,K.sea,K.blue,'#7b4a86'][i]+'"/>'))+r(180,134,44,24,'#7ba6b6')+palm(48,160,48)+palm(366,160,56)+at(120,170,man(0,0,K.blue)+man(10,0,K.red,.65))+walk(174,37,12,K.och),[170,44,176,116]],
  assuta:['#dfe9ee',()=>cloud(30,18,1,3)+street()+r(60,66,150,92,'#e3e6e5')+rep(4,i=>r(66,74+i*19,138,11,'#7ba6b6')+rep(9,k=>r(80+k*15,74+i*19,2.4,11,'#e3e6e5')))+p('M206 158V44L276 26L340 44V158z','#b0593f')+p('M276 26L340 44V158H276z','#974a33')+rep(6,i=>rep(4,k=>r(214+k*15+(i%2)*4,62+i*15,8,5.4,'#e9d8cd')))+rep(6,i=>rep(3,k=>r(284+k*17+(i%2)*4,62+i*15,9,5.4,'#d9bfb1')))+r(60,140,146,18,'#b0593f')+r(120,142,30,16,'#dfeaee')+tree(30,160,1.2,1)+tree(370,160,1.1,0)+man(110,163,K.wh)+walk(163,33,7,K.blue,.95),[180,22,166,138]],
  /* ---------- stations ---------- */
  stuni:['#dfeaec',()=>cloud(40,18,1.1,4)+r(-60,142,520,40,K.road)+r(60,134,290,10,'#cfc8ba')+rep(7,i=>p('M'+(78+i*36)+' 112Q'+(86+i*36)+' 66 '+(118+i*36)+' 62Q'+(110+i*36)+' 84 '+(114+i*36)+' 112z',i%2?'#9fc0ad':'#b7d2c1'))+l('M74 112H340','#6d8a7c',4)+rep(8,i=>l('M'+(84+i*35)+' 112V134','#6d8a7c',3))+r(96,118,220,16,'#6f8890','opacity=".55"')+l('M-60 150H460M-60 158H460','#55524b',2)+T('m',12,3,at(0,150,r(-150,-22,150,24,'#e8ecee','rx="5"')+r(-150,-6,150,5,'#2d62b3')+rep(9,i=>r(-142+i*15.6,-18,11,8,'#4a5a66'))+p('M-2 -22q18 6 18 22h-18z','#c8452f'))),[60,52,200,96]],
  sthash:['#dce7ec',()=>r(40,4,50,154,'#d5dee0')+rep(18,i=>l('M40 '+(12+i*8)+'q25 -5 50 0','#b7c4c8',2))+r(108,14,46,144,'#c3d2da')+win(112,20,5,15,8.4,8.6,5.4,5.4,'#93aab6')+street()+r(56,122,290,36,'#6f8890')+rep(14,i=>r(62+i*20.4,126,15,32,'#9fc3cf'))+p('M36 118Q110 62 196 96T372 104V116Q286 118 198 110T36 128z','#54606a')+p('M36 118Q110 62 196 96T372 104V108Q286 108 198 100T36 122z','#c99f56')+[120,300].map(x=>l('M'+x+' 158V44M'+x+' 48L'+(x-44)+' 100M'+x+' 48L'+(x+44)+' 100','#e9edee',2.4)).join('')+r(176,126,52,32,'#3f4a50')+man(190,162,K.red)+man(204,162,K.och)+walk(163,29,5,K.blue,.95)+car(180,11,4,K.red,1),[110,38,186,122]],
  sthag:['#dfe8ec',()=>cloud(40,18,1.1,4)+cloud(290,24,.8,9)+street()+p('M84 112Q200 40 316 112z','#7c9298')+p('M96 112Q200 52 304 112z','#a9c4cb')+rep(9,i=>l('M'+(116+i*21)+' '+(106-Math.sin((i+.6)/9.2*Math.PI)*29).toFixed(0)+'V112','#7c9298',2))+p('M40 116Q90 96 140 110V116zM260 110Q310 96 360 116H260z','#8ea3a9')+r(60,114,280,44,'#5f757c')+rep(13,i=>r(66+i*21,120,15,34,'#9fc3cf'))+r(174,116,52,10,'#2d62b3')+r(178,128,44,30,'#3f4a50')+l('M200 78V20',K.co3,2)+man(192,162,K.red)+man(208,162,K.och)+walk(163,30,8,K.ink,.95)+car(180,11,4,K.blue,1),[100,32,200,128]],
  stsav:['#dfe9ed',()=>r(286,8,40,150,'#c9d7dc')+win(291,14,4,14,8.6,9.6,5.4,6,'#a3b7bf')+r(336,30,34,128,'#d4dfe2')+win(340,36,4,12,7.4,9.6,4.6,6,'#a9bcc3')+plaza()+r(180,82,106,76,'#d9dcd9')+rep(4,i=>l('M180 '+(98+i*15)+'H286','#c0c5c2',1))+r(196,92,74,12,'#2d62b3')+r(200,118,60,40,'#53636b')+rep(3,i=>r(204+i*19,122,15,36,'#9fc3cf'))+p('M20 88L196 66V76L20 100z','#e9efee')+rep(11,i=>l('M'+(28+i*16)+' '+(87-i*2).toFixed(0)+'V'+(98-i*2.2).toFixed(0),'#9fb9b4',2))+l('M60 94V158M140 84V158','#eef1f0',6)+man(110,166,K.red)+man(216,164,K.ink)+walk(172,29,3,K.blue)+walk(174,29,4.4,K.och)+back(176,33,14,K.green),[104,60,190,104]],
  /* ---------- bridges ---------- */
  yehudit:['#dbe8ee',()=>r(196,2,30,112,'#c4d3da')+r(236,30,22,84,'#d0dcdf')+r(70,48,24,66,'#d0dcdf')+r(330,24,30,90,'#c8d6da')+r(100,62,30,52,'#dbe4e5')+cloud(20,18,.9,3)+r(-60,112,520,46,'#cfc3a6')+ayalon()+p('M-40 116Q200 100 440 116V124Q200 110 -40 124z','#f7f7f3')+p('M-40 116Q200 100 440 116V119Q200 104 -40 119z','#dfe2df')+l('M-10 118Q190 -26 400 116','#fffdf7',11,A)+l('M-10 121Q190 -20 400 119','#d9dcd9',2.4,A)+l('M36 114Q200 6 360 114','#eceeea',5,A)+rep(11,i=>{const x=52+i*28,u=(x+10)/410,ay=(1-u)*(1-u)*118+2*u*(1-u)*-26+u*u*116;return l('M'+x+' 110L'+(x+14)+' '+(ay+4).toFixed(0)+'L'+(x+28)+' 109','#f4f5f1',3);})+man(140,111,K.red,.75)+man(236,110,K.blue,.75)+T('m',24,8,at(0,111,'<g transform="scale(.75)"><circle cx="-8" cy="-6" r="6" fill="none" stroke="#121212" stroke-width="1.8"/><circle cx="9" cy="-6" r="6" fill="none" stroke="#121212" stroke-width="1.8"/>'+l('M-8 -6L-2 -14H6L9 -6',K.ink,1.8)+l('M-3 -16L2 -26L8 -17',K.green,4.4,A)+c(3.5,-31,3.6,K.ink)+'</g>')),[60,16,250,110]],
  taarucha:['#dfeaea',()=>cloud(40,16,1.1,4)+cloud(280,26,.8,9)+rep(8,i=>c(-10+i*22,132,16,[K.lf,K.lf2,K.lf3][i%3]))+rep(7,i=>c(290+i*22,132,17,[K.lf2,K.lf,K.lf3][i%3]))+river()+l('M50 138Q200 62 350 138','#5c6b74',6)+l('M50 146Q200 106 350 146','#5c6b74',3.4)+rep(14,i=>{const x=72+i*19,u=(x-50)/300,a=138-152*u*(1-u),b=146-80*u*(1-u),u2=u+.032,b2=146-80*u2*(1-u2);return l('M'+x+' '+a.toFixed(0)+'L'+(x+9.5)+' '+b2.toFixed(0),'#5c6b74',1.8);})+l('M50 126Q200 50 350 126','#8a979e',2)+rep(21,i=>{const u=i/20,x=50+300*u,y=138-152*u*(1-u);return l('M'+x.toFixed(0)+' '+y.toFixed(0)+'v-12','#8a979e',1.2);})+man(172,101,K.red,.8)+man(186,99,K.blue,.8)+man(230,101,K.och,.8),[56,60,220,110]],
  expobr:['#dfeae6',()=>cloud(40,14,1.1,3)+cloud(260,22,.9,8)+r(-60,136,520,46,K.gr)+tree(330,146,1.5,0)+tree(366,146,1.2,2)+p('M-20 118Q120 78 260 104T440 170L418 182Q300 128 220 126T-20 130z',K.wood)+l('M-20 122Q120 84 240 114T420 178','#8b6b4b',1.4)+l('M-20 100Q120 58 262 86T444 148','#c9cfd0',2.6)+rep(16,i=>{const x=-10+i*18,y=118-Math.sin((x+20)/330*Math.PI)*24;return l('M'+x+' '+y.toFixed(0)+'v-17','#c9cfd0',1.6);})+rep(6,i=>l('M'+(40+i*40)+' 128V152','#a9a294',4))+man(150,98,K.red,.85)+man(164,98,K.blue,.85)+bush(80,164,1.2)+bush(210,170,1)+rep(6,i=>c(30+i*62,172+i%2*5,2.4,i%2?K.lit:'#fff')),[96,56,150,110]],
  wauchope:['#dbe9ef',()=>cloud(200,16,1.1,4)+r(28,92,60,40,'#e6e1d6')+r(48,26,12,68,'#d9d3c7')+[32,46,60].map(y=>r(48,y,12,8,K.red)).join('')+rep(9,i=>c(120+i*36,128,10+i*3%6,[K.lf,K.lf2][i%2]))+r(-60,130,520,10,K.sand)+sea(138,44)+r(-60,114,520,9,'#e9e6dc')+r(-60,122,520,4,'#a59b88')+l('M-60 100H460','#8a8478',2)+rep(26,i=>l('M'+(-56+i*20)+' 100V114','#8a8478',1.4))+rep(7,i=>p('M'+(4+i*62)+' 126h30l-9 10h-12z','#8d8576')+l('M'+(13+i*62)+' 134V164M'+(25+i*62)+' 134V164','#8d8576',4))+bike(114,17,3,K.red)+walk(114,33,12,K.blue,.95)+back(114,38,21,K.och,.95),[130,84,130,86]],
  wishing:['#e2ece6',()=>cloud(250,14,1,5)+sea(92,20)+p('M-60 182V112Q90 96 200 112T460 108V182z',K.gr)+rep(6,i=>c(24+i*70,116,15,[K.lf,K.lf2,K.lf3][i%3]))+palm(84,118,58)+palm(312,118,64)+palm(344,120,48)+p('M20 150Q200 112 380 150V160Q200 124 20 160z','#a5774a')+rep(17,i=>{const u=i/16,x=20+360*u,y=150-76*u*(1-u);return l('M'+x.toFixed(0)+' '+y.toFixed(0)+'v10','#83592f',1.6);})+l('M20 126Q200 88 380 126','#8a5f35',7,A)+rep(7,i=>{const u=(i+.5)/7,x=20+360*u,y=150-76*u*(1-u);return l('M'+x.toFixed(0)+' '+(y+2).toFixed(0)+'V'+(y-26).toFixed(0),'#8a5f35',5)+(i<6?r((x+18).toFixed(0),(y-30).toFixed(0),16,9,'#b58a3a','rx="2"'):'');})+man(186,130,K.red)+man(200,130,K.blue),[116,78,150,96]],
  clorebr:['#dbeaf0',()=>cloud(40,16,1.1,4)+sea(96,28)+rep(7,i=>palm(20+i*62,120,30+i*7%16,.9))+r(-60,118,520,10,K.gr)+p('M-60 182V140H60L96 152L150 176H250L304 152L340 140H460V182z','#b8ab92')+rep(12,i=>c(110+i*16,170+i%3*4,7+i%2*3,'#9f937c'))+p('M40 138Q200 104 360 138V146Q200 114 40 146z','#2f77c0')+l('M40 118Q72 92 104 108T168 98T232 94T296 106T360 118','#4b93d8',5)+rep(27,i=>{const x=46+i*12,u=(x-40)/320,y=138-68*u*(1-u);return l('M'+x+' '+y.toFixed(0)+'V'+(y-23+Math.sin(i*.9)*4).toFixed(0),'#4b93d8',2.4);})+man(150,117,K.red,.85)+man(238,118,K.och,.85),[60,72,220,104]],
  azrbridge:['#dbe7ec',()=>r(296,0,56,130,'#d9e1e3')+win(301,6,6,13,8.4,9.2,5.6,5.6,'#9fb0b7',17)+r(40,20,48,110,'#c6d4da')+win(45,26,5,11,8.4,9.4,5.4,5.6,'#97abb5')+cloud(150,14,1,4)+r(-60,126,520,32,'#cbbf9f')+ayalon()+r(-60,122,520,8,'#eceeea')+r(-60,129,520,3,'#aab2b2')+l('M60 122Q200 -14 340 122','#66737a',7)+rep(11,i=>{const u=(i+1.5)/13,x=60+280*u,y=122-272*u*(1-u);return l('M'+x.toFixed(0)+' '+y.toFixed(0)+'V122','#e9edee',1.6)+l('M'+(x-5).toFixed(0)+' '+(y-3).toFixed(0)+'h14','#a4afb3',2.4);})+l('M-60 108H460','#aab2b2',2)+rep(26,i=>l('M'+(-56+i*20)+' 108V122','#aab2b2',1.2))+walk(122,26,3,K.red,.9)+walk(122,26,5,K.och,.9)+back(122,30,14,K.blue,.9)+man(206,122,K.green,.9),[66,40,230,122]],
  bursa:['#dfe8ea',()=>r(250,4,44,120,'#c9d6da')+win(255,10,5,12,8,9.4,5,5.8,'#a3b4bb')+r(306,34,34,90,'#d6dfe0')+cloud(40,16,1,3)+r(-60,122,520,36,'#cbbf9f')+ayalon()+p('M-60 72Q-52 58 -40 58H440Q452 58 460 72V112Q452 122 440 122H-40Q-52 122 -60 112z','#e9ebe7')+rep(22,i=>l('M'+(-46+i*23)+' 58Q'+(-56+i*23)+' 90 '+(-46+i*23)+' 122','#bfc5c1',2.6))+r(-60,82,520,13,'#6f8890')+rep(22,i=>l('M'+(-46+i*23)+' 82v13','#e9ebe7',2.6))+rep(5,i=>c(30+i*84,88,4,K.ink)+r(26+i*84,91,8,4,[K.red,K.blue,K.och,K.green,K.red][i]))+r(96,122,12,36,'#b9b3a6')+r(292,122,12,36,'#b9b3a6'),[120,46,130,112]],
  brriver:['#dfeaea',()=>cloud(50,16,1.1,4)+cloud(290,24,.8,9)+rep(20,i=>c(-10+i*22,128,15+i*5%7,[K.lf,K.lf2,K.lf3][i%3]))+river()+r(30,124,340,8,'#c9c2b3')+r(30,131,340,3,'#a49d90')+l('M30 110H370M30 117H370','#7c8a90',1.8)+rep(18,i=>l('M'+(30+i*20)+' 110V124','#7c8a90',1.6))+[110,290].map(x=>r(x-5,134,10,26,'#a49d90')).join('')+man(168,124,K.red,.95)+man(182,124,K.blue,.95)+walk(124,34,9,K.och,.95),[100,78,200,96]],
  brroad:['#e1e9ec',()=>[[20,60,44],[70,40,38],[300,52,42],[348,34,40]].map(([x,y,w])=>r(x,y,w,100,'#cfd9da')+win(x+5,y+7,Math.floor((w-6)/8),7,8,11,5,6,'#aebcc0')).join('')+cloud(160,16,1.1,4)+r(-60,136,520,22,'#d8cdb6')+ayalon()+r(-60,96,520,8,'#c9c2b3')+r(-60,103,520,3,'#a49d90')+l('M-60 82H460M-60 89H460','#7c8a90',1.8)+rep(27,i=>l('M'+(-58+i*20)+' 82V96','#7c8a90',1.6))+[84,316].map(x=>r(x-6,106,12,52,'#a49d90')).join('')+man(176,96,K.red,.95)+man(190,96,K.blue,.95)+walk(96,31,7,K.och,.95)+back(96,36,18,K.green,.95),[66,62,260,104]]
  };
  /* which drawing belongs to which card. Names are the layers' own */
  const DN={'נמל יפו':'port','יפו העתיקה':'jaffa','מגדל השעון ביפו':'clock','שוק הפשפשים':'flea','שוק הכרמל':'carmel','מדרחוב נחלת בנימין':'nahalat','נווה צדק ומרכז סוזן דלל':'dallal','מתחם התחנה':'hatachana','שרונה':'sarona','נמל תל אביב':'namal','כיכר רבין':'rabin','כיכר דיזנגוף':'dizengoff','דיזנגוף סנטר':'dcenter','היכל התרבות וכיכר הבימה':'habima','מוזיאון תל אביב לאמנות':'amir','מוזיאון ארץ ישראל':'muza','אנו – מוזיאון העם היהודי':'anu','היכל העצמאות':'indep','כיכר ביאליק':'bialik','פארק הירקון – גני יהושע':'yarkon','חוף גורדון':'gordon','חוף פרישמן':'frishman','מרכז עזריאלי':'azrieli','גני התערוכה':'expo','אוניברסיטת תל אביב':'tau','שוק התקווה':'hatikva','פארק דרום':'begin','גן מאיר':'meir','אצטדיון בלומפילד':'bloom','היכל מנורה מבטחים':'menora'};
  const PN={'בית חולים איכילוב מגדל האישפוז':'ichilov','מיון איכילוב':'ichilov','בנין השיקום איכילוב':'ichilov','בית חולים דנה לילדים':'dana','בית חולים אסותא':'assuta','הסינמטק':'cinema','בית כנסת רקנטי':'synag','בריכת גורדון':'pool','מגדל האופרה':'opera','אולם נוגה - תאטרון גשר':'noga','מסגד חסן בק':'hassan','אצטדיון בני יהודה':'football','אצטדיון הדר יוסף':'track','האוניברסיטה הפתוחה':'open','קניון רמת אביב':'ramat','מגדלור שפך הירקון':'lighthouse','היכל הספורט העירוני':'drivein','קניון TLV':'tlvmall','כנסיית פטרוס הקדוש':'church'};
  const GN={'פארק הירקון':'yarkon','פארק צ׳ארלס קלור':'clore','העצמאות':'atzmaut','גני יפו העתיקה':'jaffa','פארק דרום':'begin','מאיר':'meir','כיכר צינה דיזנגוף':'dizengoff','פארק חופי רידינג':'reading','מתחם שרונה פעוטות':'sarona','המסילה':'nevemes'};
  const SN={'רכבת ישראל · האוניברסיטה':'stuni','רכבת ישראל · דרך השלום':'sthash','רכבת ישראל · דרך ההגנה':'sthag','רכבת ישראל · סבידור מרכז':'stsav'};
  const WN={'גשר יהודית (יצחק נבון)':'yehudit','גשר התערוכה':'taarucha','גשר גני התערוכה':'expobr','גשר ווקופ':'wauchope','גשר המשאלות':'wishing','גשר צ׳ארלס קלור':'clorebr','גשר עזריאלי – תחנת השלום':'azrbridge','גשר תחנת סבידור מרכז – הבורסה':'bursa'};
  const inWater=(x,y)=>{for(const L of [BL.water,BL.sea])if(L)for(let k=0;k<L.n;k++)if(inRing(L.xy.subarray(L.st[k],L.st[k+1]),x,y))return true;return false;};
  /* a bridge that has no drawing of its own is drawn by what is under it */
  function way(i){const q=WAYS.D,k=q.k[i];if(WN[q.n[i]])return WN[q.n[i]];if(k!==2&&k!==3)return '';const L=WAYS.L;for(let j=L.st[i];j<L.st[i+1];j+=2)if(inWater(L.xy[j],L.xy[j+1]))return 'brriver';const m=WAYS.mid(i);if(inWater(m[0],m[1]))return 'brriver';return nearestEdgeAt(m[0],m[1],16)>=0?'brroad':'';}
  function of(o){if(!o)return '';const t=o.t,i=o.i;let k='';if(t==='dest')k=DEST[i]&&DN[DEST[i].n];else if(t==='place')k=PLACES[i]&&PN[PLACES[i].n];else if(t==='garden')k=GARDENS[i]&&(GARDENS[i].muza?'muza':GN[GARDENS[i].n]);else if(t==='station')k=SN[P.rail_future.n[i]];else if(t==='way')k=way(i);return D[k]?k:'';}
  /* the clock of the tower keeps the hour of Tel Aviv */
  function hands(){const t=new Date();let h=t.getHours(),m=t.getMinutes();try{const q=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Jerusalem',hour:'2-digit',minute:'2-digit',hour12:false}).format(t).split(':');h=+q[0];m=+q[1];}catch(x){}return '<path transform="rotate('+((h%12)*30+m/2)+' 200 52)" d="M200 53V45.4" stroke="#121212" stroke-width="2.2" stroke-linecap="round"/><path transform="rotate('+m*6+' 200 52)" d="M200 53.6V42.4" stroke="#121212" stroke-width="1.4" stroke-linecap="round"/>'+c(200,52,1.6,K.ink);}
  const body=k=>{const s=D[k][1]();return k==='clock'?s.replace('<g data-clock></g>',hands()):s;};
  const html=k=>'<span class="cg pa" aria-hidden="true" style="--g:'+D[k][0]+'"><svg viewBox="0 0 400 180" preserveAspectRatio="xMidYMax slice">'+body(k)+'</svg></span>';
  /* the same drawing, close on its subject, still */
  const mark=k=>{const[x,y,w,h]=D[k][2];return '<svg class="pa-k" viewBox="'+x+' '+y+' '+w+' '+h+'" style="aspect-ratio:'+(w/h).toFixed(3)+'" aria-hidden="true"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+D[k][0]+'"/>'+body(k)+'</svg>';};
  return{D,of,html,mark,tint:k=>D[k][0],keys:()=>Object.keys(D),names:{DN,PN,GN,SN,WN}};})();
/* art: end */
/* grounds: begin */
/* What stands behind a chapter, the head of a card or the detail of one criterion. A claim's list shows it as a street scene from the
   side (scene, in ARG); here the same subject is told in another way each time: leaves hang from the top, an awning rolls, rings
   spread from the noise, rails run at the reader, a rider goes down a lane as the page is read. The tint is the one of the scene in
   the list, so a chapter keeps its colour. At rest things drift; a press (rush) runs the same motion fast and lets it settle */
const GROUND=(()=>{
  const P=(d,a)=>'<path d="'+d+'" '+(a||'')+'/>',R=(x,y,w,h,a)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" '+(a||'')+'/>',C=(x,y,r,a)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" '+(a||'')+'/>';
  const rep=(n,f)=>{let s='';for(let i=0;i<n;i++)s+=f(i);return s;},dl=v=>'--d:-'+v.toFixed(2)+'s';
  const svg=(h,g,c)=>'<svg class="'+(c||'')+'" viewBox="0 0 400 '+h+'" preserveAspectRatio="xMinYMin slice" style="height:'+h+'px">'+g+'</svg>';
  const carTop=(c,x,y)=>'<g transform="translate('+x+' '+y+')"><rect x="-10" y="-19" width="20" height="38" rx="6" fill="'+c+'"/><rect x="-7.5" y="-9" width="15" height="7" rx="2" fill="#e6f0f4"/><rect x="-7.5" y="10" width="15" height="4.5" rx="1.6" fill="#e6f0f4"/></g>';
  const walkTop=c=>'<ellipse class="gl" cx="-2" cy="-4.6" rx="4.6" ry="2.3" fill="#121212"/><ellipse class="gl b" cx="-2" cy="4.6" rx="4.6" ry="2.3" fill="#121212"/><ellipse rx="4.6" ry="8" fill="'+c+'"/><circle r="3.8" fill="#121212"/>';
  /* layout of the text around it: top = below a band, side = beside a drawing on the left, foot = above a band, full = over a pale ground */
  const G={
    canopy:['top',62,()=>svg(200,rep(4,i=>'<ellipse class="gdp" style="'+dl(i*3.7)+'" cx="'+(60+i*96)+'" cy="'+(96+i%2*44)+'" rx="46" ry="24" fill="#fff" opacity=".5"/>')+rep(6,i=>'<g class="gfall" style="--t:'+(11+i*1.7)+'s;'+dl(i*2.9)+'">'+P('M0 0q7-7 14 0q-7 7-14 0z','fill="'+['#7fb572','#5f9657','#b9cf6a'][i%3]+'"')+'</g>'))+svg(62,rep(20,i=>'<g class="gsw" style="'+dl(i*.61)+'"><ellipse cx="'+(i*22-8)+'" cy="'+(6+i*7%11)+'" rx="24" ry="'+(16+i*5%9)+'" fill="'+['#6fa563','#7fb572','#5f9657','#8fc181'][i%4]+'"/></g>'))],
    sunny:['side',112,()=>svg(200,'<g transform="translate(62 62)">'+rep(3,i=>'<circle class="gheat" style="'+dl(i*2)+'" r="56" fill="none" stroke="#f0b03c" stroke-width="3"/>')+'<g class="gspin">'+rep(12,i=>'<path transform="rotate('+i*30+')" d="M0 -30V-40" stroke="#e89a2e" stroke-width="3" stroke-linecap="round"/>')+'</g>'+C(0,0,23,'fill="#f0b03c"')+'</g>')],
    awning:['top',56,()=>svg(56,'<g class="gaw">'+rep(17,i=>{const c=i%2?'#fffaf0':['#c8452f','#2f7d5b','#33689c','#d08a2c'][0];return P('M'+i*24+' 0h24v24a12 12 0 0 1-24 0z','fill="'+c+'"');})+R(0,0,400,5,'fill="#9d3424"')+'</g>')],
    windows:['top',78,()=>svg(78,R(0,0,400,70,'fill="#bdb5d1"')+rep(60,i=>{const x=8+i%20*20,y=8+Math.floor(i/20)*21,on=i*7%5<2;return R(x,y,11,14,'fill="'+(on?'#f0c75e':'#efeaf7')+'"'+(on?' class="gwin" style="'+dl(i*.83%6)+'"':''))+(i*11%17===0?C(x+5.5,y+9,3,'fill="#121212"')+R(x+2,y+11.4,7,2.6,'fill="#121212"'):'');})+R(0,70,400,3,'fill="#8d82ab"'))],
    rings:['full',0,()=>svg(300,rep(6,i=>'<circle class="gring" style="'+dl(i)+'" cx="24" cy="30" r="330" fill="none" stroke="#d0644c" stroke-width="7"/>')+C(24,30,9,'fill="#121212"'))],
    birds:['full',0,()=>svg(120,rep(2,i=>'<g class="gfly" style="--t:'+(70+i*22)+'s;'+dl(20+i*44)+'"><path transform="translate(0 '+(26+i*30)+')" d="M0 16h64a12 12 0 0 0-8-20a18 18 0 0 0-32-4a14 14 0 0 0-22 10a8 8 0 0 0-2 14z" fill="#fff" opacity=".8"/></g>')+rep(5,i=>'<g class="gfly" style="--t:'+(24+i*3)+'s;'+dl(3+i*5.3)+'"><g transform="translate(0 '+(14+i*13%40)+')"><path class="gwing" style="'+dl(i*.2)+'" d="M-9 -4Q-4 -5 0 0Q4 -5 9 -4" fill="none" stroke="#44423d" stroke-width="2" stroke-linecap="round"/></g></g>'))],
    zebra:['top',66,()=>svg(54,R(0,0,400,54,'fill="#b8b3a9"')+rep(15,i=>R(i*28-6,5,15,44,'fill="#fff"'))+'<g class="gwalk" style="--t:19s;'+dl(5)+'"><g transform="translate(0 18)">'+walkTop('#c8452f')+'</g></g><g class="gwalk" style="--t:26s;'+dl(16)+'"><g transform="translate(0 37)">'+walkTop('#33689c')+'</g></g>')],
    jam:['top',82,()=>svg(72,'<g class="gbus"><g class="gjam">'+[0,1].map(k=>'<g transform="translate('+k*520+' 0)">'+R(-52,0,508,62,'fill="#2f7d5b" rx="10"')+R(-52,50,508,5,'fill="#f0c75e"')+rep(7,i=>R(-38+i*68,8,56,34,'fill="#dcebf0" rx="5"')+(i%3===2?'':'<g class="gbob" style="'+dl(i*.7)+'">'+C(-22+i*68,24,6,'fill="#121212"')+P('M'+(-33+i*68)+' 42a11 11 0 0 1 22 0z','fill="'+['#c8452f','#33689c','#d08a2c'][i%3]+'"')+'</g>'))+'</g>').join('')+'</g></g>'+R(0,68,400,4,'fill="#9c988f"'))],
    rails:['side',128,()=>svg(200,'<g transform="translate(66 0)">'+rep(7,i=>'<path class="gtie" style="'+dl(i*.5)+'" d="M-66 112H66" stroke="#8d7b66" stroke-width="9"/>')+P('M-3 6L-52 118M3 6L52 118','stroke="#55524b" stroke-width="3" fill="none"')+'<g class="gtram"><rect x="-13" y="-12" width="26" height="24" rx="6" fill="#c8452f"/><rect x="-9" y="-8" width="18" height="10" rx="2" fill="#e6f0f4"/><circle cx="-7" cy="7" r="2" fill="#f0c75e"/><circle cx="7" cy="7" r="2" fill="#f0c75e"/></g></g>')],
    path:['full',0,()=>'<svg class="gpath"><path class="gp-a" fill="none" stroke="#b5dec7" stroke-width="22"/><path class="gp-b" fill="none" stroke="#fff" stroke-width="1.6" stroke-dasharray="9 9"/></svg><i class="grider"><svg viewBox="-16 -10 32 20" width="32" height="20"><path d="M-13 0H13" stroke="#121212" stroke-width="2.4" stroke-linecap="round"/><path d="M6 -6V6" stroke="#121212" stroke-width="1.8" stroke-linecap="round"/><ellipse rx="4" ry="6.6" fill="#c8452f"/><circle r="3.4" fill="#121212"/></svg></i>'],
    links:['full',0,()=>'<svg class="gpath"><path class="gp-a" fill="none" stroke="#c9dca6" stroke-width="20" stroke-dasharray="74 42"/><path class="gp-c" fill="none" stroke="#e8a45a" stroke-width="20" stroke-dasharray="42 74" stroke-dashoffset="-74"/></svg><i class="grider"><svg viewBox="-16 -10 32 20" width="32" height="20"><path d="M-13 0H13" stroke="#121212" stroke-width="2.4" stroke-linecap="round"/><path d="M6 -6V6" stroke="#121212" stroke-width="1.8" stroke-linecap="round"/><ellipse rx="4" ry="6.6" fill="#33689c"/><circle r="3.4" fill="#121212"/></svg></i>'],
    bays:['top',72,()=>svg(62,R(0,0,400,60,'fill="#b3afa6"')+rep(13,i=>P('M'+(i*32+2)+' 0V50','stroke="#fff" stroke-width="2"'))+rep(12,i=>i%5===3?'':'<g class="gcar'+(i%4===1?' go':'')+'" style="--i:'+i+';'+dl(i*2.3)+'">'+carTop(['#c8452f','#f2efe6','#33689c','#77746c','#d08a2c'][i%5],i*32+18,26)+'</g>'))],
    grass:['foot',46,()=>svg(200,rep(2,i=>'<g class="gflut" style="--t:'+(17+i*8)+'s;'+dl(4+i*9)+'"><g transform="translate(0 '+(60+i*58)+')"><g class="gwing2">'+P('M0 0C-9 -12 -14 -2 0 2C14 -2 9 -12 0 0','fill="'+['#d08a2c','#c8452f'][i]+'"')+'</g></g></g>'))+'<svg class="gfoot" viewBox="0 0 400 46" preserveAspectRatio="xMinYMax slice" style="height:46px">'+rep(46,i=>'<path class="gbl" style="'+dl(4-i*.085)+'" d="M'+(i*9-4)+' 46q'+(i%2?3:-2)+' -'+(20+i*7%16)+' '+(i%3?6:-4)+' -'+(26+i*7%18)+'" fill="none" stroke="'+['#7fb572','#5f9657','#8fc181'][i%3]+'" stroke-width="4" stroke-linecap="round"/>')+'</svg>'],
    trails:['top',58,()=>svg(52,rep(11,i=>{const r=i%2;return '<path class="gtr'+(r?' r':'')+'" style="--t:'+(3.4+i*1.9%4).toFixed(1)+'s;'+dl(i*1.37)+'" d="M0 '+(5+i*4.4)+'h'+(70+i*37%90)+'" stroke="'+(r?'#d9705c':'#e7a93f')+'" stroke-width="2.6" stroke-linecap="round"/>';}))],
    dial:['side',118,()=>svg(200,'<g transform="translate(60 64)">'+C(0,0,46,'fill="#fff"')+P('M0 0V-46A46 46 0 0 1 39.8 -23z','fill="#cfe3bd"')+rep(12,i=>'<path transform="rotate('+i*30+')" d="M0 -44V-'+(i%3?39:35)+'" stroke="#121212" stroke-width="'+(i%3?1.4:2.4)+'"/>')+'<path class="ghand" style="--t:14s" d="M0 7V-36" stroke="#121212" stroke-width="2.6" stroke-linecap="round"/><path class="ghand" style="--t:168s" d="M0 5V-22" stroke="#121212" stroke-width="4" stroke-linecap="round"/>'+C(0,0,4,'fill="#121212"')+'</g>')],
    venn:['side',134,()=>svg(200,'<g class="gven a">'+C(50,48,34,'fill="#8fc181" opacity=".75"')+'</g><g class="gven b">'+C(88,48,34,'fill="#f0b98a" opacity=".75"')+'</g><g class="gven c">'+C(69,80,34,'fill="#9dc0dd" opacity=".75"')+'</g>')],
    blue:['side',92,()=>'<span class="ggrid"></span>'+svg(200,'<path class="gdraw" pathLength="1" d="M14 100V54L48 32L82 54V100H14M34 100V74H56V100M22 62H30M66 62H74M48 32V20M40 20H56" fill="none" stroke="#c98a3a" stroke-width="2.2" stroke-linejoin="round"/>')],
    apart:['top',74,()=>{const f=(c,s)=>R(0,0,92,66,'fill="'+c+'"')+rep(12,i=>R(10+i%4*20,9+Math.floor(i/4)*19,9,11,'fill="'+(i*5%7<2?'#f0c75e':'#eef3f4')+'"'));return svg(70,'<g class="gapt l">'+f('#a9b7bb')+'</g><g class="gapt r"><g transform="translate(308 0)">'+f('#b8c4c7')+'</g></g>'+R(0,66,400,4,'fill="#b8b3a9"')+P('M112 40H288M122 32L112 40L122 48M278 32L288 40L278 48','stroke="#121212" stroke-width="1.8" fill="none"'));}],
    split:['full',0,()=>'<span class="gsplit"></span>'],
    gauge:['side',122,()=>svg(200,'<g transform="translate(60 72)"><path d="M-46 0A46 46 0 0 1 46 0" fill="none" stroke="#b9d3de" stroke-width="12"/><path d="M-46 0A46 46 0 0 1 -23 -39.8" fill="none" stroke="#d9705c" stroke-width="12"/>'+rep(7,i=>'<path transform="rotate('+(i*30-90)+')" d="M0 -53V-59" stroke="#121212" stroke-width="1.6"/>')+'<g class="gneed"><path d="M0 6V-40" stroke="#121212" stroke-width="3" stroke-linecap="round"/></g>'+C(0,0,5,'fill="#121212"')+'</g>')],
    steps:['top',46,()=>svg(44,rep(16,i=>'<ellipse class="gst" style="--d:'+(i*.34-6).toFixed(2)+'s" cx="'+(386-i*25)+'" cy="'+((i%2?14:27)+Math.sin(i*.55)*5).toFixed(1)+'" rx="7" ry="3.8" fill="#b89f7e"/>'))]};
  const MAP={whole:'venn',bus:'jam',lost:'jam',freq:'rails',rail:'rails',net:'path',links:'links',shadeb:'canopy',sun:'sunny',dens:'windows',gap:'split',peer:'split',grid:'split',speed:'gauge',lots:'bays',cost:'bays',wall:'trails',cars:'trails',cross:'zebra',life:'awning',shops:'awning',wide:'apart',needs:'dial',calm:'birds',reach:'steps',short:'steps',open:'blue',next:'blue',size:'grass',green:'grass',fix:'blue'};
  const SPARE=['steps','birds','split','windows','dial','apart','grass','links'];
  const kind=(k,s)=>k==='shade'?(s<0?'sunny':'canopy'):k==='noise'?(s>0?'birds':'rings'):k==='bike'?(s>0?'path':'links'):k==='shops'&&s<0||k==='life'&&s<=0?'windows':MAP[k]||'steps';
  /* every chapter of one card gets a ground of its own */
  const pick=()=>{const used=new Set();return (k,s)=>{let g=kind(k,s);if(used.has(g))g=SPARE.find(q=>!used.has(q))||g;used.add(g);return g;};};
  const html=(g,t)=>'<span class="cg g-'+g+'" aria-hidden="true"'+(t?' style="--g:'+t+'"':'')+'>'+G[g][2]()+'</span>';
  const cls=g=>'gl-'+G[g][0],pad=g=>G[g][1];
  /* a lane that winds down the chapter, in its own pixels, and a rider that goes along it as the chapter is read */
  function lay(el){const w=el.clientWidth,h=el.clientHeight,s=el.querySelector('.gpath');if(!s||!w||!h)return;const L=26,Q=w-20,m=h*.52,d='M'+(w*.3).toFixed(0)+' -14C'+(w*.3).toFixed(0)+' 40 '+L+' 34 '+L+' 96S'+Q+' '+(m*.7).toFixed(0)+' '+Q+' '+m.toFixed(0)+'S'+(w*.4).toFixed(0)+' '+(h*.84).toFixed(0)+' '+(w*.34).toFixed(0)+' '+(h+16);s.setAttribute('viewBox','0 0 '+w+' '+h);s.style.height=h+'px';s.querySelectorAll('path').forEach(p=>p.setAttribute('d',d));const r=el.querySelector('.grider');if(r)r.style.offsetPath='path("'+d+'")';}
  /* the same motion, run fast and let go: up to nine times the speed and back within a second */
  function rush(el,ms){if(!el||calmUI())return;ms=ms||1000;el.classList.remove('rush');void el.offsetWidth;el.classList.add('rush');clearTimeout(el._ru);el._ru=setTimeout(()=>el.classList.remove('rush'),ms);
    if(!el.getAnimations)return;const A=el.getAnimations({subtree:true}).filter(a=>{try{return a.effect.getTiming().iterations===Infinity;}catch(e){return false;}}),t0=performance.now();if(!A.length)return;
    const st=()=>{const u=Math.min(1,(performance.now()-t0)/ms),k=1+8*Math.sin(Math.PI*Math.sqrt(u));for(const a of A)a.playbackRate=u<1?k:1;if(u<1)setTimeout(st,50);};st();}
  /* heads of cards, by what the card is about */
  const HEAD={station:['rails','#e4ecf5'],stop:['jam','#fbe9df'],garden:['grass','#dff0e4'],place:['steps','#f4e9dc'],gate:['zebra','#e6e9ee'],xcand:['zebra','#e6e9ee'],lot:['bays','#e7e6e2'],ahz:['bays','#e7e6e2'],fix:['blue','#f8e8d0'],cand:['jam','#fbe9df'],bcand:['links','#eef4d6'],nbcand:['links','#eef4d6'],pbike:['path','#dff1ea'],fbike:['path','#dff1ea'],bnet:['path','#dff1ea'],bnw:['path','#dff1ea'],wnet:['steps','#f4e9dc'],wnw:['canopy','#dcefd3'],nwcand:['steps','#f4e9dc'],gchain:['steps','#f4e9dc'],constr:['blue','#f8e8d0'],permits:['blue','#f8e8d0'],taba:['blue','#f8e8d0'],point:['dial','#e8f0da']};
  const DHEAD=[[/park|garden|green/,'grass','#dff0e4'],[/beach|sea|port/,'birds','#e3eef0'],[/shop|market|mall/,'awning','#fbf0d9'],[/rail|station|bus/,'rails','#e4ecf5'],[/hosp|clinic|health/,'dial','#e8f0da'],[/uni|school|office|work/,'windows','#e8e4f1'],[/cult|museum|theat/,'venn','#f4e9dc']];
  /* the head of a card arrives in a rush and settles */
  function head(card){const ch=card.querySelector('.ch'),t=S.ent&&S.ent.t;if(!ch||!t||ch.querySelector('.cg'))return;
    /* a known place has a picture of its own, and its mark goes with the title */
    const A=ART.of(S.ent);if(A){ch.classList.add('gh','lv','gl-top','gl-art');ch.dataset.art=A;ch.style.setProperty('--g',ART.tint(A));ch.insertAdjacentHTML('afterbegin',ART.html(A));if(NAV.gk!==navKey()){NAV.gk=navKey();rush(ch);}ch.addEventListener('click',e=>{if(!e.target.closest('button,a'))rush(ch);});return;}
    let q=HEAD[t];if(t==='dest'){const c=String(DCAT[S.ent.i]||''),o=DHEAD.find(d=>d[0].test(c));q=o?[o[1],o[2]]:['steps','#f4e9dc'];}if(!q)return;
    ch.classList.add('gh','lv',cls(q[0]));ch.style.setProperty('--pt',pad(q[0])+'px');ch.style.setProperty('--g',q[1]);ch.insertAdjacentHTML('afterbegin',html(q[0],q[1]));lay(ch.firstElementChild);if(NAV.gk!==navKey()){NAV.gk=navKey();rush(ch);}ch.addEventListener('click',e=>{if(!e.target.closest('button,a'))rush(ch);});}
  /* the detail of one criterion */
  const CKG={dest:'dial',cross:'zebra',front:'awning',shade:'canopy',noise:'rings',wid:'apart',xing:'zebra',lot:'bays',path:'path',street:'trails',net:'links',comf:'canopy',freq:'jam',acc:'steps',speed:'gauge',pri:'jam',rapid:'rails'};
  const TINT={venn:'#e9f3df',jam:'#fbe9df',rails:'#e4ecf5',path:'#dff1ea',links:'#eef4d6',canopy:'#dcefd3',sunny:'#fdeccb',windows:'#e8e4f1',split:'#f2ead9',gauge:'#dcebf3',bays:'#e7e6e2',trails:'#efe0dc',zebra:'#e6e9ee',rings:'#f7dfd6',birds:'#e3eef0',awning:'#fbf0d9',apart:'#e2e8ea',dial:'#e8f0da',steps:'#f4e9dc',blue:'#f8e8d0',grass:'#dff0e4'};
  function detail(el,k){const g=CKG[k];if(!g||el.querySelector('.cg'))return;el.classList.add('gd','lv');for(const c of [...el.classList])if(/^gl-/.test(c))el.classList.remove(c);el.classList.add(cls(g));el.style.setProperty('--pt',pad(g)+'px');el.style.setProperty('--g',TINT[g]);el.insertAdjacentHTML('afterbegin',html(g,TINT[g]));lay(el.firstElementChild);rush(el);}
  /* the skyline of a neighbourhood, or of the whole city, drawn from its figures: taller where it is denser, trees by the shade on its
     sidewalks, shop fronts by the businesses, cars by the loud streets. Three depths pass at three speeds */
  function skyline(o){const cl=(v,a,b)=>Math.max(a,Math.min(b,v)),rnd=(()=>{let s=o.seed||7;return ()=>{s=(s*16807)%2147483647;return s/2147483647;};})();
    const H=cl(14+o.dens/26000*42,12,56),nt=Math.round(cl(o.shade/8,0,10)),ns=Math.round(cl(o.act/9,0,8)),nc=Math.round(cl(o.loud/16,0,6));
    const far=()=>{let g='',x=0;while(x<800){const w=26+rnd()*30,h=H*.75+rnd()*H*.5;g+=R(x.toFixed(0),(74-h).toFixed(0),(w+1).toFixed(0),h.toFixed(0),'fill="#cfd8d6"');x+=w+(o.dens<5000?26*rnd():4*rnd());}return g;};
    const near=()=>{let g='',x=6;const it=[];while(x<770){const w=30+rnd()*24;it.push([x,w]);x+=w+(o.dens<5000?36:9)+rnd()*12;}
      it.forEach(([x,w],i)=>{const h=Math.max(12,H*(.65+rnd()*.6)),c=['#dfae8e','#ecc9a3','#e3c3a0','#d9b7a0','#efe6d6'][i%5];g+=R(x.toFixed(0),(76-h).toFixed(0),w.toFixed(0),h.toFixed(0),'fill="'+c+'"');for(let y=76-h+5;y<62;y+=10)for(let q=5;q<w-6;q+=10)g+=R((x+q).toFixed(0),y.toFixed(0),4.5,5.5,'fill="'+(rnd()<.22?'#f0c75e':'#fffaf0')+'"');if(i%Math.max(1,Math.round(it.length/Math.max(1,ns*2)))===0&&ns)g+=R((x-1).toFixed(0),63,(w+2).toFixed(0),5,'fill="'+['#c8452f','#2f7d5b','#33689c'][i%3]+'"');});return g;};
    const front=()=>{let g='';const n=nt*2;for(let i=0;i<n;i++){const x=(i+.5)*800/n+(rnd()-.5)*18;g+='<g transform="translate('+x.toFixed(0)+' 80)"><path d="M0 0V-13" stroke="#7a6248" stroke-width="2.6"/><circle cy="-19" r="9" fill="#6fa563"/><circle cx="-6" cy="-15" r="6" fill="#7fb572"/><circle cx="6" cy="-15" r="6" fill="#5f9657"/></g>';}return g;};
    const cars=rep(nc,i=>'<g class="gcr" style="--t:'+(9+i*1.6)+'s;'+dl(i*3.1)+'"><rect y="78" width="22" height="7" rx="3" fill="'+['#c8452f','#33689c','#121212','#f2efe6'][i%4]+'"/><path d="M4 78l3-5h9l3 5z" fill="#e6f0f4"/></g>');
    const L=(c,g)=>'<svg class="'+c+'" viewBox="0 0 800 88" preserveAspectRatio="xMinYMax slice">'+g+'</svg>',f=far(),n=near(),t=front();
    return '<div class="gsky lv" role="img" aria-label="קו הרקיע, מצויר מהנתונים" data-tip="קו הרקיע מצויר מהנתונים: בניינים גבוהים יותר במקום צפוף יותר, עצים לפי הצל על המדרכות, סוככים לפי מספר העסקים ומכוניות לפי הרחובות הרועשים. לחצו לעבור ברחוב"><span class="gsl a">'+L('',f)+L('',f)+'</span><span class="gsl b">'+L('',n)+L('',n)+'</span>'+(o.sea?'<span class="gsea"></span>':'')+'<span class="gsl c">'+L('',t)+L('',t)+'</span><svg class="gsc" viewBox="0 0 400 88" preserveAspectRatio="xMinYMax slice">'+R(0,80,400,8,'fill="#b8b3a9"')+cars+'</svg></div>';}
  return{pick,html,cls,pad,lay,rush,head,detail,skyline,kind,TINT,G};})();
/* grounds: end */
/* arg: begin */
/* arg (docs/ARCHITECTURE.md, "Arguments"): long texts told as arguments. A card opens with a list of short claims drawn as a zebra
   crossing; a press on one shows it on the map (streets draw themselves in, traffic and people move along them) and scrolls the card
   to its paragraph, which has its own drawing. The same part serves the neighbourhood, the street and the whole city.
   Every claim is chosen and worded from the atlas's own figures; research that backs a claim is quoted with its source (RSC). */
const REDUCE=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false};
const calmUI=()=>!!REDUCE.matches;
/* what the research says, each checked against its source on 23.12.2026 (docs/RESEARCH.md) */
const RSC={
  love:['בסקר של מינהל התכנון, מחצית מ-2,808 המשיבים הזכירו **עצים וצל** כשתיארו רחוב אהוב. חניה: פחות מ-2%.','מינהל התכנון, "הרחובות הטובים", 2026','https://www.ice.co.il/research/news/article/1129358'],
  shade:['בתל אביב נספרו 5,263 הולכי רגל בשמש של קיץ. כשהיה צל כמו שמש, **יותר מ-70% הלכו בצל**.','Buildings and Cities, 2025','https://reference-global.com/article/10.5334/bc.574'],
  front:['ליד חזית פעילה יש **פי שבעה** יותר עצירות ופעילות מאשר ליד קיר אטום.','יאן גל, The City at Eye Level','https://thecityateyelevel.com/stories/close-encounters-with-buildings/'],
  glass:['מ-588 קטעי רחוב שנספרו בניו יורק עלה שהקשר לכמות ההולכים חזק במיוחד בחזיתות: **חלונות, חנויות, רצף של בניינים**.','יואינג ואחרים, TRB','https://trid.trb.org/view/1241107'],
  traffic:['בבריסטול, מי שגרים ברחוב עם 21,000 כלי רכב ביום הכירו בממוצע **חבר אחד** ברחוב. ברחוב עם 140 כלי רכב: חמישה.','הארט ופארקהרסט, 2011','https://uwe-repository.worktribe.com/preview/968900/WTPP_Hart_ParkhurstJan2011prepub.pdf'],
  blocks:['ברחובות האהובים שנותחו בישראל יש צומת **כל 90 מ׳**, ורובם צרים מ-20 מ׳.','מינהל התכנון, "הרחובות הטובים", 2026','https://www.ice.co.il/research/news/article/1129358']};
const ARG=(()=>{
  /* the tree, bus and bicycle symbols of the street illustration, for drawings outside it */
  document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true">'+ILL_DEFS+'</svg>');
  const K=HP.kit,NH=HOODS.length
  const pc=v=>Math.round(v)+'%',cap=(v,a,b)=>Math.max(a,Math.min(b,v));
  const and=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' ו'+a[a.length-1];
  const le=n=>(/^[א-ת]/.test(n)?'ל':'ל-')+n
  const hash=s=>{let h=7;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h);};
  const pick=(seed,a)=>a[seed%a.length],inSt=n=>(/^ה[^ ]/.test(n)&&!/^(הרב|האלוף)/.test(n)?'ברחוב ':'ב')+n;
  const rich=s=>mlHTML(s).replace(/\*\*([\s\S]+?)\*\*/g,'<b>$1</b>');
  
  /* ---------- the three conditions: shaded, alive, calm ---------- */
  const C3=[{k:'shade',l:'מוצל',w:'צל',t:e=>SH[e]>=50,tip:'לפחות חצי מהמדרכה בצל עצים'},{k:'life',l:'חי',w:'עסקים',t:e=>NACT[E[2*e]]+NACT[E[2*e+1]]>=12,tip:'6 עסקים פתוחים או יותר במרחק של עד 100 מ׳'},{k:'calm',l:'שקט',w:'שקט',t:e=>ENDB[e]<=60,tip:'עד 60 dB על המדרכה ביום'}];
  const n3=e=>(C3[0].t(e)?1:0)+(C3[1].t(e)?1:0)+(C3[2].t(e)?1:0),whole=e=>n3(e)===3;
  function c3(ed){let n=0,all=0;const s=[0,0,0],m=[0,0,0],E_=[[],[],[]],edAll=[],edM=[[],[],[]];
    for(const e of ed){const w=EW[e],q=[C3[0].t(e),C3[1].t(e),C3[2].t(e)],c=q[0]+q[1]+q[2];n+=w;for(let k=0;k<3;k++)if(q[k]){s[k]+=w;E_[k].push(e);}
      if(c===3){all+=w;edAll.push(e);}else if(c===2){const k=q.indexOf(false);m[k]+=w;edM[k].push(e);}}
    n=n||1;return{n,s:s.map(v=>v/n),all:all/n,km:all/1000,m:m.map(v=>v/n),ed:E_,edAll,edM};}
  let C3C=null;const c3city=()=>C3C||(C3C=c3(CITY.all));

  /* ---------- the claim on the map ---------- */
  /* lines of edges joined into runs, so that things can move along them */
  function chains(ed,min,max){const adj=new Map(),add=(a,e)=>{let l=adj.get(a);if(!l)adj.set(a,l=[]);l.push(e);};for(const e of ed){add(E[2*e],e);add(E[2*e+1],e);}
    const used=new Set(),out=[];const walk=(n,e)=>{const p=[n];while(e!=null&&!used.has(e)){used.add(e);const m=E[2*e]===p[p.length-1]?E[2*e+1]:E[2*e];const a=NXY[2*p[p.length-1]],b=NXY[2*p[p.length-1]+1],dx=NXY[2*m]-a,dy=NXY[2*m+1]-b;p.push(m);let bst=null,bc=0.2;for(const f of adj.get(m)||[]){if(used.has(f))continue;const q=E[2*f]===m?E[2*f+1]:E[2*f],ex=NXY[2*q]-NXY[2*m],ey=NXY[2*q+1]-NXY[2*m+1],c=(dx*ex+dy*ey)/((Math.hypot(dx,dy)*Math.hypot(ex,ey))||1);if(c>bc){bc=c;bst=f;}}e=bst;}return p;};
    const st=[...adj.keys()].filter(n=>adj.get(n).length===1).concat([...adj.keys()]);
    for(const n of st)for(const e of adj.get(n)){if(used.has(e))continue;const p=walk(n,e);const xy=new Float32Array(2*p.length),cum=new Float32Array(p.length);p.forEach((q,i)=>{xy[2*i]=NXY[2*q];xy[2*i+1]=NXY[2*q+1];if(i)cum[i]=cum[i-1]+Math.hypot(xy[2*i]-xy[2*i-2],xy[2*i+1]-xy[2*i-1]);});const len=cum[p.length-1];if(len>=(min||90))out.push({xy,cum,len});}
    return out.sort((a,b)=>b.len-a.len).slice(0,max||14);}
  const edBB=ed=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const e of ed){x0=Math.min(x0,EMX[e]);x1=Math.max(x1,EMX[e]);y0=Math.min(y0,EMY[e]);y1=Math.max(y1,EMY[e]);}return x1>x0?[x0,y0,x1,y1]:null;};
  /* spec → a scene ready to draw. layers: {ed, col | by, w, ms, delay}; flow: {ed, kind, gap, v}; rings: {x,y,r,lab}; labels: {x,y,t} */
  function build(sp){const L=(sp.layers||[]).filter(l=>l.ed&&l.ed.length).map(l=>{const ed=Array.from(l.ed);let ox=0,oy=0;if(l.from){ox=l.from[0];oy=l.from[1];}else{for(const e of ed){ox+=EMX[e];oy+=EMY[e];}ox/=ed.length;oy/=ed.length;}
        let mx=1;const d=new Map();for(const e of ed){const v=Math.hypot(EMX[e]-ox,EMY[e]-oy);d.set(e,v);if(v>mx)mx=v;}
        const g=new Map();for(const e of ed){const c=l.by?l.by(e):l.col||'#121212';if(!g.has(c))g.set(c,[]);g.get(c).push(e);}
        return{w:l.w||1,ms:l.ms||800,delay:l.delay||0,g:[...g.entries()].map(([c,a])=>{a.sort((p,q)=>d.get(p)-d.get(q));return{c,ed:a,k:a.map(e=>d.get(e)/mx)};})};});
    const run=xy=>{const n=xy.length/2,cum=new Float32Array(n);for(let i=1;i<n;i++)cum[i]=cum[i-1]+Math.hypot(xy[2*i]-xy[2*i-2],xy[2*i+1]-xy[2*i-1]);return{xy,cum,len:cum[n-1]};};
    const F=(sp.flow||[]).filter(f=>f.xy?f.xy.length>3:f.ed&&f.ed.length).map(f=>({...f,ln:f.xy?[run(f.xy)]:chains(f.ed,f.min,f.max)})).filter(f=>f.ln.length);
    const Q=(sp.lines||[]).filter(l=>l.xy&&l.xy.length>3).map(l=>({...run(l.xy),col:l.col||'#121212',w:l.w||1,ms:l.ms||900,delay:l.delay||0,dash:l.dash}));
    return{L,F,Q,rings:sp.rings||[],labels:sp.labels||[],bb:sp.bb||null,ed:sp.fitEd||null,t0:null,wash:sp.wash==null?0.78:sp.wash};}
  const ease=t=>1-Math.pow(1-t,3),back=t=>{const c=1.9;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2);};
  function show(sp,fly){if(!sp){clear();return;}const A=build(sp);A.ent=S.ent;A.hood=S.selHood;S.mlHi=null;S.arg=A;A.leg=sp.leg||null;A.s0=0;dirty=true;updateLegend();updateHint();
    if(fly!==false){const b=A.bb||edBB((A.ed||[].concat(...A.L.map(l=>[].concat(...l.g.map(g=>g.ed))))));if(b){const p=b===FIT?0:Math.max(70,0.12*Math.max(b[2]-b[0],b[3]-b[1])),f=fitBB([b[0]-p,b[1]-p,b[2]+p,b[3]+p],26);flyTo(f.cx,f.cy,Math.min(f.s,2.2),850);}}}
  function clear(){if(S.arg){S.arg=null;dirty=true;updateLegend();updateHint();}}
  const live=()=>{const A=S.arg;if(!A)return null;if(A.ent!==S.ent||A.hood!==S.selHood||(S.origin&&!(A.ent&&A.ent.t==='point'))||!!A.story!==!!(S.story&&$('#panel').dataset.tab==='story')){S.arg=null;setTimeout(()=>{updateLegend();updateHint();},0);return null;}return A;};
  function washA(){const A=S.arg;if(!A)return 0.72;const T=A.t0==null?0:performance.now()-A.t0;return calmUI()?A.wash:A.wash*Math.min(1,T/320);}
  function glyph(c,k,x,y,a,i,T){c.save();c.translate(x,y);
    if(k==='walk'){const b=Math.sin(T/110+i*2)*0.5;c.beginPath();c.arc(0,b,4.1,0,7);c.fillStyle='#121212';c.fill();c.beginPath();c.arc(0,b,2.7,0,7);c.fillStyle='#fff';c.fill();}
    else{c.rotate(a);const w=k==='bus'?15:k==='tram'?22:k==='bike'?8:8.5,h=k==='bus'?6:k==='tram'?6:k==='bike'?2.6:4.8;const inv=k==='car'||k==='bike';c.fillStyle=inv?'#121212':'#fff';c.fillRect(-w/2-1.2,-h/2-1.2,w+2.4,h+2.4);c.fillStyle=inv?'#fff':'#121212';c.fillRect(-w/2,-h/2,w,h);if(k==='car'||k==='bus'){c.fillStyle=inv?'rgba(18,18,18,.7)':'rgba(255,255,255,.75)';c.fillRect(w/2-3,-h/2+1,1.4,h-2);}if(k==='bike'){c.beginPath();c.arc(0,0,2.4,0,7);c.fillStyle='#121212';c.fill();}}
    c.restore();}
  function draw(c){const A=live();if(!A)return;const now=performance.now();if(A.t0==null)A.t0=now;const T=calmUI()?1e7:now-A.t0;let more=T<330;
    if(S.selHood>=0){c.beginPath();hoodPath(c,HOODS[S.selHood]);c.strokeStyle='rgba(18,18,18,.55)';c.lineWidth=1.6;c.stroke();}
    const base=cap(V.s*8,2.6,8.5);
    for(const l of A.L){const p=ease(cap((T-l.delay)/l.ms,0,1));if(p<1)more=true;if(p<=0)continue;const lw=base*l.w;
      for(const pass of[0,1])for(const g of l.g){let n=g.ed.length;if(p<1){n=0;while(n<g.ed.length&&g.k[n]<=p)n++;}if(!n)continue;c.beginPath();for(let i=0;i<n;i++){const e=g.ed[i],a=E[2*e],b=E[2*e+1];c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));}c.strokeStyle=pass?g.c:'#fff';c.lineWidth=pass?lw:lw+3;c.stroke();}}
    for(const l of A.Q){const p=ease(cap((T-l.delay)/l.ms,0,1));if(p<1)more=true;if(p<=0)continue;const to=l.len*p,lw=base*l.w;for(const pass of[0,1]){c.beginPath();c.moveTo(sx(l.xy[0]),sy(l.xy[1]));for(let i=1;i<l.cum.length;i++){if(l.cum[i]<=to)c.lineTo(sx(l.xy[2*i]),sy(l.xy[2*i+1]));else{const u=(to-l.cum[i-1])/((l.cum[i]-l.cum[i-1])||1);c.lineTo(sx(l.xy[2*i-2]+(l.xy[2*i]-l.xy[2*i-2])*u),sy(l.xy[2*i-1]+(l.xy[2*i+1]-l.xy[2*i-1])*u));break;}}if(l.dash)c.setLineDash([lw*1.6,lw*1.8]);c.strokeStyle=pass?l.col:'#fff';c.lineWidth=pass?lw:lw+3;c.stroke();c.setLineDash([]);}}
    A.rings.forEach((r,i)=>{const t=cap((T-(r.delay||250)-i*45)/420,0,1);if(t<1)more=true;if(t<=0)return;const x=sx(r.x),y=sy(r.y),R=Math.max(5,(r.r||12)*V.s)*Math.max(0,back(t));c.beginPath();c.arc(x,y,R,0,7);c.fillStyle=r.fill||'rgba(18,18,18,.12)';c.fill();c.lineWidth=2;c.strokeStyle=r.col||'#121212';c.stroke();});
    if(A.F.length&&!calmUI()){more=true;for(const f of A.F){const v=(f.v||46)/V.s,gap=(f.gap||60)/V.s,al=cap((T-450)/400,0,1);if(!al)continue;c.globalAlpha=al;
      f.ln.forEach((L,li)=>{const n=Math.max(1,Math.min(26,Math.floor(L.len/gap)));for(let i=0;i<n;i++){const dir=(i+li)%2&&f.two!==false?-1:1;let s=((i+0.37*li)/n*L.len+T/1000*v*(0.85+0.3*((i*7)%5)/5))%L.len;if(dir<0)s=L.len-s;let a=0,b=L.cum.length-1;while(b-a>1){const m=(a+b)>>1;if(L.cum[m]<=s)a=m;else b=m;}
        const u=(s-L.cum[a])/((L.cum[b]-L.cum[a])||1),x0=L.xy[2*a],y0=L.xy[2*a+1],x1=L.xy[2*b],y1=L.xy[2*b+1],px=sx(x0+(x1-x0)*u),py=sy(y0+(y1-y0)*u);if(px<-20||py<-20||px>W+20||py>H+20)continue;const an=Math.atan2(-(y1-y0)*dir,(x1-x0)*dir),o=f.kind==='walk'?0:base*0.24;glyph(c,f.kind||'car',px-Math.sin(an)*o,py+Math.cos(an)*o,an,i,T);}});c.globalAlpha=1;}}
    const la=cap((T-500)/300,0,1);if(A.labels.length){if(la<1)more=true;c.globalAlpha=la;c.font='700 14px '+SANS();c.textAlign='center';c.textBaseline='middle';const put=[];for(const q of A.labels){const x=sx(q.x),y=sy(q.y)-(q.dy==null?14:q.dy),w=c.measureText(q.t).width+10;if(put.some(o=>Math.abs(o[0]-x)<(o[2]+w)/2&&Math.abs(o[1]-y)<19))continue;put.push([x,y,w]);c.fillStyle=q.inv?'#121212':'#fff';c.fillRect(x-w/2,y-10,w,20);if(!q.inv){c.strokeStyle='#121212';c.lineWidth=1;c.strokeRect(x-w/2,y-10,w,20);}c.fillStyle=q.inv?'#fff':'#121212';c.fillText(q.t,x,y+1);}c.globalAlpha=1;}
    if(more)dirty=true;}

  /* ---------- drawings inside a paragraph ---------- */
  const bar=(w,col,cls)=>'<span class="ab '+(cls||'')+'"><i style="--w:'+cap(w,0,100).toFixed(1)+'%;background:'+(col||'#121212')+'"></i></span>';
  const IC={shade:'<path d="M12 21v-7M12 3.5c3.6 0 6 2.4 6 5.4s-2.4 5.3-6 5.3-6-2.3-6-5.3 2.4-5.4 6-5.4z"/>',life:'<path d="M4 9.5 5.5 5h13L20 9.5M5 9.5V19h14V9.5M4 9.5c0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0 0 3 4 3 4 0M10 19v-5h4v5"/>',calm:'<path d="M5 10v4h3l4 3.5v-11L8 10zM16 9.5l4 5M20 9.5l-4 5"/>',all:'<path d="M5 12.5l4.5 4.5L19 7"/>'};
  const svgI=k=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+IC[k]+'</svg>';
  const V_={
    three:(c,ref)=>'<div class="v3">'+C3.map((q,i)=>'<button type="button" data-set="'+i+'" data-tip="'+esc(q.tip+'. לחצו לראות על המפה')+'">'+svgI(q.k)+'<span>'+q.l+'</span>'+bar(c.s[i]*100,'#77746c')+'<b class="num">'+pc(c.s[i]*100)+'</b></button>').join('')+'<button type="button" class="all" data-set="all" data-tip="הרחובות שעומדים בשלושת התנאים יחד">'+svgI('all')+'<span>הכול יחד</span>'+bar(c.all*100,colRG(0.95))+'<b class="num" data-n="'+Math.round(c.all*100)+'">'+pc(c.all*100)+'</b></button></div>'+(ref!=null?'<p class="v-n">בכל העיר: '+pc(ref*100)+'</p>':''),
    trees:(p,ref,rl)=>{const n=20,k=Math.round(p/100*n);let s='';for(let i=0;i<n;i++)s+=i<k?'<svg class="tr" style="--i:'+i+'" viewBox="-12 -12 24 24"><use href="#tr'+(i%3)+'" x="-12" y="-12" width="24" height="24"/></svg>':'<i class="sun" style="--i:'+i+'"></i>';
      return '<div class="v-tr" role="img" aria-label="'+pc(p)+' מהמדרכות בצל">'+s+'</div><p class="v-n"><b class="num" data-n="'+Math.round(p)+'">'+pc(p)+'</b> בצל'+(ref!=null?' · '+(rl||'בכל העיר')+' '+pc(ref):'')+'</p>';},
    wave:(db,top,tn)=>{const col=colRG(cap(1-(db-52)/24,0,1)),A_=cap((db-45)/32,0.08,1);let s='';for(let i=0;i<44;i++){const q=0.35+0.65*Math.abs(Math.sin(i*1.7)*Math.cos(i*0.61));s+='<i style="--h:'+(q*A_*100).toFixed(0)+'%;--d:'+((i*37)%90)*-10+'ms"></i>';}
      return '<div class="v-wv" style="--c:'+col+'" role="img" aria-label="'+Math.round(db)+' dB">'+s+'</div><p class="v-n"><b class="num">'+LRI(Math.round(db)+' dB')+'</b> על המדרכה · סף המטרד '+LRI('55')+(top?' · '+esc(tn)+' '+LRI(Math.round(top)+' dB'):'')+'</p>';},
    wall:(o)=>{const W0=312,H0=126,n=Math.min(o.n,12),ry=46,rh=34;let g='';const hs=(y,up,sd)=>{let x=4,s='';let i=0;while(x<W0-14){const w=16+((sd*7+i*13)%17),h=12+((sd*5+i*11)%14);s+='<rect x="'+x+'" y="'+(up?y-h:y)+'" width="'+w+'" height="'+h+'" fill="'+TOK.ill.bld+'" stroke="'+TOK.ill.bldEdge+'"/>';x+=w+3;i++;}return s;};
      g+=hs(ry-6,true,3)+hs(ry+rh+6,false,5)+'<rect x="0" y="'+ry+'" width="'+W0+'" height="'+rh+'" fill="'+TOK.ill.road+'"/><path d="M0 '+(ry+rh/2)+'H'+W0+'" stroke="#fff" stroke-dasharray="9 8" stroke-width="1.4"/>';
      const cars=cap(Math.round((o.veh||8000)/3500),2,12);for(let i=0;i<cars;i++){const d=i%2;g+='<g class="car'+(d?' r':'')+'" style="--d:'+(-(i*9.7)%14).toFixed(1)+'s;--t:'+(6.5+(i*3)%4)+'s"><rect x="0" y="'+(d?ry+rh-13:ry+5)+'" width="15" height="8" rx="2.4" fill="'+['#121212','#fff','#77746c','#d9d5cb','#fff'][i%5]+'"/></g>';}
      for(let i=0;i<n;i++){const x=(i+0.5)/n*W0;for(let k=0;k<4;k++)g+='<rect x="'+(x-6)+'" y="'+(ry+3+k*8)+'" width="12" height="4.4" fill="#fff"/>';}
      const tx=(t,y)=>'<text x="'+W0/2+'" y="'+y+'" text-anchor="middle" font-size="12" font-weight="700" fill="#121212" stroke="#fff" stroke-width="4" paint-order="stroke" style="direction:rtl">'+esc(t)+'</text>';
      return '<svg class="v-s" viewBox="0 0 '+W0+' '+H0+'" role="img" aria-label="'+esc(o.a+' ו'+o.b+', ובאמצע '+o.road)+'">'+g+tx(o.a,14)+tx(o.b,H0-5)+'</svg>';},
    pitches:(a)=>{const n=a/PITCH,m=Math.min(12,Math.ceil(n));let s='';for(let i=0;i<m;i++){const f=Math.min(1,n-i);let r='';for(let y=0;y<4;y++)for(let x=0;x<9;x++){if((x*4+y)/36>=f)continue;r+='<rect x="'+(3+x*6.2)+'" y="'+(3.5+y*8.6)+'" width="4.2" height="6.6" rx="1.2" fill="'+['#8d8a84','#c9c4ba','#77746c'][(x+y*2)%3]+'"/>';}s+='<svg viewBox="0 0 60 38" style="--i:'+i+'"><rect x=".6" y=".6" width="58.8" height="36.8" fill="#eef2e6" stroke="#a9b89a"/><path d="M30 .6V37.4M.6 11h7v16h-7M59.4 11h-7v16h7" fill="none" stroke="#a9b89a"/><circle cx="30" cy="19" r="5.5" fill="none" stroke="#a9b89a"/>'+r+'</svg>';}
      return '<div class="v-pt">'+s+'</div><p class="v-n"><b class="num">'+(n<10?n.toFixed(1):Math.round(n))+'</b> מגרשי כדורגל'+(n>12?' (מצוירים 12)':'')+'</p>';},
    squares:(a,b,la,lb)=>{const mx=Math.max(a,b,2.2),k=96/Math.sqrt(mx),q=(v,l,x,cl)=>{const s=Math.max(3,Math.sqrt(v)*k);return '<g transform="translate('+x+' 104)"><rect class="gr" x="'+(-s/2).toFixed(1)+'" y="'+(-s).toFixed(1)+'" width="'+s.toFixed(1)+'" height="'+s.toFixed(1)+'" fill="'+cl+'"/>'+'<g transform="translate('+(s/2+14).toFixed(1)+' 0)"><circle cy="'+(-1.62*k).toFixed(1)+'" r="'+(0.12*k).toFixed(1)+'" fill="#121212"/><path d="M0 '+(-1.45*k).toFixed(1)+'V'+(-0.75*k).toFixed(1)+'M0 '+(-0.8*k).toFixed(1)+'L'+(-0.16*k).toFixed(1)+' 0M0 '+(-0.8*k).toFixed(1)+'L'+(0.16*k).toFixed(1)+' 0" stroke="#121212" stroke-width="'+Math.max(1.6,0.13*k).toFixed(1)+'" stroke-linecap="round"/></g><text y="16" text-anchor="middle" font-size="12" fill="#44423d" style="direction:rtl">'+esc(l)+'</text></g>';};
      return '<svg class="v-s" viewBox="0 0 312 126" role="img" aria-label="שטח ירוק לתושב, מצויר לפי קנה מידה">'+q(a,la,226,'#8fbf78')+q(b,lb,84,'#cfe3c3')+'<path d="M8 112H304" stroke="#121212" stroke-width="1" opacity=".25"/></svg>';},
    crowd:(a,b,la,lb)=>{const one=(v,x,l,s)=>{let g='';const n=Math.round(v/1000),q=Math.ceil(Math.sqrt(n*1.0)),st=88/Math.max(1,q);for(let i=0;i<n;i++){const u=i%q,w=(i/q)|0;g+='<circle class="pp" style="--i:'+i+'" cx="'+(x+6+u*st+st/2+((i*7)%5-2)*0.5).toFixed(1)+'" cy="'+(6+w*st+st/2+((i*5)%5-2)*0.5).toFixed(1)+'" r="'+cap(st*0.32,1.8,5).toFixed(1)+'" fill="'+s+'"/>';}return '<rect x="'+x+'" y="2" width="100" height="98" fill="none" stroke="#dad7cf"/>'+g+'<text x="'+(x+50)+'" y="116" text-anchor="middle" font-size="12" fill="#44423d" style="direction:rtl">'+esc(l)+'</text>';};
      return '<svg class="v-s" viewBox="0 0 312 122" role="img" aria-label="צפיפות: כל נקודה אלף תושבים לקמ״ר">'+one(a,182,la,'#121212')+one(b,30,lb,'#a8a49a')+'</svg><p class="v-n">כל נקודה: 1,000 תושבים לקמ״ר</p>';},
    carsper:(r)=>{const n=Math.min(30,Math.max(1,Math.round(r)));let s='<svg class="me" viewBox="0 0 14 30"><circle cx="7" cy="4.4" r="3.8"/><path d="M7 9.5v10M7 19l-3.4 10M7 19l3.4 10M2 13.5h10"/></svg>';for(let i=0;i<n;i++)s+='<i class="cr1" style="--i:'+i+'"></i>';return '<div class="v-cp" role="img" aria-label="תושב אחד מול '+n+' מכוניות">'+s+'</div>';},
    bars:(rows,mx,fmt_)=>{mx=mx||Math.max(...rows.map(r=>r.v),1e-6);return '<div class="v-br">'+rows.map((r,i)=>'<div style="--i:'+i+'"><span>'+(r.l.indexOf('\u2063')>=0?rich(r.l):esc(r.l))+'</span>'+bar(r.v/mx*100,r.c||'#121212')+'<b class="num">'+(fmt_?fmt_(r.v):Math.round(r.v))+'</b></div>').join('')+'</div>';},
    ruler:(needs)=>{const W0=312,mx=20,X=v=>W0-14-Math.min(mx,v)/mx*(W0-34);let g='<path d="M'+X(0)+' 58H'+X(20)+'" stroke="#121212" stroke-width="1.6"/>';for(const t of[0,5,10,15,20])g+='<path d="M'+X(t)+' 54v8" stroke="#121212"/><text x="'+X(t)+'" y="76" text-anchor="middle" font-size="12" fill="#77746c" class="num">'+t+'</text>';
      g+='<path d="M'+X(10)+' 8V58" stroke="#121212" stroke-dasharray="2 3" opacity=".5"/>';const ly=[];needs.slice().sort((a,b)=>a[1]-b[1]).forEach(([k,v],i)=>{const x=X(v);let r=0;while(ly[r]!=null&&Math.abs(ly[r]-x)<14)r++;ly[r]=x;g+='<circle class="nd" style="--i:'+i+'" cx="'+x.toFixed(1)+'" cy="'+(47-r*13)+'" r="5" fill="'+(v>10?colRG(0.12):'#121212')+'" data-tip="'+esc(CAT[k].label+': '+fmtMin(v))+'"/>';});
      const f=needs.slice().sort((a,b)=>b[1]-a[1])[0];g+='<text x="'+cap(X(f[1]),50,W0-50).toFixed(1)+'" y="-6" text-anchor="middle" font-size="12" font-weight="700" fill="#121212" style="direction:rtl">'+esc(CAT[f[0]].label)+'</text>';
      return '<svg class="v-s" viewBox="0 -18 '+W0+' 100" role="img" aria-label="דקות הליכה לשבעת הצרכים היומיים">'+g+'</svg><p class="v-n">דקות הליכה מהבית לכל אחד משבעת הצרכים היומיים</p>';},
    gap:(o)=>'<svg class="v-s" viewBox="0 0 312 66" role="img" aria-label="שביל אופניים שנקטע"><rect y="22" width="312" height="22" fill="'+TOK.ill.road+'"/><rect x="196" y="22" width="116" height="22" fill="'+TOK.ill.bike+'"/><rect y="22" width="104" height="22" fill="'+TOK.ill.bike+'"/><path d="M200 33H312M0 33H100" stroke="#fff" stroke-dasharray="8 7"/><g class="bkr"><svg x="270" y="25" width="26" height="16" viewBox="0 0 16 10"><use href="#bk"/></svg></g><path d="M108 14H192M108 10v8M192 10v8" stroke="#121212"/><text x="150" y="9" text-anchor="middle" font-size="12" font-weight="700" style="direction:rtl">'+esc(o.t)+'</text><text x="150" y="60" text-anchor="middle" font-size="12" fill="#44423d" style="direction:rtl">'+esc(o.n)+'</text></svg>',
    move:(a,b,la,lb,u)=>'<div class="v-mv"><div><span>'+la+'</span>'+bar(a,'#a8a49a')+'<b class="num">'+Math.round(a)+(u||'')+'</b></div><div class="to"><span>'+lb+'</span>'+bar(b,b>=a?colRG(0.95):colRG(0.1))+'<b class="num" data-n="'+Math.round(b)+'">'+Math.round(b)+(u||'')+'</b></div></div>'};
  /* the street network itself, 600 × 600 m around a point, with the middle neighbourhood beside it: block size needs no words */
  V_.net=(p,q,lp,lq)=>{const one=(c,x,l,col)=>{let d='';const R=300,S_=132,k=S_/(2*R);for(let e=0;e<M;e++){if(Math.abs(EMX[e]-c[0])>R+40||Math.abs(EMY[e]-c[1])>R+40)continue;const a=E[2*e],b=E[2*e+1];d+='M'+((NXY[2*a]-c[0]+R)*k).toFixed(1)+' '+((R-NXY[2*a+1]+c[1])*k).toFixed(1)+'L'+((NXY[2*b]-c[0]+R)*k).toFixed(1)+' '+((R-NXY[2*b+1]+c[1])*k).toFixed(1);}
      return '<svg x="'+x+'" y="0" width="'+S_+'" height="'+S_+'" viewBox="0 0 '+S_+' '+S_+'"><rect width="'+S_+'" height="'+S_+'" fill="#fff" stroke="#dad7cf"/><path class="dr" pathLength="1" d="'+d+'" fill="none" stroke="'+col+'" stroke-width="2" stroke-linecap="round"/></svg><text x="'+(x+S_/2)+'" y="150" text-anchor="middle" font-size="12" fill="#44423d" style="direction:rtl">'+esc(l)+'</text>';};
    return '<svg class="v-s" viewBox="0 0 312 156" role="img" aria-label="רשת הרחובות, 600 על 600 מטר">'+one(p,176,lp,'#121212')+one(q,4,lq,'#a8a49a')+'</svg><p class="v-n">אותו קנה מידה: 600 × 600 מ׳</p>';};
  /* a stretch of street to scale: where it can be crossed, and the gap between */
  V_.cross=(len,xs,gap,veh)=>{const g_=Math.max(60,gap[1]-gap[0]),all_=len<=g_*4,o0=all_?0:Math.max(0,Math.min(len-g_*3,gap[0]-g_)),W1=all_?len:g_*3;/* a long street: only the gap and as much again on each side */xs=xs.filter(p=>(p<=gap[0]+12||p>=gap[1]-12)&&p>=o0-1&&p<=o0+W1+1);const W0=312,X=v=>W0-6-(v-o0)/W1*(W0-12);let g='<rect y="22" width="312" height="30" fill="'+TOK.ill.road+'"/><path d="M0 37H312" stroke="#fff" stroke-dasharray="9 8" stroke-width="1.4"/>';
    const n=cap(Math.round((veh||4000)/3500),2,11);for(let i=0;i<n;i++){const d=i%2;g+='<g class="car'+(d?' r':'')+'" style="--d:'+(-(i*9.7)%14).toFixed(1)+'s;--t:'+(6.5+(i*3)%4)+'s"><rect x="0" y="'+(d?41:26)+'" width="14" height="7.4" rx="2.2" fill="'+['#121212','#fff','#77746c','#fff'][i%4]+'"/></g>';}
    for(const p of xs){const x=X(p);for(let k=0;k<4;k++)g+='<rect x="'+(x-4.5).toFixed(1)+'" y="'+(24.5+k*7)+'" width="9" height="3.8" fill="#fff"/>';}
    const a=X(gap[0]),b=X(gap[1]);g+='<path d="M'+b.toFixed(1)+' 62H'+a.toFixed(1)+'M'+b.toFixed(1)+' 57v10M'+a.toFixed(1)+' 57v10" stroke="'+colRG(0.05)+'" stroke-width="2"/><text x="'+cap((a+b)/2,60,252).toFixed(1)+'" y="80" text-anchor="middle" font-size="14" font-weight="700" fill="#121212" style="direction:rtl">'+esc(fmtM(gap[1]-gap[0]))+'</text><circle class="wlk" cx="'+((a+b)/2).toFixed(1)+'" cy="13" r="4.4" fill="#121212"/>';
    return '<svg class="v-s" viewBox="0 0 312 86" role="img" aria-label="הרחוב לפי קנה מידה, והמקומות לחצות בו">'+g+'</svg><p class="v-n">'+(all_?'כל הרחוב':'קטע של '+fmtM(W1))+' לפי קנה מידה. פסים: צמתים ורמזורים</p>';};
  /* 100 m of front: shops with awnings where they are, blank wall between them */
  V_.front=(n,ref,rl)=>{const row=(k,y,l,op)=>{let g='';const N_=20,c=cap(Math.round(k),0,20),w=312/N_;for(let i=0;i<N_;i++){const on=Math.floor((i+1)*c/N_)>Math.floor(i*c/N_),x=(312-(i+1)*w).toFixed(1);g+=on?'<g class="sh" style="--i:'+i+'"><rect x="'+x+'" y="'+(y+6)+'" width="'+(w-1.4).toFixed(1)+'" height="22" fill="#fff" stroke="#121212" stroke-width="1"/><path d="M'+x+' '+(y+4)+'h'+(w-1.4).toFixed(1)+'l1 6h-'+(w+0.6).toFixed(1)+'z" fill="'+['#121212','#77746c'][i%2]+'"/><rect x="'+(+x+3).toFixed(1)+'" y="'+(y+15)+'" width="4" height="13" fill="#121212"/></g>':'<rect x="'+x+'" y="'+(y+2)+'" width="'+w.toFixed(1)+'" height="26" fill="'+TOK.ill.bld+'"/>';}
      return '<g opacity="'+op+'">'+g+'</g><text x="308" y="'+(y+42)+'" text-anchor="start" font-size="12" fill="#44423d" style="direction:rtl">'+esc(l)+'</text>';};
    return '<svg class="v-s" viewBox="0 0 312 '+(ref!=null?98:50)+'" role="img" aria-label="'+Math.round(n)+' עסקים בכל 100 מטר">'+row(n,0,'כאן: '+(n>=1?Math.round(n):'פחות מ-1')+' עסקים בכל 100 מ׳',1)+(ref!=null?row(ref,50,rl+': '+(ref>=1?Math.round(ref):'פחות מ-1'),.62):'')+'</svg>';};
  /* every square is one business: the ones of the single address stacked in a building, the others along the street */
  V_.oneAddr=(n,all)=>{const c=Math.min(18,Math.max(5,Math.ceil(Math.sqrt(n*2)))),rows=Math.ceil(n/c),u=8,bw=c*u+6,bh=rows*u+5,H=bh+14,x0=156-bw/2,gy=H-3,rest=all-n;let g='<rect x="'+x0+'" y="'+(gy-bh)+'" width="'+bw+'" height="'+bh+'" fill="'+TOK.ill.bld+'"/>';
    for(let i=0;i<n;i++)g+='<rect class="nd" style="--i:'+(i%20)+'" x="'+(x0+4+(i%c)*u)+'" y="'+(gy-bh+4+Math.floor(i/c)*u)+'" width="6" height="6" fill="#121212"/>';
    const side=(312-bw)/2-10,k=Math.ceil(rest/2),st=k?Math.min(14,side/k):0,w=Math.min(6,Math.max(1.4,st-1.2));
    for(let i=0;i<rest;i++){const j=i>>1,off=(j+0.5)*(side/k);g+='<rect class="nd" style="--i:'+(j%20)+'" x="'+((i%2?x0-6-off:x0+bw+6+off)-w/2).toFixed(1)+'" y="'+(gy-7)+'" width="'+w.toFixed(1)+'" height="6" fill="#77746c"/>';}
    return '<svg class="v-s" viewBox="0 0 312 '+(H+18)+'" role="img" aria-label="'+n+' מתוך '+all+' העסקים בכתובת אחת">'+g+'<path d="M0 '+gy+'H312" stroke="#121212" stroke-width="1"/><text x="308" y="'+(H+13)+'" text-anchor="start" font-size="12" fill="#44423d" style="direction:rtl">כל ריבוע: עסק אחד'+(rest?'. באפור: שאר הרחוב':'')+'</text></svg>';};
  /* many small points: one per neighbourhood */
  V_.scat=(pts,xl,yl,hi)=>{const mx=Math.max(...pts.map(p=>p[0])),my=Math.max(...pts.map(p=>p[1]));let g='<path d="M300 8V118H12" fill="none" stroke="#121212"/>';pts.forEach((p,i)=>{g+='<circle class="nd" style="--i:'+(i%20)+'" cx="'+(300-p[0]/mx*276).toFixed(1)+'" cy="'+(118-p[1]/my*104).toFixed(1)+'" r="4" fill="'+(hi&&hi(p)?'#121212':'#a8a49a')+'" data-tip="'+esc(p[2])+'"/>';});
    return '<svg class="v-s" viewBox="0 0 312 138" role="img" aria-label="'+esc(xl+' מול '+yl)+'">'+g+'<text x="156" y="134" text-anchor="middle" font-size="12" fill="#44423d" style="direction:rtl">'+esc(xl)+'</text><text x="296" y="14" text-anchor="start" font-size="12" fill="#44423d" style="direction:rtl">'+esc(yl)+'</text></svg>';};
  /* buses in a line, moving at the speed measured on the street */
  V_.bus=(n,lane,kmh)=>{let g='<rect y="14" width="312" height="26" fill="'+TOK.ill.road+'"/><path d="M0 27H312" stroke="#fff" stroke-dasharray="9 8" stroke-width="1.2" opacity="'+(lane?0:.9)+'"/>'+(lane?'<path d="M0 27H312" stroke="'+TOK.ill.yel+'" stroke-width="2"/>':'');const k=cap(Math.round(n/8),1,9),t=cap(200/(kmh||18),6,26);
    for(let i=0;i<k;i++)g+='<g class="car" style="--d:'+(-i*t/k).toFixed(1)+'s;--t:'+t.toFixed(1)+'s"><use href="#bus" x="0" y="16" width="20" height="9"/></g>';for(let i=0;i<(lane?0:k);i++)g+='<g class="car" style="--d:'+(-(i+0.5)*t/k).toFixed(1)+'s;--t:'+t.toFixed(1)+'s"><rect x="3" y="17" width="13" height="7" rx="2" fill="'+['#121212','#fff','#77746c'][i%3]+'"/></g>';for(let i=0;i<5;i++)g+='<g class="car r" style="--d:'+(-i*2.1).toFixed(1)+'s;--t:'+(9+i%3)+'s"><rect x="3" y="30" width="13" height="7" rx="2" fill="'+['#fff','#77746c','#121212'][i%3]+'"/></g>';
    return '<svg class="v-s" viewBox="0 0 312 46" role="img" aria-label="אוטובוסים ברחוב">'+g+'</svg>';};

  /* ---------- claims of a neighbourhood ---------- */
  const COROLLA=8.2;/* m², 4.63 × 1.78 m */
  const strEd=(ed,sid)=>Array.from(ed).filter(e=>ES[e]===sid);
  /* shopping by street inside a set of edges: businesses per 100 m, and the share of all of them */
  function shops(ed){const m=new Map();let all=0;for(const e of ed){const v=LACT[e]/10*EW[e]/100;all+=v;const s=ES[e];if(!goodName(SNAMES[s]))continue;let o=m.get(s);if(!o)m.set(s,o={s,nm:protoDisp(s),n:0,len:0});o.n+=v;o.len+=EW[e];}
    return{all,l:[...m.values()].filter(o=>o.len>=150).map(o=>({...o,v:o.n/o.len*100,sh:all?o.n/all:0})).sort((a,b)=>b.n-a.n)};}
  const stL=o=>ML(o.nm,{ed:o.ed});
  /* what each lens is about: its claims come first */
  const LENSK={walk:['whole','shops','shade','sun','green','needs','noise','wall','grid','lots','shade','act','need10','g300'],bike:['bike','bikep','mix','calm'],transit:['rail','speed','lane','stops','rail10']};
  function hoodClaims(h){const s=HP.stats()[h],ed=K.ED[h],P_=K.pre(),res=s.pop>=K.RES,nm=HOODS[h].name,sd=hash(nm),out=[],pct=HP.pct,med=HP.med,x2=v=>Math.abs(v-0.5)*2;
    const add=o=>{if(o&&o.t&&o.p)out.push(o);};const mid=e=>[EMX[e],EMY[e]];
    const at=ed_=>{const b=edBB(ed_);return b?{x:(b[0]+b[2])/2,y:(b[1]+b[3])/2}:{x:HOODS[h].c[0],y:HOODS[h].c[1]};};
    const topSt=(ed_,o)=>{const e=ed_.filter(q=>ES[q]===o.s);const p=e.length?mid(e[e.length>>1]):HOODS[h].c;return{x:p[0],y:p[1],t:o.nm};};
    /* 1. the three conditions together */
    const P3=v=>pc(v*100);const c=c3(ed),R=c3city();{const mi=c.m.indexOf(Math.max(...c.m)),good=c.all>=0.14;
      const t=good?pick(sd,['צל, חיים ושקט באותו רחוב. כאן זה קורה','רחובות שלמים: מוצלים, חיים ושקטים']):mi===0?(c.s[1]>=0.45?'חיים יש. צל אין':'שקט יש. צל אין'):mi===1?(c.s[0]>=0.5?pick(sd,['צל ושקט יש. חסר למה לצאת','מוצל, שקט, וכמעט בלי חלון ראווה','צל '+P3(c.s[0])+', שקט '+P3(c.s[2])+', חיים '+P3(c.s[1])]):pick(sd,['שקט פה. אולי שקט מדי','שקט '+P3(c.s[2])+', חיים '+P3(c.s[1]),'רחובות שמובילים רק הביתה'])):c.s[1]>=0.45?pick(sd,['יש צל ויש חיים. הרעש מקלקל','רחובות טובים שהרעש מקלקל']):pick(sd,['הרעש לא נותן לרחובות כאן סיכוי','שקט רק ב-'+P3(c.s[2])+' מהרחובות']);
      add({k:'whole',s:good?1:c.all>=R.all?0:-1,w:2,t,p:'רחוב שטוב להיות בו הוא מוצל, חי ושקט **בבת אחת**. כאן '+(c.all<0.005?'**אין כמעט רחוב** שעומד בשלושת התנאים':ML(pc(c.all*100)+' מאורך הרחובות',{ed:c.edAll})+' עומדים בשלושתם')+', ובכל העיר '+pc(R.all*100)+'.'+(c.m[mi]>=0.06?' '+(good?'עוד ':'')+ML(pc(c.m[mi]*100)+(good?'':' מהרחובות'),{ed:c.edM[mi]})+' קרובים: חסר להם רק **'+C3[mi].w+'**.':''),
        v:V_.three(c,R.all),src:'love',sets:c,m:()=>({leg:[[colRG(0.95),'מוצל, חי ושקט'],['#a8a49a','חסר רק '+C3[mi].w]],layers:[{ed:c.edM[mi],col:'#a8a49a',w:.7},{ed:c.edAll,col:colRG(0.95),w:1.2,delay:350}],bb:HOODS[h].bb})});}
    /* 2. a road that cuts it off */
    const wallT=(r,few)=>{const o=r.other,n=r.name;if(few!=null&&few<=4&&o.length<=20)return few===0?'אף רחוב לא מוביל אל '+o:few===1?'רק רחוב אחד מוביל אל '+o:'רק '+few+' רחובות מובילים אל '+o;
      return pick(sd+11,[/^(דרך|שדרות|שד׳|נתיבי|כביש)/.test(n)?'קיר בשם '+n:'רחוב שהוא קיר: '+n,n+': רואים את הצד השני, קשה להגיע אליו','מעבר ל'+(/^(דרך|שדרות|שד׳)/.test(n)?'':'רחוב ')+n+' מתחילה עיר אחרת','כאן השכונה נגמרת: '+n]);};
    {const bs=HP.barriers(h),b=bs.find(q=>q.road)||null;if(b&&res){const r=b.road,few=b.km>0.3&&b.rate<=K.sideMed()*0.8?b.n:null,oi=r.otherI;
        add({k:'wall',s:-1,w:1.05+(0.45-(r.xing||0.3))+(few!=null&&few<=3?0.25:0),sid:r.sid,t:wallT(r,few),p:'**כ-'+nice(r.veh)+' כלי רכב ביום** עוברים ב'+NARR.stLink({sid:r.sid,name:r.name})+', בין '+nm+' '+NARR.le0(r.other)+'. '+(few!=null?'לאורך '+b.km.toFixed(1)+' ק״מ של גבול '+(few===0?'**אף רחוב לא עובר**':few===1?'עובר **רחוב אחד**':'עוברים **'+few+' רחובות**')+', ובשאר ':'')+ML('הכביש קשה לחצות',{ed:r.weak})+'.',
          v:V_.wall({a:r.other,b:nm,road:r.name,n:few==null?Math.max(2,b.n||2):few,veh:r.veh}),src:'blocks',fix:()=>{const x=K.xcandIn(h)[0];return x?{title:'מעבר חצייה ב'+x.k.n,go:()=>crossCard(x.i)}:null;},
          m:()=>({layers:[{ed:r.weak,col:'#121212',w:1.5},{ed:b.ced,col:colRG(0.95),w:1,delay:500}],flow:[{ed:r.weak,kind:'car',gap:26,v:78}],labels:[{x:HOODS[h].c[0],y:HOODS[h].c[1],t:nm,inv:1}].concat(oi>=0?[{x:HOODS[oi].c[0],y:HOODS[oi].c[1],t:r.other}]:[]),bb:(()=>{const q=edBB(r.weak),a=HOODS[h].c;return q?[Math.min(q[0],a[0]),Math.min(q[1],a[1]),Math.max(q[2],a[0]),Math.max(q[3],a[1])]:HOODS[h].bb;})()})});}}
    /* 3. shopping: one street that carries the place, many, or none; and whether it is in the sun */
    const SH_=shops(ed),t1=SH_.l[0],ap=pct('act',s.act);
    if(t1&&SH_.all>=12){const e1=strEd(ed,t1.s),rows=SH_.l.slice(0,4).map((o,i)=>({l:ML(o.nm,{ed:strEd(ed,o.s)}),v:o.v,c:i?'#a8a49a':'#121212'}));
      const act6=ed.filter(e=>LACT[e]>=60);const m=()=>({layers:[{ed:act6,col:'#121212',w:.9}],flow:[{ed:e1,kind:'walk',gap:15,v:26}].concat(SH_.l.slice(1,3).map(o=>({ed:strEd(ed,o.s),kind:'walk',gap:26,v:26}))),labels:SH_.l.slice(0,3).map(o=>topSt(strEd(ed,o.s),o)),bb:HOODS[h].bb});
      const t2=SH_.l[1],one=oneAddress(t1.s,h,t1.len)||(inBuilding(e1)?oneAddress(t1.s):null)/* the street may run along the boundary */;
      if(t1.sh>=0.36&&t1.v>=5&&one)add({k:'shops',s:0,w:0.75+(t1.sh-0.36),t:one.n+' עסקים בכתובת אחת',p:(one.n===one.all?'**כל '+one.n+' העסקים ב':'**'+one.n+' מתוך '+one.all+' העסקים ב')+stL({nm:t1.nm,ed:e1})+(one.all<ONEALL(t1.s)?', בתחום השכונה':'')+'** רשומים ב'+ML('כתובת אחת',{pts:[[one.x,one.y,18]]})+ONENM(one)+'. '+ONETXT(one),v:V_.oneAddr(one.n,one.all),src:'front',m:()=>({...m(),flow:[],labels:[{x:one.x,y:one.y,t:one.n+' עסקים'}]})});
      else if(t1.sh>=0.36&&t1.v>=5&&t2&&t2.sh>=0.2)add({k:'shops',s:0,w:0.75+(t1.sh-0.36),t:t1.nm+' ו'+t2.nm+' מחזיקים את השכונה',p:'**'+pc((t1.sh+t2.sh)*100)+' מהעסקים הפתוחים** נמצאים בשני רחובות: '+stL({nm:t1.nm,ed:e1})+' ('+pc(t1.sh*100)+') ו'+stL({nm:t2.nm,ed:strEd(ed,t2.s)})+' ('+pc(t2.sh*100)+').',v:V_.bars(rows),src:'front',m});
      else if(t1.sh>=0.36&&t1.v>=5)add({k:'shops',s:0,w:0.75+(t1.sh-0.36),t:t1.nm+': רחוב אחד מחזיק את השכונה',p:'**'+pc(t1.sh*100)+' מהעסקים הפתוחים** נמצאים ב'+stL({nm:t1.nm,ed:e1})+', '+Math.round(t1.v)+' בכל 100 מ׳. '+(SH_.l[1]?'השני אחריו, '+stL({nm:SH_.l[1].nm,ed:strEd(ed,SH_.l[1].s)})+', מחזיק '+pc(SH_.l[1].sh*100)+'.':'')+(SH_.l.slice(1).every(o=>o.v<6)?' **בלעדיו כמעט לא נשאר רחוב מסחרי**.':''),v:V_.bars(rows),src:'front',m});
      else if(ap>=0.7&&c.s[1]>=0.3)/* many shops, and on the streets: a mall alone does not make a lively neighbourhood */add({k:'shops',s:1,w:0.5+x2(ap)*0.7,t:pick(sd+1,[t1.v>=8?'כל כמה צעדים יש סיבה לעצור':'החיים כאן מתחילים '+inSt(t1.nm),'החיים כאן בקומת הקרקע',t1.v>=12?t1.nm+': עסק כל '+Math.round(100/t1.v)+' מטרים':'החיים כאן מתחילים '+inSt(t1.nm)]),p:'**'+Math.round(s.act)+' עסקים פתוחים בכל ק״מ רחוב**, מול '+Math.round(med('act'))+' בשכונה הטיפוסית. הרצף הצפוף ביותר הוא ב'+stL({nm:t1.nm,ed:e1})+': '+Math.round(t1.v)+' בכל 100 מ׳.',v:V_.bars(rows),src:'front',m});
      const mainC=SH_.l.filter(o=>o.v>=7&&o.len>=250)[0];if(mainC){const ec=strEd(ed,mainC.s),sh=meanE(ec,e=>SH[e]);if(sh<=26&&s.shade-sh>=9)add({k:'sun',s:-1,w:0.7+(s.shade-sh)/50,t:'הרחוב החי הוא גם החשוף לשמש',p:'ב'+stL({nm:mainC.nm,ed:ec})+' יש '+Math.round(mainC.v)+' עסקים בכל 100 מ׳, ורק **'+pc(sh)+' מהמדרכה בצל**. בכלל השכונה: '+pc(s.shade)+'. מי שבאים לקנות הולכים בשמש.',v:V_.trees(sh,s.shade,'בכלל השכונה'),src:'shade',
        m:()=>({layers:[{ed:ed.filter(e=>SH[e]>=50),col:colRG(0.92),w:.65},{ed:ec,by:e=>colRG(Math.min(1,SH[e]/60)),w:1.7,delay:350}],flow:[{ed:ec,kind:'walk',gap:18,v:24}],labels:[topSt(ec,mainC)],bb:HOODS[h].bb})});}}
    if(res&&ap<=0.3){const dp=pct('dens',s.dens);const act6=ed.filter(e=>LACT[e]>=30);
      if(dp>=0.62)add({k:'shops',s:-1,w:0.85+x2(ap)*0.3,t:'הרבה שכנים, מעט חנויות',p:'גרים כאן **'+nice(s.dens)+' תושבים לקמ״ר**, יותר מברוב השכונות, ויש רק **'+(s.act<1.5?'עסק אחד':Math.round(s.act)+' עסקים')+' בכל ק״מ רחוב**. צפיפות לבדה לא עושה רחוב חי: בין שכונות תל אביב אין כמעט קשר בין השתיים.',v:V_.front(s.act/10,med('act')/10,'שכונה טיפוסית'),src:'glass',m:()=>({layers:[{ed:ed.filter(e=>LACT[e]<30),col:'#c9c4b8',w:.6},{ed:act6,col:'#121212',w:1.2,delay:350}],labels:t1&&SH_.all>=3?[topSt(strEd(ed,t1.s),t1)]:[],bb:HOODS[h].bb})});
      else add({k:'shops',s:-1,w:0.6+x2(ap)*0.3,t:pick(sd+1,['שכונה בלי חלון ראווה',(s.act<1.5?'עסק אחד':Math.round(s.act)+' עסקים')+' לכל ק״מ של רחוב']),p:'**'+(s.act<1.5?'עסק אחד':Math.round(s.act)+' עסקים')+' בכל ק״מ רחוב**, מול '+Math.round(med('act'))+' בשכונה הטיפוסית. רוב הרחובות כאן הם מגורים בלבד'+(t1&&t1.v>=3?', ומה שיש מתרכז ב'+stL({nm:t1.nm,ed:strEd(ed,t1.s)}):'')+'.',v:V_.front(s.act/10,med('act')/10,'שכונה טיפוסית'),src:'front',m:()=>({layers:[{ed:ed.filter(e=>LACT[e]<30),col:'#c9c4b8',w:.6},{ed:act6,col:'#121212',w:1.2,delay:350}],labels:t1&&t1.v>=3?[topSt(strEd(ed,t1.s),t1)]:[],bb:HOODS[h].bb})});}
    /* 4. shade as a whole */
    {const v=pct('shade',s.shade),m=()=>({leg:[['ramp',['0% צל','60%+']]],layers:[{ed:ed,by:e=>colRG(Math.min(1,SH[e]/60)),w:.95}],bb:HOODS[h].bb});if(v>=0.72)add({k:'shade',s:1,w:0.45+x2(v)*0.6,t:(()=>{const o=streetRank(ed.filter(e=>EPED[e]!==1),e=>SH[e],250).sort((a,b)=>b.v-a.v)[0];return pick(sd+2,['כאן הולכים מתחת לעצים','גג ירוק מעל המדרכה'].concat(o&&o.v>=60?['לכו בצהריים '+inSt(protoDisp(o.s)),protoDisp(o.s)+': '+pc(o.v)+' צל']:[]));})(),p:'**'+pc(s.shade)+' מהמדרכות בצל עצים**, מול '+pc(med('shade'))+' בשכונה הטיפוסית.'+(()=>{const o=streetRank(ed.filter(e=>EPED[e]!==1),e=>SH[e],250).sort((a,b)=>b.v-a.v)[0];return o&&o.v>=60?' המוצל מכולם: '+stL({nm:protoDisp(o.s),ed:strEd(ed,o.s)})+', '+pc(o.v)+'.':'';})(),v:V_.trees(s.shade,med('shade'),'שכונה טיפוסית'),src:'shade',m});
      else if(v<=0.25)add({k:'shade',s:-1,w:0.5+x2(v)*0.55,t:pick(sd+2,['בקיץ הולכים כאן בשמש','רחובות בלי מקום להסתתר מהשמש','רק '+pc(s.shade)+' מהמדרכות מתחת לעצים']),p:'רק **'+pc(s.shade)+' מהמדרכות בצל עצים**. בשכונה הטיפוסית: '+pc(med('shade'))+'. '+ML('ברחובות החשופים ביותר',{ed:ed.filter(e=>SH[e]<5&&EPED[e]!==1)})+' אין עץ אחד שמצל על המדרכה.',v:V_.trees(s.shade,med('shade'),'שכונה טיפוסית'),src:'shade',m});}
    /* 5. noise, and the road it comes from */
    {const loud=ed.filter(e=>ENDB[e]>65&&EPED[e]!==1),L=sumE(loud,()=>1),lp=pct('loud',s.loud);let best=null;if(L>=600){const cand=streetRank(ed,e=>EVSRC[e]<3?EVEH[e]:0,250).filter(o=>o.v>=90).sort((a,b)=>b.v-a.v).slice(0,6);
        for(const o of cand){const oe=strEd(ed,o.s);let n=0;const near=[];for(const e of loud){for(const q of oe)if(Math.hypot(EMX[q]-EMX[e],EMY[q]-EMY[e])<=95){n+=EW[e];near.push(e);break;}}const sc=n/L;if(!best||sc>best.sh)best={o,sh:sc,oe,near};}}
      if(lp>=0.6&&best&&best.sh>=0.42){const b=best,nm_=protoDisp(b.o.s),db=meanE(b.oe,e=>ENDB[e]);add({k:'noise',s:-1,w:0.6+x2(lp)*0.55+b.sh*0.2,t:pick(sd+3,['לרעש כאן יש שם: '+nm_,nm_+' נשמע גם ברחובות שלידו']),p:'**'+pc(b.sh*100)+' מהרחובות הרועשים** נמצאים על '+stL({nm:nm_,ed:b.oe})+' או קרוב אליו. עוברים בו כ-'+nice(b.o.v*100)+' כלי רכב ביום, ועל המדרכה '+LRI(Math.round(db)+' dB')+'.',v:V_.wave(db),src:'traffic',
          m:()=>({leg:[['ramp',[LRI('76 dB'),'52']]],layers:[{ed:loud,by:e=>colRG(cap(1-(ENDB[e]-52)/24,0,1)),w:.95,from:[at(b.oe).x,at(b.oe).y],ms:1300}],flow:[{ed:b.oe,kind:'car',gap:24,v:80}],labels:[topSt(b.oe,{s:b.o.s,nm:nm_})],bb:HOODS[h].bb})});}
      else if(lp>=0.72)add({k:'noise',s:-1,w:0.45+x2(lp)*0.6,t:pick(sd+3,['הרעש מגיע מכל הכיוונים',pc(s.loud)+' מהרחובות רועשים מדי']),p:'**'+pc(s.loud)+' מאורך הרחובות** רועש יותר מ-'+LRI('65 dB')+', מול '+pc(med('loud'))+' בשכונה הטיפוסית. המקור: '+(best&&best.sh>=0.2?stL({nm:protoDisp(best.o.s),ed:best.oe})+' ועוד כבישים סואנים':'הכבישים הסואנים שעוברים בתוכה')+'.',v:V_.wave(meanE(loud.length?loud:ed,e=>ENDB[e])),src:'traffic',m:()=>({leg:[['ramp',[LRI('76 dB'),'52']]],layers:[{ed:loud,by:e=>colRG(cap(1-(ENDB[e]-52)/24,0,1)),w:.95}],bb:HOODS[h].bb})});
      else if(lp<=0.25&&res)add({k:'noise',s:1,w:0.4+x2(lp)*0.5,t:pick(sd+3,['שקט, באמצע העיר','כאן אפשר לדבר ברחוב בלי להרים את הקול','רק '+pc(s.loud)+' מהרחובות רועשים']),p:'רק **'+pc(s.loud)+' מאורך הרחובות** רועש יותר מ-'+LRI('65 dB')+'. בשכונה הטיפוסית: '+pc(med('loud'))+'.',v:V_.wave(meanE(ed,e=>ENDB[e])),src:'traffic',m:()=>({leg:[['ramp',[LRI('76 dB'),'52']]],layers:[{ed:ed,by:e=>colRG(cap(1-(ENDB[e]-52)/24,0,1)),w:.8}],bb:HOODS[h].bb})});}
    /* 6. car parks, in football pitches */
    {const f=s.lot/PITCH;if(s.lot>=3000&&(f>=1.5||pct('lot',s.lot)>=0.75)){const l=P_.lots[h];add({k:'lots',s:-1,w:0.65+Math.min(0.5,f/8),t:f>=1.5?(f<2.4?'שני מגרשי כדורגל':Math.round(f)+' מגרשי כדורגל')+' של מכוניות חונות':'כמעט מגרש כדורגל של מכוניות חונות',p:'**'+(s.lotN>1?(s.lotN===2?'שני':s.lotN)+' חניונים פתוחים תופסים ':'חניון פתוח אחד תופס ')+nice(s.lot)+' מ״ר**, בלי חזית לרחוב.'+(s.gpp===s.gpp&&s.gpp*s.pop>0&&s.lot/(s.gpp*s.pop)>=0.35?' זה '+(s.lot/(s.gpp*s.pop)>=1?'יותר מכל השטח':pc(s.lot/(s.gpp*s.pop)*100)+' מהשטח')+' הירוק של השכונה.':''),v:V_.pitches(s.lot),src:'glass',fix:()=>{const x=K.nwFix(h,['lot']);return x?{title:x.title,go:()=>K.OPEN[x.t](x.i)}:null;},
        m:()=>({rings:l.map(o=>({x:o.x,y:o.y,r:Math.sqrt(o.a/Math.PI)*1.15,fill:'rgba(18,18,18,.78)'})),labels:l.slice().sort((a,b)=>b.a-a.a).slice(0,3).map(o=>({x:o.x,y:o.y,t:nice(o.a)+' מ״ר',dy:22})),bb:HOODS[h].bb})});}}
    /* 7. green area per resident, drawn beside a parked car */
    if(res&&s.gpp===s.gpp){const v=pct('gpp',s.gpp),g=P_.gard[h];const m=()=>({rings:g.map(o=>({x:o.x,y:o.y,r:Math.max(14,Math.sqrt(o.a/Math.PI)),fill:'rgba(95,156,79,.45)',col:'#3f7a37'})),labels:g.filter(o=>o.n).sort((a,b)=>b.a-a.a).slice(0,3).map(o=>({x:o.x,y:o.y,t:o.n,dy:24})),bb:HOODS[h].bb});
      if(v<=0.4&&s.gpp<COROLLA/1.8)add({k:'green',s:-1,w:0.6+x2(v)*0.5,t:s.gpp<0.95?'פחות ממטר רבוע של גינה לתושב':COROLLA/s.gpp>=3?'קורולה חונה, פי '+Math.round(COROLLA/s.gpp)+' מהגינה שלכם':'מכונית חונה תופסת יותר שטח מהגינה שלכם',p:'לכל תושב יש כאן '+(s.gpp<0.95?'**פחות ממ״ר אחד**':'**'+(s.gpp%1?s.gpp.toFixed(1):s.gpp)+' מ״ר**')+' של גינות ופארקים. טויוטה קורולה חונה תופסת '+COROLLA+' מ״ר'+(s.gpp>=0.4?', **פי '+Math.round(COROLLA/s.gpp)+'**':'')+'.'+(s.g300<97?' '+pc(100-s.g300)+' מהתושבים רחוקים מ-300 מ׳ מגינה.':''),v:V_.squares(s.gpp,COROLLA,'ירוק לתושב','קורולה חונה'),src:'love',m});
      else if(v>=0.8&&s.gpp>=6)add({k:'green',s:1,w:0.5+x2(v)*0.45,t:s.gpp>=COROLLA*1.3?'לכל תושב, גינה גדולה ממקום לשתי מכוניות'.replace('ממקום לשתי מכוניות',s.gpp>=COROLLA*2?'משתי מכוניות':'ממכונית'):'ירוק כמעט כמו מכונית חונה לכל תושב',p:'**'+(s.gpp%1?s.gpp.toFixed(1):s.gpp)+' מ״ר של גינות ופארקים לכל תושב**, מול '+med('gpp').toFixed(1)+' בשכונה הטיפוסית. '+pc(s.g300)+' מהתושבים גרים עד 5 דקות הליכה מגינה.',v:V_.squares(s.gpp,med('gpp'),'כאן','שכונה טיפוסית'),src:'love',m});}
    /* 8. everyday needs on foot */
    if(res){const mean={};let w=0;for(const j of hoodIdx[h]){w+=APOP[j];for(const k of DAILY)mean[k]=(mean[k]||0)+(D[k][ANODE[j]]+AOFF[j])/80*APOP[j];}const N_=DAILY.map(k=>[k,mean[k]/(w||1)]).sort((a,b)=>b[1]-a[1]),far=N_[0],v=pct('need10',s.need10),fp=P[far[0]];
      const m=()=>{const pts=[],bb=HOODS[h].bb;for(let i=0;i<fp.node.length;i++){const x=fp.xy[2*i],y=fp.xy[2*i+1];if(x>bb[0]-500&&x<bb[2]+500&&y>bb[1]-500&&y<bb[3]+500)pts.push({x,y,r:16,fill:'#fff',col:'#121212'});}return{leg:[['ramp',['20 דק׳','0']]],layers:[{ed,by:e=>colMin((D[far[0]][E[2*e]]+D[far[0]][E[2*e+1]])/160),w:.85}],rings:pts.slice(0,40),bb};};
      if(s.need10>=95||v>=0.75)add({k:'needs',s:1,w:0.45+x2(v)*0.5,t:pick(sd+4,['אפשר לחיות כאן בלי לחפש חניה','כל היום-יום במרחק הליכה','ממכולת עד גן ילדים, ברגל']),p:'**'+(s.need10>=99.5?'כל התושבים':pc(s.need10)+' מהתושבים')+'** מגיעים ברגל, עד 10 דקות, לכל שבעת הצרכים היומיים: ממכולת וקופת חולים ועד גן ילדים. הרחוק ביותר בממוצע: '+CAT[far[0]].label+', '+fmtMin(far[1])+'.',v:V_.ruler(N_),src:null,m});
      else if(v<=0.35)add({k:'needs',s:-1,w:0.6+x2(v)*0.45,t:far[1]>=11?pick(sd+4,['חסר במרחק הליכה: '+CAT[far[0]].label,CAT[far[0]].label+'? '+fmtMin(far[1])+' ברגל']):'לא הכול במרחק הליכה',p:'**'+pc(100-s.need10)+' מהתושבים** הולכים יותר מ-10 דקות לפחות לאחד משבעת הצרכים היומיים. הרחוק ביותר בממוצע: '+CAT[far[0]].label+', '+fmtMin(far[1])+'.',v:V_.ruler(N_),src:null,m});}
    /* 9. bikes: a path cut short, a backbone, or none */
    {const bk=ed.filter(e=>EBK[e]),v=(pct('bikep',s.bikep)+pct('bike',s.bike))/2,bc=BCAND.map((k,i)=>({k,i})).filter(o=>K.inH(o.k.x,o.k.y)===h&&o.k.gain>=500&&goodName(o.k.n)&&!/בלי שם|הולכי רגל|^שביל|^מעבר/.test(o.k.n)).sort((a,b)=>b.k.gain-a.k.gain)[0];
      if(bc){const k=bc.k,ge=Array.from(k.ed),R_=900,near=[];for(let e=0;e<M;e++)if(EBIKE[e]&&Math.hypot(EMX[e]-k.x,EMY[e]-k.y)<R_)near.push(e);
        add({k:'bike',s:-1,w:0.7+Math.min(0.4,k.gain/8000),t:'השביל נגמר ב'+linkName(k.n).split(' · ')[0],p:'חסרים שם **'+fmtM(k.len)+' של שביל אופניים**. '+ML('השלמה שלהם',{ed:ge})+' תחבר עוד '+fmtM(k.gain)+' של שבילים לרשת: כל מטר חדש מחזיר '+Math.round(k.gain/k.len)+'.',v:V_.gap({t:fmtM(k.len),n:linkName(k.n)}),src:null,fix:()=>({title:'השלמת השביל ב'+linkName(k.n).split(' · ')[0],go:()=>bikeCandCard(bc.i)}),
          m:()=>({layers:[{ed:near,col:'#77746c',w:.8},{ed:ge,col:colRG(0.05),w:1.6,delay:500}],flow:[{ed:near,kind:'bike',gap:46,v:58}],labels:[{x:k.x,y:k.y,t:'חסרים '+fmtM(k.len),inv:1}],bb:[k.x-650,k.y-650,k.x+650,k.y+650]})});}
      else if(v>=0.75&&bk.length)add({k:'bike',s:1,w:0.4+x2(v)*0.5,t:(()=>{const o=streetRank(bk,()=>1,300).sort((a,b)=>b.len-a.len)[0];return pick(sd+5,['לאופניים יש כאן מקום משלהם'].concat(o?['כאן רוכבים '+inSt(protoDisp(o.s))]:[]));})(),p:'**'+pc(s.bikep)+' מהרחובות** עם שביל, מול '+pc(med('bikep'))+' בשכונה הטיפוסית.',v:V_.bars([{l:'כאן',v:s.bikep},{l:'שכונה טיפוסית',v:med('bikep'),c:'#a8a49a'}],null,pc),src:null,m:()=>({layers:[{ed:bk,col:'#121212',w:.9}],flow:[{ed:bk,kind:'bike',gap:40,v:60}],bb:HOODS[h].bb})});
      else if(v<=0.25&&res)add({k:'bike',s:-1,w:0.45+x2(v)*0.45,t:pick(sd+5,['רוכבי אופניים? בין המכוניות',s.bikep<1.5?'אין כאן שביל אופניים':'רק '+pc(s.bikep)+' מהרחובות עם שביל']),p:'רק **'+pc(s.bikep)+' מהרחובות** עם שביל אופניים. בשכונה הטיפוסית: '+pc(med('bikep'))+'.',v:V_.bars([{l:'כאן',v:s.bikep},{l:'שכונה טיפוסית',v:med('bikep'),c:'#a8a49a'}],null,pc),src:null,m:()=>({layers:[{ed:bk,col:'#121212',w:1.1}],flow:bk.length?[{ed:bk,kind:'bike',gap:40,v:60}]:[],bb:HOODS[h].bb})});}
    /* 10. rail: today and 2031 */
    if(res){const f=K.futRail(h),now=S.future?NaN:s.rail10,st=K.nearSt(h,true),fs=st.filter(o=>o.fut),m=()=>({leg:[['ramp',['20 דק׳','0']]],layers:[{ed,by:e=>colMin((D.rail_future[E[2*e]]+D.rail_future[E[2*e+1]])/160),w:.7}],rings:st.slice(0,9).map(o=>({x:o.x,y:o.y,r:22,fill:o.fut?'#fff':'#121212',col:'#121212'})),labels:st.slice(0,6).map(o=>({x:o.x,y:o.y,t:o.n.split(' · ').pop(),dy:22})),bb:HOODS[h].bb});
      if(now===now){if(f-now>=35)add({k:'rail',s:1,w:0.7+(f-now)/200,t:(()=>{const o=fs.slice().sort((a,b)=>a.d-b.d)[0],n=o?o.n.split(' · ').pop():'';return n?(now<1?'היום אף תחנה. ב-2031: '+n:'ב-2031 נפתחת תחנת '+n):'ב-2031 הרק״ל מגיעה עד הבית';})(),p:(now<1?'היום **אף בית בשכונה** לא נמצא עד 10 דקות הליכה מתחנת רכבת או רק״ל':'היום רק **'+pc(now)+' מהתושבים** גרים עד 10 דקות הליכה מתחנת רכבת או רק״ל')+'. עם הקו הסגול והקו הירוק: **'+pc(f)+' מהתושבים**.',v:V_.move(now,f,'היום','2031','%'),src:null,m});
        else if(f<22&&now<22)add({k:'rail',s:-1,w:0.72,t:pick(sd+6,['גם ב-2031 הרק״ל לא עוברת כאן','הרק״ל תעצור רחוק מכאן, גם ב-2031']),p:'היום **'+pc(now)+' מהתושבים** גרים עד 10 דקות הליכה מתחנת רכבת או רק״ל. גם אחרי שהקו הסגול והקו הירוק ייפתחו: **'+pc(f)+'**.',v:V_.move(now,f,'היום','2031','%'),src:null,m});
        else if(now>=85)add({k:'rail',s:1,w:0.62,t:'יורדים מהרכבת ומגיעים הביתה ברגל',p:'**'+pc(now)+' מהתושבים** גרים עד 10 דקות הליכה מתחנת רכבת או רק״ל. בשכונה הטיפוסית: '+pc(med('rail10'))+'.',v:V_.move(med('rail10'),now,'שכונה טיפוסית','כאן','%'),src:null,m});}}
    /* 11. blocks */
    if(s.inter===s.inter&&res){const v=pct('inter',s.inter);if(v>=0.8||v<=0.2){const all=HP.stats().filter(q=>q.pop>=K.RES&&q.inter===q.inter),md=med('inter'),ty=all.slice().sort((a,b)=>Math.abs(a.inter-md)-Math.abs(b.inter-md))[0],b=HOODS[h].c;
        const good=v>=0.8;add({k:'grid',s:good?1:-1,w:0.42+x2(v)*0.42,t:good?pick(sd+7,['תמיד יש עוד דרך ללכת בה','כל כמה עשרות מטרים אפשר לפנות']):'בלוקים ענקיים, מעט רחובות',p:good?'**'+Math.round(s.inter)+' צמתים בכל קמ״ר**, מול '+Math.round(md)+' בשכונה הטיפוסית. הבלוקים קצרים, וכל כמה עשרות מטרים אפשר לפנות.':'רק **'+Math.round(s.inter)+' צמתים בכל קמ״ר**, מול '+Math.round(md)+' בשכונה הטיפוסית. הדרך ברגל ארוכה מהקו הישר, ואין רשת רחובות שממשיכה אל השכונות שמסביב.',v:V_.net(b,HOODS[ty.h].c,'כאן',HOODS[ty.h].name),src:'blocks',m:()=>({layers:[{ed,col:'#121212',w:.8,ms:1400}],bb:HOODS[h].bb})});}}
    /* 12. more cars pass than people live here */
    if(res){const o=streetRank(ed,e=>EVSRC[e]<3?EVEH[e]:0,300).sort((a,b)=>b.v-a.v)[0];if(o){const veh_=o.v*100,r=veh_/s.pop;if(r>=2.4){const oe=strEd(ed,o.s),nm_=protoDisp(o.s);add({k:'cars',sid:o.s,s:-1,w:0.55+Math.min(0.35,r/30),t:'על כל תושב, '+Math.round(r)+' מכוניות ביום',p:'ב'+stL({nm:nm_,ed:oe})+' עוברים כ-'+nice(veh_)+' כלי רכב ביום, **פי '+Math.round(r)+' ממספר התושבים**. גם אם כל תושב היה נוסע שם פעם ביום, רוב המכוניות היו של מי שרק עוברים בדרך.',v:V_.carsper(r),src:'traffic',m:()=>({layers:[{ed:oe,col:'#121212',w:1.5}],flow:[{ed:oe,kind:'car',gap:18,v:88}],labels:[topSt(oe,{s:o.s,nm:nm_})],bb:HOODS[h].bb})});}}}
    /* 13. who is coming */
    if(res&&s.units>=300&&s.popF/s.pop>=1.12){const gr=s.popF/s.pop-1,pr=PERM.rows.filter(q=>(q[2]===1||q[2]===2)&&K.inH(q[0],q[1])===h);const less=s.gppF!=null&&s.gpp===s.gpp&&s.gppF<s.gpp-0.05;
      add({k:'next',s:0,w:0.55+Math.min(0.5,gr),t:gr>=0.8?'השכונה עומדת להכפיל את עצמה':'בדרך: '+nice(s.units)+' דירות חדשות',p:'עד 2031 צפויים להצטרף **כ-'+nice(s.popF-s.pop)+' תושבים**, לפי הדירות שיש להן היתר או שכבר נבנות.'+(less?' שטח הגינות לא גדל איתם: מ-'+s.gpp+' ל-**'+s.gppF+' מ״ר לתושב**.':''),v:less?V_.squares(s.gppF,s.gpp,'ירוק לתושב, 2031','היום'):V_.move(100,100*(1+gr),'היום','2031','%'),src:null,
        m:()=>({rings:pr.filter(q=>q[3]>=8).map(q=>({x:q[0],y:q[1],r:7+Math.sqrt(q[3])*1.7,fill:'rgba(18,18,18,.75)'})),labels:pr.slice().sort((a,b)=>b[3]-a[3]).slice(0,3).map(q=>({x:q[0],y:q[1],t:nice(q[3])+' דירות',dy:22})),bb:HOODS[h].bb})});}
    /* 14. a look-alike or neighbour that does it better */
    if(res){const wk=HP.facts(h).filter(f=>f.v<=0.35).map(f=>f.k);const g=K.gap(h,wk);if(g){const j=g.o.s.h,pn=HOODS[j].name,GW={shade:['בצל','מהמדרכות בצל',pc],act:['עסקים','עסקים בכל ק״מ רחוב',v=>Math.round(v)],need10:['קרוב לכל הצרכים','מהתושבים עד 10 דקות מכל הצרכים היומיים',pc],bikep:['עם שביל','מהרחובות עם שביל אופניים',pc],g300:['ליד גינה','מהתושבים עד 300 מ׳ מגינה',pc],rail10:['ליד תחנה','מהתושבים עד 10 דקות מתחנה',pc]}[g.k];
        const eb=e=>g.k==='shade'?colRG(Math.min(1,SH[e]/60)):g.k==='act'?(LACT[e]>=60?'#121212':'#c9c4b8'):g.k==='bikep'?(EBK[e]?'#121212':'#c9c4b8'):g.k==='need10'?colMin((BASKET[E[2*e]]+BASKET[E[2*e+1]])/160):'#77746c';const j2=[h,j],bb=[1e9,1e9,-1e9,-1e9];for(const q of j2){const b=HOODS[q].bb;bb[0]=Math.min(bb[0],b[0]);bb[1]=Math.min(bb[1],b[1]);bb[2]=Math.max(bb[2],b[2]);bb[3]=Math.max(bb[3],b[3]);}
        add({k:'peer',s:0,w:0.62,on:g.k,t:pn+' מראה שאפשר אחרת',p:'ב'+NARR.hoodLink(pn)+(g.o.why==='adj'?', ממש ליד,':g.o.why==='like'?', שכונה דומה בצפיפות ובמבנה,':'')+' **'+GW[2](g.b)+' '+GW[1]+'**. כאן: '+GW[2](g.a)+'.',v:V_.bars([{l:pn,v:g.b,c:colRG(0.95)},{l:nm,v:g.a}],null,GW[2]),src:null,m:()=>({layers:[{ed:ed,by:eb,w:.8},{ed:K.ED[j],by:eb,w:.8,delay:300}],labels:j2.map(q=>({x:HOODS[q].c[0],y:HOODS[q].c[1],t:HOODS[q].name,inv:q===h})),bb})});}}
    /* a lens is on: what the neighbourhood is like for that way of moving */
    if(S.lens==='bike'){const noP=ed.filter(e=>!EBK[e]&&EPED[e]!==1),busy=noP.filter(e=>EVSRC[e]<3&&EVEH[e]>=80),calm=noP.filter(e=>EVEH[e]<30),L=sumE(noP,()=>1)||1,bL=sumE(busy,()=>1),cs=sumE(calm,()=>1)/L*100,bk=ed.filter(e=>EBK[e]);
      if(!out.some(o=>o.k==='bike'))add({k:'bike',s:s.bikep>=med('bikep')?1:-1,w:1.2,t:s.bikep<1?'אין כאן שביל אופניים':Math.abs(s.bikep-med('bikep'))<4?'שביל אופניים בקילומטר אחד מכל '+['','','שניים','שלושה','ארבעה','חמישה','שישה','שבעה','שמונה'][Math.min(8,Math.max(2,Math.round(100/s.bikep)))]:pc(s.bikep)+' מהרחובות עם שביל אופניים',p:'**'+pc(s.bikep)+' מאורך הרחובות**. בשכונה הטיפוסית: '+pc(med('bikep'))+'.'+(()=>{const o=streetRank(bk,()=>1,200).sort((a,b)=>b.len-a.len)[0];return o?' הארוך שבהם: '+stL({nm:protoDisp(o.s),ed:strEd(bk,o.s)})+'.':'';})(),v:V_.bars([{l:'כאן',v:s.bikep},{l:'שכונה טיפוסית',v:med('bikep'),c:'#a8a49a'}],null,pc),src:null,m:()=>({layers:[{ed:bk,col:'#121212',w:1}],flow:bk.length?[{ed:bk,kind:'bike',gap:40,v:60}]:[],bb:HOODS[h].bb})});
      if(bL>=250){const rk=streetRank(busy,e=>EVEH[e]*100,120).sort((a,b)=>b.v*b.len-a.v*a.len).slice(0,3);add({k:'mix',s:-1,w:1.1+Math.min(1,bL/6000),t:fmtM(bL)+' של כבישים סואנים בלי שביל',p:'8,000 כלי רכב ביום ומעלה, **ואין איפה לרכוב בנפרד מהם**'+(rk.length?': '+and(rk.map(o=>stL({nm:protoDisp(o.s),ed:strEd(busy,o.s)}))):'')+'.',v:rk.length?V_.bars(rk.map(o=>({l:protoDisp(o.s),v:o.v,c:colRG(0.06)})),null,nice)+'<p class="v-n">כלי רכב ביום</p>':'',src:null,m:()=>({leg:[[colRG(0.05),'סואן, בלי שביל'],['#121212','שביל']],layers:[{ed:bk,col:'#121212',w:.8},{ed:busy,col:colRG(0.05),w:1.3,delay:300}],flow:[{ed:busy,kind:'car',gap:26,v:78}],bb:HOODS[h].bb})});}
      if(cs>=45)add({k:'calm',s:1,w:0.9+cs/200,t:pc(cs)+' מהרחובות שקטים מספיק בלי שביל',p:'פחות מ-3,000 כלי רכב ביום. **ברחוב כזה רוכבים על הכביש**, ולא צריך לסלול שביל.',v:V_.carsper(3).replace('תושב אחד מול','רוכב אחד מול')+'<p class="v-n">כל מכונית: 1,000 כלי רכב ביום, לכל היותר</p>',src:null,m:()=>({leg:[[colRG(0.92),'עד 3,000 כלי רכב ביום']],layers:[{ed:calm,col:colRG(0.92),w:.8}],flow:[{ed:calm,kind:'bike',gap:60,v:50,max:16}],bb:HOODS[h].bb})});}
    if(S.lens==='transit'){const ok=ed.filter(e=>OB&&obOK(e)&&EBUSP[e]>0),busy=ed.filter(e=>EBUSP[e]>=120),no=busy.filter(e=>!EBL[e]),bL=sumE(busy,()=>1);let d=0,t=0;for(const e of ok){d+=EW[e];t+=EW[e]/OBV[e];}const v=t?d/t:0;let dep=0,ns=0;const pts=[];for(let i=0;i<NSTOP;i++)if(K.inH(BUSSTOPS.xy[2*i],BUSSTOPS.xy[2*i+1])===h){ns++;dep+=BUSSTOPS.peak[i]/2;pts.push({x:BUSSTOPS.xy[2*i],y:BUSSTOPS.xy[2*i+1],r:5+Math.sqrt(BUSSTOPS.peak[i]),fill:'#fff'});}
      if(d>=600)add({k:'speed',s:v>=17?1:-1,w:1.3,t:v<14.5?'על אופניים מגיעים כאן לפני האוטובוס':v<16.5?'האוטובוס מהיר כאן בדיוק כמו אופניים':'האוטובוס כאן נוסע ב-'+Math.round(v)+' קמ״ש',p:'בשעות הבוקר האוטובוסים נוסעים כאן בממוצע **'+Math.round(v)+' קמ״ש**, כולל עצירות. רכיבה רגועה: 15 קמ״ש, בלי לספור רמזורים. המהירות נמדדה לפי מיקומי האוטובוסים, 14–17.12.2026.',v:V_.bars([{l:'אוטובוס',v,c:colSpeed(v)},{l:'אופניים',v:15,c:'#77746c'},{l:'הליכה',v:4.8,c:'#a8a49a'}],null,x=>(x<10?x.toFixed(1):Math.round(x))+' קמ״ש'),src:null,m:()=>({leg:[['ramp',['איטי','מהיר']]],layers:[{ed:ok,by:e=>colSpeed(OBV[e]),w:1.1}],flow:[{ed:ok,kind:'bus',gap:80,v:44,max:12}],bb:HOODS[h].bb})});
      const six=ed.filter(e=>EBUSP[e]/2>=6),ln6=sumE(six,()=>1)>=600?shareE(six,e=>EBL[e]):NaN;/* the threshold of the index */
      if(bL>=300)add({k:'lane',s:no.length&&sumE(no,()=>1)/bL>=0.35?-1:1,w:1.1,t:(q=>q>=97?'אף רחוב עמוס כאן לא קיבל נת״צ':q<3?(ln6<50?'נת״צ רק בצירים הכי עמוסים':'לכל רחוב עמוס יש כאן נת״צ'):pc(q)+' מהרחובות העמוסים בלי נת״צ')(sumE(no,()=>1)/bL*100),p:'ברחובות שבהם עוברים **60 אוטובוסים ומעלה** בשעת שיא'+(no.length?'.':' יש נת״צ.')+(ln6===ln6&&ln6<50?' בכל הרחובות עם 6 ומעלה: רק **'+pc(ln6)+' מהאורך עם נת״צ**.':'')+(()=>{const o=streetRank(no,()=>1,150).sort((a,b)=>b.len-a.len)[0];return o?' הקטע הארוך בלי נת״צ: '+stL({nm:protoDisp(o.s),ed:strEd(no,o.s)})+'.':'';})(),v:V_.bus(60,!no.length,v||14),src:null,m:()=>({leg:[[colRG(0.95),'עמוס, עם נת״צ'],[colRG(0.05),'עמוס, בלי נת״צ']],layers:[{ed:busy.filter(e=>EBL[e]),col:colRG(0.95),w:1.2},{ed:no,col:colRG(0.05),w:1.3,delay:350}],flow:[{ed:no.length?no:busy,kind:'bus',gap:52,v:44}],bb:HOODS[h].bb})});
      if(ns)add({k:'stops',s:0,w:0.8,t:nice(dep)+' אוטובוסים בשעת שיא',p:'יוצאים מ-**'+ns+' תחנות** בתוך השכונה, לפי לוח הזמנים הרשמי של יום שלישי 22.12.2026. עיגול גדול: יותר יציאות.',v:V_.bus(dep/Math.max(1,ns/2),false,v||14),src:null,m:()=>({rings:pts,bb:HOODS[h].bb})});
      if(!out.some(o=>o.k==='rail')&&res&&s.rail10===s.rail10)add({k:'rail',s:0,w:1,t:pc(s.rail10)+' גרים ליד תחנת רכבת או רק״ל',p:'עד 10 דקות הליכה. בשכונה הטיפוסית: **'+pc(med('rail10'))+'**.',v:V_.move(med('rail10'),s.rail10,'שכונה טיפוסית','כאן','%'),src:null,m:()=>({leg:[['ramp',['20 דק׳','0']]],layers:[{ed,by:e=>{const D_=S.future?D.rail_future:D.rail_now;return colMin((D_[E[2*e]]+D_[E[2*e+1]])/160);},w:.8}],bb:HOODS[h].bb})});}
    /* choose: the three conditions, then the strongest points, with at least one strength and no subject twice; the one fix closes */
    const LK=LENSK[S.lens]||null,inL=LK?out.filter(o=>LK.includes(o.k)||o.k==='peer'&&LK.includes(o.on)):out;
    const w0=inL.find(o=>o.k==='whole'),rest=inL.filter(o=>o.k!=='whole').sort((a,b)=>b.w-a.w),take=[];const CL={sun:'shade',cars:'noise'};let g=0,b=0;
    for(const o of rest){if(take.length>=5)break;const kk=CL[o.k]||o.k;if(take.some(q=>(CL[q.k]||q.k)===kk||(o.k==='peer'&&q.k==={bikep:'bike',shade:'shade',act:'shops',need10:'needs',g300:'green',rail10:'rail'}[o.on])))continue;if(o.s<0&&b>=3||o.s>0&&g>=2||o.sid!=null&&take.some(q=>q.sid===o.sid))continue;take.push(o);if(o.s>0)g++;if(o.s<0)b++;}
    if(!g&&!(w0&&w0.s>0)){const q=rest.find(o=>o.s>0&&!take.includes(o));if(q){if(take.length>=5)take.pop();take.push(q);}}
    take.sort((a,b)=>b.w-a.w);
    const list=(w0?[w0]:[]).concat(take);
    const fx=hoodFix(h,list);if(fx)list.push(fx);return list;}
  /* the one fix that would help the neighbourhood most, by the catalogue's own rank; a row of trees never leads */
  const FOR={wall:['crossing','stop_move'],cars:['crossing','road_diet'],noise:['road_diet','slow30','noise_src','bus_lane'],lots:['lot_front'],shops:['lot_front','pedestrian'],bike:['bike_link','road_diet','contraflow','path_upgrade'],bus:['bus_lane','bus_paint'],lane:['bus_lane','bus_paint'],speed:['bus_lane','bus_paint'],mix:['road_diet','bike_link','contraflow','path_upgrade'],cross:['crossing','stop_move'],life:['lot_front','pedestrian'],wide:['road_diet','sidewalk']};
  function hoodFix(h,list){let L=[];try{L=fixesFor(new Set(K.ED[h]));}catch(e){}L=L.filter(o=>o.type!=='trees'&&K.inH(o.x,o.y)===h&&(!S.lens||((FIX_TYPES[o.type]||{}).lens||[]).includes(S.lens)));let f=null;for(const c of list){if(c.s>0||!FOR[c.k])continue;f=L.find(o=>FOR[c.k].includes(o.type));if(f)break;}f=f||L[0];return f?fixClaim(f):null;}
  function fixClaim(f,own){const t=mlText(own?FIX.titleOf(f):FIX.nameOf(f)),ed=Array.from(f.ed),eff=(f.effect||[])[0],lt=Array.from(f.lt||[]);const pt=String(f.story).split('. '),st=((mlText(pt[0]).length<70&&pt[1]?pt[0]+'. '+pt[1]:pt[0])).replace(/\.$/,'')+'.';
    return{k:'fix',s:1,w:0,t:'אם עושים כאן דבר אחד: '+t,p:st+(f.gain&&f.gain.v>=20&&f.gain.unit==='תושבים'&&!/תושבים/.test(st)?' **'+nice(f.gain.v)+' תושבים** '+f.gain.label+'.':''),v:eff?'<div class="v-ba"><div><small>היום</small><b>'+esc(eff[1]==='—'?'0':eff[1])+'</b></div><i aria-hidden="true"></i><div class="to"><small>אחרי</small><b>'+esc(eff[2])+'</b></div><p class="v-n">'+esc(eff[0])+'</p></div>':'',src:null,fix:()=>({title:'לכרטיס ההצעה: לפני ואחרי',go:()=>fixCard(f.i)}),
      m:()=>({layers:[{ed:lt,col:'#77746c',w:.7},{ed,col:colRG(0.95),w:1.6,delay:lt.length?300:0}],rings:[{x:f.x,y:f.y,r:20,fill:'rgba(255,255,255,.6)'}],fitEd:ed})};}
  /* ---------- claims of a street ---------- */
  /* the shade along the street: one tree for each stretch, as large as the shade there; an empty circle where there is none */
  V_.treeline=r=>{const nb=r.bins.length,n=Math.min(26,Math.max(6,nb)),W0=312,st=W0/n;let g='<rect y="26" width="312" height="9" fill="'+TOK.ill.side+'"/><rect y="35" width="312" height="7" fill="'+TOK.ill.road+'"/>';for(let i=0;i<n;i++){let s=0,k=0;for(let j=Math.floor(i*nb/n);j<Math.max(Math.floor(i*nb/n)+1,Math.floor((i+1)*nb/n));j++)if(r.bins[j]){s+=r.bins[j][2];k++;}if(!k)continue;const v=s/k,x=W0-(i+0.5)*st,rr=cap(Math.sqrt(v/100)*Math.min(15,st*0.95),0,15);
      g+=v<8?'<circle class="nd" style="--i:'+i+'" cx="'+x.toFixed(1)+'" cy="21" r="2.4" fill="none" stroke="'+colRG(0.12)+'" stroke-width="1.6"/>':'<g class="tr" style="--i:'+i+'">'+treeUse(x,20,Math.max(4,rr),i)+'</g>';}
    const en=r.dir==='ns'?['דרום','צפון']:['מערב','מזרח'];return '<svg class="v-s" viewBox="0 0 312 44" role="img" aria-label="הצל לאורך הרחוב">'+g+'</svg><div class="v-ends"><span>'+en[0]+'</span><span>עיגול אדום: בלי צל</span><span>'+en[1]+'</span></div>';};
  /* two people and the width between them, with the 25 m at which a face is still recognised */
  V_.face=w=>{const W0=312,mx=Math.max(60,w*1.12),X=v=>W0-14-v/mx*(W0-28),p=(x,f)=>'<g transform="translate('+x.toFixed(1)+' 0)"><circle cx="0" cy="16" r="6" fill="'+f+'"/><path d="M0 23V42M0 41l-5 15M0 41l5 15M-7 30h14" stroke="'+f+'" stroke-width="3" stroke-linecap="round"/></g>';
    return '<svg class="v-s" viewBox="0 0 312 108" role="img" aria-label="'+w+' מטר מחזית לחזית"><text x="'+X(w/2).toFixed(1)+'" y="14" text-anchor="middle" font-size="14" font-weight="700" fill="#121212" style="direction:rtl">'+w+' מ׳</text><path d="M'+X(0)+' 19v8M'+X(w).toFixed(1)+' 19v8M'+X(0)+' 23H'+X(w).toFixed(1)+'" fill="none" stroke="#121212"/><g transform="translate(0 24)"><path d="M'+X(0)+' 60H'+X(w).toFixed(1)+'" stroke="#121212"/><rect x="'+X(25).toFixed(1)+'" y="56" width="'+(X(0)-X(25)).toFixed(1)+'" height="8" fill="'+colRG(0.92)+'"/>'+p(X(0),'#121212')+'<g opacity="'+(w>25?0.28:1)+'">'+p(X(w),'#121212')+'</g><text x="'+Math.min(244,X(12.5)).toFixed(1)+'" y="79" text-anchor="middle" font-size="12" fill="#44423d" style="direction:rtl">עד 25 מ׳ מזהים פנים</text></g></svg>';};
  const ADJ3=['מוצל','חי','שקט'];
  function wholeTitle(q){const y=ADJ3.filter((a,i)=>q[i]),n=ADJ3.filter((a,i)=>!q[i]);return y.length===3?'רחוב שלם: מוצל, חי ושקט':!y.length?'לא מוצל, לא חי, לא שקט':cap0(and(y))+', אבל לא '+(n.length>1?n.join(' ולא '):n[0]);}
  const cap0=t=>t;
  function streetClaims(r){const F=NARR.of(r),ed=Array.from(r.edges),out=[],sd=hash(r.name||''),nm=r.name;const add=o=>{if(o&&o.t&&o.p)out.push(o);};const m_=v=>nice(v)+' מ׳',isP=F.ped>0.5;const bbR=edBB(ed);
    const c=c3(ed),R=c3city(),q=c.s.map(v=>v>=0.5);const rn=NARR.run(r,(b,k)=>b&&b[2]>=50&&b[3]>=3);
    add({k:'whole',s:c.all>=0.35?1:c.all>=R.all?0:-1,w:2,t:wholeTitle(q),p:(c.all>=0.02?'**'+pc(c.all*100)+' מאורך הרחוב** עומדים בשלושת התנאים יחד':'**אין בו קטע** שעומד בשלושת התנאים יחד')+'. בכל העיר: '+pc(R.all*100)+'.'+(q.filter(Boolean).length===2?' חסר לו רק **'+C3[q.indexOf(false)].w+'**.':''),v:V_.three(c,R.all),src:'love',sets:c,
      m:()=>({leg:[[colRG(0.95),'מוצל, חי ושקט'],['#77746c','שניים מתוך שלושה']],layers:[{ed:ed.filter(e=>!whole(e)),by:e=>n3(e)===2?'#77746c':'#c9c4b8',w:1},{ed:c.edAll,col:colRG(0.95),w:1.5,delay:350}],bb:bbR})});
    if(!isP){const b=NARR.barrier(r,F);if(b){add({k:'wall',s:-1,w:1.15+(0.45-F.c_xing),t:'מפריד בין '+b.a+' '+le(b.b),p:'**כ-'+nice(F.veh)+' כלי רכב ביום** בין '+NARR.hoodLink(b.a)+' '+NARR.le0(b.b)+', ו'+ML('קשה לחצות',{ed:b.weak})+' ביניהן.'+(()=>{const a=NARR.better(r,F);return a?' ב'+NARR.stLink(a)+' התנועה דומה, ושם יש איפה לחצות כל '+m_(a.blk)+' לכל היותר. **אפשר גם אחרת**.':'';})(),v:V_.wall({a:b.a,b:b.b,road:nm,n:Math.max(0,Math.round(r.len/Math.max(120,F.block||300))),veh:F.veh}),src:'blocks',
        m:()=>({layers:[{ed,col:'#77746c',w:1},{ed:b.weak,col:'#121212',w:1.6,delay:300}],flow:[{ed,kind:'car',gap:28,v:80}],labels:[b.ai,b.bi].filter(i=>i>=0).map(i=>({x:HOODS[i].c[0],y:HOODS[i].c[1],t:HOODS[i].name})),bb:(()=>{const q=bbR.slice();return q;})()})});}
      /* crossing: the longest gap, drawn to scale */
      const o=ed.map((e,j)=>[r.pos[j],LBLOCK[e]]).sort((a,b)=>a[0]-b[0]),xs=[0];for(let i=1;i<o.length;i++)if(o[i][1]!==o[i-1][1]&&o[i][0]-xs[xs.length-1]>35)xs.push(o[i][0]);xs.push(r.len);
      if(F.block>=F.std*1.5&&F.blockAt){const g=F.blockAt,wh=NARR.where(r,g[0],g[1]);add({k:'cross',s:-1,w:0.8+Math.min(0.6,(F.block/F.std-1.5)/3)+(F.veh>=10000?0.15:0)-(F.veh<3000?0.45:0),t:m_(F.block)+(F.veh<3000?' בלי פנייה אחת':' בלי מקום לחצות'),p:(wh?cap0(wh)+' ':'')+(F.std===200?'אין רמזור או צומת מלא':'אין צומת')+' לאורך **'+m_(F.block)+'**. התקן ל'+(F.std===200?'כביש ראשי':'רחוב מקומי')+': '+F.std+' מ׳.'+(F.corr&&F.veh>=6000?' ומי שבכל זאת חוצים עוברים '+F.corr+' מ׳ מחזית לחזית.':''),v:V_.cross(r.len,xs,[Math.max(0,g[0]),Math.max(0,g[0])+F.block].map(v=>Math.min(r.len,v)),F.veh),src:'blocks',
          m:()=>{const w=mlSpan(r,g[0],g[1]);return{layers:[{ed,col:'#a8a49a',w:.9},{ed:w,col:colRG(0.05),w:1.6,delay:300}],flow:[{ed,kind:'car',gap:30,v:70}],fitEd:w};}});}
      else if(F.c_xing<0.4&&F.veh>=8000&&F.corr)add({k:'cross',s:-1,w:0.8+(0.4-F.c_xing),t:'לחצות כאן: '+F.corr+' מ׳ של כביש ומדרכות',p:'מחזית לחזית יש **'+F.corr+' מ׳**, מול כ-'+nice(F.veh)+' כלי רכב ביום.',v:V_.cross(r.len,xs,[0,F.block||r.len/3],F.veh),src:'blocks',m:()=>({layers:[{ed,by:e=>colRG(CF.xing[e]===CF.xing[e]?CF.xing[e]:0.5),w:1.2}],flow:[{ed,kind:'car',gap:28,v:76}],bb:bbR})});
      else if(F.c_xing>=0.7&&F.veh>=6000)add({k:'cross',s:1,w:0.6,t:'סואן, ובכל זאת קל לחצות',p:'כ-'+nice(F.veh)+' כלי רכב ביום, ועדיין יש מקום לחצות **כל '+m_(F.block)+' לכל היותר**'+(F.blvd>0.5?', בשני שלבים: דרך שביל ההליכה שבאמצע':'')+'.',v:V_.cross(r.len,xs,[xs[0],xs[1]],F.veh),src:'blocks',m:()=>({layers:[{ed,by:e=>colRG(CF.xing[e]===CF.xing[e]?CF.xing[e]:0.5),w:1.2}],flow:[{ed,kind:'car',gap:28,v:76}],bb:bbR})});}
    /* noise, with what it does to the score */
    {const DB=Math.round(F.db),pw=Math.round(meanE(ed,e=>noisePts(ENDB[e]))),eff=pw?' הרעש '+(pw>0?'מוסיף '+pw:'מוריד '+(-pw))+' נקודות '+(pw>0?'ל':'מ')+'ציון ההליכה.':'';
      if(F.db>=64&&!isP)add({k:'noise',s:-1,w:0.55+cap((F.db-64)/9,0,0.7),t:F.db>=69?'רעש שנשמע '+(F.db>=69.6?'פי שלושה':'פי שניים וחצי')+' מהסף':'הרעש בולע את הרחוב',p:'**'+LRI(DB+' dB')+' על המדרכה**'+(F.veh<1500&&F.bus<20?', מהרחובות שמסביב'+(F.veh?': ברחוב עצמו עוברים רק כ-'+nice(F.veh)+' כלי רכב ביום':''):F.veh?', '+(F.bus>=30?'ממכוניות ומאוטובוסים: ':'')+'כ-'+nice(F.veh)+' כלי רכב ביום'+(F.bus>=30?' ו-'+Math.round(F.bus)+' אוטובוסים בשעת שיא לכל כיוון':''):', מהרחובות שמסביב')+'. סף המטרד של ארגון הבריאות העולמי הוא '+LRI('55')+(F.db>=69?', וכל 10 dB נוספים נשמעים בערך כפול':'')+'.'+eff,v:V_.wave(F.db),src:F.veh>=8000?'traffic':null,fix:()=>({title:'הרעש לאורך הרחוב',go:()=>focusComp(r,'noise'),plain:1,ck:'noise'}),m:()=>({leg:[['ramp',[LRI('76 dB'),'52']]],layers:[{ed,by:e=>colRG(cap(1-(ENDB[e]-52)/24,0,1)),w:1.4}],flow:[{ed,kind:'car',gap:26,v:80}],bb:bbR})});
      else if(F.db<=58)add({k:'noise',s:1,w:0.5+cap((58-F.db)/12,0,0.4),t:'שקט. כאן אפשר לדבר ברחוב',p:'**'+LRI(DB+' dB')+' על המדרכה**'+(F.veh?', כ-'+nice(Math.max(F.veh,100))+' כלי רכב ביום':'')+'. בכל העיר הממוצע הוא '+LRI(Math.round(meanE(CITY.all,e=>ENDB[e]))+' dB')+'.'+eff,v:V_.wave(F.db),src:null,fix:()=>({title:'הרעש לאורך הרחוב',go:()=>focusComp(r,'noise'),plain:1,ck:'noise'}),m:()=>({leg:[['ramp',[LRI('76 dB'),'52']]],layers:[{ed,by:e=>colRG(cap(1-(ENDB[e]-52)/24,0,1)),w:1.4}],bb:bbR})});}
    /* shade along it */
    {const ex=NARR.run(r,b=>b&&b[2]<10),L=ex?ex[1]-ex[0]:0,m=()=>({leg:[['ramp',['0% צל','60%+']]],layers:[{ed,by:e=>colRG(Math.min(1,SH[e]/60)),w:1.4}],flow:[{ed,kind:'walk',gap:26,v:26}],bb:bbR});
      if(F.shade>=52)add({k:'shade',s:1,w:0.55+(F.shade-52)/90,t:F.shade>=75?'רחוב שלם מתחת לעצים':'רוב הדרך בצל',p:'**'+pc(F.shade)+' מהמדרכות בצל עצים**. בכל העיר: '+pc(meanE(CITY.all,e=>SH[e]))+'.'+(L>=200?' החריג: '+NARR.where(r,ex[0],ex[1])+', '+m_(L)+' חשופים.':''),v:V_.treeline(r),src:'shade',m});
      else if(L>=200&&F.shade>8)add({k:'shade',s:-1,w:0.6+Math.min(0.35,L/2500)+(25-Math.min(25,F.shade))/60,t:m_(L)+' בלי עץ אחד',p:cap0(NARR.where(r,ex[0],ex[1]))+' הולכים בשמש: **אין עץ שמצל על המדרכה**. בשאר הרחוב '+(()=>{let s=0,w=0;r.edges.forEach((e,j)=>{if(r.pos[j]<ex[0]||r.pos[j]>ex[1]){s+=SH[e]*EW[e];w+=EW[e];}});return w>50?pc(s/w)+' בצל':'המצב טוב יותר';})()+'.',v:V_.treeline(r),src:'shade',m});
      else if(F.shade<=26)add({k:'shade',s:-1,w:0.6+(26-F.shade)/50,t:F.shade<3?'אין צל. בכלל':'הרחוב הזה שייך לשמש',p:(F.shade<1?'**אין עץ אחד שמצל על המדרכה**':'רק **'+pc(F.shade)+' מהמדרכות בצל עצים**')+'. בכל העיר: '+pc(meanE(CITY.all,e=>SH[e]))+'.',v:V_.treeline(r),src:'shade',m});}
    /* life on the ground floor */
    {const best=NARR.run(r,b=>b&&b[3]>=6),dead=NARR.run(r,b=>b&&b[3]===0),avg=meanE(CITY.all,e=>LACT[e]/10),m=()=>({layers:[{ed,by:e=>LACT[e]>=60?'#121212':LACT[e]>=20?'#77746c':'#c9c4b8',w:1.3}],flow:F.act>=6?[{ed:ed.filter(e=>LACT[e]>=60),kind:'walk',gap:14,v:25,min:60}]:[],bb:bbR});
      const one=F.one;
      const noDoor=(F.main>0.5||F.veh>=8000)&&F.act<2.5&&dead&&dead[1]-dead[0]>=150;
      if(one&&F.act>=2&&!noDoor)add({k:'life',s:0,w:0.6+Math.min(0.35,one.n/200),t:one.n+' עסקים בכתובת אחת',p:(one.n===one.all?'**כל '+one.n+' העסקים של הרחוב**':'**'+one.n+' מתוך '+one.all+' העסקים של הרחוב**')+' רשומים ב'+ML('כתובת אחת',{pts:[[one.x,one.y,18]]})+ONENM(one)+'. '+ONETXT(one),v:V_.oneAddr(one.n,one.all),src:'front',m:()=>({...m(),flow:[],labels:[{x:one.x,y:one.y,t:one.n+' עסקים'}]})});
      else if(F.act>=8)add({k:'life',s:1,w:0.6+Math.min(0.5,F.act/40),t:F.act>=16?'חנות אחרי חנות אחרי חנות':'רחוב שיש בו למה לעצור',p:'**'+Math.round(F.act)+' עסקים פתוחים לרחוב בכל 100 מ׳**. ממוצע העיר: '+Math.max(1,Math.round(avg))+'.'+(best&&best[1]-best[0]>=150&&best[1]-best[0]<r.len*0.85?' הרצף הצפוף ביותר: '+NARR.where(r,best[0],best[1])+'.':''),v:V_.front(F.act,avg,'ממוצע העיר'),src:'front',m});
      else if(noDoor)add({k:'life',s:-1,w:0.65+Math.min(0.35,(dead[1]-dead[0])/2500),t:m_(dead[1]-dead[0])+' בלי דלת אחת שנפתחת לרחוב',p:cap0(NARR.where(r,dead[0],dead[1]))+' **אין עסק אחד** שפתוח לרחוב. הולכים כאן רק כדי לעבור.',v:V_.front(F.act,avg,'ממוצע העיר'),src:'front',m});
      else if(F.veh<3000&&F.act<2)add({k:'life',s:0,w:0.32,t:'רחוב של בתים, לא של חנויות',p:'כמעט אין כאן עסקים, וברחוב מגורים זה בסדר: **בעדשת ההליכה עסקים ברחוב מקומי רק מוסיפים נקודות**.',v:V_.front(F.act,avg,'ממוצע העיר'),src:null,m});}
    if(!isP&&F.corr>=45)add({k:'wide',s:-1,w:0.6+Math.min(0.3,(F.corr-45)/60),t:'רחב מכדי לזהות מי עומד ממול',p:'**'+F.corr+' מ׳ מחזית לחזית**. עד 25 מ׳ עוד אפשר לזהות פנים בצד השני, לפי האדריכל יאן גל.',v:V_.face(F.corr),src:null,m:()=>({layers:[{ed,col:'#121212',w:1.8}],bb:bbR})});
    else if(!isP&&F.corr&&F.corr<=20&&F.veh<8000)add({k:'wide',s:1,w:0.42,t:'צר, בגודל של אנשים',p:'**'+F.corr+' מ׳ מחזית לחזית**: מזהים פנים מצד לצד. רוב הרחובות האהובים בישראל צרים מ-20 מ׳.',v:V_.face(F.corr),src:'blocks',m:()=>({layers:[{ed,col:'#121212',w:1.2}],flow:[{ed,kind:'walk',gap:30,v:24}],bb:bbR})});
    /* bikes */
    {const B=NARR.bikeBit(F),bk=ed.filter(e=>EBK[e]),nb=ed.filter(e=>!EBK[e]),gap=NARR.run(r,(b,k)=>b&&!(ed.some((e,j)=>EBK[e]&&Math.floor(r.pos[j]/50)===k)));const m=()=>({leg:[['#121212','יש שביל'],[F.bpath>0.2?colRG(0.05):'#c9c4b8','אין שביל']],layers:[{ed:nb,col:F.bpath>0.2?colRG(0.05):'#c9c4b8',w:.9},{ed:bk,col:'#121212',w:1.4,delay:250}],flow:bk.length?[{ed:bk,kind:'bike',gap:34,v:60,min:60}]:[],bb:bbR});
      if(F.bpath>=0.2&&F.bpath<0.8&&gap&&gap[1]-gap[0]>=150)add({k:'bike',s:-1,w:0.72,t:'השביל נעלם באמצע הדרך',p:cap0(NARR.where(r,gap[0],gap[1]))+' **אין שביל**: '+m_(gap[1]-gap[0])+' שבהם הרוכבים יורדים לכביש'+(F.veh?', עם כ-'+nice(F.veh)+' כלי רכב ביום':'')+'.',v:V_.gap({t:m_(gap[1]-gap[0]),n:nm}),src:null,m});
      else if(F.bpath>=0.8)add({k:'bike',s:F.old>=0.5?0:1,w:F.old>=0.5?0.5:0.58,t:F.old>=0.5?'שביל אופניים שגונב מקום מהמדרכה':'רוכבים בו מקצה לקצה',p:mlText(B.t).split('. ')[0]+'.',v:'',src:null,m});
      else if(F.bpath<0.2&&(F.veh>=6000||F.bus>=20)&&!isP)add({k:'bike',s:-1,w:0.55+Math.min(0.25,F.veh/80000),t:F.veh>=6000?'רוכבי אופניים? בין '+nice(F.veh)+' מכוניות':'רוכבי אופניים? בין '+Math.round(F.bus)+' אוטובוסים בשעה',p:'**אין שביל**, והרוכבים חולקים את הכביש עם כ-'+nice(F.veh)+' כלי רכב ביום'+(F.bus>=6?' ו-'+Math.round(F.bus)+' אוטובוסים בשעת שיא לכל כיוון':'')+'.',v:V_.carsper(Math.min(30,F.veh/1000)).replace('תושב אחד מול','רוכב אחד מול').replace('<div class="v-cp"','<div class="v-cp" data-k="1000"')+'<p class="v-n">כל מכונית: 1,000 כלי רכב ביום</p>',src:null,m});}
    /* buses */
    {const b=Math.round(F.bus);if(b>=20){const has=F.lane>=0.8,mid=!has&&F.lane>=0.2,sp=F.speed?Math.round(F.speed):0,no=mid?longRun(binVals(r,e=>EBUSP[e]/2>=6?(EBL[e]?1:0):NaN),v=>v<0.5):null;add({k:'bus',s:has?1:-1,w:0.5+Math.min(0.4,b/220)+(has?0:0.12),t:has?b+' אוטובוסים בשעה, ולכולם נתיב משלהם':mid?'הנת״צ נגמר באמצע הרחוב':'האוטובוס מחכה בתור עם המכוניות',p:'**'+b+' אוטובוסים בשעת שיא** לכל כיוון'+(has?', עם נת״צ':mid?', ונת״צ ב-'+pc(F.lane*100)+' מהרחוב':', בלי נת״צ')+'.'+(no&&no[1]-no[0]>=100?' '+cap0(NARR.where(r,no[0],no[1]))+' האוטובוסים נוסעים '+m_(no[1]-no[0])+' בתור עם המכוניות.':'')+(sp?' המהירות הממוצעת בבוקר: **'+sp+' קמ״ש**, כולל עצירות.':''),v:V_.bus(b,has,sp),src:null,m:()=>({leg:[[colRG(0.95),'עם נת״צ'],[colRG(0.08),'בלי נת״צ']],layers:[{ed,by:e=>EBL[e]?colRG(0.95):EBUSP[e]/2>=6?colRG(0.08):'#c9c4b8',w:1.4}],flow:[{ed,kind:'bus',gap:52,v:44}],bb:bbR})});}}
    /* light rail */
    {const now=F.rail,fr=(()=>{const ok=ed.filter(e=>FRAILM[e]<60000);return ok.length?meanE(ok,e=>FRAILM[e]):65000;})();if(!S.future&&now-fr>=500&&fr<=600)add({k:'rail',s:1,w:0.66,t:'ב-2031 תחנת רק״ל מעבר לפינה',p:'התחנה הקרובה של רכבת או רק״ל נמצאת היום במרחק **'+(now>5000?'יותר מ-5 ק״מ':m_(now))+'** הליכה. עם הקו הסגול והקו הירוק: **'+(fr<=60?'ממש כאן':m_(fr))+'**.',v:V_.bars([{l:'היום',v:Math.min(now,5000),c:'#a8a49a'},{l:'2031',v:Math.max(fr,30),c:colRG(0.95)}],null,v=>m_(v)),src:null,m:()=>{const st=P.rail_future,p=[];for(let i=0;i<st.n.length;i++){const l=st.l[i],x=st.xy[2*i],y=st.xy[2*i+1];if((l==='סגול'||l==='ירוק')&&x>bbR[0]-500&&x<bbR[2]+500&&y>bbR[1]-500&&y<bbR[3]+500)p.push({x,y,n:st.n[i]});}return{layers:[{ed,col:'#121212',w:1.3}],rings:p.map(o=>({x:o.x,y:o.y,r:22,fill:'#fff'})),labels:p.slice(0,6).map(o=>({x:o.x,y:o.y,t:o.n.split(' · ').pop(),dy:22})),bb:bbR};}});}
    /* everyday needs */
    if(F.needs){const far=F.needs[0];if(far[1]<=7)add({k:'needs',s:1,w:0.42,t:'כל היום-יום עד '+Math.ceil(far[1])+' דק׳ הליכה',p:'ממכולת ועד גן ילדים: **כל שבעת הצרכים היומיים** במרחק של עד '+Math.ceil(far[1])+' דק׳ הליכה.',v:V_.ruler(F.needs),src:null,m:()=>({layers:[{ed,col:'#121212',w:1.3}],rings:[].concat(...DAILY.map(k=>{const p=P[k];let bi=-1,bd=1e9;for(let i=0;i<p.node.length;i++){const d=Math.hypot(p.xy[2*i]-(bbR[0]+bbR[2])/2,p.xy[2*i+1]-(bbR[1]+bbR[3])/2);if(d<bd){bd=d;bi=i;}}return bi<0?[]:[{x:p.xy[2*bi],y:p.xy[2*bi+1],r:14,fill:'#fff',lab:CAT[k].one}];})),labels:DAILY.map(k=>{const p=P[k];let bi=-1,bd=1e9;for(let i=0;i<p.node.length;i++){const d=Math.hypot(p.xy[2*i]-(bbR[0]+bbR[2])/2,p.xy[2*i+1]-(bbR[1]+bbR[3])/2);if(d<bd){bd=d;bi=i;}}return{x:p.xy[2*bi],y:p.xy[2*bi+1],t:CAT[k].one,dy:20};})})});
      else if(far[1]>=11)add({k:'needs',s:-1,w:0.55+Math.min(0.3,(far[1]-11)/20),t:'חסר במרחק הליכה: '+CAT[far[0]].label,p:'עד '+CAT[far[0]].label+' הולכים מכאן **'+fmtMin(far[1])+'**'+(F.needs[1]&&F.needs[1][1]>=11?', ועד '+CAT[F.needs[1][0]].label+' '+fmtMin(F.needs[1][1]):'')+'.',v:V_.ruler(F.needs),src:null,m:()=>({layers:[{ed,col:'#121212',w:1.3}],bb:bbR})});}
    if(F.bpath<0.2&&F.veh&&F.veh<3000&&!isP)add({k:'calm',s:1,w:0.3,t:'רוכבים כאן גם בלי שביל',p:'עוברים בו כ-**'+nice(F.veh)+' כלי רכב ביום** בלבד. ברחוב כזה רוכבים על הכביש, ולא צריך לסלול שביל.',v:V_.carsper(Math.max(1,F.veh/1000)).replace('תושב אחד מול','רוכב אחד מול')+'<p class="v-n">כל מכונית: 1,000 כלי רכב ביום</p>',src:null,m:()=>({layers:[{ed,col:colRG(0.92),w:1.3}],flow:[{ed,kind:'bike',gap:46,v:56}],bb:bbR})});
    /* with a lens on, only what that lens is about */
    const LS_={walk:['whole','wall','cross','noise','shade','life','wide','needs'],bike:['bike','calm'],transit:['bus','rail']}[S.lens],inL=LS_?out.filter(o=>LS_.includes(o.k)):out.filter(o=>o.k!=='calm'),src_=inL.length?inL:out.filter(o=>o.k!=='calm');
    const w0=src_.find(o=>o.k==='whole'),rest=src_.filter(o=>o!==w0).sort((a,b)=>b.w-a.w),take=[];let g=0;
    for(const o of rest){if(take.length>=(r.len<350?3:5))break;if(o.k==='cross'&&take.some(q=>q.k==='wall')&&o.w<1)continue;if(o.k==='wide'&&take.some(q=>q.k==='wall'))continue;take.push(o);if(o.s>0)g++;}
    if(!g&&!(w0&&w0.s>0)){const q=rest.find(o=>o.s>0&&!take.includes(o));if(q){if(take.length>=5)take.pop();take.push(q);}}
    const list=(w0?[w0]:[]).concat(take);
    try{FIX.onStreet(r);const L=fixesFor(new Set(r.edges)).filter(f=>f.type!=='trees'&&(!S.lens||((FIX_TYPES[f.type]||{}).lens||[]).includes(S.lens))),own=L.find(f=>/^cat-/.test(f.id)||mlText(FIX.titleOf(f)).includes(nm))||null,cw=F.act<3?L.find(f=>f.type==='coast_walk'):null;let f=cw;if(!f)for(const c of list){if(c.s>0||!FOR[c.k])continue;f=L.find(o=>FOR[c.k].includes(o.type)&&(/^cat-/.test(o.id)||mlText(FIX.titleOf(o)).includes(nm)||o.ed.some(e=>ES[e]===r.sid)));if(f)break;}f=f||own;if(f)list.push(fixClaim(f,true));}catch(e){console.error(e);}
    return list;}

  /* ---------- claims of the whole city ---------- */
  /* the whole list is built once a year view; a lens keeps its own part of it */
  const CLENS={'':['whole','bus','rail','net','sun','dens','gap'],walk:['whole','sun','lots','dens','gap'],bike:['net','links','shadeb'],transit:['bus','speed','rail']};
  function cityClaims(){const k=CLENS[S.lens||'']||CLENS[''];return k.map(q=>cityAll().find(o=>o.k===q)).filter(Boolean);}
  let CC=null,CCF=-1;
  function cityAll(){if(CC&&CCF===S.future)return CC;CCF=S.future;const all=CITY.all,out=[],R=c3city(),bb=FIT;const add=o=>out.push(o);const big=(set,n)=>streetRank(set,()=>1,300).sort((a,b)=>b.len-a.len).slice(0,n).map(o=>{const e=Array.from(set).filter(q=>ES[q]===o.s);const p=e[e.length>>1];return{x:EMX[p],y:EMY[p],t:protoDisp(o.s)};});
    add({k:'whole',s:0,t:'רחוב שלם הוא דבר נדיר',p:'רחוב שטוב להיות בו הוא מוצל, חי ושקט **בבת אחת**. בתל אביב רק '+ML(pc(R.all*100)+' מהרחובות',{ed:R.edAll})+' עומדים בשלושת התנאים, '+Math.round(R.km)+' ק״מ'+(()=>{const m=new Map();for(const e of R.edAll){const h=EHOOD[e];if(h<NH)m.set(h,(m.get(h)||0)+EW[e]);}const t=[...m].sort((a,b)=>b[1]-a[1]).slice(0,3);return ', '+pc(t.reduce((q,x)=>q+x[1],0)/(R.km*1000)*100)+' מהם בשלוש שכונות: '+and(t.map(x=>NARR.hoodLink(HOODS[x[0]].name)));})()+'.',v:V_.three(R),src:'love',sets:R,m:()=>({leg:[[colRG(0.95),'מוצל, חי ושקט']],layers:[{ed:R.edAll,col:colRG(0.95),w:1.25,ms:1600,from:[0,0]}],labels:big(R.edAll,6),bb})});
    {const busy=all.filter(e=>EBUSP[e]>=120),no=Array.from(busy).filter(e=>!EBL[e]),L=sumE(busy,()=>1),n=sumE(no,()=>1),ok=Array.from(no).filter(e=>obOK(e)),sp=ok.length?ok.reduce((a,e)=>a+EW[e],0)/ok.reduce((a,e)=>a+EW[e]/OBV[e],0):0;
      add({k:'bus',s:-1,t:'האוטובוס מחכה בתור עם המכוניות',p:'**'+pc(n/L*100)+' מהרחובות העמוסים באוטובוסים** הם בלי נת״צ: רחובות עם 60 אוטובוסים ומעלה בשעת שיא.'+(OB&&OB.sum&&OB.sum.ratio_lane!=null?' הפקק מאריך בהם את הנסיעה ב-'+Math.round((1/OB.sum.ratio_nolane-1)*100)+'%, ובמקטעים עם נת״צ ב-'+Math.round((1/OB.sum.ratio_lane-1)*100)+'%, לעומת הבוקר המוקדם.':''),v:V_.bus(60,false,sp),src:null,m:()=>({leg:[[colRG(0.95),'60+ אוטובוסים בשעה, עם נת״צ'],[colRG(0.05),'60+ אוטובוסים בשעה, בלי נת״צ']],layers:[{ed:Array.from(busy).filter(e=>EBL[e]),col:colRG(0.95),w:1},{ed:no,col:colRG(0.05),w:1.15,delay:500}],flow:[{ed:no,kind:'bus',gap:70,v:44,min:300,max:26}],bb})});}
    {let a=0,b=0,p=0;for(let j=0;j<NA;j++){p+=APOP[j];if((D.rail_now[ANODE[j]]+AOFF[j])/80<=10)a+=APOP[j];if((D.rail_future[ANODE[j]]+AOFF[j])/80<=10)b+=APOP[j];}const st=P.rail_future,fs=[];for(let i=0;i<st.n.length;i++)if(st.l[i]==='סגול'||st.l[i]==='ירוק')fs.push({x:st.xy[2*i],y:st.xy[2*i+1]});
      add({k:'rail',s:1,t:'עוד '+nice((b-a)/1000)+' אלף איש במרחק הליכה מרק״ל',p:'היום **'+pc(a/p*100)+' מתושבי העיר** גרים עד 10 דקות הליכה מתחנת רכבת או רק״ל. עם הקו הסגול והקו הירוק: **'+pc(b/p*100)+'**.',v:V_.move(a/p*100,b/p*100,'היום','2031','%'),src:null,m:()=>({leg:[['#121212','עד 10 דק׳ מתחנה, היום'],[colRG(0.95),'מצטרפים עד 2031']],layers:[{ed:Array.from(all).filter(e=>(D.rail_future[E[2*e]]+D.rail_future[E[2*e+1]])/160<=10&&(D.rail_now[E[2*e]]+D.rail_now[E[2*e+1]])/160>10),col:colRG(0.95),w:.7,ms:1600},{ed:Array.from(all).filter(e=>(D.rail_now[E[2*e]]+D.rail_now[E[2*e+1]])/160<=10),col:'#121212',w:.6}],rings:fs.map(o=>({x:o.x,y:o.y,r:60,fill:'#fff',delay:700})),bb})});}
    {const l=LOTS.filter(o=>o.k===0),a=l.reduce((s,o)=>s+o.a,0),sx_=P.rail_future.xy,nr=l.reduce((s,o)=>{for(let i=0;i<sx_.length;i+=2)if(Math.hypot(sx_[i]-o.x,sx_[i+1]-o.y)<=600)return s+o.a;return s;},0);add({k:'lots',s:-1,t:Math.round(a/PITCH)+' מגרשי כדורגל של מכוניות חונות',p:'**'+l.length+' חניונים פתוחים** תופסים '+nice(a/1000)+' דונם בלי חזית לרחוב. '+pc(nr/a*100)+' מהשטח נמצא עד 600 מ׳ מתחנה של רכבת או רק״ל, של היום או של 2031.',v:V_.pitches(a),src:'glass',m:()=>({leg:[['#121212','חניון פתוח, מוגדל כדי שייראה']],rings:l.map(o=>({x:o.x,y:o.y,r:Math.max(40,Math.sqrt(o.a/Math.PI)*2.4),fill:'rgba(18,18,18,.75)'})),bb})});}
    {const com=Array.from(all).filter(e=>LACT[e]>=80&&EPED[e]!==1),oth=Array.from(all).filter(e=>LACT[e]<20&&EPED[e]!==1),a=meanE(com,e=>SH[e]),b=meanE(oth,e=>SH[e]);if(b-a>=5)add({k:'sun',s:-1,t:'דווקא איפה שהולכים, חם',p:'ברחובות המסחר **'+pc(a)+' מהמדרכות בצל**. ברחובות שכמעט אין בהם עסקים: '+pc(b)+'. הצל של תל אביב נמצא איפה שיש פחות מה לעשות.',v:V_.trees(a,b,'ברחובות בלי מסחר'),src:'shade',m:()=>({leg:[['ramp',['0% צל','60%+']]],layers:[{ed:com,by:e=>colRG(Math.min(1,SH[e]/60)),w:1.2,ms:1400}],labels:big(com.filter(e=>SH[e]<15),5),bb})});}
    {const s=HP.stats().filter(x=>x.pop>=K.RES&&x.act===x.act&&x.inter===x.inter),cr=(a,b)=>{const n=s.length,ma=s.reduce((p,q)=>p+q[a],0)/n,mb=s.reduce((p,q)=>p+q[b],0)/n;let u=0,v=0,w=0;for(const q of s){u+=(q[a]-ma)*(q[b]-mb);v+=(q[a]-ma)**2;w+=(q[b]-mb)**2;}return u/Math.sqrt(v*w);},rd=cr('dens','act'),ri=cr('inter','act');
      if(rd<0.25&&ri>=0.3){const dn=s.slice().sort((a,b)=>b.dens-a.dens).slice(0,10),lo=dn.filter(q=>q.act<=8);add({k:'dens',s:0,t:'צפיפות לבדה לא עושה רחוב חי',p:'מבין **עשר השכונות הצפופות בעיר**, '+(lo.length)+' הן עם 8 עסקים או פחות בכל ק״מ רחוב: '+and(lo.slice(0,3).map(q=>NARR.hoodLink(HOODS[q.h].name)))+(lo.length>3?' ועוד':'')+'. הקשר לרשת צפופה של רחובות קצרים חזק יותר מהקשר למספר השכנים.',v:V_.scat(s.map(q=>[q.dens,q.act,HOODS[q.h].name+': '+nice(q.dens)+' תושבים לקמ״ר, '+Math.round(q.act)+' עסקים לק״מ']),'צפיפות תושבים','עסקים לק״מ רחוב',p=>p[0]>=dn[dn.length-1].dens),src:'glass',m:()=>({leg:[['#121212','6 עסקים ומעלה בכל 100 מ׳']],layers:[{ed:Array.from(all).filter(e=>LACT[e]>=60),col:'#121212',w:.9,ms:1400}],labels:lo.slice(0,6).map(q=>({x:HOODS[q.h].c[0],y:HOODS[q.h].c[1],t:HOODS[q.h].name,dy:0})),bb})});}}
    {let best=null;const S_=HP.stats();for(let h=0;h<NH;h++){if(S_[h].pop<K.RES)continue;for(const[j,n] of K.ADJ[h]){if(j<=h||n<3||S_[j].pop<K.RES)continue;const d=Math.abs(S_[h].score-S_[j].score);if(!best||d>best.d)best={d,a:S_[h].score>S_[j].score?h:j,b:S_[h].score>S_[j].score?j:h};}}
      if(best){const A=S_[best.a],B=S_[best.b],na=HOODS[best.a].name,nb=HOODS[best.b].name;add({k:'gap',s:0,t:'רחוב אחד מפריד בין '+Math.round(A.score*100)+' ל-'+Math.round(B.score*100),p:NARR.hoodLink(na)+' ו'+NARR.hoodLink(nb)+' צמודות זו לזו, והפער ביניהן, **'+Math.round(best.d*100)+' נקודות**, הוא הגדול ביותר בין שתי שכונות מגורים שכנות בעיר.',v:V_.bars([{l:na,v:A.score*100,c:colRG(A.score)},{l:nb,v:B.score*100,c:colRG(B.score)}],100),src:null,m:()=>{const q=[HOODS[best.a].bb,HOODS[best.b].bb];return{leg:[['ramp',['ציון 0','100']]],layers:[{ed:K.ED[best.a],by:e=>colRG(LS.score[e]),w:.9},{ed:K.ED[best.b],by:e=>colRG(LS.score[e]),w:.9,delay:350}],labels:[best.a,best.b].map(i=>({x:HOODS[i].c[0],y:HOODS[i].c[1],t:HOODS[i].name})),bb:[Math.min(q[0][0],q[1][0]),Math.min(q[0][1],q[1][1]),Math.max(q[0][2],q[1][2]),Math.max(q[0][3],q[1][3])]};}});}}
    {const bk=Array.from(all).filter(e=>EBIKE[e]),cnt=new Map();for(const e of bk)cnt.set(ECOMP[e],(cnt.get(ECOMP[e])||0)+EW[e]);const top=[...cnt].filter(q=>q[0]>0).sort((a,b)=>b[1]-a[1])[0],mc=top?top[0]:1,main=bk.filter(e=>ECOMP[e]===mc),oth=bk.filter(e=>ECOMP[e]!==mc);
      add({k:'net',s:-1,t:Math.round(INT.bike_total_km)+' ק״מ של שבילים, ב-'+INT.bike_comps+' חלקים',p:'רק **'+Math.round(INT.bike_main_km)+' ק״מ** מחוברים לרשת אחת רציפה. השאר: '+(INT.bike_comps-1)+' קטעים שמתחילים ונגמרים באמצע הדרך.',v:V_.bars([{l:'רשת אחת',v:INT.bike_main_km,c:'#121212'},{l:'קטעים בודדים',v:INT.bike_total_km-INT.bike_main_km,c:colRG(0.06)}],null,v=>Math.round(v)+' ק״מ'),src:null,m:()=>({leg:[['#121212','הרשת הרציפה'],[colRG(0.06),'קטעים שלא מחוברים אליה']],layers:[{ed:main,col:'#121212',w:.9,ms:1500},{ed:oth,col:colRG(0.06),w:1.3,delay:700}],flow:[{ed:main,kind:'bike',gap:90,v:62,max:18}],bb})});
      const L=BCAND.slice(0,10),ln=L.reduce((a,k)=>a+k.len,0),gn=L.reduce((a,k)=>a+k.gain,0),best=BCAND.map((k,i)=>({k,i})).filter(o=>goodName(o.k.n))[0];if(L.length>=5)add({k:'links',s:1,t:fmtM(ln)+' של שביל שווים '+Math.round(gn/1000)+' ק״מ',p:'**עשר השלמות קצרות**, '+fmtM(ln)+' יחד, יחברו לרשת עוד '+(gn/1000).toFixed(1)+' ק״מ של שבילים שכבר קיימים. '+(q=>q?(q>=8?'כמעט כולן':q+' מהן')+' חציות צומת של עד 30 מ׳, וייתכן שחלק כבר מסומנות בשטח וחסרות בשכבה העירונית.':'')(L.filter(k=>k.len<=30).length),v:V_.bars([{l:'סוללים',v:ln,c:colRG(0.05)},{l:'מתחבר',v:gn,c:colRG(0.95)}],null,fmtM),src:null,fix:best?()=>({title:'ההשלמה הראשונה עם שם: '+best.k.n,go:()=>bikeCandCard(best.i)}):null,m:()=>({layers:[{ed:bk,col:'#a8a49a',w:.7}].concat(L.map((k,i)=>({ed:Array.from(k.ed),col:colRG(0.95),w:2,delay:400+i*120}))),rings:L.map((k,i)=>({x:k.x,y:k.y,r:120,fill:'rgba(255,255,255,.75)',delay:400+i*120})),bb})});
      const sb=meanE(bk,e=>SH[e]),ca=meanE(all,e=>SH[e]);add({k:'shadeb',s:sb>=ca?1:-1,t:sb>=ca?'השבילים מוצלים יותר מהעיר':'רוכבים יותר בשמש מאשר בצל',p:'**'+pc(sb)+' מהמדרכות** ברחובות שיש בהם שביל בצל עצים. בכל העיר: '+pc(ca)+'.',v:V_.trees(sb,ca,'בכל העיר'),src:'shade',m:()=>({leg:[['ramp',['0% צל','60%+']]],layers:[{ed:bk,by:e=>colRG(Math.min(1,SH[e]/60)),w:1.1,ms:1500}],bb})});}
    {const ok=Array.from(all).filter(e=>OB&&obOK(e)&&EBUSP[e]>=120);let d=0,t=0;for(const e of ok){d+=EW[e];t+=EW[e]/OBV[e];}const v=t?d/t:0;if(v>0)add({k:'speed',s:-1,t:v<15?'על אופניים מגיעים לפני האוטובוס':'האוטובוס נוסע ב-'+Math.round(v)+' קמ״ש',p:'ברחובות עם 60 אוטובוסים ומעלה בשעת שיא המהירות הממוצעת בבוקר היא **'+Math.round(v)+' קמ״ש**, כולל עצירות. רכיבה רגועה: 15 קמ״ש, בלי לספור רמזורים.',v:V_.bars([{l:'אוטובוס',v,c:colSpeed(v)},{l:'אופניים',v:15,c:'#77746c'},{l:'הליכה',v:4.8,c:'#a8a49a'}],null,x=>(x<10?x.toFixed(1):Math.round(x))+' קמ״ש'),src:null,m:()=>({leg:[['ramp',['5 קמ״ש','25']]],layers:[{ed:ok,by:e=>colSpeed(OBV[e]),w:1.1,ms:1500}],flow:[{ed:ok,kind:'bus',gap:120,v:44,max:16}],bb})});}
    return CC=out;}

  /* ---------- the list, the chapters, and what holds them together ---------- */
  /* the scene behind a claim: [sky, ground, what stands and moves on it]. Everything faces left, the way the text is read; the strip is
     drawn twice side by side, so that it can rush past once and land where it started */
  const scene=(()=>{
    const at=(x,g,s)=>'<g transform="translate('+x+' 46)'+(s?' scale('+s+')':'')+'">'+g+'</g>';
    const run=(t,d,g)=>'<g class="zm" style="--t:'+t+'s;--d:-'+d+'s;--x:'+Math.round(d/t*100)+'">'+at(0,g)+'</g>';
    const rep=(a,w,f)=>{let s='';for(let x=a,i=0;x<980;x+=w,i++)s+=f(x,i);return s;};
    const dl=i=>'--d:-'+((i*1.3)%4).toFixed(1)+'s';
    const tree=(x,i,s)=>at(x,'<path d="M0 0V-18" stroke="#7a6248" stroke-width="3"/><g class="zs" style="'+dl(i)+'"><circle cx="-8" cy="-20" r="8" fill="#7fb572"/><circle cx="8" cy="-20" r="8" fill="#5f9657"/><circle cy="-27" r="12" fill="#6fa563"/></g>',s||1);
    const man=c=>'<g stroke="#121212" stroke-width="2.6" stroke-linecap="round"><g transform="translate(0 -10)"><path class="zl" d="M0 0V9"/><path class="zl b" d="M0 0V9"/></g><path d="M0 -11V-18" stroke="'+c+'" stroke-width="6"/></g><circle cy="-25" r="3.6" fill="#121212"/>';
    const wheel=x=>'<g transform="translate('+x+' -7)"><circle r="7" fill="none"/><path class="zw" d="M-7 0H7M0 -7V7" stroke-width=".9"/></g>';
    const bike=c=>'<g stroke="#121212" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round">'+wheel(-11)+wheel(11)+'<path d="M-11 -7L-6 -17H6L11 -7H1L6 -18M1 -7L-6 -17L-8 -19"/><path d="M6 -19L0 -13L1 -6" stroke-width="2.6"/><path d="M-1 -27L-7 -19" stroke-width="2.2"/><path d="M6 -20L0 -28" stroke="'+c+'" stroke-width="5.5"/></g><circle cx="-3" cy="-34" r="3.8" fill="#121212"/>';
    const car=c=>'<path d="M-19 -4v-5q0-3 4-4l6-1 5-7h12l6 7q5 1 5 5v5z" fill="'+c+'"/><path d="M-6 -14l3-5h5v5zM4 -14v-5h3l4 5z" fill="#e6f0f4"/><circle cx="-10" cy="-4" r="4" fill="#121212"/><circle cx="10" cy="-4" r="4" fill="#121212"/>';
    const bus=()=>'<rect x="-36" y="-32" width="72" height="28" rx="4" fill="#2f7d5b"/><path d="M-33 -28h9v11h-9zM-21 -28h12v9h-12zM-6 -28h12v9H-6zM9 -28h12v9H9zM24 -28h9v9h-9z" fill="#e6f0f4"/><circle cx="-21" cy="-4" r="4.5" fill="#121212"/><circle cx="21" cy="-4" r="4.5" fill="#121212"/>';
    const tram=()=>'<path d="M-68 -3v-16q2-11 12-11h112q10 0 12 11v16z" fill="#c8452f"/><path d="M-64 -18q2-8 8-8h6v10h-14zM-45 -26h22v10h-22zM-18 -26h36v10h-36zM23 -26h22v10H23zM50 -26h6q6 0 8 8v2H50z" fill="#f6eee6"/><path d="M-21 -30V-3M21 -30V-3" stroke="#121212" stroke-width="1.4"/>';
    const house=(x,i,w,h,c)=>{let g='<rect y="-'+h+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';for(let y=6,r=0;y<h-8;y+=10,r++)for(let q=6,k=0;q<w-7;q+=11,k++)g+='<rect'+((i+r*2+k)%3===0?' class="zb" style="'+dl(i+r+k)+'"':'')+' x="'+q+'" y="'+(y-h)+'" width="5" height="6" fill="'+((i+r*2+k)%3===0?'#f0c75e':'#fff')+'"/>';return at(x,g);};
    const shop=(x,i)=>{const c=['#c8452f','#2f7d5b','#33689c','#d08a2c'][i%4];return at(x,'<rect y="-36" width="50" height="36" fill="#fffaf0"/><rect x="5" y="-19" width="24" height="14" fill="#bcd9e2"/><rect x="34" y="-19" width="11" height="19" fill="#7a6248"/><path d="M-2 -21l4-9h46l4 9z" fill="'+c+'"/><path d="M9 -21l2-9h9l-1 9zM30 -21v-9h9l2 9z" fill="#fff" opacity=".75"/>');};
    const sun=(x,y,r)=>'<g transform="translate('+x+' '+y+')"><path class="zr" d="'+[0,30,60,90,120,150].map(a=>{const c=Math.cos(a*Math.PI/180)*(r+9),s=Math.sin(a*Math.PI/180)*(r+9);return 'M'+c.toFixed(1)+' '+s.toFixed(1)+'L'+(-c).toFixed(1)+' '+(-s).toFixed(1);}).join('')+'" stroke="#e89a2e" stroke-width="2.4" stroke-linecap="round"/><circle r="'+(r+3)+'" fill="#fbdc9a"/><circle r="'+r+'" fill="#f0b03c"/></g>';
    const lane=(c,w,g)=>rep(0,w+g,x=>'<rect x="'+x+'" y="43" width="'+w+'" height="8" fill="'+c+'"/>');
    const dash=()=>rep(4,26,x=>'<path d="M'+x+' 49.5h13" stroke="#fff" stroke-width="1.4"/>');
    const rails=()=>rep(2,12,x=>'<path d="M'+x+' 45v6" stroke="#8d7b66" stroke-width="3"/>')+'<path d="M0 46H1000" stroke="#55524b" stroke-width="1.8"/>';
    const crane=(x,g)=>at(x,'<path d="M0 0V-44M-14 -40H46M0 -45L46 -40M0 -45L-14 -40" stroke="#d08a2c" stroke-width="2.6" fill="none"/><path d="M36 -40v14" stroke="#121212"/><g class="zd"><rect x="28" y="-18" width="16" height="7" fill="#77746c"/></g>'+(g||''));
    const COL=['#c8452f','#33689c','#f2efe6','#d08a2c','#77746c'],R='#b8b3a9',W='#ddd5c5',G='#a9cc94',BK='#7fbf97';
    const SC={
      whole:()=>['#e9f3df',W,rep(36,170,(x,i)=>shop(x+30,i)+tree(x,i)+tree(x+112,i+2,.86))+run(17,6,man('#c8452f'))+run(21,15,man('#33689c'))],
      bus:()=>['#fbe9df',R,dash()+rep(24,190,(x,i)=>'<g class="zc" style="'+dl(i)+'">'+at(x,car(COL[i%5]))+at(x+46,car(COL[(i+2)%5]))+at(x+112,bus())+'</g>')],
      rail:()=>['#e4ecf5','#cfc7b6',rep(20,150,(x,i)=>house(x,i,34,24,'#b9c8da')+house(x+52,i+1,46,32,'#a8bace'))+rails()+run(9,4,tram())],
      net:()=>['#dff1ea','#ece4d4',rep(30,140,(x,i)=>tree(x,i,.7))+rep(0,130,(x,i)=>'<rect x="'+x+'" y="43" width="'+(66+i%3*14)+'" height="8" fill="'+BK+'"/>')+run(9,4,bike('#c8452f'))+run(12,11,bike('#33689c'))],
      links:()=>['#eef4d6','#ece4d4',rep(0,150,x=>'<rect x="'+x+'" y="43" width="112" height="8" fill="'+BK+'"/><g class="zd"><rect x="'+(x+112)+'" y="43" width="38" height="8" fill="#e08a2e"/></g>')+run(11,6,bike('#d08a2c'))],
      shadeb:()=>['#d9ecd2',BK,rep(14,42,(x,i)=>tree(x,i,.92+i%3*.08))+run(10,5,bike('#fffaf0'))],
      sun:()=>['#fdebc0','#e6cfa4',rep(100,190,(x,i)=>shop(x,i)+shop(x+54,i+1))+sun(48,24,12)+run(20,8,man('#c8452f'))+run(24,3,man('#33689c'))],
      shade:a=>a.s<0?['#fdeccb',W,sun(56,22,13)+rep(140,190,(x,i)=>tree(x,i,.62))+run(19,7,man('#d08a2c'))]:['#dcefd3',W,rep(18,46,(x,i)=>tree(x,i,.95+i%2*.12))+run(18,8,man('#c8452f'))],
      dens:()=>['#e8e4f1','#c9c4d3',rep(0,122,(x,i)=>house(x,i,32,44,'#a59dbd')+house(x+36,i+1,42,34,'#bdb5d1')+house(x+82,i+2,32,49,'#938aae'))],
      gap:()=>['#f2ead9',R,rep(0,84,(x,i)=>x<168?house(x+8,i,36,26,'#e0b08f')+tree(x+64,i,.85):house(x+48,i,34,38,'#aaa79f')+house(x+84,i+1,28,28,'#c4c0b6'))+dash()+at(196,'<path d="M0 0V-40" stroke="#121212" stroke-width="2"/><g class="zs"><path d="M0 -40h26l-5 6 5 6H0z" fill="#c8452f"/></g>')],
      speed:()=>['#dcebf3',R,dash()+run(24,11,bus())+run(8,3,bike('#c8452f'))],
      lots:()=>['#e7e6e2','#9c988f',rep(24,50,(x,i)=>'<path d="M'+(x-25)+' 43v9" stroke="#fff" stroke-width="1.6"/>'+(i%7===3?'':at(x,car(COL[i%5]))))+run(15,6,'<g transform="translate(0 2)"><circle cy="-6" r="6" fill="#fff" stroke="#121212" stroke-width="1.4"/><g transform="translate(0 -6)"><path class="zw" d="M-3 0H3M0 -3V3M-5 -2L-3 0M5 2L3 0" stroke="#121212" stroke-width="1.6"/></g></g>')],
      wall:()=>['#efe0dc',R,dash()+rep(0,64,(x,i)=>house(x+4,i,56,22,'#cdbdb8'))+[0,1,2,3,4].map(i=>run(5.5,(i*1.1).toFixed(1),car(COL[i]))).join('')],
      cross:()=>['#e6e9ee',R,rep(150,240,x=>[0,1,2,3,4].map(k=>'<rect x="'+(x+k*11)+'" y="43" width="6" height="9" fill="#fff"/>').join('')+at(x-12,'<path d="M0 0V-26" stroke="#121212" stroke-width="2.4"/><rect x="-5" y="-44" width="10" height="19" rx="3" fill="#121212"/><circle class="zb" cy="-38.5" r="3" fill="#e0523d"/><circle class="zb" style="--d:-2.5s" cy="-30.5" r="3" fill="#4db37c"/>'))+run(16,7,man('#33689c'))+run(7,5,car('#c8452f'))],
      noise:a=>a.s>0?['#e3eef0',W,rep(60,120,(x,i)=>tree(x,i,.8))+run(22,9,man('#33689c'))]:['#f7dfd6',R,rep(6,11,(x,i)=>'<rect class="zn" style="--d:-'+((i*.37)%1.8).toFixed(2)+'s" x="'+x+'" y="'+(42-8-(i*7)%27)+'" width="6" height="'+(8+(i*7)%27)+'" fill="#e2a18c"/>')+run(7,3,car('#121212'))],
      life:()=>['#fbf0d9',W,rep(6,56,(x,i)=>shop(x,i))+run(16,5,man('#c8452f'))+run(19,13,man('#2f7d5b'))+run(23,3,man('#33689c'))],
      wide:()=>['#e2e8ea',R,rep(0,360,(x,i)=>house(x+2,i,40,46,'#a9b7bb')+house(x+318,i+1,40,46,'#a9b7bb'))+dash()+run(8,3,car('#d08a2c'))+run(26,12,man('#c8452f'))],
      needs:()=>['#e8f0da',W,rep(10,190,(x,i)=>shop(x,i)+tree(x+76,i,.8)+shop(x+104,i+2))+run(18,8,man('#d08a2c'))],
      bike:a=>a.s>0?['#dcf0e6',BK,rep(40,110,(x,i)=>tree(x,i,.75))+run(9,3,bike('#c8452f'))+run(11,9,bike('#33689c'))]:['#f3e3da',R,dash()+run(8,2,car('#77746c'))+run(8,7,car('#33689c'))+run(14,7,bike('#c8452f'))],
      calm:()=>['#eef1dc','#d5cebf',rep(10,130,(x,i)=>house(x,i,44,26,'#e3c3a0')+tree(x+80,i,.85))+run(11,5,bike('#33689c'))],
      reach:()=>['#f4e9dc',W,rep(4,120,(x,i)=>house(x,i,44,30,'#dfae8e')+house(x+50,i+1,34,40,'#ecc9a3')+tree(x+102,i,.75))+run(17,7,man('#2f7d5b'))+run(21,3,man('#c8452f'))],
      open:()=>['#f7edcf','#cfc0a0',rep(70,220,x=>crane(x))+rails()],
      freq:()=>['#e9e2ee','#cfc7b6',rails()+run(6,2,tram())],
      size:()=>['#dff0e4',G,rep(30,120,(x,i)=>tree(x,i,.8+i%3*.14)+at(x+52,'<path d="M-12 -7H12M-12 -13H12M-9 -7V0M9 -7V0" stroke="#7a6248" stroke-width="2.6"/>'))],
      short:()=>['#e6f2cf',G,'<rect y="45" width="1000" height="4" fill="#efe3c4"/>'+rep(26,86,(x,i)=>tree(x,i,.78+i%2*.2))+run(15,6,man('#c8452f'))],
      fix:()=>['#f8e8d0',W,rep(120,240,x=>crane(x)+tree(x-70,1,.8))+run(20,8,man('#d08a2c'))]};
    const KW=[[/רמזור|חצי(?:יה|ית|ה)|צומת|cross/,'cross'],[/עצים|לצל|צל |מוצל|בצל|shade|tree/,'shade'],[/אופנ|רוכב|שביל|bike/,'net'],[/רכבת|רק״ל|rail/,'rail'],[/אוטובוס|נת״צ/,'bus'],[/רעש|רועש|שקט|noise/,'noise'],[/חני/,'lots'],[/גינ|גן |פארק|ירוק|park/,'size'],[/עסקים|חנו|מסחר|דלת/,'life'],[/מכוני|כלי רכב/,'wall']];
    const ALIAS={green:'size',cars:'wall',grid:'gap',next:'open',peer:'gap',lost:'bus',cost:'lots'},SPARE=['reach','calm','needs','open','dens','links','life','wide'],has=k=>Object.prototype.hasOwnProperty.call(SC,k);
    const kindOf=a=>{let k=a.k==='shops'?(a.s<0?'reach':'life'):ALIAS[a.k]||a.k;if(k==='fix'||!has(k)){const q=KW.find(o=>o[0].test(a.k+' '+a.t));k=q?q[1]:k==='fix'?'fix':'reach';}return k;};
    return (a,used)=>{let k=kindOf(a);const id=k+(k==='shade'||k==='noise'||k==='bike'?(a.s>0?'+':'-'):'');if(used){if(used.has(id))k=a.k==='fix'&&!used.has('fix')?'fix':SPARE.find(q=>!used.has(q))||k;used.add(k===id.replace(/[+-]$/,'')?id:k);}const[s,g,h]=SC[k](a),v='<svg>'+h+'</svg>';a._tint=s;return '<span class="axb-s" aria-hidden="true" style="background:linear-gradient(to top,'+g+' 10px,'+s+' 10px)"><span class="axb-g">'+v+v+'</span></span>';};})();
  const LISTS=new Map();let CUR=null;
  function html(key,list,o){o=o||{};LISTS.set(key,list);if(!list.length)return '';const on=CUR&&CUR.key===key&&S.arg?CUR.i:-1,used=new Set(),sc=list.map(a=>scene(a,used)),gp=GROUND.pick(),gs=list.map(a=>gp(a.k,a.s));
    return '<section class="ax" data-ax="'+esc(key)+'">'+(o.lbl?'<div class="lbl"><span>'+o.lbl+'</span><span>לחצו לראות על המפה</span></div>':'')+
      '<ol class="ax-z" style="--n:'+list.length+'">'+list.map((a,i)=>'<li style="--i:'+i+'"><button type="button" class="ax-b'+(i===on?' on':'')+'" data-i="'+i+'">'+sc[i]+'<span class="axb-t">'+esc(a.t)+'</span></button></li>').join('')+'</ol>'+
      '<div class="ax-cs"><nav class="ax-nav" aria-label="מעבר בין הפרקים">'+list.map((a,i)=>'<button type="button" class="'+(i===on?'on':'')+'" data-i="'+i+'" style="--g:'+a._tint+'" aria-label="'+esc(a.t)+'" data-tip="'+esc(a.t)+'"></button>').join('')+'</nav>'+
      list.map((a,i)=>{const R_=a.src&&RSC[a.src]&&list.findIndex(b=>b.src===a.src)===i?RSC[a.src]:null,f=a.fix&&(a._f=a.fix());return '<article class="ax-c'+(i===on?' on':'')+' s'+(a.s>0?'g':a.s<0?'b':'n')+' k-'+a.k+' '+GROUND.cls(gs[i])+'" data-i="'+i+'" style="--g:'+a._tint+';--pt:'+GROUND.pad(gs[i])+'px">'+GROUND.html(gs[i])+'<h4 class="ax-h" tabindex="-1">'+esc(a.t)+'</h4>'+(a.v?'<figure class="ax-v">'+a.v+'</figure>':'')+'<p class="ax-p">'+rich(a.p)+'</p>'+
        (f?'<button type="button" class="ax-f'+(f.plain?' plain':'')+'" data-f="'+i+'"'+(f.ck?' data-ck="'+f.ck+'"':'')+'>'+esc(f.title)+'</button>':'')+
        (R_?'<p class="ax-r">'+rich(R_[0])+' <a href="'+R_[2]+'" target="_blank" rel="noopener">'+esc(R_[1])+'</a></p>':'')+'</article>';}).join('')+'</div></section>';}
  /* numbers that count up when their drawing comes into view */
  function count(el){if(el._cn)return;el._cn=1;if(calmUI())return;const t=el.firstChild;if(!t||t.nodeType!==3)return;const m=/^([^\d-]*)(\d[\d,.]*)(.*)$/.exec(t.nodeValue);if(!m)return;const v=parseFloat(m[2].replace(/,/g,''));if(!(v>=3))return;const dec=(m[2].split('.')[1]||'').length,t0=performance.now();const st=n=>{const u=Math.min(1,(n-t0)/750),x=v*ease(u);t.nodeValue=u<1?m[1]+(dec?x.toFixed(dec):nice(x))+m[3]:m[0];if(u<1)requestAnimationFrame(st);};requestAnimationFrame(st);}
  function bind(root){const sec=root.querySelector('.ax[data-ax]');if(!sec)return;const key=sec.dataset.ax,list=LISTS.get(key);if(!list)return;const srch=$('.srch'),nav0=sec.querySelector('.ax-nav');if(srch&&nav0)nav0.style.top=pinTop()+'px';const box=$('#pbody'),arts=[...sec.querySelectorAll('.ax-c')],bs=[...sec.querySelectorAll('.ax-b')],nv=[...sec.querySelectorAll('.ax-nav button')],z=sec.querySelector('.ax-z');let lock=0;
    const mark=i=>{arts.forEach((a,k)=>a.classList.toggle('on',k===i));bs.forEach((b,k)=>{b.classList.toggle('on',k===i);b.setAttribute('aria-expanded',k===i);});nv.forEach((b,k)=>b.classList.toggle('on',k===i));z.classList.toggle('go',i>=0);};
    const go=(i,how)=>{const a=list[i];if(!a)return;CUR={key,i};mark(i);show(a.m?a.m():null,true);if(S.arg)S.arg.key=key;if(how==='click'||how==='dash'){
      /* from the list, the scene rushes past first and only then the card scrolls to the paragraph */
      const wait=how==='dash'&&!calmUI()?620:0;if(wait){const b=bs[i];bs.forEach(x=>x.classList.remove('dash'));void b.offsetWidth;b.classList.add('dash');}lock=performance.now()+900+wait;if(isMobile()&&sheetLevel()!==1)setSheet(1);
      const land=()=>{if(!CUR||CUR.key!==key||CUR.i!==i)return;const sc=sec.isConnected?sec:[...box.querySelectorAll('.ax[data-ax]')].find(x=>x.dataset.ax===key),art=sc&&sc.querySelectorAll('.ax-c')[i];if(!art)return;const nav=sc.querySelector('.ax-nav'),y=art.getBoundingClientRect().top-box.getBoundingClientRect().top+box.scrollTop-(nav?nav.offsetHeight:0)-pinTop()+1;box.scrollTo({top:y,behavior:calmUI()?'auto':'smooth'});art.querySelector('.ax-h').focus({preventScroll:true});setTimeout(()=>GROUND.rush(art,1200),calmUI()?0:260);};
      if(wait)setTimeout(land,wait);else land();}};
    bs.forEach(b=>b.onclick=()=>go(+b.dataset.i,'dash'));nv.forEach(b=>b.onclick=()=>go(+b.dataset.i,'click'));
    /* a scene moves only while it is on screen */
    if('IntersectionObserver'in window){const vo=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('lv',e.isIntersecting)),{root:box});bs.concat(arts).forEach(b=>vo.observe(b));}else bs.concat(arts).forEach(b=>b.classList.add('lv'));
    /* the ground of a chapter answers a press on its headline, and the lane in it is ridden as the page is read */
    arts.forEach((a,i)=>{const hd=a.querySelector('.ax-h');hd.onclick=()=>{GROUND.rush(a);if(!CUR||CUR.key!==key||CUR.i!==i)go(i,'read');};});
    const roads=arts.filter(a=>a.querySelector('.gpath'));if(roads.length){let q=0;const ride=()=>{q=0;const b=box.getBoundingClientRect();roads.forEach(a=>{const r=a.getBoundingClientRect();if(r.bottom<b.top||r.top>b.bottom)return;a.style.setProperty('--p',Math.max(0,Math.min(1,(b.bottom-r.top)/(r.height+b.height))).toFixed(3));});};
      const lay=()=>{roads.forEach(a=>GROUND.lay(a));ride();};if('ResizeObserver'in window){const ro=new ResizeObserver(lay);roads.forEach(a=>ro.observe(a));}else lay();
      const onR=()=>{if(!sec.isConnected){box.removeEventListener('scroll',onR);return;}if(!q)q=requestAnimationFrame(ride);};box.addEventListener('scroll',onR,{passive:true});}
    sec.querySelectorAll('.ax-f').forEach(b=>b.onclick=()=>{const f=list[+b.dataset.f]._f;if(!f.ck){CUR=null;clear();mark(-1);}f.go();});
    sec.querySelectorAll('.v3 [data-set]').forEach(b=>b.onclick=()=>{const a=list[+b.closest('.ax-c').dataset.i],s=a.sets,q=b.dataset.set;CUR={key,i:+b.closest('.ax-c').dataset.i};mark(CUR.i);sec.querySelectorAll('.v3 [data-set]').forEach(x=>x.classList.toggle('on',x===b));show({layers:[{ed:q==='all'?s.edAll:s.ed[+q],col:q==='all'?colRG(0.95):'#121212',w:q==='all'?1.2:.85,ms:1000}],bb:a.m().bb},false);if(S.arg)S.arg.key=key;});
    sec.querySelectorAll('.v-br a.ml').forEach(()=>{});
    if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');e.target.querySelectorAll('[data-n]').forEach(count);io.unobserve(e.target);}},{root:box,threshold:.2});arts.forEach(a=>io.observe(a));
      /* once one claim is open, reading on opens the next one on the map */
      let tm=0;const onS=()=>{if(!sec.isConnected){box.removeEventListener('scroll',onS);return;}if(!S.arg||S.arg.key!==key||performance.now()<lock)return;clearTimeout(tm);tm=setTimeout(()=>{if(!S.arg||performance.now()<lock)return;const t=box.getBoundingClientRect().top+box.clientHeight*0.42;let bi=-1;arts.forEach((a,i)=>{const r=a.getBoundingClientRect();if(r.top<=t&&r.bottom>t-40)bi=i;});if(bi>=0&&(!CUR||CUR.i!==bi))go(bi,'read');},160);};box.addEventListener('scroll',onS,{passive:true});}
    else arts.forEach(a=>a.classList.add('in'));
    if(CUR&&CUR.key===key&&S.arg)requestAnimationFrame(()=>mark(CUR.i));else mark(-1);}
  return{scene,V_,html,bind,draw,clear,washA,live,show,cityAll,hoodClaims,streetClaims,cityClaims,c3,c3city,whole,C3,rich,get cur(){return CUR;},drop(){CUR=null;clear();}};})();
/* arg: end */
/* places: begin */
/* the same component for everything that is not a street or a neighbourhood: a station, a garden, a destination, a gateway between
   two walking chains, a cycling network and one long ride. Each says what matters about it as claims; the map shows each one */
const PCL=(()=>{const Dr=ARG.V_,pc=v=>Math.round(v)+'%',cap=(v,a,b)=>Math.max(a,Math.min(b,v));
  const roadOf=n=>{const r=ROADS.find(q=>q.name===n||q.raw===n);return r?r.sid:SNAMES.indexOf(n);};
  const nearEd=(n,x,y,R)=>{const s=roadOf(n);if(s<0)return [];return streetEdges(s).filter(e=>Math.hypot(EMX[e]-x,EMY[e]-y)<=R);};
  const st1=(x,y,l)=>({x,y,r:16,fill:'#121212',lab:l});
  const mk=()=>{const a=[];a.add=o=>{if(o&&o.t&&o.p)a.push(o);return a;};return a;};
  const box=(x,y,R)=>[x-R,y-R,x+R,y+R];

  /* ---------- drawings ---------- */
  /* a zebra crossing from above, with as many cars as the road carries and someone waiting; a signal lets them over */
  Dr.zebra=(veh,light)=>{const n=cap(Math.round(veh/2600),2,13);let g='<rect y="24" width="312" height="52" fill="'+TOK.ill.road+'"/><path d="M0 50H312" stroke="#fff" stroke-dasharray="9 8" stroke-width="1.4"/><rect y="16" width="312" height="8" fill="'+TOK.ill.side+'"/><rect y="76" width="312" height="8" fill="'+TOK.ill.side+'"/>';
    if(light)for(let k=0;k<6;k++)g+='<rect x="140" y="'+(27+k*8.2)+'" width="32" height="4.6" fill="#fff"/>';
    for(let i=0;i<n;i++){const d=i%2;g+='<g class="car'+(d?' r':'')+(light?' hold':'')+'" style="--d:'+(-(i*9.7)%14).toFixed(1)+'s;--t:'+(5.5+(i*3)%4)+'s"><rect x="0" y="'+(d?58:32)+'" width="19" height="10" rx="3" fill="'+['#121212','#fff','#77746c','#fff','#d9d5cb'][i%5]+'"/></g>';}
    g+='<g class="'+(light?'wcr':'wwt')+'"><circle cx="156" cy="94" r="6" fill="#121212"/><circle cx="156" cy="94" r="2.6" fill="#fff"/></g>'+(light?'<g transform="translate(184 6)"><rect width="10" height="20" rx="3" fill="#121212"/><circle class="tl-r" cx="5" cy="5.6" r="2.8" fill="#c0392b"/><circle class="tl-g" cx="5" cy="14" r="2.8" fill="#2f9d63"/></g>':'');
    return '<svg class="v-s" viewBox="0 0 312 104" role="img" aria-label="'+(light?'מעבר חצייה עם רמזור':'חצייה בלי רמזור')+'">'+g+'</svg><p class="v-n">'+(light?'עם רמזור':'בלי רמזור')+' · כ-'+nice(veh)+' כלי רכב ביום</p>';};
  /* one kilometre of the ride, with its signals */
  Dr.stops=(per,ref)=>{ref=ref||1;const row=(n,y,l,c)=>{const k=Math.max(0,Math.round(n));let g='<path d="M6 '+y+'H306" stroke="'+c+'" stroke-width="7"/>';for(let i=0;i<k;i++)g+='<circle class="nd" style="--i:'+i+'" cx="'+(306-(i+0.5)/k*300).toFixed(1)+'" cy="'+y+'" r="5.4" fill="#121212" stroke="#fff" stroke-width="1.6"/>';return g+'<text x="306" y="'+(y+21)+'" text-anchor="start" font-size="12" fill="#44423d" style="direction:rtl">'+esc(l)+'</text>';};
    return '<svg class="v-s" viewBox="0 0 312 84" role="img" aria-label="עצירות בכל קילומטר">'+row(per,14,'כאן: '+per.toFixed(1)+' עצירות בכל ק״מ',TOK.ill.bike)+row(ref,56,'ההמלצה לדרך ראשית: עד עצירה אחת','#d9d5cb')+'</svg>';};
  /* an area beside a football pitch, same scale */
  Dr.plot=(a,col)=>{const k=a>16000?Math.sqrt(16000/a)*1.1:1.1,pw=105*k,ph=68*k,s=Math.sqrt(a)*k;return '<svg class="v-s" viewBox="0 0 312 150" role="img" aria-label="'+nice(a)+' מטר רבוע, ליד מגרש כדורגל"><g transform="translate('+(80-pw/2).toFixed(1)+' '+(126-ph).toFixed(1)+')"><rect width="'+pw.toFixed(1)+'" height="'+ph.toFixed(1)+'" fill="#f1efe8" stroke="#a8a49a"/><path d="M'+(pw/2).toFixed(1)+' 0V'+ph.toFixed(1)+'" stroke="#a8a49a"/><circle cx="'+(pw/2).toFixed(1)+'" cy="'+(ph/2).toFixed(1)+'" r="'+(9.15*k).toFixed(1)+'" fill="none" stroke="#a8a49a"/></g><rect class="gr" x="'+(226-s/2).toFixed(1)+'" y="'+(126-s).toFixed(1)+'" width="'+s.toFixed(1)+'" height="'+s.toFixed(1)+'" fill="'+(col||'#8fbf78')+'"/><text x="80" y="143" text-anchor="middle" font-size="12" fill="#44423d" style="direction:rtl">מגרש כדורגל</text><text x="226" y="143" text-anchor="middle" font-size="12" font-weight="700" style="direction:rtl">'+esc(nice(a)+' מ״ר')+'</text></svg>';};
  /* the way through the garden and the way around it */
  Dr.short=(d,net)=>{const r=cap(net/d,1.2,4),h=cap((r-1)*34,14,66);return '<svg class="v-s" viewBox="0 0 312 '+(h+44).toFixed(0)+'" role="img" aria-label="דרך הגינה מול הדרך מסביב"><rect x="56" y="14" width="200" height="'+h.toFixed(0)+'" fill="#d9e8cd"/><path d="M40 '+(h+22)+'V8H272V'+(h+22)+'" fill="none" stroke="#a8a49a" stroke-width="3" stroke-dasharray="6 5"/><path d="M40 '+(h+22)+'H272" stroke="#121212" stroke-width="4"/><circle class="wlk" cx="156" cy="'+(h+22)+'" r="6" fill="#121212" stroke="#fff" stroke-width="2"/><text x="156" y="'+(h+40)+'" text-anchor="middle" font-size="14" font-weight="700" style="direction:rtl">'+esc(nice(d)+' מ׳ דרך הגינה')+'</text><text x="156" y="28" text-anchor="middle" font-size="12" fill="#44423d" style="direction:rtl">'+esc(net>=2000?'יותר מ-2 ק״מ מסביב':nice(net)+' מ׳ מסביב')+'</text></svg>';};
  /* trains on a track: one minute of the timetable is one second here */
  Dr.track=min=>{const t=cap(min*2.4,4,26);let g='<path d="M0 20H312M0 30H312" stroke="#77746c" stroke-width="1.6"/>';for(let x=4;x<312;x+=11)g+='<path d="M'+x+' 16v18" stroke="#c9c4b8" stroke-width="3"/>';g+='<g class="car" style="--d:-1.2s;--t:'+t.toFixed(1)+'s"><rect x="-60" y="14" width="78" height="22" rx="6" fill="#121212"/><path d="M-54 19h14v8h-14zM-36 19h14v8h-14zM-18 19h14v8h-14zM0 19h12v8H0z" fill="#fff"/></g>';return '<svg class="v-s" viewBox="0 0 312 50" role="img" aria-label="רכבת כל '+Math.round(min)+' דקות">'+g+'</svg>';};

  /* ---------- who lives within a walk: the city lights up from the place outwards ---------- */
  function walkScene(x,y,dist,lim){lim=lim||15;const ed=[];for(let e=0;e<M;e++)if((dist[E[2*e]]+dist[E[2*e+1]])/160<=lim)ed.push(e);return{leg:[['ramp',['20 דק׳ הליכה','0']]],layers:[{ed,by:e=>colMin((dist[E[2*e]]+dist[E[2*e+1]])/160),w:.8,from:[x,y],ms:1900}],rings:[st1(x,y)],bb:box(x,y,lim*62)};}
  function reach(a,x,y,dist,cat){a.add({k:'reach',s:cat.p10>=8000?1:cat.p10<2000?-1:0,t:cat.p10>=400?nice(cat.p10)+' תושבים עד 10 דקות הליכה':'כמעט אף אחד לא גר במרחק הליכה',p:(cat.p5<1?'**אף אחד לא גר** עד 5 דקות הליכה':'**'+nice(cat.p5)+' תושבים** גרים עד 5 דקות הליכה')+', ו-'+nice(cat.p15)+' עד רבע שעה, ברשת הרחובות ולא בקו ישר.',v:Dr.bars([{l:'עד 5 דק׳',v:cat.p5,c:'#121212'},{l:'עד 10 דק׳',v:cat.p10,c:'#77746c'},{l:'עד 15 דק׳',v:cat.p15,c:'#a8a49a'}],null,nice),src:null,m:()=>walkScene(x,y,dist)});}
  const stName=i=>P.rail_future.n[i].split(' · ').pop();
  function transit(a,x,y,rail,bus,lim){const st=P.rail_future,ph=nice(bus.peakH),R=rail.filter(q=>S.future||!['סגול','ירוק'].includes(st.l[q.i])),m=()=>({rings:bus.ids.map(i=>({x:BUSSTOPS.xy[2*i],y:BUSSTOPS.xy[2*i+1],r:9,fill:'#fff'})).concat(rail.slice(0,6).map(q=>({x:st.xy[2*q.i],y:st.xy[2*q.i+1],r:20,fill:'#121212',delay:500})),[st1(x,y)]),labels:rail.slice(0,6).map(q=>({x:st.xy[2*q.i],y:st.xy[2*q.i+1],t:stName(q.i),dy:24})),bb:box(x,y,rail.length?760:520)});
    const rows=rail.slice(0,4).map(q=>({l:stName(q.i),v:q.t,c:['סגול','ירוק'].includes(st.l[q.i])&&!S.future?'#c9c4b8':'#121212'}));
    if(R.length)a.add({k:'rail',s:1,t:'תחנת '+stName(R[0].i)+': '+fmtMin(R[0].t)+' ברגל',p:(R.length>1?'**'+(R.length===2?'שתי':R.length)+' תחנות** של רכבת או רק״ל עד 10 דקות הליכה':'**תחנה אחת** של רכבת או רק״ל עד 10 דקות הליכה')+', ועוד **'+ph+' יציאות אוטובוס** בשעת שיא מתחנות שעד '+lim+' מ׳.'+(rows.some(q=>q.c==='#c9c4b8')?' באפור: תחנות שעוד לא נפתחו.':''),v:Dr.bars(rows,10,fmtMin),src:null,m});
    else a.add({k:'rail',s:bus.peakH>=40?0:-1,t:bus.peakH>=40?'מגיעים לכאן באוטובוס, לא ברכבת':bus.peakH<1?'אין תחנה אחת ממש קרובה':'מעט תחבורה ציבורית ליד',p:'אין תחנת רכבת או רק״ל פעילה עד 10 דקות הליכה'+(bus.peakH<1?', ו**אין תחנת אוטובוס** עד '+lim+' מ׳.':'. מתחנות האוטובוס שעד '+lim+' מ׳ יוצאים **'+ph+' אוטובוסים בשעת שיא**.')+(rail.length?' ב-2031 תיפתח תחנת **'+stName(rail[0].i)+'**, '+fmtMin(rail[0].t)+' מכאן.':''),v:Dr.bus(bus.peakH,false,14),src:null,m});}

  function station(i,o){const st=P.rail_future,x=st.xy[2*i],y=st.xy[2*i+1],a=mk(),{dist,cat,bus,g,op}=o,l=st.l[i];
    if(FST.has(i)){const f=FST.get(i),now=D.rail_now[st.node[i]]/80;a.add({k:'open',s:0,t:'צפויה להיפתח: '+f.d,p:esc(f.n)+'. **התאריכים נדחו כבר כמה פעמים**. היום הולכים מכאן '+(now>=50?'יותר מ-50 דק׳':fmtMin(now))+' לתחנת הרכבת או הרק״ל הקרובה.',v:Dr.bars([{l:'היום',v:Math.min(50,now),c:'#a8a49a'},{l:'עם התחנה',v:0.4,c:colRG(0.95)}],null,v=>v<1?'0 דק׳':fmtMin(v)),src:null,m:()=>({rings:[st1(x,y)],bb:box(x,y,700)})});}
    reach(a,x,y,dist,cat);
    if(op&&g&&g.peakH>=2){const each=60/(g.peakH/2);a.add({k:'freq',s:each<=10?1:0,t:each<4?'רכבת כל כמה דקות':'רכבת כל '+Math.round(each)+' דקות בערך',p:'**'+Math.round(g.peakH)+' רכבות בשעת שיא** בשני הכיוונים יחד, ו-'+fmt.format(g.day)+' ביום, לפי לוח הזמנים של יום שלישי 22.12.2026.',v:Dr.track(each),src:null,m:()=>({rings:[{x,y,r:40,fill:'rgba(18,18,18,.1)'},st1(x,y)],bb:box(x,y,600)})});}
    if(bus.routes.length){const n=nLines(bus.routes);a.add({k:'bus',s:n>=8?1:0,t:n===1?'קו אוטובוס אחד ממש ליד':n+' קווי אוטובוס ממש ליד',p:'**'+nice(bus.peakH)+' יציאות בשעת שיא** מ-'+bus.ids.length+' תחנות שעד 300 מ׳ הליכה. הרשימה למטה: לחיצה על קו מראה את מסלולו.',v:Dr.bus(bus.peakH,false,14),src:null,m:()=>({rings:bus.ids.map(j=>({x:BUSSTOPS.xy[2*j],y:BUSSTOPS.xy[2*j+1],r:10,fill:'#fff'})).concat([st1(x,y)]),bb:box(x,y,380)})});}
    return a;}

  function garden(g,o){const a=mk(),x=g.x,y=g.y,cn=CONN[GCONN.get(g.i)];
    if(g.a)a.add({k:'size',s:0,t:g.a>=PITCH*1.5?(g.a/PITCH<10?(g.a/PITCH).toFixed(1).replace('.0',''):Math.round(g.a/PITCH))+' מגרשי כדורגל של ירוק':g.a>=PITCH*0.75?'גדול כמו מגרש כדורגל':g.a>=1500?'כ-'+pc(Math.round(g.a/PITCH*20)*5)+' ממגרש כדורגל':'גינת כיס',p:'**'+nice(g.a)+' מ״ר**, לפי השכבה העירונית.'+(g.acc?' רשומה כנגישה.':''),v:Dr.plot(g.a),src:null,m:()=>({rings:[{x,y,r:Math.max(16,Math.sqrt(g.a/Math.PI)),fill:'rgba(95,156,79,.45)',col:'#3f7a37'}],bb:box(x,y,Math.max(260,Math.sqrt(g.a)*1.3))})});
    if(cn){const pair=cn.s[0]&&cn.s[1]&&cn.s[0]!==cn.s[1]?'בין '+cn.s[0]+' ל'+cn.s[1]:cn.s[0]||cn.s[1]?'ליד '+(cn.s[0]||cn.s[1]):'';const near=[cn.s[0],cn.s[1]].filter(Boolean).map(n=>nearEd(n,x,y,Math.max(260,Math.sqrt(g.a||4000)*1.2)));
      a.add({k:'short',s:1,t:'קיצור דרך של '+nice(cn.save)+' מ׳',p:(pair?pair+' ':'')+'הולכים **'+nice(cn.d)+' מ׳ דרך הגינה**, במקום '+(cn.net>=2000?'יותר מ-2 ק״מ':nice(cn.net)+' מ׳')+' מסביב.'+(cn.bike?' גם שביל אופניים עובר בה.':'')+' אם הגינה ננעלת בלילה, הקיצור נעלם איתה: על שעות הפתיחה אין נתון פתוח.',v:Dr.short(cn.d,cn.net),src:'blocks',m:()=>({layers:near.filter(e=>e.length).map(ed=>({ed,col:'#121212',w:1.2})),rings:[{x,y,r:Math.max(16,Math.sqrt((g.a||2000)/Math.PI)),fill:'rgba(95,156,79,.45)',col:'#3f7a37'}],bb:box(x,y,Math.max(300,Math.sqrt(g.a||4000)*1.2))})});}
    reach(a,x,y,o.dist,o.cat);transit(a,x,y,o.rail,o.bus,300);return a;}

  function dest(q,o){const a=mk(),x=q.x,y=q.y,{dist,cat,b15,bus,rail,openA,openL,spaces}=o;
    reach(a,x,y,dist,cat);
    if(b15>cat.p15*1.5)a.add({k:'bike',s:1,t:'באופניים, פי '+Math.round(b15/Math.max(1,cat.p15))+' אנשים ברבע שעה',p:'**כ-'+nice(b15)+' תושבים** גרים עד רבע שעה רכיבה מכאן, ורק '+nice(cat.p15)+' עד רבע שעה הליכה.',v:Dr.bars([{l:'ברגל',v:cat.p15,c:'#a8a49a'},{l:'באופניים',v:b15,c:'#121212'}],null,nice),src:null,m:()=>{const ed=[];for(let e=0;e<M;e++)if((dist[E[2*e]]+dist[E[2*e+1]])/2<=3750)ed.push(e);return{leg:[['#121212','עד רבע שעה ברגל'],['#a8a49a','עד רבע שעה באופניים']],layers:[{ed,by:e=>(dist[E[2*e]]+dist[E[2*e+1]])/2<=1200?'#121212':'#a8a49a',w:.6,from:[x,y],ms:2200}],rings:[st1(x,y)],bb:box(x,y,3300)};}});
    transit(a,x,y,rail,bus,500);
    if(openL.length&&openA>=1500)a.add({k:'lots',s:-1,t:(openA/PITCH>=1.5?Math.round(openA/PITCH)+' מגרשי כדורגל':openA/PITCH>=0.85?'מגרש כדורגל':'חצי מגרש כדורגל ויותר').replace('חצי מגרש כדורגל ויותר',openA/PITCH>=0.45?'חצי מגרש כדורגל':nice(openA)+' מ״ר')+' של מכוניות חונות ממש ליד',p:'**'+(openL.length>1?(openL.length===2?'שני':openL.length)+' חניונים פתוחים תופסים ':'חניון פתוח אחד תופס ')+nice(openA)+' מ״ר** עד 400 מ׳ מכאן.'+(spaces?' בכל החניונים שציינו קיבולת יש '+nice(spaces)+' מקומות.':'')+' על חניה ברחוב אין נתון עירוני פתוח.',v:Dr.pitches(openA),src:'glass',fix:()=>({title:'כל החניונים במפה',go:()=>{cardMode('car');flyTo(x,y,Math.max(V.s,0.8));}}),m:()=>({rings:openL.map(l=>({x:l.x,y:l.y,r:Math.sqrt(l.a/Math.PI)*1.15,fill:'rgba(18,18,18,.78)'})).concat([st1(x,y)]),labels:openL.slice().sort((p,r)=>r.a-p.a).slice(0,3).map(l=>({x:l.x,y:l.y,t:nice(l.a)+' מ״ר',dy:22})),bb:box(x,y,460)})});
    return a;}

  /* ---------- a gateway between two chains ---------- */
  const fixOf=(g,re)=>{for(const id of g.fix||[]){const k=FIXID.get(id);if(k!=null&&re.test(FIXES[k].type+' '+FIXES[k].title))return{f:FIXES[k],go:()=>({title:mlText(FIX.titleOf(FIXES[k])),go:()=>fixCard(k)})};}return null;};
  const lineOf=(pl,i)=>{const a=pl.st[i||0],b=pl.st[(i||0)+1];return pl.xy.subarray?pl.xy.subarray(a,b):pl.xy.slice(a,b);};
  const hurtT=n=>n===1?'פגיעה אחת בהולכי רגל':n+' פגיעות בהולכי רגל';
  function gate(g){const a=mk(),L=g.pl?[{xy:lineOf(g.pl),col:'#121212',w:1.1,ms:1400}]:[],bike=g.mode==='bike',fl=g.pl?[{xy:lineOf(g.pl),kind:bike?'bike':'walk',gap:bike?60:30,v:bike?58:26}]:[],bb=[g.bb[0]-90,g.bb[1]-90,g.bb[2]+90,g.bb[3]+90],yr=LRI(CRYRS.join('\u2060–\u2060'));
    const by=new Map();for(const c of g.cross){if(c[6]!==2||!goodName(c[0])||/בלי שם/.test(c[0]))continue;const k=Math.round(c[4]/25)+','+Math.round(c[5]/25),o=by.get(k);if(!o||c[2]>o[2])by.set(k,c);}
    const X=[...by.values()].sort((p,q)=>p[1]-q[1]||q[2]-p[2]),used=new Set();
    for(const c of X.slice(0,3)){const fx=c[1]?null:fixOf(g,new RegExp('על '+c[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&')));if(fx)used.add(fx.f.id);const ne=nearEd(c[0],c[4],c[5],260);
      a.add({k:'zebra',s:c[1]&&!c[3]?0:-1,w:(c[1]?0:2)+c[2]/40000+c[3]/6,t:c[1]?'לחכות לירוק ב'+c[0]:'לחצות את '+c[0]+' בלי רמזור',p:'**כ-'+nice(c[2])+' כלי רכב ביום** עוברים כאן'+(c[1]?', והחצייה ברמזור':'')+'.'+(c[3]?' ב-'+yr+': '+hurtT(c[3])+'.':''),v:Dr.zebra(c[2],!!c[1]),src:!c[1]?'blocks':null,fix:fx?fx.go:null,m:()=>({lines:L,layers:[{ed:ne,col:colRG(c[1]?0.45:0.06),w:1.5,delay:300}],flow:[{ed:ne,kind:'car',gap:26,v:80,min:40}].concat(fl),rings:[{x:c[4],y:c[5],r:20,fill:'rgba(255,255,255,.7)'}],labels:[{x:c[4],y:c[5],t:c[0],dy:26,inv:1}],bb:box(c[4],c[5],260)})});}
    const big=Math.max(g.up,g.dn);
    if(big>=4){const fx=fixOf(g,/^ramp/);if(fx)used.add(fx.f.id);a.add({k:'climb',s:-1,w:big/14,t:(g.up>=g.dn?'עולים ':'יורדים ')+Math.round(big)+' מ׳ בדרך',p:(g.g60>=4?'השיפוע מגיע ל-**'+Math.round(g.g60)+'%** על 60 מ׳. ':'')+'לרמפה נגישה מותר עד 8.3%.'+(g.confirmed?'':' שני מודלי הגובה לא מסכימים ביניהם, וכאן מוצג הנמוך.')+' מדרגות ורמפות קיימות לא מופיעות בנתונים.',v:gateProfile(g,fx?fx.f:null),src:null,fix:fx?fx.go:null,m:()=>({lines:L,flow:fl,bb})});}
    if(g.weak&&g.weak.length){const w=g.weak.filter(q=>goodName(q[0])),W_=w.sort((p,q)=>q[1]-p[1])[0];if(W_&&W_[1]>=60){const ne=nearEd(W_[0],(g.bb[0]+g.bb[2])/2,(g.bb[1]+g.bb[3])/2,420);a.add({k:'weak',s:-1,w:0.5+W_[1]/500,t:fmtM(W_[1])+' לא נעימים ב'+W_[0],p:'הציון של הקטע '+(bike?'לרכיבה':'להליכה')+' הוא **'+W_[2]+' מתוך 100**.'+(w.length>1?' גם '+w.slice(1,3).map(q=>q[0]+' ('+q[2]+')').join(' ו')+' חלשים.':''),v:Dr.bars(w.slice(0,3).map(q=>({l:q[0],v:q[2],c:colRG(q[2]/100)})),100),src:null,m:()=>({lines:L,layers:[{ed:ne,by:e=>colRG(LS[bike?'bike':'walk'][e]),w:1.5,delay:300}],flow:fl,bb})});}}
    if(bike&&g.nopath>=30)a.add({k:'nopath',s:-1,w:0.8+g.nopath/500,t:fmtM(g.nopath)+' בין המכוניות',p:'**אין שביל** בקטע הזה, והרוכבים חולקים את הכביש עם תנועה כבדה.',v:Dr.gap({t:fmtM(g.nopath),n:gateName(g)}),src:null,m:()=>({lines:L,flow:fl,bb})});
    if(bike&&g.dismount>15)a.add({k:'dis',s:-1,w:0.7,t:'יורדים מהאופניים והולכים '+fmtM(g.dismount),p:'השביל כאן מיועד **להולכי רגל בלבד**.',v:'',src:null,m:()=>({lines:L,bb})});
    if(g.detour>1.5){const fx=fixOf(g,/^passage/),air=g.len/g.detour;if(fx)used.add(fx.f.id);a.add({k:'detour',s:-1,w:0.6+(g.detour-1.5),t:'הדרך ארוכה פי '+g.detour.toFixed(1)+' מהקו הישר',p:'הולכים **'+fmtM(g.len)+'** כדי להתקדם '+fmtM(air)+'. מה חוסם את הקו הישר, גדר או מגרש, לא מופיע בנתונים.',v:Dr.bars([{l:'בדרך',v:g.len},{l:'בקו ישר',v:air,c:'#a8a49a'}],null,fmtM),src:'blocks',fix:fx?fx.go:null,m:()=>{const q=lineOf(g.pl),n=q.length;return{lines:L.concat([{xy:Float32Array.from([q[0],q[1],q[n-2],q[n-1]]),col:colRG(0.95),w:.7,dash:1,delay:900,ms:700}]),bb};}});}
    a.sort((p,q)=>q.w-p.w);const out=a.slice(0,5);if(!out.length&&g.pl)out.push({k:'ok',s:1,t:'עוברים מרצף לרצף בלי להפסיק',p:'**'+fmtM(g.len)+'** בלי חצייה של כביש סואן, בלי עלייה ובלי עקיפה.',v:'',src:null,m:()=>({lines:L,flow:fl,bb})});
    out.rest=(g.fix||[]).filter(id=>!used.has(id)&&FIXID.has(id)).map(id=>FIXID.get(id));return out;}

  /* ---------- a network of paths or walking streets, and one long ride ---------- */
  const listOf=(rows,n)=>{const k=rows.slice(0,n||3);return k.map(q=>ML(q.t,{pts:[[q.x,q.y,18]]})).join(', ')+(rows.length>k.length?' ועוד '+(rows.length-k.length):'');};
  const yrs=()=>LRI(NET.years_crashes.join('\u2060–\u2060'));
  function crashes(a,cross,base,bb,ped){const X=cross.filter(x=>goodName(sname(x[2])||'')),un=X.filter(x=>!x[3]),hit=X.filter(x=>ped?x[6]>=2:(x[4]>=5||x[5]>=1)).sort((p,q)=>ped?q[6]-p[6]:q[4]-p[4]);
    if(hit.length){const tot=hit.reduce((s,x)=>s+(ped?x[6]:x[4]),0);a.add({k:'crash',s:-1,t:hit.length===1?'בצומת אחד כבר נפגעו אנשים':'ב-'+hit.length+' צמתים כבר נפגעו אנשים',p:'ב-'+yrs()+' היו בהם **'+(ped?tot+' פגיעות בהולכי רגל':tot+' תאונות עם נפגעים')+'**. הבולטים: '+listOf(hit.map(x=>({x:x[0],y:x[1],t:sname(x[2])+' ('+(ped?x[6]:x[4])+')'})),4)+'.'+(ped?'':' הקובץ הציבורי לא מפריד רוכבי אופניים.'),v:Dr.bars(hit.slice(0,4).map(x=>({l:sname(x[2]),v:ped?x[6]:x[4],c:colRG(0.06)}))),src:null,m:()=>({...base(),rings:hit.map(x=>({x:x[0],y:x[1],r:26+(ped?x[6]:x[4])*5,fill:'rgba(160,22,38,.16)',col:colRG(0.03)})),labels:hit.slice(0,5).map(x=>({x:x[0],y:x[1],t:sname(x[2]),dy:24})),bb})});}
    if(un.length)a.add({k:'cross',s:-1,t:un.length===1?'לחצות את '+sname(un[0][2])+' בלי רמזור':un.length+' כבישים ראשיים בלי רמזור',p:'החציות: '+listOf(un.map(x=>({x:x[0],y:x[1],t:sname(x[2])})),5)+'.',v:Dr.zebra(14000,false).replace(/ · כ-.*?<\/p>/,'</p>'),src:'blocks',m:()=>({...base(),rings:un.map(x=>({x:x[0],y:x[1],r:30,fill:'rgba(255,255,255,.7)',col:colRG(0.03)})),labels:un.slice(0,6).map(x=>({x:x[0],y:x[1],t:sname(x[2]),dy:24})),bb})});}
  function net(k,r){const a=mk(),st=r.st,ed=Array.from(r.ed),bb=[r.bb[0]-60,r.bb[1]-60,r.bb[2]+60,r.bb[3]+60],bike=k==='bike',base=()=>({layers:[{ed,col:'#77746c',w:.7,ms:500}]}),kind=bike?'bike':'walk';
    if(bike){a.add({k:'span',s:1,t:(st.good/1000).toFixed(0)+' ק״מ של שביל טוב, מחוברים',p:'**'+pc(st.good/st.len*100)+' מהרשת** בשביל דו-סטרי, ו-'+st.qa+'% ממנה ברמת הכביש. '+(st.loops>=2?st.loops+' מעגלים סגורים: יש יותר מדרך אחת להגיע לאותו מקום.':''),v:Dr.bars([{l:'שביל טוב',v:st.good,c:colRG(0.95)},{l:'שביל חלש',v:st.weak,c:colRG(0.4)},{l:'בלי שביל',v:st.gap,c:colRG(0.05)}].filter(q=>q.v>0),null,fmtM),src:null,m:()=>({layers:[{ed,by:e=>{const j=r.ed.indexOf(e);return r.kd[j]===2?'#121212':colRG(r.kd[j]===1?0.4:0.05);},w:1,ms:1700,from:[r.bb[0],r.bb[1]]}],flow:[{ed,kind,gap:70,v:60,max:20}],bb})});
      const per=st.sig/(st.len/1000);if(per>1)a.add({k:'stops',s:-1,t:'רמזור בכל '+nice(1000/per)+' מ׳',p:'**'+st.sig+' רמזורים** לאורך הרשת. ההמלצה האירופית (ECF) לדרך אופניים ראשית היא עד עצירה אחת בכל ק״מ. כמה זמן מחכים בכל אחד: אין נתון פתוח.',v:Dr.stops(per),src:null,m:()=>({...base(),flow:[{ed,kind,gap:70,v:30,max:16}],bb})});
      if(r.weak.length){const w=r.weak.map(q=>({x:q[3],y:q[4],t:q[0]+' ('+fmtM(q[1])+')',n:q[0],gap:!q[2],m:q[1]})).filter(q=>goodName(q.n)).sort((p,q)=>q.m-p.m);a.add({k:'weak',s:-1,t:w.length===1?'נקודה אחת שבה הרשת נחלשת':'ב-'+w.length+' מקומות הרשת נחלשת',p:'שביל בכיוון אחד, ישן או על המדרכה, או חציית צומת בלי שביל: '+listOf(w,4)+'.',v:Dr.gap({t:fmtM(w[0].m),n:'הארוך שבהם: '+w[0].n}),src:null,m:()=>({...base(),rings:w.map(q=>({x:q.x,y:q.y,r:34,fill:'rgba(255,255,255,.7)',col:colRG(0.05)})),labels:w.slice(0,5).map(q=>({x:q.x,y:q.y,t:q.n,dy:24})),bb})});}}
    else{a.add({k:'span',s:1,t:pc(st.core/st.len*100)+' מהרשת: רחובות מצוינים',p:'**'+fmtM(st.live)+' של רחובות תוססים**, עם עסקים וצל, ועוד '+fmtM(st.len-st.live)+' שקטים וירוקים.'+(st.carfree>=200?' '+fmtM(st.carfree)+' בלי מכוניות.':'')+(st.loops>=3?' '+st.loops+' מעגלים סגורים: אפשר לחזור בדרך אחרת.':''),v:Dr.bars([{l:'תוססים',v:st.live,c:'#121212'},{l:'שקטים וירוקים',v:st.len-st.live,c:'#6fa05c'}],null,fmtM),src:'love',m:()=>({leg:[['ramp',['ציון 0','100']]],layers:[{ed,by:e=>colRG(r.sc[r.ed.indexOf(e)]/100),w:1,ms:1700}],flow:[{ed,kind,gap:44,v:26,max:20}],bb})});
      if(st.shade>=50||st.shade<30)a.add({k:'shade',s:st.shade>=50?1:-1,t:st.shade>=50?'כמעט כל הדרך בצל'.replace('כמעט כל',st.shade>=75?'כמעט כל':'רוב'):'רשת הליכה, כמעט בלי צל',p:'**'+st.shade+'% מהמדרכות** בצל עצים. צל של בניינים בסמטאות צרות לא נמדד.',v:Dr.trees(st.shade,meanE(CITY.all,e=>SH[e])),src:'shade',m:()=>({leg:[['ramp',['0% צל','60%+']]],layers:[{ed,by:e=>colRG(Math.min(1,SH[e]/60)),w:1.1}],bb})});
      if(st.quiet<30)a.add({k:'noise',s:-1,t:'נעים ללכת, קשה לשמוע',p:'רוב הרחובות ברשת **רועשים**: ציון השקט הוא '+st.quiet+' מתוך 100.',v:Dr.wave(meanE(ed,e=>ENDB[e])),src:'traffic',m:()=>({leg:[['ramp',[LRI('76 dB'),'52']]],layers:[{ed,by:e=>colRG(cap(1-(ENDB[e]-52)/24,0,1)),w:1.1}],bb})});
      if(r.weak.length){const w=r.weak.map(q=>({x:q[4],y:q[5],t:q[0]+' ('+fmtM(q[1])+')',n:q[0],m:q[1],l:CLBL[q[3]]})).filter(q=>goodName(q.n)).sort((p,q)=>q.m-p.m);if(w.length)a.add({k:'weak',s:-1,t:w.length===1?'חוליה חלשה אחת: '+w[0].n:w.length+' חוליות חלשות מחזיקות את הרשת',p:'בלעדיהן הרשת הייתה מתפרקת: '+listOf(w,4)+'. מה שחסר בהן בעיקר: **'+w[0].l+'**.',v:'',src:null,m:()=>({...base(),rings:w.map(q=>({x:q.x,y:q.y,r:32,fill:'rgba(255,255,255,.7)',col:colRG(0.05)})),labels:w.slice(0,5).map(q=>({x:q.x,y:q.y,t:q.n,dy:24})),bb})});}}
    crashes(a,r.cross,base,bb,!bike);
    const sh=bike?st.shade:null;if(sh!=null&&sh<20)a.add({k:'shade',s:-1,t:'רוכבים בשמש',p:'רק **'+sh+'% מהמדרכות** לאורך השבילים בצל עצים.',v:Dr.trees(sh,meanE(CITY.all,e=>SH[e])),src:'shade',m:()=>({leg:[['ramp',['0% צל','60%+']]],layers:[{ed,by:e=>colRG(Math.min(1,SH[e]/60)),w:1.1}],bb})});
    return a.slice(0,6);}
  function ride(r,near){const a=mk(),st=r.st,ed=Array.from(r.ed),bb=[r.bb[0]-60,r.bb[1]-60,r.bb[2]+60,r.bb[3]+60],ln=r.pl?[{xy:r.pl.xy||r.pl,col:'#77746c',w:.8}]:null,base=()=>ln?{lines:ln}:{layers:[{ed,col:'#77746c',w:.8,ms:500}]},fl=ln?[{xy:ln[0].xy,kind:'bike',gap:52,v:62}]:[{ed,kind:'bike',gap:52,v:62}];
    const ok=(st.len-st.gap-st.weak)/st.len*100;a.add({k:'span',s:ok>=80||r.ovr?1:0,t:Math.round(st.len/250)+' דקות רכיבה, '+(r.ovr?'והים מצד אחד':ok>=97?'כולן על שביל טוב':pc(ok)+' מהן על שביל טוב'),p:'**'+(st.len/1000).toFixed(1)+' ק״מ** ב-15 קמ״ש, בלי לספור המתנה ברמזורים.'+(r.ovr?' השביל דו-סטרי ורציף לאורך '+fmtM(st.len-st.gap)+', אבל בשכבה העירונית הוא רשום בלי מפלס ומלפני 2016, ולכן הציון שלו נמוך.':'')+(st.qa>=50?' '+st.qa+'% מהדרך ברמת הכביש, מופרדת מהמדרכה.':'')+(st.new?' '+fmtM(st.new)+' הם שבילים חדשים, בביצוע או בתכנית העבודה.':''),v:Dr.bars([{l:'שביל טוב',v:st.len-st.gap-st.weak,c:colRG(0.95)},{l:r.ovr?'שביל בלי רישום מפלס':'שביל חלש',v:st.weak,c:colRG(0.4)},{l:'בלי שביל',v:st.gap,c:colRG(0.05)}].filter(q=>q.v>0),null,fmtM),src:null,m:()=>({...(ln?{lines:[{...ln[0],col:'#121212',w:1.1,ms:1700}]}:{layers:[{ed,col:'#121212',w:1.1,ms:1700}]}),flow:fl,bb})});
    a.add({k:'stops',s:st.stops_km<=1?1:-1,t:st.stops_km<=1?'כמעט בלי לעצור':'עצירה אפשרית בכל '+nice(1000/st.stops_km)+' מ׳',p:'**'+st.sig+' רמזורים'+(st.x_un?' ו-'+st.x_un+' חציות של כביש ראשי בלי רמזור':'')+'**. ההמלצה האירופית (ECF): עד עצירה אחת בכל ק״מ בדרך ראשית, ועד 1.5 בדרך בסיסית.',v:Dr.stops(st.stops_km),src:null,m:()=>({...base(),rings:r.sig.map(s=>({x:s[0],y:s[1],r:14,fill:'#121212'})),flow:fl,bb})});
    if(near.weak.length){const w=near.weak;a.add({k:'weak',s:-1,t:w[0].gap?'השביל נעלם ב'+w[0].name:'השביל נחלש ב'+w[0].name,p:'שביל בכיוון אחד, ישן או על המדרכה, או חציית צומת בלי שביל: '+listOf(w.map(q=>({x:q.x,y:q.y,t:q.name+' ('+q.m+' מ׳)'})),4)+'.',v:Dr.gap({t:w[0].m+' מ׳',n:w[0].name}),src:null,m:()=>({...base(),rings:w.map(q=>({x:q.x,y:q.y,r:32,fill:'rgba(255,255,255,.7)',col:colRG(0.05)})),labels:w.slice(0,5).map(q=>({x:q.x,y:q.y,t:q.name,dy:24})),bb})});}
    if(st.shade>=40||st.shade<20)a.add({k:'shade',s:st.shade>=40?1:-1,t:st.shade>=40?'רוכבים בצל':'רוכבים בשמש',p:'**'+st.shade+'% מהמדרכות** לאורך הדרך בצל עצים.',v:Dr.trees(st.shade,meanE(CITY.all,e=>SH[e])),src:'shade',m:()=>({...base(),flow:fl,bb})});
    crashes(a,r.cross,base,bb,false);return a;}
  /* ---------- a proposed crossing and a missing link ---------- */
  const ba=(l,x,y)=>'<div class="v-ba"><div><small>היום</small><b>'+esc(x)+'</b></div><i aria-hidden="true"></i><div class="to"><small>אחרי</small><b>'+esc(y)+'</b></div><p class="v-n">'+esc(l)+'</p></div>';
  function crossing(k){const a=mk(),ed=Array.from(k.ed),veh=meanE(ed,e=>EVEH[e])*100,bb=box(k.x,k.y,Math.max(260,k.len*0.6)),base={ed,col:'#121212',w:1.4};
    a.add({k:'cross',s:-1,t:fmtM(k.len)+' בלי מקום לחצות',p:'בין שני רמזורים או צמתים מלאים. **התקן ברחוב כזה: '+k.std+' מ׳**. מעבר חצייה בלי רמזור לא מופיע בשום שכבה פתוחה, ולכן ייתכן שיש כאן אחד שלא נספר.',v:Dr.cross(k.len,[0,k.len],[0,k.len],veh),src:'blocks',m:()=>({layers:[{...base,col:colRG(0.05)}],flow:[{ed,kind:'car',gap:28,v:74}],bb})});
    a.add({k:'half',s:1,t:'מעבר אחד, חצי מהעקיפה',p:'מי שצריכים לחצות בנקודה אקראית הולכים היום בממוצע **'+fmtM(Math.round(k.len/2))+' מיותרים**, הלוך ושוב. מעבר באמצע הבלוק מוריד את זה ל-'+fmtM(Math.round(k.len/4))+'.',v:ba('עקיפה ממוצעת כדי לחצות',fmtM(Math.round(k.len/2)),fmtM(Math.round(k.len/4))),src:null,m:()=>({layers:[base],rings:[{x:k.x,y:k.y,r:22,fill:'#fff'}],labels:[{x:k.x,y:k.y,t:'מעבר חצייה',inv:1,dy:26}],bb})});
    a.add({k:'who',s:0,t:nice(k.res)+' תושבים משני צדי הכביש',p:'גרים עד 300 מ׳ מכאן, מהם **'+nice(k.side)+' בצד שפחות גרים בו**. לפי הצד הזה נקבע הדירוג: כשיש אנשים רק בצד אחד, אין למה לחצות.',v:Dr.bars([{l:'צד אחד',v:k.res-k.side,c:'#121212'},{l:'הצד השני',v:k.side,c:'#77746c'}],null,nice),src:null,m:()=>({layers:[base],rings:[{x:k.x,y:k.y,r:300,fill:'rgba(18,18,18,.08)'}],bb:box(k.x,k.y,360)})});return a;}
  function link(k){const a=mk(),ed=Array.from(k.ed),nm=linkName(k.n),near=()=>{const o=[];for(let e=0;e<M;e++)if(EBIKE[e]&&Math.hypot(EMX[e]-k.x,EMY[e]-k.y)<1100)o.push(e);return o;},bb=box(k.x,k.y,700),q=k.gain/k.len;
    a.add({k:'gap',s:-1,t:'חסרים '+fmtM(k.len)+' של שביל',p:(k.heavy>=50?'על כביש ראשי או רחוב עמוס, ולכן כדי שכל אחד ואחת ירכבו כאן צריך **שביל מופרד**.':k.ped>=50?'במעבר או ברחוב להולכי רגל: צריך **הסדר שיתוף מסומן**, לא שביל מופרד.':'ברחוב שקט: מספיקים **סימון והסדרה כרחוב אופניים**.')+(k.len<=30?' חוליה של עד 30 מ׳ היא לרוב חציית צומת, וייתכן שיש שם מעבר אופניים שחסר בשכבה העירונית.':''),v:Dr.gap({t:fmtM(k.len),n:nm}),src:null,m:()=>({layers:[{ed:near(),col:'#77746c',w:.7},{ed,col:colRG(0.05),w:1.7,delay:400}],bb:box(k.x,k.y,Math.max(220,k.len))})});
    a.add({k:'gain',s:1,t:q>=3?'כל מטר חדש מחזיר '+Math.round(q)+' מטרים':fmtM(k.gain)+' של שביל מתחברים',p:'**'+fmtM(k.gain)+' של שביל** '+(k.main?'שהיום עומדים לבד יתחברו לרשת הרציפה של העיר.':'משני קטעים נפרדים יהפכו לרצף אחד. שניהם עוד לא מחוברים לרשת הגדולה.'),v:Dr.bars([{l:'סוללים',v:k.len,c:colRG(0.05)},{l:'מתחבר',v:k.gain,c:colRG(0.95)}],null,fmtM),src:null,m:()=>({layers:[{ed:near(),col:'#121212',w:.8,delay:500,ms:1500,from:[k.x,k.y]},{ed,col:colRG(0.95),w:1.7}],flow:[{ed:near(),kind:'bike',gap:60,v:60,max:12}],bb})});
    a.add({k:'who',s:0,t:nice(k.res)+' תושבים עד 300 מ׳',p:'לפי אומדן האוכלוסייה העירוני לכל כתובת.',v:'',src:null,m:()=>({layers:[{ed,col:'#121212',w:1.5}],rings:[{x:k.x,y:k.y,r:300,fill:'rgba(18,18,18,.08)'}],bb:box(k.x,k.y,380)})});return a;}
  /* ---------- a bus stop ---------- */
  function stop(i,o){const a=mk(),{x,y,rs,dist,cat}=o,n=nLines(rs),pk=BUSSTOPS.peak[i]/2,each=pk?60/pk:99,r0=rs.length?RT.routes[rs[0]]:null;let e0=-1,bd=45;for(let e=0;e<M;e++){if(!(EBUSP[e]>0))continue;const d=segD(x,y,e);if(d<bd){bd=d;e0=e;}}
    const here={rings:[st1(x,y)],bb:box(x,y,900)},ed=e0>=0?streetEdges(ES[e0]).filter(e=>Math.hypot(EMX[e]-x,EMY[e]-y)<=700):[];
    if(n)a.add({k:'far',s:n>=8?1:0,t:n===1?'קו אחד, בלי להחליף':n+' קווים, בלי להחליף',p:'לשם מגיעים מכאן **באוטובוס אחד**'+(rs.length>10?', בעשרת הקווים התכופים':'')+'. לחיצה על קו ברשימה למטה מבליטה את המסלול שלו.',v:'<canvas id="rc" class="mini"></canvas>',src:null,m:()=>({rings:[st1(x,y)],bb:box(x,y,2600)})});
    if(pk>=1)a.add({k:'freq',s:each<=5?1:each>=12?-1:0,t:each<1.5?'אוטובוס בכל דקה':each<2.5?'אוטובוס כל שתי דקות':'אוטובוס כל '+Math.round(each)+' דקות',p:'**'+Math.round(pk)+' יציאות בשעת שיא**, כל הקווים יחד, ו-'+nice(BUSSTOPS.day[i])+' ביום.'+(r0&&n>1&&r0.pk>=2?' קו אחד מגיע הרבה פחות: התכוף ביותר, קו '+esc(r0.s)+', יוצא '+(Math.round(r0.pk/2)<=1?'פעם אחת':Math.round(r0.pk/2)+' פעמים')+' בשעה.':''),v:Dr.bus(pk,e0>=0&&!!EBL[e0],e0>=0&&obOK(e0)?OBV[e0]:14),src:null,m:()=>({...here,layers:ed.length?[{ed,col:'#121212',w:1}]:[],flow:ed.length?[{ed,kind:'bus',gap:90,v:60}]:[]})});
    if(e0>=0&&obOK(e0)&&(OBV[e0]<=14||OBV[e0]>=22)){const v=OBV[e0],sl=v<=14;a.add({k:'speed',s:sl?-1:1,t:sl?'כאן האוטובוס נוסע '+Math.round(v)+' קמ״ש':'כאן האוטובוס זורם: '+Math.round(v)+' קמ״ש',p:'זו **המהירות שנמדדה** בין 7:00 ל-9:00 בקטע של התחנה, כולל עצירות.'+(EBL[e0]?' יש כאן נת״צ.':sl?' **אין כאן נת״צ**.':''),v:Dr.bars([{l:'האוטובוס כאן',v,c:colRG(sl?0.06:0.95)},{l:'אופניים, 15 קמ״ש',v:15,c:'#a8a49a'}],25,q=>Math.round(q)+' קמ״ש'),src:null,m:()=>({leg:[[colRG(0.06),'מתחת ל-10 קמ״ש'],[colRG(0.95),'מעל 20']],layers:[{ed:ed.filter(e=>obOK(e)),by:e=>colRG(cap((OBV[e]-8)/14,0,1)),w:1.6}],...here})});}
    if(cat)reach(a,x,y,dist,cat);return a;}
  /* ---------- an address or a point on the map: a day on foot from this door ---------- */
  function point(o,q){const a=mk(),{R,daily,e,dist}=q,x=o.x,y=o.y,at=r=>{const p=P[r.k];return{x:p.xy[2*r.i],y:p.xy[2*r.i+1],n:p.n[r.i]||CAT[r.k].one};},far=daily.slice().sort((p,r)=>r.t-p.t),w=far[0],w2=far[1];
    const pins=L=>L.filter(r=>r.i>=0).map(r=>({x:at(r).x,y:at(r).y,r:12,fill:'#fff',lab:CAT[r.k].one}));
    if(w.t<60)a.add({k:'needs',s:w.t<=10?1:w.t<=15?0:-1,t:w.t<=15?'כל היום-יום עד '+Math.ceil(w.t)+' דק׳ הליכה':w2.t<=10?CAT[w.k].label+': '+fmtMin(w.t)+'. כל השאר קרוב':'לא הכול במרחק הליכה',p:(w.t<=15?'ממכולת ועד גן ילדים: **כל שבעת הצרכים היומיים** במרחק הליכה. הרחוק מביניהם: ':'הרחוק משבעת הצרכים היומיים: ')+CAT[w.k].label+(P[w.k].n[w.i]?' ('+P[w.k].n[w.i]+')':'')+', '+fmtMin(w.t)+'. הקרוב: '+CAT[far[far.length-1].k].label+', '+fmtMin(far[far.length-1].t)+'.',v:Dr.ruler(far.map(r=>[r.k,r.t])),src:null,m:()=>{const sc=walkScene(x,y,dist,15);return{...sc,rings:pins(daily).concat(sc.rings),labels:daily.filter(r=>r.i>=0).map(r=>({x:at(r).x,y:at(r).y,t:CAT[r.k].one,dy:20})),bb:box(x,y,Math.max(420,Math.min(1100,w.t*62)))};}});
    {const n=R.rail_now,f=R.rail_future,gain=n.t-f.t;if(n.i>=0&&f.i>=0&&f.t<120){const nN=at(n),fN=at(f),good=n.t<=10,soon=!good&&gain>=5;
      a.add({k:'rail',s:good||soon?1:f.t>15?-1:0,t:soon?'לרכבת היום '+fmtMin(n.t)+'. ב-2031: '+Math.round(f.t):good?'תחנת '+nN.n.split(' · ').pop()+': '+fmtMin(n.t)+' ברגל':'הרכבת רחוקה, '+(f.t>15?'גם ב-2031':fmtMin(n.t)+' ברגל'),p:'התחנה הפעילה הקרובה היא **'+nN.n.split(' · ').pop()+'**, '+fmtMin(n.t)+' מכאן.'+(gain>=1?' כשהקו הסגול והקו הירוק ייפתחו, הקרובה תהיה **'+fN.n.split(' · ').pop()+'**, '+fmtMin(f.t)+'.':''),v:Dr.bars([{l:'היום',v:Math.min(60,n.t),c:'#a8a49a'}].concat(gain>=1?[{l:'2031',v:f.t,c:colRG(0.95)}]:[]),Math.max(20,Math.min(60,n.t)),fmtMin),src:null,m:()=>({rings:[{x:nN.x,y:nN.y,r:22,fill:'#121212'}].concat(gain>=1?[{x:fN.x,y:fN.y,r:22,fill:colRG(0.95),delay:500}]:[],[st1(x,y)]),labels:[{x:nN.x,y:nN.y,t:nN.n.split(' · ').pop(),dy:26}].concat(gain>=1?[{x:fN.x,y:fN.y,t:fN.n.split(' · ').pop()+' (2031)',dy:26}]:[]),bb:[Math.min(x,nN.x,fN.x)-160,Math.min(y,nN.y,fN.y)-160,Math.max(x,nN.x,fN.x)+160,Math.max(y,nN.y,fN.y)+160]})});}}
    if(e>=0){const L=S.future?LS:LST,sc=L.score[e]*100,nm=SNAMES[ES[e]],ed=streetEdges(ES[e]).filter(q=>Math.hypot(EMX[q]-x,EMY[q]-y)<=600);a.add({k:'street',s:sc>=65?1:sc<45?-1:0,t:nm+': ציון '+Math.round(sc)+' ליד הבית',p:(ENDB[e]>=64?'**רועש**, '+LRI(ENDB[e]+' dB')+' על המדרכה':ENDB[e]<=58?'**שקט**, '+LRI(ENDB[e]+' dB')+' על המדרכה':LRI(ENDB[e]+' dB')+' על המדרכה')+', ו'+(SH[e]>=45?'**מוצל**':SH[e]>=20?'צל חלקי':'**כמעט בלי צל**')+' ('+SH[e]+'% מהמדרכה).',v:Dr.bars([['הליכה','walk'],['אופניים','bike'],['תחבורה ציבורית','transit']].map(([l,k])=>({l,v:Math.round(L[k][e]*100),c:colRG(L[k][e])})),100),src:null,fix:()=>({title:'לכרטיס הרחוב כולו',go:()=>openStreetAt(e)}),m:()=>({leg:[['ramp',['ציון 0','100']]],layers:[{ed,by:q=>colRG(L.score[q]),w:1.5}],flow:[{ed,kind:'walk',gap:24,v:26},{ed,kind:'car',gap:60,v:70,min:20}],rings:[st1(x,y)],bb:box(x,y,420)})});}
    {const g=R.park,b=R.bigpark;if(g.i>=0){const near=g.t<=4,G=at(g);a.add({k:'green',s:near?1:g.t>8?-1:0,t:near?'גינה '+(g.t<1?'ממש ליד הבית':'במרחק '+fmtMin(g.t)):g.t>8?'גם לגינה הקרובה הולכים '+fmtMin(g.t):'גינה במרחק '+fmtMin(g.t),p:'הקרובה: **'+G.n+'**.'+(b.i>=0&&b.t<60?' הפארק הגדול הקרוב, '+at(b).n+', במרחק '+fmtMin(b.t)+'.':''),v:'',src:null,m:()=>({rings:[{x:G.x,y:G.y,r:34,fill:'rgba(95,156,79,.45)',col:'#3f7a37'}].concat(b.i>=0?[{x:at(b).x,y:at(b).y,r:70,fill:'rgba(95,156,79,.45)',col:'#3f7a37',delay:400}]:[],[st1(x,y)]),labels:[{x:G.x,y:G.y,t:G.n,dy:24}],bb:box(x,y,Math.max(340,Math.min(1200,Math.hypot(G.x-x,G.y-y)*1.4)))})});}}
    {const h=R.shelter;if(h.i>=0&&h.t<40){const H=at(h);a.add({k:'shelter',s:h.t<=3?1:0,t:'מקלט ציבורי: '+fmtMin(h.t)+' ברגל',p:'הקרוב ברשת הרחובות: **'+(P.shelter.a[h.i]||H.n)+'**, כ-'+nice(h.t*80)+' מ׳. ממ״דים וחדרי מדרגות לא מופיעים בנתונים הפתוחים.',v:'',src:null,m:()=>({rings:[{x:H.x,y:H.y,r:22,fill:'#121212'},st1(x,y)],labels:[{x:H.x,y:H.y,t:'מקלט',dy:26}],bb:box(x,y,Math.max(300,Math.hypot(H.x-x,H.y-y)*1.4))})});}}
    return a;}
  /* ---------- a proposed bus lane ---------- */
  function lane(k){const a=mk(),ed=Array.from(k.ed),bb=[1e9,1e9,-1e9,-1e9];for(const e of ed){bb[0]=Math.min(bb[0],EMX[e]-200);bb[1]=Math.min(bb[1],EMY[e]-200);bb[2]=Math.max(bb[2],EMX[e]+200);bb[3]=Math.max(bb[3],EMY[e]+200);}
    a.add({k:'speed',s:-1,t:'בשיא נוסעים כאן '+Math.round(k.vp)+' קמ״ש במקום '+Math.round(k.v0),p:(k.vp/k.v0<=0.56?'בשעת שיא האוטובוס נוסע כאן **בערך בחצי המהירות** שלו מוקדם בבוקר':'בשעת שיא האוטובוס מאבד כאן **'+pc((1-k.vp/k.v0)*100)+' מהמהירות** שלו מוקדם בבוקר')+'. זו מדידה בפועל, כולל עצירות בתחנות.',v:Dr.bars([{l:'מוקדם בבוקר',v:k.v0,c:'#a8a49a'},{l:'בשעת שיא',v:k.vp,c:colRG(0.06)}],null,q=>Math.round(q)+' קמ״ש'),src:null,m:()=>({layers:[{ed,col:colRG(0.06),w:1.6}],flow:[{ed,kind:'bus',gap:80,v:Math.max(18,k.vp*2)}],bb})});
    a.add({k:'lost',s:-1,t:k.bph+' אוטובוסים בשעה עומדים בפקק',p:'כל אחד מאבד עד **'+fmtSec(k.dps)+'**, וביחד '+nice(k.bmh)+' דקות נסיעה אבודות בכל שעת שיא. זו הערכה עליונה: העצירות בתחנות וברמזורים יישארו, ובבוקר המוקדם יש פחות נוסעים.',v:Dr.bus(k.bph,false,k.vp),src:null,m:()=>({layers:[{ed,col:'#121212',w:1.2}],flow:[{ed,kind:'bus',gap:50,v:Math.max(18,k.vp*2)},{ed,kind:'car',gap:34,v:Math.max(18,k.vp*2)}],bb})});
    if(k.run)a.add({k:'run',s:1,t:(k.run/1000).toFixed(1)+' ק״מ של נת״צ רצוף',p:k.touch?'המקטע הזה ישלים **'+(k.touch===1?'נת״צ קיים אחד':k.touch+' נת״צים קיימים')+'** שממשיכים אותו באותו כיוון. נת״צ רציף חוסך יותר מאיים קצרים.':'אין נת״צ קיים שממשיך אותו באותו כיוון: זו תהיה ההתחלה.',v:Dr.bus(k.bph,true,k.v0),src:null,m:()=>({leg:[['#121212','המקטע המוצע'],[TOK.ill.yel,'נת״צ קיים']],layers:[{ed:CITY.all.filter(e=>EBL[e]&&EMX[e]>bb[0]-600&&EMX[e]<bb[2]+600&&EMY[e]>bb[1]-600&&EMY[e]<bb[3]+600),col:TOK.ill.yel,w:1.4,delay:500},{ed,col:'#121212',w:1.7}],flow:[{ed,kind:'bus',gap:80,v:Math.max(40,k.v0*2)}],bb:[bb[0]-300,bb[1]-300,bb[2]+300,bb[3]+300]})});
    return a;}
  /* ---------- a street that would join a neighbourhood to the walking places or to the paths ---------- */
  function hoodLink(k,o){const a=mk(),ed=Array.from(k.ed),bb=box(k.x,k.y,Math.max(320,k.len)),mode=o.bike?'bike':'walk';
    a.add({k:'fix',s:0,t:o.fix,p:o.why,v:o.bike?Dr.gap({t:fmtM(k.len),n:k.n}):ba('ציון ההליכה ברחוב',String(k.walk),'80 ומעלה'),src:null,m:()=>({layers:[{ed,col:'#121212',w:1.7}],flow:[{ed,kind:mode,gap:o.bike?46:22,v:o.bike?56:26}],bb})});
    a.add({k:'who',s:1,t:nice(k.gain)+' תושבים '+(o.bike?'מתחברים לרשת השבילים':'מקבלים סביבת הליכה'),p:'זה הגידול הצפוי אם ההצעה תבוצע לבדה, לפי אומדן האוכלוסייה בכל כתובת. **'+fmtM(k.len)+' של רחוב** עושים את ההבדל.',v:'',src:null,m:()=>({layers:[{ed,col:'#121212',w:1.5}],rings:[{x:k.x,y:k.y,r:400,fill:'rgba(18,18,18,.08)'}],bb:box(k.x,k.y,520)})});
    if(o.bike)a.add({k:'cost',s:k.lost?-1:1,t:k.lost?'המחיר: '+(k.lost_est?'כ-':'')+nice(k.lost)+' מקומות חניה':'בלי לבטל אף מקום חניה',p:(k.lost?'לפי אורך שפת המדרכה בצד אחד, 6 מ׳ למכונית. ':'')+(k.meas?'הרוחב והחניה **נמדדו** בתצלום האוויר העירוני 2023, בבלוק אחד לפחות.':'הרוחב והחניה **עוד לא נמדדו** ברחוב הזה, ולכן המקום מקבל 50.'),v:'',src:null,m:()=>({layers:[{ed,col:'#121212',w:1.7}],bb})});
    a.add({k:'rank',s:0,t:'מקום '+o.rank+' מתוך '+o.of+' הצעות כאלה',p:'שלושה שיקולים, מ-0 עד 100. **הצורך שווה חצי מהדירוג**, והתוצאה כאן היא '+k.sc+'.',v:Dr.bars(AX.map(([q,l])=>({l,v:k[q],c:'#77746c'})),100),src:null,m:()=>({layers:[{ed,col:'#121212',w:1.7}],bb})});return a;}
  const show=(key,list)=>ARG.html(key,list,{});
  return{station,garden,dest,gate,net,ride,crossing,link,stop,point,lane,hoodLink,html:show,bind:p=>ARG.bind(p)};})();
/* places: end */

/* feedback: begin */
/* section 35: feedback on any text, element or whole card. One small button in every card header opens a sheet:
   what it is about (the card, its score, a lens, a paragraph, a fix, the drawing, a number), what kind of feedback,
   a few follow-up questions that fit that kind, and free text. Each record keeps the context it was written in
   (the entity and its stable ids, the text as shown, lens, year, map view, build) so it can be checked later.
   Records go to the artifact's database (collection "feedback"); without it they wait in this browser and are sent
   on the next visit that has it. Nothing here touches the renderers: targets are found in the DOM they produce. */
const FB=(()=>{try{
  const KEY='atlas-fb-v1',SCOPES=[['#card','card'],['#mbody','area'],['#stbody','story'],['#drawer','walk']];
  const T=s=>String(s==null?'':s).replace(/\s+/g,' ').trim();
  const cut=(s,n)=>{s=T(s);return s.length>n?s.slice(0,n-1)+'…':s;};
  const ls={get(){try{return JSON.parse(localStorage.getItem(KEY)||'{}');}catch(e){return {};}},set(o){try{localStorage.setItem(KEY,JSON.stringify(o));}catch(e){}}};
  let mem=ls.get();mem.q=mem.q||[];mem.d=mem.d||{};
  const save=()=>{ls.set(mem);try{const h=window.claude&&window.claude.hot;if(h&&h.snapshot)h.snapshot(()=>({fb:{q:mem.q,d:mem.d}}));}catch(e){}};
  try{const h=window.claude&&window.claude.hot;if(h&&h.ready)h.ready(d=>{if(d&&d.fb){mem.q=d.fb.q||mem.q;mem.d=Object.assign({},d.fb.d||{},mem.d);ls.set(mem);}});}catch(e){}

  /* ---------- the database, when this view has one ---------- */
  let DB=null,dbTried=false;
  function db(){if(dbTried)return Promise.resolve(DB);dbTried=true;
    const c=window.claude;if(!c||!c.use)return Promise.resolve(null);
    return Promise.race([c.use('db').catch(()=>null),new Promise(r=>setTimeout(()=>r(null),20000))]).then(d=>{DB=d||null;if(DB)flush();return DB;});}
  async function put(rec){const d=await db();if(!d)throw {code:'no_db'};
    try{await d.doc('feedback/'+rec.id).set(rec);}catch(e){if(e&&e.code==='unavailable'){await new Promise(r=>setTimeout(r,800+Math.random()*800));await d.doc('feedback/'+rec.id).set(rec);}else throw e;}}
  let flushing=false;async function flush(){if(flushing||!DB||!mem.q.length)return;flushing=true;
    try{while(mem.q.length){await put(mem.q[0]);mem.q.shift();save();}}catch(e){}flushing=false;hdr();}
  async function list(){const d=await db();const local=mem.q.map(r=>({...r,_local:1}));if(!d)return {rows:local,db:false};
    try{const s=await Promise.race([d.collection('feedback').orderBy('at','desc').limit(300).get(),new Promise((_,j)=>setTimeout(()=>j({code:'timeout'}),10000))]);
      return {rows:local.concat(s.docs.map(x=>({...x.data(),id:x.id}))),db:true};}catch(e){return {rows:local,db:false,err:e&&e.code};}}

  /* build: the first 12 hex of the SHA-256 of app.js, the same hash as tools/live-manifest.txt */
  let BUILD=null;function build(){if(BUILD)return Promise.resolve(BUILD);
    return fetch('app.js').then(r=>r.arrayBuffer()).then(b=>crypto.subtle.digest('SHA-256',b)).then(h=>BUILD=[...new Uint8Array(h)].slice(0,6).map(x=>x.toString(16).padStart(2,'0')).join('')).catch(()=>BUILD='unknown');}

  /* ---------- targets: the blocks of a card that feedback can be about ---------- */
  
  const secLbl=el=>{const s=el.closest('section');const l=s&&s.querySelector(':scope>.lbl span');return l?T(l.textContent):'';};
  const RULES=[
    ['.sx-t',el=>({k:'score',l:'הציון ('+T(el.querySelector('b').textContent)+')'})],
    ['.cr.lens',el=>({k:'lens',l:'ציון '+T((el.querySelector('.cn')||el).textContent)})],
    ['.cr',el=>({k:'data',l:T((el.querySelector('.cn')||el).textContent)})],
    ['p.lsent',el=>{let p=el.previousElementSibling;while(p&&!p.matches('.cr'))p=p.previousElementSibling;return {k:'text',l:'המשפט על '+(p?T((p.querySelector('.cn')||p).textContent):'העדשה')};}],
    ['p.verdict',el=>({k:'text',l:scopeOf(el)[1]==='card'&&curEnt().t==='fix'?'תיאור ההצעה':'הפסקה הפותחת'})],
    ['.hp-txt p',el=>({k:'text',l:'פסקת הפתיחה'})],
    ['.ax-p',el=>({k:'text',l:'הטיעון: '+T((el.closest('.ax-c').querySelector('.ax-h')||el).textContent)})],
    ['.ax-b',el=>({k:'text',l:'הכותרת: '+T(el.textContent)})],
    ['p.gstory',()=>({k:'text',l:'סיפור המעבר'})],
    ['.pf-x',el=>({k:'box',l:T((el.querySelector('.pf-xh span')||el).textContent)})],
    ['.fx-it,.pf-it,.srank button,.st-fix',el=>({k:'fix',l:'הצעה: '+cut((el.querySelector('b:not(.num)')||el.querySelector('small')||el.querySelector('span')||el).textContent,60)})],
    ['.gfix',el=>({k:'fix',l:'הצעה: '+cut((el.querySelector('.gfix-t')||el).textContent,60)})],
    ['.illthumb,.wk-sec,.st-fig',()=>({k:'drawing',l:'האיור'})],
    ['.fx-ba',()=>({k:'drawing',l:'החתך לפני ואחרי'})],
    ['table.fx-eff',()=>({k:'data',l:'טבלת ההשפעה'})],
    ['.tiles>div',el=>({k:'data',l:'נתון: '+T((el.querySelector('span')||el).textContent)})],
    ['.dist',el=>({k:'data',l:secLbl(el)||'התפלגות'})],
    ['section>svg',el=>({k:'data',l:'גרף'+(secLbl(el)?': '+secLbl(el):'')})],
    ['ul.nlist li',el=>({k:'item',l:cut(el.textContent,60)})],
    ['.st-step',el=>({k:'story',l:'צעד '+T((el.querySelector('.st-n')||{}).textContent||'')+': '+T((el.querySelector('h4')||{}).textContent||'')})],
    ['article.st>header',()=>({k:'story',l:'פתיחת הסיפור'})],
    ['.wk-txt',el=>({k:'text',l:'הבלוק '+T((el.querySelector('h5')||{}).textContent||'')})],
    ['p.src',()=>({k:'note',l:'המקורות'})],
    ['p.note',()=>({k:'note',l:'הערה'})],
    ['.st-card',el=>({k:'story',l:'סיפור: '+cut((el.querySelector('b')||el).textContent,50)})],
    ['section>p,article p',el=>({k:'text',l:'פסקה'})]];
  const SEL=RULES.map(r=>r[0]).join(',');
  const NOT='.fb-hb,.fb-pin,.ch,.ctx,.dh,.navb,.lbl,.srch,#st-back,.wk-nav,.wk-h,.pill-t';
  function scopeOf(el){for(const[s,n]of SCOPES){const r=el.closest&&el.closest(s);if(r)return [r,n];}return [null,null];}
  function describe(el){for(const[s,f]of RULES)if(el.matches(s)){const o=f(el);o.sel=s;return o;}return {k:'text',l:'פסקה',sel:''};}
  const shown=el=>el.getClientRects().length>0&&T(el.textContent).length+(el.querySelector('svg')?20:0)>=8;
  function targets(root){if(!root)return [];const all=[...root.querySelectorAll(SEL)].filter(el=>!el.closest(NOT)&&shown(el));
    return all.filter(el=>!all.some(o=>o!==el&&o.contains(el)));}
  function targetAt(node){const[root]=scopeOf(node);if(!root)return null;let el=node.closest?node.closest(SEL):null;
    while(el&&root.contains(el)){if(!el.closest(NOT)&&shown(el)){let up=el.parentElement&&el.parentElement.closest(SEL);while(up&&root.contains(up)&&!up.closest(NOT)){el=up;up=el.parentElement&&el.parentElement.closest(SEL);}return el;}el=el.parentElement&&el.parentElement.closest(SEL);}return null;}

  /* ---------- context: everything needed to find this place again ---------- */
  function curEnt(){return S.ent||{};}
  const prim=o=>{const r={};if(o)for(const k in o){const v=o[k];if(v==null||typeof v==='number'||typeof v==='string'||typeof v==='boolean')r[k]=v;}return r;};
  function context(root,scope){const c={scope};const h=root&&root.querySelector('h3,h4,h5');c.title=h?T(h.textContent):'';
    const sub=root&&root.querySelector('.ch .sub,.ctx small,.dh small,article.st>header p');c.sub=sub?cut(sub.textContent,160):'';
    if(scope==='card'||scope==='walk'){const e=prim(S.ent);c.ent=e;
      if(e.t==='fix'&&typeof FIXES!=='undefined'&&FIXES[e.i]){const f=FIXES[e.i];c.fix={id:f.id,type:f.type,street:f.street||f.sname||''};}
      if(e.t==='gate'&&typeof GATES!=='undefined'&&GATES[e.i]){const g=GATES[e.i];c.gate={mode:g.mode,a:g.a,b:g.b,an:g.an,bn:g.bn};}
      if(e.t==='road'||S.prof){const p=S.prof;if(p)c.street={name:p.name,sid:p.sid!=null?p.sid:null,i:p.i};}
      if(e.t==='seg'&&e.e!=null)c.street=Object.assign(c.street||{},{edge:e.e,name:SNAMES[ES[e.e]]||''});}
    if(scope==='area'){c.hood=S.selHood>=0&&HOODS[S.selHood]?{i:S.selHood,name:HOODS[S.selHood].name}:{i:-1,name:'כל העיר'};
      const ps=[...root.querySelectorAll('.hp-txt p')].map(p=>cut(p.innerText||p.textContent,800));if(ps.length)c.profile=ps;}
    if(scope==='story'){const st=root.querySelector('article.st');const on=root.querySelector('.st-step.on');c.story={title:st?T((st.querySelector('h3')||{}).textContent||''):'',step:on?+on.dataset.k:null};}
    if(scope==='walk'){const h5=root.querySelector('.wk-txt h5');c.block=h5?T(h5.textContent):'';c.dview=S.dview||'';}
    c.state={lens:S.lens||'',year:S.future?2031:'today',mode:S.mode||'',hash:(()=>{try{return decodeURIComponent(location.hash||'');}catch(e){return location.hash||'';}})(),view:{cx:Math.round(V.cx),cy:Math.round(V.cy),s:+(+V.s).toFixed(3)},w:innerWidth,h:innerHeight};
    return c;}
  function targetInfo(el){if(!el)return {kind:'card',label:'הכרטיס כולו',text:''};const d=describe(el);
    const ds={};for(const k in el.dataset)if(k!=='tip'&&k!=='ml'&&String(el.dataset[k]).length<40)ds[k]=el.dataset[k];
    const fixEl=el.dataset.fix!=null?el:el.querySelector('[data-fix]');if(fixEl&&typeof FIXES!=='undefined'){const f=FIXES[+fixEl.dataset.fix];if(f)ds.fixId=f.id;}
    const tip=el.dataset.tip||((el.querySelector('[data-tip]')||{}).dataset||{}).tip||'';
    const cap=d.k==='drawing'?el.querySelector('.illcap,figcaption'):null;
    return {kind:d.k,label:d.l,sel:d.sel,text:d.k==='drawing'?(cap?T(cap.textContent):''):cut(plain(el),1500),tip:cut(tip,600),data:ds};}
  function plain(el){const lk=el.querySelector('.fb-lk');if(!lk)return el.innerText||el.textContent;const c=el.cloneNode(true);c.querySelectorAll('.fb-lk').forEach(x=>x.remove());return c.textContent;}
  const tkey=(c,t)=>[c.scope,c.title,t.label,cut(t.text,40)].join('|');

  /* ---------- the questions ---------- */
  const SRC=['ראיתי בשטח','מקור רשמי','ידע מקומי','השוואה לרחוב אחר'];
  const CATS={
    fact:{l:'טעות בעובדה',h:'משהו שכתוב לא נכון',free:'מה כתוב לא נכון, במילים שלך',q:[
      {id:'right',t:'text',l:'מה נכון?',ph:'למשל: יש רמזור בפינת גורדון'},
      {id:'how',t:'one',l:'איך זה ידוע לך?',o:SRC},
      {id:'link',t:'url',l:'קישור למקור',opt:1}]},
    data:{l:'נתון שגוי, חסר או ישן',h:'מספר, שכבה או מדידה',free:'מה לא מסתדר בנתון',q:[
      {id:'what',t:'one',l:'איזה נתון?',o:['רוחב','תנועת רכב','רעש','צל ועצים','עסקים וחזיתות','אוטובוסים','שביל אופניים','רמזורים וחצייה','גובה ושיפוע','אחר']},
      {id:'right',t:'text',l:'הערך הנכון, אם ידוע',ph:'למשל: 14 מ׳ ולא 22',opt:1},
      {id:'how',t:'one',l:'איך זה ידוע לך?',o:SRC.concat(['השתנה לאחרונה'])},
      {id:'link',t:'url',l:'קישור למקור',opt:1}]},
    score:{l:'הציון לא נראה נכון',h:'גבוה או נמוך ממה שבשטח',free:'מה בשטח שהציון לא רואה',q:[
      {id:'dir',t:'one',l:'הציון…',o:['גבוה מדי','נמוך מדי']},
      {id:'expect',t:'num',l:'כמה היית נותן/ת, מ-0 עד 100?',opt:1},
      {id:'miss',t:'many',l:'מה הוא מפספס?',o:['חצייה','צל','רעש','רוחב המדרכה','עסקים','בטיחות','שביל אופניים','תחבורה ציבורית','שיפוע','אחר'],opt:1}]},
    fix:{l:'ההצעה לא מתאימה',h:'לא ריאלית, כבר קיימת או לא תעזור',free:'למה, ומה כן היה עובד',q:[
      {id:'why',t:'many',l:'למה?',o:['כבר קיים בשטח','אין מקום פיזי','לא יפתור את הבעיה','יפגע במשהו אחר','לא ריאלי תכנונית','המיקום לא מדויק','ההשפעה מוגזמת']},
      {id:'alt',t:'text',l:'מה כן היה עובד?',opt:1}]},
    text:{l:'הטקסט לא ברור',h:'ניסוח, אורך או מספר בלי הסבר',free:'איך היית כותב/ת את זה',q:[
      {id:'what',t:'many',l:'מה הבעיה?',o:['לא מובן','ארוך מדי','מספר בלי הסבר','נשמע כמו תבנית','ניסוח לא טבעי','קישור מוביל למקום אחר']}]},
    map:{l:'בעיה במפה או בתצוגה',h:'קו לא במקום, איור, טעינה, מובייל',free:'מה רואים, ומה היה צריך לראות',q:[
      {id:'what',t:'many',l:'מה קרה?',o:['קו או מקום לא במקומו','האיור לא תואם את הרחוב','משהו לא נטען','עומס על המפה','נראה שבור במובייל','מקרא או צבע מבלבל']}]},
    rate:{l:'למה אהבתי, או לא',h:'עוד הערות כאלה או פחות, ולמה',free:'מה בדיוק, במשפט',q:[
      {id:'more',t:'one',l:'רוצה…',o:['עוד כאלה','פחות כאלה']},
      {id:'why',t:'many',l:'למה?',o:['תובנה שלא ידעתי','קונקרטי ומקומי','משנה איך אני רואה את השכונה','ברור מאליו','יבש, רק מספרים','כללי מדי','לא מדויק','ניסוח מאולץ'],opt:1}]},
    idea:{l:'רעיון או תוספת',h:'מה עוד היה עוזר כאן',free:'הרעיון',q:[
      {id:'for',t:'many',l:'מה זה ישפר?',o:['הליכה','אופניים','תחבורה ציבורית','הבנת הכרטיס','המפה'],opt:1}]}};
  const IMP={id:'weight',t:'one',l:'עד כמה זה משנה?',o:['פרט קטן','משנה את המסקנה','מטעה, חשוב לתקן'],opt:1};
  const ORDER={score:['score','data','fact','text','idea'],lens:['score','data','fact','text','idea'],fix:['fix','fact','data','map','text','idea'],
    drawing:['map','data','fact','idea'],data:['data','fact','map','text','idea'],item:['fact','data','map','text','idea'],note:['fact','data','text','idea'],
    text:['fact','data','text','score','idea','map'],box:['fact','data','score','text','idea'],story:['fact','data','text','map','idea'],card:['score','fact','data','fix','text','map','idea']};
  function catsFor(kind,root){let o=(ORDER[kind]||ORDER.text).slice();const hood=st&&st.scope==='area'&&S.selHood>=0;
    const t=st&&st.items[st.sel];if(hood&&t&&t.sel==='.hp-txt p')o=['rate'].concat(o);else if(kind==='text'||kind==='story')o=o.concat(['rate']);
    o=o.filter((k,i)=>o.indexOf(k)===i);if(kind!=='text'&&kind!=='story')o=o.filter(k=>k!=='rate');if(kind==='card'){if(!root||!root.querySelector('.pillrow,.cr.lens'))o=o.filter(k=>k!=='score');if(!root||!root.querySelector('.fx-it,.pf-it,.gfix,.srank button,.st-fix')&&curEnt().t!=='fix')o=o.filter(k=>k!=='fix');}
    for(const k of Object.keys(CATS))if(!o.includes(k)&&(k!=='rate'||kind==='text'||kind==='story'))o.push(k);return o;}

  /* ---------- the sheet ---------- */
  const ICON='<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3.5 4.5h13v8.5h-7l-3.5 3v-3h-2.5z"/><path d="M7 8h6M7 10.5h4" stroke-linecap="round"/></svg>';
  let box=null,st=null;
  function el(){if(box)return box;box=document.createElement('div');box.className='fb-wrap';box.hidden=true;
    box.innerHTML='<div class="fb-bg"></div><div class="fb-sheet" role="dialog" aria-modal="true" aria-labelledby="fb-h" tabindex="-1"><div class="fb-grip"></div><div class="fb-head"><div><h4 id="fb-h">משוב</h4><small class="fb-ctx"></small></div><button class="x fb-close" aria-label="סגירה">×</button></div><div class="fb-body"></div></div>';
    document.body.appendChild(box);
    box.querySelector('.fb-bg').addEventListener('click',close);box.querySelector('.fb-close').addEventListener('click',close);
    box.addEventListener('click',onClick);box.addEventListener('input',onInput);box.addEventListener('change',onInput);
    return box;}
  function place(){if(!box||box.hidden)return;const sh=box.querySelector('.fb-sheet'),pr=$('#panel').getBoundingClientRect();
    const side=innerWidth>760&&pr.left>=420;box.classList.toggle('side',side);
    if(side){sh.style.top=Math.max(8,pr.top)+'px';sh.style.left=(pr.left-396)+'px';sh.style.maxHeight=Math.min(innerHeight-16,Math.max(420,pr.height))+'px';}
    else{sh.style.top=sh.style.left=sh.style.maxHeight='';}}
  addEventListener('resize',place);

  function open(root,scope,target,pre){if(!root)return;const c=context(root,scope);
    const items=targets(root).map(t=>({el:t,...targetInfo(t)}));const cardRow={el:null,...targetInfo(null)};
    let sel=target?items.findIndex(x=>x.el===target):-1;
    st={root,scope,c,items:[cardRow].concat(items),sel:sel+1,pick:!target,cat:null,a:{},free:'',sent:null,view:'form'};
    const k=tkey(c,st.items[st.sel]);const d=mem.d[k];if(d){st.cat=d.cat;st.a=d.a||{};st.free=d.free||'';}if(pre){st.cat=pre.cat;st.a=Object.assign({},st.a,pre.a);st.pick=false;}
    el();box.hidden=false;box.querySelector('.fb-ctx').textContent=c.title?(scope==='area'&&c.hood?'שכונה · ':'')+c.title:'';
    document.documentElement.classList.add('fb-open');render();place();mark();
    if(!N)list().then(r=>{N=r.rows;patch();});
    setTimeout(()=>{if(box&&!box.hidden)box.querySelector('.fb-sheet').focus({preventScroll:true});},30);}
  function close(){if(!box||box.hidden)return;box.hidden=true;document.documentElement.classList.remove('fb-open');mark(true);st=null;pin.hide(true);}
  function mark(off){for(const x of document.querySelectorAll('.fb-on'))x.classList.remove('fb-on');if(off||!st)return;const t=st.items[st.sel];if(t&&t.el)t.el.classList.add('fb-on');}
  const chip=(v,on,attrs)=>'<button type="button" class="fb-c'+(on?' on':'')+'" aria-pressed="'+(on?'true':'false')+'" '+attrs+'>'+esc(v)+'</button>';
  function qHTML(q){const v=st.a[q.id];let h='<div class="fb-q" data-q="'+q.id+'"><label'+(q.t==='text'||q.t==='url'||q.t==='num'?' for="fb-'+q.id+'"':'')+'>'+esc(q.l)+(q.opt?' <span class="fb-opt">לא חובה</span>':'')+'</label>';
    if(q.t==='one'||q.t==='many')h+='<div class="fb-cs">'+q.o.map(o=>chip(o,q.t==='one'?v===o:(v||[]).includes(o),'data-a="'+q.id+'" data-v="'+esc(o)+'" data-m="'+(q.t==='many'?1:0)+'"')).join('')+'</div>';
    else h+='<input id="fb-'+q.id+'" data-a="'+q.id+'" '+(q.t==='num'?'type="number" inputmode="numeric" min="0" max="100" step="1"':q.t==='url'?'type="url" inputmode="url" placeholder="https://…" dir="ltr"':'type="text"'+(q.ph?' placeholder="'+esc(q.ph)+'"':''))+' value="'+esc(v==null?'':v)+'">';
    return h+'</div>';}
  function render(){const b=box.querySelector('.fb-body');if(st.view==='list'){b.innerHTML='<p class="fb-wait">טוען…</p>';showList(b);return;}
    if(st.sent){b.innerHTML='<div class="fb-done"><b>'+(st.sent==='local'?'המשוב נשמר בדפדפן הזה':'המשוב נשמר')+'</b><p>'+(st.sent==='local'?'החיבור למאגר של הדף לא זמין כרגע. הוא יישלח בפעם הבאה שהדף ייפתח עם חיבור.':'אעבור עליו, ואם משהו ישתנה בעקבותיו, התשובה תופיע כאן ברשימה.')+'</p><div class="fb-row"><button type="button" class="go" data-act="again">משוב נוסף על הכרטיס</button><button type="button" class="backnw" data-act="list">המשובים שלי</button></div></div>';return;}
    const t=st.items[st.sel];let h='';
    h+='<div class="fb-q"><label>על מה?</label>';
    if(!st.pick)h+='<div class="fb-tg"><div><b>'+esc(t.label)+'</b>'+(t.text?'<span>'+esc(cut(t.text,140))+'</span>':'')+'</div><button type="button" class="backnw" data-act="pick">שינוי</button></div>';
    else h+='<div class="fb-list" role="radiogroup">'+st.items.map((x,i)=>'<button type="button" role="radio" aria-checked="'+(i===st.sel)+'" class="fb-it'+(i===st.sel?' on':'')+'" data-i="'+i+'"><b>'+esc(x.label)+'</b>'+(x.text&&x.kind!=='score'&&x.kind!=='lens'?'<span>'+esc(cut(x.text,90))+'</span>':'')+'</button>').join('')+'</div>';
    h+='</div>';
    const prev=prior();if(prev)h+='<p class="fb-prev">'+esc(prev)+'</p>';
    if(st.cat)h+='<div class="fb-q"><label>איזה סוג משוב?</label><div class="fb-tg"><div><b>'+CATS[st.cat].l+'</b><span>'+CATS[st.cat].h+'</span></div><button type="button" class="backnw" data-act="cats">שינוי</button></div></div>';
    else h+='<div class="fb-q"><label>איזה סוג משוב?</label><div class="fb-cats">'+catsFor(t.kind,st.root).map(k=>'<button type="button" class="fb-cat'+(st.cat===k?' on':'')+'" aria-pressed="'+(st.cat===k)+'" data-cat="'+k+'"><b>'+CATS[k].l+'</b><span>'+CATS[k].h+'</span></button>').join('')+'</div></div>';
    if(st.cat){const C=CATS[st.cat];const free=()=>'<div class="fb-q fb-free"><label for="fb-free">'+esc(C.free)+'</label><textarea id="fb-free" rows="'+(C.need?5:3)+'" maxlength="4000"'+(C.ph?' placeholder="'+esc(C.ph)+'"':'')+'>'+esc(st.free)+'</textarea></div>';
      h+='<div class="fb-fu">'+(C.need?free():'')+C.q.map(qHTML).join('');
      if(['fact','data','score','map'].includes(st.cat))h+=qHTML(IMP);
      if(!C.need)h+=free();
      h+='<p class="fb-err" role="alert"></p><div class="fb-row"><button type="button" class="fb-send" data-act="send">שליחה</button><button type="button" class="backnw" data-act="list">המשובים שלי'+cnt()+'</button></div></div>';}
    else h+='<div class="fb-row"><button type="button" class="backnw" data-act="list">המשובים שלי'+cnt()+'</button></div>';
    b.innerHTML=h;}
  function patch(){if(!st||st.view!=='form'||st.sent||!box)return;for(const b of box.querySelectorAll('[data-act=list]'))b.textContent='המשובים שלי'+cnt();
    const p=prior();let e=box.querySelector('.fb-prev');if(p&&!e){e=document.createElement('p');e.className='fb-prev';const c=box.querySelector('.fb-cats');if(c)c.parentElement.before(e);}if(e)e.textContent=p;}
  let N=null;const cnt=()=>N?' ('+N.length+')':'';
  function prior(){if(!N||!st)return '';const t=st.items[st.sel],k=tkey(st.c,t);const m=N.filter(r=>r.key===k);if(!m.length)return '';const r=m[0];
    return 'כבר כתבת על זה ב-'+new Date(r.at).toLocaleDateString('he-IL')+' ('+(STAT[r.status]||'חדש')+')'+(r.reply?': '+cut(r.reply,120):'.');}
  const STAT={new:'חדש',seen:'בבדיקה',fixed:'תוקן',wontfix:'לא ישונה',question:'יש לי שאלה אליך'};
  async function showList(b){const r=await list();N=r.rows;if(!st||st.view!=='list')return;
    let h='<div class="fb-row fb-top"><button type="button" class="backnw" data-act="form">→ חזרה לטופס</button><small>'+(N.length===1?'משוב אחד':N.length+' משובים')+(r.db?'':' · רק מהדפדפן הזה')+'</small></div>';
    if(!N.length)h+='<p class="fb-wait">עוד אין משובים.</p>';
    if(!r.db&&N.length)h+='<p class="fb-prev">בדף הזה אין חיבור למאגר משובים, אז המשובים נשמרים רק בדפדפן הזה. אפשר להעתיק אותם ולהדביק לי בצ׳אט.</p><div class="fb-row"><button type="button" class="go" data-act="copy">העתקת המשובים כטקסט</button></div>';
    h+='<ol class="fb-ol">'+N.map(x=>'<li class="s-'+esc(x.status||'new')+'"><div class="fb-lh"><b>'+esc(x.card&&x.card.title||'')+'</b><span class="fb-st">'+esc(x._local?'ממתין לשליחה':STAT[x.status]||'חדש')+'</span></div><small>'+esc(new Date(x.at).toLocaleDateString('he-IL'))+' · '+esc((CATS[x.cat]||{}).l||'')+' · '+esc(x.target&&x.target.label||'')+'</small>'+(x.free?'<p>'+esc(cut(x.free,240))+'</p>':'')+(x.reply?'<p class="fb-rep">'+esc(x.reply)+'</p>':'')+'</li>').join('')+'</ol>';
    b.innerHTML=h;}
  function onInput(ev){if(!st)return;const t=ev.target;if(t.id==='fb-free')st.free=t.value;else if(t.dataset&&t.dataset.a){st.a[t.dataset.a]=t.value;}draft();}
  let dT=0;function draft(){clearTimeout(dT);dT=setTimeout(()=>{if(!st||st.sent)return;mem.d[tkey(st.c,st.items[st.sel])]={cat:st.cat,a:st.a,free:st.free};save();},300);}
  function onClick(ev){if(!st)return;const b=ev.target.closest('button');if(!b||!box.contains(b))return;
    if(b.dataset.i!=null){st.sel=+b.dataset.i;st.pick=false;st.cat=null;st.a={};st.free='';const d=mem.d[tkey(st.c,st.items[st.sel])];if(d){st.cat=d.cat;st.a=d.a||{};st.free=d.free||'';}render();mark();const t=st.items[st.sel];if(t.el)t.el.scrollIntoView({block:'nearest'});return;}
    if(b.dataset.cat){st.cat=b.dataset.cat;st.pick=false;render();draft();const f=box.querySelector('.fb-fu .fb-q');if(f)f.scrollIntoView({block:'nearest'});return;}
    if(b.dataset.a){const q=b.dataset.a,v=b.dataset.v;if(b.dataset.m==='1'){const a=(st.a[q]||[]).slice();const i=a.indexOf(v);if(i<0)a.push(v);else a.splice(i,1);st.a[q]=a;}else st.a[q]=st.a[q]===v?null:v;
      const on=b.dataset.m==='1'?st.a[q].includes(v):st.a[q]===v;if(b.dataset.m!=='1')for(const s of b.parentElement.children){s.classList.remove('on');s.setAttribute('aria-pressed','false');}b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));draft();return;}
    const a=b.dataset.act;if(a==='pick'){st.pick=true;render();return;}
    if(a==='cats'){st.cat=null;render();return;}
    if(a==='list'){st.view='list';render();return;}
    if(a==='form'){st.view='form';render();return;}
    if(a==='again'){const{root,scope}=st;open(root,scope,null);return;}
    if(a==='copy'){const txt=JSON.stringify((N||[]).filter(x=>x._local).map(x=>{const o={...x};delete o._local;return o;}),null,1);
      const ok=()=>{b.textContent='הועתק';},bad=()=>{const t=document.createElement('textarea');t.value=txt;t.rows=8;t.readOnly=true;t.style.width='100%';b.parentElement.after(t);t.select();b.textContent='סמנו והעתיקו מהתיבה';};
      try{navigator.clipboard.writeText(txt).then(ok,bad);}catch(e){bad();}return;}
    if(a==='send')send();}
  function valid(){const C=CATS[st.cat];const miss=C.q.filter(q=>!q.opt&&(st.a[q.id]==null||st.a[q.id]===''||(Array.isArray(st.a[q.id])&&!st.a[q.id].length)));
    const hasFree=T(st.free).length>=3;if(C.need&&T(st.free).length<C.need)return 'כתוב/י את ההערה עצמה בתיבה';if(st.a.link&&!/^https:\/\//.test(st.a.link))return 'קישור צריך להתחיל ב-https://';
    if(st.a.expect!=null&&st.a.expect!==''&&!(+st.a.expect>=0&&+st.a.expect<=100))return 'ציון בין 0 ל-100';
    if(!hasFree&&miss.length)return 'חסר: '+miss.map(q=>q.l.replace(/[?…]$/,'')).join(', ')+', או כמה מילים בתיבת הטקסט';
    if(!hasFree&&!Object.values(st.a).some(v=>v&&(!Array.isArray(v)||v.length)))return 'כמה מילים בתיבת הטקסט יעזרו להבין';return '';}
  async function send(){const err=valid();const e=box.querySelector('.fb-err');if(err){e.textContent=err;return;}e.textContent='';
    const btn=box.querySelector('.fb-send');btn.disabled=true;btn.textContent='שומר…';
    const t=st.items[st.sel],c=st.c,ans={};for(const k in st.a){const v=st.a[k];if(v!=null&&v!==''&&(!Array.isArray(v)||v.length))ans[k]=k==='expect'?+v:v;}
    const now=new Date(),id='fb-'+now.getTime().toString(36)+'-'+Math.random().toString(36).slice(2,7);
    const rec={v:1,id,at:now.toISOString(),local:now.toLocaleString('he-IL',{timeZone:'Asia/Jerusalem'}),build:await build(),
      cat:st.cat,catLabel:CATS[st.cat].l,answers:ans,free:T(st.free).slice(0,4000),
      card:{scope:c.scope,title:c.title,sub:c.sub,ent:c.ent||null,fix:c.fix||null,gate:c.gate||null,street:c.street||null,hood:c.hood||null,profile:c.profile||null,story:c.story||null,block:c.block||null},
      target:{kind:t.kind,label:t.label,sel:t.sel||'',text:t.text,tip:t.tip||'',data:t.data||{}},state:c.state,key:tkey(c,t),status:'new',reply:''};
    const k=tkey(c,t);let where='db';
    try{await put(rec);}catch(x){where='local';mem.q.push(rec);}
    delete mem.d[k];save();if(N)N.unshift(where==='local'?{...rec,_local:1}:rec);st.sent=where;render();hdr();}
  document.addEventListener('keydown',ev=>{if(!st||!box||box.hidden)return;if(ev.key==='Escape'){ev.preventDefault();ev.stopImmediatePropagation();close();}
    else if(ev.key==='Tab'){const f=[...box.querySelectorAll('button,input,textarea')].filter(x=>!x.disabled&&x.getClientRects().length);if(!f.length)return;const a=f[0],z=f[f.length-1];
      if(ev.shiftKey&&document.activeElement===a){ev.preventDefault();z.focus();}else if(!ev.shiftKey&&document.activeElement===z){ev.preventDefault();a.focus();}}},true);

  /* ---------- like / dislike: one tap on every note, stored with the same context as feedback ---------- */
  const NOTE='.ax-p,.hp-txt p,p.verdict,p.lsent,.pf-x>p,p.gstory,.st-step>p,article.st>header>p,.wk-s,.gfix>p.note,.st-card>span:last-child';
  const UP='<svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M6.5 9v7.5h-3V9zM6.5 9l3-5.5c1.2 0 2 .9 1.8 2L10.8 8h4.4c.9 0 1.6.9 1.4 1.8l-1.2 5.4c-.2.7-.8 1.3-1.6 1.3H6.5"/></svg>';
  const hsh=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36);};
  mem.l=mem.l||{};
  function likeRows(){for(const[s]of SCOPES){const r=$(s);if(!r)continue;for(const el of r.querySelectorAll(NOTE)){if(el.querySelector(':scope>.fb-lk')||el.closest('button')||T(el.textContent).length<20)continue;
      const sp=document.createElement('span');sp.className='fb-lk';sp.innerHTML='<span role="button" tabindex="0" class="fb-v" data-v="1" aria-label="עוד הערות כאלה" data-tip="עוד כאלה">'+UP+'</span><span role="button" tabindex="0" class="fb-v fb-dn" data-v="-1" aria-label="פחות הערות כאלה" data-tip="פחות כאלה">'+UP+'</span><span role="button" tabindex="0" class="fb-why" hidden>למה?</span>';el.appendChild(sp);paint(el);}}}
  function voteCtx(el){const[root,scope]=scopeOf(el);const c=context(root,scope),t=targetInfo(el);return {root,scope,c,t,key:tkey(c,t)};}
  function paint(el){const sp=el.querySelector(':scope>.fb-lk');if(!sp)return;const v=mem.l[voteCtx(el).key]||0;
    for(const b of sp.querySelectorAll('.fb-v')){const on=+b.dataset.v===v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));}sp.querySelector('.fb-why').hidden=!v;}
  async function vote(el,v){const x=voteCtx(el);const was=mem.l[x.key]||0;v=was===v?0:v;if(v)mem.l[x.key]=v;else delete mem.l[x.key];save();paint(el);
    const now=new Date(),c=x.c,t=x.t;
    const rec={v:1,id:'lk-'+hsh(x.key),at:now.toISOString(),local:now.toLocaleString('he-IL',{timeZone:'Asia/Jerusalem'}),build:await build(),cat:'like',catLabel:v>0?'עוד כאלה':v<0?'פחות כאלה':'בוטל',vote:v,answers:{},free:'',
      card:{scope:c.scope,title:c.title,sub:c.sub,ent:c.ent||null,fix:c.fix||null,gate:c.gate||null,street:c.street||null,hood:c.hood||null,profile:c.profile||null,story:c.story||null,block:c.block||null},
      target:{kind:t.kind,label:t.label,sel:t.sel||'',text:t.text,tip:t.tip||'',data:t.data||{}},state:c.state,key:x.key,status:'new',reply:''};
    try{await put(rec);}catch(e){mem.q=mem.q.filter(r=>r.id!==rec.id);mem.q.push(rec);save();hdr();}}
  document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('.fb-lk [role=button]');if(!b)return;ev.preventDefault();ev.stopPropagation();const el=b.closest('.fb-lk').parentElement;
    if(b.classList.contains('fb-why')){const x=voteCtx(el),v=mem.l[x.key]||0;open(x.root,x.scope,el,{cat:'rate',a:{more:v>0?'עוד כאלה':'פחות כאלה'}});return;}vote(el,+b.dataset.v);},true);
  document.addEventListener('keydown',ev=>{if(ev.key!=='Enter'&&ev.key!==' ')return;const b=ev.target.closest&&ev.target.closest('.fb-lk [role=button]');if(!b)return;ev.preventDefault();b.click();},true);

  /* ---------- the header button on every card, and the margin pin on hover ---------- */
  function hdr(){for(const[s,n]of SCOPES){const r=$(s);if(!r)continue;const h=r.querySelector(n==='story'?'article.st>header,.st-list>.lbl':n==='walk'?'.dh':':scope>.ch,:scope>.ctx');if(!h||h.querySelector('.fb-hb'))continue;
      const b=document.createElement('button');b.type='button';b.className='x fb-hb';b.setAttribute('aria-label','משוב על הכרטיס');b.dataset.tip='משוב: על הכרטיס, הציון, פסקה, הצעה או נתון';b.innerHTML=ICON+'<span>משוב</span>';
      const x=h.querySelector(':scope>.x,:scope>div>.x');if(x&&x.parentElement)x.parentElement.insertBefore(b,x);else h.appendChild(b);}
    const q=mem.q.length;for(const b of document.querySelectorAll('.fb-hb'))b.classList.toggle('fb-pend',q>0);}
  let hT=0;const mo=new MutationObserver(()=>{if(hT)return;hT=requestAnimationFrame(()=>{hT=0;hdr();likeRows();if(st&&!document.contains(st.root))close();});});
  for(const s of ['#pbody','#drawer']){const r=$(s);if(r)mo.observe(r,{childList:true,subtree:true});}
  document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('.fb-hb');if(!b)return;ev.preventDefault();ev.stopPropagation();const[root,scope]=scopeOf(b);open(root,scope,null);},true);

  const pin=(()=>{const p=document.createElement('button');p.type='button';p.className='fb-pin';p.hidden=true;p.setAttribute('aria-label','משוב על הקטע הזה');p.dataset.tip='משוב על הקטע הזה';p.innerHTML=ICON;document.body.appendChild(p);
    let cur=null,tm=0;
    function show(t){clearTimeout(tm);if(cur!==t){if(cur)cur.classList.remove('fb-hov');cur=t;t.classList.add('fb-hov');}const r=t.getBoundingClientRect(),inPanel=t.closest('#panel');
      const box2=inPanel?$('#pbody').getBoundingClientRect():null;let top=r.top+2;if(box2)top=clamp(top,box2.top+4,box2.bottom-30);
      const left=inPanel?$('#panel').getBoundingClientRect().left-30:r.left-30;if(box2&&(r.bottom<box2.top||r.top>box2.bottom)){hide(true);return;}
      p.style.top=top+'px';p.style.left=Math.max(4,left)+'px';p.hidden=false;}
    function hide(now){clearTimeout(tm);const go=()=>{p.hidden=true;if(cur){cur.classList.remove('fb-hov');cur=null;}};if(now)go();else tm=setTimeout(go,450);}
    document.addEventListener('pointerover',ev=>{if(ev.pointerType!=='mouse'||st)return;if(ev.target===p||p.contains(ev.target)){clearTimeout(tm);return;}const t=targetAt(ev.target);if(t)show(t);else if(cur&&!cur.contains(ev.target))hide();});
    $('#pbody')&&$('#pbody').addEventListener('scroll',()=>{if(cur&&!p.hidden)show(cur);},{passive:true});
    p.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();const t=cur;if(!t)return;const[root,scope]=scopeOf(t);hide(true);open(root,scope,t);});
    return {hide};})();

  hdr();likeRows();setInterval(()=>{try{hdr();likeRows();}catch(e){}},2500);setTimeout(()=>{db();build();},4000);window.__FB={open,close,targets,list,get state(){return st;}};
  return {open,close,targets,list,flush,get state(){return st;},get queue(){return mem.q;},get db(){return dbTried?(DB?'on':'off'):'wait';},CATS};
  }catch(e){window.__FBERR=String(e&&e.stack||e);console.error(e);return null;}})();
/* preview builds only: <html data-fbdebug> shows what the feedback layer sees on this device */
if(document.documentElement.hasAttribute('data-fbdebug')){const errs=[];addEventListener('error',e=>errs.push(String(e.message||e.error)));addEventListener('unhandledrejection',e=>errs.push('promise: '+String(e.reason&&e.reason.message||e.reason)));
  const b=document.createElement('div');b.className='fb-dbg';document.body.appendChild(b);
  setInterval(()=>{const n=document.querySelectorAll('.fb-hb').length,l=document.querySelectorAll('.fb-lk').length;
    b.textContent='משוב '+(FB?'פעיל':'נכשל')+' · מאגר: '+(FB?{on:'מחובר',off:'לא זמין',wait:'בודק'}[FB.db]:'-')+' · כפתורים '+n+' · לייקים '+l+' · רוחב '+innerWidth+(window.__FBERR?' · שגיאה: '+window.__FBERR.slice(0,140):'')+(errs.length?' · '+errs.slice(-2).join(' | ').slice(0,160):'');},1500);}
/* feedback: end */
/* ranks: begin */
/* The lists: every subject from both its ends, for streets, for neighbourhoods and for the ways between the city's destinations. A list
   is always drawn on the map as well: its places in the colour of their value, numbered in the order of the list */
const RANKS=(()=>{
  const m_=v=>nice(v)+' מ׳',pc=v=>Math.round(v)+'%',db=v=>LRI(Math.round(v)+' dB'),s100=v=>String(Math.round(v*100)),lo=(v,a,b)=>clamp((v-a)/(b-a),0,1);
  const railM=(ed,A)=>{const ok=ed.filter(e=>A[e]<60000);return ok.length?meanE(ok,e=>A[e]):65000;};
  /* residents up to 300 m from the middle of an edge, from the address points on a 100 m grid */
  let P3=null;const pop300=()=>{if(P3)return P3;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(let e=0;e<M;e++){x0=Math.min(x0,EMX[e]);x1=Math.max(x1,EMX[e]);y0=Math.min(y0,EMY[e]);y1=Math.max(y1,EMY[e]);}
    const w=Math.ceil((x1-x0)/100)+10,h=Math.ceil((y1-y0)/100)+10,g=new Float32Array(w*h),ix=x=>Math.floor((x-x0)/100)+4,iy=y=>Math.floor((y-y0)/100)+4;for(let j=0;j<NA;j++){const a=ix(AXY[2*j]),b=iy(AXY[2*j+1]);if(a>=0&&b>=0&&a<w&&b<h)g[b*w+a]+=APOP[j];}
    const at=[];for(let a=-3;a<=3;a++)for(let b=-3;b<=3;b++)if(a*a+b*b<=9)at.push(b*w+a);P3=new Float32Array(M);for(let e=0;e<M;e++){const q=iy(EMY[e])*w+ix(EMX[e]);let s=0;for(const d of at)s+=g[q+d]||0;P3[e]=s;}return P3;};
  /* what it takes to run a shop on a street, without counting the shops: six parts of equal weight, each from a component of the atlas */
  const NEED=[['pop','תושבים','מעט תושבים',o=>lo(o.pop,0,8000)],['transit','תחב״צ','מעט תחב״צ',o=>o.transit],['xing','חצייה','קשה לחצות',o=>o.xing===o.xing?o.xing:1],['cross','מעברים','מעברים רחוקים',o=>o.cross],['shade','צל','בלי צל',o=>lo(o.shade,0,60)],['quiet','שקט','רועש',o=>1-lo(o.db,60,75)]];
  const biz=o=>NEED.reduce((s,q)=>s+q[3](o),0)/NEED.length,lack=o=>NEED.map(q=>[q[3](o),q[2]]).filter(q=>q[0]<0.4).sort((a,b)=>a[0]-b[0]).slice(0,2).map(q=>q[1]).join(', '),have=o=>NEED.map(q=>[q[3](o),q[1]]).filter(q=>q[0]>=0.7).sort((a,b)=>b[0]-a[0]).slice(0,3).map(q=>q[1]).join(', ');
  /* one row: the length-weighted means of a set of edges */
  const F_={score:e=>LS.score[e],walk:e=>LS.walk[e],bike:e=>LS.bike[e],transit:e=>LS.transit[e],db:e=>ENDB[e],shade:e=>SH[e],act:e=>LACT[e]/10,xing:e=>EPED[e]===1?NaN:CF.xing[e],cross:e=>CF.cross[e],dest:e=>LDEST[e]/10,veh:e=>EPED[e]===1?0:EVEH[e]*100,main:e=>PROTO_MAIN[e],ped:e=>EPED[e]===1?1:0,pop:e=>P3[e],whole:e=>ARG.whole(e)?1:0,path:e=>EBK[e]?1:0,fut:e=>LSF.score[e]-LST.score[e]};
  function agg(ed){pop300();const o={ed,len:0};for(const e of ed)o.len+=EW[e];for(const k in F_){let s=0,w=0;for(const e of ed){const v=F_[k](e);if(v!==v)continue;s+=v*EW[e];w+=EW[e];}o[k]=w?s/w:NaN;}o.row=o.act;return o;}
  const TC=new Map();
  function streets(sc){const key=(sc?sc.key:'city')+S.future;if(TC.has(key))return TC.get(key);const by=new Map();for(const e of sc?sc.ed:CITY.all){const s=ES[e];if(!goodName(SNAMES[s]))continue;let l=by.get(s);if(!l)by.set(s,l=[]);l.push(e);}
    const mL=sc?sc.mL:500,out=[];for(const[s,ed] of by){let L=0,b=ed[0];for(const e of ed){L+=EW[e];if(EW[e]>EW[b])b=e;}if(L<mL)continue;const o=agg(ed);o.s=s;o.e=b;o.n=protoDisp(s);const one=oneAddress(s);if(one)o.row=Math.min(o.act,(one.all-one.n)/Math.max(100,SLEN[s])*100);o.biz=biz(o);out.push(o);}
    if(TC.size>8)TC.clear();TC.set(key,out);return out;}
  function hoods(){const key='hoods'+S.future;if(TC.has(key))return TC.get(key);const by=HOODS.map(()=>[]);for(let e=0;e<M;e++)if(EHOOD[e]<HOODS.length)by[EHOOD[e]].push(e);const out=[];by.forEach((ed,h)=>{const o=agg(ed);if(o.len<3000)return;o.h=h;o.n=HOODS[h].name;o.res=HPOP[h];o.biz=biz(o);out.push(o);});TC.set(key,out);return out;}

  /* ---------- ways between the city's destinations. A way prefers a good street to a bad one: 100 m at a score of 0 weigh like 150 m at 100 ---------- */
  const RT={};
  /* the city's bicycle paths that the street network does not have: the promenade, Yarkon park. Steps of up to 15 m, tied to the network
     where they pass within 45 m of a junction. They carry no score, so they only tell which ways cannot be judged */
  const OG={};function offPaths(bike){const ok_=bike?'b':'w';if(OG[ok_])return OG[ok_];const X=[],Y=[],to=[],ln=[],key=new Map(),link=new Map(),SRC=[[BL.bike,()=>true]];if(!bike&&WAYS)SRC.push([WAYS.L,i=>WAYS.D.k[i]!==1]);
    const at=(x,y)=>{const gx=Math.round(x/10),gy=Math.round(y/10);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const q=key.get((gx+a)+','+(gy+b));if(q!=null&&Math.hypot(X[q]-x,Y[q]-y)<12)return q;}const q=X.length;X.push(x);Y.push(y);to.push([]);ln.push([]);key.set(gx+','+gy,q);return q;};
    for(const[L,use]of SRC)for(let i=0;i<L.st.length-1;i++){if(!use(i))continue;let p=-1,po=false;for(let k=L.st[i];k<L.st[i+1];k+=2){const x1=L.xy[k],y1=L.xy[k+1],x0=k>L.st[i]?L.xy[k-2]:x1,y0=k>L.st[i]?L.xy[k-1]:y1,d=Math.hypot(x1-x0,y1-y0),n=Math.max(1,Math.ceil(d/15));
      for(let f=k>L.st[i]?1:n;f<=n;f++){const x=x0+(x1-x0)*f/n,y=y0+(y1-y0)*f/n,o=nearestEdgeAt(x,y,18)<0,q=at(x,y);if(p>=0&&p!==q&&(o||po)){const w=Math.hypot(X[p]-X[q],Y[p]-Y[q]);to[p].push(q);ln[p].push(w);to[q].push(p);ln[q].push(w);}p=q;po=o;}}}
    for(let q=0;q<X.length;q++){if(!to[q].length)continue;const n=nearestNode(X[q],Y[q],45);if(!n)continue;const w=Math.hypot(NXY[2*n.n]-X[q],NXY[2*n.n+1]-Y[q]);to[q].push(-1-n.n);ln[q].push(w);let a=link.get(n.n);if(!a)link.set(n.n,a=[]);a.push([q,w]);}
    return OG[ok_]={n:X.length,X,Y,to,ln,link};}
  /* the best way from n0 to every node. bike: only where a bicycle may ride. G: with the paths outside the network; nodes from N on are theirs */
  function ways(n0,W_,lim,bike,G){const Z=N+(G?G.n:0),D_=new Float64Array(Z).fill(Infinity),pe=new Int32Array(Z).fill(-1),pn=new Int32Array(Z).fill(-1),H_=[[0,n0]];D_[n0]=0;const up=i=>{while(i){const p=(i-1)>>1;if(H_[p][0]<=H_[i][0])break;[H_[p],H_[i]]=[H_[i],H_[p]];i=p;}},down=i=>{for(;;){let c=2*i+1;if(c>=H_.length)return;if(c+1<H_.length&&H_[c+1][0]<H_[c][0])c++;if(H_[i][0]<=H_[c][0])return;[H_[c],H_[i]]=[H_[i],H_[c]];i=c;}};
    const go=(n,v,e,nd)=>{if(nd<D_[v]){D_[v]=nd;pe[v]=e;pn[v]=n;H_.push([nd,v]);up(H_.length-1);}};
    while(H_.length){const[d,n]=H_[0],l=H_.pop();if(H_.length){H_[0]=l;down(0);}if(d>D_[n])continue;if(d>lim)break;
      if(n>=N){const T_=G.to[n-N],w=G.ln[n-N];for(let q=0;q<T_.length;q++)go(n,T_[q]<0?-1-T_[q]:N+T_[q],-1,d+w[q]);continue;}
      for(let q=off[n];q<off[n+1];q++){const e=ade[q];if(!bike||rideOut(e,n))go(n,adj[q],e,d+W_[e]);}
      if(G){const a=G.link.get(n);if(a)for(const[q,w]of a)go(n,N+q,-1,d+w);}}
    return {pe,pn,D:D_};}
  function routes(k){const key=k+S.future;if(RT[key])return RT[key];const lim=k==='walk'?[1000,3500]:[2500,8000],P_=DEST.map((d,i)=>({d,i,q:nearestNode(d.x,d.y,400)})).filter(o=>o.q),out=[];
    const W_=new Float32Array(M);for(let e=0;e<M;e++){const v=LS[k][e];W_[e]=EW[e]*(1.5-0.5*(v===v?v:0));}
    for(let a=0;a<P_.length;a++){const src_=P_[a].q.n,bk=k==='bike',{pe,pn,D:DN}=ways(src_,W_,lim[1]*1.5,bk),G=offPaths(bk),O_=ways(src_,W_,lim[1]*1.5,bk,G),xy=n=>n<N?[NXY[2*n],NXY[2*n+1]]:[G.X[n-N],G.Y[n-N]];for(let b=k==='bike'?0:a+1;b<P_.length;b++){if(b===a)continue;let v=P_[b].q.n;const ed=[];let L=0,g=0;while(v!==src_&&pe[v]>=0&&g++<5000){const e=pe[v];ed.push(e);L+=EW[e];v=pn[v];}if(v!==src_||ed.length<5||L<lim[0]||L>lim[1])continue;
      /* when the best way runs for a fifth of its length or more on ways without a score, or a bridge the street network does not have makes it
         a tenth shorter, the street way beside it is no verdict on the trip */
      let lo_=0,all=0;v=P_[b].q.n;g=0;while(v!==src_&&O_.pn[v]>=0&&g++<9000){const u=O_.pn[v],p=xy(u),q=xy(v),w=Math.hypot(p[0]-q[0],p[1]-q[1]);all+=w;if(O_.pe[v]<0)lo_+=w;v=u;}if(lo_>=0.2*all||O_.D[P_[b].q.n]<0.9*DN[P_[b].q.n]){out.off=(out.off||0)+1;continue;}
      const o=agg(ed),nm=new Map();for(const e of ed)if(goodName(SNAMES[ES[e]]))nm.set(ES[e],(nm.get(ES[e])||0)+EW[e]);o.via=[...nm.entries()].sort((x,y)=>y[1]-x[1]).slice(0,3).filter(x=>x[1]>=120).map(x=>protoDisp(x[0]));let hard=0;for(const e of ed)if(EPED[e]!==1&&CF.xing[e]<0.3)hard+=EW[e];o.hard=hard/o.len;o.a=P_[a].d;o.b=P_[b].d;o.k=k;o.n='מ'+(/^[א-ת]/.test(o.a.n)?'':'-')+o.a.n+' אל '+o.b.n;o.rt=1;o.from=src_;out.push(o);}}
    return RT[key]=out;}
  /* the ways that differ: one that shares more than 45% of its length with a way already on the list is left out, and no place opens more than two */
  function differ(L,n){const out=[],ends=new Map();for(const o of L){if((ends.get(o.a)||0)>=2||(ends.get(o.b)||0)>=2)continue;const st=new Set(o.ed);if(out.some(q=>{let s=0;for(const e of q.ed)if(st.has(e))s+=EW[e];return s>0.45*Math.min(o.len,q.len);}))continue;out.push(o);ends.set(o.a,(ends.get(o.a)||0)+1);ends.set(o.b,(ends.get(o.b)||0)+1);if(out.length>=n)break;}return out;}

  /* ---------- the subjects. ends: [title, how it is sorted (-1 = high first), what is left out, the scene in the index, the ground of the page] ---------- */
  const car=o=>o.ped>0.5?'בלי מכוניות':'כ-'+nice(Math.max(100,o.veh))+' כלי רכב ביום',hdOk=o=>o.h==null||o.res>=2000;
  const OFFTX='לגשרים להולכי רגל ולשבילים בפארק הירקון, בטיילת ובמקומות אחרים מחוץ לרשת הרחובות אין ציון. לכן דרך שלפחות חמישית ממנה עדיף לעבור בהם, או שגשר כזה מקצר אותה בעשירית, לא מדורגת.';
  const T=[
    {id:'all',g:'הכול יחד',t:'ציון',v:o=>o.score,u:s100,c:v=>v,x:o=>'הליכה '+s100(o.walk)+' · אופניים '+s100(o.bike)+' · תח״צ '+s100(o.transit),ends:[['הטובים ביותר',-1,null,['whole',1],'venn'],['הגרועים ביותר',1,null,['wide',-1],'trails']],how:'ציון משולב, מתוך 100: ממוצע ההליכה, האופניים והתחבורה הציבורית. מקום שקשה לחצות מוגבל בציון שלו.'},
    {id:'whole',g:'הכול יחד',t:'מוצל, חי ושקט יחד',v:o=>o.whole,u:v=>pc(v*100),c:v=>lo(v,0,.6),x:o=>pc(o.shade)+' בצל · '+db(o.db),ends:[['הכי שלמים: מוצלים, חיים ושקטים',-1,o=>o.whole>0,['calm',1],'venn']],how:'אחוז מהאורך שעומד בשלושת התנאים יחד: חצי מהמדרכה בצל עצים, 6 עסקים עד 100 מ׳, ועד 60 dB על המדרכה.'},
    {id:'fut',g:'הכול יחד',t:'שינוי עד 2031',v:o=>o.fut,u:v=>'+'+Math.round(v*100),c:v=>lo(v,0,.25),x:o=>'ציון היום: '+s100(LST_(o)),ends:[['מרוויחים הכי הרבה מהרק״ל ב-2031',-1,o=>o.fut>=0.01,['open',1],'blue']],how:'ההפרש בין הציון המשולב של 2031, עם הקו הסגול והקו הירוק, לבין הציון של היום. שאר התנאים נשארים כמו היום.'},
    {id:'walk',g:'איך מגיעים',t:'ציון הליכה',v:o=>o.walk,u:s100,c:v=>v,x:o=>pc(o.shade)+' בצל · '+db(o.db)+' · '+car(o),ends:[['הכי נוחים להליכה',-1,null,['short',1],'steps'],['הכי קשים להליכה',1,null,['wall',-1],'trails']],how:'ציון ההליכה, מתוך 100: יעדים, מעברים, חזיתות, צל, רוחב, חצייה וחניונים, ועוד נקודות הרעש.'},
    {id:'bike',g:'איך מגיעים',t:'ציון אופניים',v:o=>o.bike,u:s100,c:v=>v,x:o=>o.path>=.995?'שביל לכל האורך':o.path>.03?'שביל ב-'+pc(o.path*100)+' מהאורך':'בלי שביל · '+car(o),ends:[['הכי נוחים לרכיבה',-1,null,['net',1],'path'],['הכי קשים לרכיבה',1,null,['bike',-1],'links']],how:'ציון האופניים, מתוך 100: איכות השביל, רציפות הרשת והנוחות. בלי שביל הציון עד 65.'},
    {id:'transit',g:'איך מגיעים',t:'ציון תחב״צ',v:o=>o.transit,u:s100,c:v=>v,x:o=>{const b=Math.round(protoBusMed(o.ed)),r=railM(o.ed,S.future?FRAILM:LRAILM);return(b?b+' אוטובוסים בשעת שיא לכל כיוון':'בלי אוטובוסים ברחוב עצמו')+' · '+(r<=3000?'רכבת או רק״ל: '+m_(Math.round(r/10)*10):'רכבת או רק״ל: יותר מ-3 ק״מ');},ends:[['הכי נגישים בתחב״צ',-1,null,['rail',1],'rails'],['הכי פחות נגישים בתחב״צ',1,null,['gap',-1],'split']],how:'ציון התחבורה הציבורית, מתוך 100: תדירות בשעת שיא, תחנה מרכזית קרובה, מהירות האוטובוס, נת״צ וגישה לרכבת או לרק״ל.'},
    {id:'cross',g:'איך מגיעים',t:'חציית הרחוב',v:o=>o.xing,u:s100,c:v=>v,x:car,ends:[['הכי קל לחצות',-1,o=>o.xing===o.xing&&(o.h!=null||o.veh>=8000),['cross',1],'zebra'],['הכי קשה לחצות',1,o=>o.xing===o.xing,['speed',-1],'trails']],how:'רכיב החצייה, מתוך 100: רוחב או מספר נתיבים, כמות הרכב והמרחק בין הרמזורים. ברשימת הקלים נמצאים רק רחובות עם 8,000 כלי רכב ביום ומעלה: ברחוב שקט קל לחצות ממילא.'},
    {id:'quiet',g:'איך מרגישים',t:'רעש על המדרכה',v:o=>o.db,u:db,c:v=>1-lo(v,52,76),x:o=>o.h==null&&o.db>=68&&o.veh<6000?'רעש מכביש סמוך · '+car(o):car(o),ends:[['השקטים ביותר',1,null,['noise',1],'birds'],['הרועשים ביותר',-1,null,['noise',-1],'rings']],how:'הרעש הממוצע על המדרכה בין 06:00 ל-20:00. חישוב מנפחי תנועה, לא מדידה במיקרופון. טעות אופיינית: 1 dB ליד ספירה, עד 3 dB ברחוב קטן.'},
    {id:'shade',g:'איך מרגישים',t:'צל עצים',v:o=>o.shade,u:pc,c:v=>lo(v,0,60),x:car,ends:[['המוצלים ביותר',-1,null,['shade',1],'canopy'],['החשופים ביותר',1,null,['shade',-1],'sunny']],how:'אחוז מהמדרכות שבצל חופת עץ, לפי סקר החופות העירוני 2024. צל של בניינים לא נספר.'},
    {id:'life',g:'מה יש ברחוב',t:'עסקים ל-100 מ׳',v:o=>o.row,u:v=>v<10?v.toFixed(1):String(Math.round(v)),c:v=>lo(v,0,15),x:o=>(o.len/1000).toFixed(1)+' ק״מ · '+car(o),ends:[['הכי חיים',-1,null,['life',1],'awning'],['הכי פחות חיים',1,o=>o.h!=null?o.res>=2000:o.main>.5||o.veh>=8000,['lots',-1],'windows']],how:'עסקים פתוחים לכל 100 מ׳ של רחוב, לפי הכתובת ברישוי העסקים. רחוב שרוב העסקים שלו בכתובת אחת, כמו קניון, נספר בלעדיה. ברשימת הפחות חיים נמצאים רק רחובות ראשיים או עמוסים: רחוב מגורים בלי חנויות הוא לא בעיה.'},
    {id:'biz',g:'מה יש ברחוב',t:'תנאים לעסק',v:o=>o.biz,u:s100,c:v=>lo(v,.2,.9),x:(o,e)=>(e===1?lack(o)||'אין רכיב בולט לרעה':have(o))+' · '+(o.row<10?o.row.toFixed(1):Math.round(o.row))+' עסקים ל-100 מ׳',ends:[['תנאים טובים, ויש עסקים',-1,o=>o.row>=(o.h!=null?2:6),['needs',1],'awning'],['עסקים בלי תנאים טובים',1,o=>o.row>=(o.h!=null?2:6),['sun',-1],'sunny'],['תנאים טובים, כמעט בלי עסקים',-1,o=>o.row<(o.h!=null?.6:1.5)&&(o.h==null||o.res>=2000)&&o.pop>=3000,['dens',0],'windows']],
      how:'ממוצע פשוט של שישה רכיבים, מתוך 100: תושבים עד 300 מ׳ (8,000 = 100), ציון התחב״צ, חציית הרחוב, מרחק בין מעברים, צל (60% = 100) ושקט (60 dB = 100, 75 = 0). מספר העסקים לא נספר בציון, רק קובע לאיזו רשימה הרחוב נכנס: 6 עסקים ל-100 מ׳ ומעלה, או פחות מ-1.5. זה חישוב של האטלס ולא תחזית הכנסות: אין בו שכר דירה, גודל חנות או קונים שמגיעים ברכב.'},
    {id:'needs',g:'מה יש ברחוב',t:'דקות לצרכים היומיים',v:o=>o.dest,u:v=>v.toFixed(1)+' דק׳',c:v=>1-lo(v,5,20),x:o=>{let b=null,bv=-1;for(const k of DAILY){let s=0,w=0;for(const e of o.ed){const v=(D[k][E[2*e]]+D[k][E[2*e+1]])/160;if(v<1e4){s+=v*EW[e];w+=EW[e];}}if(w&&s/w>bv){bv=s/w;b=k;}}return b?'הרחוק ביותר: '+CAT[b].label+', '+Math.round(bv)+' דק׳':'';},ends:[['הכול קרוב',1,o=>o.pop>=1500,['reach',1],'dial'],['הכול רחוק',-1,o=>o.pop>=1500&&hdOk(o),['freq',-1],'steps']],how:'ממוצע דקות ההליכה למכולת, בית מרקחת, קופת חולים, גן ילדים, בית ספר יסודי, גינה ובית קפה. רק מקומות שגרים לידם: 1,500 תושבים ומעלה עד 300 מ׳.'},
    {id:'rwalk',g:'מסלולים',rt:'walk',t:'ציון הליכה',v:o=>o.walk,u:s100,c:v=>v,x:o=>(o.len/1000).toFixed(1)+' ק״מ · '+Math.round(o.len/80)+' דק׳ · '+pc(o.shade)+' בצל',ends:[['מסלולי ההליכה הטובים',-1,null,['size',1],'grass'],['מסלולי ההליכה הגרועים',1,null,['fix',-1],'trails']],how:'הדרך ברגל בין כל שניים מ-30 היעדים של האטלס, באורך 1 עד 3.5 ק״מ, מדורגת לפי ציון ההליכה הממוצע לאורכה. הדרך מעדיפה רחוב נוח: 100 מ׳ ברחוב עם ציון 0 שקולים ל-150 מ׳ ברחוב עם ציון 100. מסלול שחופף ביותר מ-45% למסלול שכבר ברשימה לא מופיע. ההליכה ב-4.8 קמ״ש. '+OFFTX},
    {id:'rbike',g:'מסלולים',rt:'bike',t:'ציון אופניים',v:o=>o.bike,u:s100,c:v=>v,x:o=>(o.len/1000).toFixed(1)+' ק״מ · '+Math.round(o.len/250)+' דק׳ · שביל ב-'+pc(o.path*100)+' מהדרך',ends:[['מסלולי הרכיבה הטובים',-1,null,['shadeb',1],'path'],['מסלולי הרכיבה הגרועים',1,null,['bus',-1],'links']],how:'הדרך באופניים בין כל שניים מ-30 היעדים של האטלס, באורך 2.5 עד 8 ק״מ, מדורגת לפי ציון האופניים הממוצע לאורכה. הדרך מעדיפה רחוב נוח: 100 מ׳ ברחוב עם ציון 0 שקולים ל-150 מ׳ ברחוב עם ציון 100. הדרך לא עוברת נגד כיוון הנסיעה, אלא אם יש שביל דו-כיווני, ולכן הלוך וחזור יכולים להיות שונים. הרכיבה ב-15 קמ״ש, בלי זמן המתנה ברמזורים. '+OFFTX}];
  const LST_=o=>{let s=0,w=0;for(const e of o.ed){const v=LST.score[e];if(v===v){s+=v*EW[e];w+=EW[e];}}return w?s/w:NaN;},ID=Object.fromEntries(T.map(t=>[t.id,t]));

  let st=null,from=null,rows=[],box=null;
  function get(id,end,lvl,sc,n){const t=ID[id],E_=t.ends[end];let L=t.rt?routes(t.rt).slice():lvl==='hd'?hoods().slice():streets(sc).slice();L=L.filter(o=>{const v=t.v(o);return v===v&&(!E_[2]||E_[2](o));}).sort((a,b)=>E_[1]*(t.v(a)-t.v(b))||b.len-a.len);return t.rt?differ(L,n||12):L;}

  /* ---------- on the map ---------- */
  function onMap(fly){if(!st||!st.id)return;const t=ID[st.id],top=rows.slice(0,st.n),col=new Map();if(!top.length){ARG.clear();return;}
    if(st.pick!=null&&top[st.pick]){const o=top[st.pick],k=t.rt;ARG.show({leg:[['h',t.t+' לאורך הדרך'],['ramp',['0','100']]],layers:[{ed:o.ed,by:e=>colRG(LS[k][e]),w:1.5,from:[o.a.x,o.a.y],ms:1500}],flow:[{ed:o.ed,kind:k,gap:70,v:k==='bike'?70:34,two:false}],labels:[{x:o.a.x,y:o.a.y,t:o.a.n},{x:o.b.x,y:o.b.y,t:o.b.n}],bb:bbOf(o.ed)},fly);if(S.arg)S.arg.key='list';return;}
    top.slice().reverse().forEach(o=>{const c=colRG(t.c(t.v(o)));for(const e of o.ed)col.set(e,c);});
    const lab=top.slice(0,t.rt?0:12).map((o,i)=>{const p=o.h!=null?HOODS[o.h].c:[EMX[o.e],EMY[o.e]];return{x:p[0],y:p[1],t:(i+1)+'  '+o.n,dy:o.h!=null?0:14,inv:i<3};});
    if(t.rt)top.forEach((o,i)=>{const e=o.ed[o.ed.length>>1];lab.push({x:EMX[e],y:EMY[e],t:String(i+1),inv:i<3});});
    ARG.show({leg:[['h',t.t],['ramp',legend(t)]],layers:[{ed:[...col.keys()],by:e=>col.get(e),w:o_w(t),ms:1100}],labels:lab,bb:bbOf([...col.keys()])},fly);if(S.arg)S.arg.key='list';}
  const o_w=t=>st.lvl==='hd'&&!t.rt?.8:1.35,bbOf=ed=>{let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const e of ed){a=Math.min(a,EMX[e]);c=Math.max(c,EMX[e]);b=Math.min(b,EMY[e]);d=Math.max(d,EMY[e]);}return[a,b,c,d];};
  const legend=t=>({quiet:['76 dB','52'],shade:['0% צל','60%'],life:['0 עסקים','15 ל-100 מ׳'],needs:['20 דק׳','5'],whole:['0%','60%'],fut:['+0','+25'],biz:['20','90']})[t.id]||['0','100'];

  /* ---------- the tab ---------- */
  const lit=o=>{S.mlHi=o?{t:{ed:o.ed},ent:S.ent}:null;dirty=true;};
  function index(){st=null;if(S.arg&&S.arg.key==='list')ARG.clear();const gr=[...new Set(T.map(t=>t.g))];
    box.innerHTML='<div class="ctx hx"><div><span class="k">כל העיר, מהקצה לקצה</span><h3>רשימות</h3><small>כל רשימה נצבעת גם על המפה</small></div></div>'+gr.map(g=>'<div class="lbl rk-g"><span>'+g+'</span></div>'+T.filter(t=>t.g===g).map(t=>'<div class="rk-t n'+t.ends.length+'">'+t.ends.map((E_,i)=>'<button type="button" class="ax-b" data-l="'+t.id+'" data-end="'+i+'">'+ARG.scene({k:E_[3][0],s:E_[3][1],t:E_[0]})+'<span class="axb-t">'+E_[0]+'</span></button>').join('')+'</div>').join('')).join('')+'<p class="note rk-n">רחובות של 500 מ׳ ומעלה, או שכונות. מסלולים: בין יעדים של העיר.</p>';
    const bs=[...box.querySelectorAll('.ax-b')];if('IntersectionObserver'in window){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('lv',e.isIntersecting)),{root:$('#pbody')});bs.forEach(b=>io.observe(b));}else bs.forEach(b=>b.classList.add('lv'));
    bs.forEach(b=>b.onclick=()=>{const go=()=>open(b.dataset.l,+b.dataset.end);if(calmUI()){go();return;}b.classList.add('dash');setTimeout(go,430);});}
  function open(id,end,sc,lvl){const t=ID[id];if(!t)return;TABTOP.lists=0;st={id,end:Math.min(end||0,t.ends.length-1),lvl:lvl||'st',sc:sc||null,n:t.rt?12:20,pick:null};setTab('lists');$('#pbody').scrollTop=0;if(isMobile()&&sheetLevel()!==1)setSheet(1);}
  function list(fly,quiet){const t=ID[st.id],E_=t.ends[st.end],gk=E_[4],hd=st.lvl==='hd'&&!t.rt;rows=get(st.id,st.end,st.lvl,st.sc,st.n);const top=rows.slice(0,st.n),tint=GROUND.TINT[gk];
    const vals=top.map(o=>t.v(o)),mx=Math.max(...vals.map(v=>Math.abs(v)),1e-6),w=o=>t.id==='quiet'?lo(t.v(o),40,80)*100:t.id==='life'||t.id==='needs'||t.id==='fut'?Math.abs(t.v(o))/mx*100:t.id==='shade'?t.v(o):t.v(o)*100;
    box.innerHTML='<button type="button" class="navb" id="rk-back">→ כל הרשימות</button><div class="ch gh lv '+GROUND.cls(gk)+'" style="--g:'+tint+';--pt:'+GROUND.pad(gk)+'px">'+GROUND.html(gk,tint)+'<div><h3>'+E_[0]+'</h3><div class="sub">'+(st.sc?esc(st.sc.name):'כל העיר')+' · '+t.t+(S.future?' · 2031':'')+'</div></div></div>'+
      '<section class="tight rk-c">'+(t.ends.length>1?'<div class="seg2">'+t.ends.map((q,i)=>'<button data-end="'+i+'" aria-pressed="'+(i===st.end)+'">'+q[0]+'</button>').join('')+'</div>':'')+
      (t.rt||st.sc?'':'<div class="seg2"><button data-lvl="st" aria-pressed="'+!hd+'">רחובות</button><button data-lvl="hd" aria-pressed="'+hd+'">שכונות</button></div>')+(st.sc?'<button type="button" class="ax-f" id="rk-all">אותה רשימה בכל העיר</button>':'')+'</section>'+
      '<section><div class="srank slist rk-l">'+top.map((o,i)=>'<button type="button" data-i="'+i+'" class="rb'+(st.pick===i?' on':'')+'"'+(o.rt?' aria-expanded="'+(st.pick===i)+'"':'')+' style="--v:'+clamp(w(o),2,100).toFixed(0)+'%;--c:'+colRG(t.c(t.v(o)))+'"><small class="num">'+(i+1)+'</small><i style="background:'+colRG(t.c(t.v(o)))+'"></i><span>'+esc(o.n)+'<small>'+t.x(o,st.end)+'</small></span><b class="num">'+t.u(t.v(o))+'</b></button>'+(o.rt&&st.pick===i?detail(o,t):'')).join('')+'</div>'+
      (top.length?'':'<p class="note">אין כאן מקומות שמתאימים לרשימה.</p>')+(!t.rt&&rows.length>st.n?'<button type="button" class="ax-f" id="rk-more">עוד '+Math.min(20,rows.length-st.n)+' מתוך '+nice(rows.length)+'</button>':'')+(t.rt&&rows.length?'<p class="note">'+(routes(t.rt).off||0)+' דרכים נוספות לא מדורגות: הן עוברות על גשר, בפארק, בטיילת או בשבילים אחרים שאין להם ציון.</p>':'')+how(esc(t.how))+'</section>';
    if(!quiet)GROUND.rush(box.querySelector('.ch'));GROUND.lay(box.querySelector('.cg'));
    box.querySelector('.ch').onclick=e=>{if(!e.target.closest('button'))GROUND.rush(box.querySelector('.ch'));};
    $('#rk-back').onclick=()=>{index();$('#pbody').scrollTop=0;};
    box.querySelectorAll('[data-end]').forEach(b=>b.onclick=()=>{st.end=+b.dataset.end;st.n=t.rt?12:20;st.pick=null;list(true);});box.querySelectorAll('[data-lvl]').forEach(b=>b.onclick=()=>{st.lvl=b.dataset.lvl;st.n=20;list(true);});
    const mo=$('#rk-more');if(mo)mo.onclick=()=>{const y=$('#pbody').scrollTop;st.n+=20;list(false,1);$('#pbody').scrollTop=y;};const al=$('#rk-all');if(al)al.onclick=()=>{st.sc=null;st.n=20;list(true);};
    {const g=box.querySelector('[data-go]'),o=st.pick!=null&&top[st.pick];if(g&&o)g.onclick=()=>STROLL.go({ed:o.ed,from:o.from,t:o.n,to:o.b.n,mode:t.rt==='bike'?'ride':'walk',back:()=>setTab('lists')});}
    box.querySelectorAll('.rk-l>.rb').forEach(b=>{const o=top[+b.dataset.i];if(!o.rt){b.onpointerenter=e=>{if(e.pointerType==='mouse')lit(o);};b.onpointerleave=()=>lit(null);}
      b.onclick=()=>{lit(null);if(o.rt){const y=$('#pbody').scrollTop;st.pick=st.pick===+b.dataset.i?null:+b.dataset.i;list(true,1);$('#pbody').scrollTop=y;return;}
        if(o.h!=null){from={hood:o.h};selectHood(o.h,true);return;}from=null;NAV.src='map';openStreet(o.s,o.e);from={key:navKey()};put();};});
    onMap(fly);}
  /* one way, opened in its row: what is met along it */
  function detail(o,t){const mn=o.len/(t.rt==='walk'?80:250);return '<div class="rk-d">'+tiles([[Math.round(mn),'דקות'],[pc(o.shade),'בצל עצים'],t.rt==='walk'?[LRI(Math.round(o.db)+' dB'),'על המדרכה']:[pc(o.path*100),'על שביל אופניים']])+'<p class="ck-s">'+(o.via.length?'לאורך '+o.via.map(esc).join(', ')+'. ':'')+(o.hard>=.1?'<b>'+pc(o.hard*100)+' מהדרך</b> לאורך כביש שקשה לחצות.':'')+'</p>'+(WSTAGE.ok()?'<button type="button" class="wk-open" data-go>'+(t.rt==='walk'?'ללכת':'לרכוב')+' את כל המסלול, מגובה העיניים <span aria-hidden="true">←</span></button>':'')+'</div>';}
  /* a street opened from a list leads back to it */
  function put(){const c=$('#card');if(!st||!from||!from.key||from.key!==navKey()||!c.innerHTML||c.querySelector('.navb'))return;const b=document.createElement('button');b.type='button';b.className='navb';b.textContent='→ חזרה לרשימה: '+ID[st.id].ends[st.end][0];b.onclick=()=>setTab('lists');c.prepend(b);}
  function tab(t){if(t!=='lists'){if(S.arg&&S.arg.key==='list')ARG.clear();lit(null);return;}if(S.story)STORY.exit();if(st)list(true,1);else index();}
  {const tabs=$('#ptabs'),b=document.createElement('button');b.dataset.tab='lists';b.setAttribute('role','tab');b.setAttribute('aria-selected','false');b.dataset.tip='הטובים והגרועים: רחובות, שכונות ומסלולים, לפי כל נושא';b.textContent='רשימות';b.onclick=()=>{if($('#panel').dataset.tab==='lists'&&st){index();$('#pbody').scrollTop=0;}else setTab('lists');if(sheetLevel()===0)setSheet(1);};tabs.insertBefore(b,tabs.querySelector('[data-tab="story"]')||tabs.querySelector('[data-tab="layers"]'));
    box=$('#rkbody');}
  LISTTAB=tab;new MutationObserver(()=>put()).observe($('#card'),{childList:true});
  return{open,index,get,T,streets,hoods,routes,biz,get st(){return st;},get rows(){return rows;}};})();
/* ranks: end */
/* mobile: begin */
/* section 38: the phone (up to 760 px wide). A card is told as a story: one screen at a time, full bleed, with the card's own grounds
   and drawings. The story is built from the card the site already rendered, so it says exactly what the card says. Nothing here runs on a wider screen.
   The parts are copied, not moved: the card stays as it was, and a press on a copy presses the same button in the card.
   Slides: the opening (picture, name, the opening paragraph, the three scores), one slide per claim, then what is left of the card.
   A press on the left goes on and on the right goes back (the bars fill right to left, as the text reads); holding stops the clock;
   a swipe down closes, a swipe up or "על המפה" shows the claim on the map and leaves the story as a bar at the foot of the screen.
   ?classic in the address keeps the old phone layout. */
const MOB=(()=>{
  const mq=window.matchMedia?matchMedia('(max-width:760px)'):null;
  const on=()=>!!(mq&&mq.matches)&&!/[?&]classic\b/.test(location.search);
  const AUTO_K='atlas.mob.auto';let auto=(()=>{try{return localStorage.getItem(AUTO_K)!=='0';}catch(e){return true;}})();
  let box=null,st=null,busy=0,dismissed=null,obs=null,raf=0,deb=0;
  const IC={x:'<path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',more:'<circle cx="3.5" cy="8" r="1.5" fill="currentColor"/><circle cx="8" cy="8" r="1.5" fill="currentColor"/><circle cx="12.5" cy="8" r="1.5" fill="currentColor"/>',
    map:'<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M1.8 3.6 6 2l4 1.6L14.2 2v10.4L10 14l-4-1.6L1.8 14zM6 2v10.4M10 3.6V14"/></g>',
    up:'<path d="M8 13V3.5M4 7l4-4 4 4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
    nx:'<path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
    pv:'<path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
    play:'<path d="M5 3v10l8-5z" fill="currentColor"/>',pause:'<path d="M4.5 3h2.6v10H4.5zM8.9 3h2.6v10H8.9z" fill="currentColor"/>'};
  const ic=(k,s)=>'<svg width="'+(s||16)+'" height="'+(s||16)+'" viewBox="0 0 16 16" aria-hidden="true">'+IC[k]+'</svg>';
  const flush=()=>{if(obs)obs.takeRecords();};
  /* what the story is told from: the open card, or the chosen neighbourhood in the area panel */
  function src(){const tab=$('#panel').dataset.tab;
    if(tab==='story'&&STORY.on){const b=$('#stbody');const a=b&&b.querySelector('article.st');if(a)return{root:a,from:'story',key:'s:'+STORY.LIB.indexOf(STORY.on.s)};}
    const c=$('#card');if(tab==='sel'&&c&&c.innerHTML.trim())return{root:c,from:'card',key:'c:'+navKey()};
    const m=$('#mbody');if(tab==='area'&&m&&S.selHood>=0&&m.querySelector('.ctx'))return{root:m,from:'hood',key:'h:'+S.selHood};
    if(tab==='area'&&city&&m&&S.selHood<0&&m.querySelector('.ctx')&&m.querySelector('section.ax[data-ax]'))return{root:m,from:'city',key:'city'};return null;}
  /* the city's own story opens on a press, from the head of the area panel */
  let city=false;function cityBtn(){const m=$('#mbody');if(!on()||!m||S.selHood>=0||st)return;const h=m.querySelector(':scope>.ctx');if(!h||h.querySelector('.ms-cb')||!m.querySelector('section.ax[data-ax]'))return;
    const b=document.createElement('button');b.type='button';b.className='ms-cb';b.textContent='הסיפור של מה שעל המסך ←';b.onclick=()=>{city=true;dismissed=null;queue();};busy++;h.appendChild(b);flush();busy--;}
  /* a copy of a part of the card; every control in the copy knows its original, which a press on the copy presses */
  const ACT='button,[role=button]:not(a.ml),a[href],input,select';
  function take(n){if(!n)return null;const c=n.cloneNode(true);c.removeAttribute('id');c.querySelectorAll('[id]').forEach(x=>{x.dataset.mid=x.id;x.removeAttribute('id');});
    const A=[n,...n.querySelectorAll('*')],B=[c,...c.querySelectorAll('*')];if(A.length===B.length)for(let k=0;k<A.length;k++){if(B[k].matches&&B[k].matches(ACT))B[k]._o=A[k];}return c;}
  function giveBack(){}
  const words=el=>((el&&el.textContent)||'').trim().split(/\s+/).filter(Boolean).length;
  const dur=el=>Math.max(6000,Math.min(18000,3500+words(el)*300));
  /* a picture for the opening: a known place's drawing, the neighbourhood's skyline, or the street drawn from above */
  function hero(R){const art=R.querySelector(':scope>.ch.gl-art>.cg');if(art)return grd(art);
    /* a place's own plan, north up */
    const pl=[...R.children].find(n=>n.tagName==='SECTION'&&!n.classList.contains('ax')&&n.querySelector(':scope>svg,:scope>div>svg')&&!n.querySelector('svg.strip,.stp')&&!n.classList.contains('st-main')&&(n.textContent||'').trim().length<60);if(pl){const w=document.createElement('div');w.className='ms-plan ms-site';w.appendChild(take(pl));st.plan=pl;return w;}
    const sky=R.querySelector('.gsky');if(sky){const k=sky.cloneNode(true);k.classList.add('lv');k.removeAttribute('data-tip');k.onclick=()=>GROUND.rush(k,1300);return k;}
    const il=R.querySelector('.illthumb svg');if(il){const w=document.createElement('div');w.className='ms-plan';w.appendChild(il.cloneNode(true));return w;}
    const g=R.querySelector(':scope>.ch>.cg');return g?grd(g):null;}
  function grd(cg){const w=document.createElement('div');w.className='ms-art';const h=cg.closest('.ch');w.style.setProperty('--g',(h&&h.style.getPropertyValue('--g'))||'#f4e9dc');w.appendChild(cg.cloneNode(true));return w;}
  /* a guided story: the map is the picture, the text a card at the foot, one step to a slide */
  function buildStory(s){const R=s.root,hd=R.querySelector('header'),slides=[];const title=(hd.querySelector('h3')||{}).textContent||'';
    const cov=document.createElement('section');cov.className='ms-s ms-sc';cov.innerHTML='<span class="ms-k"></span><h2></h2><p class="ms-dek"></p><p class="ms-hint">נגיעה בצד שמאל של הכרטיס: הצעד הבא. המפה זזה איתו.</p>';
    cov.querySelector('.ms-k').textContent=(hd.querySelector('.kick')||{}).textContent||'';cov.querySelector('h2').textContent=title;cov.querySelector('.ms-dek').textContent=(hd.querySelector('p')||{}).textContent||'';
    slides.push({el:cov,k:'cover',t:title,d:dur(hd)});
    R.querySelectorAll('.st-step').forEach(n=>{const sl=document.createElement('section');sl.className='ms-s ms-sc';const c=take(n);c.classList.add('on','in','lv');const sn=c.querySelector('.st-n');if(sn)sn.remove();sl.appendChild(c);slides.push({el:sl,k:'step',sk:+n.dataset.k,t:(n.querySelector('h4')||{}).textContent||'',d:dur(n.querySelector('.ax-p'))});});
    const ft=R.querySelector('footer');if(ft){const sl=document.createElement('section');sl.className='ms-s ms-sc';sl.appendChild(take(ft));slides.push({el:sl,k:'end',t:title,d:0});}
    return{title,slides,back:null};}
  function build(s){if(s.from==='story')return buildStory(s);const R=s.root,head=R.querySelector(':scope>.ch,:scope>.ctx');if(!head)return null;
    const title=(head.querySelector('h3')||{}).textContent||'',kick=(head.querySelector('.k')||{}).textContent||'',sub=(head.querySelector('.sub,small')||{}).textContent||'';
    const slides=[];
    /* the opening */
    const cov=document.createElement('section');cov.className='ms-s ms-cover';const hv=hero(R);
    cov.innerHTML='<div class="ms-hero"></div><div class="ms-body"><span class="ms-k"></span><h2></h2><p class="ms-sub"></p></div>';
    if(hv)cov.querySelector('.ms-hero').appendChild(hv);else cov.querySelector('.ms-hero').remove();
    cov.querySelector('.ms-k').textContent=kick;cov.querySelector('h2').textContent=title;cov.querySelector('.ms-sub').textContent=sub;if(!kick)cov.querySelector('.ms-k').remove();
    const body=cov.querySelector('.ms-body'),lead=R.querySelector('p.verdict,.hp-lead,p.pl-lead');if(lead)body.appendChild(take(lead));
    const hs=R.querySelector('.hp-src');if(hs&&lead&&hs.closest('section')===lead.closest('section'))body.appendChild(take(hs));
    const sx=R.querySelector('.sx');if(sx)body.appendChild(take(sx));
    /* the rest of the opening's own section: a before/after drawing goes to the top, anything else stays under the scores */
    const ls=lead&&lead.closest('section');if(ls&&ls.parentNode===R)[...ls.children].forEach(n=>{if(n===lead||n===hs||n===sx||(lead&&n.contains(lead))||n.classList.contains('crs')||!(n.textContent||'').trim()&&!n.querySelector('svg,input'))return;
      if(n.classList.contains('ba')&&cov.querySelector('.ms-hero')){const h=cov.querySelector('.ms-hero');h.replaceChildren(take(n));h.classList.add('ms-ba');return;}
      if(n.classList.contains('ba')){const h=document.createElement('div');h.className='ms-hero ms-ba';h.appendChild(take(n));cov.prepend(h);return;}body.appendChild(take(n));});
    const wk=R.querySelector('.wk-open');if(wk){const a=document.createElement('div');a.className='ms-act';a.appendChild(take(wk));body.appendChild(a);}
    /* no opening paragraph: the claims themselves, as the opening's contents */
    const sec0=R.querySelector('section.ax[data-ax]');if((!lead||words(lead)<30)&&sec0){const ol=document.createElement('ol');ol.className='ms-idx';[...sec0.querySelectorAll('.ax-b .axb-t')].forEach((t,k)=>{const li=document.createElement('li');const b=document.createElement('button');b.type='button';b.textContent=t.textContent;b.onclick=e=>{e.stopPropagation();go(k+1);};li.appendChild(b);ol.appendChild(li);});if(ol.children.length)body.insertBefore(ol,sx?body.querySelector('.sx'):null);}
    slides.push({el:cov,k:'cover',t:title,d:dur(lead||sec0)});
    /* one slide per claim, in the card's own ground and drawing */
    const sec=R.querySelector('section.ax[data-ax]'),bs=sec?[...sec.querySelectorAll('.ax-b')]:[];
    if(sec)[...sec.querySelectorAll('.ax-c')].forEach((a,i)=>{const sl=document.createElement('section');sl.className='ms-s ms-c';sl.style.setProperty('--g',a.style.getPropertyValue('--g')||'#fff');
      const sc=bs[i]&&bs[i].querySelector('.axb-s');const cs=document.createElement('div');cs.className='ax-cs';
      if(sc){const w=document.createElement('div');w.className='ms-scene';w.setAttribute('aria-hidden','true');w.appendChild(sc.cloneNode(true));sl.appendChild(w);}
      const ca=take(a);cs.appendChild(ca);sl.appendChild(cs);const r_=ca.querySelector('.ax-r');if(r_)fold(r_);
      slides.push({el:sl,k:'claim',i,t:(a.querySelector('.ax-h')||{}).textContent||'',d:dur(a.querySelector('.ax-p')),b:bs[i]});});
    /* what is left of the card: fixes, lists, destinations, the strip along the street, sources */
    const used=new Set([head,lead&&lead.closest('section'),sec,R.querySelector('#cdet'),st.plan]);const rest=[...R.children].filter(n=>n.nodeType===1&&!used.has(n)&&!n.classList.contains('navb')&&!n.classList.contains('illthumb')&&!n.classList.contains('gsky')&&!n.classList.contains('crs')&&!n.classList.contains('wk-open')&&n.id!=='cdet'&&(n.textContent||'').trim());
    if(rest.length){const m=document.createElement('section');m.className='ms-s ms-more';m.innerHTML='<div class="ms-scroll"><h3></h3></div>';m.querySelector('h3').textContent='עוד על '+title;const sc=m.querySelector('.ms-scroll');rest.forEach(n=>{const c=take(n);c.querySelectorAll('.sx').forEach(x=>{if(sx)x.remove();});if((c.textContent||'').trim())sc.appendChild(c);});slides.push({el:m,k:'more',t:'עוד על '+title,d:0});}
    const back=R.querySelector(':scope>.navb');return{title,slides,back:back?take(back):null};}
  /* the research note under a claim: one line that opens */
  function fold(p){if(p.dataset.mf)return;p.dataset.mf='1';const b=document.createElement('button');b.type='button';b.className='ms-src';b.textContent='מה המחקר אומר';b.onclick=e=>{e.stopPropagation();p.classList.toggle('open');b.hidden=true;hold(true,'src');};p.classList.add('ms-fold');p.before(b);}
  function shell(){box=document.createElement('div');box.className='ms';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');box.hidden=true;
    box.innerHTML='<div class="ms-top"><div class="ms-bars"></div><div class="ms-row"><div class="ms-ti"><b></b><span class="num"></span></div><span class="ms-bk"></span><button type="button" class="ms-i ms-m" aria-label="עוד אפשרויות">'+ic('more')+'</button><button type="button" class="ms-i ms-x" aria-label="סגירה">'+ic('x')+'</button></div></div>'+
      '<div class="ms-track"></div>'+
      '<div class="ms-foot"><button type="button" class="ms-map">'+ic('up')+'<span>על המפה</span></button><button type="button" class="ms-i ms-p" aria-label="עצירה"></button></div>'+
      '<div class="ms-peek" hidden><div class="ms-pk"><button type="button" class="ms-i ms-pv" aria-label="הקודם">'+ic('pv')+'</button><button type="button" class="ms-pb"><b></b><small>נגיעה חוזרת לסיפור</small></button><button type="button" class="ms-i ms-nx" aria-label="הבא">'+ic('nx')+'</button></div><div class="ms-det"></div></div>'+
      '<div class="ms-menu" hidden><div class="ms-ln" role="group" aria-label="עדשה"></div><div class="ms-yr" role="group" aria-label="מתי"><button type="button" data-y="0">היום</button><button type="button" data-y="1">2031</button></div><button type="button" data-a="full">הכרטיס המלא, בגלילה</button><button type="button" data-a="fb">משוב על הכרטיס</button><button type="button" data-a="auto"></button><button type="button" data-a="close">סגירה</button></div>';
    document.body.appendChild(box);
    box.querySelector('.ms-x').onclick=()=>close(true);box.querySelector('.ms-m').onclick=e=>{e.stopPropagation();menu();};
    box.querySelector('.ms-map').onclick=e=>{e.stopPropagation();peek(true);};box.querySelector('.ms-p').onclick=e=>{e.stopPropagation();st.paused=!st.paused;st.t0=performance.now()-st.el;paint();};
    box.querySelector('.ms-pb').onclick=()=>peek(false);box.querySelector('.ms-pv').onclick=()=>peekStep(-1);box.querySelector('.ms-nx').onclick=()=>peekStep(1);
    /* the lens and the year, as in the masthead: a press there draws the card again and the story keeps its slide */
    box.querySelector('.ms-menu').addEventListener('click',e=>{const l=e.target.closest('[data-ml]'),y=e.target.closest('.ms-yr [data-y]');if(!l&&!y)return;e.stopPropagation();
      const o=l?[...document.querySelectorAll('#modes button[data-l]')].find(b=>(b.dataset.l||'')===l.dataset.ml):document.querySelector('#modes .yr button[data-y="'+y.dataset.y+'"]');if(o)o.click();setTimeout(menuSync,80);},true);
    box.querySelector('.ms-menu').onclick=e=>{const a=e.target.closest('[data-a]');if(!a)return;e.stopPropagation();const k=a.dataset.a;box.querySelector('.ms-menu').hidden=true;hold(false,'menu');
      if(k==='full')full();else if(k==='close')close(true);else if(k==='auto'){auto=!auto;try{localStorage.setItem(AUTO_K,auto?'1':'0');}catch(_){}st.t0=performance.now();paint();}
      else if(k==='fb'){const b=st&&st.root.querySelector('.fb-hb');if(b)b.click();}};
    /* a press on a copy presses the original; a like keeps the mark it got in the card */
    /* on the window, before the page's own handlers on the document, so that a like or a feedback press is counted on the card's own element */
    window.addEventListener('click',e=>{if(!box||!e.target.closest||!box.contains(e.target))return;const t=e.target.closest(ACT);if(!t||!t._o)return;e.preventDefault();e.stopPropagation();const o=t._o;if(!o.isConnected)return;
      o.click();
      const mir=()=>{const grp=t.closest('.fb-lk,.sx,.ms-yr');const L=grp?[...grp.querySelectorAll(ACT)]:[t];for(const c of L)if(c._o&&c.isConnected&&c._o.isConnected){c.className=c._o.className;const ap=c._o.getAttribute('aria-pressed');if(ap!=null)c.setAttribute('aria-pressed',ap);if(c._o.hasAttribute('hidden'))c.setAttribute('hidden','');else c.removeAttribute('hidden');}};setTimeout(mir,60);setTimeout(mir,400);
      if(t.closest('.sx-l,.ax-f.plain,.v3,.pf-chip'))setTimeout(()=>{if(st&&!st.pk)peek(true);else if(st&&st.pk)detail();},160);},true);
    gestures(box.querySelector('.ms-track'));}
  function menuSync(){if(!box)return;const m=box.querySelector('.ms-menu'),ln=m.querySelector('.ms-ln');if(!ln.children.length)ln.innerHTML=PROTO_LENSES.map(([k,l])=>'<button type="button" data-ml="'+(k||'')+'">'+esc(l)+'</button>').join('');
    ln.querySelectorAll('[data-ml]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.ml||null)===(S.lens||null))));m.querySelectorAll('.ms-yr [data-y]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.y==='1'===!!S.future)));}
  function menu(){const m=box.querySelector('.ms-menu');m.hidden=!m.hidden;menuSync();m.querySelector('[data-a="auto"]').textContent=auto?'לעבור לבד: פועל':'לעבור לבד: כבוי';m.querySelector('[data-a="fb"]').hidden=!(st&&st.root.querySelector('.fb-hb'));hold(!m.hidden,'menu');}
  /* reasons to stop the clock: a finger held down, the menu, the map, an open note */
  function hold(v,why){if(!st)return;if(v)st.holds.add(why);else st.holds.delete(why);if(!v&&!st.holds.size)st.t0=performance.now()-st.el;}
  function open(s){if(!box)shell();st={key:s.key,root:s.root,from:s.from,slides:[],title:'',i:0,bor:[],holds:new Set(),paused:false,el:0,t0:performance.now(),pk:false};const b=build(s);if(!b||!b.slides.length){giveBack();st=null;return;}
    st.slides=b.slides;st.title=b.title;st.b=b;}
  function mount(b,keepI){const tr=box.querySelector('.ms-track');tr.replaceChildren(...st.slides.map(x=>x.el));box.dataset.src=st.from;box.classList.toggle('ms-onmap',st.from==='story');document.documentElement.classList.toggle('ms-mst',st.from==='story');if(st.from==='story')requestAnimationFrame(()=>{if(st&&st.from==='story')occ(box.offsetHeight);});box.setAttribute('aria-label',st.title);
    box.querySelector('.ms-ti b').textContent=st.title;const bk=box.querySelector('.ms-bk');bk.replaceChildren();if(b&&b.back){b.back.classList.add('ms-back');bk.appendChild(b.back);}
    box.querySelector('.ms-bars').innerHTML=st.slides.map(()=>'<i><b></b></i>').join('');
    st.i=Math.min(keepI||0,st.slides.length-1);box.hidden=false;document.documentElement.classList.add('ms-on');go(st.i,true);loop();}
  function go(i,now){if(!st)return;i=Math.max(0,Math.min(st.slides.length-1,i));const prev=st.i;st.i=i;st.el=0;st.t0=performance.now();
    st.slides.forEach((x,k)=>{x.el.classList.toggle('on',k===i);x.el.classList.toggle('past',k<i);x.el.classList.toggle('next',k>i);x.el.setAttribute('aria-hidden',String(k!==i));
      const a=x.el.querySelector('.ax-c');if(a){a.classList.toggle('lv',k===i);if(k===i){a.classList.add('in');if(!now&&prev!==i)GROUND.rush(a,1100);}}
      const sk=x.el.querySelector('.gsky');if(sk)sk.classList.toggle('lv',k===i);const sc=x.el.querySelector('.ms-scene');if(sc)sc.classList.toggle('lv',k===i);});
    const s=st.slides[i];if(st.from==='story'&&s.k==='step'&&STORY.act!==s.sk)STORY.step(s.sk);
    box.querySelector('.ms-map').hidden=s.k==='more'||st.from==='story';box.querySelector('.ms-ti .num').textContent=(i+1)+' / '+st.slides.length;
    const sc=s.el.querySelector('.ms-scroll,.ms-body');if(sc)sc.scrollTop=0;
    if(st.pk)showOnMap();paint();}
  function paint(){if(!st||!box)return;const B=box.querySelectorAll('.ms-bars i b'),s=st.slides[st.i],run=auto&&s.d>0&&!st.paused;
    B.forEach((b,k)=>{b.style.transform='scaleX('+(k<st.i?1:k>st.i?0:run||st.el?Math.min(1,st.el/(s.d||1)):0)+')';});
    const p=box.querySelector('.ms-p');p.hidden=!(auto&&s.d>0);p.innerHTML=ic(st.paused?'play':'pause');p.setAttribute('aria-label',st.paused?'המשך':'עצירה');}
  function loop(){cancelAnimationFrame(raf);const f=()=>{if(!st||box.hidden){raf=0;return;}const s=st.slides[st.i];
      if(auto&&s.d>0&&!st.paused&&!st.holds.size&&!st.pk&&!document.hidden&&!document.querySelector('.fb-wrap:not([hidden])')){st.el=performance.now()-st.t0;if(st.el>=s.d){if(st.i<st.slides.length-1)go(st.i+1);else{st.el=s.d;st.paused=true;}}paint();}else st.t0=performance.now()-st.el;
      raf=requestAnimationFrame(f);};raf=requestAnimationFrame(f);}
  /* a finger on the story: tap a side, hold, swipe */
  function gestures(el){let p=null;const quiet=t=>t.closest('a,button,input,select,label,summary,details,[role=button],svg.strip,.v3,.fb-lk,.ms-scroll .srank,.ms-scroll .dests,.ms-fold.open');
    const start=(x,y,t,id)=>{if(!st)return;const tq=t.closest('.ms-s [data-tip]');p={x,y,t:performance.now(),q:!!quiet(t),tip:tq&&!tq.matches('.ms-s,p,section,article,.ax-cs,.ms-body')&&(tq.textContent||'').length<60?tq.dataset.tip:'',id,sc:t.closest('.ms-scroll,.ms-body,.ax-cs'),lx:x,ly:y};
      p.tm=setTimeout(()=>{if(p&&!p.mv){p.held=true;hold(true,'finger');box.classList.add('held');}},260);};
    const move=(x,y)=>{if(!p)return;p.lx=x;p.ly=y;const dx=x-p.x,dy=y-p.y;if(Math.abs(dx)>10||Math.abs(dy)>10){p.mv=true;clearTimeout(p.tm);}
      if(!p.q&&Math.abs(dx)>14&&Math.abs(dx)>Math.abs(dy)&&!calmUI()){box.classList.add('drag');st.slides[st.i].el.style.transform='translateX('+dx*.35+'px)';}};
    const end=(x,y,cancel)=>{if(!p)return;clearTimeout(p.tm);const dx=x-p.x,dy=y-p.y,dt=performance.now()-p.t,q=p;p=null;if(q.held){hold(false,'finger');box.classList.remove('held');}
      el.querySelectorAll('.ms-s').forEach(s=>s.style.transform='');box.classList.remove('drag');if(!st)return;
      const ax=Math.abs(dx),ay=Math.abs(dy),top=!q.sc||q.sc.scrollTop<=1,bot=!q.sc||q.sc.scrollHeight-q.sc.clientHeight-q.sc.scrollTop<4;
      if(ay>90&&ay>ax*1.3&&dy>0&&top&&dt<900){close(true);return;}
      if(ay>70&&ay>ax*1.3&&dy<0&&bot&&dt<900&&st.slides[st.i].k!=='more'&&st.from!=='story'){peek(true);return;}
      if(ax>48&&ax>ay*1.2){go(st.i+(dx>0?1:-1));return;}
      if(!cancel&&!q.q&&!q.held&&ax<10&&ay<10&&dt<400){const tp=q.tip;if(tp){toast(tp);return;}const w=el.clientWidth;go(st.i+(x<w*.6?1:-1));}};
    /* fingers by touch events, which still end after the page scrolled a little; a mouse by pointer events */
    el.addEventListener('touchstart',e=>{if(e.touches.length!==1){p=null;return;}const t=e.touches[0];start(t.clientX,t.clientY,e.target,'t');},{passive:true});
    el.addEventListener('touchmove',e=>{const t=e.touches[0];if(t)move(t.clientX,t.clientY);},{passive:true});
    el.addEventListener('touchend',e=>{const t=e.changedTouches[0];if(t&&p&&p.id==='t'){end(t.clientX,t.clientY,false);if(!quiet(e.target)&&e.cancelable)e.preventDefault();}});
    el.addEventListener('touchcancel',()=>{if(p&&p.id==='t')end(p.lx,p.ly,true);});
    el.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button>0)return;start(e.clientX,e.clientY,e.target,'m');});
    el.addEventListener('pointermove',e=>{if(p&&p.id==='m')move(e.clientX,e.clientY);});
    el.addEventListener('pointerup',e=>{if(p&&p.id==='m')end(e.clientX,e.clientY,false);});
    el.addEventListener('contextmenu',e=>e.preventDefault());}
  /* what a number means, on a press: a phone has no hover */
  let tt=0;function toast(t){let e=box.querySelector('.ms-toast');if(!e){e=document.createElement('div');e.className='ms-toast';e.setAttribute('role','status');box.appendChild(e);e.onclick=ev=>{ev.stopPropagation();e.hidden=true;hold(false,'tip');};}
    e.textContent=t;e.hidden=false;hold(true,'tip');clearTimeout(tt);tt=setTimeout(()=>{e.hidden=true;hold(false,'tip');},Math.min(9000,2500+t.length*45));}
  /* the claim on the map: the story shrinks to a bar and the map shows what the slide says */
  function showOnMap(){const s=st.slides[st.i];if(s.k==='claim'&&s.b){busy++;s.b.click();flush();busy--;}else if(typeof ARG!=='undefined')ARG.drop();
    box.querySelector('.ms-pb b').textContent=s.k==='cover'?st.title:s.t;
    const cl=st.slides.filter(x=>x.k!=='more');box.querySelector('.ms-pv').disabled=st.i<=0;box.querySelector('.ms-nx').disabled=st.i>=cl.length-1;}
  /* the map frames what it shows above whatever covers its foot: the panel's height is what it reads, so the hidden panel takes the height of the story's bar */
  function occ(px){const P=$('#panel');if(!P)return;if(px==null){if(typeof setSheet==='function')setSheet(SHEET);}else P.style.height=Math.round(px)+'px';}
  function peek(v){if(!st)return;if(v){box.querySelector('.ms-peek').hidden=false;occ(box.querySelector('.ms-peek').offsetHeight+16);}else occ(null);st.pk=v;box.classList.toggle('pk',v);box.querySelector('.ms-peek').hidden=!v;document.documentElement.classList.toggle('ms-pk',v);if(v){showOnMap();detail();}else{undetail();hold(false,'peek');}
    if(v)hold(true,'peek');dirty=true;}
  function peekStep(d){const n=st.i+d;if(n<0||n>=st.slides.length||st.slides[n].k==='more')return;undetail();go(n,true);}
  /* a criterion opened from the story (the noise along the street, a lens) reads in the bar on the map */
  function detail(){const d=$('#cdet'),h=box.querySelector('.ms-det');h.replaceChildren();if(!d||d.hidden||!d.innerHTML.trim()||!st.root.contains(d)){h.hidden=true;return;}h.hidden=false;h.appendChild(take(d));}
  function undetail(){if(!box)return;const h=box.querySelector('.ms-det');h.replaceChildren();h.hidden=true;}
  /* the old card, scrolled in the panel */
  function full(){if(!st)return;dismissed=st.key;hide();if(typeof setSheet==='function')setSheet(2);}
  function hide(){if(!st)return;if(st.pk){st.pk=false;box.classList.remove('pk');box.querySelector('.ms-peek').hidden=true;document.documentElement.classList.remove('ms-pk');}undetail();giveBack();box.hidden=true;box.querySelector('.ms-track').replaceChildren();const wasMap=box.classList.contains('ms-onmap')||document.documentElement.classList.contains('ms-pk');document.documentElement.classList.remove('ms-on','ms-mst');box.classList.remove('ms-onmap');if(wasMap)occ(null);cancelAnimationFrame(raf);raf=0;st=null;}
  function close(all){const s=st;hide();if(!s)return;dismissed=null;if(s.from==='city'){city=false;if(typeof setSheet==='function')setSheet(0);return;}if(!all)return;if(s.from==='story'){STORY.list();if(typeof setSheet==='function')setSheet(1);return;}if(s.from==='card')closeCard();else{const x=$('#hood-x');if(x)x.click();else selectHood(-1);}if(typeof setSheet==='function')setTimeout(()=>{if(!st&&on())setSheet(0);},60);}
  /* follow the card: a new one opens a story, a card drawn again (a lens, the year) keeps the slide, none closes it */
  function sync(){deb=0;if(busy)return;if(!on()){if(st)hide();dismissed=null;return;}const s=src();
    if(!s){if(st)hide();dismissed=null;cityBtn();return;}if(s.key===dismissed)return;dismissed=null;
    if(WSTAGE.on){if(st)hide();return;}
    const keep=st&&st.key===s.key?st.i:0,wasPk=st&&st.key===s.key&&st.pk;if(st){undetail();giveBack();}busy++;open(s);flush();busy--;if(!st)return;mount(st.b,keep);if(wasPk)peek(true);}
  function queue(){if(busy)return;if(!deb)deb=setTimeout(sync,90);}
  function init(){if(!mq)return;obs=new MutationObserver(queue);['#card','#mbody','#stbody'].forEach(q=>{const n=$(q);if(n)obs.observe(n,{childList:true});});obs.observe($('#panel'),{attributes:true,attributeFilter:['data-tab']});
    home();
    mq.addEventListener?mq.addEventListener('change',()=>{queue();street();}):mq.addListener(()=>{queue();street();});
    /* a link in the story's text that lights a place leaves the story on the map; one that opens another card opens its story */
    window.addEventListener('click',e=>{if(!st||!e.target.closest)return;const t=e.target.closest('.ms a.ml');if(!t)return;const k=st.key;setTimeout(()=>{if(st&&st.key===k&&!st.pk)peek(true);else if(st&&st.pk){undetail();detail();}},140);},true);
    new MutationObserver(street).observe(mapEl,{attributes:true,attributeFilter:['class']});
    document.addEventListener('keydown',e=>{if(!st||box.hidden)return;if(e.key==='ArrowLeft'){go(st.i+1);e.preventDefault();}else if(e.key==='ArrowRight'){go(st.i-1);e.preventDefault();}},true);
    queue();}
  /* the home screen on a phone: the map takes the screen; the panel waits low, with its tabs and the search */
  function home(){const set=()=>{const h=on();document.documentElement.classList.toggle('mh',h);if(!h)return;const ms=$('.mast');const top=ms?ms.getBoundingClientRect().height:0;document.documentElement.style.setProperty('--mh-top',Math.round(top)+'px');};
    set();if(on()&&!S.ent&&S.selHood<0&&typeof setSheet==='function')requestAnimationFrame(()=>{setSheet(0);});
    let rz=0;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(set,120);});
    /* the masthead's height settles once the fonts load: the map is sized again then */
    if(window.ResizeObserver&&$('.mast'))new ResizeObserver(()=>{const was=getComputedStyle(document.documentElement).getPropertyValue('--mh-top');set();if(getComputedStyle(document.documentElement).getPropertyValue('--mh-top')!==was)dispatchEvent(new Event('resize'));}).observe($('.mast'));
    /* a tab pressed while the panel is low opens it halfway */
    $('#ptabs').addEventListener('click',e=>{const b=e.target.closest('button');if(on()&&b&&SHEET===0&&typeof setSheet==='function')setTimeout(()=>{if(SHEET===0)setSheet(1);},0);});
    const q=$('#q');if(q)q.addEventListener('focus',()=>{if(on()&&typeof setSheet==='function')setSheet(2);});}
  /* the street at eye level on a phone: one screen */
  let wraf=0;function street(){const w=on()&&mapEl.classList.contains('street');document.documentElement.classList.toggle('mw3',w);
    if(w){if(st)hide();window.scrollTo(0,0);W3.fit();if(!wraf)wraf=requestAnimationFrame(W3.tick);}else{W3.out();if(wraf){cancelAnimationFrame(wraf);wraf=0;}queue();}}
  const W3={fit(){const b=$('#w3');if(!b||b.querySelector('.m3-top'))return;
      b.insertAdjacentHTML('beforeend','<div class="m3-top"><b class="m3-n"></b><span class="m3-s num"></span><i class="m3-pr"><b></b></i></div><button type="button" class="m3-more" aria-label="עוד אפשרויות">'+ic('more',18)+'</button><div class="m3-sheet" hidden><div class="m3-g"></div></div>');
      const sh=b.querySelector('.m3-sheet'),g=sh.querySelector('.m3-g');
      /* the controls that are not needed at every step go to one sheet: the time of day, turning around, the other sidewalk, the pace, what is real here */
      const mk=(t,f)=>{const x=document.createElement('button');x.type='button';x.className='m3-b';x.textContent=t;x.onclick=e=>{e.stopPropagation();f();};g.appendChild(x);};
      const tm=b.querySelector('.w3-time');if(tm){g.appendChild(tm);}
      mk('להסתובב',()=>{b.querySelector('#w3-turn').click();sh.hidden=true;});mk('לצד השני של הרחוב',()=>{b.querySelector('#w3-side').click();sh.hidden=true;});mk('קצב',()=>{b.querySelector('#w3-rate').click();W3.tick(true);});
      mk('מה אמיתי כאן',()=>{const q=b.querySelector('.w3-q');let p=g.querySelector('.m3-tip');if(!p){p=document.createElement('p');p.className='m3-tip';p.textContent=q?q.dataset.tip:'';g.appendChild(p);}else p.remove();});
      mk('איור הרחוב והגרפים',()=>{sh.hidden=true;document.documentElement.classList.toggle('mw3-dr');});
      b.querySelector('.m3-more').onclick=e=>{e.stopPropagation();sh.hidden=!sh.hidden;};sh.onclick=e=>{if(e.target===sh)sh.hidden=true;};},
    out(){document.documentElement.classList.remove('mw3-dr');const b=$('#w3');if(b){const sh=b.querySelector('.m3-sheet');if(sh)sh.hidden=true;}},
    tick(force){wraf=0;if(!document.documentElement.classList.contains('mw3'))return;const b=$('#w3');if(b&&WSTAGE.r){const r=WSTAGE.r,v=WSTAGE.view,s=v&&v.state?v.state().s:0,n=b.querySelector('.m3-n');
        if(n&&n.textContent!==r.name)n.textContent=r.name;const sp=b.querySelector('.m3-s'),t=nice(Math.round(s/10)*10)+' מ׳ מתוך '+nice(Math.round(r.len/10)*10)+(WSTAGE.mode==='ride'?' · רכיבה':' · הליכה');if(sp&&sp.textContent!==t)sp.textContent=t;
        const pr=b.querySelector('.m3-pr b');if(pr)pr.style.transform='scaleX('+clamp(r.len?s/r.len:0,0,1).toFixed(3)+')';
        const rt=b.querySelector('.m3-b:nth-of-type(3)');const rr=b.querySelector('#w3-rate');if(rt&&rr)rt.textContent='קצב: '+rr.textContent;}
      if(force!==true)wraf=requestAnimationFrame(()=>setTimeout(W3.tick,240));}};
  return{init,sync,on,get st(){return st;},go:i=>go(i),peek,close,full};})();
/* mobile: end */
MOB.init();
window.__T={MOB,openProfile,ART,PLACES,placeCard,STROLL,WAYS,RIDE:{rideOut,rideWay,streetEdges,E},RANKS,GROUND,setTab,ARG,PCL,NARR,SEC,COMP,EBK,EW,binVals,focusComp,CAND,PLACE_H,PLACE_S,placeTxt,HOODS,nwList,netList,XCAND,BCAND,nwCard,netCard,crossCard,bikeCandCard,EYE,WALK,WSTREET,WSTAGE,HP,GATES,GCH,gateCard,chainCard,flyTo,gardenCard,GARDENS,nbrCard,get NBCAND(){return NBCAND;},get NWCAND(){return NWCAND;},PROTO_ROUTE,SNAMES,LS,setLens,binAgg,EPED,setFuture,futBikeCard,FST,clearOrigin,openStreet,streetProfile,get PROF(){return S.prof;},candCard,EROAD,ES,get PLACED(){return PLACED;},get dbg(){return {stopsWithin,dijkstra,BUSSTOPS,snapXY,NSTOP,stopRoutes};},S,V,setMode,selectHood,openRoad,setOrigin,flyTo,HOODS,ROADS,stationCard,destCard,segmentCard,stopCard,lotCard,bump,fitBB,FIT,get AREA(){return AREA;},SCORE,CF,DEST,P,M,EMX,EMY,EBUSP,nearestEdgeAt,hoverAt,clickAt,routesAtEdge,closeCard,get OB(){return OB;}};

})();