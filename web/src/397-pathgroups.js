/* paths in groups (desktop; Ido, 31.12.2026: not a thousand paths but a few groups by place, each with what is good and what is not).
   A path belongs to the rail station it sits by, north or south of it; else to its park; else to its neighbourhood. A group's score is the
   average of its paths' scores by length. A press on a path on the map opens its group; inside the group, a press opens the path */
const PGROUPS=(()=>{if(!PATHS)return null;const L_=PATHS.list,R=P.rail_now,BY=new Map(),OF=[];
  const stName=j=>CORE.pois.rail_now.n[j].split(' · ').pop().replace('ארלוזרוב','ארלוזורוב');
  const rail=CORE.pois.rail_now.n.map((n,j)=>/רכבת ישראל/.test(n)?j:-1).filter(j=>j>=0);
  const keyOf=p=>{if(p.park)return p.park;for(const j of rail){const x=R.xy[2*j],y=R.xy[2*j+1];if(Math.hypot(p.c[0]-x,p.c[1]-y)<=450)return(p.c[1]<y-60?'דרומית לתחנת ':'סביב תחנת ')+stName(j);}
    return p.h.length?HOODS[p.h[0]].name:'שאר העיר';};
  /* paths that cross or continue one another are one thing (Ido, 31.12.2026): they take the name of the longest among them. A web longer
     than 8 km (the Yarkon) stays split by place */
  const up=L_.map((_,i)=>i),root=i=>{while(up[i]!==i)i=up[i]=up[up[i]];return i;},at=new Map(),L=WAYS.L;
  L_.forEach((p,i)=>{for(const w of p.w)for(let j=L.st[w];j<L.st[w+1];j+=2){const k=Math.round(L.xy[j]/8)+','+Math.round(L.xy[j+1]/8),o=at.get(k);if(o==null)at.set(k,i);else if(root(o)!==root(i))up[root(o)]=root(i);}});
  const web=new Map();L_.forEach((p,i)=>{const r=root(i);if(!web.has(r))web.set(r,[]);web.get(r).push(i);});
  const lead=[];for(const ids of web.values()){const len=ids.reduce((t,i)=>t+L_[i].len,0),top=ids.reduce((a,b)=>L_[b].len>L_[a].len?b:a);for(const i of ids)lead[i]=len<=8000?top:i;}
  L_.forEach((p,i)=>{const k=keyOf(L_[lead[i]]);if(!BY.has(k))BY.set(k,[]);BY.get(k).push(i);});
  /* a place with only a few paths joins the nearest group, so that there are a few groups to choose from and not many of one or two */
  const mid=ids=>{let x=0,y=0,w=0;for(const i of ids){const p=L_[i];x+=p.c[0]*p.len;y+=p.c[1]*p.len;w+=p.len;}return[x/w,y/w];};
  const G=[...BY].map(([k,ids])=>({k,ids,c:mid(ids)}));
  for(;;){const small=G.filter(g=>g.ids.length<5&&!g.far).sort((a,b)=>a.ids.length-b.ids.length)[0];if(!small)break;
    let best=null,d=1300;for(const g of G){if(g===small)continue;const q=Math.hypot(g.c[0]-small.c[0],g.c[1]-small.c[1]);if(q<d){d=q;best=g;}}
    if(!best){small.far=true;continue;}
    if(small.ids.length>best.ids.length)best.k=small.k;best.ids.push(...small.ids);best.c=mid(best.ids);G.splice(G.indexOf(small),1);}
  const list=G.map(g=>({name:/^(פארק|גן|חוף|דרומית|סביב)/.test(g.k)?'שבילי '+g.k:'שבילים · '+g.k,ids:g.ids}));
  list.forEach((g,n)=>g.ids.forEach(i=>{OF[i]=n;}));
  const mean=(g,f)=>{let s=0,w=0;for(const i of g.ids){const v=f(L_[i]);if(v!=null&&v===v){s+=v*L_[i].len;w+=L_[i].len;}}return w?s/w:NaN;};
  const num=(g,k)=>mean(g,p=>p[k])/100,sum=(g,f)=>g.ids.reduce((s,i)=>s+f(L_[i]),0);

  function facts(g){const bad=[],good=[],len=sum(g,p=>p.len),shade=mean(g,p=>p.shade),busy=mean(g,p=>p.busy),dead=sum(g,p=>p.dead.length),
      steps=g.ids.filter(i=>L_[i].steps>=10).length,far=sum(g,p=>p.ent.length>1&&p.cw.cross<50?p.len:0),ride=sum(g,p=>p.ride===1?p.len:0),
      st=g.ids.filter(i=>L_[i].st.length&&L_[i].st[0][1]<=400).length,pc_=v=>Math.round(v)+'%';
    if(shade<20)bad.push(['כמעט בלי צל',pc_(shade)+' מהדרך מתחת לעצים.']);else if(shade>=50)good.push(['מוצל',pc_(shade)+' מהדרך מתחת לעצים.']);
    if(busy>=40)bad.push(['צמוד לכבישים עמוסים',pc_(busy)+' מהדרך ליד כביש עם 16,000 כלי רכב ביום ומעלה.']);else if(busy<15)good.push(['רחוק מתנועה כבדה','רק '+pc_(busy)+' מהדרך ליד כביש עמוס.']);
    if(dead)bad.push([dead===1?'קצה אחד לא מגיע לרחוב':dead+' קצוות לא מגיעים לרחוב','לפי המפה הדרך נגמרת שם.']);
    if(far>=len*0.3)bad.push(['מעט כניסות','ב-'+pc_(far/len*100)+' מהאורך הכניסות רחוקות זו מזו.']);
    if(steps)bad.push(['מדרגות',steps===1?'בשביל אחד: קשה לעגלה, לכיסא גלגלים ולאופניים.':'ב-'+steps+' שבילים: קשה לעגלה, לכיסא גלגלים ולאופניים.']);
    if(ride>=len*0.7)good.push(['טוב לאופניים','על '+pc_(ride/len*100)+' מהאורך מותר לרכוב.']);else if(ride<len*0.3)bad.push(['לא רציף לאופניים','רק על '+pc_(ride/len*100)+' מהאורך מותר לרכוב.']);
    if(st)good.push(['מגיע לתחנה',st===1?'שביל אחד עד 400 מ׳ מתחנה.':st+' שבילים עד 400 מ׳ מתחנה.']);
    return{bad,good};}

  const bbOf=g=>g.ids.reduce((b,i)=>{const q=L_[i].bb;return[Math.min(b[0],q[0]),Math.min(b[1],q[1]),Math.max(b[2],q[2]),Math.max(b[3],q[3])];},[1e9,1e9,-1e9,-1e9]);
  function card(n){const g=list[n];if(!g)return;S.ent={t:'pgroup',i:n};bump();
    const len=sum(g,p=>p.len),tot=num(g,'score'),F=facts(g),sec=(t,a)=>a.length?'<section>'+lbl(t,'')+'<ul class="pg-f">'+a.map(([h,s])=>'<li><b>'+h+'</b><span>'+s+'</span></li>').join('')+'</ul></section>':'';
    const rows=g.ids.slice().sort((a,b)=>L_[b].len-L_[a].len);
    showCard(head(g.name,(g.ids.length===1?'שביל אחד':g.ids.length+' שבילים')+' · '+fmtM(len)+' בלי מכוניות',tot===tot?colRG(tot):null)+
      '<section class="st-lead">'+scoreStrip({tot,val:k=>num(g,k),ref:k=>CITY.lens[k],city:CITY.lens.score})+'</section>'+sec('מה לא עובד',F.bad)+sec('מה טוב כאן',F.good)+
      '<section>'+fold('השבילים שבקבוצה','<div class="srank">'+rows.map(i=>'<button type="button" data-pg="'+i+'"><i style="background:'+colRG(L_[i].score/100)+'"></i><span>'+esc(L_[i].n)+' <small>'+fmtM(L_[i].len)+'</small></span></button>').join('')+'</div>')+'</section>'+
      '<section class="foot">'+src('ציון הקבוצה: ממוצע ציוני השבילים שבה, לפי אורך.')+'</section>',
      q=>{q.querySelectorAll('[data-pg]').forEach(b=>b.onclick=()=>{NAV.src='card';PATHS.card(+b.dataset.pg);});q.querySelectorAll('.sx-l').forEach(el=>el.onclick=()=>{setLens(el.dataset.lens);card(n);});});
    const t=fitBB(bbOf(g),60);if(!NAV.quiet)flyTo(t.cx,t.cy,Math.min(t.s,1.6),500);}
  const mark=(c,n)=>{const g=list[n];if(g)for(const i of g.ids)PATHS.mark(c,i,false);};
  /* a path pressed on the map opens its group first, and opens itself once the group is open */
  const takes=i=>!isMobile()&&NAV.src==='map'&&!(S.ent&&((S.ent.t==='pgroup'&&S.ent.i===OF[i])||(S.ent.t==='path'&&OF[S.ent.i]===OF[i])));
  const label=i=>{const g=list[OF[i]];return[g.name,g.ids.length+' שבילים · לחצו לכרטיס'];};
  return{list,of:i=>OF[i],card,mark,takes,label,center:n=>{const b=bbOf(list[n]);return[(b[0]+b[2])/2,(b[1]+b[3])/2];}};})();
