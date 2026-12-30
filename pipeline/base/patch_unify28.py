"""22.12.2026, Ido: noise shows once, in the general overview of a street (not in each lens), and a consistency pass over the interface.
Runs on the output of patch_noise27.py. usage: python3 scripts/patch_unify28.py /home/claude/patched4 /home/claude/patched5 DATA_DIR"""
import sys, os, re, shutil, json
SRC, DST, DATA = sys.argv[1:4]
os.makedirs(DST, exist_ok=True)
for f in os.listdir(SRC):
    if f != "single.html": shutil.copy(os.path.join(SRC, f), os.path.join(DST, f))
for k in ("lens", "net", "int"): shutil.copy(os.path.join(DATA, k + ".json"), os.path.join(DST, k + ".json"))
rd = lambda f: open(os.path.join(DST, f), encoding="utf-8").read()
s = rd("app.js"); h = rd("index.html")
def r(o, n, c=1):
    global s
    k = s.count(o); assert k == c, (k, o[:120]); s = s.replace(o, n)
def rh(o, n, c=1):
    global h
    k = h.count(o); assert k == c, (k, o[:120]); h = h.replace(o, n)
# ---------- noise: one box in the street overview, next to the crossing box ----------
i = s.index(" {k:'bnoise',lens:'bike'"); j = s.index("\n", i); s = s[:i] + s[j + 1:]
r("{k:'noise',lens:'walk',w:0,pts:[10,-30],label:'שקט',", "{k:'noise',lens:'street',w:0,label:'רעש ברחוב',")
r("לא נכנס לממוצע: מוסיף או מוריד נקודות מציון ההליכה. 50 dB ומטה: עוד 10. 55–60 dB: בלי שינוי. מ-60 dB יורדות 2 נקודות על כל dB, עד 30 ב-75 dB. 50 ו-55 dB הם ספי המטרד של ארגון הבריאות העולמי (1999).",
  "מוסיף או מוריד נקודות מציון ההליכה ומציון האופניים אחרי הממוצע של הרכיבים. בהליכה: עד 50 dB עוד 10, בין 55 ל-60 dB בלי שינוי, ומשם פחות 2 נקודות על כל dB, עד 30 ב-75 dB. באופניים שלושה רבעים מזה. 50 ו-55 dB הם ספי המטרד של ארגון הבריאות העולמי (1999).")
r("noise:'w_noise',bnoise:'w_noise',", "noise:'w_noise',")
r("  if(k==='noise'||k==='bnoise')return LRI(ENDB[e]+' dB')+' · '+ptsTxt(noisePts(ENDB[e],k))+(k==='noise'?' · '+(EPED[e]===1?'רחוב הולכי רגל':vehTxt(e)):'');", "  if(k==='noise')return LRI(ENDB[e]+' dB')+' על המדרכה · '+vehTxt(e);")
r("  if(k==='noise'||k==='bnoise')return LRI(Math.round(meanE(ed,e=>ENDB[e]))+' dB')+' בממוצע · '+ptsTxt(meanE(ed,e=>noisePts(ENDB[e],k)));\n", "")
r("c.pts?' <small class=\"w\">±</small>':'')", "'')", 2)
r("(c.pts?'אחרי הממוצע: '+LRI('+'+c.pts[0])+' עד '+LRI('−'+-c.pts[1]):'בלי שביל: עד 65, ורחוב שקט עד 80')", "'בלי שביל: עד 65, ורחוב שקט עד 80'")
r("const noisePts=(d,k)=>", "const noisePts=(d,bike)=>"); r("*(k==='bnoise'?0.75:1);", "*(bike?0.75:1);")
r("k==='noise'||k==='bnoise'", "k==='noise'")
i = s.index("    h=tiles([[LRI(Math.round(meanE(ed,e=>ENDB[e]))"); j = s.index("lbl('אורך הרחוב לפי עוצמת הרעש')", i); s = s[:i] + "    h=" + s[j:]   # the overview box already gives the figures
r("const cr=ed.filter(e=>EVSRC[e]<3),vv=cr.length?meanE(cr,e=>EVEH[e]*100):0,ct=q=>Math.round(shareE(cr,e=>EVSRC[e]===q));const dist=", "const dist=")
r("const ptsTxt=v=>{const q=Math.round(v);return q?LRI((q>0?'+':'−')+Math.abs(q))+' נק׳':'בלי שינוי בציון';};", "const ptsN=v=>{const q=Math.round(v);return (q>0?'+':q<0?'−':'')+Math.abs(q);};")
r("  const fixes=r=>{const set=new Set(r.edges)", """  const noiseRow=r=>{const ed=r.edges,db=meanE(ed,e=>ENDB[e]),pw=Math.round(meanE(ed,e=>noisePts(ENDB[e]))),pb=Math.round(meanE(ed,e=>noisePts(ENDB[e],1))),cr=ed.filter(e=>EVSRC[e]<3);
    const eff=!pw&&!pb?'לא משנה את הציון.':(pw>0?'מוסיף '+pw+' נקודות להליכה'+(pb?' ו-'+pb+' לאופניים.':'.'):'מוריד '+(-pw)+' נקודות מההליכה'+(pb?' ו-'+(-pb)+' מהאופניים.':'.'));
    const v=cr.length?Math.round(meanE(cr,e=>EVEH[e]*100)/100)*100:0,cnt=cr.length&&shareE(cr,e=>EVSRC[e]>0)>=50;
    return '<button type="button" class="pf-x pf-n '+(db>=68?'bad':db>60?'mid':'ok')+'" data-ck="noise" aria-expanded="false" data-tip="'+esc(COMP.find(c=>c.k==='noise').tip)+'"><span class="pf-xh"><span>רעש ברחוב</span><b class="num">'+LRI(Math.round(db)+' dB')+'</b></span><span class="pf-p">'+(db>=68?'רחוב רועש. ':db>60?'רעש בינוני. ':db>55?'רחוב שקט יחסית. ':'רחוב שקט במיוחד. ')+eff+' '+(v?'כ-'+nice(v)+' כלי רכב ביום, '+(cnt?'לפי ספירות תנועה.':'אומדן.'):'אין בו רכב; הרעש מגיע מהסביבה.')+'</span></button>';};
  const fixes=r=>{const set=new Set(r.edges)""")
