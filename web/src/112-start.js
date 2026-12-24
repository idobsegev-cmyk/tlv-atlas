/* start: begin */
/* what the search offers before a letter is typed (docs/ARCHITECTURE.md, section 50), for whoever does not know what to look for: the street under
   one's feet, a good street and a weak one drawn by lot, and the last cards that were open. `seen` is told of every card by PROTO_ROUTE */
const START=(()=>{const KEY='atlas.last',inp=$('#q');let L=[];
  try{L=JSON.parse(localStorage.getItem(KEY)||'[]').filter(o=>o&&typeof o.h==='string'&&typeof o.t==='string').slice(0,6);}catch(e){}
  function seen(h,t){if(!t||!/^(s=|h=|o=|c=(dest|station|garden|place)\.)/.test(h))return;L=[{h,t},...L.filter(o=>o.h!==h&&o.t!==t)].slice(0,6);try{localStorage.setItem(KEY,JSON.stringify(L));}catch(e){}}
  /* the streets of 150 m and more with a name and a score, 75 and up or 35 and down, in the year that is on */
  const PL={};function pools(){const k=S.future?1:0;if(PL[k])return PL[k];const n=SNAMES.length,v=new Float64Array(n),w=new Float64Array(n);
    for(let e=0;e<M;e++){const x=LS.score[e];if(x===x){v[ES[e]]+=x*EW[e];w[ES[e]]+=EW[e];}}
    const p={good:[],bad:[]};for(let s=0;s<n;s++){if(SLEN[s]<150||w[s]<SLEN[s]*.8||!goodName(SNAMES[s]))continue;const x=Math.round(100*v[s]/w[s]);if(x>=75)p.good.push(s);else if(x<=35)p.bad.push(s);}
    return PL[k]=p;}
  /* no street comes up twice before all the others have */
  const bag={};function draw(k){const key=k+(S.future?1:0);if(!bag[key]||!bag[key].length)bag[key]=pools()[k].slice();const b=bag[key],i=Math.floor(Math.random()*b.length),s=b[i];b.splice(i,1);return s;}
  function here(){SHARE.say('מאתר את המיקום…');navigator.geolocation.getCurrentPosition(p=>{const c=p.coords,x=(c.longitude-CORE.proj.lon0)*CORE.proj.kx,y=(c.latitude-CORE.proj.lat0)*CORE.proj.ky;
      if(!hoodAt(x,y)){SHARE.say('המיקום הזה מחוץ לתל אביב-יפו');return;}
      SHARE.hush();const e=nearestEdgeAt(x,y,Math.max(40,Math.min(120,c.accuracy||40)));if(e>=0&&goodName(SNAMES[ES[e]])){openStreetAt(e);flyTo(x,y,Math.max(V.s,.9));}else{setOrigin(x,y,'המיקום של המכשיר');flyTo(x,y,Math.max(V.s,.9));}},
    er=>SHARE.say(er.code===1?'אין הרשאה למיקום. אפשר לחפש לפי שם הרחוב':'המיקום לא נמצא. אפשר לחפש לפי שם הרחוב'),{enableHighAccuracy:true,timeout:9000,maximumAge:15000});}
  function list(){const o=[],p=pools(),c=PROTO_ROUTE.cur();if(SHARE.on&&navigator.geolocation&&window.isSecureContext)o.push({t:'me',l:'הרחוב שמתחת לרגליים',s:'לפי המיקום של המכשיר. הוא לא נשמר'});
    if(p.good.length)o.push({t:'good',l:'רחוב טוב, בהפתעה',s:'אחד מ-'+p.good.length+' הטובים בעיר'});if(p.bad.length)o.push({t:'bad',l:'רחוב שמחכה לתיקון',s:'אחד מ-'+p.bad.length+' החלשים בעיר'});
    for(const r of L.filter(q=>q.h!==c).slice(0,3))o.push({t:'rec',l:r.t,s:'נפתח לאחרונה',h:r.h});return o;}
  /* true when the row was one of these */
  function pick(g){if(g.t==='me')here();else if(g.t==='good'||g.t==='bad'){const s=draw(g.t),ed=streetEdges(s);openStreet(s,ed[ed.length>>1]);}
    else if(g.t==='rec'){history.pushState(null,'','#'+g.h);PROTO_ROUTE.apply();}else return false;return true;}
  inp.addEventListener('focus',()=>{if(!inp.value.trim())suggest(list());});
  return{seen,list,pick,pools};})();
/* start: end */
