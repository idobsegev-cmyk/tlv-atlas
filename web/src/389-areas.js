/* areas: begin */
/* the city card of "עם כל ההצעות", by part of the city (scenario v2): the score of each area under every alternative, the reach measures of the chosen
   one, and the city's score with and without the new businesses and the extra bus trips. Words and numbers from data/scenario.json only */
(()=>{
  let area='all';
  const AREAS=[['all','כל העיר'],['north','צפונית לירקון'],['centre','המרכז'],['south','דרום ומזרח'],['jaffa','יפו']];
  const MEAS=[['walk15_rail','רכבת או רק״ל ב-15 דקות הליכה'],['bike15_rail','רכבת או רק״ל ב-15 דקות רכיבה'],['walk15_park','פארק גדול או הים ב-15 דקות הליכה'],['bike15_park','פארק גדול או הים ב-15 דקות רכיבה'],
    ['walk15_centre','מרכז שכונתי ב-15 דקות הליכה'],['bike15_centre','מרכז שכונתי ב-15 דקות רכיבה'],['low_stress_main_network','ברשת הרגועה הגדולה לאופניים']];
  const chip=v=>'<b style="'+onCol(colRG(v/100))+'">'+Math.round(v)+'</b>';
  function scores(){const D=SCN.data,T=D.areas&&D.areas.summary;if(!T)return '';const k=S.lens||'score',A=['careful','balanced','ideal'].filter(q=>D.alternatives[q]),P_=Object.values(T).every(t=>t.potential&&t.potential[SCN.alt]);
    return '<table class="sc-t ar-t"><caption>'+esc({score:'ציון משולב',walk:'הליכה',bike:'אופניים',transit:'תחבורה ציבורית'}[k])+', לפי אזור</caption><thead><tr><th></th><th>היום</th>'+A.map(q=>'<th'+(q===SCN.alt?' class="on"':'')+'>'+esc(D.alternatives[q].label)+'</th>').join('')+(P_?'<th>פוטנציאל</th>':'')+'</tr></thead><tbody>'+
      Object.keys(T).map(a=>'<tr><th>'+esc(T[a].label)+'</th><td>'+chip(T[a].today[k])+'</td>'+A.map(q=>'<td'+(q===SCN.alt?' class="on"':'')+'>'+chip(T[a][q][k])+'</td>').join('')+(P_?'<td>'+chip(T[a].potential[SCN.alt][k])+'</td>':'')+'</tr>').join('')+'</tbody></table>';}
  function reach(){const D=SCN.data,a=D.alternatives[SCN.alt],now=a&&(a.city.connectivity_today||D.connectivity_today),after=a&&a.city.connectivity;if(!now||!after||!now[area])return '';const x=now[area],y=after[area],p=v=>Math.round(v)+'%';
    return '<p class="sc-h">לאן מגיעים, אחוז מהתושבים</p><div class="chips" role="group" aria-label="אזור">'+AREAS.filter(([q])=>now[q]).map(([q,l])=>'<button type="button" class="chip" data-area="'+q+'" aria-pressed="'+(q===area)+'">'+l+'</button>').join('')+'</div>'+
      '<table class="sc-t ar-t"><thead><tr><th></th><th>היום</th><th>אחרי</th></tr></thead><tbody>'+MEAS.filter(([m])=>x[m]!=null).map(([m,l])=>'<tr><th>'+l+'</th><td>'+p(x[m])+'</td><td><b>'+p(y[m])+'</b></td></tr>').join('')+
      (x.detour?'<tr><th>עיקוף בהליכה (מרחק לעומת קו ישר)</th><td>'+x.detour.toFixed(2)+'</td><td><b>'+y.detour.toFixed(2)+'</b></td></tr>':'')+'</tbody></table>'+
      '<p class="note">חלק גדול מהקפיצה ברשת הרגועה לאופניים ובמה שמגיעים אליו ברכיבה בא מכך שרחוב של 30 קמ״ש נספר כרגוע, גם בלי שביל נפרד.</p>';}
  function parts(){const D=SCN.data,a=D.alternatives&&D.alternatives[SCN.alt],c=a&&a.city;if(!c||!c.physical)return '';const all=c.scores.score[1],ph=c.physical.scores.score[1],f=a.frequency,po=c.potential;
    return '<p class="note">ציון העיר אחרי: <b class="num">'+all.toFixed(1)+'</b> '+(po?'צפוי':'עם העסקים החדשים ותוספת נסיעות האוטובוס')+', <b class="num">'+ph.toFixed(1)+'</b> בלי '+(po?'עסקים חדשים, תוספת אוטובוסים וצל חדש':'שניהם (רק שינויים ברחוב)')+(po?', <b class="num">'+po.scores.score[1].toFixed(1)+'</b> אם הכול יקרה':'')+'.'+(f?' התדירות היא הנחה: חיסכון של '+Math.round(f.saving_assumed*100)+'% בזמן הנסיעה, שהופך ל-'+Math.round(f.more_trips*100)+'% יותר נסיעות.':'')+'</p>';}
  const unmeasured=()=>{const L=SCN.data.unmeasured;return L&&L.length?'<details class="fold"><summary><span>מוצע ולא נמדד</span><b class="num">'+L.length+'</b></summary><div>'+L.map(q=>'<p class="note"><b>'+esc(q.title)+'</b> '+esc(q.text)+'</p>').join('')+'</div></details>':'';};
  /* the score of the alternative is the expected one; what it could be with all that depends on others, and how likely the site judges each (scenario.json) */
  const WHO={shops:'עסקים חדשים, מרפסות ומרכזים',freq:'תוספת נסיעות אוטובוס',shade:'צל מנטיעות'};
  SCN.cityPot=()=>{const D=SCN.data,p=D.city.potential,L=D.likelihood;if(!p)return '';return '<p class="note chg-pot">אם הכול יקרה במלואו: <b class="num">'+p.scores.score[1].toFixed(1)+'</b>'+(L?'. הציון הצפוי שוקל את מה שתלוי באחרים: '+Object.keys(WHO).filter(k=>L[k]!=null).map(k=>WHO[k]+' '+Math.round(L[k]*100)+'%').join(', ')+' (הערכת האתר, לא מדידה)':'')+'.</p>';};
  SCN.cityAreas=()=>SCN.data.areas?'<section id="sc-areas">'+lbl('אזורי העיר','היום ובכל חלופה')+body()+'</section>':'';
  const body=()=>parts()+scores()+reach()+unmeasured();
  document.addEventListener('click',ev=>{const b=ev.target.closest&&ev.target.closest('[data-area]');if(!b||!S.scen)return;area=b.dataset.area;const s=document.getElementById('sc-areas');if(s){s.innerHTML=lbl('אזורי העיר','היום ובכל חלופה')+body();const q=s.querySelector('[data-area="'+area+'"]');if(q)q.focus();}});
})();
/* areas: end */