r("if(box.firstChild)crs.after(box.firstChild);", "box.insertAdjacentHTML('beforeend',noiseRow(r));crs.after(...box.childNodes);card.querySelector('.pf-n').onclick=()=>focusComp(r,'noise');")
r("$$('#card .cr.click').forEach(x=>x.classList.remove('on'));dirty=true;return;}", "$$('#card .cr.click').forEach(x=>x.classList.remove('on'));$$('#card .pf-n').forEach(x=>x.setAttribute('aria-expanded',false));dirty=true;return;}")
r("x.dataset.ck===k));const c=COMP.find", "x.dataset.ck===k));$$('#card .pf-n').forEach(x=>x.setAttribute('aria-expanded',k==='noise'));const c=COMP.find")
rh(".pf-xh{display:flex;", "button.pf-x{width:100%;text-align:start;color:inherit;border-block:0;border-inline-end:0;cursor:pointer}button.pf-x:hover{background:#f4f1ea}.pf-p{display:block;margin:4px 0 0;font:400 12px/1.45 var(--sans);color:#44423d}.pf-xh{display:flex;")
r("לפי מפת הרעש הישנה", "לפי הרעש המחושב")
r("ברחוב בלי ספירה הסיווג הקודם נשאר, אלא אם האומדן סותר אותו ביותר מהטעות שלו: פי 1.5 כשיש ספירה באותו רחוב, פי 2 כשאין.", "ברחוב בלי ספירה הסיווג נשען על האומדן ועל המפה הישנה יחד, בספים שהפרידו הכי טוב בין הרחובות שנספרו. רחוב שהמפה הישנה סימנה כשקט יורד בסיווג רק כשהאומדן גבוה פי 2 מהסף.")
r("   '<li><b>עומס הרחוב</b>", "   '<li><b>השפעת הרעש על הציון:</b> עד 50 dB עוד 10 נקודות בהליכה, בין 55 ל-60 dB בלי שינוי, ומשם פחות 2 נקודות על כל dB, עד 30 ב-75 dB. באופניים שלושה רבעים מזה. הנקודות מוצגות פעם אחת, בסקירה הכללית של הרחוב.</li>'+\n   '<li><b>עומס הרחוב</b>")
assert "bnoise" not in s and "ptsTxt" not in s

# ================= names: one name per street, garden and stop; ״ and ׳ everywhere =================
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import names_unify
print("names", names_unify.run(DST)[0])
if "snames0" in json.load(open(os.path.join(DATA, "core.json"), encoding="utf-8")):   # DATA already carries the final names: a second pass would spoil them
    for k in ("net", "int"): shutil.copy(os.path.join(DATA, k + ".json"), os.path.join(DST, k + ".json"))
s = re.sub(r"(?<=[א-ת])\"(?=[א-ת])", "״", s); s = re.sub(r"(?<=[א-ת])\\'", "׳", s); s = s.replace("תלת־ממד", "תלת-ממד"); h = h.replace("תלת־ממד", "תלת-ממד")
r("SNAMES=CORE.snames;", "SNAMES=CORE.snames,SNAMES0=CORE.snames0;/* SNAMES0: the municipal register's order (surname first), for search and old links */")
r("rv=s.split(' ').reverse().join(' ');if(s.startsWith(stn)||rv.startsWith(stn))hits.push([0,s.length,sid]);else if(s.includes(stn)||rv.includes(stn))", "rv=norm(SNAMES0[sid]);if(s.startsWith(stn)||rv.startsWith(stn))hits.push([0,s.length,sid]);else if(s.includes(stn)||rv.includes(stn))")
r("al=[r.name,r.raw,rv,", "al=[r.name,r.raw,rv,SNAMES0[r.sid]||'',")

# ================= one card at a time, one step back =================
r("/* ---------- card shell ---------- */\n", """/* ---------- card shell ---------- */
/* one card at a time. A card opened from inside another card (a station from a street, a street from an environment) remembers where it
   came from: a line at its top, Esc and the browser's back button return one step, to the same scroll and map view. A pick on the map, in
   the area panel or in the search starts afresh. × closes the card and goes back to the area. */
const NAV={stack:[],cur:null,src:'map',quiet:false,m0:null,m1:null};
{const from=ev=>{const t=ev.target;NAV.src=t&&t.closest&&t.closest('#card')?'card':'map';};
  document.addEventListener('pointerdown',from,true);document.addEventListener('keydown',ev=>{if(ev.key==='Enter'||ev.key===' ')from(ev);},true);
  document.addEventListener('click',()=>{clearTimeout(uitT);uit.style.display='none';},true);}
function navKey(){const e=S.ent;return !e?'?':e.t==='road'?'road:'+(S.prof?S.prof.i+'/'+S.prof.sid+'/'+S.prof.edges[0]:''):e.t==='seg'?'seg:'+e.e:e.t==='point'?'point':e.t+':'+e.i;}
function navOpen(q){const e=q.ent;if(e.t==='road')openProfile(q.prof,false);else if(e.t==='seg')segmentCard(e.e);else if(e.t==='point')setOrigin(q.o.x,q.o.y,q.o.label,q.o.n,q.o.o);else openEntity({t:e.t,i:e.i});}
function navBack(){const q=NAV.stack.pop();if(!q)return false;NAV.quiet=true;try{navOpen(q);if(S.mode!==q.mode)setMode(q.mode,true);protoLensSync();}finally{NAV.quiet=false;}
  NAV.m0=q.m0;NAV.m1=q.m1;$('#pbody').scrollTop=q.top;flyTo(q.v.cx,q.v.cy,q.v.s);return true;}
/* a card may switch the map mode for its own needs (a station's bus lines): the mode goes back when the card closes */
function cardMode(k){if(S.mode===k)return;if(NAV.m0===null)NAV.m0=S.mode;NAV.m1=k;setMode(k,true);protoSubSync();}
function modeBack(){const m=NAV.m0;NAV.m0=null;if(m!==null&&S.mode===NAV.m1&&S.mode!==m){setMode(m,true);protoSubSync();}}
/* a street always opens as its own card, from the map, a list or the search */
function openStreetAt(e){if(EROAD[e]>=0)openRoad(EROAD[e]);else if(goodName(SNAMES[ES[e]]))openStreet(ES[e],e);else segmentCard(e);}
/* the open card follows the lens chosen above the map */
function cardLens(){if(!S.ent||!$('#card').innerHTML)return;const q=NAV.quiet;NAV.quiet=true;try{if(S.ent.t==='road'&&S.prof)profileCard(S.prof);else if(S.ent.t==='seg')segmentCard(S.ent.e);}finally{NAV.quiet=q;}}
""")
r("function showCard(html,after){const t=S.ent&&S.ent.t;", """function showCard(html,after){const t=S.ent&&S.ent.t,key=navKey(),open=!!$('#card').innerHTML&&NAV.cur,same=open&&NAV.cur.key===key,top=same?$('#pbody').scrollTop:0;
  if(!same&&!NAV.quiet){if(open&&NAV.src==='card'&&$('#panel').dataset.tab==='sel'){const at=NAV.stack.findIndex(q=>q.key===key);if(at>=0)NAV.stack.length=at;else{NAV.stack.push({...NAV.cur,top:$('#pbody').scrollTop,v:{cx:V.cx,cy:V.cy,s:V.s},mode:S.mode,m0:NAV.m0,m1:NAV.m1});if(NAV.stack.length>12)NAV.stack.shift();}}else NAV.stack.length=0;}
  if(!same&&!NAV.quiet&&open)modeBack();
  """)
