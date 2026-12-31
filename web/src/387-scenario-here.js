/* scenario here: begin */
/* in "עם כל ההצעות" every card says first what changes in its place (the owner's rule): the same template and the same general words, and one block near the
   top with the changes that touch it, the scores before and after, what they connect, for and against, and an example. New walking and cycling links and new
   parks (contract v2) get a card of their own, opened from the map and from the lists. Nothing here shows in the today view */
(()=>{
  const card_=document.getElementById('card');
  const EXEC={paint:'צבע ושילוט',curb:'עבודה באבן השפה',build:'דורש בנייה'};
  SCN.execText=c=>EXEC[c.exec]||'';
  const D=()=>SCN.data,list_=k=>(D()&&D()[k])||[];
  const altDef=()=>D()&&D().alternatives&&D().alternatives[SCN.alt];
  const altName=()=>{const a=altDef();return a?'חלופה '+a.label:'אומדן';};
  /* the new links and parks of the alternative on the screen; an index always points into the whole list, so an address holds across alternatives */
  const inAlt=(o,ids)=>{const a=altDef();return a&&a[ids]?a[ids].includes(o.id):!o.alts||o.alts.includes(SCN.alt);};
  const links=()=>list_('new_links').map((o,i)=>({k:'nlink',i,o})).filter(q=>inAlt(q.o,'link_ids')&&q.o.pts&&q.o.pts.length>1);
  const parks=()=>list_('new_parks').map((o,i)=>({k:'npark',i,o})).filter(q=>inAlt(q.o,'park_ids')&&q.o.polygon&&q.o.polygon.length>2);
  const ptsOf=q=>q.k==='nlink'?q.o.pts:q.o.polygon;
  const lenOf=o=>o.len||0;

  /* ---------- labels and rows ---------- */
  const tags=o=>[o.bridge?'דורש בנייה: גשר':EXEC[o.exec],o.ownership==='הבעלות לא אומתה'?o.ownership:''].filter(Boolean);
  const gain=v=>(v>0?'+':'')+(Math.abs(v)<0.05?'0':v.toFixed(1));
  const effLine=e=>e?[['ציון',e.score],['הליכה',e.walk],['אופניים',e.bike],['תח״צ',e.transit]].filter(([,v])=>v!=null&&Math.abs(v)>=0.05).map(([l,v])=>l+' '+LRI(gain(v))).join(' · '):'';
  const hoodName=i=>i!=null&&HOODS[i]?HOODS[i].name:'';
  function row(q){const o=q.o,where=[o.street,hoodName(o.hood)].filter(Boolean).map(esc).join(' · '),t=tags(o),ef=effLine(o.eff);
    return '<button type="button" class="sc-it" '+(q.k==='c'?'data-sc="'+esc(o.id)+'"':'data-new="'+q.k+'.'+q.i+'"')+'><b>'+esc(o.title)+'</b><span>'+where+(lenOf(o)>=20?(where?' · ':'')+fmtM(lenOf(o)):o.area_m2?(where?' · ':'')+nice(o.area_m2)+' מ״ר':'')+'</span>'+
      (ef?'<span class="sc-ef num">'+ef+'</span>':o.why?'<span class="sc-no">'+esc(o.why)+'</span>':'')+(t.length?'<span class="sc-no">'+t.map(esc).join(' · ')+'</span>':'')+'</button>';}
  SCN.newRows=cat=>(cat==='new_park'?parks():links().filter(q=>q.o.cat===cat)).map(row).join('')||'<p class="note">אין בחלופה הזאת.</p>';

  /* ---------- for and against, what connects, an example ---------- */
  const uniq=L=>[...new Set(L.filter(Boolean))];
  const ul=(t,L)=>L.length?'<p class="sc-h">'+t+'</p><ul class="sc-ul">'+L.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ul>':'';
  function reach(n){if(!n||!n.before||!n.after)return '';const by={walk:'ברגל',bike:'באופניים',bus:'באוטובוס'}[n.by]||'',o=[];
    const one=(k,l,unit)=>{const a=n.before[k],b=n.after[k];if(a!=null&&b!=null&&Math.round(a)!==Math.round(b))o.push(l+': '+nice(a)+unit+' היום, '+nice(b)+unit+' אחרי');};
    one('residents','תושבים','');one('jobs_m2','שטח עסקים רשום (קירוב למקומות עבודה)',' מ״ר');
    return o.length?'<p class="note">בתוך 15 דקות '+by+' · '+o.join(' · ')+'</p>':'';}
  function example(L){const E_=D().examples||{};for(const q of L){const x=q.o.example&&E_[q.o.example];if(x)return '<p class="sc-h">דוגמה מהעולם או מהעיר</p><p class="note">'+esc(x.text)+(/^https?:\/\//.test(x.url||'')?' <a href="'+esc(x.url)+'" target="_blank" rel="noopener">'+esc(x.title||'מקור')+'</a>':'')+'</p>';}return '';}
  const netPart=(L,max)=>{const N=L.map(q=>q.o.net).filter(Boolean);if(!N.length)return '';const top=N.slice(0,3);
    return ul('מה זה מחבר',uniq(top.map(n=>n.joins)))+reach(N[0])+ul('בעד',uniq(top.flatMap(n=>n.pros||[])).slice(0,max))+ul('נגד',uniq(top.flatMap(n=>n.cons||[])).slice(0,max));};

  /* ---------- what a card is about, and what touches it ---------- */
  const R={station:300,stop:150,dest:300,place:200,garden:200,art:150,point:300,apark:200,play:150,beach:300,toilet:100,lot:150,ahz:150,constr:150,permits:150,taba:200,afford:150,xcand:100,way:80};
  function subject(){const n=S.ent;if(!n)return null;const t=n.t,i=n.i;
    if(t==='road')return S.prof?{ed:Array.from(S.prof.edges),street:S.prof.name,word:'ברחוב'}:null;
    if(t==='seg')return{ed:[n.e],word:'בקטע'};
    let p=null;
    if(t==='station')p=[P.rail_future.xy[2*i],P.rail_future.xy[2*i+1],'ליד התחנה'];
    else if(t==='stop')p=[BUSSTOPS.xy[2*i],BUSSTOPS.xy[2*i+1],'ליד התחנה'];
    else if(t==='point'&&S.origin)p=[S.origin.x,S.origin.y,'ליד הנקודה'];
    else if(t==='way'){const m=WAYS.mid(i);p=[m[0],m[1],'ליד השביל'];}
    else{const o={dest:()=>DEST[i],place:()=>PLACES[i],garden:()=>GARDENS[i],art:()=>ARTW[i],apark:()=>ACC.parks[i],play:()=>ACC.play[i],beach:()=>ACC.beaches[i],toilet:()=>ACC.toilets[i],lot:()=>LOTS[i],ahz:()=>AHZ[i],constr:()=>CONSTR[i],xcand:()=>XCAND[i],afford:()=>AFF[i]}[t];
      const q=o&&o();if(q&&q.x!=null)p=[q.x,q.y,'ליד המקום'];}
    if(p){const[x,y,word]=p,r=R[t]||200,ed=[];for(let e=0;e<M;e++)if(Math.abs(EMX[e]-x)<r&&Math.abs(EMY[e]-y)<r&&Math.hypot(EMX[e]-x,EMY[e]-y)<r)ed.push(e);return{ed,x,y,r,word};}
    const L={bnet:()=>netList('bike')[i],bnw:()=>nwList('bike')[i],wnw:()=>nwList('walk')[i],gate:()=>GATES[i],gchain:()=>GCH[gateKindOn()||'walk'][i],cand:()=>CAND[i],bcand:()=>BCAND[i],nbcand:()=>NBCAND[i],nwcand:()=>NWCAND[i]}[t];
    const q=L&&L();return q&&q.ed&&q.ed.length?{ed:Array.from(q.ed),word:'כאן'}:null;}
  /* a new link or park touches a place when one of its points is within 60 m of the place's streets, or within its radius */
  function near(q,sb){const P_=ptsOf(q);if(sb.x!=null)for(let k=0;k<P_.length;k++){const[x,y]=P_[k],a=P_[Math.max(0,k-1)];if(segDistW(sb.x,sb.y,a[0],a[1],x,y)<sb.r)return true;}
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y] of P_){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}
    return sb.ed.some(e=>{const x=EMX[e],y=EMY[e];if(x<x0-80||x>x1+80||y<y0-80||y>y1+80)return false;const a=E[2*e],b=E[2*e+1];return P_.some(([px,py])=>segDistW(px,py,NXY[2*a],NXY[2*a+1],NXY[2*b],NXY[2*b+1])<60);});}
  const rank=q=>q.o.eff?Math.abs(q.o.eff.score)*Math.max(100,lenOf(q.o)):0;
  function touching(sb){const set=new Set(sb.ed),L=SCN.changes().filter(c=>sb.hood!=null?c.hood===sb.hood:c.ea.some(e=>set.has(e))).map(o=>({k:'c',o}));
    const nw=[...links(),...parks()].filter(q=>sb.hood!=null?q.o.hood===sb.hood:near(q,sb));
    /* the new connections first: they change the network around the place */
    return[...nw.sort((a,b)=>rank(b)-rank(a)),...L.sort((a,b)=>rank(b)-rank(a))];}

  /* ---------- the block ---------- */
  const score100=v=>Math.round(v*100);
  function numbers(ed){if(!ed.length)return '';const t=[['walk','הליכה'],['bike','אופניים'],['transit','תח״צ']].map(([k,l])=>{const a=meanN(ed,e=>LST[k][e]),b=meanN(ed,e=>LS[k][e]);return a===a&&b===b?[score100(b)+dlt(b,a),l,'ממוצע לפי אורך הרחובות כאן. היום: '+score100(a)]:null;});
    return tiles(t);}
  const head_=ed=>{if(!ed.length)return '';const a=meanN(ed,e=>LST.score[e]),b=meanN(ed,e=>LS.score[e]);return a===a&&b===b?CHG.headline(score100(a),score100(b),'ציון הרחובות כאן'):'';};
  function block(sb,L){const lab=lbl('מה משתנה '+(sb.word||'כאן'),altName());
    if(!L.length)return '<section class="sc-here sc-x">'+lab+'<p class="pf-none">ההצעות לא משנות כאן דבר; המספרים והתיאור בכרטיס הם של היום.</p></section>';
    const first=L.slice(0,3),rest=L.slice(3,43);
    return '<section class="sc-here sc-x">'+lab+head_(sb.ed)+numbers(sb.ed)+'<div>'+first.map(row).join('')+'</div>'+
      (rest.length?'<details class="fold"><summary><span>עוד שינויים כאן</span><b class="num">'+fmt.format(L.length-3)+'</b></summary><div>'+rest.map(row).join('')+(L.length>43?'<p class="note">ועוד '+fmt.format(L.length-43)+' ברשימת כל השינויים בעיר.</p>':'')+'</div></details>':'')+
      netPart(L,3)+example(L)+'<button type="button" class="ax-f" data-sc-show>להראות על המפה</button><button type="button" class="ax-f" data-scn-all>כל השינויים בעיר</button></section>';}

  /* ---------- a sentence of the card that speaks of today and is no longer true after ---------- */
  const STALE=[['bike',/(אין|בלי)[^.]{0,30}שביל(?![^.]{0,12}הליכה)|שביל האופניים הקרוב/],['cross',/אין מעבר חצייה|בלי מעבר/],['green',/גינה הקרובה|אין (כאן )?(גינה|פארק)/],['walk',/אין[^.]{0,20}(שביל הליכה|מדרכה)/]];
  const kindsOf=L=>{const k=new Set();for(const q of L){const c=q.o.cat;if(q.k==='nlink'){k.add(q.o.kind==='bike'?'bike':'walk');k.add('walk');}else if(q.k==='npark')k.add('green');else if(c==='bike_path'||c==='new_bike'||c==='contraflow')k.add('bike');else if(c==='crossing')k.add('cross');else if(c==='pedestrian_street'||c==='sidewalk')k.add('walk');}return k;};
  function mark(root,L){const k=kindsOf(L),T=STALE.filter(([q])=>k.has(q));if(!T.length)return;
    for(const el of root.querySelectorAll('p,li,h4,.note,.sub')){if(el.closest('.sc-x,.sct,.sc-it,details.srcs')||el.querySelector('p,li,h4,.sc-was'))continue;
      if(T.some(([,re])=>re.test(el.textContent))){const e=document.createElement('em');e.className='sc-was';e.textContent=' (כך היום; ההצעות משנות זאת)';el.appendChild(e);}}}

  let here=null;/* what the block on the screen is about, for "show on the map" */
  function decorate(){const n=S.ent;if(!S.scen||!n||n.t==='scn'||n.t==='nlink'||n.t==='npark'||card_.querySelector(':scope>.sc-x'))return;const ch=card_.querySelector(':scope>.ch');if(!ch)return;
    let sb,L,html;
    try{if(n.t==='fix'){const f=FIXES[n.i];if(!f)return;const c=SCN.byId(f.id);L=c?[{k:'c',o:c}]:[];sb={ed:c?Array.from(c.ea):[],x:c?c.x:f.x,y:c?c.y:f.y,r:100};
        const e=c&&c.eff,why=c&&!c.eff&&c.why,t=c?tags(c):[];
        html='<section class="sc-here sc-x">'+lbl('בתמונה של כל ההצעות',altName())+(!c?'<p class="pf-none">ההצעה הזאת לא נכללת ב'+altName()+', והמספרים כאן לא כוללים אותה.</p>':(e?'<p class="sc-score">לבדה, על העיר של היום: <b class="num">'+(effLine(e)||'פחות מ-0.05 נקודה')+'</b></p>':'<p class="sc-no">ההשפעה לא מחושבת: '+esc(why||'')+'</p>')+(sb.ed.length?head_(sb.ed)+numbers(sb.ed):'')+(t.length?'<p class="sc-no">'+t.map(esc).join(' · ')+'</p>':'')+(c.note?'<p class="sc-no">'+esc(c.note)+'</p>':'')+netPart(L,4)+example(L)+'<button type="button" class="ax-f" data-sc-show>להראות על המפה</button>')+'</section>';}
      else{sb=subject();if(!sb)return;L=touching(sb);html=block(sb,L);if(n.t==='road'&&card_.querySelector(':scope>.sct'))html=html.replace(head_(sb.ed),'');}}catch(e){console.error(e);return;}
    here={sb,L};const w=document.createElement('div');w.innerHTML=html;const el=w.firstChild;
    /* after the head and the card's first part (its drawing or its scores), so the place is introduced first */
    let at=card_.querySelector(':scope>.sct')||ch;const nx=at.nextElementSibling;if(nx&&nx.matches('.illthumb,.tflex,.sc-lead,section:not(.foot):not(.pf-fix)'))at=nx;at.after(el);
    if(L.length)mark(card_,L);}
  new MutationObserver(()=>decorate()).observe(card_,{childList:true});

  /* a street's card has its list in the block: the older list of the same changes is left empty */
  SCN.streetList=()=>'<section class="pf-fix" hidden></section>';
  /* the neighbourhood: the block moves to the top of its panel */
  SCN.hoodSection=(el,h)=>{const ed=[];for(let e=0;e<M;e++)if(EHOOD[e]===h)ed.push(e);const sb={ed,hood:h,word:'בשכונה'},L=touching(sb);here={sb,L};el.innerHTML=block(sb,L);
    const mb=el.parentElement,first=mb&&mb.firstElementChild;if(first&&first!==el)first.after(el);if(L.length)mark(mb,L);};

  /* ---------- on the map ---------- */
  function fit(pts,pad){let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const[x,y] of pts){x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y);}const t=fitBB([x0-pad,y0-pad,x1+pad,y1+pad],24);flyTo(t.cx,t.cy,Math.min(t.s,3),450);dirty=true;}
  let sel=null;
  function drawNew(c){const far=V.s<0.16,hot=S.ent&&(S.ent.t==='nlink'||S.ent.t==='npark')?S.ent:null,green=colRG(.92);c.save();c.lineCap='round';c.lineJoin='round';
    const path=P_=>{c.beginPath();P_.forEach(([x,y],k)=>k?c.lineTo(sx(x),sy(y)):c.moveTo(sx(x),sy(y)));};
    for(const q of parks().filter(q=>hot&&hot.t==='npark'&&hot.i===q.i)){path(q.o.polygon);c.closePath();const on=hot&&hot.t==='npark'&&hot.i===q.i;c.fillStyle='rgba(47,125,79,.45)';c.fill();c.strokeStyle='#2f7d4f';c.lineWidth=on?3.5:1.2;c.stroke();}
    for(const q of links().filter(q=>hot&&hot.t==='nlink'&&hot.i===q.i)){const on=hot&&hot.t==='nlink'&&hot.i===q.i,w=far?1.6:on?6:3.5;path(q.o.pts);c.strokeStyle='#fff';c.lineWidth=w+(far?1.5:3);c.stroke();c.strokeStyle=green;c.lineWidth=w;if(q.o.bridge)c.setLineDash([w*2,w*1.6]);c.stroke();c.setLineDash([]);}
    c.restore();}
  SCN.drawNew=drawNew;
  function hitNew(x,y){if(!S.scen)return null;const tol=Math.max(9/V.s,6);let best=null,bd=tol;
    for(const q of links()){const P_=q.o.pts;for(let k=1;k<P_.length;k++){const d=segDistW(x,y,P_[k-1][0],P_[k-1][1],P_[k][0],P_[k][1]);if(d<bd){bd=d;best={t:'nlink',i:q.i};}}}
    if(best)return best;for(const q of parks())if(inRing(Float32Array.from(q.o.polygon.flat()),x,y))return{t:'npark',i:q.i};return null;}
  SCN.hitNew=hitNew;
  SCN.newTip=(t,i)=>{const o=list_(t==='nlink'?'new_links':'new_parks')[i];return o?[o.title,o.what]:null;};

  /* ---------- the card of a new link or park ---------- */
  function newCard(t,i){const o=list_(t==='nlink'?'new_links':'new_parks')[i];if(!o||!S.scen){S.ent=null;return;}const q={k:t,i,o};S.ent={t,i};bump();
    const e=o.eff||{},kind=t==='npark'?'פארק או גינה חדשים':o.bridge?'גשר חדש להולכים'+(o.kind==='bike'?' ולאופניים':''):o.kind==='bike'?'שביל חדש להולכים ולאופניים':'שביל הליכה חדש';
    const tl=[t==='nlink'?[fmtM(o.len),'אורך']:[nice(o.area_m2)+' מ״ר','שטח']];if(o.parking_spaces)tl.push([nice(o.parking_spaces),'מקומות חניה פחות']);
    for(const[k,l] of [['walk','הליכה'],['bike','אופניים'],['score','ציון']])if(e[k]!=null&&Math.abs(e[k])>=0.05)tl.push([LRI(gain(e[k])),l,'נקודות, כשההצעה נעשית לבדה על העיר של היום, ברחובות שהיא משפיעה עליהם']);
    const cn=o.connects,ck=o.checks||{},tg=tags(o);
    const altsIn=(o.alts||[]).map(a=>D().alternatives&&D().alternatives[a]&&D().alternatives[a].label).filter(Boolean);
    showCard(head(o.title,kind+(hoodName(o.hood)?' · '+esc(hoodName(o.hood)):''))+
      '<section><p class="pl-lead">'+esc(o.what||'')+'</p>'+(tg.length?'<p class="sc-no"><b>'+tg.map(esc).join(' · ')+'</b></p>':'')+(inAlt(o,t==='nlink'?'link_ids':'park_ids')?'':'<p class="pf-none">לא נכלל ב'+altName()+(altsIn.length?'. נכלל ב: '+esc(altsIn.join(', ')):'')+'.</p>')+tiles(tl.slice(0,4))+'</section>'+
      '<section class="sc-here sc-x">'+lbl('מה זה משנה ברשת',altName())+(cn?'<p class="sc-score">מ'+esc(cn.from||'')+' אל '+esc(cn.to||'')+(cn.completes?'. '+esc(cn.completes):'')+'</p>':'')+netPart([q],6)+
        (t==='npark'&&o.links&&o.links.length?'<p class="sc-h">שבילים שמגיעים אליו</p>'+links().filter(l=>o.links.includes(l.o.id)).map(row).join(''):'')+example([q])+
        '<button type="button" class="ax-f" data-sc-show>להראות על המפה</button><button type="button" class="ax-f" data-scn-all>כל השינויים בעיר</button></section>'+
      ((ck.passed&&ck.passed.length)||(ck.unknown&&ck.unknown.length)?'<section>'+ul('נבדק',ck.passed||[])+ul('לא נבדק',ck.unknown||[])+'</section>':'')+
      '<section class="foot">'+(o.x!=null?svLink(o.x,o.y):'')+src((o.ownership?'בעלות על הקרקע: '+esc(o.ownership)+'. ':'')+'הצעה של האתר, אומדן: לא נבדקו עלות, היתכנות הנדסית ולא הורץ מודל תנועה.')+'</section>');
    here={sb:{ed:[],pts:t==='nlink'?o.pts:o.polygon},L:[q]};}
  SCN.newCard=(t,i)=>{newCard(t,i);const o=list_(t==='nlink'?'new_links':'new_parks')[i];if(o&&S.ent)fit(t==='nlink'?o.pts:o.polygon,150);};

  /* ---------- the card of the city: the three alternatives, and the new links and parks ---------- */
  SCN.cityAlt=()=>{const A_=D().alternatives;if(!A_)return '';const a=altDef(),c=a.city||D().city,k=a.takes||{},x=a.execution||{};
    const tl=[c.residents_improved!=null?[nice(c.residents_improved),'תושבים שהרחוב שלהם משתפר','עלייה של חצי נקודה ומעלה'+(c.residents_total?', מתוך '+nice(c.residents_total):'')]:null,
      k.lane_km!=null?[(+k.lane_km).toFixed(1),'ק״מ נתיב שנלקח מרכב']:null,k.parking_spaces!=null?[nice(k.parking_spaces),'מקומות חניה פחות']:null,
      k.closed_km!=null?[(+k.closed_km).toFixed(1),'ק״מ רחוב בלי רכב']:null,k.bus_only_km!=null?[(+k.bus_only_km).toFixed(1),'ק״מ לאוטובוסים בלבד']:null];
    const ex=['paint','curb','build'].filter(q=>x[q]!=null).map(q=>fmt.format(x[q])+' '+({paint:'בצבע ושילוט',curb:'באבן השפה',build:'בבנייה'}[q]));
    return '<section>'+lbl('חלופה','כמה לוקחים מהרכב')+'<div class="seg2 sc-alt" role="group" aria-label="חלופה">'+['careful','balanced','ideal'].filter(q=>A_[q]).map(q=>'<button type="button" data-alt="'+q+'" aria-pressed="'+(q===SCN.alt)+'">'+esc(A_[q].label)+'</button>').join('')+'</div>'+
      (a.about?'<p class="note">'+esc(a.about)+'</p>':'')+tiles(tl.slice(0,3))+(tl.slice(3).some(Boolean)?tiles(tl.slice(3)):'')+
      (ex.length?'<p class="note">רמת הביצוע, במספר הצעות: '+ex.join(' · ')+'.</p>':'')+'<p class="sc-est"><b>בלי מודל תנועה.</b> לא נבדק לאן תעבור התנועה מנתיב או רחוב שנסגרו.</p></section>';};
  SCN.cityNew=()=>{const L=links(),P_=parks();if(!L.length&&!P_.length)return '';const sec=(t,L_)=>L_.length?'<details class="fold"><summary><span>'+t+'</span><b class="num">'+fmt.format(L_.length)+'</b></summary><div>'+L_.sort((a,b)=>rank(b)-rank(a)).map(row).join('')+'</div></details>':'';
    return '<section>'+lbl('חיבורים ומקומות חדשים','ברשת')+sec('גשרים חדשים',L.filter(q=>q.o.bridge))+sec('שבילים חדשים',L.filter(q=>!q.o.bridge))+sec('פארקים וגינות חדשים',P_)+'</section>';};

  document.addEventListener('click',ev=>{const t=ev.target;if(!t.closest||!S.scen)return;
    const a=t.closest('[data-alt]');if(a){if(SCN.setAlt(a.dataset.alt)){if(S.ent&&S.ent.t==='scn')SCN.showCard();}return;}
    const nw=t.closest('[data-new]');if(nw){const[k,i]=nw.dataset.new.split('.');NAV.src='card';openEntity({t:k,i:+i});return;}
    if(t.closest('[data-sc-show]')&&here){const{sb,L}=here;if(isMobile()&&typeof setSheet==='function')setSheet(0);
      if(sb.pts)fit(sb.pts,150);else{const ed=L.filter(q=>q.k==='c').flatMap(q=>Array.from(q.o.ea)),pts=L.filter(q=>q.k!=='c').flatMap(q=>ptsOf(q));
        for(const e of ed.length?ed:pts.length?[]:sb.ed){pts.push([EMX[e],EMY[e]]);}if(ed.length){S.mlHi={t:{ed},ent:S.ent};}if(pts.length)fit(pts,120);else if(sb.x!=null)flyTo(sb.x,sb.y,Math.max(V.s,1.2),450);}}});
})();
/* scenario here: end */
