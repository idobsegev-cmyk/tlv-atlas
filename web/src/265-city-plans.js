/* plans: begin */
/* plans (docs/ARCHITECTURE.md, section 48): what the city has already announced, from data/fut.json `city` (pipeline/plans_v48.py). A street's card says what
   is about to change in it, and a proposal of the atlas on a planned street says that the city is already there. An announcement is not a layer:
   nothing here enters a score or the 2031 view. */
const CITYP=(()=>{const L=(FUT.city||[]).map((p,i)=>{const ed=dec(p.ed,Int32Array);return{...p,i,ed,set:new Set(ed)};});
  const len=(ed,p)=>{let a=0,b=0;for(const e of ed){a+=EW[e];if(!p||p.set.has(e))b+=EW[e];}return[b,a];},bbOf=ed=>{const b=[1e9,1e9,-1e9,-1e9];for(const e of ed){b[0]=Math.min(b[0],EMX[e]-220);b[1]=Math.min(b[1],EMY[e]-220);b[2]=Math.max(b[2],EMX[e]+220);b[3]=Math.max(b[3],EMY[e]+220);}return b;};
  /* the plan that covers a third or more of these edges */
  const on=(ed,k)=>L.find(p=>{if(k&&p.k!==k)return false;const[b,a]=len(ed,p);return a>0&&b/a>=.33;})||null;
  const inS=n=>inSt('ב'+n),T={
    lane:p=>({t:'ב-2027 מתוכנן כאן נת״צ חדש',p:'בעירייה מתכננים **נת״צ '+inS(p.st)+(p.at?', '+p.at:'')+'**. הוא חלק מתוספת של כ-7 ק״מ של נת״צים.'+(p.miss?' '+p.miss+'.':'')}),
    swap:p=>({t:'הנת״צ כאן צפוי להפוך למדרכה',p:'בעירייה מקדמים הסדר חדש: **הנת״צ '+inS(p.st)+' יבוטל, והמקום יעבור למדרכות**. האוטובוסים יקבלו עדיפות בהסדרי תנועה אחרים. לא פורסם מתי.'}),
    gate:p=>({t:'האוטובוסים ישר, המכוניות מסביב',p:p.at+' המכוניות הפרטיות מופנות לדובנוב, והאוטובוסים ממשיכים ישר. לפי העירייה **מהירות האוטובוסים עלתה בכ-70%**, והנסיעה מתחנת השלום לדיזנגוף סנטר התקצרה בכ-8 דקות.'}),
    fast:p=>({t:'הנת״צ עובד: האוטובוסים כאן מהירים יותר',p:'לפי העירייה, מהירות האוטובוסים בנת״צ של '+p.st+' **עלתה בכ-30%**.'}),
    sea:p=>({t:'ב-2028 מתחילים לבנות כאן טיילת אחרת',p:'התוכנית של העירייה, '+p.at+': כביש של **שני נתיבים בלבד**, מדרכה של כ-16 מ׳ במקום כ-5, ומעבר חצייה כל 100 מ׳ במקום כל 200. השלב הראשון, מהכרמלית עד אלנבי, צפוי להתחיל בתחילת 2028 ולהסתיים באמצע 2029. לא מצאנו פרסום של אישור סופי.'})};
  const scene=p=>{const ed=Array.from(p.ed),bus=p.k!=='sea',col=bus?TOK.ill.yel:'#121212';return{leg:[[col,{lane:'הנת״צ המתוכנן',swap:'הנת״צ שיהפוך למדרכה',gate:'רק לאוטובוסים',fast:'הנת״צ',sea:'הטיילת המתוכננת'}[p.k]]],layers:[{ed,col:'#121212',w:1.7},...(bus?[{ed,col,w:1.05,delay:450}]:[])],flow:[{ed,kind:bus?'bus':'walk',gap:bus?90:22,v:bus?56:26}],bb:bbOf(ed)};};
  const vis=p=>{if(p.k==='sea')return ARG.V_.bars([{l:'מדרכה היום',v:5,c:'#a8a49a'},{l:'בתוכנית',v:16,c:colRG(.95)}],null,v=>v+' מ׳');const n=Math.round(protoBusMed(Array.from(p.ed)));return n>=4?ARG.V_.bus(n,true,0):'';};
  const claim=(p,w)=>({k:'plan',s:1,w:w||1.05,sea:p.k==='sea',...T[p.k](p),v:vis(p),src:null,from:p.src,m:()=>scene(p)});
  /* what is planned on a street: 90 m of it and up */
  const ofStreet=r=>L.filter(p=>len(r.edges,p)[0]>=90).map(p=>claim(p));
  /* one line for a proposal of the atlas that falls where the city already plans the same thing */
  const note=ed=>{const p=on(ed,'lane')||on(ed,'sea')||on(ed,'swap');if(!p)return '';return '<p class="note pl-n">'+(p.k==='lane'?'גם העירייה מתכננת כאן נת״צ, ב-2027'+(p.at?': '+esc(p.at):'')+'.':p.k==='swap'?'בעירייה מקדמים כאן הסדר אחר: עדיפות לאוטובוסים בלי נת״צ, והמקום שלו למדרכות.':'העירייה מתכננת לבנות את הטיילת מחדש, החל מ-2028.')+' <a href="'+esc(p.src[0][1])+'" target="_blank" rel="noopener">'+esc(p.src[0][0])+'</a></p>';};
  return{L,on,claim,ofStreet,note,scene};})();
/* plans: end */