r("const p=$('#card');p.innerHTML=html;setTab('sel');$('#pbody').scrollTop=0;", """const p=$('#card');p.innerHTML=html;const h3=p.querySelector('.ch h3');NAV.cur={key,ent:{...S.ent},prof:t==='road'?S.prof:null,o:t==='point'?{...S.origin}:null,title:h3?h3.textContent:''};
  if(NAV.stack.length){const b=document.createElement('button');b.type='button';b.className='navb';b.textContent='→ חזרה אל '+NAV.stack[NAV.stack.length-1].title;b.onclick=()=>navBack();p.prepend(b);}
  if(!same||!NAV.quiet)setTab('sel');$('#pbody').scrollTop=top;""")
r("$('#card').innerHTML='';if(wasRoad)closeRoad(true);bump();if(!silent||$('#panel').dataset.tab==='sel')setTab('area');}", "$('#card').innerHTML='';NAV.stack.length=0;NAV.cur=null;if(wasRoad)closeRoad(true);bump();if(!silent||$('#panel').dataset.tab==='sel')setTab('area');modeBack();}")
r("function setMode(k,keepCard){if(S.origin)clearOrigin(true);", "function setMode(k,keepCard){if(!keepCard)NAV.m0=null;if(S.origin)clearOrigin(true);")
r("function flyTo(cx,cy,s,ms,tk){", "function flyTo(cx,cy,s,ms,tk){if(NAV.quiet)return;")
r("if(S.mode!=='bus')setMode('bus',true);S.selRoutes", "cardMode('bus');S.selRoutes")
r("$('#d-car').onclick=()=>{setMode('car',true);", "$('#d-car').onclick=()=>{cardMode('car');")
r("if(S.mode!=='score')setMode('score',true);if(S.lens!==k)setLens(k);protoLensSync();}", "NAV.m0=null;if(S.mode!=='score')setMode('score',true);if(S.lens!==k)setLens(k);protoLensSync();cardLens();}")
r("const k=bt.dataset.sm;setMode(S.mode===k?'score':k,true);protoLensSync();}", "const k=bt.dataset.sm;NAV.m0=null;setMode(S.mode===k?'score':k,true);protoLensSync();cardLens();}")
# lists open the street itself
i = s.index("function bindStreetRows(root){"); j = s.index("\n\n/* ================= panel: three tabs", i)
s = s[:i] + "function bindStreetRows(root){root.querySelectorAll('.srank button[data-s]').forEach(b=>b.onclick=()=>openStreetAt(+b.dataset.e));}" + s[j:]
r("if(sid>=0)openStreet(sid,Number.isFinite(e)&&ES[e]===sid?e:undefined);}", "if(sid<0)sid=SNAMES0.indexOf(q.get('s'));if(sid>=0){if(Number.isFinite(e)&&e<M)openStreetAt(e);else{const ed=streetEdges(sid);if(ed.length)openStreetAt(ed[ed.length>>1]);}}}")
r("if(q.has('s')){const sid=SNAMES.indexOf(q.get('s'));", "if(q.has('s')){let sid=SNAMES.indexOf(q.get('s'));")
r("else if(g.t==='h')selectHood(g.i,true);", "else if(g.t==='h')pickHood(g.i);")
r("if(e>=0){if(S.inspect||(S.mode==='bus'&&EBUSP[e]>0)){segmentCard(e);return;}\n    if(roadOn()&&EROAD[e]>=0){openRoad(EROAD[e]);return;}\n    if(roadOn()&&ZB()>=2&&goodName(SNAMES[ES[e]])){openStreet(ES[e],e);return;}}", "if(e>=0){if(S.inspect||(S.mode==='bus'&&EBUSP[e]>0)){segmentCard(e);return;}\n    if(roadOn()&&(EROAD[e]>=0||ZB()>=2&&goodName(SNAMES[ES[e]]))){openStreetAt(e);return;}}")
# the segment card says what it is and leads to the whole street
i = s.index("  const road=ROADS.find(r=>r.raw===SNAMES[ES[e]]||r.edges.includes(e));"); j = s.index("  if(S.mode==='bus'){const rs=routesAtEdge(e);", i)
s = s[:i] + """  const whole=EROAD[e]>=0||goodName(SNAMES[ES[e]]);S.ent={t:'seg',e};bump();
  const sub='מקטע אחד ברחוב'+(h?' · '+esc(h.name):''),up=whole?'<button type="button" class="backnw seg-up" id="seg-road">לכרטיס הרחוב כולו ←</button>':'';
  const btns='<div class="btns"><button class="go" id="seg-iso" data-tip="צובע את המפה לפי דקות הליכה מהנקודה הזו, ומראה את היעדים הקרובים">מה בהליכה מכאן</button></div>';
  const after=p=>{$('#seg-iso').onclick=()=>setOrigin(x,y,nm);if(whole)$('#seg-road').onclick=()=>openStreetAt(e);};
""" + s[j:]
r("return showCard(head(nm,sub,'#1d3f8f')+'<section>'+tiles([[Math.round(EBUSP[e]/2)", "return showCard(head(nm,sub,'#1d3f8f')+'<section>'+up+tiles([[Math.round(EBUSP[e]/2)")
r("showCard(head(nm,sub,colRG(sc))+(lead?extra:'')", "showCard(head(nm,sub,colRG(sc))+(up?'<section class=\"tight\">'+up+'</section>':'')+(lead?extra:'')")
# the drawer (large street drawing): one switch for its state, wherever it is closed from
r("function closeRoad(fromCard){S.road=-1;S.prof=null;S.cfocus=null;S.cursor=null;drawerEl.classList.remove('on');", "function setDrawer(on){if(on)renderDrawer();drawerEl.classList.toggle('on',!!on);const b=$('#card .illthumb');if(b){b.setAttribute('aria-expanded',String(!!on));b.querySelector('.illcap').textContent=on?'האיור פתוח מתחת למפה · לחצו לסגירה':'איור הרחוב · לחצו להגדלה';}if(on)setSheet(0);else if(isMobile()&&SHEET===0&&S.ent)setSheet(1);dirty=true;}\nfunction closeRoad(fromCard){S.road=-1;S.prof=null;S.cfocus=null;S.cursor=null;if(drawerOpen())setDrawer(false);")
r("function openProfile(r,fit){S.prof=r;S.road=r.i;renderDrawer();drawerEl.classList.remove('on');", "function openProfile(r,fit){S.prof=r;S.road=r.i;renderDrawer();if(drawerOpen())setDrawer(false);")
r("$('#d-x').onclick=()=>{drawerEl.classList.remove('on');dirty=true;};", "$('#d-x').onclick=()=>setDrawer(false);")
r("cap.textContent=drawerOpen()?'האיור פתוח מתחת למפה':'איור הרחוב · לחצו להגדלה';", "cap.textContent=drawerOpen()?'האיור פתוח מתחת למפה · לחצו לסגירה':'איור הרחוב · לחצו להגדלה';")
i = s.index("b.onclick=()=>{const on=!drawerOpen();if(on){renderDrawer();"); j = s.index("\n", i); s = s[:i] + "b.onclick=()=>setDrawer(!drawerOpen());" + s[j:]
# a criterion's detail opens under its own row
r("el.innerHTML='<div class=\"cdh\"><h4>'+c.label+'</h4><button class=\"x\" id=\"cdet-x\" aria-label=\"סגירת הפירוט\">×</button></div>'+lbl('לאורך הרחוב')+strip+h;el.hidden=false;\n  $('#cdet-x').onclick=()=>focusComp(r,k);", "el.innerHTML=lbl(c.label+' לאורך הרחוב')+strip+h;el.hidden=false;{const at=$('#card [data-ck=\"'+k+'\"]');if(at)at.after(el);}\n  ")
# address, Esc and the browser's back button
i = s.index("  const write=()=>{if(applying)return;const h=cur();"); j = s.index("  const apply=()=>{applying=true;", i)
s = s[:i] + """  const mark=()=>cur()+'|'+(S.ent&&$('#card').innerHTML?navKey():'');
  const write=()=>{if(applying)return;const m=mark();if(m===last)return;last=m;const h=cur();history.pushState(null,'',location.pathname+location.search+(h?'#'+h:''));};
""" + s[j:]
r("finally{applying=false;last=cur();}};\n  const up=()=>{if(S.ent)closeCard();else if(S.selHood>=0)selectHood(-1);write();};", """finally{applying=false;last=mark();}};
  /* one step up: the large drawing, the open detail, the card this one was opened from, the card, the neighbourhood */
  const up=()=>{if(drawerOpen())setDrawer(false);else if(S.cfocus&&S.prof)focusComp(S.prof,S.cfocus.k);else if(navBack());else if(S.origin)clearOrigin();else if(S.ent)closeCard();else if(S.selHood>=0)selectHood(-1);write();};
  const pop=()=>{const has=/(^#|&)s=/.test(location.hash);if(drawerOpen())setDrawer(false);if(NAV.stack.length||(S.ent&&!has)){applying=true;try{if(!navBack()){if(S.origin)clearOrigin();else closeCard();}}finally{applying=false;last=mark();}}else apply();};""")
