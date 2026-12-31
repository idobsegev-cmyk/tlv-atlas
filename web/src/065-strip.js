/* strip: begin */
/* ---------- the way there, from start to end, under five headings (Ido, 31.12.2026: connectivity is also how the way looks and feels): useful, safe,
   comfortable, interesting, meaningful. Shown beside the scores and never folded into one. What the data does not hold is written as missing ---------- */
const STRIP=(()=>{
  const near=(ed,list,r)=>{/* the places within r metres of the way, with how far along it each one is */
    const out=[];let at=0;const pos=ed.map(e=>{const m=at+EW[e]/2;at+=EW[e];return m;});
    list.forEach(o=>{let bd=r,bi=-1;for(let i=0;i<ed.length;i++){const e=ed[i],a=E[2*e],b=E[2*e+1];if(Math.abs(EMX[e]-o.x)>r+150||Math.abs(EMY[e]-o.y)>r+150)continue;const d=segDistW(o.x,o.y,NXY[2*a],NXY[2*a+1],NXY[2*b],NXY[2*b+1]);if(d<bd){bd=d;bi=i;}}
      if(bi>=0)out.push({...o,at:pos[bi]});});return out.sort((a,b)=>a.at-b.at);};
  let LM=null;const marks=()=>LM||(LM=[].concat(
    ARTW.map(o=>({x:o.x,y:o.y,n:o.n,k:'פסל'})),
    GARDENS.filter(g=>g.a>=1500&&goodName(g.n)).map(g=>({x:g.x,y:g.y,n:g.n,k:g.t})),
    PLACES.map(o=>({x:o.x,y:o.y,n:o.n,k:'מקום'})),
    DEST.map(o=>({x:o.x,y:o.y,n:o.n,k:'יעד'}))));
  /* one lane: the way as a thin bar, right to left, each piece in its colour; marks stand where they are */
  const lane=(parts,dots,len)=>'<div class="rs-lane">'+parts.map(p=>'<i style="flex:'+p.w.toFixed(1)+';background:'+p.c+'"></i>').join('')+(dots||[]).map(d=>'<b style="right:'+(Math.max(0,Math.min(1,d.at/len))*100).toFixed(1)+'%" data-tip="'+esc(d.n)+'"></b>').join('')+'</div>';
  const block=(title,text,bar)=>'<div class="rs-b"><h5>'+title+'</h5>'+(bar||'')+'<p>'+text+'</p></div>';
  const NA='אין נתון';
  const merge=(ed,col)=>{const out=[];for(const e of ed){const c=col(e),l=out[out.length-1];if(l&&l.c===c)l.w+=EW[e];else out.push({w:EW[e],c});}return out;};
  const share=(ed,len,f)=>Math.round(100*ed.reduce((s,e)=>s+(f(e)?EW[e]:0),0)/len);
  const list=(q,n)=>[...new Set(q.map(o=>esc(o.n)))].slice(0,n).join(', ');
  function route(ed,from,to){if(!ed||!ed.length)return'';const len=ed.reduce((s,e)=>s+EW[e],0),straight=(()=>{const c={};for(const e of ed)for(const n of[E[2*e],E[2*e+1]])c[n]=(c[n]||0)+1;const ends=Object.keys(c).filter(n=>c[n]===1);return ends.length>=2?Math.hypot(NXY[2*ends[0]]-NXY[2*ends[1]],NXY[2*ends[0]+1]-NXY[2*ends[1]+1]):0;})();
    const crashes=Math.round(ed.reduce((s,e)=>s+(CRPED[e]===255?0:CRPED[e]),0)),busy=share(ed,len,e=>EVEH[e]>=160),spd=XSPD?ed.map(e=>XSPD[e]).filter(v=>v>0&&v<200):[];
    const shade=Math.round(ed.reduce((s,e)=>s+(SH[e]===255?0:SH[e])*EW[e],0)/len),noisy=share(ed,len,e=>ENDB[e]>65),sw=LSWD?ed.map(e=>LSWD[e]).filter(v=>v<254).sort((a,b)=>a-b):[];
    const shops=share(ed,len,e=>EACT40[e]>0),dead=share(ed,len,e=>EACT40[e]===0&&CF.lot&&CF.lot[e]<0.5),art=near(ed,marks(),45),sq=share(ed,len,e=>ETYPE[e]===1),sea=share(ed,len,e=>ETYPE[e]===2);
    const meaning=art.filter(o=>o.k==='פסל'||o.k==='מקום'||o.k==='יעד');
    return '<div class="rs"><div class="rs-ends"><span>'+esc(from||'התחלה')+'</span><span>'+esc(to||'סוף')+'</span></div>'+
      block('יעיל',fmtM(Math.max(10,Math.round(len/10)*10))+', כ-'+Math.max(1,Math.round(len/80))+' דק׳ הליכה'+(straight>150?'. פי '+Math.max(1,len/straight).toFixed(1)+' מקו אווירי.':'.'))+
      block('בטוח',(crashes?nice(crashes)+' תאונות עם הולכי רגל לאורך הדרך, '+CRYRS.join('–'):'לא רשומות תאונות עם הולכי רגל, '+CRYRS.join('–'))+'. '+busy+'% מהדרך ברחוב עם תנועה כבדה'+(spd.length?', מהירות מותרת עד '+Math.max(...spd)+' קמ״ש':', מהירות: '+NA)+'.',lane(merge(ed,e=>EVEH[e]>=160?colRG(0.15):EVEH[e]>=80?colRG(0.45):colRG(0.85))))+
      block('נוח',shade+'% צל, '+noisy+'% מהדרך ברעש מעל 65 dB, מדרכה '+(sw.length?'ברוחב חציוני '+(sw[sw.length>>1]/10)+' מ׳':NA)+'. הפס: צל.',lane(merge(ed,e=>colRG(Math.round(Math.min(1,(SH[e]===255?0:SH[e])/60)*10)/10))))+
      block('מעניין',shops+'% מהדרך עם עסקים בחזית'+(dead>=10?', '+dead+'% לאורך חניונים בלי עסקים':'')+'. הפס: כהה = עסקים.',lane(merge(ed,e=>EACT40[e]>0?'#57534e':'#e1ded6'),art,len))+
      block('משמעותי',(meaning.length?'בדרך: '+list(meaning,4)+'.':'לא רשומים בדרך פסלים, יעדים או מקומות מוכרים.')+(sq>=20?' '+sq+'% בשדרה.':'')+(sea?' עוברת בכיכר.':'')+' זיכרון, זהות ויופי לא נמדדים.')+
      '</div>';}
  /* a way without cars has no street pieces: what is known of it as a whole, and what stands beside it, placed between its two far entrances */
  function path(p){const xy=[],L=WAYS.L;for(const w of p.w)for(let k=L.st[w];k<L.st[w+1];k+=2)xy.push([L.xy[k],L.xy[k+1]]);
    const a=p.span?p.ent[p.span.a]:p.ent[0],b=p.span?p.ent[p.span.b]:null,dx=b?b[0]-a[0]:0,dy=b?b[1]-a[1]:0,d2=dx*dx+dy*dy;
    const found=marks().filter(o=>o.x>p.bb[0]-40&&o.x<p.bb[2]+40&&o.y>p.bb[1]-40&&o.y<p.bb[3]+40&&xy.some(q=>Math.hypot(q[0]-o.x,q[1]-o.y)<40)).map(o=>({...o,at:d2?Math.max(0,Math.min(1,((o.x-a[0])*dx+(o.y-a[1])*dy)/d2)):0.5}));
    const sv=p.span&&p.span.net!=null?p.span.net-p.span.way:0,bar=found.length&&d2?lane([{w:1,c:'#e1ded6'}],found,1):'';
    return '<div class="rs">'+(p.from||p.to?'<div class="rs-ends"><span>'+esc(p.from||'')+'</span><span>'+esc(p.to||'')+'</span></div>':'')+
      block('יעיל',fmtM(p.len)+', כ-'+Math.max(1,Math.round(p.len/80))+' דק׳ הליכה'+(sv>=50?'. קצרה ב-'+fmtM(Math.round(sv/10)*10)+' מהרחובות.':'.'))+
      block('בטוח','בלי מכוניות ובלי חציות לאורך הדרך. תאונות, שעות פתיחה ותחושת ביטחון בלילה: '+NA+'. תאורה: '+(p.lit==null?NA:p.lit+'% מהדרך')+'.')+
      block('נוח',(p.shade==null?'צל: '+NA:p.shade+'% צל')+', רוחב '+(p.width?p.width+' מ׳':NA)+', '+(p.busy>=10?p.busy+'% צמוד לכביש עמוס':'רחוקה מכביש עמוס')+'. רעש על השביל: '+NA+'.')+
      block('מעניין',(p.biz?p.biz+' עסקים עד 30 מ׳':'אין עסקים לאורכה')+(p.over.length?', עוברת ליד '+p.over.map(esc).join(' ו'):'')+'.',bar)+
      block('משמעותי',(found.length?'לצדה: '+list(found,4)+'.':p.park?'בתוך '+esc(p.park)+'.':'לא רשומים לצדה פסלים, יעדים או מקומות מוכרים.')+' זיכרון, זהות ויופי לא נמדדים.')+
      '</div>';}
  return{route,path};})();
/* strip: end */
