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