r("addEventListener('popstate',apply);", "addEventListener('popstate',pop);")
# hood names stay readable over a selected street: the line stops at the name
r("  drawOverlay(ctx);drawScale();cta3d();}", "  drawOverlay(ctx);if((S.prof||S.ent)&&sceneKey.cx===V.cx&&sceneKey.cy===V.cy&&sceneKey.s===V.s){const k=scene.width/W;for(const q of PLACED.hood.values()){const[x0,y0,x1,y1]=q;if(x0>=0&&y0>=0&&x1<=W&&y1<=H)ctx.drawImage(scene,(x0+4)*k,y0*k,(x1-x0-8)*k,(y1-y0)*k,x0+4,y0,x1-x0-8,y1-y0);}}drawScale();cta3d();}")
# two kinds of list shared one attribute, so a walking environment in a list did not open
r("root.querySelectorAll('[data-nw]').forEach(b=>b.onclick=()=>nbrCard('nwcand',+b.dataset.nw));", "root.querySelectorAll('[data-nwc]').forEach(b=>b.onclick=()=>nbrCard('nwcand',+b.dataset.nwc));")
r("'<button data-n'+(bike?'b':'w')+'=\"'+o.i+'\">", "'<button data-n'+(bike?'b':'wc')+'=\"'+o.i+'\">")
# a street named in a walking environment opens
r("p=>{p.querySelectorAll('.flyto').forEach(b=>b.onclick=()=>flyTo(+b.dataset.fx,+b.dataset.fy,Math.max(V.s,1.2)));bindNet(p);", "p=>{p.querySelectorAll('.flyto').forEach(b=>b.onclick=()=>{if(b.dataset.st){const e=nearestStreetEdge(b.dataset.st,+b.dataset.fx,+b.dataset.fy);if(e>=0){openStreetAt(e);return;}}flyTo(+b.dataset.fx,+b.dataset.fy,Math.max(V.s,1.2));});bindNet(p);")
r("'<button class=\"flyto\" data-fx=\"'+q[4]+'\" data-fy=\"'+q[5]+'\"><i style", "'<button class=\"flyto\" data-st=\"'+esc(q[0])+'\" data-fx=\"'+q[4]+'\" data-fy=\"'+q[5]+'\"><i style")
r("const CLBL={", "function nearestStreetEdge(name,x,y){const sid=SNAMES.indexOf(name);if(sid<0)return -1;let be=-1,bd=1e18;for(const e of streetEdges(sid)){const d=(EMX[e]-x)**2+(EMY[e]-y)**2;if(d<bd){bd=d;be=e;}}return be;}\nconst CLBL={lot:'חזית חניון',")

