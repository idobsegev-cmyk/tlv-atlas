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
function drawEntLink(c){const t=S.ent&&S.ent.t;if(t!=='bcand'&&t!=='xcand'&&t!=='nbcand'&&t!=='nwcand'||t==='xcand'&&S.arg)return;const k=(t==='bcand'?BCAND:t==='nbcand'?NBCAND:t==='nwcand'?NWCAND:XCAND)[S.ent.i];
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
  if(t==='xcand'){const k=XCAND[i];return['מעבר חצייה מוצע '+(i+1)+': '+protoDisp(k.sid),'היום: '+XC.near(i)+' הליכה כדי להגיע אל המדרכה שממול · לחצו לפרטים'];}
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
  return '<section>'+lbl('איפה חסר מעבר חצייה','ההליכה היום אל המדרכה שממול')+'<div class="srank">'+list.slice(0,5).map(o=>'<button data-xcand="'+o.i+'"><i class="rk" style="background:'+CAND_COL+'">'+(o.i+1)+'</i><span>'+esc(protoDisp(o.k.sid))+' <small>'+esc(XC.between(o.k))+'</small></span><b class="num">'+XC.near(o.i)+'</b></button>').join('')+'</div>'+
    how(scope+'. רחובות עמוסים שיש בהם 220 מ׳ ומעלה בין שני מקומות לחצות. בכל קטע כזה נבחרה הנקודה שחוסכת הכי הרבה הליכה, לפי מי שגרים בכל צד ומה שמחכה להם בצד השני, וכל נקודה נבדקה בתצלום האוויר העירוני.')+'</section>';}
function nbrSection(list,kind){const[L,scope]=inAreaList(list),bike=kind==='bike';if(!L.length)return '';
  return '<section>'+lbl(bike?'חיבורי שכונה לאופניים':'חיבורי שכונה להליכה','ציון: מקום, קלות, צורך')+'<div class="srank">'+L.slice(0,6).map(o=>'<button data-n'+(bike?'b':'wc')+'="'+o.i+'"><i class="rk rko" style="color:'+CAND_COL+';border-color:'+CAND_COL+'">'+(o.i+1)+'</i><span>'+esc(o.k.n)+' <small class="num">'+(bike?NB_KIND[o.k.kind]:NW_FIX[o.k.fix])+' · '+fmtM(o.k.len)+' · '+nice(o.k.gain)+' תושבים</small></span><b class="num" data-tip="ציון כולל. '+esc(axLine(o.k))+'. הצורך במשקל כפול">'+o.k.sc+'</b></button>').join('')+'</div>'+
    how(scope+'. '+(bike?'שלב נוסף בחוליות החסרות: רחובות בלי שביל שבהם שינוי יחבר תושבים לרשת או יחבר חלקים שלה. כל הצעה מקבלת ציון על מקום, קלות וצורך, והצורך שווה חצי מהציון. הערכה.':'רחובות שקטים בתוך השכונות, צמודים לסביבת הליכה, שציון ההליכה שלהם מתחת ל-80. אם ישתפרו הם יצטרפו לסביבה ויקרבו אליה הכי הרבה תושבים (400 מ׳ = מלא, 800 מ׳ = אין). צירים מאספים לא נכללים. הערכה.'))+'</section>';}
function bindInterventions(root){root.querySelectorAll('[data-bcand]').forEach(b=>b.onclick=()=>bikeCandCard(+b.dataset.bcand));root.querySelectorAll('[data-xcand]').forEach(b=>b.onclick=()=>crossCard(+b.dataset.xcand));
  root.querySelectorAll('[data-nb]').forEach(b=>b.onclick=()=>nbrCard('nbcand',+b.dataset.nb));root.querySelectorAll('[data-nwc]').forEach(b=>b.onclick=()=>nbrCard('nwcand',+b.dataset.nwc));}
