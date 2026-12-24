/* feedback: begin */
/* section 35: feedback on any text, element or whole card. One small button in every card header opens a sheet:
   what it is about (the card, its score, a lens, a paragraph, a fix, the drawing, a number), what kind of feedback,
   a few follow-up questions that fit that kind, and free text. Each record keeps the context it was written in
   (the entity and its stable ids, the text as shown, lens, year, map view, build) so it can be checked later.
   Records go to the artifact's database (collection "feedback"); without it they wait in this browser and are sent
   on the next visit that has it. Nothing here touches the renderers: targets are found in the DOM they produce. */
const FB=(()=>{try{
  /* where to send: the artifact's database on the Claude page; on a copy of the site on its own https domain, the site's
     own endpoint (api/feedback.js, a Vercel function that keeps each note in the project's Blob store); on a developer's
     own machine, this browser only */
  const HTTP=!(window.claude&&window.claude.use)&&location.protocol==='https:'&&!/claude/.test(location.hostname);
  const KEY='atlas-fb-v1',SCOPES=[['#card','card'],['#mbody','area'],['#stbody','story'],['#drawer','walk']];
  const T=s=>String(s==null?'':s).replace(/\s+/g,' ').trim();
  const cut=(s,n)=>{s=T(s);return s.length>n?s.slice(0,n-1)+'…':s;};
  const ls={get(){try{return JSON.parse(localStorage.getItem(KEY)||'{}');}catch(e){return {};}},set(o){try{localStorage.setItem(KEY,JSON.stringify(o));}catch(e){}}};
  let mem=ls.get();mem.q=mem.q||[];mem.d=mem.d||{};mem.s=mem.s||[];
  const save=()=>{ls.set(mem);try{const h=window.claude&&window.claude.hot;if(h&&h.snapshot)h.snapshot(()=>({fb:{q:mem.q,d:mem.d}}));}catch(e){}};
  try{const h=window.claude&&window.claude.hot;if(h&&h.ready)h.ready(d=>{if(d&&d.fb){mem.q=d.fb.q||mem.q;mem.d=Object.assign({},d.fb.d||{},mem.d);ls.set(mem);}});}catch(e){}

  /* ---------- the database, when this view has one ---------- */
  let DB=null,dbTried=false;
  function db(){if(dbTried)return Promise.resolve(DB);dbTried=true;
    if(HTTP){DB={http:1};flush();return Promise.resolve(DB);}
    const c=window.claude;if(!c||!c.use)return Promise.resolve(null);
    return Promise.race([c.use('db').catch(()=>null),new Promise(r=>setTimeout(()=>r(null),20000))]).then(d=>{DB=d||null;if(DB)flush();return DB;});}
  async function put(rec){const d=await db();if(!d)throw {code:'no_db'};
    if(d.http){const r=await fetch('/api/feedback',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(rec)});if(!r.ok)throw {code:'http_'+r.status};
      /* a copy of what was sent, so "my notes" can list it: the site's endpoint lets no one read the notes back */
      mem.s=[rec].concat(mem.s.filter(x=>x.id!==rec.id)).slice(0,150);save();return;}
    try{await d.doc('feedback/'+rec.id).set(rec);}catch(e){if(e&&e.code==='unavailable'){await new Promise(r=>setTimeout(r,800+Math.random()*800));await d.doc('feedback/'+rec.id).set(rec);}else throw e;}}
  let flushing=false;async function flush(){if(flushing||!DB||!mem.q.length)return;flushing=true;
    try{while(mem.q.length){await put(mem.q[0]);mem.q.shift();save();}}catch(e){}flushing=false;hdr();}
  async function list(){const d=await db();const local=mem.q.map(r=>({...r,_local:1}));if(!d)return {rows:local,db:false};
    if(d.http)return {rows:local.concat(mem.s.filter(r=>r.cat!=='like')),db:true,own:true};
    try{const s=await Promise.race([d.collection('feedback').orderBy('at','desc').limit(300).get(),new Promise((_,j)=>setTimeout(()=>j({code:'timeout'}),10000))]);
      return {rows:local.concat(s.docs.map(x=>({...x.data(),id:x.id}))),db:true};}catch(e){return {rows:local,db:false,err:e&&e.code};}}

  /* build: the first 12 hex of the SHA-256 of app.js, the same hash as tools/live-manifest.txt */
  let BUILD=null;function build(){if(BUILD)return Promise.resolve(BUILD);
    return fetch('app.js').then(r=>r.arrayBuffer()).then(b=>crypto.subtle.digest('SHA-256',b)).then(h=>BUILD=[...new Uint8Array(h)].slice(0,6).map(x=>x.toString(16).padStart(2,'0')).join('')).catch(()=>BUILD='unknown');}

  /* ---------- targets: the blocks of a card that feedback can be about ---------- */
  
  const secLbl=el=>{const s=el.closest('section');const l=s&&s.querySelector(':scope>.lbl span');return l?T(l.textContent):'';};
  const RULES=[
    ['.sx-t',el=>({k:'score',l:'הציון ('+T(el.querySelector('b').textContent)+')'})],
    ['.cr.lens',el=>({k:'lens',l:'ציון '+T((el.querySelector('.cn')||el).textContent)})],
    ['.cr',el=>({k:'data',l:T((el.querySelector('.cn')||el).textContent)})],
    ['p.lsent',el=>{let p=el.previousElementSibling;while(p&&!p.matches('.cr'))p=p.previousElementSibling;return {k:'text',l:'המשפט על '+(p?T((p.querySelector('.cn')||p).textContent):'העדשה')};}],
    ['p.verdict',el=>({k:'text',l:scopeOf(el)[1]==='card'&&curEnt().t==='fix'?'תיאור ההצעה':'הפסקה הפותחת'})],
    ['.hp-txt p',el=>({k:'text',l:'פסקת הפתיחה'})],
    ['p.uline',el=>({k:'text',l:'ממה בנוי הציון'})],
    ['.ax-p',el=>({k:'text',l:'הטיעון: '+T((el.closest('.ax-c').querySelector('.ax-h')||el).textContent)})],
    ['.ax-b',el=>({k:'text',l:'הכותרת: '+T(el.textContent)})],
    ['.fx-it,.pf-it,.srank button,.st-fix',el=>({k:'fix',l:'הצעה: '+cut((el.querySelector('b:not(.num)')||el.querySelector('small')||el.querySelector('span')||el).textContent,60)})],
    ['.illthumb,.wk-sec,.st-fig',()=>({k:'drawing',l:'האיור'})],
    ['.fxv',()=>({k:'drawing',l:'הרחוב היום ואחרי'})],
    ['table.fx-eff',()=>({k:'data',l:'טבלת ההשפעה'})],
    ['.tiles>div',el=>({k:'data',l:'נתון: '+T((el.querySelector('span')||el).textContent)})],
    ['.dist',el=>({k:'data',l:secLbl(el)||'התפלגות'})],
    ['section>svg',el=>({k:'data',l:'גרף'+(secLbl(el)?': '+secLbl(el):'')})],
    ['ul.nlist li',el=>({k:'item',l:cut(el.textContent,60)})],
    ['.st-step',el=>({k:'story',l:'צעד '+T((el.querySelector('.st-n')||{}).textContent||'')+': '+T((el.querySelector('h4')||{}).textContent||'')})],
    ['article.st>header',()=>({k:'story',l:'פתיחת הסיפור'})],
    ['.wk-txt',el=>({k:'text',l:'הבלוק '+T((el.querySelector('h5')||{}).textContent||'')})],
    ['p.src',()=>({k:'note',l:'המקורות'})],
    ['p.note',()=>({k:'note',l:'הערה'})],
    ['.st-card',el=>({k:'story',l:'סיפור: '+cut((el.querySelector('b')||el).textContent,50)})],
    ['section>p,article p',el=>({k:'text',l:'פסקה'})]];
  const SEL=RULES.map(r=>r[0]).join(',');
  const NOT='.fb-hb,.fb-pin,.ch,.ctx,.dh,.navb,.lbl,.srch,#st-back,.wk-nav,.wk-h,.pill-t';
  function scopeOf(el){for(const[s,n]of SCOPES){const r=el.closest&&el.closest(s);if(r)return [r,n];}return [null,null];}
  function describe(el){for(const[s,f]of RULES)if(el.matches(s)){const o=f(el);o.sel=s;return o;}return {k:'text',l:'פסקה',sel:''};}
  const shown=el=>el.getClientRects().length>0&&T(el.textContent).length+(el.querySelector('svg')?20:0)>=8;
  function targets(root){if(!root)return [];const all=[...root.querySelectorAll(SEL)].filter(el=>!el.closest(NOT)&&shown(el));
    return all.filter(el=>!all.some(o=>o!==el&&o.contains(el)));}
  function targetAt(node){const[root]=scopeOf(node);if(!root)return null;let el=node.closest?node.closest(SEL):null;
    while(el&&root.contains(el)){if(!el.closest(NOT)&&shown(el)){let up=el.parentElement&&el.parentElement.closest(SEL);while(up&&root.contains(up)&&!up.closest(NOT)){el=up;up=el.parentElement&&el.parentElement.closest(SEL);}return el;}el=el.parentElement&&el.parentElement.closest(SEL);}return null;}

  /* ---------- context: everything needed to find this place again ---------- */
  function curEnt(){return S.ent||{};}
  const prim=o=>{const r={};if(o)for(const k in o){const v=o[k];if(v==null||typeof v==='number'||typeof v==='string'||typeof v==='boolean')r[k]=v;}return r;};
  function context(root,scope){const c={scope};const h=root&&root.querySelector('h3,h4,h5');c.title=h?T(h.textContent):'';
    const sub=root&&root.querySelector('.ch .sub,.ctx small,.dh small,article.st>header p');c.sub=sub?cut(sub.textContent,160):'';
    if(scope==='card'||scope==='walk'){const e=prim(S.ent);c.ent=e;
      if(e.t==='fix'&&typeof FIXES!=='undefined'&&FIXES[e.i]){const f=FIXES[e.i];c.fix={id:f.id,type:f.type,street:f.street||f.sname||''};}
      if(e.t==='gate'&&typeof GATES!=='undefined'&&GATES[e.i]){const g=GATES[e.i];c.gate={mode:g.mode,a:g.a,b:g.b,an:g.an,bn:g.bn};}
      if(e.t==='road'||S.prof){const p=S.prof;if(p)c.street={name:p.name,sid:p.sid!=null?p.sid:null,i:p.i};}
      if(e.t==='seg'&&e.e!=null)c.street=Object.assign(c.street||{},{edge:e.e,name:SNAMES[ES[e.e]]||''});}
    if(scope==='area'){c.hood=S.selHood>=0&&HOODS[S.selHood]?{i:S.selHood,name:HOODS[S.selHood].name}:{i:-1,name:'כל העיר'};
      const ps=[...root.querySelectorAll('.hp-txt p')].map(p=>cut(p.innerText||p.textContent,800));if(ps.length)c.profile=ps;}
    if(scope==='story'){const st=root.querySelector('article.st');const on=root.querySelector('.st-step.on');c.story={title:st?T((st.querySelector('h3')||{}).textContent||''):'',step:on?+on.dataset.k:null};}
    if(scope==='walk'){const h5=root.querySelector('.wk-txt h5');c.block=h5?T(h5.textContent):'';c.dview=S.dview||'';}
    c.state={lens:S.lens||'',year:S.future?2031:'today',mode:S.mode||'',hash:(()=>{try{return decodeURIComponent(location.hash||'');}catch(e){return location.hash||'';}})(),view:{cx:Math.round(V.cx),cy:Math.round(V.cy),s:+(+V.s).toFixed(3)},w:innerWidth,h:innerHeight};
    return c;}
  function targetInfo(el){if(!el)return {kind:'card',label:'הכרטיס כולו',text:''};const d=describe(el);
    const ds={};for(const k in el.dataset)if(k!=='tip'&&k!=='ml'&&String(el.dataset[k]).length<40)ds[k]=el.dataset[k];
    const fixEl=el.dataset.fix!=null?el:el.querySelector('[data-fix]');if(fixEl&&typeof FIXES!=='undefined'){const f=FIXES[+fixEl.dataset.fix];if(f)ds.fixId=f.id;}
    const tip=el.dataset.tip||((el.querySelector('[data-tip]')||{}).dataset||{}).tip||'';
    const cap=d.k==='drawing'?el.querySelector('.illcap,figcaption'):null;
    return {kind:d.k,label:d.l,sel:d.sel,text:d.k==='drawing'?(cap?T(cap.textContent):''):cut(plain(el),1500),tip:cut(tip,600),data:ds};}
  function plain(el){const lk=el.querySelector('.fb-lk');if(!lk)return el.innerText||el.textContent;const c=el.cloneNode(true);c.querySelectorAll('.fb-lk').forEach(x=>x.remove());return c.textContent;}
  const tkey=(c,t)=>[c.scope,c.title,t.label,cut(t.text,40)].join('|');

  /* ---------- the questions ---------- */
  const SRC=['ראיתי בשטח','מקור רשמי','ידע מקומי','השוואה לרחוב אחר'];
  const CATS={
    fact:{l:'טעות בעובדה',h:'משהו שכתוב לא נכון',free:'מה כתוב לא נכון, במילים שלך',q:[
      {id:'right',t:'text',l:'מה נכון?',ph:'למשל: יש רמזור בפינת גורדון'},
      {id:'how',t:'one',l:'איך זה ידוע לך?',o:SRC},
      {id:'link',t:'url',l:'קישור למקור',opt:1}]},
    data:{l:'נתון שגוי, חסר או ישן',h:'מספר, שכבה או מדידה',free:'מה לא מסתדר בנתון',q:[
      {id:'what',t:'one',l:'איזה נתון?',o:['רוחב','תנועת רכב','רעש','צל ועצים','עסקים וחזיתות','אוטובוסים','שביל אופניים','רמזורים וחצייה','גובה ושיפוע','אחר']},
      {id:'right',t:'text',l:'הערך הנכון, אם ידוע',ph:'למשל: 14 מ׳ ולא 22',opt:1},
      {id:'how',t:'one',l:'איך זה ידוע לך?',o:SRC.concat(['השתנה לאחרונה'])},
      {id:'link',t:'url',l:'קישור למקור',opt:1}]},
    score:{l:'הציון לא נראה נכון',h:'גבוה או נמוך ממה שבשטח',free:'מה בשטח שהציון לא רואה',q:[
      {id:'dir',t:'one',l:'הציון…',o:['גבוה מדי','נמוך מדי']},
      {id:'expect',t:'num',l:'כמה היית נותן/ת, מ-0 עד 100?',opt:1},
      {id:'miss',t:'many',l:'מה הוא מפספס?',o:['חצייה','צל','רעש','רוחב המדרכה','עסקים','בטיחות','שביל אופניים','תחבורה ציבורית','שיפוע','אחר'],opt:1}]},
    fix:{l:'ההצעה לא מתאימה',h:'לא ריאלית, כבר קיימת או לא תעזור',free:'למה, ומה כן היה עובד',q:[
      {id:'why',t:'many',l:'למה?',o:['כבר קיים בשטח','אין מקום פיזי','לא יפתור את הבעיה','יפגע במשהו אחר','לא ריאלי תכנונית','המיקום לא מדויק','ההשפעה מוגזמת']},
      {id:'alt',t:'text',l:'מה כן היה עובד?',opt:1}]},
    text:{l:'הטקסט לא ברור',h:'ניסוח, אורך או מספר בלי הסבר',free:'איך היית כותב/ת את זה',q:[
      {id:'what',t:'many',l:'מה הבעיה?',o:['לא מובן','ארוך מדי','מספר בלי הסבר','נשמע כמו תבנית','ניסוח לא טבעי','קישור מוביל למקום אחר']}]},
    map:{l:'בעיה במפה או בתצוגה',h:'קו לא במקום, איור, טעינה, מובייל',free:'מה רואים, ומה היה צריך לראות',q:[
      {id:'what',t:'many',l:'מה קרה?',o:['קו או מקום לא במקומו','האיור לא תואם את הרחוב','משהו לא נטען','עומס על המפה','נראה שבור במובייל','מקרא או צבע מבלבל']}]},
    rate:{l:'למה אהבתי, או לא',h:'עוד הערות כאלה או פחות, ולמה',free:'מה בדיוק, במשפט',q:[
      {id:'more',t:'one',l:'רוצה…',o:['עוד כאלה','פחות כאלה']},
      {id:'why',t:'many',l:'למה?',o:['תובנה שלא ידעתי','קונקרטי ומקומי','משנה איך אני רואה את השכונה','ברור מאליו','יבש, רק מספרים','כללי מדי','לא מדויק','ניסוח מאולץ'],opt:1}]},
    idea:{l:'רעיון או תוספת',h:'מה עוד היה עוזר כאן',free:'הרעיון',q:[
      {id:'for',t:'many',l:'מה זה ישפר?',o:['הליכה','אופניים','תחבורה ציבורית','הבנת הכרטיס','המפה'],opt:1}]}};
  /* the corner button: about the site as a whole, or something that does not work */
  CATS.general={l:'משוב כללי',h:'על האתר, על הרעיון, או מה חסר בו',free:'מה תרצו לומר?',need:3,q:[
    {id:'about',t:'one',l:'על מה בעיקר?',o:['האתר כולו','המפה','הציונים','הטקסטים','ההצעות לשיפור','ההליכה ברחוב','הסיפורים','בנייד'],opt:1}]};
  CATS.bug={l:'משהו לא עובד',h:'תקלה, משהו שבור, נתקע או לא נטען',free:'מה ניסיתם לעשות, ומה קרה?',need:3,q:[
    {id:'what',t:'many',l:'מה קרה?',o:['משהו לא נטען','כפתור לא מגיב','המפה נתקעת','נראה שבור בנייד','טקסט או מספר שגוי','אחר'],opt:1}]};
  const IMP={id:'weight',t:'one',l:'עד כמה זה משנה?',o:['פרט קטן','משנה את המסקנה','מטעה, חשוב לתקן'],opt:1};
  const ORDER={score:['score','data','fact','text','idea'],lens:['score','data','fact','text','idea'],fix:['fix','fact','data','map','text','idea'],
    drawing:['map','data','fact','idea'],data:['data','fact','map','text','idea'],item:['fact','data','map','text','idea'],note:['fact','data','text','idea'],
    site:['general','bug','idea'],text:['fact','data','text','score','idea','map'],box:['fact','data','score','text','idea'],story:['fact','data','text','map','idea'],card:['score','fact','data','fix','text','map','idea']};
  function catsFor(kind,root){if(kind==='site')return ORDER.site.slice();let o=(ORDER[kind]||ORDER.text).slice();const hood=st&&st.scope==='area'&&S.selHood>=0;
    const t=st&&st.items[st.sel];if(hood&&t&&t.sel==='.hp-txt p')o=['rate'].concat(o);else if(kind==='text'||kind==='story')o=o.concat(['rate']);
    o=o.filter((k,i)=>o.indexOf(k)===i);if(kind!=='text'&&kind!=='story')o=o.filter(k=>k!=='rate');if(kind==='card'){if(!root||!root.querySelector('.cr.lens'))o=o.filter(k=>k!=='score');if(!root||!root.querySelector('.fx-it,.pf-it,.srank button,.st-fix')&&curEnt().t!=='fix')o=o.filter(k=>k!=='fix');}
    for(const k of Object.keys(CATS))if(!o.includes(k)&&(k!=='rate'||kind==='text'||kind==='story'))o.push(k);return o;}

  /* ---------- the sheet ---------- */
  const ICON='<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3.5 4.5h13v8.5h-7l-3.5 3v-3h-2.5z"/><path d="M7 8h6M7 10.5h4" stroke-linecap="round"/></svg>';
  let box=null,st=null;
  function el(){if(box)return box;box=document.createElement('div');box.className='fb-wrap';box.hidden=true;
    box.innerHTML='<div class="fb-bg"></div><div class="fb-sheet" role="dialog" aria-modal="true" aria-labelledby="fb-h" tabindex="-1"><div class="fb-grip"></div><div class="fb-head"><div><h4 id="fb-h">משוב</h4><small class="fb-ctx"></small></div><button class="x fb-close" aria-label="סגירה">×</button></div><div class="fb-body"></div></div>';
    document.body.appendChild(box);
    box.querySelector('.fb-bg').addEventListener('click',close);box.querySelector('.fb-close').addEventListener('click',close);
    box.addEventListener('click',onClick);box.addEventListener('input',onInput);box.addEventListener('change',onInput);
    return box;}
  function place(){if(!box||box.hidden)return;const sh=box.querySelector('.fb-sheet'),pr=$('#panel').getBoundingClientRect();
    const side=innerWidth>760&&pr.left>=420;box.classList.toggle('side',side);
    if(side){sh.style.top=Math.max(8,pr.top)+'px';sh.style.left=(pr.left-396)+'px';sh.style.maxHeight=Math.min(innerHeight-16,Math.max(420,pr.height))+'px';}
    else{sh.style.top=sh.style.left=sh.style.maxHeight='';}}
  addEventListener('resize',place);

  function open(root,scope,target,pre){if(!root)return;const c=context(root,scope);
    const items=targets(root).map(t=>({el:t,...targetInfo(t)}));const cardRow={el:null,...targetInfo(null)};
    let sel=target?items.findIndex(x=>x.el===target):-1;
    st={root,scope,c,items:[cardRow].concat(items),sel:sel+1,pick:!target,cat:null,a:{},free:'',sent:null,view:'form'};
    const k=tkey(c,st.items[st.sel]);const d=mem.d[k];if(d){st.cat=d.cat;st.a=d.a||{};st.free=d.free||'';}if(pre){st.cat=pre.cat;st.a=Object.assign({},st.a,pre.a);st.pick=false;}
    el();box.hidden=false;box.querySelector('.fb-ctx').textContent=c.title?(scope==='area'&&c.hood?'שכונה · ':'')+c.title:'';
    document.documentElement.classList.add('fb-open');render();place();mark();
    if(!N)list().then(r=>{N=r.rows;patch();});
    setTimeout(()=>{if(box&&!box.hidden)box.querySelector('.fb-sheet').focus({preventScroll:true});},30);}
  /* the corner button: a note about the whole site, with where the person was when they wrote it */
  function openSite(){const c=context(null,'site');const on=$('#card')&&$('#card').innerHTML?$('#card'):$('#stbody')&&$('#stbody').innerHTML&&!$('#stbody').closest('[hidden]')?$('#stbody'):null;
    const h=on&&on.querySelector('h3,h4');c.title='האתר כולו';c.sub=h?'נכתב כשהיה פתוח: '+cut(h.textContent,120):'';c.state.ua=cut(navigator.userAgent,200);
    st={root:null,scope:'site',c,items:[{el:null,kind:'site',label:'האתר כולו',text:h?'כשהיה פתוח: '+cut(h.textContent,120):''}],sel:0,pick:false,cat:null,a:{},free:'',sent:null,view:'form'};
    const k=tkey(c,st.items[0]);const d=mem.d[k];if(d){st.cat=d.cat;st.a=d.a||{};st.free=d.free||'';}
    el();box.hidden=false;box.querySelector('.fb-ctx').textContent='משוב על האתר';document.documentElement.classList.add('fb-open');render();place();mark();
    if(!N)list().then(r=>{N=r.rows;patch();});
    setTimeout(()=>{if(box&&!box.hidden)box.querySelector('.fb-sheet').focus({preventScroll:true});},30);}
  function close(){if(!box||box.hidden)return;box.hidden=true;document.documentElement.classList.remove('fb-open');mark(true);st=null;pin.hide(true);}
  function mark(off){for(const x of document.querySelectorAll('.fb-on'))x.classList.remove('fb-on');if(off||!st)return;const t=st.items[st.sel];if(t&&t.el)t.el.classList.add('fb-on');}
  const chip=(v,on,attrs)=>'<button type="button" class="fb-c'+(on?' on':'')+'" aria-pressed="'+(on?'true':'false')+'" '+attrs+'>'+esc(v)+'</button>';
  function qHTML(q){const v=st.a[q.id];let h='<div class="fb-q" data-q="'+q.id+'"><label'+(q.t==='text'||q.t==='url'||q.t==='num'?' for="fb-'+q.id+'"':'')+'>'+esc(q.l)+(q.opt?' <span class="fb-opt">לא חובה</span>':'')+'</label>';
    if(q.t==='one'||q.t==='many')h+='<div class="fb-cs">'+q.o.map(o=>chip(o,q.t==='one'?v===o:(v||[]).includes(o),'data-a="'+q.id+'" data-v="'+esc(o)+'" data-m="'+(q.t==='many'?1:0)+'"')).join('')+'</div>';
    else h+='<input id="fb-'+q.id+'" data-a="'+q.id+'" '+(q.t==='num'?'type="number" inputmode="numeric" min="0" max="100" step="1"':q.t==='url'?'type="url" inputmode="url" placeholder="https://…" dir="ltr"':'type="text"'+(q.ph?' placeholder="'+esc(q.ph)+'"':''))+' value="'+esc(v==null?'':v)+'">';
    return h+'</div>';}
  function render(){const b=box.querySelector('.fb-body');if(st.view==='list'){b.innerHTML='<p class="fb-wait">טוען…</p>';showList(b);return;}
    if(st.sent){b.innerHTML='<div class="fb-done"><b>'+(st.sent==='local'?'המשוב נשמר בדפדפן הזה':'המשוב נשמר')+'</b><p>'+(st.sent==='local'?'החיבור למאגר של הדף לא זמין כרגע. הוא יישלח בפעם הבאה שהדף ייפתח עם חיבור.':'אעבור עליו, ואם משהו ישתנה בעקבותיו, התשובה תופיע כאן ברשימה.')+'</p><div class="fb-row"><button type="button" class="go" data-act="again">'+(st.scope==='site'?'משוב נוסף':'משוב נוסף על הכרטיס')+'</button><button type="button" class="backnw" data-act="list">המשובים שלי</button></div></div>';return;}
    const t=st.items[st.sel];let h='';
    h+='<div class="fb-q"><label>על מה?</label>';
    if(!st.pick)h+='<div class="fb-tg"><div><b>'+esc(t.label)+'</b>'+(t.text?'<span>'+esc(cut(t.text,140))+'</span>':'')+'</div>'+(st.scope==='site'?'':'<button type="button" class="backnw" data-act="pick">שינוי</button>')+'</div>';
    else h+='<div class="fb-list" role="radiogroup">'+st.items.map((x,i)=>'<button type="button" role="radio" aria-checked="'+(i===st.sel)+'" class="fb-it'+(i===st.sel?' on':'')+'" data-i="'+i+'"><b>'+esc(x.label)+'</b>'+(x.text&&x.kind!=='score'&&x.kind!=='lens'?'<span>'+esc(cut(x.text,90))+'</span>':'')+'</button>').join('')+'</div>';
    h+='</div>';
    const prev=prior();if(prev)h+='<p class="fb-prev">'+esc(prev)+'</p>';
    if(st.cat)h+='<div class="fb-q"><label>איזה סוג משוב?</label><div class="fb-tg"><div><b>'+CATS[st.cat].l+'</b><span>'+CATS[st.cat].h+'</span></div><button type="button" class="backnw" data-act="cats">שינוי</button></div></div>';
    else h+='<div class="fb-q"><label>איזה סוג משוב?</label><div class="fb-cats">'+catsFor(t.kind,st.root).map(k=>'<button type="button" class="fb-cat'+(st.cat===k?' on':'')+'" aria-pressed="'+(st.cat===k)+'" data-cat="'+k+'"><b>'+CATS[k].l+'</b><span>'+CATS[k].h+'</span></button>').join('')+'</div></div>';
    if(st.cat){const C=CATS[st.cat];const free=()=>'<div class="fb-q fb-free"><label for="fb-free">'+esc(C.free)+'</label><textarea id="fb-free" rows="'+(C.need?5:3)+'" maxlength="4000"'+(C.ph?' placeholder="'+esc(C.ph)+'"':'')+'>'+esc(st.free)+'</textarea></div>';
      h+='<div class="fb-fu">'+(C.need?free():'')+C.q.map(qHTML).join('');
      if(['fact','data','score','map'].includes(st.cat))h+=qHTML(IMP);
      if(!C.need)h+=free();
      h+='<p class="fb-err" role="alert"></p><div class="fb-row"><button type="button" class="fb-send" data-act="send">שליחה</button><button type="button" class="backnw" data-act="list">המשובים שלי'+cnt()+'</button></div></div>';}
    else h+='<div class="fb-row"><button type="button" class="backnw" data-act="list">המשובים שלי'+cnt()+'</button></div>';
    b.innerHTML=h;}
  function patch(){if(!st||st.view!=='form'||st.sent||!box)return;for(const b of box.querySelectorAll('[data-act=list]'))b.textContent='המשובים שלי'+cnt();
    const p=prior();let e=box.querySelector('.fb-prev');if(p&&!e){e=document.createElement('p');e.className='fb-prev';const c=box.querySelector('.fb-cats');if(c)c.parentElement.before(e);}if(e)e.textContent=p;}
  let N=null;const cnt=()=>N?' ('+N.length+')':'';
  function prior(){if(!N||!st)return '';const t=st.items[st.sel],k=tkey(st.c,t);const m=N.filter(r=>r.key===k);if(!m.length)return '';const r=m[0];
    return 'כבר כתבת על זה ב-'+new Date(r.at).toLocaleDateString('he-IL')+' ('+(STAT[r.status]||'חדש')+')'+(r.reply?': '+cut(r.reply,120):'.');}
  const STAT={new:'חדש',seen:'בבדיקה',fixed:'תוקן',wontfix:'לא ישונה',question:'יש לי שאלה אליך'};
  async function showList(b){const r=await list();N=r.rows;if(!st||st.view!=='list')return;
    let h='<div class="fb-row fb-top"><button type="button" class="backnw" data-act="form">→ חזרה לטופס</button><small>'+(N.length===1?'משוב אחד':N.length+' משובים')+(r.own?' · ששלחת מהדפדפן הזה':r.db?'':' · רק מהדפדפן הזה')+'</small></div>';
    if(!N.length)h+='<p class="fb-wait">עוד אין משובים.</p>';
    if(!r.db&&N.length)h+='<p class="fb-prev">בדף הזה אין חיבור למאגר משובים, אז המשובים נשמרים רק בדפדפן הזה. אפשר להעתיק אותם ולהדביק לי בצ׳אט.</p><div class="fb-row"><button type="button" class="go" data-act="copy">העתקת המשובים כטקסט</button></div>';
    h+='<ol class="fb-ol">'+N.map(x=>'<li class="s-'+esc(x.status||'new')+'"><div class="fb-lh"><b>'+esc(x.card&&x.card.title||'')+'</b><span class="fb-st">'+esc(x._local?'ממתין לשליחה':STAT[x.status]||'חדש')+'</span></div><small>'+esc(new Date(x.at).toLocaleDateString('he-IL'))+' · '+esc((CATS[x.cat]||{}).l||'')+' · '+esc(x.target&&x.target.label||'')+'</small>'+(x.free?'<p>'+esc(cut(x.free,240))+'</p>':'')+(x.reply?'<p class="fb-rep">'+esc(x.reply)+'</p>':'')+'</li>').join('')+'</ol>';
    b.innerHTML=h;}
  function onInput(ev){if(!st)return;const t=ev.target;if(t.id==='fb-free')st.free=t.value;else if(t.dataset&&t.dataset.a){st.a[t.dataset.a]=t.value;}draft();}
  let dT=0;function draft(){clearTimeout(dT);dT=setTimeout(()=>{if(!st||st.sent)return;mem.d[tkey(st.c,st.items[st.sel])]={cat:st.cat,a:st.a,free:st.free};save();},300);}
  function onClick(ev){if(!st)return;const b=ev.target.closest('button');if(!b||!box.contains(b))return;
    if(b.dataset.i!=null){st.sel=+b.dataset.i;st.pick=false;st.cat=null;st.a={};st.free='';const d=mem.d[tkey(st.c,st.items[st.sel])];if(d){st.cat=d.cat;st.a=d.a||{};st.free=d.free||'';}render();mark();const t=st.items[st.sel];if(t.el)t.el.scrollIntoView({block:'nearest'});return;}
    if(b.dataset.cat){st.cat=b.dataset.cat;st.pick=false;render();draft();const f=box.querySelector('.fb-fu .fb-q');if(f)f.scrollIntoView({block:'nearest'});return;}
    if(b.dataset.a){const q=b.dataset.a,v=b.dataset.v;if(b.dataset.m==='1'){const a=(st.a[q]||[]).slice();const i=a.indexOf(v);if(i<0)a.push(v);else a.splice(i,1);st.a[q]=a;}else st.a[q]=st.a[q]===v?null:v;
      const on=b.dataset.m==='1'?st.a[q].includes(v):st.a[q]===v;if(b.dataset.m!=='1')for(const s of b.parentElement.children){s.classList.remove('on');s.setAttribute('aria-pressed','false');}b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));draft();return;}
    const a=b.dataset.act;if(a==='pick'){st.pick=true;render();return;}
    if(a==='cats'){st.cat=null;render();return;}
    if(a==='list'){st.view='list';render();return;}
    if(a==='form'){st.view='form';render();return;}
    if(a==='again'){const{root,scope}=st;if(scope==='site')openSite();else open(root,scope,null);return;}
    if(a==='copy'){const txt=JSON.stringify((N||[]).filter(x=>x._local).map(x=>{const o={...x};delete o._local;return o;}),null,1);
      const ok=()=>{b.textContent='הועתק';},bad=()=>{const t=document.createElement('textarea');t.value=txt;t.rows=8;t.readOnly=true;t.style.width='100%';b.parentElement.after(t);t.select();b.textContent='סמנו והעתיקו מהתיבה';};
      try{navigator.clipboard.writeText(txt).then(ok,bad);}catch(e){bad();}return;}
    if(a==='send')send();}
  function valid(){const C=CATS[st.cat];const miss=C.q.filter(q=>!q.opt&&(st.a[q.id]==null||st.a[q.id]===''||(Array.isArray(st.a[q.id])&&!st.a[q.id].length)));
    const hasFree=T(st.free).length>=3;if(C.need&&T(st.free).length<C.need)return 'כתוב/י את ההערה עצמה בתיבה';if(st.a.link&&!/^https:\/\//.test(st.a.link))return 'קישור צריך להתחיל ב-https://';
    if(st.a.expect!=null&&st.a.expect!==''&&!(+st.a.expect>=0&&+st.a.expect<=100))return 'ציון בין 0 ל-100';
    if(!hasFree&&miss.length)return 'חסר: '+miss.map(q=>q.l.replace(/[?…]$/,'')).join(', ')+', או כמה מילים בתיבת הטקסט';
    if(!hasFree&&!Object.values(st.a).some(v=>v&&(!Array.isArray(v)||v.length)))return 'כמה מילים בתיבת הטקסט יעזרו להבין';return '';}
  async function send(){const err=valid();const e=box.querySelector('.fb-err');if(err){e.textContent=err;return;}e.textContent='';
    const btn=box.querySelector('.fb-send');btn.disabled=true;btn.textContent='שומר…';
    const t=st.items[st.sel],c=st.c,ans={};for(const k in st.a){const v=st.a[k];if(v!=null&&v!==''&&(!Array.isArray(v)||v.length))ans[k]=k==='expect'?+v:v;}
    const now=new Date(),id=(st.scope==='site'?'gn-':'fb-')+now.getTime().toString(36)+'-'+Math.random().toString(36).slice(2,7);
    const rec={v:1,id,at:now.toISOString(),local:now.toLocaleString('he-IL',{timeZone:'Asia/Jerusalem'}),build:await build(),
      cat:st.cat,catLabel:CATS[st.cat].l,answers:ans,free:T(st.free).slice(0,4000),
      card:{scope:c.scope,title:c.title,sub:c.sub,ent:c.ent||null,fix:c.fix||null,gate:c.gate||null,street:c.street||null,hood:c.hood||null,profile:c.profile||null,story:c.story||null,block:c.block||null},
      target:{kind:t.kind,label:t.label,sel:t.sel||'',text:t.text,tip:t.tip||'',data:t.data||{}},state:c.state,key:tkey(c,t),status:'new',reply:''};
    const k=tkey(c,t);let where='db';
    try{await put(rec);}catch(x){where='local';mem.q.push(rec);}
    delete mem.d[k];save();if(N)N.unshift(where==='local'?{...rec,_local:1}:rec);st.sent=where;render();hdr();}
  document.addEventListener('keydown',ev=>{if(!st||!box||box.hidden)return;if(ev.key==='Escape'){ev.preventDefault();ev.stopImmediatePropagation();close();}
    else if(ev.key==='Tab'){const f=[...box.querySelectorAll('button,input,textarea')].filter(x=>!x.disabled&&x.getClientRects().length);if(!f.length)return;const a=f[0],z=f[f.length-1];
      if(ev.shiftKey&&document.activeElement===a){ev.preventDefault();z.focus();}else if(!ev.shiftKey&&document.activeElement===z){ev.preventDefault();a.focus();}}},true);

  /* ---------- like / dislike: one tap on every note, stored with the same context as feedback ---------- */
  const NOTE='.ax-p,.hp-txt p,p.verdict,p.uline,p.lsent,.st-step>p,article.st>header>p,.wk-s,.st-card>span:last-child';
  const UP='<svg viewBox="0 0 20 20" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M6.5 9v7.5h-3V9zM6.5 9l3-5.5c1.2 0 2 .9 1.8 2L10.8 8h4.4c.9 0 1.6.9 1.4 1.8l-1.2 5.4c-.2.7-.8 1.3-1.6 1.3H6.5"/></svg>';
  const hsh=s=>{let h=5381;for(let i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36);};
  mem.l=mem.l||{};
  function likeRows(){for(const[s]of SCOPES){const r=$(s);if(!r)continue;for(const el of r.querySelectorAll(NOTE)){if(el.querySelector(':scope>.fb-lk')||el.closest('button')||T(el.textContent).length<20)continue;
      const sp=document.createElement('span');sp.className='fb-lk';sp.innerHTML='<span role="button" tabindex="0" class="fb-v" data-v="1" aria-label="עוד הערות כאלה" data-tip="עוד כאלה">'+UP+'</span><span role="button" tabindex="0" class="fb-v fb-dn" data-v="-1" aria-label="פחות הערות כאלה" data-tip="פחות כאלה">'+UP+'</span><span role="button" tabindex="0" class="fb-why" hidden>למה?</span>';el.appendChild(sp);paint(el);}}}
  function voteCtx(el){const[root,scope]=scopeOf(el);const c=context(root,scope),t=targetInfo(el);return {root,scope,c,t,key:tkey(c,t)};}
  function paint(el){const sp=el.querySelector(':scope>.fb-lk');if(!sp)return;const v=mem.l[voteCtx(el).key]||0;
    for(const b of sp.querySelectorAll('.fb-v')){const on=+b.dataset.v===v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));}sp.querySelector('.fb-why').hidden=!v;}
  async function vote(el,v){const x=voteCtx(el);const was=mem.l[x.key]||0;v=was===v?0:v;if(v)mem.l[x.key]=v;else delete mem.l[x.key];save();paint(el);
    const now=new Date(),c=x.c,t=x.t;
    const rec={v:1,id:'lk-'+hsh(x.key),at:now.toISOString(),local:now.toLocaleString('he-IL',{timeZone:'Asia/Jerusalem'}),build:await build(),cat:'like',catLabel:v>0?'עוד כאלה':v<0?'פחות כאלה':'בוטל',vote:v,answers:{},free:'',
      card:{scope:c.scope,title:c.title,sub:c.sub,ent:c.ent||null,fix:c.fix||null,gate:c.gate||null,street:c.street||null,hood:c.hood||null,profile:c.profile||null,story:c.story||null,block:c.block||null},
      target:{kind:t.kind,label:t.label,sel:t.sel||'',text:t.text,tip:t.tip||'',data:t.data||{}},state:c.state,key:x.key,status:'new',reply:''};
    try{await put(rec);}catch(e){mem.q=mem.q.filter(r=>r.id!==rec.id);mem.q.push(rec);save();hdr();}}
  document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('.fb-lk [role=button]');if(!b)return;ev.preventDefault();ev.stopPropagation();const el=b.closest('.fb-lk').parentElement;
    if(b.classList.contains('fb-why')){const x=voteCtx(el),v=mem.l[x.key]||0;open(x.root,x.scope,el,{cat:'rate',a:{more:v>0?'עוד כאלה':'פחות כאלה'}});return;}vote(el,+b.dataset.v);},true);
  document.addEventListener('keydown',ev=>{if(ev.key!=='Enter'&&ev.key!==' ')return;const b=ev.target.closest&&ev.target.closest('.fb-lk [role=button]');if(!b)return;ev.preventDefault();b.click();},true);

  /* ---------- the header button on every card, and the margin pin on hover ---------- */
  function hdr(){for(const[s,n]of SCOPES){const r=$(s);if(!r)continue;const h=r.querySelector(n==='story'?'article.st>header,.st-list>.lbl':n==='walk'?'.dh':':scope>.ch,:scope>.ctx');if(!h||h.querySelector('.fb-hb'))continue;
      const b=document.createElement('button');b.type='button';b.className='x fb-hb';b.setAttribute('aria-label','משוב על הכרטיס');b.dataset.tip='משוב: על הכרטיס, הציון, פסקה, הצעה או נתון';b.innerHTML=ICON+'<span>משוב</span>';
      const x=h.querySelector(':scope>.x,:scope>div>.x');if(x&&x.parentElement)x.parentElement.insertBefore(b,x);else h.appendChild(b);}
    const q=mem.q.length;for(const b of document.querySelectorAll('.fb-hb'))b.classList.toggle('fb-pend',q>0);}
  let hT=0;const mo=new MutationObserver(()=>{if(hT)return;hT=requestAnimationFrame(()=>{hT=0;hdr();likeRows();if(st&&st.root&&!document.contains(st.root))close();});});
  for(const s of ['#pbody','#drawer']){const r=$(s);if(r)mo.observe(r,{childList:true,subtree:true});}
  document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('.fb-hb');if(!b)return;ev.preventDefault();ev.stopPropagation();const[root,scope]=scopeOf(b);open(root,scope,null);},true);

  const pin=(()=>{const p=document.createElement('button');p.type='button';p.className='fb-pin';p.hidden=true;p.setAttribute('aria-label','משוב על הקטע הזה');p.dataset.tip='משוב על הקטע הזה';p.innerHTML=ICON;document.body.appendChild(p);
    let cur=null,tm=0;
    function show(t){clearTimeout(tm);if(cur!==t){if(cur)cur.classList.remove('fb-hov');cur=t;t.classList.add('fb-hov');}const r=t.getBoundingClientRect(),inPanel=t.closest('#panel');
      const box2=inPanel?$('#pbody').getBoundingClientRect():null;let top=r.top+2;if(box2)top=clamp(top,box2.top+4,box2.bottom-30);
      const left=inPanel?$('#panel').getBoundingClientRect().left-30:r.left-30;if(box2&&(r.bottom<box2.top||r.top>box2.bottom)){hide(true);return;}
      p.style.top=top+'px';p.style.left=Math.max(4,left)+'px';p.hidden=false;}
    function hide(now){clearTimeout(tm);const go=()=>{p.hidden=true;if(cur){cur.classList.remove('fb-hov');cur=null;}};if(now)go();else tm=setTimeout(go,450);}
    document.addEventListener('pointerover',ev=>{if(ev.pointerType!=='mouse'||st)return;if(ev.target===p||p.contains(ev.target)){clearTimeout(tm);return;}const t=targetAt(ev.target);if(t)show(t);else if(cur&&!cur.contains(ev.target))hide();});
    $('#pbody')&&$('#pbody').addEventListener('scroll',()=>{if(cur&&!p.hidden)show(cur);},{passive:true});
    p.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();const t=cur;if(!t)return;const[root,scope]=scopeOf(t);hide(true);open(root,scope,t);});
    return {hide};})();

  /* a feedback button in the corner of the map, for the site as a whole */
  {const m=$('#map');if(m&&!m.querySelector('.fb-gen')){const g=document.createElement('button');g.type='button';g.className='fb-gen';g.setAttribute('aria-label','משוב על האתר');g.dataset.tip='משוב כללי על האתר, או משהו שלא עובד';g.innerHTML=ICON+'<span>משוב</span>';
    g.addEventListener('click',ev=>{ev.preventDefault();ev.stopPropagation();if(st&&st.scope==='site'){close();return;}if(st)close();openSite();});m.appendChild(g);}}
  hdr();likeRows();setInterval(()=>{try{hdr();likeRows();}catch(e){}},2500);setTimeout(()=>{db();build();},4000);window.__FB={open,openSite,close,targets,list,get state(){return st;}};
  return {open,openSite,close,targets,list,flush,get state(){return st;},get queue(){return mem.q;},get db(){return dbTried?(DB?'on':'off'):'wait';},CATS};
  }catch(e){console.error(e);return null;}})();
/* feedback: end */
