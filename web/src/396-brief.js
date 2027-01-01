/* the street card in brief (desktop): the score stays as it is, and under it one order. How the place is tied to the city, what does not
   work and how to fix it, what is good; everything else folds under one press. A second tab holds the ways: along the street and out of it.
   Nothing is rebuilt: the parts the other modules made are put in order, so their presses and their map still work. A phone keeps its card
   as it was. */
const BRIEF=(()=>{const card=$('#card');let tab='a',key=null,more=false;
  const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;};

  /* one line for the nearest station and one for the weakest tie; a press draws it, through the row the connections list already has */
  function ties(stcon){const rows=[...stcon.querySelectorAll('[data-stc^="a"]')],bars=[...stcon.querySelectorAll('[data-stc^="n"]')];
    const pick=[rows.find(b=>/תחנת|תחנה/.test(b.textContent)),rows.find(b=>/חולשה/.test(b.textContent))].filter((b,i,a)=>b&&a.indexOf(b)===i);
    if(!pick.length&&!bars.length)return null;
    const s=el('section','br-con');s.append(el('h5','br-h','חיבור לעיר'));
    for(const o of pick){const b=el('button','br-row');b.type='button';const t=o.querySelector('span'),name=t.childNodes[0].textContent.trim(),info=(t.querySelector('small')||{}).textContent||'';
      const dot=el('i');dot.style.background=o.querySelector('i').style.background;const w=el('span');w.append(el('b',null,name),el('small',null,info));b.append(dot,w);
      b.onclick=()=>{s.querySelectorAll('.br-row').forEach(x=>x.classList.toggle('on',x===b));o.click();};s.append(b);}
    return s;}

  /* next to a fix, what a similar change did elsewhere, with its source (the approved spec). Only a close likeness is shown:
     the kind of fix names the example by the start of its title; a kind with no such example shows none */
  const LIKE={shadeway:'צל רציף',canopy:'צל רציף',trees:'צל רציף',coast_walk:'צל רציף',bike_link:'רשת שבילים מופרדים',bike_lane:'רשת שבילים מופרדים',path_upgrade:'רשת שבילים מופרדים',contraflow:'רשת שבילים מופרדים',road_diet:'רשת שבילים מופרדים',
    bus_lane:'נתיב תחבורה ציבורית עובד',bus_paint:'נתיב תחבורה ציבורית עובד',busgate:'רחוב שבו האוטובוס קודם',lot_front:'חזית עם חלונות',pedestrian:'מרכז עם גישה לרכב',slow30:'30 קמ״ש',crossing:'חבילה שכונתית',calm30:'חבילה שכונתית',sidewalk:'להמיר חניה',walk_link:'לפתוח קיצורים',school:'רחוב בית ספר'};
  let prec=null;
  const precList=()=>prec||(prec=!(window.__V&&window.__V.precedents)?Promise.resolve([]):fetch('precedents.json?v='+window.__V.precedents).then(r=>r.ok?r.json():null).then(j=>(Array.isArray(j)?j:j&&(j.precedents||j.items))||[]).catch(()=>[]));
  function world(fix){if(!fix.length)return;precList().then(L=>{const seen=new Set();for(const a of fix){const k=LIKE[a.dataset.fk];if(!k||seen.has(k)||!a.isConnected||a.querySelector('.br-w'))continue;const q=L.find(x=>String(x.title_he||'').startsWith(k));if(!q||!q.text||!/^https?:\/\//.test(q.url||''))continue;seen.add(k);
        const p=el('p','br-w'),l=el('a','','מקור'),s=String(q.text).split(/(?<=\.)\s+/);l.href=q.url;l.target='_blank';l.rel='noopener';l.addEventListener('click',e=>e.stopPropagation());
        p.append(el('b','','בעולם · '+q.city+'. '),s.slice(-2).join(' ')+' ',l);a.append(p);}});}

  /* the claims in three groups: what does not work, how to improve (the claims that carry a proposal, with what other cities saw), and what
     is good. A press on a title opens the paragraph, and the claim's own handler draws it on the map. A street with no proposal among its
     claims shows the first of the list of fixes in that place */
  function claims(ax,root){root=root||card;const all=[...ax.querySelectorAll('.ax-cs>.ax-c')];if(!all.length)return false;
    const is=(a,c)=>a.classList.contains(c),bad=all.filter(a=>is(a,'sb')&&!is(a,'k-fix')),fix=all.filter(a=>is(a,'k-fix')),good=all.filter(a=>is(a,'sg')&&!is(a,'k-fix'));
    const shown=new Set([...bad.slice(0,3),...fix.slice(0,3),...good.slice(0,2)]);world(fix.slice(0,3));
    const cs=ax.querySelector('.ax-cs');ax.classList.add('br','open');
    const head=(order,title)=>{const h=el('h5','br-h',title);h.style.order=order;cs.append(h);};
    const group=(list,order,title)=>{if(!list.length)return;head(order,title);for(const a of list)if(shown.has(a))a.style.order=order+1;};
    group(bad,0,'מה לא עובד');group(fix,2,'איך משפרים');group(good,4,'מה טוב כאן');
    const list=!fix.length&&root.querySelector('section.pf-fix');
    if(list&&list.querySelector('.pf-it')){head(2,'איך משפרים');list.classList.add('br-fx');list.style.order=3;cs.append(list);}
    for(const a of all){if(!shown.has(a)){a.classList.add('br-x');a.style.order=6;}
      const h=a.querySelector('.ax-h');h.setAttribute('role','button');h.setAttribute('aria-expanded','false');
      const flip=()=>{const open=!a.classList.contains('br-open');all.forEach(x=>{x.classList.remove('br-open');x.querySelector('.ax-h').setAttribute('aria-expanded','false');});a.classList.toggle('br-open',open);h.setAttribute('aria-expanded',String(open));
        if(open){const box=$('#pbody'),y=a.getBoundingClientRect().top-box.getBoundingClientRect().top+box.scrollTop-90;box.scrollTo({top:y,behavior:calmUI()?'auto':'smooth'});}};
      h.addEventListener('click',flip);h.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();h.click();}});}
    return true;}

  function show(){card.dataset.brt=tab;card.classList.toggle('br-more',more);
    card.querySelectorAll('.br-tabs button').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.t===tab)));}

  function put(){const on=S.ent&&S.ent.t==='road'&&S.prof&&!S.scen&&!isMobile();
    if(!on){card.classList.remove('brief','br-more');delete card.dataset.brt;return;}
    if(card.querySelector('.br-tabs'))return;const lead=card.querySelector('section.st-lead');if(!lead)return;
    const k=navKey();if(k!==key){key=k;tab='a';more=false;}
    card.classList.add('brief');
    const nav=el('div','br-tabs');nav.setAttribute('role','tablist');
    for(const[t,l]of[['a','המקום'],['b','מסלולים']]){const b=el('button',null,l);b.type='button';b.dataset.t=t;b.setAttribute('role','tab');b.onclick=()=>{tab=t;show();};nav.append(b);}
    lead.after(nav);
    const stcon=card.querySelector('section.stcon'),con=stcon&&ties(stcon);if(con)nav.after(con);
    const ax=card.querySelector('section.ax');if(ax){claims(ax);(con||nav).after(ax);}
    const walk=lead.querySelector('.wk-open');if(walk){const s=el('section','br-walk');s.append(walk);nav.after(s);const strip=card.querySelector('section.st-main');if(strip)s.after(strip);}
    const rest=el('button','br-rest','עוד על הרחוב');rest.type='button';rest.setAttribute('aria-expanded','false');
    rest.onclick=()=>{more=!more;rest.setAttribute('aria-expanded',String(more));rest.textContent=more?'פחות':'עוד על הרחוב';show();};
    (card.querySelector('section.ax')||con||nav).after(rest);
    show();}
  new MutationObserver(()=>put()).observe(card,{childList:true});

  /* the neighbourhood, in the panel, in the same order: the score, a few words, how it is tied to the city (a station, the busiest bus
     axis, its groups of paths), what does not work and what does, what would fix it; the lists of streets and places under one press */
  const panel=$('#mbody');let hmore=-1;
  function row(s,colour,name,info,go){const b=el('button','br-row');b.type='button';const dot=el('i');dot.style.background=colour;const w=el('span');w.append(el('b',null,name),el('small',null,info));b.append(dot,w);b.onclick=go;s.append(b);}
  function hoodTies(h){const s=el('section','br-con');s.append(el('h5','br-h','חיבור לעיר'));const ed=Array.from({length:M},(_,e)=>e).filter(e=>EHOOD[e]===h);if(!ed.length)return s;
    let x=0,y=0;for(const e of ed){x+=EMX[e];y+=EMY[e];}x/=ed.length;y/=ed.length;
    const R=P.rail_now;let j=-1,d=1e9;for(let i=0;i<CORE.pois.rail_now.n.length;i++){const q=Math.hypot(R.xy[2*i]-x,R.xy[2*i+1]-y);if(q<d){d=q;j=i;}}
    if(j>=0)row(s,'#121212','תחנת '+CORE.pois.rail_now.n[j].split(' · ').pop().replace('ארלוזרוב','ארלוזורוב'),fmtM(Math.round(d/10)*10)+' בקו אוויר ממרכז השכונה',()=>flyTo((x+R.xy[2*j])/2,(y+R.xy[2*j+1])/2,0.8,500));
    const top=streetRank(ed.filter(e=>EBUSP[e]>0),e=>EBUSP[e]/2,200).sort((a,b)=>b.v-a.v)[0];
    if(top)row(s,TOK.ill.yel,top.nm,Math.round(top.v)+' אוטובוסים בשעה, הציר העמוס כאן',()=>{NAV.src='card';flyTo(EMX[top.e],EMY[top.e],Math.max(V.s,0.8),400);setMode('bus',true);segmentCard(top.e);});
    if(PGROUPS){const n=new Map();for(const[g,q] of PGROUPS.list.entries()){const len=q.ids.reduce((t,i)=>t+(PATHS.list[i].h.includes(h)?PATHS.list[i].len:0),0);if(len>300)n.set(g,len);}
      for(const[g] of [...n].sort((a,b)=>b[1]-a[1]).slice(0,2))row(s,'#2f7d4f',PGROUPS.list[g].name,PGROUPS.list[g].ids.length+' שבילים בלי מכוניות',()=>{NAV.src='card';PGROUPS.card(g);});}
    return s;}
  function hood(){const h=S.selHood,ax=panel.querySelector(':scope>section.ax'),on=!isMobile()&&h>=0&&!S.scen&&S.mode==='score'&&!!ax;
    panel.classList.toggle('brief',on);panel.classList.toggle('br-more',on&&hmore===h);if(!on||panel.querySelector(':scope>.br-con'))return;
    if(!claims(ax,panel)){panel.classList.remove('brief');return;}
    const kids=[...panel.children],score=kids.find(c=>c.querySelector('.sx')),text=panel.querySelector(':scope>section.hp');
    const rest=el('button','br-rest',hmore===h?'פחות':'עוד על השכונה');rest.type='button';
    rest.onclick=()=>{hmore=hmore===h?-1:h;panel.classList.toggle('br-more',hmore===h);rest.textContent=hmore===h?'פחות':'עוד על השכונה';};
    for(const c of kids)c.classList.add('br-o6');
    const at=(e,n)=>{if(e){e.classList.remove('br-o6');e.classList.add('br-o'+n);}};
    at(kids.find(c=>c.matches('.ctx')),0);at(score,1);at(text,2);at(ax,4);at(panel.querySelector(':scope>#hfix'),5);
    const con=hoodTies(h);con.classList.add('br-o3');rest.classList.add('br-o7');panel.append(con,rest);}
  new MutationObserver(()=>hood()).observe(panel,{childList:true});
  /* inside a card the search is one small button beside the tabs; the full field is for the main screen (Ido, 31.12.2026) */
  const pane=$('#panel'),bar=$('#ptabs'),field=$('.panel section.srch');
  if(pane&&bar&&field){const b=el('button','srch-mini');b.type='button';b.setAttribute('aria-label','חיפוש');b.setAttribute('aria-expanded','false');
    b.innerHTML='<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>';bar.append(b);
    let open=false;
    const sync=()=>{const inCard=!isMobile()&&(!!card.firstElementChild||S.selHood>=0);if(!inCard)open=false;pane.classList.toggle('srch-off',inCard&&!open);b.hidden=!inCard;b.setAttribute('aria-expanded',String(open));};
    b.onclick=()=>{open=!open;sync();const i=field.querySelector('input');if(open&&i)i.focus();};
    new MutationObserver(()=>{open=false;sync();}).observe(card,{childList:true});new MutationObserver(sync).observe(panel,{childList:true});sync();}
  /* the lists, the stories and the layers wait behind one press on a computer (the approved spec); the one that is open keeps its tab */
  if(bar){const more=el('button','pt-more','עוד'),menu=el('div','pt-menu');more.type='button';more.setAttribute('aria-haspopup','true');more.setAttribute('aria-expanded','false');more.dataset.tip='רשימות, סיפורים ושכבות';menu.hidden=true;bar.append(more,menu);
    const shut=()=>{menu.hidden=true;more.setAttribute('aria-expanded','false');};
    more.onclick=()=>{if(!menu.hidden)return shut();menu.replaceChildren(...['lists','story','layers'].map(k=>bar.querySelector('button[data-tab="'+k+'"]')).filter(Boolean).map(t=>{const o=el('button','',t.textContent);o.type='button';o.onclick=()=>{shut();t.click();};return o;}));menu.hidden=false;more.setAttribute('aria-expanded','true');menu.firstChild.focus();};
    addEventListener('click',e=>{if(!menu.hidden&&!menu.contains(e.target)&&e.target!==more)shut();},true);menu.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();shut();more.focus();}});}
  /* proposals mode: everything is about the changes (Ido, 31.12.2026). The city card opens with the score before and after, the choice of
     alternative and the ten biggest changes; a street with what changes in it. Today's findings and the long lists fold under one press */
  let smore=null;
  function changes(){const t=S.ent&&S.ent.t,on=!isMobile()&&S.scen&&(t==='scn'||t==='road');card.classList.toggle('br-sc',!!on);
    if(!on){card.classList.remove('br-scmore');return;}if(card.querySelector(':scope>.br-scbtn'))return;
    const kids=[...card.children],keep=new Set(),head=e=>(e.querySelector('h3,h4,.lbl')||e).textContent.trim();
    if(t==='scn'){const alt=kids.find(e=>e.tagName==='SECTION'&&head(e).startsWith('חלופה')),top=kids.find(e=>head(e).startsWith('עשרת השינויים')),world=kids.find(e=>head(e).startsWith('איך עשו את זה'));
      if(!alt||!top)return;alt.after(top);if(world)top.after(world);[alt,top,world].forEach(e=>e&&keep.add(e));}
    else{const here=kids.find(e=>e.matches('.sc-here'));if(!here)return;keep.add(here);}
    for(const e of kids)if(e.tagName==='SECTION'&&!keep.has(e)&&!e.matches('.foot'))e.classList.add('br-scx');
    const key=navKey(),b=el('button','br-rest br-scbtn',smore===key?'פחות':'כל הפרטים');b.type='button';card.classList.toggle('br-scmore',smore===key);
    b.onclick=()=>{smore=smore===key?null:key;card.classList.toggle('br-scmore',smore===key);b.textContent=smore===key?'פחות':'כל הפרטים';};
    const foot=card.querySelector(':scope>.foot');if(foot)foot.before(b);else card.append(b);}
  new MutationObserver(()=>changes()).observe(card,{childList:true});
  return{put,hood,changes};})();