# ================= consistency =================
# text
for a in ("scripts/lenses.py", "scripts/networks.py"): s = s.replace(" החישוב: " + a + ".", "")
r("השיטה: פרק 20 באפיון. אוכלוסייה", "השיטה: בעמוד השיטה שמתחת למפה. אוכלוסייה")
r("(x[5]?', '+x[5]+' קשות או קטלניות':'')", "(x[5]?', '+(x[5]===1?'אחת קשה או קטלנית':x[5]+' קשות או קטלניות'):'')"); r("(x[5]?', '+x[5]+' קשות':'')", "(x[5]?', '+(x[5]===1?'אחת קשה או קטלנית':x[5]+' קשות או קטלניות'):'')")
r("(s?', מהן '+s+' קשות או קטלניות':'')", "(s?', '+(s===1?'אחת מהן קשה או קטלנית':'מהן '+s+' קשות או קטלניות'):'')")
s = s.replace("NET.years_crashes.join('–')", "NET.years_crashes.join('\\u2060–\\u2060')")
r("רגל ב-'+CRYRS[0]+'–'+CRYRS[1]+(s?", "רגל ב-'+LRI(CRYRS[0]+'\\u2060–\\u2060'+CRYRS[1])+(s?")
r("head((l==='rail'?'תחנת רכבת ':'תחנת ')+nm,", "head((l==='rail'?'תחנת רכבת ':'תחנת ')+nm.replace(/^רכבת ישראל · /,''),")
r("[nice(k.side)+' / '+nice(k.res),'תושבים עד 300 מ׳',", "[nice(k.side),'תושבים בצד הקטן, מתוך '+nice(k.res)+' עד 300 מ׳',")
r("'חניונים — GIS עיריית תל אביב-יפו; תחבורה — GTFS משרד התחבורה; תושבים — אומדן", "'חניונים — GIS עיריית תל אביב-יפו; תחבורה — GTFS משרד התחבורה; תושבים — אומדן", 0)
s = s.replace("מקורות: שמות מקומות, חניונים — GIS עיריית תל אביב-יפו; תחבורה — GTFS משרד התחבורה; תושבים — אומדן", "מקורות: שמות מקומות וחניונים: GIS עיריית תל אביב-יפו; תחבורה: GTFS משרד התחבורה; תושבים: אומדן")
r("'הצג רק מה שמשתפר'", "'רק מה שמשתפר'"); r(">הצג חניונים במפה<", ">החניונים במפה<")
r("bike:'חוליה חסרה בשבילים'", "bike:'חוליה חסרה'"); r("'שביל חסר: חיבור שכונה':'חיבור שכונה להליכה')", "'חיבור שכונה לאופניים':'חיבור שכונה להליכה')"); r("'שביל חסר: חיבור שכונה ':'חיבור שכונה להליכה ')", "'חיבור שכונה לאופניים ':'חיבור שכונה להליכה ')")
r("'שבילים חסרים: חיבורי שכונה':'חיבורי שכונה לסביבות ההליכה'", "'חיבורי שכונה לאופניים':'חיבורי שכונה להליכה'"); r("'שבילים חסרים שנוגעים ברשת'", "'חיבורי שכונה שנוגעים ברשת'")
s = s.replace("חוליות חסרות: חיבורי שכונה", "חיבורי שכונה לאופניים").replace("חוליה חסרה מוצעת", "חוליה חסרה").replace("חיבור שכונה מוצע", "חיבור שכונה לאופניים")
s = s.replace("מקטע ללא שם", "רחוב בלי שם")

# the street overview: what the noise and the crossing boxes say
r("(db>=68?'bad':db>60?'mid':'ok')", "(DB>65?'bad':DB>60?'mid':'ok')"); r("(db>=68?'רחוב רועש. ':db>60?'רעש בינוני. ':db>55?'רחוב שקט יחסית. ':'רחוב שקט במיוחד. ')", "(DB>65?'רחוב רועש. ':DB>60?'רעש בינוני. ':DB>55?'רחוב שקט יחסית. ':'רחוב שקט במיוחד. ')")
r("LRI(Math.round(db)+' dB')+'</b></span><span class=\"pf-p\">'", "LRI(DB+' dB')+'</b></span><span class=\"pf-p\">'"); r("cr=ed.filter(e=>EVSRC[e]<3);\n    const eff", "cr=ed.filter(e=>EVSRC[e]<3),DB=Math.round(db);\n    const eff")
r("let s=0,w=0,weak=0;for(const e of r.edges){const v=X[e];if(v!==v)continue;", "let s=0,w=0,weak=0;for(const e of r.edges){const v=X[e];if(v!==v||EPED[e]===1||EVSRC[e]>2)continue;")
r("const pct=v=>Math.round(v*100);\n  const xingRow", "const pct=v=>Math.round(v*100);\n  /* street overview boxes: crossing (none where there are no cars) and noise */\n  const xingRow")
r("':ws>0?'רוב האורך אפשר לחצות. ב-'+pct(ws)+'% ממנו החצייה מתחת ל-30.':", "':pct(ws)>0?'רוב האורך אפשר לחצות. ב-'+pct(ws)+'% ממנו החצייה מתחת ל-30.':")
r("אבל רק ב-'+pct(ws)+'% ממנו החצייה מתחת ל-30.'", "אבל '+(pct(ws)>0?'רק ב-'+pct(ws)+'% ממנו':'אף מקטע לא יורד')+(pct(ws)>0?' החצייה מתחת ל-30.':' מתחת ל-30.')")
r("RGk('75+ dB','65','שקט')", "RGk(LRI('75+ dB'),'65','שקט')")
s = s.replace("שביל חסר: חיבור שכונה", "חיבור שכונה לאופניים")

# colour: the score ramp carries meaning, the magenta marks proposals as on the map, the rest is ink and grey
for a, b in [("lineChip(l),LINECOL[l])", "lineChip(l))"), ("'קוד תחנה '+BUSSTOPS.code[i],'#1d3f8f')", "'קוד תחנה '+BUSSTOPS.code[i])"), ("head(nm,sub,'#1d3f8f')", "head(nm,sub,colRG(SCORE[e]))"),
             ("'חניון מורשה','#c2410c')", "'חניון מורשה')"), ("head('חניון '+o.n,esc(o.a),'#1e3a8a')", "head('חניון '+o.n,esc(o.a))"), ("esc(o.m||''),'#1d4ed8')", "esc(o.m||''))"),
             ("o.use?esc(o.use):'','#ea580c')", "o.use?esc(o.use):'')"), ("'</span>',PSTG_COL[r[2]])", "'</span>')"), ("' · בהליך תכנון','#7c3aed')", "' · בהליך תכנון')"), ("head(o.n,esc(o.a),'#db2777')", "head(o.n,esc(o.a))"),
             (",planned?'#6b9b86':TOK.fut)+", ")+"), ("' ק״מ',NETCOL[k])+", "' ק״מ',colRG(st.score/100))+")]:
    r(a, b, s.count(a) or 1)
s = re.sub(r"\bhead\(title,sub,col\)", "head(title,sub)", s); s = re.sub(r"\bhead\(t,sub,col\)", "head(t,sub)", s)
r("head(o.label||'נקודה שבחרתם במפה',o.hood?esc(o.hood.name):'',colMin(tmax))", "head(o.label||'נקודה שבחרתם במפה',o.hood?esc(o.hood.name):'')")
r("c.font='700 11px '", "c.font='700 12px '", 2)

