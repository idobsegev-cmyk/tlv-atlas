/* table: begin */
/* The scores of every street as one table (CSV), for whoever wants to check them, or to count something this site does not (docs/ARCHITECTURE.md, section 52).
   A row is a street by its name in the city's layer, the values are length-weighted means over its blocks. Offered at the head of the methods page, on a
   public copy only: inside claude.ai a page may not hand over a file */
const TABLE=(()=>{
  const HEAD=['רחוב','שכונה','אורך במטרים','ציון היום','הליכה','אופניים','תחבורה ציבורית','ציון 2031','צל עצים על המדרכה באחוזים','רעש על המדרכה ב-dB, חישוב','כלי רכב ביום, ספירה או אומדן','עסקים פתוחים עד 100 מטר','אוטובוסים בשעת שיא לכל כיוון'];
  function rows(){const by=new Map();for(let e=0;e<M;e++){const s=ES[e];if(!goodName(SNAMES[s]))continue;if(!by.has(s))by.set(s,[]);by.get(s).push(e);}
    const out=[],r0=v=>v===v?Math.round(v):'',p=v=>v===v?Math.round(v*100):'';
    for(const[s,ed]of by){const L=ed.reduce((a,e)=>a+EW[e],0);if(L<50)continue;const h=new Map();for(const e of ed)if(EHOOD[e]<HOODS.length)h.set(EHOOD[e],(h.get(EHOOD[e])||0)+EW[e]);const H=[...h].sort((a,b)=>b[1]-a[1])[0];
      out.push([SNAMES[s],H?HOODS[H[0]].name:'',r0(L),p(meanN(ed,e=>LST.score[e])),p(meanN(ed,e=>LST.walk[e])),p(meanN(ed,e=>LST.bike[e])),p(meanN(ed,e=>LST.transit[e])),p(meanN(ed,e=>LSF.score[e])),r0(meanE(ed,e=>SH[e])),r0(meanE(ed,e=>ENDB[e])),nice(meanE(ed,e=>EPED[e]===1?0:EVEH[e]*100)).replace(/,/g,''),r0(meanE(ed,e=>LACT[e]/10)),r0(meanE(ed,e=>EBUSP[e]/2))]);}
    return out.sort((a,b)=>a[0].localeCompare(b[0],'he'));}
  const text=()=>'\ufeff'+[HEAD,...rows()].map(r=>r.map(v=>/[",\n]/.test(v)?'"'+String(v).replace(/"/g,'""')+'"':v).join(',')).join('\r\n')+'\r\n';
  function save(){const u=URL.createObjectURL(new Blob([text()],{type:'text/csv;charset=utf-8'})),a=document.createElement('a');a.href=u;a.download='tel-aviv-streets.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);}
  /* method() calls it once the page is written */
  function offer(){if(!SHARE.on)return;const h=$('#method h2'),q=document.createElement('p');q.innerHTML='כל הציונים והמדידות בטבלה אחת, רחוב בכל שורה: <button type="button" class="lk">להורדה (CSV)</button>. בטבלה יש גם נתונים של © תורמי OpenStreetMap, ברישיון ODbL.';q.querySelector('button').onclick=save;h.after(q);}
  return{HEAD,rows,text,offer};})();
/* table: end */
