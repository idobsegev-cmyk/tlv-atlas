/* scenario card: begin */
/* what the view "עם כל ההצעות" says: the card of the whole city (score today and after, the ten changes that give the most, the filters, every change),
   and its part in the panel, in a street card and in a neighbourhood. One card shell, the same tiles, chips and rows as everywhere else.
   The scores always hold ALL the changes: a filter changes the lists and the counts (the map is today's map with all of them), and no score is shown that was not computed */
(()=>{
  const sc100=v=>Math.round(v*100);
  const km=m=>m>=10000?fmt.format(Math.round(m/1000)):(m/1000).toFixed(1);
  const gain=v=>(v>0?'+':'')+(Math.abs(v)<0.05?'0':v.toFixed(1));
  const PL_LBL='תוכניות שהעירייה הכריזה';
  const label=k=>k==='plans'?PL_LBL:SCN.data.categories[k].label;
  const openGroups=new Set(),shown=new Map();
  const where=c=>[c.street,c.hood!=null&&HOODS[c.hood]?HOODS[c.hood].name:''].filter(Boolean).map(esc).join(' · ');
  const effText=c=>{if(!c.eff)return '';const e=c.eff,o=[['ציון',e.score],['הליכה',e.walk],['אופניים',e.bike],['תח״צ',e.transit]].filter(([,v])=>Math.abs(v)>=0.05).map(([l,v])=>l+' '+LRI(gain(v)));return o.length?o.join(' · '):'שינוי של פחות מ-0.05 נקודה';};
  /* two changes of a street may carry the same words: they are then told apart by the stretch */
  let TWINS=null;const SEG=new Map();
  function segment(c){if(!TWINS){const n=new Map();for(const q of SCN.changes()){const k=q.title+'|'+q.street;n.set(k,(n.get(k)||0)+1);}TWINS=new Set([...n].filter(([,v])=>v>1).map(([k])=>k));}
    if(!TWINS.has(c.title+'|'+c.street)||!c.ea.length)return '';let v=SEG.get(c.id);if(v!=null)return v;
    v=SCN.today(()=>{const r=IDEA.rOf(ES[c.ea[c.ea.length>>1]]);if(!r||!r.pos)return '';const set=new Set(c.ea);let a=1e9,b=-1;r.edges.forEach((e,j)=>{if(set.has(e)){a=Math.min(a,r.pos[j]);b=Math.max(b,r.pos[j]+EW[e]);}});
      return b<0?'':mlText(NARR.where(r,a,b)||NARR.near(r,(a+b)/2)).trim();});
    SEG.set(c.id,v);return v;}
  const row=(c,extra)=>'<button type="button" class="sc-it" data-sc="'+esc(c.id)+'"><b>'+esc(c.title)+'</b>'+(segment(c)?'<span class="sc-seg">'+esc(segment(c))+'</span>':'')+'<span>'+where(c)+(c.len>=20?(where(c)?' · ':'')+fmtM(c.len):'')+'</span>'+
    (c.eff?'<span class="sc-ef num">'+effText(c)+(extra||'')+'</span>':'<span class="sc-no">ההשפעה לא מחושבת: '+esc(c.why||'')+'</span>')+(c.note?'<span class="sc-no">'+esc(c.note)+'</span>':'')+'</button>';
  const planRow=p=>'<button type="button" class="sc-it" data-plan="'+p.i+'"><b>'+esc(CITYP.claim(p).t)+'</b><span>'+esc(p.st||'')+'</span><span class="sc-no">תוכנית של העירייה, לא בציון של התרחיש</span></button>';

  /* ---------- the city's score, today and after ---------- */
  function score(){const C=SCN.data.city,S_=C.scores,K=C.km_share_0_30_50_70,names=['0–30','30–50','50–70','70+'];
    return '<section>'+lbl('ציון העיר','היום, ואחרי כל ההצעות')+scoreStrip({tot:S_.score[1]/100,tot0:S_.score[0]/100,val:k=>S_[k][1]/100,val0:k=>S_[k][0]/100,city:null})+
      '<p class="note">ממוצע לפי אורך הרחובות: '+S_.score[0].toFixed(1)+' היום, '+S_.score[1].toFixed(1)+' אחרי. הציון משתנה בחצי נקודה או יותר ב-'+nice(C.km_changed_score)+' ק״מ.</p>'+
      '<table class="sc-t"><caption>אחוז מאורך הרחובות לפי ציון</caption><thead><tr><th></th>'+names.map(n=>'<th>'+LRI(n)+'</th>').join('')+'</tr></thead><tbody><tr><th>היום</th>'+K[0].map(v=>'<td>'+v+'%</td>').join('')+'</tr><tr><th>אחרי</th>'+K[1].map(v=>'<td>'+v+'%</td>').join('')+'</tr></tbody></table>'+
      '<p class="sc-est"><b>אומדן, לא תוכנית.</b> כל ציון באתר כולל עכשיו את <b>כל</b> ההצעות, גם כשהסינון מציג רק חלק מהן. לא נבדקו: עלות, היתכנות הנדסית, ותנועה שתעבור לרחובות אחרים (ולכן הסגירות והורדת הנתיבים נראות טוב מכפי שהיו). '+
      '<button type="button" class="linkish" data-how="העיר עם כל ההצעות">איך זה חושב</button></p></section>';}
  /* ---------- the ten that give the most ---------- */
  function top(){const L=SCN.ranked().slice(0,10);
    return lbl('עשרת השינויים שנותנים הכי הרבה','שיפור × תושבים')+(L.length?'<ol class="sc-top">'+L.map(({c})=>'<li>'+row(c,'<br>כ-'+nice(SCN.residents(c))+' תושבים עד 60 מ׳ · מאמץ (אומדן): '+(SCN.execText&&c.exec?SCN.execText(c):SCN.effort(c)))+'</li>').join('')+'</ol>'+
      '<p class="note">מדורג לפי השיפור בציון המשולב של הרחוב כשהשינוי נעשה לבדו, כפול מספר התושבים לאורכו. רמת המאמץ היא הערכה לפי סוג העבודה, בלי מחיר.</p>':'<p class="note">בסוגים שנבחרו אין שינוי שמעלה את הציון המשולב.</p>');}
  /* ---------- filters and counts ---------- */
  const counts=k=>k==='plans'?[SCN.plans().length,SCN.plans().reduce((s,p)=>s+Array.from(p.ed).reduce((a,e)=>a+EW[e],0),0)]:[SCN.data.categories[k].n,SCN.data.categories[k].km*1000];
  function chips(){return SCN.cats().map(k=>{const[n]=counts(k);return '<button type="button" class="chip" data-cat="'+k+'" aria-pressed="'+SCN.on_(k)+'">'+esc(label(k))+' <small class="num">'+fmt.format(n)+'</small></button>';}).join('');}
  function summary(){const L=SCN.list(),ed=new Set();for(const c of L)for(const e of c.ea)ed.add(e);let len=0;for(const e of ed)len+=EW[e];const none=L.filter(c=>!c.eff).length,np=SCN.on_('plans')?SCN.plans().length:0;
    return '<b class="num">'+fmt.format(L.length)+'</b> שינויים על <b class="num">'+km(len)+'</b> ק״מ רחוב'+(none?' · ב-'+fmt.format(none)+' מהם ההשפעה לא מחושבת':'')+(np?' · ועוד '+np+' תוכניות של העירייה':'');}
  /* ---------- every change, by kind; a group is filled when it is opened ---------- */
  function items(k){const n=shown.get(k)||30;
    if(SCN.newRows&&/^new_(path|bridge|park)$/.test(k))return SCN.newRows(k);
    if(k==='plans')return SCN.plans().map(planRow).join('')+'<p class="note">גם הקו הסגול, הקו הירוק ושבילי האופניים שבתוכנית העבודה הם הודעות של העירייה. הם מוצגים בתצוגה נפרדת, <button type="button" class="linkish" data-to2031>2031</button>, ולא נכנסים לתרחיש הזה.</p>';
    const L=SCN.changes().filter(c=>c.cat===k).sort((a,b)=>(b.eff?b.eff.score:-1)-(a.eff?a.eff.score:-1));
    return L.slice(0,n).map(c=>row(c)).join('')+(L.length>n?'<button type="button" class="ax-f" data-more="'+k+'">עוד '+Math.min(50,L.length-n)+' מתוך '+fmt.format(L.length)+'</button>':'');}
  function groups(){const L=SCN.cats().filter(SCN.on_);if(!L.length)return '<p class="note">לא נבחר אף סוג. לחיצה על סוג למעלה מחזירה אותו.</p>';
    return L.map(k=>{const[n,m]=counts(k),o=openGroups.has(k);return '<details class="fold sc-g" data-g="'+k+'"'+(o?' open':'')+'><summary><span>'+esc(label(k))+' <small class="num">'+km(m)+' ק״מ</small></span><b class="num">'+fmt.format(n)+'</b></summary><div>'+(o?items(k):'')+'</div></details>';}).join('');}
  function card(){S.ent={t:'scn',i:0};bump();
    showCard(head('העיר עם כל ההצעות','אומדן: אם כל ההצעות של האתר היו מבוצעות')+(SCN.cityAlt?SCN.cityAlt():'')+score()+(SCN.cityNew?SCN.cityNew():'')+'<section id="sc-top">'+top()+'</section>'+
      '<section>'+lbl('סינון לפי סוג','לחיצה על סוג מציגה רק אותו')+'<div class="chips" id="sc-chips" role="group" aria-label="סוגי שינויים">'+chips()+'</div><div class="chips sc-all"><button type="button" class="chip" data-all="1">להציג הכול</button><button type="button" class="chip" data-all="0">להסתיר הכול</button></div><p class="note" id="sc-sum" role="status">'+summary()+'</p></section>'+
      '<section>'+lbl('כל השינויים','לפי סוג')+'<div id="sc-list">'+groups()+'</div></section>'+
      '<section class="foot">'+src('הצעות האתר, וציון שחושב על המצב אחרי לפי כללי המדד. ההשפעה של כל שינוי חושבה כשהוא נעשה לבדו, ולכן הסכום שלהן אינו ההפרש של העיר. אוכלוסייה: אומדן לפי אזורים סטטיסטיים 2022.')+'</section>',p=>bind(p));}
  function redraw(){const p=$('#card');$('#sc-chips').querySelectorAll('[data-cat]').forEach(b=>b.setAttribute('aria-pressed',String(SCN.on_(b.dataset.cat))));
    $('#sc-sum').innerHTML=summary();$('#sc-top').innerHTML=top();$('#sc-list').innerHTML=groups();bindList(p);updateLegend();bump();}
  function bindList(p){p.querySelectorAll('.sc-g').forEach(d=>d.ontoggle=()=>{const k=d.dataset.g;if(d.open){openGroups.add(k);const q=d.lastElementChild;if(!q.firstChild)q.innerHTML=items(k);}else openGroups.delete(k);});}
  function bind(p){bindList(p);
    /* one listener to the card: the rows are made as the groups open */
    const sec=p.querySelector('#sc-chips').closest('section');sec.onclick=e=>{const b=e.target.closest('[data-cat]'),a=e.target.closest('[data-all]');if(b){const k=b.dataset.cat;/* with everything shown, a press picks that kind alone; after that presses add and remove */
      if(!SCN.F.off.size)SCN.cats().forEach(q=>{if(q!==k)SCN.F.off.add(q);});else SCN.F.off.has(k)?SCN.F.off.delete(k):SCN.F.off.add(k);redraw();}else if(a){SCN.F.off.clear();if(a.dataset.all==='0')SCN.cats().forEach(k=>SCN.F.off.add(k));redraw();}};}
  document.addEventListener('click',ev=>{const t=ev.target;if(!t.closest||!S.scen)return;
    const more=t.closest('[data-more]');if(more){const k=more.dataset.more;shown.set(k,(shown.get(k)||30)+50);const d=more.closest('.sc-g');d.lastElementChild.innerHTML=items(k);return;}
    const it=t.closest('[data-sc]');if(it){const c=SCN.byId(it.dataset.sc);if(c)SCN.open(c);return;}
    const pl=t.closest('[data-plan]');if(pl){const p=CITYP.L[+pl.dataset.plan];NAV.src='card';fitEdges(p.ed,200);openStreetAt(p.ed[p.ed.length>>1]);return;}
    if(t.closest('[data-to2031]')){setFuture(true);return;}
    if(t.closest('[data-scn-all]')){NAV.src='card';card();return;}
    const q=t.closest('[data-sct]');if(q){const k=q.dataset.sct;/* the card's switch and, on a phone, the copy of it in the story turn together */document.querySelectorAll('.sct').forEach(box=>{box.querySelectorAll('[data-sct]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.sct===k)));box.querySelectorAll('[data-scv]').forEach(v=>v.hidden=v.dataset.scv!==k);});return;}
    if(t.closest('[data-sill]'))setDrawer(!drawerOpen());});
  /* a row pointed at is lit on the map */
  document.addEventListener('pointerover',ev=>{if(!S.scen||ev.pointerType!=='mouse'||!ev.target.closest)return;const b=ev.target.closest('.sc-it[data-sc]');if(!b)return;const c=SCN.byId(b.dataset.sc);if(c&&c.ea.length){S.mlHi={t:{ed:c.ea},ent:S.ent};dirty=true;}});
  document.addEventListener('pointerout',ev=>{if(!S.scen||!ev.target.closest)return;if(ev.target.closest('.sc-it[data-sc]')&&S.mlHi){S.mlHi=null;dirty=true;}});

  /* ---------- the changes of one place ---------- */
  const onEdges=set=>SCN.changes().filter(c=>{for(const e of c.ea)if(set.has(e))return true;return false;});
  const best=L=>L.slice().sort((a,b)=>(b.eff?b.eff.score*Math.max(1,b.len):-1)-(a.eff?a.eff.score*Math.max(1,a.len):-1));
  const LIST=(t,L,max)=>'<section class="pf-fix sc-here"><div class="lbl"><span>'+t+'</span><span>'+fmt.format(L.length)+'</span></div>'+(L.length?best(L).slice(0,max).map(c=>row(c)).join('')+(L.length>max?'<details class="fold"><summary><span>עוד שינויים כאן</span><b class="num">'+fmt.format(L.length-max)+'</b></summary><div>'+best(L).slice(max,max+40).map(c=>row(c)).join('')+'</div></details>':''):'<p class="pf-none">אין כאן הצעה של האתר. הציון כמו היום, חוץ ממה שהגיע מהסביבה.</p>')+'<button type="button" class="ax-f" data-scn-all>כל השינויים בעיר</button></section>';
  SCN.streetList=r=>LIST('מה משתנה כאן',onEdges(new Set(r.edges)),6);
  SCN.hoodSection=(el,h)=>{el.innerHTML=LIST('מה משתנה בשכונה',SCN.changes().filter(c=>c.hood===h),8);};
  /* ---------- the panel of the area ---------- */
  SCN.panel=ed=>{const s0=meanN(ed,e=>LST.score[e]),s1=meanN(ed,e=>LS.score[e]),imp=shareE(ed,e=>LS.score[e]-LST.score[e]>=0.005-1e-9),here=onEdges(new Set(ed)).length;
    let h='<section class="futbox">'+lbl('עם כל ההצעות','אומדן')+tiles([[sc100(s1)+dlt(s1,s0),'ציון משולב','ממוצע לפי אורך, באזור שעל המסך. החץ: השינוי לעומת היום'],[Math.round(imp)+'%','מאורך הרחובות משתפרים','עלייה של חצי נקודה ומעלה'],[fmt.format(here),'שינויים שנוגעים באזור']])+
      '<button type="button" class="ax-f" data-scn-all>מה משתנה: הרשימה והסינון</button></section>';
    const rk=streetRank(ed,e=>LS.score[e]-LST.score[e],150).filter(o=>o.v>=0.005).sort((a,b)=>b.v-a.v).slice(0,5);
    if(rk.length)h+='<section>'+lbl('הרחובות שישתפרו הכי הרבה','נקודות')+streetRows(rk,o=>'+'+Math.round(o.v*100),o=>DELTA_COL(clamp((o.v*100-2)/28,0,1)))+'</section>';
    return h;};

  /* ---------- a street: the drawing from above, today and after one of its changes ---------- */
  function pick(r){const L=best(onEdges(new Set(r.edges)).filter(c=>c.eff&&c.eff.score>0));
    return SCN.today(()=>{for(const c of L.slice(0,8)){try{if(!SCN.ensure(c))continue;}catch(e){console.error(e);continue;}const f=FIXES[FIXID.get(c.id)],p=f&&f.ops&&f.ops.length?FIX.pair(f):null;if(p)return{c,p,n:L.length};}return null;});}
  function street(){const card_=$('#card');if(!S.scen||!(S.ent&&S.ent.t==='road'&&S.prof)||card_.querySelector('.sct'))return;const ch=card_.querySelector('.ch');if(!ch)return;const r=S.prof;let q=null;try{q=pick(r);}catch(e){console.error(e);}if(!q)return;
    const s0=meanN(r.edges,e=>LST.score[e]),s1=meanN(r.edges,e=>LS.score[e]),w=document.createElement('div');w.className='tflex sct';
    w.innerHTML='<div class="seg2" role="group" aria-label="הרחוב מלמעלה"><button type="button" data-sct="0" aria-pressed="false">היום</button><button type="button" data-sct="1" aria-pressed="true">אחרי</button></div>'+
      '<p class="sc-score">ציון הרחוב: <b class="num">'+sc100(s0)+'</b> היום, <b class="num">'+sc100(s1)+'</b> אחרי'+dlt(s1,s0)+'</p>'+
      '<div data-scv="0" hidden>'+q.p.today+'</div><div data-scv="1">'+q.p.after+'</div>'+
      '<p class="v-n">'+esc(q.p.where)+', מלמעלה. הציור מראה שינוי אחד, '+esc(q.c.title)+'; הציון כולל את כל השינויים ברחוב.</p>'+
      '<button type="button" class="ax-f sc-ill" data-sill>לאיור של כל הרחוב, של היום</button>';
    /* the card's own small drawing is of today: it gives its place to the two drawings */
    const old=card_.querySelector('.illthumb');ch.after(w);if(old)old.remove();}
  new MutationObserver(street).observe(document.getElementById('card'),{childList:true});
  SCN.showCard=card;
})();
/* scenario card: end */