# type: 12, 14, 16 in the interface and 24, 40 for headings; bars of one shape; one accent rule
h = h.replace(".cr.lens .cv{grid-column:3;grid-row:1;font-size:15px", ".cr.lens .cv{grid-column:3;grid-row:1;font-size:16px").replace("font-size:13.5px", "font-size:14px").replace("font-size:12.5px", "font-size:12px")
h = re.sub(r"(400|500|600|700) 13px", r"\1 14px", h); h = h.replace("font-size:13px", "font-size:14px")
h = re.sub(r"font-size:1[01]px", "font-size:12px", h); h = re.sub(r"(400|500|600|700) 1[01]px", r"\1 12px", h)
rh("clamp(26px,3vw,36px)/1.15", "40px/1.1"); rh(".fgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr))", ".fgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr))")
rh("@media (max-width:640px){", "@media (max-width:640px){.fgrid{grid-template-columns:1fr}.find h2{font-size:24px}")
rh("#0f8a5f!important;color:#fff!important}\n.yr button[data-y=\"0\"][aria-pressed=\"true\"]{background:var(--ink)!important}", "var(--ink)!important;color:#fff!important}")
rh(".futbox{background:#f1f8f4;border-inline-start:3px solid #0f8a5f}", ".futbox{background:#faf8f4}"); rh(".futtag{background:#0f8a5f;", ".futtag{background:var(--ink);")
rh(".note.warn{background:#fdf3e7;border-right:3px solid #d97706;padding:8px 12px}", ".note.warn{background:#faf8f4;border-inline-start:4px solid #c9c1b0;padding:8px 12px}")
rh("color:var(--accent);letter-spacing:.04em}", "color:var(--ink-3);letter-spacing:.04em}"); rh("color:#fff;background:var(--accent);padding:4px 4px;", "color:var(--ink);background:var(--rule-2);padding:4px;")
rh(".opennw{all:unset;cursor:pointer;font-weight:700;color:#0f766e;", ".opennw{all:unset;cursor:pointer;font-weight:700;"); rh("color:#0b6b3a;border-bottom:1px dotted currentColor}", "color:var(--ink);border-bottom:1px solid currentColor}")
rh(".nlist button.flyto:hover{color:#0b6b3a}", ".nlist button.flyto:hover{border-bottom-style:solid}")
rh(".cr.sub{grid-template-columns:104px 1fr;", ".cr.sub{grid-template-columns:132px 1fr;"); rh(".cr.sub.n3{grid-template-columns:104px 1fr 36px}", ".cr.sub.n3{grid-template-columns:132px 1fr 36px}")
rh(".cr .cn small.w{", ".cr .cn small.w{white-space:nowrap;")
rh(".dist{display:flex;height:14px;border-radius:2px", ".dist{display:flex;height:14px;border-radius:4px"); rh(".br .bb{height:8px;background:var(--rule-2);position:relative}.br .bb i{", ".br .bb{height:8px;background:var(--rule-2);position:relative;border-radius:4px;overflow:hidden}.br .bb i{")
rh(".cp .cb{height:6px;", ".cp .cb{height:8px;"); rh(".fbars .tr{height:14px;background:var(--rule-2);position:relative}", ".fbars .tr{height:8px;background:var(--rule-2);position:relative;border-radius:4px;overflow:hidden}")
rh(".hb{position:relative;height:22px;background:var(--paper-2);margin:4px 0}", ".hb{position:relative;height:22px;background:var(--paper-2);margin:4px 0;border-radius:4px;overflow:hidden}"); rh("font-style:normal;color:#121212;mix-blend-mode:normal}", "font-style:normal;color:#121212;text-shadow:0 0 3px #fff,0 0 3px #fff,0 0 3px #fff}")
rh(".sbar{display:flex;height:24px;", ".sbar{display:flex;height:22px;border-radius:4px;overflow:hidden;")
rh("#cdet{border-top:2px solid var(--ink)}", """#cdet{margin:0 -16px;padding:12px 16px;border-bottom:1px solid var(--rule);background:#faf8f4}#cdet[hidden]{display:none}
.tiles+.lbl,.nstrip-l+.lbl,.bars+.lbl,.note+.lbl,svg+.lbl,.tiles+.tiles,.hb+.lbl{margin-top:16px}
.navb{display:block;width:100%;text-align:start;border:0;border-bottom:1px solid var(--rule);background:#fff;padding:12px 16px;font:600 14px/1.2 var(--sans);color:var(--ink);cursor:pointer;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.navb:hover{background:var(--paper-2)}
.panel section.tight{padding-block:8px}.seg-up{margin-bottom:12px}section.tight .seg-up{margin:0}
@media (max-width:980px){.drawer{max-height:calc(100% - 180px)}.drawer.on{bottom:116px}.cta3d{display:none}}""")
rh("עדכון: 18.12.2026", "ספירות תנועה<br>עדכון: 22.12.2026"); rh("Open Bus<br>ספירות תנועה", "Open Bus · ספירות תנועה")
if "עדכון: 22.12.2026" not in h: raise SystemExit("date")

# ---- second round, after looking at every card ----
r("row(o,'nw','הליכה: '", "row(o,'nwc','הליכה: '")
r("ציון ההליכה של השכונה: '+Math.round(q.walk)+', מקום '", "בציון ההליכה: מקום '")
r(".map(([v,l,tip,col])=>'<div'+(tip?' data-tip=\"'+esc(tip)+'\"':'')+'><b class=\"num\"'+(col?' style=\"color:'+col+'\"':'')+'>'", ".map(([v,l,tip])=>'<div'+(tip?' data-tip=\"'+esc(tip)+'\"':'')+'><b class=\"num\">'")
r("AX.map(([a,l,tip])=>'<div class=\"cr\"", "AX.map(([a,l,tip])=>'<div class=\"cr n3\"")
s = s.replace("' דונם גנים':''),NETCOL[k])", "' דונם גנים':''),colRG(st.score/100))"); assert "NETCOL[k])+" not in s, s.count("NETCOL[k])+")
r("    h+='<section>'+lbl('הרחובות כאן','לפי אורך')", "    {const av=meanN(ed,e=>SCORE[e]);h+='<section><div class=\"pillrow\" style=\"margin-top:0\"><div class=\"pill\" style=\"background:'+colRG(scoreT(av))+'\">'+Math.round(av*100)+'</div><p class=\"pill-t\">ציון '+lensName()+' ממוצע כאן, מתוך 100</p></div></section>';}\n    h+='<section>'+lbl('הרחובות כאן','לפי אורך')")
# search: the exact name first, then names that begin with the query
r("  sugg=sugg.slice(0,12);sel=", "  {const T={h:0,r:1,st:1,s:2,d:3,a:4},core=x=>norm(x).replace(/^(דרך|שדרות|תחנת|רחוב|שד) /,''),rk=g=>{const n=norm(g.l),c=core(g.l),z=num?q:stn;return (n===z||c===z?0:n.startsWith(z)||c.startsWith(z)?10:20)+T[g.t];};sugg=sugg.map((g,i)=>[rk(g),i,g]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2]);}\n  sugg=sugg.slice(0,12);sel=")
r("else if(g.t==='st')openStreet(g.i);", "else if(g.t==='st'){const ed=streetEdges(g.i);openStreet(g.i,ed[ed.length>>1]);}")
rh(".cr.lens{grid-template-columns:112px 1fr 36px;", ".cr.lens,.cr.n3{grid-template-columns:132px 1fr 36px;"); rh(".cr.sub{grid-template-columns:132px 1fr;", ".cr.sub{grid-template-columns:124px 1fr 36px;"); rh(".cr.sub.n3{grid-template-columns:132px 1fr 36px}", ".cr.sub.n3{grid-template-columns:124px 1fr 36px}")
rh(".cr.sub.n3 .cv{grid-column:3;grid-row:1;text-align:left;font-size:14px}", ".cr.sub.n3 .cv{grid-column:3;grid-row:1;text-align:left;font-size:14px}.cr.n3:not(.sub) .cv{grid-column:3;grid-row:1;text-align:left;font-size:16px;font-weight:700;color:var(--ink)}")
rh(".srank button:has(i.rk){grid-template-columns:18px 1fr auto}.srank button i.rk{width:18px;height:18px;", ".srank button:has(i.rk){grid-template-columns:24px 1fr auto}.srank button i.rk{width:24px;height:24px;")
rh(".nlist button.flyto{all:unset;cursor:pointer;border-bottom:1px dotted currentColor}.nlist button.flyto:hover{border-bottom-style:solid}", ".nlist button.flyto{all:unset;cursor:pointer;vertical-align:top;text-decoration:underline dotted;text-underline-offset:4px}.nlist button.flyto:hover{text-decoration-style:solid}")
rh(".tiles>div{border-top", ".tiles:has(>:nth-child(4):last-child){grid-template-columns:1fr 1fr}.tiles>div{border-top")
rh(".tiles+.lbl,.nstrip-l+.lbl,.bars+.lbl,.note+.lbl,svg+.lbl,.tiles+.tiles,.hb+.lbl{margin-top:16px}", "section>.lbl:not(:first-child),#cdet>.lbl:not(:first-child),.tiles+.tiles{margin-top:16px}.note+.go,.note+.btns{margin-top:12px}")

