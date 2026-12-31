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

  /* the claims in three groups: what does not work, how to improve (the claims that carry a proposal, with what other cities saw), and what
     is good. A press on a title opens the paragraph, and the claim's own handler draws it on the map. A street with no proposal among its
     claims shows the first of the list of fixes in that place */
  function claims(ax){const all=[...ax.querySelectorAll('.ax-cs>.ax-c')];if(!all.length)return false;
    const is=(a,c)=>a.classList.contains(c),bad=all.filter(a=>is(a,'sb')&&!is(a,'k-fix')),fix=all.filter(a=>is(a,'k-fix')),good=all.filter(a=>is(a,'sg')&&!is(a,'k-fix'));
    const shown=new Set([...bad.slice(0,3),...fix.slice(0,3),...good.slice(0,2)]);
    const cs=ax.querySelector('.ax-cs');ax.classList.add('br','open');
    const head=(order,title)=>{const h=el('h5','br-h',title);h.style.order=order;cs.append(h);};
    const group=(list,order,title)=>{if(!list.length)return;head(order,title);for(const a of list)if(shown.has(a))a.style.order=order+1;};
    group(bad,0,'מה לא עובד');group(fix,2,'איך משפרים');group(good,4,'מה טוב כאן');
    const list=!fix.length&&card.querySelector('section.pf-fix');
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
  return{put};})();
