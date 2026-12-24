/* crossings: begin */
/* crossings (docs/ARCHITECTURE.md, section 43): where exactly a new crossing should go, and why there (Ido's note, 23.12.2026: "you neither
   show nor explain where exactly, nor why there"). data/int.json "cross" comes from pipeline/crossings_v43.py: every stretch of a busy street
   with 220 m or more between two places to cross, the point on it that saves the most walking, and what stands on each side. Every point was
   looked at in the city's aerial photo. Here: the words, the stretch from above with its real buildings, and the walk on the map. */
const XC=(()=>{const cap=(v,a,b)=>Math.max(a,Math.min(b,v)),m=v=>nice(v)+' מ׳',GO=colRG(0.95),NO=colRG(0.05);
  const nm=s=>s>=0&&s<SNAMES.length&&goodName(SNAMES[s])?protoDisp(s):'',st=n=>/^(דרך|שדרות|שד׳|כיכר|סמטת)/.test(n)?n:'רחוב '+n;
  const TO={'צפון':'צפונה','דרום':'דרומה','מזרח':'מזרחה','מערב':'מערבה'},FROM={'צפון':'מצפון','דרום':'מדרום','מזרח':'ממזרח','מערב':'ממערב'};
  const BACK={'צפון':'דרום','דרום':'צפון','מזרח':'מערב','מערב':'מזרח'};
  const WHAT={signal:'הרמזור',zebra:'מעבר החצייה',bridge:'הגשר להולכי רגל',under:'המעבר התחתי'},pt=(x,y,r)=>({pts:[[x,y,r||16]]});
  const endN=q=>WHAT[q.k]+(nm(q.sid)?' ליד '+st(nm(q.sid)):''),endL=q=>ML(endN(q),pt(q.x,q.y,18));
  /* the things people cross for, in the order they matter */
  const RANK={rail_new:6,rail:6,school:5,clinic:3.4,garden:3,stop:4,food:2.6,grocery:1.6,kinder:2,shops:1.8};
  const green=(n,x,y)=>{const g=GARDENS.find(q=>Math.abs(q.x-x)<2&&Math.abs(q.y-y)<2),t=g?g.t:'גן';return /^(גן|גינת|פארק|חורשת|כיכר|גבעת|יד)/.test(n)?n:({'גינה':'גינת ','חורשה':'חורשת '}[t]||'גן ')+n;};
  function things(z){const o=z.att.map(([k,n,d,x,y])=>({k,d,x,y,t:k==='school'?'בית הספר '+n.replace(/- /,' '):k==='garden'?green(n,x,y):k==='clinic'?'מרפאת '+n:k==='rail_new'?'תחנת '+n:k==='rail'?(/ · /.test(n)?'תחנת הרכבת '+n.split(' · ').pop():'תחנת הרק״ל '+n):k==='food'?'הסופרמרקט':k==='grocery'?'המכולת':'גני הילדים',s:{school:'בית ספר',garden:'גינה',clinic:'מרפאה',rail_new:'תחנה עתידית',rail:'תחנה',food:'סופרמרקט',grocery:'מכולת',kinder:'גני ילדים'}[k],n}));
    if(z.stops.length){const q=z.stops[0];o.push({k:'stop',d:q[2],x:q[3],y:q[4],t:'תחנת האוטובוס',s:'אוטובוס',n:q[0],day:z.stops.filter(r=>r[0]===q[0]).reduce((a,r)=>a+r[1],0)});}
    if(z.biz>=20)o.push({k:'shops',d:0,t:'החנויות והעסקים שממול',s:''});
    if(o.some(q=>q.k==='food'))for(let i=o.length-1;i>=0;i--)if(o[i].k==='grocery')o.splice(i,1);
    return o.sort((a,b)=>RANK[b.k]-RANK[a.k]||a.d-b.d);}
  const pull=T=>T.reduce((s,q)=>s+RANK[q.k],0);
  function info(k){if(k._i)return k._i;const T=k.sides.map(things),w=[0,1].map(i=>(k.sides[i].pop+60)*pull(T[1-i])),f=w[0]>=w[1]?0:1,E_=k.ends,n=E_[0].m<=E_[1].m?0:1;
    return k._i={T,from:f,to:1-f,near:E_[n],far:E_[1-n],walk:2*E_[n].m};}
  const link=q=>q.x==null?q.t:ML(q.t,pt(q.x,q.y));
  const or=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' או '+a[a.length-1],and=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' ו'+a[a.length-1];
  /* the stop, the garden or the school beside the point, to say where it is in words */
  function beside(k){const A=[].concat(...info(k).T).filter(q=>q.x!=null),s=A.filter(q=>q.k==='stop'&&q.d<=45).sort((a,b)=>a.d-b.d)[0];if(s)return['ליד ',s];
    const g=A.filter(q=>q.d<=130&&/garden|school|food/.test(q.k)).sort((a,b)=>a.d-b.d)[0];if(g)return['מול ',g];const c=A.filter(q=>q.d<=110&&q.k==='kinder')[0];return c?['ליד ',c]:null;}
  function between(k){const a=nm(k.ends[0].sid),b=nm(k.ends[1].sid);if(a&&b&&a!==b)return 'בין '+a+' '+toS(b);const q=a?k.ends[0]:b?k.ends[1]:null;return !q?'':q.m<=150?'ליד '+(a||b):FROM[BACK[q.at]]+' '+toS(a||b);}
  /* a name that opens with ה needs the word street before a one-letter preposition */
  const inS=n=>/^ה/.test(n)?'ברחוב '+n:'ב'+n,toS=toSt;
  const title=k=>'מעבר חצייה '+inS(protoDisp(k.sid)),sub=k=>between(k);
  function story(k){const I=info(k),z=k.sides[I.from],goal=I.T[I.to].filter(q=>!(q.k==='stop'&&I.T[I.from].some(p=>p.k==='stop'))).slice(0,3),b=beside(k);
    const g=(goal.length?goal:I.T[I.to].slice(0,2)).map(q=>'אל '+link(q)+(q.k==='rail_new'?', שתיפתח עד 2031':''));
    return{what:'מוסיפים מעבר חצייה עם רמזור '+ML(between(k)||'כאן',pt(k.x,k.y,14))+(b?', '+b[0]+link(b[1]):'')+'.',why:'היום מי שגרים '+FROM[z.at]+' לכביש והולכים '+or(g)+' הולכים קודם '+TO[I.near.at]+', עד '+endL(I.near)+', חוצים שם וחוזרים.'};}
  /* what the crossing saves, in one line */
  const save=k=>'במקום הליכה של '+m(info(k).walk)+' עד הרמזור הקרוב ובחזרה.';
  WORDS.K.crossing={what:(f,w)=>w.k?story(w.k).what:w.nw?'מוסיפים מעברי חצייה, ומאטים את התנועה בצמתים.':'',why:(f,w)=>w.k?story(w.k).why+' זו הליכה של '+m(info(w.k).walk)+' כדי להגיע למדרכה שממול.':w.nw?nice(w.gain)+' תושבים יגורו קרוב יותר לרחובות שנעים ללכת בהם.':''};

  /* sixteen waking hours */
  const every=v=>{const t=57600/v;return t<1.25?'כל שנייה בערך':t<1.75?'כל שנייה וחצי בערך':t<2.5?'כל שתי שניות בערך':'כל '+Math.round(t)+' שניות בערך';};
  const mins=d=>{const t=d/80;return t<1.5?'דקה':t<2.5?'שתי דקות':Math.round(t)+' דקות';};

  /* ---------- the stretch as one line, from one crossing to the next ---------- */
  function line(k){if(k._ln)return k._ln;const adj=new Map();for(const e of k.ed)for(const n of[E[2*e],E[2*e+1]]){const l=adj.get(n);if(l)l.push(e);else adj.set(n,[e]);}
    let n=[...adj.keys()].find(q=>adj.get(q).length===1);if(n==null)n=E[2*k.ed[0]];const p=[n],used=new Set();
    for(;;){const e=(adj.get(n)||[]).find(q=>!used.has(q));if(e==null)break;used.add(e);n=E[2*e]===n?E[2*e+1]:E[2*e];p.push(n);}
    const P_=p.map(q=>[NXY[2*q],NXY[2*q+1]]),cum=[0];for(let i=1;i<P_.length;i++)cum[i]=cum[i-1]+Math.hypot(P_[i][0]-P_[i-1][0],P_[i][1]-P_[i-1][1]);
    const proj=(x,y)=>{let b=0,bd=1e9;for(let i=1;i<P_.length;i++){const[ax,ay]=P_[i-1],dx=P_[i][0]-ax,dy=P_[i][1]-ay,L=dx*dx+dy*dy||1,t=cap(((x-ax)*dx+(y-ay)*dy)/L,0,1),d=Math.hypot(ax+dx*t-x,ay+dy*t-y);if(d<bd){bd=d;b=cum[i-1]+t*Math.sqrt(L);}}return b;};
    const at=s=>{let i=1;while(i<P_.length-1&&cum[i]<s)i++;const[ax,ay]=P_[i-1],L=cum[i]-cum[i-1]||1,t=s-cum[i-1],ux=(P_[i][0]-ax)/L,uy=(P_[i][1]-ay)/L;return[ax+ux*t,ay+uy*t,ux,uy];};
    return k._ln={cum,at,s:proj(k.x,k.y),a:proj(k.ends[0].x,k.ends[0].y),b:proj(k.ends[1].x,k.ends[1].y)};}
  /* how far the kerbs are from the line at the point, on both sides of it: both carriageways of the same street count */
  function kerbs(k){if(k._k)return k._k;const a=k.ang*Math.PI/180,ux=Math.cos(a),uy=Math.sin(a);let lo=0,hi=0,n=0;const vs=[];
    for(let e=0;e<M;e++){if(ES[e]!==k.sid||Math.abs(EMX[e]-k.x)>90||Math.abs(EMY[e]-k.y)>90)continue;const q=[E[2*e],E[2*e+1]].map(i=>{const dx=NXY[2*i]-k.x,dy=NXY[2*i+1]-k.y;return[dx*ux+dy*uy,-dx*uy+dy*ux];});if((q[0][0]>0)===(q[1][0]>0))continue;const t=q[0][0]/(q[0][0]-q[1][0]),v=q[0][1]+t*(q[1][1]-q[0][1]);if(Math.abs(v)<34)vs.push(v);}
    const b=blk(k),w=b?b[1].st.filter(q=>q.k!=='sw'&&q.k!=='paving').reduce((s,q)=>s+q.w,0):14;lo=Math.min(0,...vs);hi=Math.max(0,...vs);n=hi-lo>7;
    const c=(lo+hi)/2,h=n?Math.max((hi-lo)/2+5,w/2):w/2;return k._k=[c-h,c+h];}
  function blk(k){if(k._b!==undefined)return k._b;const r=EROAD[k.e]>=0?ROADS[EROAD[k.e]]:streetProfile(k.sid,k.e);if(!r)return k._b=null;const B=SEC.blocks(r),b=B.find(q=>q.ed.includes(k.e))||B[0];if(!b)return k._b=null;/* the pavements are drawn at 5 m at most, so that the road fills the picture */
    const M0=SEC.model(r,b),st=M0.st.map(q=>q.k==='sw'&&q.w>5+(q.bike?q.bike.w:0)?{...q,w:5+(q.bike?q.bike.w:0)}:q);return k._b=[r,{...M0,st,tot:st.reduce((s,q)=>s+q.w,0)},b];}

  /* ---------- the stretch from above: the real buildings, the crossings at its two ends, the walk today and the new crossing ---------- */
  function strip(k){const L=line(k),I=info(k),W=340,H=196,A=L.at(L.a),B=L.at(L.b),ns=Math.abs(B[1]-A[1])>Math.abs(B[0]-A[0]);
    /* the map turned so that the street lies flat: north to the left, or east to the right */
    let dx=B[0]-A[0],dy=B[1]-A[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;if(ns?dy>0:dx<0){dx=-dx;dy=-dy;}
    const cx=(A[0]+B[0])/2,cy=(A[1]+B[1])/2,K_=(W-56)/l,X=(x,y)=>W/2+((x-cx)*dx+(y-cy)*dy)*K_,Y=(x,y)=>H/2+4-(-(x-cx)*dy+(y-cy)*dx)*K_,p=(x,y)=>X(x,y).toFixed(1)+' '+Y(x,y).toFixed(1),R_=Math.hypot(W,H)/2/K_+30;
    let g='<rect width="'+W+'" height="'+H+'" fill="#f3efe6"/>';
    for(const q of GARDENS)if(Math.hypot(q.x-cx,q.y-cy)<R_+60&&q.a>300)g+='<circle cx="'+X(q.x,q.y).toFixed(1)+'" cy="'+Y(q.x,q.y).toFixed(1)+'" r="'+(Math.sqrt(q.a/Math.PI)*K_*.92).toFixed(1)+'" fill="'+TOK.ill.green+'"/>';
    let d='';for(let b=0;b<BL.bld.n;b++){if(Math.abs(BLD_CX[b]-cx)>R_||Math.abs(BLD_CY[b]-cy)>R_)continue;const a0=BL.bld.st[b],a1=BL.bld.st[b+1];for(let i=a0;i<a1;i+=2)d+=(i===a0?'M':'L')+p(BL.bld.xy[i],BL.bld.xy[i+1]);d+='z';}
    if(d)g+='<path d="'+d+'" fill="#d6cebd"/>';
    const[k0,k1]=kerbs(k);let rs='',rm='';for(let e=0;e<M;e++){if(Math.abs(EMX[e]-cx)>R_||Math.abs(EMY[e]-cy)>R_||EPED[e]===1)continue;const q='M'+p(NXY[2*E[2*e]],NXY[2*E[2*e]+1])+'L'+p(NXY[2*E[2*e+1]],NXY[2*E[2*e+1]+1]);if(ES[e]===k.sid)rm+=q;else rs+=q;}
    const c0=(k0+k1)/2,rw=k1-k0,Bn=[],off=(s,v)=>{const q=L.at(s);return[q[0]-q[3]*v,q[1]+q[2]*v];};
    let mid='';const tot=L.cum[L.cum.length-1];for(let s=0;s<=tot+.1;s+=Math.max(4,tot/60)){const q=off(Math.min(s,tot),c0);mid+=(mid?'L':'M')+p(q[0],q[1]);}
    g+='<path d="'+rs+'" stroke="#fff" stroke-width="'+(8*K_).toFixed(1)+'" fill="none" stroke-linecap="round"/><path d="'+rm+'" stroke="'+TOK.ill.road+'" stroke-width="'+Math.max(6,rw*.6*K_).toFixed(1)+'" fill="none" stroke-linecap="round"/><path d="'+mid+'" stroke="'+TOK.ill.road+'" stroke-width="'+Math.max(9,rw*K_).toFixed(1)+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
    const zeb=(s,col,w)=>{const n=Math.max(4,Math.round(rw/3));let z='';for(let i=0;i<n;i++){const v=k0+(i+.5)*rw/n,a=off(s-w/2/K_,v),b=off(s+w/2/K_,v);z+='<path d="M'+p(a[0],a[1])+'L'+p(b[0],b[1])+'" stroke="'+col+'" stroke-width="'+Math.max(1.4,rw/n*.55*K_).toFixed(1)+'"/>';}return z;};
    /* today: along the kerb to the nearest crossing, over it and back */
    const e1=I.near,sN=I.near===k.ends[0]?L.a:L.b,v0=k0-3,v1=k1+3,left=I.from===0?v1:v0,right=I.from===0?v0:v1,N=14,go=[];for(let i=0;i<=N;i++)go.push(off(L.s+(sN-L.s)*i/N,left));for(let i=N;i>=0;i--)go.push(off(L.s+(sN-L.s)*i/N,right));
    const way='M'+go.map(q=>p(q[0],q[1])).join('L');
    g+=zeb(L.a,'#fff',9)+zeb(L.b,'#fff',9)+'<path d="'+way+'" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/><path d="'+way+'" fill="none" stroke="'+NO+'" stroke-width="2.6" stroke-dasharray="5 4" stroke-linejoin="round"/>';
    for(let i=0;i<2;i++)g+='<g class="tway" style="offset-path:path(\''+way+'\');--d:-'+(i*2.2)+'s"><circle r="4.2" fill="#121212" stroke="#fff" stroke-width="1.4"/></g>';
    const z0=off(L.s,k0-1),z1=off(L.s,k1+1);g+='<path d="M'+p(z0[0],z0[1])+'L'+p(z1[0],z1[1])+'" stroke="#fff" stroke-width="15"/><path d="M'+p(z0[0],z0[1])+'L'+p(z1[0],z1[1])+'" stroke="'+GO+'" stroke-width="12"/>'+zeb(L.s,'#fff',8);
    /* the names, each once and only where there is room */
    const put=[],tx=(t,x,y,o)=>{o=o||{};const w=t.length*6.1+8;x=cap(x,w/2+2,W-w/2-2);y=cap(y,11,H-5);if(!o.f&&put.some(q=>Math.abs(q[0]-x)<(q[2]+w)/2&&Math.abs(q[1]-y)<14))return '';put.push([x,y,w]);return '<text x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" text-anchor="middle" font-size="'+(o.s||12)+'" font-weight="'+(o.b?700:400)+'" fill="'+(o.c||'#121212')+'" stroke="#f3efe6" stroke-width="3.6" paint-order="stroke" style="direction:rtl">'+esc(t)+'</text>';};
    let T='';for(const[q,s]of[[k.ends[0],L.a],[k.ends[1],L.b]]){const u=off(s,k1),w=off(s,k0),top=Y(u[0],u[1])<Y(w[0],w[1])?u:w;T+=tx(q.k==='signal'?'רמזור':q.k==='zebra'?'מעבר':'גשר',X(top[0],top[1]),Y(top[0],top[1])-7,{b:1,f:1});}
    {const u=Y(z0[0],z0[1])<Y(z1[0],z1[1])?z0:z1;T+=tx('המעבר המוצע',X(u[0],u[1]),Y(u[0],u[1])-9,{b:1,f:1,s:13,c:'#1f6b40'});}
    {const u=off(L.a,k0),w=off(L.a,k1);const yb=Math.max(Y(u[0],u[1]),Y(w[0],w[1]));for(const[q,s]of[[k.ends[0],L.a],[k.ends[1],L.b]]){const o=off((s+L.s)/2,k0),o1=off((s+L.s)/2,k1),y=Math.max(Y(o[0],o[1]),Y(o1[0],o1[1]))+17;T+=tx(m(q.m),X((o[0]+o1[0])/2,(o[1]+o1[1])/2),y,{b:1,f:1,c:q===e1?'#b01c0c':'#44423d'});}}
    for(const q of I.T[0].concat(I.T[1])){if(q.x==null)continue;const x=X(q.x,q.y),y=Y(q.x,q.y);if(x<8||x>W-8||y<12||y>H-8)continue;const t=tx(q.s,x,y-7);if(t)T+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="3.4" fill="#121212" stroke="#fff" stroke-width="1.2"/>'+t;}
    return '<svg class="v-s ttop xcs" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc('הקטע מלמעלה: '+endN(k.ends[0])+' במרחק '+m(k.ends[0].m)+', '+endN(k.ends[1])+' במרחק '+m(k.ends[1].m)+', והמעבר המוצע ביניהם')+'">'+g+T+'</svg><p class="v-n">הקטע מלמעלה, '+(ns?'צפון משמאל':'צפון למעלה')+'. באדום: הדרך של היום מצד לצד.</p>';}

  /* ---------- on the map ---------- */
  function scene(k,o){o=o||{};const L=line(k),[k0,k1]=kerbs(k),off=(s,v)=>{const q=L.at(s);return[q[0]-q[3]*v,q[1]+q[2]*v];},a=off(L.s,k0-4),b=off(L.s,k1+4),I=info(k),R_=Math.max(120,k.len*.55),bb=[k.x-R_,k.y-R_,k.x+R_,k.y+R_];
    const sc={leg:[[NO,'אין איפה לחצות'],[GO,'המעבר המוצע']],layers:[{ed:Array.from(k.ed),col:NO,w:1}],lines:[{xy:[a[0],a[1],b[0],b[1]],col:GO,w:2.6,delay:700,ms:500}],
      rings:k.ends.map(q=>({x:q.x,y:q.y,r:11,fill:'#fff'})),labels:[{x:(a[1]>b[1]?a:b)[0],y:Math.max(a[1],b[1]),t:'מעבר חצייה כאן',inv:1,dy:20}].concat(k.ends.map(q=>({x:q.x,y:q.y,t:(q.k==='signal'?'רמזור':q.k==='zebra'?'מעבר':'גשר')+' · '+m(q.m),dy:20}))),bb};
    if(o.walk){const sN=I.near===k.ends[0]?L.a:L.b,left=I.from===0?k1+4:k0-4,right=I.from===0?k0-4:k1+4,xy=[];for(let i=0;i<=12;i++)xy.push(...off(L.s+(sN-L.s)*i/12,left));for(let i=12;i>=0;i--)xy.push(...off(L.s+(sN-L.s)*i/12,right));
      sc.lines.unshift({xy,col:'#121212',w:.7,dash:1,delay:300,ms:1400});sc.flow=[{xy,kind:'walk',gap:34,v:30,two:false}];}
    if(o.things){const A=[].concat(...I.T).filter(q=>q.x!=null);sc.rings=sc.rings.concat(A.map(q=>({x:q.x,y:q.y,r:10,fill:'#fff'})));sc.labels=[sc.labels[0]].concat(A.slice(0,8).map(q=>({x:q.x,y:q.y,t:q.s,dy:18})));sc.bb=[k.x-Math.max(R_,260),k.y-Math.max(R_,260),k.x+Math.max(R_,260),k.y+Math.max(R_,260)];}
    return sc;}

  /* ---------- the card ---------- */
  const sideT=(k,i)=>{const z=k.sides[i],T=info(k).T[i];return '**'+FROM[z.at]+'**: '+(z.pop>=100?nice(z.pop)+' תושבים':'כמעט אין תושבים')+(T.length?', '+and(T.slice(0,4).map(q=>link(q)+(q.k==='stop'&&q.day?' ('+nice(q.day)+' אוטובוסים ביום)':q.k==='rail_new'?' (עד 2031)':''))):'');};
  /* section 2.3, p. 2-6: a crossing longer than 10 m on a city street, 11 m on a city road, warrants a signal, unless islands cut it short */
  const MOTSIG=[['הנחיות לתכנון רמזורים, משרד התחבורה, 2025','https://www.gov.il/BlobFolder/guide/planning_traffic_lights/he/%D7%94%D7%A0%D7%97%D7%99%D7%95%D7%AA%20%D7%9C%D7%AA%D7%9B%D7%A0%D7%95%D7%9F%20%D7%A8%D7%9E%D7%96%D7%95%D7%A8%D7%99%D7%9D.pdf']];
  function claims(k){const a=[],I=info(k),b=blk(k),lanes=b?b[1].st.filter(q=>q.k==='lane').length:0,rw=STROLL.roadOf(k.ed[k.ed.length>>1]),wide=lanes>=4||rw.osm&&rw.w>10,near=[].concat(...I.T).filter(q=>q.k==='stop').sort((p,q)=>p.d-q.d)[0];
    a.push({k:'cross',s:-1,t:nice(I.walk)+' מ׳ הליכה כדי לעבור כביש אחד',p:endL(I.near)+' נמצא '+m(I.near.m)+' '+TO[I.near.at]+' מכאן, ו'+endL(I.far)+' '+m(I.far.m)+' '+TO[I.far.at]+'. כדי להגיע אל המדרכה שממול הולכים עד הקרוב מביניהם וחוזרים: **'+mins(I.walk)+' הליכה, בלי ההמתנה לרמזור**.',v:strip(k),src:null,m:()=>scene(k,{walk:1})});
    const why=['בקטע הזה בדקנו נקודה בכל 10 מ׳, ובחרנו את זו שחוסכת הכי הרבה הליכה: כמה אנשים גרים בכל צד, ומה מחכה להם בצד השני.'];
    if(near&&near.d<=45)why.push('**'+link(near)+' נמצאת '+(near.d<=15?'ממש כאן':'במרחק '+m(near.d))+'**, ומי שיורדים מהאוטובוס צריכים להגיע לשני הצדדים.');if(k.way)why.push('**שביל להולכי רגל** כבר מגיע עד הכביש בנקודה הזו.');if(k.hurt)why.push('**'+(k.hurt===1?'אדם שהלך ברגל נפגע':(k.hurt===2?'שני':k.hurt===3?'שלושה':k.hurt===4?'ארבעה':k.hurt)+' הולכי רגל נפגעו')+' כאן**, עד 60 מ׳ מהנקודה, בשנים '+CRYRS[0]+'–'+CRYRS[1]+'.');
    a.push({k:'who',s:1,t:'למה דווקא בנקודה הזו',p:why.join(' '),v:'<div class="v-br">'+[0,1].map(i=>'<div style="--i:'+i+'"><span>'+FROM[k.sides[i].at]+' לכביש</span><span class="ab"><i style="--w:'+(k.sides[i].pop/Math.max(k.sides[0].pop,k.sides[1].pop,1)*100).toFixed(1)+'%;background:'+(i?'#77746c':'#121212')+'"></i></span><b class="num">'+nice(k.sides[i].pop)+'</b></div>').join('')+'</div><p class="v-n">תושבים עד 250 מ׳ מהנקודה</p>',src:null,m:()=>{const s=scene(k);s.rings=[{x:k.x,y:k.y,r:250,fill:'rgba(18,18,18,.07)'}].concat(s.rings);s.bb=[k.x-280,k.y-280,k.x+280,k.y+280];return s;}});
    a.push({k:'needs',s:0,t:'מה יש בכל צד של הכביש',p:sideT(k,0)+'. '+sideT(k,1)+'.',v:'',src:null,m:()=>scene(k,{things:1})});
    a.push({k:'cars',s:-1,t:nice(k.veh)+' כלי רכב ביום'+(lanes>=4?', '+lanes+' נתיבים':''),p:'בשעות היום עובר כאן רכב '+every(k.veh)+'. לכן ההצעה היא **מעבר עם רמזור**, שנדלק בלחיצה על כפתור ומתואם עם הרמזורים השכנים. '+(wide?'לפי הנחיות משרד התחבורה, מעבר שארוך מ-10 מ׳ ברחוב עירוני מצדיק רמזור. ':'')+'איפה שיש מקום, גם אי באמצע, כדי לחצות בשני שלבים.',v:PCLzebra(k.veh),src:null,from:wide?MOTSIG:null,m:()=>({layers:[{ed:Array.from(k.ed),col:'#121212',w:1.2}],flow:[{ed:Array.from(k.ed),kind:'car',gap:26,v:78}],lines:scene(k).lines,bb:scene(k).bb})});
    return a;}
  const PCLzebra=v=>ARG.V_.zebra(v,1);
  function visual(k){const b=blk(k);if(!b)return '';return '<div class="ax-c in lv fxv">'+FIX.beforeAfter(IDEA.top(b[1],{people:2,cross:0,veh:k.veh,label:'הרחוב מלמעלה, היום: אין איפה לחצות'}),IDEA.top(b[1],{people:2,cross:1,veh:k.veh,label:'הרחוב מלמעלה, אחרי: מעבר חצייה עם רמזור'}))+'</div>';}
  const SRC='רמזורים, רחובות ותחנות: עיריית תל אביב-יפו ומשרד התחבורה. מעברי חצייה: OpenStreetMap ותצלום האוויר העירוני מאוגוסט 2022, שבו נבדקה כל נקודה. תושבים: אומדן עירוני. נפגעים: הלמ״ס. המקום הסופי ייקבע בתכנון מפורט.';
  function card(i){const k=XCAND[i];if(!k)return;S.ent={t:'xcand',i};bump();const w=between(k);
    showCard(head(title(k),(w?esc(w)+' · ':'')+'הצעה '+(i+1)+' מתוך '+XCAND.length,CAND_COL)+FIX.lead('x-'+i)+PCL.html('xc'+i,claims(k))+'<section class="foot">'+src(SRC)+'</section>',p=>PCL.bind(p));
    ARG.show(scene(k));}
  /* the same proposal as a record of the fix list */
  const fix=(k,i)=>{const I=info(k);return{id:'x-'+i,type:'crossing',scale:2,lens:['walk'],x:k.x,y:k.y,ed:k.ed,lt:new Int32Array(0),visual:'xc',ops:[],conf:'measured',where:between(k),street:protoDisp(k.sid),xc:i,w:{k},effect:[['כדי להגיע אל המדרכה שממול',m(I.walk)+' הליכה','חוצים במקום']],gain:{v:k.res,unit:'תושבים',label:'גרים עד 250 מ׳ מכאן'},basis:'',src:SRC,legacy:['xcand',i],rk:k.score};};
  const near=i=>{const k=XCAND[i],I=info(k);return m(I.walk);};
  return{save,card,fix,title,sub,between,story,claims,strip,scene,info,visual,near,blk,kerbs};})();
/* crossings: end */