# ---- third round: controls, map and drawer ----
# bus lines on the seafront: pipeline/buses_v28.py moved them from the promenade to Herbert Samuel
for f_, ks in (("more", ("edge_peak", "edge_day", "edge_buslane")), ("obus", ("v", "c", "n", "v0", "n0"))):
    a_, b_ = json.loads(rd(f_ + ".json")), json.load(open(os.path.join(DATA, f_ + ".json"), encoding="utf-8"))
    for k in ks: (a_["gtfs"] if f_ == "more" else a_)[k] = (b_["gtfs"] if f_ == "more" else b_)[k]
    json.dump(a_, open(os.path.join(DST, f_ + ".json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
r("$$('#modes button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.m===k));recolor()", "recolor()")
r("if(S.lens!==k)setLens(k);protoLensSync();cardLens();}", "if(S.lens!==k)setLens(k);protoLensSync();cardLens();renderPanel();updateHint();}")
# a card far from the chosen neighbourhood releases it, so the map is not dimmed around the wrong place
r("function navOpen(q){", """function hoodRelease(){if(S.selHood<0||!S.ent)return;const e=S.ent,xy=e.t==='point'?S.origin&&[S.origin.x,S.origin.y]:entXY(e);let inside=true;
  if(e.t==='road')inside=S.prof.edges.some(q=>EHOOD[q]===S.selHood);else if(e.t==='seg')inside=EHOOD[e.e]===S.selHood;else if(xy){const h=hoodAt(xy[0],xy[1]);inside=!!h&&h.i===S.selHood;}
  if(!inside){S.selHood=-1;AREA=null;vpKey='';computeArea();bump();}}
function navOpen(q){""")
r("const p=$('#card');p.innerHTML=html;const h3=", "hoodRelease();const p=$('#card');p.innerHTML=html;const h3=")
# one label per garden name on the screen, the largest first
r("GARDENS.forEach((g,i)=>{if(g.a<minA)return;const x=sx(g.x),y=sy(g.y);if(!on(x,y,0))return;", "const seenG=new Set();GORD.forEach(i=>{const g=GARDENS[i];if(g.a<minA||seenG.has(g.n))return;const x=sx(g.x),y=sy(g.y);if(!on(x,y,0))return;seenG.add(g.n);")
r("function drawLabels(c,t3){", "const GORD=GARDENS.map((g,i)=>i).sort((a,b)=>GARDENS[b].a-GARDENS[a].a);\nfunction drawLabels(c,t3){")
# dark text on the light middle of the ramp
r("const tiles=arr=>", "const onCol=c=>{const m=(String(c).match(/[\\d.]+/g)||[0,0,0]).slice(0,3).map(v=>{v=+v/255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4;}),L=.2126*m[0]+.7152*m[1]+.0722*m[2];return 'background:'+c+';color:'+(L>.33?'#121212;text-shadow:none':'#fff');};\nconst tiles=arr=>")
s, k_ = re.subn(r"class=\"pill\" style=\"background:'\+(colRG\((?:[^()]|\([^()]*\))*\))\+'", "class=\"pill\" style=\"'+onCol(\\1)+'", s); assert k_ == 4, k_
# the drawing on a phone: header on its own line, key and source under the drawing
r("  const ly=H2-22;let lx=w-LW-iw+64;", "  const wide=w>=700,ly=H2-22;let lx=w-LW-iw+64;")
r("  lg.forEach(([t,n])=>{s+=t==='tree'", "  if(wide)lg.forEach(([t,n])=>{s+=t==='tree'")
i = s.index("  s+='<text x=\"'+(w-LW-iw)+'\" y=\"'+(H2-6)+'\""); s = s[:i] + "  if(wide)" + s[i + 2:]
r("aria-label=\"סגירת הפרופיל\">×</button></div></div>'+s;", "aria-label=\"סגירת הפרופיל\">×</button></div></div>'+s+(w<700&&S.dview!=='chart'?'<p class=\"src ill-src\">איור סכמטי. עצים, ירוק, שבילים, רמזורים, תחנות וכיכרות במקומם לפי השכבות העירוניות. מספר הנתיבים משוער: אין שכבה פתוחה שלהם.</p>':'');")
rh("@media (max-width:980px){.drawer{max-height", "@media (max-width:980px){.dh{flex-wrap:wrap;padding:12px 16px 4px}.dh>div{flex:1 1 100%}.dh>div+div{justify-content:space-between}#dval{min-width:0!important;flex:1}#d-x{position:absolute;top:12px;left:16px}.dh h4{padding-left:40px}.ill-src{padding:0 16px 12px}.drawer{max-height")
# grey where a colour said nothing about a score
s = s.replace("background:#c2410c\"></i></span><b class=\"num\">", "background:#77746c\"></i></span><b class=\"num\">")
L_ = s.split("\n")
for i_, l_ in enumerate(L_):
    if "lbl('תושבים עד 10 דק׳ הליכה מתחנה')" in l_: L_[i_] = l_.replace("#d1253a", "#c9c4b8").replace("#7c4ea6", "#a8a29e")
    elif "class=\"kick\">רכבת ורק״ל" in l_: L_[i_] = l_.replace("#d1253a", "#a8a29e").replace("#7c4ea6", "#44423d")
s = "\n".join(L_)
rh(".sublayers button[aria-pressed=\"true\"]{background:#44423d;border-color:#44423d;", ".sublayers button[aria-pressed=\"true\"]{background:var(--ink);border-color:var(--ink);")
rh(".cr.lens,.cr.n3{grid-template-columns:132px 1fr 36px;", ".cr.lens,.cr.n3{grid-template-columns:146px 1fr 32px;"); rh(".cr.sub{grid-template-columns:124px 1fr 36px;", ".cr.sub{grid-template-columns:138px 1fr 32px;"); rh(".cr.sub.n3{grid-template-columns:124px 1fr 36px}", ".cr.sub.n3{grid-template-columns:138px 1fr 32px}")
rh(".tile b .dl{font-size:12px;vertical-align:super}", ".tiles b .dl{display:inline-block;margin-top:0;vertical-align:middle}.tgl+.tiles,.sw+.tiles{margin-top:12px}")
rh(".cr.lens .cn{font-weight:700}", ".cr.lens .cn{font-weight:700;white-space:nowrap}")
rh(".fbars .br{display:grid;grid-template-columns:130px 1fr 52px;", ".fbars .br span:first-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.fbars .br{display:grid;grid-template-columns:160px 1fr 44px;")
rh(".method{max-width:1100px;", ".method{columns:2;column-gap:40px;max-width:1100px;"); rh("color:var(--ink-2);display:grid;grid-template-columns:1fr 1fr;gap:12px 40px}", "color:var(--ink-2)}.method li,.method p{break-inside:avoid}.method h4{break-after:avoid}")
rh("margin:0 0 8px;grid-column:1/-1}", "margin:0 0 8px;column-span:all}"); rh(".method{grid-template-columns:1fr;", ".method{columns:1;")
rh("button{font-family:inherit}", "button{font-family:inherit}small{font-size:12px}")
rh(".illthumb{display:block;width:100%;margin:12px 0 4px;", ".illthumb{display:block;width:calc(100% - 32px);margin:0 16px 4px;")
# the open detail comes back with the card
r("NAV.stack.push({...NAV.cur,", "NAV.stack.push({...NAV.cur,cf:NAV.src==='card'&&$('#cdet')&&!$('#cdet').hidden&&$('#cdet').previousElementSibling?$('#cdet').previousElementSibling.dataset.ck:null,")
r("NAV.quiet=true;try{navOpen(q);", "NAV.quiet=true;try{navOpen(q);if(q.cf&&S.prof)focusComp(S.prof,q.cf);")
# the drawing and the overview boxes join the card just after it is written: set the scroll again once they are in
r("setTab('sel');$('#pbody').scrollTop=top;", "setTab('sel');keepTop(top);"); r("$('#pbody').scrollTop=q.top;flyTo(q.v", "keepTop(q.top);flyTo(q.v")
r("function navBack(){", "function keepTop(t){const b=$('#pbody');b.scrollTop=t;requestAnimationFrame(()=>{b.scrollTop=t;});}\nfunction navBack(){")
r("return '<div class=\"lg-t\" style=\"display:block;font-size:12px\" data-tip", "return '<div class=\"lg-n\" data-tip")
rh(".lg-k{display:flex;", ".lg-n{color:var(--ink-3);margin-top:4px}.lg-k{display:flex;")

# ---- one mark on the map at a time (Ido, 22.12 15:43): opening a street, a station, anything, releases the chosen neighbourhood,
# and choosing a neighbourhood closes the card. The neighbourhood stays one step back: the line on the card, Esc, the browser's back
i = s.index("function hoodRelease(){"); j = s.index("function navOpen(q){", i)
s = s[:i] + """function entIn(h){const e=S.ent,xy=e.t==='point'?S.origin&&[S.origin.x,S.origin.y]:entXY(e);if(e.t==='road')return S.prof.edges.some(q=>EHOOD[q]===h);if(e.t==='seg')return EHOOD[e.e]===h;if(!xy)return true;const o=hoodAt(xy[0],xy[1]);return !!o&&o.i===h;}
function hoodRelease(){if(S.selHood<0||!S.ent)return;const h=S.selHood;if(!NAV.quiet&&!NAV.stack.length&&entIn(h))NAV.stack.push({hood:h,key:'hood:'+h,title:HOODS[h].name,top:$('#panel').dataset.tab==='area'?$('#pbody').scrollTop:0,v:{cx:V.cx,cy:V.cy,s:V.s},mode:S.mode,m0:null,m1:null});
  S.selHood=-1;AREA=null;vpKey='';computeArea();bump();}
""" + s[j:]
r("function navOpen(q){const e=q.ent;", "function navOpen(q){if(q.hood!=null){selectHood(q.hood);return;}const e=q.ent;")
r("NAV.stack.shift();}}else NAV.stack.length=0;}", "NAV.stack.shift();}}else{const b=NAV.stack[0];NAV.stack.length=0;if(b&&b.hood!=null&&S.selHood<0&&entIn(b.hood))NAV.stack.push(b);}}")
r("function selectHood(i,fly){S.selHood=i;", "function selectHood(i,fly){if(i>=0&&$('#card').innerHTML){if(S.origin)clearOrigin();else closeCard(true);}S.selHood=i;")
r("if(S.selHood>=0)return 'h='+encodeURIComponent(HOODS[S.selHood].name);return '';};", "const b=NAV.stack[0],hb=S.selHood>=0?S.selHood:b&&b.hood!=null?b.hood:-1;return hb>=0?'h='+encodeURIComponent(HOODS[hb].name):'';};")
r("if(S.ent)closeCard(true);if(i>=0)selectHood(i,true);}\n      else{if(S.ent)closeCard();", "if(i>=0)selectHood(i,true);}\n      else{if(S.origin)clearOrigin();else if(S.ent)closeCard();")
r("  const apply=()=>{applying=true;", "  const apply=()=>{applying=true;NAV.src='map';")
r("b.textContent='→ חזרה אל '+NAV.stack[NAV.stack.length-1].title;", "const q=NAV.stack[NAV.stack.length-1];b.textContent=(q.hood!=null?'→ חזרה לשכונה: ':'→ חזרה אל ')+q.title;")
r("if(NAV.stack.length||(S.ent&&!has)){applying=true;", "const tp=NAV.stack[NAV.stack.length-1];if(tp?!(tp.hood!=null&&has):S.ent&&!has&&!/(^#|&)h=/.test(location.hash)){applying=true;")
import subprocess
open(os.path.join(DST, "app.js"), "w", encoding="utf-8").write(s); open(os.path.join(DST, "index.html"), "w", encoding="utf-8").write(h)
subprocess.run(["node", "--check", os.path.join(DST, "app.js")], check=True); print("ok", len(s))
