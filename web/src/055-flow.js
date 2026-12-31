/* lane directions: which way the cars, the buses and a bus lane run, for the arrows of every drawing and of the map. From v3.json edge_flow and
   edge_bus (pipeline/flow_v60.py). Israel drives on the right. Where the direction is not known no arrow is drawn and the words say לא ידוע */
const EFLOW=V3.edge_flow?dec(V3.edge_flow,Uint8Array):new Uint8Array(M),EBUSD=V3.edge_bus?dec(V3.edge_bus,Uint8Array):new Uint8Array(M);
/* for edges seen along a heading (dx,dy). car: 1 with the heading, -1 against it, 2 two-way, 0 not known, null no cars. bus, lane: {f,b} with and
   against the heading (buses by GTFS; a bus lane by the city's layer) */
function flowDir(ed,dx,dy){let all=0,f=0,b=0,two=0,bf=0,bb=0,lf=0,lb=0;
  for(const e of ed){if(EFLOW[e]===4||S.scen&&EPED[e]===1)continue;const a=E[2*e],z=E[2*e+1],vx=NXY[2*z]-NXY[2*a],vy=NXY[2*z+1]-NXY[2*a+1],c=(vx*dx+vy*dy)/((Math.hypot(vx,vy)||1)*(Math.hypot(dx,dy)||1));
    if(Math.abs(c)<0.5)continue;const w=EW[e],s=c>0?1:-1,v=EFLOW[e],u=EBUSD[e];all+=w;
    if(v===3)two+=w;else if(v)(v===1?s:-s)>0?f+=w:b+=w;
    if(u&(s>0?1:2))bf+=w;if(u&(s>0?2:1))bb+=w;if(u&(s>0?4:8))lf+=w;if(u&(s>0?8:4))lb+=w;}
  const car=!all?null:two>all*.5||f>all*.25&&b>all*.25?2:f>all*.5?1:b>all*.5?-1:0;
  return{car,bus:{f:bf>all*.4,b:bb>all*.4},lane:{f:lf>all*.3,b:lb>all*.3}};}
const compass=(dx,dy)=>['מזרח','צפון-מזרח','צפון','צפון-מערב','מערב','דרום-מערב','דרום','דרום-מזרח'][(Math.round(Math.atan2(dy,dx)/(Math.PI/4))+8)%8];
/* the direction of one block in words, for a hover */
function dirText(e){const v=EFLOW[e],u=EBUSD[e],a=E[2*e],b=E[2*e+1],dx=NXY[2*b]-NXY[2*a],dy=NXY[2*b+1]-NXY[2*a+1];if(v===4||S.scen&&EPED[e]===1)return '';
  const s=v===2?-1:1,t=v===3?'תנועה דו-סטרית':v?'חד-סטרי, לכיוון '+compass(s*dx,s*dy):'כיוון התנועה: לא ידוע';
  return t+((v===1||v===2)&&u&(v===1?10:5)?' · אוטובוסים גם נגד הכיוון':'');}
/* a painted road arrow as SVG, pointing at ang degrees (0 = right), l long */
const svgArrow=(x,y,l,ang,col,op)=>'<path class="dir" transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+Math.round(ang)+')" d="M'+(-l/2).toFixed(1)+' 0H'+(l*.05).toFixed(1)+'" stroke="'+col+'" stroke-width="'+Math.max(1.2,l*.14).toFixed(1)+'" fill="none" opacity="'+(op||1)+'"/><path transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+') rotate('+Math.round(ang)+')" d="M'+(l/2).toFixed(1)+' 0L'+(l*.02).toFixed(1)+' '+(-l*.27).toFixed(1)+'V'+(l*.27).toFixed(1)+'Z" fill="'+col+'" opacity="'+(op||1)+'"/>';
/* the map close up: quiet ink chevrons on the streets. One where a street is one-way, a pair keeping right where it is two-way, none where not known */
const DIR_Z=1.4;
function drawDirs(c){if(V.s<DIR_Z)return;const[X0,Y0,X1,Y1]=viewRect(20/V.s),cell=88,seen=new Set();c.save();c.lineCap='round';c.lineJoin='round';
  const chev=(x,y,ux,uy,L)=>{c.beginPath();c.moveTo(x-ux*L+uy*L*.8,y-uy*L-ux*L*.8);c.lineTo(x,y);c.lineTo(x-ux*L-uy*L*.8,y-uy*L+ux*L*.8);c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=4;c.stroke();c.strokeStyle='rgba(87,83,78,.75)';c.lineWidth=1.5;c.stroke();};
  for(let e=0;e<M;e++){const v=EFLOW[e];if(!v||v===4||S.scen&&EPED[e]===1)continue;/* a street the scenario closes to cars has no direction to show */const x=EMX[e],y=EMY[e];if(x<X0||x>X1||y<Y0||y>Y1)continue;if(v===3&&V.s<2.4&&!PROTO_MAIN[e])continue;
    const a=E[2*e],b=E[2*e+1],x0=sx(NXY[2*a]),y0=sy(NXY[2*a+1]),x1=sx(NXY[2*b]),y1=sy(NXY[2*b+1]),l=Math.hypot(x1-x0,y1-y0);if(l<22)continue;
    const mx=(x0+x1)/2,my=(y0+y1)/2,k=Math.floor(mx/cell)+','+Math.floor(my/cell)+(v===3?'t':'');if(seen.has(k))continue;seen.add(k);
    let ux=(x1-x0)/l,uy=(y1-y0)/l;if(v===2){ux=-ux;uy=-uy;}
    if(v===3){const o=4.5;chev(mx-uy*o+ux*7,my+ux*o+uy*7,ux,uy,3.5);chev(mx+uy*o-ux*7,my-ux*o-uy*7,-ux,-uy,3.5);}else chev(mx+ux*3,my+uy*3,ux,uy,4.5);}
  c.restore();}
