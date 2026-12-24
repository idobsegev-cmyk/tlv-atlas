/* border: begin */
/* what lies beyond the city line (docs/ARCHITECTURE.md, section 51). The streets, the shops and the clinics of this site end at the border of
   Tel Aviv-Yafo, so near it the nearest station or shop may be one that the site does not know, and a sentence about "the nearest" has to say so.
   Stations: the Red Line's from GTFS (conn.json `lines`), and Bnei Brak - Ramat HaHayal of Israel Railways, across the Yarkon from the offices of
   Ramat HaHayal (its place: Wikipedia, 32.1029 N 34.8310 E). Only the air line to them is known, and the index does not count them */
const BORDER=(()=>{let ST=null,CT=null;
  const stations=()=>ST||(ST=(()=>{const R=(J('d-conn').lines||{}).red||{},st=P.rail_future,L=[...(R.main||[]),...(R.north||[])].map(o=>({n:String(o.n).replace(/''/g,'״').replace(/'/g,'׳'),l:'הקו האדום',x:o.x,y:o.y}));L.push({n:'בני ברק – רמת החייל',l:'רכבת ישראל',x:4640,y:1946});
    return L.filter(o=>!st.n.some((_,i)=>(st.l[i]==='אדום'||st.l[i]==='rail')&&Math.hypot(st.xy[2*i]-o.x,st.xy[2*i+1]-o.y)<250));})());
  function station(x,y){let b=null;for(const s of stations()){const d=Math.hypot(s.x-x,s.y-y);if(!b||d<b.d)b={...s,d};}return b;}
  /* the station beyond the line that may be nearer than the nearest one in the city, `walk` metres away on foot. A walk is about a quarter longer than the air line */
  function nearer(x,y,walk){const s=station(x,y);return s&&s.d*1.25<walk?s:null;}
  /* the same for a street: from the end of it that is nearest to the station */
  function of(ed,walk){let b=null;const st=Math.max(1,ed.length>>4);for(let j=0;j<ed.length;j+=st){const s=station(EMX[ed[j]],EMY[ed[j]]);if(s&&(!b||s.d<b.d))b=s;}return b&&b.d*1.25<walk?b:null;}
  /* the station beyond the line within about 10 minutes' walk (900 m by air) of some street of a neighbourhood, and the sentence that says it was not counted */
  const HM=new Map();
  function hood(h){if(!HM.has(h)){let b=null;for(let e=0;e<M;e++)if(EHOOD[e]===h){const s=station(EMX[e],EMY[e]);if(s&&(!b||s.d<b.d))b=s;}HM.set(h,b&&b.d<=900?b:null);}return HM.get(h);}
  const note=h=>{const s=hood(h);return s?' תחנת '+s.n+', מעבר לגבול העיר, לא נספרה.':'';};
  /* the city where something `walk` metres away may be found nearer, when the line itself is nearer than that */
  function over(ed,walk){const e=ed[ed.length>>1],c=city(EMX[e],EMY[e]);return c&&c.d*1.25<walk?c:null;}
  /* the neighbouring city whose line is nearest, and how far it is */
  function city(x,y){if(!CT){const N_=BL.neigh;CT=[];for(let k=0;k<N_.n;k++){const r=N_.xy.subarray(N_.st[k],N_.st[k+1]),o=CTX.labels.find(q=>inRing(r,q.x,q.y));if(o)CT.push({n:o.n,r});}}
    let b=null;for(const c of CT)for(let k=0;k<c.r.length;k+=2){const j=(k+2)%c.r.length,ax=c.r[k],ay=c.r[k+1],dx=c.r[j]-ax,dy=c.r[j+1]-ay,t=Math.max(0,Math.min(1,((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy||1))),d=Math.hypot(ax+dx*t-x,ay+dy*t-y);if(!b||d<b.d)b={n:c.n,d};}return b;}
  return{stations,station,nearer,of,over,hood,note,city};})();
/* border: end */
