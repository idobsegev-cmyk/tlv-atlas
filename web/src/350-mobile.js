/* mobile: begin */
/* section 38: the phone (up to 760 px wide). A card is told as a story: one screen at a time, full bleed, with the card's own grounds
   and drawings. The story is built from the card the site already rendered, so it says exactly what the card says. Nothing here runs on a wider screen.
   The parts are copied, not moved: the card stays as it was, and a press on a copy presses the same button in the card.
   Slides: the opening (picture, name, the opening paragraph, the three scores), one slide per claim, then what is left of the card.
   One bar at the foot of the screen, in the same place always, shows the same thing in three ways: on the map, in words, in the street itself,
   with a step back and a step on at its sides. A finger may also push a slide sideways, or pull the whole story down to close it. Nothing moves by itself. */
const MOB=(()=>{
  const mq=window.matchMedia?matchMedia('(max-width:760px)'):null;
  const on=()=>!!(mq&&mq.matches);
  /* back: the slide one came from, for when the street is left */
  let box=null,st=null,busy=0,dismissed=null,obs=null,deb=0,back=null;
  const IC={x:'<path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',more:'<circle cx="3.5" cy="8" r="1.5" fill="currentColor"/><circle cx="8" cy="8" r="1.5" fill="currentColor"/><circle cx="12.5" cy="8" r="1.5" fill="currentColor"/>',
    map:'<g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M1.8 3.6 6 2l4 1.6L14.2 2v10.4L10 14l-4-1.6L1.8 14zM6 2v10.4M10 3.6V14"/></g>',
    text:'<path d="M2.5 3.5h11M2.5 8h11M2.5 12.5h7" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" transform="matrix(-1 0 0 1 16 0)"/>',
    nx:'<path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
    pv:'<path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
    walk:'<g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="8.6" cy="2.6" r="1.3" fill="currentColor" stroke="none"/><path d="M8.4 5.4 7.6 9.6l2.4 2 .6 3M7.6 9.6 5.4 14.4M8.4 5.6 5.6 7v2.2M8.6 5.8l2 2.2h1.8"/></g>',full:'<path d="M2.5 6V2.5H6M10 2.5h3.5V6M13.5 10v3.5H10M6 13.5H2.5V10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>'};
  const ic=(k,s)=>'<svg width="'+(s||16)+'" height="'+(s||16)+'" viewBox="0 0 16 16" aria-hidden="true">'+IC[k]+'</svg>';
  const flush=()=>{if(obs)obs.takeRecords();};
  /* what the story is told from: the open card, or the chosen neighbourhood in the area panel */
  function src(){const tab=$('#panel').dataset.tab;
    if(tab==='story'&&STORY.on){const b=$('#stbody');const a=b&&b.querySelector('article.st');if(a)return{root:a,from:'story',key:'s:'+STORY.LIB.indexOf(STORY.on.s)};}
    const c=$('#card');/* the card of the scenario is a list with filters, not a story: it stays in the sheet */if(tab==='sel'&&S.ent&&S.ent.t==='scn')return null;if(tab==='sel'&&c&&c.innerHTML.trim())return{root:c,from:'card',key:'c:'+navKey()};
    const m=$('#mbody');if(tab==='area'&&m&&S.selHood>=0&&m.querySelector('.ctx'))return{root:m,from:'hood',key:'h:'+S.selHood};
    if(tab==='area'&&city&&m&&S.selHood<0&&m.querySelector('.ctx')&&m.querySelector('section.ax[data-ax]'))return{root:m,from:'city',key:'city'};return null;}
  /* the city's own story opens on a press, from the head of the area panel */
  let city=false;function cityBtn(){const m=$('#mbody');if(!on()||!m||S.selHood>=0||st)return;const h=m.querySelector(':scope>.ctx');if(!h||m.querySelector(':scope>.ms-cb')||!m.querySelector('section.ax[data-ax]'))return;
    const b=document.createElement('button');b.type='button';b.className='ms-cb';b.textContent=(macro()?'הסיפור של העיר':'הסיפור של האזור הזה')+' ←';b.onclick=()=>{city=true;dismissed=null;queue();};busy++;h.after(b);flush();busy--;}
  /* a copy of a part of the card; every control in the copy knows its original, which a press on the copy presses */
  const ACT='button,[role=button]:not(a.ml),a[href],input,select';
  let tkN=0;function take(n){if(!n)return null;const c=n.cloneNode(true);c.removeAttribute('id');/* ids inside a drawing (symbols, clip paths, gradients) get a suffix of their own, and what points at them follows, so the copy still draws; any other id is dropped */const tg='-k'+(++tkN),idm={};c.querySelectorAll('[id]').forEach(x=>{if(x.ownerSVGElement){idm[x.id]=x.id+tg;x.id=idm[x.id];}else{x.dataset.mid=x.id;x.removeAttribute('id');}});if(Object.keys(idm).length){const fx=v=>v.replace(/url\(\s*['"]?#([^'")\s]+)['"]?\s*\)/g,(m,k)=>idm[k]?'url(#'+idm[k]+')':m);c.querySelectorAll('svg *').forEach(e=>{for(const a of e.attributes){const v=a.value;if((a.localName==='href')&&v[0]==='#'){if(idm[v.slice(1)])a.value='#'+idm[v.slice(1)];}else if(v.indexOf('url(')>=0)a.value=fx(v);}});c.querySelectorAll('svg style').forEach(e=>{e.textContent=fx(e.textContent);});}
    const A=[n,...n.querySelectorAll('*')],B=[c,...c.querySelectorAll('*')];if(A.length===B.length)for(let k=0;k<A.length;k++){if(B[k].matches&&B[k].matches(ACT))B[k]._o=A[k];else if(B[k].matches&&B[k].matches('svg.strip'))B[k]._os=A[k];}return c;}
  function giveBack(){}
  const words=el=>((el&&el.textContent)||'').trim().split(/\s+/).filter(Boolean).length;
  /* a picture for the opening: a known place's drawing, the neighbourhood's skyline, or the street drawn from above */
  function hero(R){
    /* a photograph of the place, where the card has one (head, or a figure of its own), goes first and fills the picture */
    const ph=R.querySelector(':scope>.ch img.ph,:scope>.ch img,:scope>.ctx img,:scope>figure.phf img,:scope>figure.photo img,:scope>section>figure.photo img');if(ph){const w=document.createElement('figure');w.className='ms-photo';const im=ph.cloneNode(true);im.removeAttribute('width');im.removeAttribute('height');w.appendChild(im);
      /* the photograph's credit stays with it, link and licence included */
      const fg=ph.closest('figure'),cr=(fg&&fg.querySelector('.phc,figcaption'))||R.querySelector(':scope>p.phc');if(cr){const c=document.createElement('figcaption');c.appendChild(take(cr));w.appendChild(c);st.cred=cr;}if(fg&&fg.parentNode===R)st.plan=fg;return w;}
    const art=R.querySelector(':scope>.ch.gl-art>.cg');if(art)return grd(art);
    /* a place's own plan, north up */
    const pl=[...R.children].find(n=>n.tagName==='SECTION'&&!n.classList.contains('ax')&&n.querySelector(':scope>svg,:scope>div>svg')&&!n.querySelector('svg.strip,.stp')&&!n.classList.contains('st-main')&&(n.textContent||'').trim().length<60);if(pl){const w=document.createElement('div');w.className='ms-plan ms-site';w.appendChild(take(pl));st.plan=pl;return w;}
    const sky=R.querySelector('.gsky');if(sky){const k=sky.cloneNode(true);k.classList.add('lv');k.removeAttribute('data-tip');k.onclick=()=>GROUND.rush(k,1300);return k;}
    const il=R.querySelector('.illthumb svg');if(il){const w=document.createElement('button');w.type='button';w.className='ms-plan ms-plan-b';const v=il.cloneNode(true);v.setAttribute('preserveAspectRatio','xMidYMid slice');w.appendChild(v);w.insertAdjacentHTML('beforeend','<span class="ms-plan-c">'+ic('full',14)+'<span>כל הרחוב מלמעלה</span></span>');w.onclick=e=>{e.stopPropagation();ILL.open();};return w;}
    const g=R.querySelector(':scope>.ch>.cg');return g?grd(g):null;}
  function grd(cg){const w=document.createElement('div');w.className='ms-art';const h=cg.closest('.ch');w.style.setProperty('--g',(h&&h.style.getPropertyValue('--g'))||'#f4e9dc');w.appendChild(cg.cloneNode(true));return w;}
  /* a guided story: the map is the picture, the text a card at the foot, one step to a slide */
  function buildStory(s){const R=s.root,hd=R.querySelector('header'),slides=[];const title=(hd.querySelector('h3')||{}).textContent||'';
    const cov=document.createElement('section');cov.className='ms-s ms-sc';cov.innerHTML='<span class="ms-k"></span><h2></h2><p class="ms-dek"></p><p class="ms-hint">בכל צעד המפה זזה איתכם.</p>';
    cov.querySelector('.ms-k').textContent=(hd.querySelector('.kick')||{}).textContent||'';cov.querySelector('h2').textContent=title;cov.querySelector('.ms-dek').textContent=(hd.querySelector('p')||{}).textContent||'';
    slides.push({el:cov,k:'cover',t:title});
    R.querySelectorAll('.st-step').forEach(n=>{const sl=document.createElement('section');sl.className='ms-s ms-sc';const c=take(n);c.classList.add('on','in','lv');const sn=c.querySelector('.st-n');if(sn)sn.remove();sl.appendChild(c);slides.push({el:sl,k:'step',sk:+n.dataset.k,t:(n.querySelector('h4')||{}).textContent||''});});
    const ft=R.querySelector('footer');if(ft){const sl=document.createElement('section');sl.className='ms-s ms-sc';sl.appendChild(take(ft));slides.push({el:sl,k:'end',t:title});}
    return{title,slides,back:null};}
  function build(s){if(s.from==='story')return buildStory(s);const R=s.root,head=R.querySelector(':scope>.ch,:scope>.ctx');if(!head)return null;
    const title=(head.querySelector('h3')||{}).textContent||'',kick=(head.querySelector('.k')||{}).textContent||'',sub=(head.querySelector('.sub,small')||{}).textContent||'';
    const slides=[];
    /* the opening */
    const cov=document.createElement('section');cov.className='ms-s ms-cover';const hv=hero(R);
    cov.innerHTML='<div class="ms-hero"></div><div class="ms-body"><span class="ms-k"></span><h2></h2><p class="ms-sub"></p></div>';
    if(hv)cov.querySelector('.ms-hero').appendChild(hv);else cov.querySelector('.ms-hero').remove();
    cov.querySelector('.ms-k').textContent=kick;cov.querySelector('h2').textContent=title;cov.querySelector('.ms-sub').textContent=sub;if(!kick)cov.querySelector('.ms-k').remove();
    const body=cov.querySelector('.ms-body'),lead=R.querySelector('p.verdict,.hp-lead,p.pl-lead');
    /* the scores come first where the card puts them first (a street, a station, a destination): they are the first screen */
    const around=R.querySelector(':scope>section.around'),first=!!(around||lead&&lead.closest('section.st-lead'));
    let sx=R.querySelector('.sx');if(sx&&sx.closest('section[hidden]'))sx=null;/* a park's residential score is hidden on desktop: not on the cover either */
    const lensBox=()=>{const crs=S.lens&&(around||sx&&sx.closest('section')||R).querySelector('.crs');if(!crs||crs.querySelector(':scope>.urb')||!crs.textContent.trim())return;
      const w=document.createElement('div');w.className='ms-lens';w.appendChild(take(crs));const b=document.createElement('button');b.type='button';b.className='ax-f ms-onm';b.textContent='להציג על המפה';b.onclick=e=>{e.stopPropagation();peek(true);};
      const d=document.createElement('div');d.className='ms-cdet';w.append(b,d);body.appendChild(w);fillDet(d,R);};
    if(around){body.appendChild(take(around));lensBox();sx=null;}else if(first&&sx){body.appendChild(take(sx));lensBox();}
    if(lead)body.appendChild(take(lead));
    const hs=R.querySelector('.hp-src');if(hs&&lead&&!lead.contains(hs)&&hs.closest('section')===lead.closest('section'))body.appendChild(take(hs));
    if(!first&&sx){body.appendChild(take(sx));lensBox();}
    /* the rest of the opening's own section: a before/after drawing goes to the top, anything else stays under the scores */
    const ls=lead&&lead.closest('section');if(ls&&ls.parentNode===R)[...ls.children].forEach(n=>{if(n===lead||n===hs||n.classList.contains('sx')||(lead&&n.contains(lead))||n.classList.contains('wk-open')||n.classList.contains('crs')&&!n.querySelector(':scope>.urb')||!(n.textContent||'').trim()&&!n.querySelector('svg,input'))return;
      /* a drawing of today and after inside a figure of its own: it is the picture, and its caption stays under the text */
      const fb=n.classList.contains('fxv')&&n.querySelector(':scope>.ba,:scope>.tflex');if(fb){let h=cov.querySelector('.ms-hero');if(!h){h=document.createElement('div');h.className='ms-hero';cov.prepend(h);}h.replaceChildren(take(fb));h.classList.add('ms-ba');[...n.children].forEach(q=>{if(q!==fb)body.appendChild(take(q));});return;}
      /* a proposal: its picture from the sidewalk is the picture of the slide, with the switch to the view from above under it */
      if(n.matches('.fx-look,.fx3')){let h=cov.querySelector('.ms-hero');if(!h){h=document.createElement('div');cov.prepend(h);}h.replaceChildren(take(n));h.className='ms-hero ms-eye';return;}
      if(n.classList.contains('ba')&&cov.querySelector('.ms-hero')){const h=cov.querySelector('.ms-hero');h.replaceChildren(take(n));h.classList.add('ms-ba');return;}
      if(n.classList.contains('ba')){const h=document.createElement('div');h.className='ms-hero ms-ba';h.appendChild(take(n));cov.prepend(h);return;}body.appendChild(take(n));});
    /* one source line under the opening, even when the section carries it twice */
    {const seen=new Set();cov.querySelectorAll('.hp-src').forEach(e=>{const t=e.textContent.trim();if(seen.has(t))e.remove();else seen.add(t);});}
    /* the walk is the foot's own button on every slide of a street */
    /* no opening paragraph: the claims themselves, as the opening's contents */
    const sec0=R.querySelector('section.ax[data-ax]');if((!lead||words(lead)<30)&&sec0){const ol=document.createElement('ol');ol.className='ms-idx';[...sec0.querySelectorAll('.ax-b .axb-t')].forEach((t,k)=>{const li=document.createElement('li');const b=document.createElement('button');b.type='button';b.textContent=t.textContent;b.onclick=e=>{e.stopPropagation();go(k+1);};li.appendChild(b);ol.appendChild(li);});if(ol.children.length)body.insertBefore(ol,sx&&!first?body.querySelector('.sx'):null);}
    slides.push({el:cov,k:'cover',t:title});
    /* with every proposal carried out, what changes here (387) is the second slide, before the claims */
    const scx=R.querySelector(':scope>.sc-x')||R.querySelector(':scope>#hfix:has(>.sc-x)');
    if(scx){const sl=document.createElement('section');sl.className='ms-s ms-sc';sl.appendChild(take(scx));slides.push({el:sl,k:'sec',t:title});}
    /* a way without cars (063): what is good, what is not and what would mend it is the second slide */
    const pfx=R.querySelector(':scope>.pfix');if(pfx){const sl=document.createElement('section');sl.className='ms-s ms-more';sl.innerHTML='<div class="ms-scroll"></div>';sl.firstChild.appendChild(take(pfx));slides.push({el:sl,k:'sec',t:title});}
    /* and the street before and after (386): the headline opens the cover, the two drawings are a slide of their own */
    const sct=R.querySelector(':scope>.sct');
    if(sct){const hd=sct.querySelector('.chg-head');if(hd)cov.querySelector('.ms-sub').after(take(hd));const sl=document.createElement('section');sl.className='ms-s ms-sc';sl.appendChild(take(sct));slides.push({el:sl,k:'sec',t:title});}
    /* one slide per claim, in the card's own ground and drawing */
    const sec=R.querySelector('section.ax[data-ax]'),bs=sec?[...sec.querySelectorAll('.ax-b')]:[];
    if(sec)[...sec.querySelectorAll('.ax-c')].forEach((a,i)=>{const sl=document.createElement('section');sl.className='ms-s ms-c';sl.style.setProperty('--g',a.style.getPropertyValue('--g')||'#fff');
      const sc=bs[i]&&bs[i].querySelector('.axb-s');const cs=document.createElement('div');cs.className='ax-cs';
      if(a.querySelector('.fx3'))sl.classList.add('ms-fx');else if(sc){const w=document.createElement('div');w.className='ms-scene';w.setAttribute('aria-hidden','true');w.appendChild(sc.cloneNode(true));sl.appendChild(w);}
      const ca=take(a);cs.appendChild(ca);sl.appendChild(cs);const r_=ca.querySelector('.ax-r');if(r_)fold(r_);
      slides.push({el:sl,k:'claim',i,t:(a.querySelector('.ax-h')||{}).textContent||'',b:bs[i],see:a.querySelector('.ax-see')});});
    /* what is left of the card: fixes, lists, destinations, the strip along the street, sources */
    const used=new Set([scx,sct,pfx,head,around,lead&&lead.closest('section'),sec,R.querySelector('#cdet'),st.plan,st.cred]);const rest=[...R.children].filter(n=>n.nodeType===1&&!used.has(n)&&!n.hidden&&!n.classList.contains('navb')&&!n.classList.contains('illthumb')&&!n.classList.contains('gsky')&&!n.classList.contains('crs')&&!n.classList.contains('wk-open')&&n.id!=='cdet'&&(n.textContent||'').trim());
    /* a card with no claims and hardly a word is one screen: its few facts stand under the title, and nothing moves on by itself */
    if(rest.length&&!sec&&words(body)<30&&!cov.querySelector('.ms-ba')){const w=document.createElement('div');w.className='ms-few';rest.forEach(n=>{const c=take(n);if((c.textContent||'').trim())w.appendChild(c);});body.appendChild(w);rest.length=0;}
    /* sources alone are no slide: they close the last one */
    if(rest.length&&rest.every(n=>n.classList.contains('foot'))){const l=slides[slides.length-1].el,w=document.createElement('div');w.className='ms-few ms-end';rest.forEach(n=>w.appendChild(take(n)));(l.querySelector('.ax-cs')||body).appendChild(w);rest.length=0;}
    if(rest.length){const m=document.createElement('section');m.className='ms-s ms-more';m.innerHTML='<div class="ms-scroll"><h3></h3></div>';m.querySelector('h3').textContent='עוד על '+title;const sc=m.querySelector('.ms-scroll');rest.forEach(n=>{const c=take(n);c.querySelectorAll('.sx').forEach(x=>{if(sx)x.remove();});if((c.textContent||'').trim())sc.appendChild(c);});let mt='עוד על '+title;
      /* a proposal: where it was tried is the subject of its last slide */
      {const p=sc.querySelector('.pf-w .pf-at');if(p){mt=p.textContent;p.remove();m.querySelector('h3').textContent=mt;}}slides.push({el:m,k:'more',t:mt});}
    const back=R.querySelector(':scope>.navb');return{title,slides,back:back?take(back):null};}
  /* the research note under a claim: one line that opens */
  function fold(p){if(p.dataset.mf)return;p.dataset.mf='1';const b=document.createElement('button');b.type='button';b.className='ms-src';b.textContent='מה המחקר אומר';b.onclick=e=>{e.stopPropagation();p.classList.toggle('open');b.hidden=true;};p.classList.add('ms-fold');p.before(b);}
  function shell(){box=document.createElement('div');box.className='ms';box.setAttribute('role','dialog');box.hidden=true;
    box.innerHTML='<div class="ms-top"><div class="ms-bars"></div><div class="ms-row"><div class="ms-ti"><b></b><span class="num"></span></div><span class="ms-bk"></span><button type="button" class="ms-i ms-m" aria-label="עוד אפשרויות">'+ic('more')+'</button><button type="button" class="ms-i ms-x" aria-label="סגירה, ובחזרה לכל העיר">'+ic('x')+'</button></div></div>'+
      '<div class="ms-track"></div>'+
      '<div class="ms-peek" hidden><div class="ms-pk"><button type="button" class="ms-pb"><b></b></button><button type="button" class="ms-i ms-px" aria-label="סגירה, ובחזרה לכל העיר">'+ic('x')+'</button></div><div class="ms-lg"></div><div class="ms-det"></div></div>'+
      '<div class="ms-menu" hidden><div class="ms-ln" role="group" aria-label="עדשה"></div><div class="ms-yr" role="group" aria-label="מתי"><button type="button" data-y="0">היום</button><button type="button" data-y="1">2031</button><button type="button" data-y="2">עם כל ההצעות</button></div><button type="button" data-a="share">לשתף</button><button type="button" data-a="full">הכרטיס המלא, בגלילה</button><button type="button" data-a="fb">משוב על הכרטיס</button></div>';
    document.body.appendChild(box);
    box.querySelector('.ms-x').onclick=box.querySelector('.ms-px').onclick=()=>close(true);box.querySelector('.ms-m').onclick=e=>{e.stopPropagation();menu();};
    box.querySelector('.ms-pb').onclick=()=>peek(false);
    /* the lens and the year, as in the masthead: a press there draws the card again and the story keeps its slide */
    box.querySelector('.ms-menu').addEventListener('click',e=>{const l=e.target.closest('[data-ml]'),y=e.target.closest('.ms-yr [data-y]');if(!l&&!y)return;e.stopPropagation();
      const o=l?[...document.querySelectorAll('#modes button[data-l]')].find(b=>(b.dataset.l||'')===l.dataset.ml):document.querySelector('#modes .yr button[data-y="'+y.dataset.y+'"]');if(o)o.click();setTimeout(menuSync,80);},true);
    box.querySelector('.ms-menu').onclick=e=>{const a=e.target.closest('[data-a]');if(!a)return;e.stopPropagation();const k=a.dataset.a;box.querySelector('.ms-menu').hidden=true;if(k==='share')SHARE.go();else if(k==='full')full();else{const b=st&&st.root.querySelector('.fb-hb');if(b)b.click();}};
    /* a press on a copy presses the original; a like keeps the mark it got in the card */
    /* on the window, before the page's own handlers on the document, so that a like or a feedback press is counted on the card's own element */
    window.addEventListener('click',e=>{if(!box||!e.target.closest||!box.contains(e.target))return;const t=e.target.closest(ACT);if(!t||!t._o||t.closest('.tflex')||t.dataset.lk)return;/* a drawing with its own buttons answers them itself, in the copy too */e.preventDefault();e.stopPropagation();const o=t._o;if(!o.isConnected)return;
      o.click();
      const mir=()=>{const grp=t.closest('.fb-lk,.sx,.ms-yr,.ms-lens');const L=grp?[...grp.querySelectorAll(ACT)]:[t];for(const c of L)if(c._o&&c.isConnected&&c._o.isConnected){c.className=c._o.className;const ap=c._o.getAttribute('aria-pressed');if(ap!=null)c.setAttribute('aria-pressed',ap);if(c._o.hasAttribute('hidden'))c.setAttribute('hidden','');else c.removeAttribute('hidden');}};setTimeout(mir,60);setTimeout(mir,400);
      /* a criterion of the open lens reads under its row, on the same screen; the lens itself opens there too */
      const box_=t.closest('.ms-lens');if(box_&&t.closest('.cr.click'))setTimeout(()=>{if(st&&box_.isConnected){const d=box_.querySelector('.ms-cdet');fillDet(d,st.root);if(!d.hidden)d.scrollIntoView({block:'nearest',behavior:calmUI()?'auto':'smooth'});}},80);
      if(t.closest('.ax-f.plain,.v3,.pf-chip'))setTimeout(()=>{if(st&&!st.pk)peek(true);else if(st&&st.pk)detail();},160);},true);
    gestures(box.querySelector('.ms-track'));}
  function menuSync(){if(!box)return;const m=box.querySelector('.ms-menu'),ln=m.querySelector('.ms-ln');if(!ln.children.length)ln.innerHTML=PROTO_LENSES.map(([k,l])=>'<button type="button" data-ml="'+(k||'')+'">'+esc(l)+'</button>').join('');
    ln.querySelectorAll('[data-ml]').forEach(b=>b.setAttribute('aria-pressed',String((b.dataset.ml||null)===(S.lens||null))));m.querySelectorAll('.ms-yr [data-y]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.y===YK())));}
  function menu(){const m=box.querySelector('.ms-menu');m.hidden=!m.hidden;menuSync();m.querySelector('[data-a="share"]').hidden=!SHARE.on;m.querySelector('[data-a="fb"]').hidden=!(st&&st.root.querySelector('.fb-hb'));}
  function open(s){if(!box)shell();st={key:s.key,root:s.root,from:s.from,slides:[],title:'',i:0,pk:false};const b=build(s);if(!b||!b.slides.length){giveBack();st=null;return;}
    st.slides=b.slides;st.title=b.title;st.b=b;}
  function mount(b,keepI){const tr=box.querySelector('.ms-track');tr.replaceChildren(...st.slides.map(x=>x.el));box.dataset.src=st.from;box.classList.toggle('ms-onmap',st.from==='story');document.documentElement.classList.toggle('ms-mst',st.from==='story');if(st.from==='story')requestAnimationFrame(()=>{if(st&&st.from==='story')occ(box.offsetHeight);});box.setAttribute('aria-label',st.title);
    box.querySelector('.ms-ti b').textContent=st.title;const bk=box.querySelector('.ms-bk');bk.replaceChildren();if(b&&b.back){b.back.classList.add('ms-back');bk.appendChild(b.back);}
    box.querySelector('.ms-bars').innerHTML=st.slides.map(()=>'<i><b></b></i>').join('');
    st.i=Math.min(keepI||0,st.slides.length-1);const was=!box.hidden;box.hidden=false;box.style.transform='';box.style.borderRadius='';box.classList.remove('out');if(!was&&!calmUI()){box.classList.remove('enter');void box.offsetWidth;box.classList.add('enter');}
    if(!was)st.m0=performance.now();document.documentElement.classList.add('ms-on');strips(tr);go(st.i,true);}
  /* the story hides the whole map: not while it comes in, not while a finger pulls it down, and never the guided story, which leaves the map in view */
  const covers=()=>!!st&&!box.hidden&&!st.pk&&st.from!=='story'&&!box.style.transform&&performance.now()-(st.m0||0)>450;
  function go(i,now){if(!st)return;i=Math.max(0,Math.min(st.slides.length-1,i));const prev=st.i;st.i=i;
    st.slides.forEach((x,k)=>{x.el.classList.toggle('on',k===i);x.el.classList.toggle('past',k<i);x.el.classList.toggle('next',k>i);x.el.setAttribute('aria-hidden',String(k!==i));
      const a=x.el.querySelector('.ax-c');if(a){a.classList.toggle('lv',k===i);if(k===i){a.classList.add('in');if(!now&&prev!==i)GROUND.rush(a,1100);}}
      const sk=x.el.querySelector('.gsky');if(sk)sk.classList.toggle('lv',k===i);const sc=x.el.querySelector('.ms-scene');if(sc)sc.classList.toggle('lv',k===i);});
    const s=st.slides[i],n=st.slides.length;if(st.from==='story'&&s.k==='step'&&STORY.act!==s.sk)STORY.step(s.sk);
    box.querySelector('.ms-ti .num').textContent=n>1?(i+1)+' מתוך '+n:'';const B=box.querySelector('.ms-bars');B.style.visibility=n>1?'':'hidden';B.querySelectorAll('b').forEach((b,k)=>{b.style.transform='scaleX('+(k<=i?1:0)+')';});
    const sc=s.el.querySelector('.ms-scroll,.ms-body,.ax-cs');if(sc)sc.scrollTop=0;
    if(st.pk)showOnMap();nav();}
  /* ---------- the bar at the foot ---------- */
  let nv=null;const touring=()=>document.documentElement.classList.contains('tour');
  /* the way into the street from what is on the screen: the place of the claim, the street after the proposal, or the street of the card */
  const seeBtn=()=>{if(!st||st.from==='story')return null;const s=st.slides[st.i];return s.see||st.root.querySelector('.fx-in,.wk-open')||st.root.querySelector('.ax-see');};
  const last=()=>{let n=st.slides.length-1;while(st.pk&&n>0&&st.slides[n].k==='more')n--;return n;};
  function nav(){const w=on()&&WSTAGE.on&&!touring(),vis=on()&&!touring()&&!!(w||st&&!box.hidden);if(!nv){if(!vis)return;nv=document.createElement('nav');nv.className='mn';nv.setAttribute('aria-label','איך מסתכלים, ומעבר בין החלקים');
      nv.innerHTML='<button type="button" class="mn-p">'+ic('pv')+'<span>הקודם</span></button><div class="mn-t" role="group"><button type="button" data-v="map">'+ic('map',20)+'<span>מפה</span></button><button type="button" data-v="text">'+ic('text',20)+'<span>הסבר</span></button><button type="button" data-v="street">'+ic('walk',20)+'<span>ברחוב</span></button></div><button type="button" class="mn-n"><span>הבא</span>'+ic('nx')+'</button>';
      nv.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.v)view(b.dataset.v);else step(b.classList.contains('mn-n')?1:-1);});document.body.appendChild(nv);}
    nv.hidden=!vis;document.documentElement.classList.toggle('mnv',vis);if(!vis)return;
    const v=w?'street':st.pk?'map':'text',guided=!w&&st.from==='story',c=w&&WALK.cur;nv.querySelector('.mn-t').hidden=guided;nv.querySelectorAll('[data-v]').forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.v===v));});
    nv.querySelector('[data-v="street"]').hidden=!w&&!seeBtn();nv.querySelector('[data-v="text"]').hidden=nv.querySelector('[data-v="map"]').hidden=w&&!src();
    const p=nv.querySelector('.mn-p'),n=nv.querySelector('.mn-n');p.disabled=w?!c||c.i<=0:st.i<=0;n.disabled=w?!c||c.i>=c.B.length-1:st.i>=last();p.style.visibility=n.style.visibility=!w&&st.slides.length<2?'hidden':'';p.setAttribute('aria-label',w?'הבלוק הקודם':'החלק הקודם');n.setAttribute('aria-label',w?'הבלוק הבא':'החלק הבא');}
  function step(d){if(WSTAGE.on){WALK.go(WALK.cur.i+d);return;}if(!st)return;const n=Math.max(0,Math.min(last(),st.i+d));if(st.pk)undetail();go(n,st.pk);}
  /* from one way of looking to another: the slide is kept, also while one is in the street */
  function view(v){if(WSTAGE.on){if(v==='street')return;const k=src();back=k?{key:k.key,i:back&&back.key===k.key?back.i:0,pk:v==='map'}:null;setDrawer(false);return;}
    if(!st)return;if(v==='map')peek(true);else if(v==='text')peek(false);else{const b=seeBtn(),q={key:st.key,i:st.i,pk:false};if(b){back=q;b.click();}}}
  /* a finger on the story. Sideways the slide follows the finger and the next one comes in beside it; down the whole story follows it and
     lets go past a third of the way or on a flick. A press on a number says what it means */
  function gestures(el){let p=null;const quiet=t=>t.closest('a,button,input,select,label,summary,details,[role=button],svg.strip,.v3,.fb-lk,.ms-scroll .srank,.ms-scroll .dests,.ms-fold.open');
    const W_=()=>el.clientWidth||innerWidth,H_=()=>box.clientHeight||innerHeight;
    const nb=dx=>{if(!st)return null;const k=st.i+(dx>0?1:-1);return st.slides[k]?st.slides[k].el:null;};
    const start=(x,y,t,id)=>{if(!st)return;const tq=t.closest('.ms-s [data-tip]');p={x,y,t:performance.now(),q:!!quiet(t),nos:!!t.closest('svg.strip,input[type=range],.ba,.ms-scroll .srank'),tip:tq&&!tq.matches('.ms-s,p,section,article,.ax-cs,.ms-body')&&(tq.textContent||'').length<60?tq.dataset.tip:'',id,sc:t.closest('.ms-scroll,.ms-body,.ax-cs'),lx:x,ly:y,lt:performance.now(),vx:0,vy:0,ax:null};};
    const move=(x,y)=>{if(!p||!st)return;const now=performance.now(),d=Math.max(1,now-p.lt);p.vx=.8*(x-p.lx)/d+.2*p.vx;p.vy=.8*(y-p.ly)/d+.2*p.vy;p.lx=x;p.ly=y;p.lt=now;const dx=x-p.x,dy=y-p.y;
      if(!p.ax&&(Math.abs(dx)>12||Math.abs(dy)>12)){const top=!p.sc||p.sc.scrollTop<=1;p.ax=Math.abs(dx)>Math.abs(dy)*1.1?(p.nos?'none':'x'):(dy>0&&top&&st.from!=='story'?'y':'none');if(p.ax!=='none')box.classList.add('drag');}
      if(calmUI())return;
      if(p.ax==='x'){const cur=st.slides[st.i].el,n=nb(dx),w=W_();let t=dx;if(!n)t=dx*.3;cur.style.transform='translateX('+t+'px)';
        if(n){if(p.peer&&p.peer!==n){p.peer.classList.remove('peer');p.peer.style.transform='';}p.peer=n;n.classList.add('peer');n.style.transform='translateX('+(t+(dx>0?-w:w))+'px)';}}
      else if(p.ax==='y'){const k=Math.max(0,dy);box.style.transform='translateY('+k+'px) scale('+(1-Math.min(.08,k/H_()*.2)).toFixed(4)+')';box.style.borderRadius=Math.min(18,k/6)+'px';}};
    const settle=()=>{el.querySelectorAll('.ms-s').forEach(s=>{s.style.transform='';s.classList.remove('peer');});box.classList.remove('drag');};
    const end=(x,y,cancel)=>{if(!p)return;const dx=x-p.x,dy=y-p.y,dt=performance.now()-p.t,q=p;p=null;if(!st){settle();return;}
      const ax=Math.abs(dx),ay=Math.abs(dy);
      if(q.ax==='y'){box.classList.remove('drag');if(!cancel&&(dy>H_()*.3||q.vy>.6&&dy>40)){close(true,true);return;}box.style.transform='';box.style.borderRadius='';return;}
      if(q.ax==='x'){const w=W_(),n=nb(dx),ok=!cancel&&n&&(ax>w*.28||Math.abs(q.vx)>.45&&ax>24);
        /* the slides go on from where the finger left them: the classes move them and the inline position is dropped in the same frame */
        box.classList.remove('drag');if(ok){const to=st.i+(dx>0?1:-1);go(to);requestAnimationFrame(()=>{el.querySelectorAll('.ms-s').forEach(s=>{s.style.transform='';s.classList.remove('peer');});});}
        else{const cur=st.slides[st.i].el;cur.style.transform='';if(q.peer){q.peer.style.transform='';const pe=q.peer;setTimeout(()=>pe.classList.remove('peer'),360);}}return;}
      settle();if(!cancel&&!q.q&&q.tip&&ax<10&&ay<10&&dt<400)toast(q.tip);};
    /* fingers by touch events, which still end after the page scrolled a little; a mouse by pointer events */
    el.addEventListener('touchstart',e=>{if(e.touches.length!==1){p=null;return;}const t=e.touches[0];start(t.clientX,t.clientY,e.target,'t');},{passive:true});
    el.addEventListener('touchmove',e=>{const t=e.touches[0];if(!t)return;move(t.clientX,t.clientY);if(p&&(p.ax==='x'||p.ax==='y')&&e.cancelable)e.preventDefault();},{passive:false});
    el.addEventListener('touchend',e=>{const t=e.changedTouches[0];if(t&&p&&p.id==='t'){const tg=e.target;end(t.clientX,t.clientY,false);if(!quiet(tg)&&e.cancelable)e.preventDefault();}});
    el.addEventListener('touchcancel',()=>{if(p&&p.id==='t')end(p.lx,p.ly,true);});
    el.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button>0)return;start(e.clientX,e.clientY,e.target,'m');});
    el.addEventListener('pointermove',e=>{if(p&&p.id==='m')move(e.clientX,e.clientY);});
    el.addEventListener('pointerup',e=>{if(p&&p.id==='m')end(e.clientX,e.clientY,false);});
    el.addEventListener('contextmenu',e=>e.preventDefault());}
  /* a strip along the street, in a copy: the finger's place is passed to the card's own strip, which marks the map and names the place,
     and the copy shows what the card's strip says */
  function strips(root){root.querySelectorAll('svg.strip').forEach(c=>{const o=c._os;if(!o||c._sb)return;c._sb=1;const cb=c.closest('.stp'),ob=o.closest('.stp');
    const mir=()=>{if(!cb||!ob)return;const oa=ob.querySelector('.at'),ca=cb.querySelector('.at'),od=ob.querySelector('.dist-t'),cd=cb.querySelector('.dist-t'),om=ob.querySelector('.mk'),cm=cb.querySelector('.mk'),ow=ob.querySelector('.stw'),cw=cb.querySelector('.stw');
      if(oa&&ca){ca.innerHTML=oa.innerHTML;ca.hidden=oa.hidden;}if(od&&cd)cd.hidden=od.hidden;if(om&&cm){cm.setAttribute('x',om.getAttribute('x'));cm.setAttribute('visibility',om.getAttribute('visibility'));}if(ow&&cw){cw.className=ow.className;cw.style.right=ow.style.right;}};
    const fw=(type,ev)=>{const b=c.getBoundingClientRect(),ob_=o.getBoundingClientRect();if(!b.width||!ob_.width)return;const x=ob_.left+(ev.clientX-b.left)/b.width*ob_.width,y=ob_.top+ob_.height/2;
      o.dispatchEvent(new (type==='click'?MouseEvent:PointerEvent)(type,{clientX:x,clientY:y,bubbles:true,pointerType:'touch'}));mir();};
    let sx0=0;c.addEventListener('pointerdown',e=>{sx0=e.clientX;fw('pointermove',e);});c.addEventListener('pointermove',e=>fw('pointermove',e));
    c.addEventListener('click',e=>{e.stopPropagation();fw('click',e);if(st&&!st.pk)setTimeout(()=>{if(st&&!st.pk)peek(true);},250);});});}
  /* what a number means, on a press: a phone has no hover */
  let tt=0;function toast(t){let e=box.querySelector('.ms-toast');if(!e){e=document.createElement('div');e.className='ms-toast';e.setAttribute('role','status');box.appendChild(e);e.onclick=ev=>{ev.stopPropagation();e.hidden=true;};}
    e.textContent=t;e.hidden=false;clearTimeout(tt);tt=setTimeout(()=>{e.hidden=true;},Math.min(9000,2500+t.length*45));}
  /* the claim on the map: the story shrinks to a bar and the map shows what the slide says */
  /* what the card itself shows on the map, on the slides that are not a claim: a crossing and an idea have a scene of their own, any other proposal is framed */
  function ownScene(){const n=S.ent,f=n&&n.t==='fix'?FIXES[n.i]:null;if(n&&n.t==='strong'){const t=fitBB(FIT,12);flyTo(t.cx,t.cy,t.s,400);return;}if(f&&f.proof){ARG.show(IDEA.scene(f));return;}if(n&&n.t==='xcand'){ARG.show(XC.scene(XCAND[n.i]));return;}ARG.drop();const o=openFix();if(o&&o.ed.length)fitEdges(o.ed,o.ed.length>12?160:120);}
  function showOnMap(){const s=st.slides[st.i];if(s.k==='claim'&&s.b){busy++;s.b.click();flush();busy--;}else{if(st.pk)occ(box.querySelector('.ms-peek').offsetHeight+16+NAVH());ownScene();}
    box.querySelector('.ms-pb b').textContent=s.k==='cover'?st.title:s.t;
    /* what the lines and the marks on the map are: the map's own key, inside the bar */
    updateLegend();const L=$('#legend'),g=box.querySelector('.ms-lg');g.innerHTML=L&&L.style.display!=='none'?L.innerHTML:'';g.querySelectorAll('button').forEach(b=>b.remove());g.hidden=!g.textContent.trim();if(st.pk)occ(box.querySelector('.ms-peek').offsetHeight+16+NAVH());}
  /* the map frames what it shows above whatever covers its foot: the panel's height is what it reads, so the hidden panel takes the height of the story's bar */
  function occ(px){const P=$('#panel');if(!P)return;if(px==null){if(typeof setSheet==='function')setSheet(SHEET);}else P.style.height=Math.round(px)+'px';}
  const NAVH=()=>nv&&!nv.hidden?nv.offsetHeight:0;
  /* the phone's back button: from the map or the street to the words, and only then out of the card */
  let deep=null;
  function dive(){if(!deep)deep=BACK.open(()=>{deep=null;if(WSTAGE.on)view('text');else if(st&&st.pk)peek(false);},()=>{deep=null;});}
  function rise(){const h=deep;deep=null;if(h)BACK.shut(h);}
  function peek(v){if(!st)return;if(v)dive();else rise();st.pk=v;box.classList.toggle('pk',v);box.querySelector('.ms-peek').hidden=!v;document.documentElement.classList.toggle('ms-pk',v);nav();if(v){showOnMap();detail();}else{occ(null);undetail();}dirty=true;}
  /* the detail of the criterion that is open in the card, copied to a place in the story */
  function fillDet(h,root){const d=$('#cdet');h.replaceChildren();if(!d||d.hidden||!d.innerHTML.trim()||!root.contains(d)){h.hidden=true;return false;}h.hidden=false;h.appendChild(take(d));strips(h);return true;}
  /* a criterion opened from the story (the noise along the street, a lens) reads in the bar on the map */
  function detail(){if(fillDet(box.querySelector('.ms-det'),st.root)&&st.pk)occ(box.querySelector('.ms-peek').offsetHeight+16+NAVH());}
  function undetail(){if(!box)return;const h=box.querySelector('.ms-det');h.replaceChildren();h.hidden=true;}
  /* the old card, scrolled in the panel */
  function full(){if(!st)return;dismissed=st.key;rise();hide();if(typeof setSheet==='function')setSheet(2);}
  function hide(){if(!st)return;if(st.pk){st.pk=false;box.classList.remove('pk');box.querySelector('.ms-peek').hidden=true;document.documentElement.classList.remove('ms-pk');}undetail();giveBack();box.hidden=true;box.querySelector('.ms-track').replaceChildren();const wasMap=box.classList.contains('ms-onmap')||document.documentElement.classList.contains('ms-pk');document.documentElement.classList.remove('ms-on','ms-mst');box.classList.remove('ms-onmap');if(wasMap)occ(null);st=null;nav();}
  function close(all,anim){if(anim&&box&&!calmUI()&&st){box.classList.add('out');box.style.transform='';box.style.borderRadius='';setTimeout(()=>{box.classList.remove('out');close(all);},240);return;}const s=st;rise();back=null;hide();if(!s)return;dismissed=null;if(s.from==='city'){city=false;if(typeof setSheet==='function')setSheet(0);return;}if(!all)return;if(s.from==='story'){STORY.list();if(typeof setSheet==='function')setSheet(1);return;}if(s.from==='card')closeCard();else{const x=$('#hood-x');if(x)x.click();else selectHood(-1);}if(typeof setSheet==='function')setTimeout(()=>{if(!st&&on())setSheet(0);},60);}
  /* follow the card: a new one opens a story, a card drawn again (a lens, the year) keeps the slide, none closes it */
  function sync(){deb=0;if(busy)return;if(touring()||WSTAGE.on){if(st)hide();nav();return;}if(!on()){if(st)hide();dismissed=null;nav();return;}const s=src();
    if(!s){if(st)hide();dismissed=null;back=null;cityBtn();nav();return;}if(s.key===dismissed){nav();return;}dismissed=null;
    const q=back&&back.key===s.key?back:st&&st.key===s.key?{i:st.i,pk:st.pk}:null;back=null;if(st)undetail();busy++;open(s);flush();busy--;if(!st)return;mount(st.b,q?q.i:0);if(q&&q.pk)peek(true);}
  function queue(){if(busy)return;if(!deb)deb=setTimeout(sync,90);}
  function init(){if(!mq)return;obs=new MutationObserver(queue);['#card','#mbody','#stbody'].forEach(q=>{const n=$(q);if(n)obs.observe(n,{childList:true});});obs.observe($('#panel'),{attributes:true,attributeFilter:['data-tab']});
    home();
    mq.addEventListener?mq.addEventListener('change',()=>{queue();street();}):mq.addListener(()=>{queue();street();});
    /* a link in the story's text that lights a place leaves the story on the map; one that opens another card opens its story */
    window.addEventListener('click',e=>{if(!st||!e.target.closest)return;const t=e.target.closest('.ms a.ml');if(!t)return;const k=st.key;setTimeout(()=>{if(st&&st.key===k&&!st.pk)peek(true);else if(st&&st.pk){undetail();detail();}},140);},true);
    new MutationObserver(street).observe(mapEl,{attributes:true,attributeFilter:['class']});
    document.addEventListener('keydown',e=>{if(!st||box.hidden)return;if(e.key==='ArrowLeft'){go(st.i+1);e.preventDefault();}else if(e.key==='ArrowRight'){go(st.i-1);e.preventDefault();}},true);
    queue();}
  /* the street from above on a phone: the drawing at its own scale, a finger's width per house, scrolled along the street. The strip on
     top is the whole street with the part on screen framed; a press on it goes there. "ללכת מכאן" goes down to the street at the
     block in the middle of the screen */
  const ILL=(()=>{let el=null,r=null,W_=0,L=0,R_=14,LW=106,lay=null;
    /* the drawing's own ids (clip paths, symbols) get a suffix, because the drawer under the map holds the same ids at its own width */
    let nid=0;const uniq=h=>{const t='-m'+(++nid);const ids=new Set();h.replace(/\bid="([^"]+)"/g,(_,x)=>{ids.add(x);return _;});for(const x of ids){const q=x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');h=h.replace(new RegExp('\\bid="'+q+'"','g'),'id="'+x+t+'"').replace(new RegExp('#'+q+'([")])','g'),'#'+x+t+'$1');}return h;};
    const draw=(r,w)=>{const iw=w-LW-R_-14,X=pos=>w-LW-((pos+25)/Math.max(r.len,50))*iw,BB=roadBusBins(r),HH=illHeight(r);const P=uniq('<svg viewBox="0 0 '+w+' '+HH+'" width="'+w+'" height="'+HH+'" style="direction:ltr;display:block" role="img" aria-label="'+esc(r.name)+' מלמעלה">'+illBody(r,w,LW,iw,X,HH,BB)+'</svg><!--key-->'+illKey()).split('<!--key-->');return[P[0],iw,HH,P[1]];};
    function open(){r=S.prof;if(!r)return;if(!el){el=document.createElement('div');el.className='mill';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');document.body.appendChild(el);}
      W_=Math.round(clamp(r.len*.55+150,innerWidth*1.4,9000));const[sv,iw,HH,key]=draw(r,W_);L=iw;const ov=uniq(sv.replace(/ width="\d+" height="\d+"/,' preserveAspectRatio="none"'));
      el.innerHTML='<div class="mill-top"><div><b></b><small>גוללים לאורך הרחוב · כל פס: 50 מ׳</small></div><button type="button" class="ms-i mill-x" aria-label="סגירה">'+ic('x')+'</button></div>'+
        '<div class="mill-ov" aria-label="הרחוב כולו">'+ov+'<i class="mill-fr"></i></div><div class="mill-sc" dir="rtl"><div class="mill-in" style="width:'+W_+'px">'+sv+'</div></div>'+
        key+'<div class="mill-foot"><span class="mill-at"></span><button type="button" class="mill-go">'+ic('walk')+'<span>'+(S.lens==='bike'?'לרכוב מכאן':'ללכת מכאן')+'</span></button></div>';
      el.querySelector('.mill-top b').textContent=r.name+' מלמעלה';el.hidden=false;if(!lay)lay=BACK.open(()=>{lay=null;close();},()=>{lay=null;close();});document.documentElement.classList.add('mill-on');
      const sc=el.querySelector('.mill-sc'),fr=el.querySelector('.mill-fr'),ovb=el.querySelector('.mill-ov'),at=el.querySelector('.mill-at');
      /* the drawing as large as the screen lets it be, up to 1.8 times its own size */
      const k=clamp((sc.clientHeight-16)/HH,1,1.5),svg=el.querySelector('.mill-in>svg');svg.setAttribute('width',Math.round(W_*k));svg.setAttribute('height',Math.round(HH*k));el.querySelector('.mill-in').style.width=Math.round(W_*k)+'px';
      /* where on the street the middle of the screen is, in metres from its start (the drawing starts on the right) */
      const posAt=()=>{const vw=sc.clientWidth,fromR=(Math.abs(sc.scrollLeft)+vw/2)/k;return clamp((fromR-LW)/L*r.len-25,0,r.len);};
      const paint=()=>{const vw=sc.clientWidth,f=Math.abs(sc.scrollLeft)/(W_*k),fw=vw/(W_*k);fr.style.right=(f*100).toFixed(2)+'%';fr.style.width=(fw*100).toFixed(2)+'%';at.textContent=nearXs(r,posAt());};
      sc.addEventListener('scroll',()=>requestAnimationFrame(paint),{passive:true});requestAnimationFrame(paint);
      const jump=e=>{const b=ovb.getBoundingClientRect(),f=clamp((b.right-e.clientX)/b.width,0,1);sc.scrollTo({left:-(f*W_*k-sc.clientWidth/2),behavior:'auto'});};
      ovb.addEventListener('pointerdown',e=>{jump(e);ovb.setPointerCapture&&ovb.setPointerCapture(e.pointerId);});ovb.addEventListener('pointermove',e=>{if(e.buttons)jump(e);});
      el.querySelector('.mill-x').onclick=()=>close();
      el.querySelector('.mill-go').onclick=()=>{const pos=posAt(),B=SEC.blocks(r);let k=B.findIndex(b=>pos>=b.a&&pos<b.b);if(k<0)k=0;close(()=>WALK.open(r,k));};
      if(!calmUI()){el.classList.remove('enter');void el.offsetWidth;el.classList.add('enter');}}
    function close(then){if(!el)return;el.hidden=true;document.documentElement.classList.remove('mill-on');const h=lay;lay=null;if(h)BACK.shut(h,then);else if(then)then();}
    return{open,close,get on(){return !!(el&&!el.hidden);}};})();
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
    if(w){if(!touring()){if(st&&!back)back={key:st.key,i:st.i,pk:false};if(src())dive();}if(st)hide();window.scrollTo(0,0);W3.fit();if(!wraf)wraf=requestAnimationFrame(W3.tick);}else{W3.out();if(wraf){cancelAnimationFrame(wraf);wraf=0;}if(deep&&!(back&&back.pk))rise();queue();}nav();}
  const W3={fit(){const b=$('#w3');if(!b||b.querySelector('.m3-top'))return;
      b.insertAdjacentHTML('beforeend','<div class="m3-top"><b class="m3-n"></b><span class="m3-s num"></span><i class="m3-pr"><b></b></i></div><button type="button" class="ms-i m3-more" aria-label="עוד אפשרויות">'+ic('more')+'</button><button type="button" class="ms-i m3-x" aria-label="סגירה, ובחזרה לכל העיר">'+ic('x')+'</button><div class="m3-sheet" hidden><div class="m3-g"></div></div>');
      const sh=b.querySelector('.m3-sheet'),g=sh.querySelector('.m3-g');
      /* the controls that are not needed at every step go to one sheet: the time of day, turning around, the other sidewalk, the pace, what is real here */
      const mk=(t,f)=>{const x=document.createElement('button');x.type='button';x.className='m3-b';x.textContent=t;x.onclick=e=>{e.stopPropagation();f();};g.appendChild(x);};
      const tm=b.querySelector('.w3-time');if(tm){g.appendChild(tm);}
      mk('להסתובב',()=>{b.querySelector('#w3-turn').click();sh.hidden=true;});mk('לצד השני של הרחוב',()=>{b.querySelector('#w3-side').click();sh.hidden=true;});mk('קצב',()=>{b.querySelector('#w3-rate').click();W3.tick(true);});
      mk('מה אמיתי כאן',()=>{const q=b.querySelector('.w3-q');let p=g.querySelector('.m3-tip');if(!p){p=document.createElement('p');p.className='m3-tip';p.textContent=q?q.dataset.tip:'';g.appendChild(p);}else p.remove();});
      mk('הרחוב מלמעלה',()=>{sh.hidden=true;ILL.open();});mk('הבלוק מלמעלה והגרפים',()=>{sh.hidden=true;document.documentElement.classList.toggle('mw3-dr');});
      b.querySelector('.m3-x').onclick=()=>{back=null;rise();setDrawer(false);closeCard();setTimeout(()=>{if(!st&&on())setSheet(0);},60);};
      b.querySelector('.m3-more').onclick=e=>{e.stopPropagation();sh.hidden=!sh.hidden;};sh.onclick=e=>{if(e.target===sh)sh.hidden=true;};},
    out(){document.documentElement.classList.remove('mw3-dr');const b=$('#w3');if(b){const sh=b.querySelector('.m3-sheet');if(sh)sh.hidden=true;}},
    tick(force){wraf=0;if(!document.documentElement.classList.contains('mw3'))return;const b=$('#w3');if(b&&WSTAGE.r){const r=WSTAGE.r,v=WSTAGE.view,s=v&&v.state?v.state().s:0,n=b.querySelector('.m3-n');
        if(n&&n.textContent!==r.name)n.textContent=r.name;const sp=b.querySelector('.m3-s'),nt=WSTAGE.note,t=nt||nice(Math.round(s/10)*10)+' מ׳ מתוך '+nice(Math.round(r.len/10)*10)+(WSTAGE.mode==='ride'?' · רכיבה':' · הליכה');if(sp&&sp.textContent!==t){sp.textContent=t;sp.classList.toggle('on',!!nt);}if(nv&&WALK.cur&&nv._i!==WALK.cur.i){nv._i=WALK.cur.i;nav();}
        const pr=b.querySelector('.m3-pr b');if(pr)pr.style.transform='scaleX('+clamp(r.len?s/r.len:0,0,1).toFixed(3)+')';
        const rt=b.querySelector('.m3-b:nth-of-type(3)');const rr=b.querySelector('#w3-rate');if(rt&&rr)rt.textContent='קצב: '+rr.textContent;}
      if(force!==true)wraf=requestAnimationFrame(()=>setTimeout(W3.tick,240));}};
  return{covers,init,sync,on,get st(){return st;},go:i=>go(i),peek,close,full};})();
/* mobile: end */
