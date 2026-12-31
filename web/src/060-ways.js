/* ways: begin */
/* ---------- the ways that are not streets (pipeline/paths_v32.py and, for footpaths in parks, paths_osm_v43.py; conn.json `ways`): bicycle paths that run on their own, footbridges, underpasses, footpaths.
   Drawn in every map view: a quiet grey line, and green when the lens is walking or cycling. Long dashes for a bicycle path, dots for a way on foot,
   and a bridge keeps its two sides. They have no score, so they never take a colour of the score. k: 1 bicycle path, 2 footbridge, 3 footbridge
   with a path, 4 underpass, 5 footpath, 6 underpass with a path ---------- */
const WAYS=(()=>{const D_=J('d-conn').ways;if(!D_)return null;const L=polys(D_),n=L.n,bb=new Float32Array(4*n);for(let i=0;i<n;i++){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let k=L.st[i];k<L.st[i+1];k+=2){a=Math.min(a,L.xy[k]);c=Math.max(c,L.xy[k]);b=Math.min(b,L.xy[k+1]);d=Math.max(d,L.xy[k+1]);}bb.set([a,b,c,d],4*i);}
  const foot=k=>k===2||k===4||k===5,bridge=k=>k===2||k===3,under=k=>k===4||k===6,rides=k=>k===1||k===3||k===6;
  const osm=i=>!!(D_.osm&&D_.osm[i]),CSRC=D_.src.split('; ')[0];
  const NM=['','שביל אופניים','גשר להולכי רגל','גשר להולכי רגל ולאופניים','מעבר תת-קרקעי להולכי רגל','שביל להולכי רגל','מעבר תת-קרקעי להולכי רגל ולאופניים'];
  /* how strongly way i speaks now: 0 not drawn, 1 quiet, 2 strong */
  const role=()=>connWalk()?'walk':connBike()?'bike':'';
  function level(i,r){const k=D_.k[i],ch=D_.ch[i],z=V.s,on=r==='walk'||r==='bike'&&rides(k);
    if(z<0.17&&ch<(on?700:1500)||z<0.42&&z>=0.17&&ch<(on?60:150))return 0;return on&&!(r==='walk'&&k===1&&z<0.17)?2:1;}
  const path=(c,i)=>{const a=L.st[i];c.moveTo(sx(L.xy[a]),sy(L.xy[a+1]));for(let k=a+2;k<L.st[i+1];k+=2)c.lineTo(sx(L.xy[k]),sy(L.xy[k+1]));};
  const lanes=()=>S.mode==='bike'&&!S.bscore&&!netOn()&&V.s>=LANE_S;
  let lgK='';/* a row of the legend can come and go with the zoom */
  function draw(c){const LV_=lanes(),r=role(),lk=r+(V.s>=0.42)+LV_;if(lk!==lgK){lgK=lk;setTimeout(updateLegend,0);}const[X0,Y0,X1,Y1]=viewRect(30/V.s),G=new Map();
    for(let i=0;i<n;i++){if(bb[4*i+2]<X0||bb[4*i]>X1||bb[4*i+3]<Y0||bb[4*i+1]>Y1)continue;const lv=level(i,r);if(!lv||LV_&&D_.k[i]===1||PATHMAP&&PATHMAP.covered(i))continue;const k=D_.k[i],q=lv*10+(bridge(k)?2:under(k)?3:foot(k)?1:0);let a=G.get(q);if(!a)G.set(q,a=[]);a.push(i);}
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
    if(best<0||nearestEdgeAt(x,y,Math.max(0.5,bd))>=0)return null;return PATHS&&PATHS.of(best)>=0?{t:'path',i:PATHS.of(best)}:{t:'way',i:best};}
  const name=i=>D_.n[i]||NM[D_.k[i]]+(D_.g[i]?' · '+D_.g[i]:'');
  const facts=i=>[D_.n[i]?NM[D_.k[i]]:'',nice(D_.len[i])+' מ׳',rides(D_.k[i])?['כיוון אחד','דו-כיווני',''][D_.two[i]]:'',D_.w[i]?'רוחב '+(D_.w[i]/10)+' מ׳':'',D_.y[i]?'נבנה ב-'+D_.y[i]:''].filter(Boolean);
  const label=i=>[name(i),facts(i).join(' · ')+' · לחצו לפרטים'];
  /* what a bridge or an underpass saves: the walk between its two ends along the streets, and over it. The street network does not have it */
  function saves(i){const k=D_.k[i];if(!bridge(k)&&!under(k))return null;const[a,b]=ends(i),p=nearestNode(a[0],a[1],120),q=nearestNode(b[0],b[1],120);if(!p||!q||p.n===q.n)return null;const d=dijkstra([p.n],[0],4000)[q.n],w=D_.len[i]+p.d+q.d,net=d<4000?d:Infinity;return net>w+100?{net,way:w}:null;}
  /* what an end of the way leads to: a station, a known place or a garden, else the street it meets */
  function endOf(q){const[x,y]=q;let b=null,bd=1e9;const t=(d,o)=>{if(d<bd){bd=d;b=o;}},st=P.rail_future;
    for(let j=0;j<st.n.length;j++){const d=Math.hypot(st.xy[2*j]-x,st.xy[2*j+1]-y);if(d<130)t(d*.45,{n:'תחנת '+st.n[j].split(' · ').pop(),go:()=>stationCard(j)});}
    DEST.forEach((o,j)=>{const d=Math.hypot(o.x-x,o.y-y);if(d<130)t(d*.6,{n:o.n,go:()=>destCard(j)});});
    GARDENS.forEach((g,j)=>{const d=Math.max(0,Math.hypot(g.x-x,g.y-y)-Math.sqrt(g.a||0)*.55);if(d<30&&g.n&&g.n!=='סימטת')t(24+d,{n:(/^(גן|גינת|פארק|חורשת|שדרת|כיכר)/.test(g.n)?'':g.t&&/פארק/.test(g.t)?'פארק ':'גן ')+g.n,in:1,go:()=>gardenCard(j)});});
    const e=nearestEdgeAt(x,y,60);if(e>=0&&goodName(SNAMES[ES[e]])&&!/רגלי בלבד/.test(SNAMES[ES[e]]))t(30+Math.hypot(EMX[e]-x,EMY[e]-y)*.5,{n:roadN(ES[e]),sid:ES[e],go:()=>openStreetAt(e)});return b;}
  const roadN=sid=>{const n=protoDisp(sid).replace(/ \([^)]*\)$/,'');return(/^(שדרות|דרך|כיכר|ככר|סמטת|סמטה|שביל|הטיילת|גשר|נתיב|מעלה|משעול|פארק)/.test(n)?'':'רחוב ')+n;};
  /* the busiest street the way passes over or under, and the river */
  function crosses(i){let v=0,s=-1;for(let k=L.st[i];k<L.st[i+1]-2;k+=2){const ax=L.xy[k],ay=L.xy[k+1],bx=L.xy[k+2],by=L.xy[k+3],x0=Math.min(ax,bx)-40,x1=Math.max(ax,bx)+40,y0=Math.min(ay,by)-40,y1=Math.max(ay,by)+40;
      for(let e=0;e<M;e++){if(EMX[e]<x0||EMX[e]>x1||EMY[e]<y0||EMY[e]>y1||EPED[e]===1&&!LINEP.has(SNAMES[ES[e]])||!goodName(SNAMES[ES[e]]))continue;const a=E[2*e],b=E[2*e+1],cx=NXY[2*a],cy=NXY[2*a+1],dx=NXY[2*b],dy=NXY[2*b+1],o=(px,py,qx,qy,rx,ry)=>(qx-px)*(ry-py)-(qy-py)*(rx-px);
        if(o(ax,ay,bx,by,cx,cy)*o(ax,ay,bx,by,dx,dy)<0&&o(cx,cy,dx,dy,ax,ay)*o(cx,cy,dx,dy,bx,by)<0&&(EVEH[e]>v||s<0)){v=EVEH[e];s=ES[e];}}}
    const m=mid(i),wet=BL.water&&(()=>{for(let k=0;k<BL.water.n;k++)if(inRing(BL.water.xy.subarray(BL.water.st[k],BL.water.st[k+1]),m[0],m[1]))return true;return false;})();return{sid:s,river:wet&&m[1]>900&&m[0]<4500};}
  const overPark=i=>{const c=crosses(i);return c.sid>=0&&LINEP.has(SNAMES[c.sid]);};
  /* what the way is, in a sentence or two: what it joins and what it passes. It serves whoever goes through, so nothing about who lives by it */
  function about(i){const k=D_.k[i],[p,q]=ends(i),c=bridge(k)||under(k)?crosses(i):{sid:-1},ln_=c.sid>=0&&LINEP.has(SNAMES[c.sid]),a=ln_?null:endOf(p),b=ln_?null:endOf(q),lk=o=>ML(o.n,{go:o.go});if(D_.n[i]==='גשר עזריאלי – תחנת השלום'){const st=[a,b].find(o=>o&&/^תחנת/.test(o.n));return mlHTML('גשר בין מגדלי עזריאלי ל'+(st?ML('תחנת רכבת השלום',{go:st.go}):'תחנת רכבת השלום')+'.');}
    const two=a&&b&&a.n!==b.n&&a.n.replace(/^(גן|פארק|רחוב) /,'')!==b.n.replace(/^(גן|פארק|רחוב) /,''),one=a||b,over=c.river?'מעל הירקון':c.sid>=0&&![a,b].some(o=>o&&o.sid===c.sid)?(under(k)?'מתחת ל':'מעל ')+ML(roadN(c.sid),{ed:streetEdges(c.sid)}):'';
    return mlHTML((two?(under(k)?'מעבר מתחת לאדמה':bridge(k)?'גשר':'שביל')+' בין '+lk(a)+' ל'+lk(b):NM[k]+(one?(one.in?' ב':' ליד ')+lk(one):''))+(over?(ln_?' ':', ')+over:'')+'.');}
  function card(i){if(!(i>=0&&i<n))return;if(PATHS&&PATHS.of(i)>=0)return PATHS.card(PATHS.of(i));const p=mid(i),x=p[0],y=p[1],E_=ends(i),sd=E_.map(e=>nearestNode(e[0],e[1],400)).filter(Boolean),sv=saves(i),k=D_.k[i];S.ent={t:'way',i};bump();
    const T_=[[nice(D_.len[i])+' מ׳','אורך']];if(sv)T_.push([sv.net===Infinity?'4 ק״מ ומעלה':nice(sv.net)+' מ׳','אותה הליכה ברחובות, בלי '+(under(k)?'המעבר':'הגשר')]);if(D_.w[i])T_.push([D_.w[i]/10+' מ׳','רוחב השביל']);if(D_.y[i])T_.push([String(D_.y[i]),'שנת הבנייה']);
    const foot_='<section class="foot">'+svLink(x,y)+src(osm(i)?'מקור: OpenStreetMap, מפה שהגולשים בה מעדכנים, 23.12.2026. לעירייה אין שכבה של שבילי הליכה בפארקים. לשביל אין ציון, והדרכים שהאתר מציע לתחנות ולמקומות לא עוברות בו, כי המפה לא אומרת אם יש בקצה שלו גדר או שער.':'מקור: '+CSRC+'. '+(rides(k)?'':'השכבות לא אומרות אם מותר לרכוב כאן. ')+'לדרכים שאינן רחובות אין ציון באתר. הדרכים וזמני ההליכה בכרטיסי התחנות והמקומות עוברים גם בהן, ונתוני השכונות והציונים עוד לא.')+'</section>',hd=head(name(i),D_.n[i]?NM[k]:'דרך שאינה רחוב');
    const ab=about(i),lead=ab.replace(/<[^>]*>/g,'').replace(/\.$/,'')===name(i)?'':'<section><p class="pl-lead">'+ab+'</p></section>',dist=sd.length?dijkstra(sd.map(o=>o.n),sd.map(o=>o.d),1600):null;
    if(isMobile()){const t=fitBB([bb[4*i]-90,bb[4*i+1]-90,bb[4*i+2]+90,bb[4*i+3]+90],24);flyTo(t.cx,t.cy,Math.min(t.s,Math.max(V.s,0.6)),450);}
    showCard(hd+lead+'<section>'+tiles(T_.slice(0,3))+'</section>'+(bridge(k)||under(k)?'<section>'+sitePlan(x,y,name(i),'#2f7d4f')+'</section>':'')+PCL.html('way'+i+':'+YK(),PCL.way(i,{x,y,sv,dist,near:dist?stationsWithin(dist,6,null):[]}))+foot_,q=>PCL.bind(q));}
  /* the way that is pointed at, and the one whose card is open */
  function mark(c,i,on){c.save();c.lineCap='round';c.lineJoin='round';c.beginPath();path(c,i);if(S.scen){c.strokeStyle='#fff';c.lineWidth=Math.max(7,V.s*9);c.stroke();c.strokeStyle='#2f7d4f';c.lineWidth=Math.max(3,V.s*5);c.stroke();}else if(on){c.strokeStyle='#57534e';c.lineWidth=Math.max(7,V.s*9);c.stroke();c.strokeStyle='#fff';c.lineWidth=Math.max(3,V.s*5);c.stroke();}else{c.strokeStyle='rgba(87,83,78,.6)';c.lineWidth=Math.max(4,V.s*7);c.stroke();}c.restore();}
  function legend(){if(S.origin)return '';const r=role(),col=r?'#2f7d4f':'#8b8f7f',row=(cl,t,cc)=>'<span><i class="ln'+cl+'" style="border-color:'+(cc||col)+';border-top-width:2px"></i>'+t+'</span>';
    return '<div class="lg-k lg-w2" data-tip="'+esc('שבילים, גשרים ומעברים בלי מכוניות, בצבע הציון שלהם, כמו רחוב. מקרוב יש באמצע תפר לבן. קטעים קצרים שלא מתחברים לשביל עם ציון נשארים אפורים. מקור: '+CSRC+'. שבילי ההליכה בפארקים ובטיילת: OpenStreetMap, מפה שהגולשים בה מעדכנים.')+'">'+(PATHMAP?'<span><i class="ln pth" style="background:linear-gradient(90deg,'+[0.15,0.45,0.65,0.9].map(colRG).join(',')+')!important"></i>שביל בלי מכוניות, צבוע לפי ציון</span>':'')+row(' dot','קטע קצר ובודד, בלי ציון','#8b8f7f')+(r==='bike'&&S.mode==='score'&&V.s>=0.42?'<span><i class="ln wb"></i>רחוב עם שביל אופניים</span>':'')+'</div>';}
  /* cycling lens, close up: a street that has a bicycle path carries it as a white dashed line */
  function onStreets(c,lw){if(role()!=='bike'||S.mode!=='score'||V.s<0.42)return;c.save();c.lineCap='butt';c.setLineDash([5,4]);strokeEdges(c,e=>EBK[e]>0,'rgba(255,255,255,.95)',Math.max(1.1,lw*0.32));c.restore();}
  return{n,osm,overPark,CSRC,draw,labels,useCtx,hit,label,card,about,bridge,under,mark,legend,onStreets,mid,ends,saves,name,L,D:D_,level,role};})();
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
