/* paths: begin */
/* ---------- the ways without cars, as streets (pipeline/paths_v62.py, data/paths.json; Ido, 31.12.2026: "a path with no cars that leads from one place to
   another is exactly like a street"). The pieces of WAYS grouped into named ways, each with a score and the same card as a street. Nothing here moves a
   street score ---------- */
const PATHS=(()=>{const J_=J('d-paths');if(!J_||!WAYS)return null;const L_=J_.paths,OF=new Map();L_.forEach((p,i)=>p.w.forEach(w=>OF.set(w,i)));
  const of=w=>OF.has(w)?OF.get(w):-1,num=v=>v==null?NaN:v/100;
  const val=p=>num(S.lens?p[S.lens]:p.score);
  const lineOf=w=>{const L=WAYS.L;return L.xy.slice(L.st[w],L.st[w+1]);};
  const trace_=(c,p)=>{const L=WAYS.L;for(const w of p.w){c.moveTo(sx(L.xy[L.st[w]]),sy(L.xy[L.st[w]+1]));for(let k=L.st[w]+2;k<L.st[w+1];k+=2)c.lineTo(sx(L.xy[k]),sy(L.xy[k+1]));}};
  /* on the map: a named way carries the colour of its score, like a street; without a score in this lens it stays grey */
  function draw(c,level){if(S.mode!=='score')return;const r=WAYS.role(),by=new Map(),[X0,Y0,X1,Y1]=viewRect(30/V.s);
    L_.forEach(p=>{const v=val(p);if(v!==v||p.bb[2]<X0||p.bb[0]>X1||p.bb[3]<Y0||p.bb[1]>Y1)return;const col=colRG(v);let a=by.get(col);if(!a)by.set(col,a=[]);for(const w of p.w)if(level(w,r))a.push(w);});
    const L=WAYS.L,w_=clamp(0.9+V.s*1.9,1.4,4.2);c.save();c.lineCap='round';c.lineJoin='round';c.setLineDash([]);
    for(const pass of[0,1])for(const[col,a]of by){c.beginPath();for(const w of a){c.moveTo(sx(L.xy[L.st[w]]),sy(L.xy[L.st[w]+1]));for(let k=L.st[w]+2;k<L.st[w+1];k+=2)c.lineTo(sx(L.xy[k]),sy(L.xy[k+1]));}c.strokeStyle=pass?col:'rgba(251,250,247,.95)';c.lineWidth=pass?w_:w_+2.2;c.stroke();}
    c.restore();}
  /* the way that is pointed at, or whose card is open: the same colour, wide, with its doors and its dead ends */
  function mark(c,i,on){const p=L_[i];if(!p)return;const v=val(p),col=v===v?colRG(v):'#77746c';c.save();c.lineCap='round';c.lineJoin='round';c.setLineDash([]);c.beginPath();trace_(c,p);
    c.strokeStyle='#fff';c.lineWidth=Math.max(on?9:7,V.s*(on?10:8));c.stroke();c.strokeStyle=col;c.lineWidth=Math.max(on?5:4,V.s*(on?6:5));c.stroke();
    if(on){for(const e of p.ent){c.beginPath();c.arc(sx(e[0]),sy(e[1]),5,0,7);c.fillStyle='#fff';c.fill();c.lineWidth=2.2;c.strokeStyle=col;c.stroke();}
      for(const d of p.dead){const x=sx(d[0]),y=sy(d[1]);c.beginPath();c.moveTo(x-4,y-4);c.lineTo(x+4,y+4);c.moveTo(x+4,y-4);c.lineTo(x-4,y+4);c.strokeStyle='#77746c';c.lineWidth=2;c.stroke();}}
    c.restore();}

  /* ---------- words ---------- */
  const KIND={1:'שביל אופניים',2:'גשר',3:'גשר',4:'מעבר תת-קרקעי',5:'שביל',6:'מעבר תת-קרקעי'};
  const under=p=>p.k===4||p.k===6,bridge=p=>p.k===2||p.k===3;
  const where=p=>p.from&&p.to&&p.from!==p.to?'בין '+p.from+' ל'+(/^[א-ת]/.test(p.to)?'':'-')+p.to:p.from||p.to?'ליד '+(p.from||p.to):'';
  const SURF={asphalt:'אספלט',concrete:'בטון',paving_stones:'אבנים משתלבות',paved:'סלול',dirt:'עפר',unpaved:'לא סלול',ground:'אדמה',wood:'עץ',compacted:'מצע מהודק',fine_gravel:'חצץ דק',gravel:'חצץ',sand:'חול',sett:'אבני ריצוף',cobblestone:'אבנים'};
  const hoods=p=>p.h.map(h=>HOODS[h].name).join(', ');
  const stName=j=>P.rail_future.n.length&&CORE.pois.rail_now.n[j].split(' · ').pop().replace('ארלוזרוב','ארלוזורוב');
  const scene=(p,o)=>{const v=val(p),col=v===v?colRG(v):'#77746c';return{lines:p.w.map(w=>({xy:lineOf(w),col,w:(o&&o.w)||1.5,ms:900})),over:true,
    rings:p.ent.map(e=>({x:e[0],y:e[1],r:9,fill:'#fff',col})).concat((o&&o.rings)||[]),labels:(o&&o.labels)||[],bb:(o&&o.bb)||[p.bb[0]-90,p.bb[1]-90,p.bb[2]+90,p.bb[3]+90]};};
  const ends=p=>{const q=p.span?[p.ent[p.span.a],p.ent[p.span.b]]:[p.ent[0]];return q.map((e,i)=>({x:e[0],y:e[1],t:(i?p.to:p.from)||''})).filter(o=>o.t);};

  function claims(p){const a=[],add=o=>a.push(o),sv=p.span&&p.span.net!=null?p.span.net-p.span.way:0;
    add({k:'short',s:1,t:where(p)?'מחבר '+where(p):'דרך בלי מכוניות',p:'**'+fmtM(p.len)+'** בלי מכוניות'+(p.over.length?', '+(under(p)?'מתחת ל':bridge(p)?'מעל ':'ליד ')+p.over.join(' ו'):'')+', ו-'+(p.ent.length===1?'כניסה אחת':p.ent.length+' כניסות')+' מהרחובות.'+(p.by.length?' עובר ליד '+p.by.join(', ')+'.':''),m:()=>scene(p,{labels:ends(p)})});
    if(p.span){if(p.span.net==null)add({k:'short',s:1,t:'אין לו תחליף ברחובות',p:'בין שתי הכניסות הרחוקות שלו אין ברשת הרחובות דרך של עד 8 ק״מ.',m:()=>scene(p,{labels:ends(p)})});
      else if(sv>=50)add({k:'short',s:1,t:'חוסך '+fmtM(Math.round(sv/10)*10),p:'בין שתי הכניסות הרחוקות: **'+nice(p.span.way)+' מ׳ בשביל**, '+nice(p.span.net)+' מ׳ ברחובות.',v:ARG.V_.short(p.span.way,p.span.net,'בשביל','#dbe6ea'),m:()=>scene(p,{labels:ends(p)})});
      else add({k:'short',s:0,t:'לא מקצר את הדרך',p:'ברחובות זה '+nice(p.span.net)+' מ׳, בשביל '+nice(p.span.way)+' מ׳. היתרון שלו הוא ההליכה בלי מכוניות.',m:()=>scene(p,{labels:ends(p)})});}
    add({k:'reach',s:p.pop10>=8000?1:p.pop10<2000?-1:0,t:p.pop10<400?'מעט תושבים בהישג הליכה':nice(p.pop10)+' תושבים עד 10 דקות',p:(p.pop5>=50?'**'+nice(p.pop5)+' תושבים** גרים עד 5 דקות הליכה מאחת הכניסות, ':'')+nice(p.pop10)+' עד 10 דקות, ו-'+nice(p.popb)+' עד 10 דקות באופניים.'+(p.gain>=50?' ל-**'+nice(p.gain)+' תושבים** הוא מקצר את הדרך לצורך יומי או לרכבת, בממוצע ב-'+nice(p.gainM)+' מ׳.':''),m:()=>scene(p,{bb:[p.bb[0]-700,p.bb[1]-700,p.bb[2]+700,p.bb[3]+700]})});
    if(p.st.length){const[j,d]=p.st[0],x=P.rail_now.xy[2*j],y=P.rail_now.xy[2*j+1];add({k:'rail',s:d<=400?1:0,t:'תחנת '+stName(j)+': '+fmtM(d),p:p.st.map(q=>'תחנת '+stName(q[0])+' '+nice(q[1])+' מ׳').join(', ')+'. מרחק הליכה ברחובות מהכניסה הקרובה.',m:()=>scene(p,{rings:[{x,y,r:22,fill:'#fff'}],labels:[{x,y,t:'תחנת '+stName(j),dy:24}],bb:[Math.min(x,p.bb[0])-120,Math.min(y,p.bb[1])-120,Math.max(x,p.bb[2])+120,Math.max(y,p.bb[3])+120]})});}
    if(p.dead.length)add({k:'gap',s:-1,t:p.dead.length===1?'קצה אחד לא מגיע לרחוב':p.dead.length+' קצוות לא מגיעים לרחוב',p:'לפי המפה יש כאן סוף דרך. ייתכן שיש שם כניסה שלא מופתה.',m:()=>scene(p,{rings:p.dead.map(d=>({x:d[0],y:d[1],r:14,fill:'rgba(119,116,108,.25)',col:'#77746c'}))})});
    if(p.ent.length>1&&p.cw.cross<50)add({k:'gap',s:-1,t:'מעט כניסות לאורך הדרך',p:'כניסה בממוצע כל '+nice(Math.round(p.len/(p.ent.length-1)))+' מ׳. עד 200 מ׳ נחשב טוב.',m:()=>scene(p)});
    if(p.shade!=null)add({k:'shade',s:p.shade>=50?1:p.shade<20?-1:0,t:p.shade<20?'כמעט בלי צל עצים':p.shade+'% מהדרך בצל',p:'**'+p.shade+'%** מהדרך מתחת לחופת עצים, לפי סקר החופות 2024.'+(under(p)?' בקטע התת-קרקעי יש צל גם בלי עצים, והוא לא נספר.':''),m:()=>scene(p)});
    if(p.busy>=40)add({k:'noise',s:-1,t:'צמוד לכביש עמוס',p:'**'+p.busy+'%** מהדרך עד 25 מ׳ מכביש עם 16,000 כלי רכב ביום ומעלה. את הרעש על השביל עצמו לא מדדנו.',m:()=>scene(p)});
    if(p.steps>=10)add({k:'gap',s:-1,t:'יש מדרגות',p:'כ-'+nice(p.steps)+' מ׳ מדרגות, לפי OpenStreetMap. בכיסא גלגלים, בעגלה או באופניים קשה לעבור.',m:()=>scene(p)});
    add(p.ride===1?{k:'bike',s:1,t:'מותר לרכוב',p:'שביל אופניים'+(p.width?' ברוחב '+p.width+' מ׳':'')+', לפי '+(p.osm<50?'שכבת השבילים העירונית':'OpenStreetMap')+'.',m:()=>scene(p)}:p.ride<0?{k:'bike',s:-1,t:'לא לרכיבה',p:'לפי OpenStreetMap הרכיבה אסורה כאן או שיש מדרגות. אין ציון אופניים.',m:()=>scene(p)}:{k:'bike',s:0,t:'לא מסומן כשביל אופניים',p:'אין נתון אם מותר לרכוב. הציון כמו של רחוב בלי מכוניות ובלי שביל.',m:()=>scene(p)});
    return a;}

  /* ---------- the rows of a lens ---------- */
  const C={car:{k:'car',label:'בלי מכוניות',w:14,tip:'אין כאן תנועה של מכוניות ואין כביש לחצות לאורך הדרך.'},
    dest:{k:'dest',label:'יעדים יומיים',w:24,tip:'דקות ההליכה ל-7 הצרכים היומיים מהרחובות שבכניסות. אותו רכיב כמו ברחוב.'},
    cross:{k:'cross',label:'כניסות לאורך הדרך',w:9.5,tip:'המרחק הממוצע בין כניסות מהרחובות. 200 מ׳ ומטה = 100, 400 מ׳ ומעלה או כניסה אחת = 0.'},
    shade:{k:'shade',label:'צל',w:9.5,tip:'אחוז מהדרך בצל חופת עצים, סקר 2024. 60% = 100, 15% = 0.'},
    width:{k:'width',label:'רוחב',w:9.5,tip:'רוחב השביל לפי שכבת העירייה. 1.5 מ׳ = 0, 3.5 מ׳ = 100. בלי נתון, לא נכנס לציון.'},
    path:{k:'path',label:'השביל',w:60,tip:'שביל לאופניים בלי מכוניות: 100 ברוחב 2.5 מ׳ ומעלה, אחרת 70.'},
    net:{k:'net',label:'רציפות הרשת',w:15,tip:'גודל רשת השבילים בכניסות. אותו רכיב כמו ברחוב.'},
    comf:{k:'comf',label:'נוחות',w:25,tip:'ממוצע של צל, עסקים לאורך הדרך וירוק.'},
    street:{k:'street',label:'דרך בלי שביל',w:0,tip:'כמו רחוב בלי רכב ובלי שביל: 55, ועוד עד 10 לפי הנוחות.'},
    freq:{k:'freq',label:'תדירות',w:29,tip:'בתחנה הטובה ליד הכניסות. אותו רכיב כמו ברחוב.'},acc:{k:'acc',label:'תחנה מרכזית',w:21,tip:'הליכה מהכניסות לתחנה מרכזית. אותו רכיב כמו ברחוב.'},rapid:{k:'rapid',label:'תחבורה מהירה',w:17,tip:'הליכה מהכניסות לרכבת או לרק״ל. אותו רכיב כמו ברחוב.'}};
  const txt=(p,k)=>k==='car'?'אין':k==='cross'?(p.ent.length<2?'כניסה אחת':'כל '+nice(Math.round(p.len/(p.ent.length-1)))+' מ׳'):k==='shade'?(p.shade==null?'אין נתון':p.shade+'%'):k==='width'?(p.width?p.width+' מ׳':'אין נתון'):k==='path'?(p.width?p.width+' מ׳':'רוחב: אין נתון'):'';
  function rowsOf(p){const m={walk:p.cw,bike:p.cb,transit:p.ct}[S.lens];const keys=Object.keys(m);
    if(!keys.length)return '<p class="note">אין ציון אופניים לדרך הזו.</p>';
    return keys.map(k=>compRow(C[k],num(m[k]),txt(p,k)||(m[k]==null?'אין נתון':String(m[k])),false)).join('');}
  function missing(p){const m=['מקומות עבודה','רעש על השביל','נגישות בכיסא גלגלים','שעות פתיחה ושערים'];
    if(p.lit==null)m.push('תאורה');if(!p.surf)m.push('חומר הריצוף');if(!p.width)m.push('רוחב');if(p.shade==null)m.push('צל');
    return kv([['תאורה',p.lit==null?'אין נתון':p.lit+'% מהדרך (OSM)'],['ריצוף',p.surf?(SURF[p.surf]||p.surf)+' (OSM)':'אין נתון'],['רוחב',p.width?p.width+' מ׳':'אין נתון'],['עסקים עד 30 מ׳',p.biz],['בתי ספר וגני ילדים עד 100 מ׳',p.near.school+p.near.kinder]])+'<p class="note">אין נתון על: '+m.join(', ')+'.</p>';}
  /* ---------- the card: the street's card, part for part ---------- */
  function card(i){const p=L_[i];if(!p)return;S.ent={t:'path',i};bump();
    const tot=num(p.score),ed=p.ent.map(e=>e[2]),l0=S.lens?LENS[S.lens]:null;
    const rows=l0?rowsOf(p):urbanRows(ed);
    const g={hi:[],mid:[],lo:[]};for(const l of LENSES){const v=num(p[l.k]);if(v===v)(v>=0.75?g.hi:v>=0.5?g.mid:g.lo).push(LPREP[l.k]);}
    const and=q=>q.length<2?q.join(''):q.slice(0,-1).join(', ')+' ו'+q[q.length-1],vd=[g.hi.length&&'חזק '+and(g.hi),g.mid.length&&'בינוני '+and(g.mid),g.lo.length&&'חלש '+and(g.lo)].filter(Boolean).join('; ');
    const sv=p.span&&p.span.net!=null?p.span.net-p.span.way:0;
    const lead='דרך בלי מכוניות'+(where(p)?' '+where(p):'')+(p.over.length&&(under(p)||bridge(p))?', '+(under(p)?'מתחת ל':'מעל ')+p.over.join(' ו'):'')+'.'+(sv>=50?' היא חוסכת '+fmtM(Math.round(sv/10)*10)+' לעומת הרחובות.':'')+(p.pop10>=2000?' '+nice(p.pop10)+' תושבים גרים עד 10 דקות ממנה.':'');
    let args='';try{args=ARG.html('pa'+i+':'+YK()+(S.lens||''),claims(p));}catch(e){console.error(e);}
    const kind=KIND[p.k]||'שביל';
    showCard(head(p.n,kind+' · '+fmtM(p.len)+(p.h.length?' · '+esc(hoods(p)):''),tot===tot?colRG(tot):null)+
      '<section class="st-lead">'+scoreStrip({tot,val:k=>num(p[k]),ref:k=>CITY.lens[k],city:CITY.lens.score})+'<div class="crs">'+rows+'</div>'+(vd?'<p class="verdict">'+vd+'.</p>':'')+'<p class="pl-lead">'+esc(lead)+'</p></section>'+args+
      '<section>'+fold('עוד נתונים',missing(p)+kv([['מה נכלל בה',[...new Set(p.w.map(w=>esc(WAYS.name(w))))].join(' · ')]]))+'</section>'+
      '<section class="foot">'+svLink(p.c[0],p.c[1])+src((p.osm>=50?'צורת הדרך: OpenStreetMap, מפה שהגולשים בה מעדכנים, 23.12.2026. ':'צורת הדרך: שכבות הגשרים ושבילי האופניים של עיריית תל אביב-יפו. ')+'צל: סקר החופות 2024. תושבים: אומדן לפי אזורים סטטיסטיים 2022. הציון מחושב כמו ברחוב, ממה שאפשר למדוד בדרך בלי מכוניות, ולא משנה את ציוני הרחובות.')+'</section>',
      q=>{ARG.bind(q);bindAround(q);q.querySelectorAll('.sx-l').forEach(el=>el.onclick=()=>{setLens(el.dataset.lens);card(i);});});
    if(!NAV.quiet){const t=fitBB([p.bb[0]-90,p.bb[1]-90,p.bb[2]+90,p.bb[3]+90],24);flyTo(t.cx,t.cy,Math.min(t.s,isMobile()?Math.max(V.s,0.6):1.6),450);}}
  const go=i=>{const p=L_[i];NAV.src='map';card(i);const t=fitBB([p.bb[0]-120,p.bb[1]-120,p.bb[2]+120,p.bb[3]+120],26);flyTo(t.cx,t.cy,Math.min(t.s,1.6),600);};
  const label=i=>{const p=L_[i];return[p.n,(KIND[p.k]||'שביל')+' בלי מכוניות · '+fmtM(p.len)+(p.score!=null?' · ציון '+p.score:'')+' · לחצו לכרטיס'];};
  /* search: by the name, and by what the way leads to, passes under and passes by */
  const words=p=>[p.n,p.from,p.to,p.park,...p.over,...p.by,...p.st.filter(q=>q[1]<=250).map(q=>'תחנת '+stName(q[0]))].filter(Boolean);
  const find=has=>L_.map((p,i)=>({p,i})).filter(o=>words(o.p).some(has)).sort((a,b)=>(has(b.p.n)-has(a.p.n))||b.p.pop10-a.p.pop10).slice(0,4).map(o=>({t:'path',i:o.i,l:o.p.n,s:(KIND[o.p.k]||'שביל')+(where(o.p)?' · '+where(o.p):'')}));
  const rows=()=>L_.map((p,i)=>({pid:i,n:p.n,v:num(p.score),len:p.len,x_:p.c[0],y_:p.c[1],ed:[],k:fmtM(p.len)+' · '+nice(p.pop10)+' תושבים עד 10 דק׳'})).filter(o=>L_[o.pid].len>=200&&L_[o.pid].pop10>=500);
  return{list:L_,of,draw,mark,card,go,label,find,rows,avg:J_.avg};})();
/* paths: end */