function nbrCard(t,i){const bike=t==='nbcand',k=(bike?NBCAND:NWCAND)[i];if(!k)return;S.ent={t,i};bump();
  const fix=bike?NB_KIND[k.kind]:NW_FIX[k.fix],hood=HOODS[k.hood]?HOODS[k.hood].name:'';
  const owMap=bike&&/^contraflow/.test(k.kind)&&LB.osm&&LB.osm.owdir&&k.ed.some(e=>/[fb]/.test(LB.osm.owdir[e]||''))?' על המפה, החצים האפורים מראים את כיוון הנסיעה של המכוניות, והחצים בצבע ההצעה מראים את הכיוון שייפתח לאופניים.':'';
  const why=bike?(({contraflow:'הרחוב חד-סטרי ואין בו שביל אופניים. בין המכוניות החונות נשארים בו 3 מ׳ ומעלה, וזה מספיק כדי לפתוח אותו לרכיבה גם נגד כיוון הנסיעה: שלט "למעט אופניים" וסימון בכביש, בלי עבודות (התקן הבלגי, 1998).',contraflow_park:'הרחוב חד-סטרי, וחונים בו משני הצדדים, כך שנשארים פחות מ-2.6 מ׳. כדי לרכוב בו גם נגד כיוון הנסיעה, צריך לבטל חניה בצד אחד.',contraflow_check:'הרחוב חד-סטרי, והרוחב בין המכוניות החונות בו עוד לא נמדד. כשחונים בצד אחד נשארים בדרך כלל 4–5.5 מ׳, וזה מספיק לרכיבה נגד הכיוון. כשחונים משני הצדדים נשארים 2.4–3.5 מ׳, ואז צריך לבדוק בשטח.',contraflow_lane:'הרחוב חד-סטרי ויש בו תנועה רבה, ולכן ההצעה היא נתיב אופניים צבוע נגד כיוון הנסיעה. ברחוב עם אוטובוסים צריך 3.5 מ׳ לנתיב התנועה ועוד 1.75 מ׳ לנתיב האופניים.',contraflow_lane_park:'הרחוב חד-סטרי ועמוס. נתיב אופניים נגד כיוון הנסיעה נכנס רק אם מבטלים חניה בצד אחד.',lane:'רחוב בינוני דו-סטרי: נתיבי אופניים צבועים בשני הכיוונים.',protected:'כביש ראשי דו-סטרי: שביל מוגן לוקח נתיב תנועה או חניה.'})[k.kind]||'')+owMap:'רחוב שקט שצמוד לסביבת הליכה, וציון ההליכה בו '+k.walk+'. אם יתוקן הוא יצטרף לסביבה. הרכיב החלש ביותר שאפשר לתקן ברחוב עצמו: '+fix+'.'+(k.nsrc?' הרעש ברחוב מגיע מ'+esc(k.nsrc)+', ולכן האטה ברחוב עצמו לא תוריד אותו.':'');
  showCard(head(k.n,(bike?'חיבור שכונה לאופניים':'חיבור שכונה להליכה')+(hood?' · '+esc(hood):''))+FIX.lead((bike?'nb-':'nw-')+i)+PCL.html(t+i,PCL.hoodLink(k,{bike,fix,why,rank:i+1,of:(bike?NBCAND:NWCAND).length}))+
    '<section class="foot">'+src('השיטה: בעמוד השיטה שמתחת למפה. אוכלוסייה: אומדן עירוני לכל כתובת. רוחב וחניה: תצלום האוויר העירוני 2023, נמדד ידנית. הכול הערכה, לא תכנון מפורט.')+'</section>',p=>PCL.bind(p));
  fitEdges(k.ed,250);}

function fitEdges(ed,pad){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const e of ed){x0=Math.min(x0,EMX[e]);x1=Math.max(x1,EMX[e]);y0=Math.min(y0,EMY[e]);y1=Math.max(y1,EMY[e]);}const t=fitBB([x0-pad,y0-pad,x1+pad,y1+pad],40);flyTo(t.cx,t.cy,Math.min(t.s,1.6));}
function bikeCandCard(i){const k=BCAND[i];S.ent={t:'bcand',i};bump();
  showCard(head(k.n==='הולכי רגל'?'השלמת שביל במעבר להולכי רגל':'השלמת השביל ב'+k.n,'חוליה חסרה '+(i+1)+' בדירוג העירוני',CAND_COL)+FIX.lead('k-'+i)+PCL.html('bc'+i,PCL.link(k))+
    
    '<section class="foot">'+src('שכבת שבילי האופניים של עיריית תל אביב-יפו; רשת הרחובות העירונית; אוכלוסייה: אומדן עירוני. אורך ההשלמה: הדרך הקצרה ברשת הרחובות בין שני מקטעי שביל נפרדים. שביל שיתחבר: המקטע הקטן מבין השניים, ועוד ההשלמה עצמה.')+'</section>',p=>PCL.bind(p));
  fitEdges(k.ed,250);}
function crossCard(i){XC.card(i);}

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
/* a proposal on a street where a line is being built says so: the street is planned anew anyway, and that is the time to put it in */
function lrtNote(ed){if(S.future||!ed||!ed.length)return '';const L={};let b=0;for(const e of ed){b+=EW[e];const q=onWorks(EMX[e],EMY[e],6);if(q)L[q.l]=(L[q.l]||0)+EW[e];}const l=Object.keys(L).sort((p,q)=>L[q]-L[p])[0];
  return l&&L[l]/b>=.4?'<p class="fx-lrt"><b>הקו ה'+esc(l)+' נבנה כאן.</b> הרחוב ממילא מתוכנן מחדש, וזה הזמן להכניס את ההצעה לתוכנית שלו.</p>':'';}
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
