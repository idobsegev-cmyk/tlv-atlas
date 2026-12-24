/* data: decode the embedded JSON once into typed arrays and lookup tables. Read-only after load. */
/* the page's loader leaves the text of every file in window.__D; it is parsed once and then let go. The register writes one street surname first */
const JD={},J=id=>{const k=id.slice(2);if(!(k in JD)){let t=window.__D[k];window.__D[k]=null;if(k!=='core'&&t.includes('שדה יצחק'))t=t.replace(/שדה יצחק/g,'יצחק שדה');if(k!=='core'&&t.includes('להטיילת'))t=t.replace(/להטיילת/g,'לטיילת');JD[k]=JSON.parse(t);}return JD[k];};
const CORE=J('d-core'),BASE=J('d-base'),SHADE=J('d-shade'),X=J('d-extra'),MO=J('d-more'),V3=J('d-v3'),RT=J('d-routes'),LB=J('d-lbl'),LZ=J('d-lens');
/* ---------- graph ---------- */
const NXY=dec(CORE.nodes,Float32Array),N=NXY.length/2;
const E=dec(CORE.edges,Int32Array),EW=dec(CORE.ew,Float32Array),M=EW.length;
const ES=dec(CORE.e_street,Uint16Array),SNAMES=CORE.snames.map(n=>/ ד[׳״']ר$/.test(n)?'ד״ר '+n.slice(0,-4):n),/* the register writes the title last */SNAMES0=CORE.snames0;/* SNAMES0: the municipal register's order (surname first), for search and old links */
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
for(const [k,r] of Object.entries(CORE.pois))P[k]={xy:dec(r.xy,Float32Array),node:dec(r.node,Int32Array),off:dec(r.off,Float32Array),n:/^(school|clinic)$/.test(k)&&r.n?r.n.map(gersh):r.n,a:r.a,l:r.l,g:r.g};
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
const GT=MO.gtfs;const EBUSP=dec(GT.edge_peak,Uint16Array),EBL=dec(GT.edge_buslane,Uint8Array);
const ETYPE=V3.edge_type?dec(V3.edge_type,Uint8Array):new Uint8Array(M);/* 1 boulevard (שדרות), 2 square (כיכר), municipal street type */
/* which way traffic runs on a one-way edge: 1 from its first node to its second, 2 the other way, 3 one-way for cars and both ways for bicycles,
   0 two-way or not verified. From the city's streets layer and OSM, which must not contradict each other (pipeline/oneway_v31.py) */
const EDIR=V3.edge_dir?dec(V3.edge_dir,Uint8Array):new Uint8Array(M);
/* may a bicycle leave node n along edge e: not against one-way traffic, unless there is a two-way path or no cars. What is not verified is not blocked */
function rideOut(e,n){return !EDIR[e]||EDIR[e]===3||EPED[e]===1||(EBK[e]&&(BDK[e]===2||contra(e)))||(E[2*e]===n)===(EDIR[e]===1);}
/* a path of one direction serves whoever has it on the right. On a one-way street, to the left of the cars, it is the way against them */
const CTR=new Int8Array(M);function contra(e){if(!EBIKE[e]||LBDIRS[e]!==1||EDIR[e]!==1&&EDIR[e]!==2)return false;if(!CTR[e]){const a=E[2*e],b=E[2*e+1],l=Math.hypot(NXY[2*b]-NXY[2*a],NXY[2*b+1]-NXY[2*a+1])||1,q=SEC.pathsOf([e],{dx:(NXY[2*b]-NXY[2*a])/l,dy:(NXY[2*b+1]-NXY[2*a+1])/l})[EDIR[e]===1?-1:1];CTR[e]=q&&!q.two?1:-1;}return CTR[e]===1;}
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
/* works of art in public space: the city's sculptures layer (name, artist, year, technique, where, the city's page) */
const ARTW=((LB.art||{}).list||[]).filter(o=>hoodAt(o.x,o.y));
/* photos of known places and works, picked by hand on Wikimedia Commons (free licences), each with its credit */
const PH=LB.photos||{};
/* the small round mark beside a card's title when it scrolls: the same photo, closed in on its subject (fx, fy, z: focus and zoom) */
const phMark=q=>'<span class="phm" role="img" aria-label="צילום" style="background-image:url('+esc(q.f)+');background-position:'+(q.fx??50)+'% '+(q.fy??50)+'%;background-size:'+(q.z??150)+'% auto"></span>';
const phCredit=q=>q?'<p class="phc">צילום: '+esc(q.by||'לא ידוע')+' · '+esc(q.lic)+' · <a href="'+esc(q.page)+'" target="_blank" rel="noopener">ויקישיתוף</a></p>':'';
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
try{if(window.__D.obus){OB=J('d-obus');OBV=dec(OB.v,Uint8Array);OBC=dec(OB.c,Uint8Array);OBN=dec(OB.n,Uint16Array);OB_MIN=OB.min||12;}}catch(e){OB=null;}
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
HE_ST=new Set(SNAMES.map((n,i)=>goodName(n)?protoDisp(i):'').filter(n=>/^ה/.test(n)&&!/^הר /.test(n)&&n!=='הרצל'&&n!=='הבימה'));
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
/* lanes in each direction as OpenStreetMap tags them: n the mean, two the share of the tagged length with two or more. Null where less than 40% of the street is
   tagged: there nobody knows, a drawing may guess (laneGuess) and a proposal that takes a lane away may not be made at all */
const osmLanes=r=>{const O=r&&LB.osm&&LB.osm.lanes&&LB.osm.lanes[r.name];return O&&O[0]>=r.len*.4?{n:O[1],two:O[3]}:null;};
const twoLanes=r=>{const o=osmLanes(r);return!!o&&o.two>=.6;};
/* the same for some edges of a street: 'two', 'one', or null where it is not known or half and half */
const laneState=ed=>{const s=ES[ed[0]],o=osmLanes({name:SNAMES[s],len:SLEN[s]});return!o?null:o.two>=.6?'two':o.two<=.45?'one':null;};
/* the drawing's rule: two lanes a direction where OSM says so, or, in a street nobody tagged, where 30+ buses an hour pass at peak, or 8,000+ vehicles a day in a street of
   32 m and more between its buildings. The width alone says nothing: it takes in front gardens, squares and parking */
const laneGuess=(r,pk,corr,veh,blvd)=>{const o=osmLanes(r);if(o)return o.two>=.5?2:1;if(blvd)return pk>=30?2:1;return pk>=30||corr>=32&&veh>=8000?2:1;};
