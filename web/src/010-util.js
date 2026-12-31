(function(){
/* util: DOM helpers, decoding, formatting, small maths. No state, no data. */
"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const fmt=new Intl.NumberFormat('he-IL');
function dec(s,T){const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new T(u.buffer);}
/* "in" and "to" a street whose name opens with ה read "ברחוב הירקון" and "לרחוב הירקון", not "בהירקון" and "להירקון". Filled once the street names are known; names of hills ("הר ציון") stay */
let HE_ST=null;
function inSt(t){if(!HE_ST||!/[בל](\u2063\d+\u2064)?ה/.test(t))return t;
  return t.replace(/(^|[\s"״(,:>*])(ו?[בל])(\u2063\d+\u2064)?(?=ה)/g,(m,a,p,ml,off,all)=>{const w=/^[^\u2063<.,:;()*·]*/.exec(all.slice(off+m.length))[0].split(' ');for(let n=Math.min(4,w.length);n>0;n--)if(HE_ST.has(w.slice(0,n).join(' ')))return a+p+'רחוב '+(ml||'');return m;});}
function esc(s){return inSt(String(s)).replace(/\u2063\d+\u2064([^\u2063]*)\u2063/g,'$1').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
const clamp=(v,a,b)=>v<a?a:v>b?b:v;
/* a count inside a sentence is a word up to ten, as in a newspaper: cnt(2,'פינות') שתי פינות, cnt(5,'מחסומים',1) חמישה מחסומים. One is a phrase of the caller's */
const NUMF=['','','שתי','שלוש','ארבע','חמש','שש','שבע','שמונה','תשע','עשר'],NUMM=['','','שני','שלושה','ארבעה','חמישה','שישה','שבעה','שמונה','תשעה','עשרה'];
const cnt=(n,pl,m)=>((m?NUMM:NUMF)[n]||fmt.format(n))+' '+pl;
/* a name that ends with a letter that counts (בית יעקב ה) takes its geresh */
const gersh=n=>String(n||'').replace(/ ([א-ת])$/,' $1׳');
/* how many times, in words, to the nearest half: 3.56 is "פי שלושה וחצי" and not "פי 4" */
const xW=k=>{const f=Math.floor(k),d=k-f,h=k<10&&d>=.25&&d<.75,n=h?f:Math.round(k);return 'פי '+(n===1?'אחד':n===2?'שניים':NUMM[n]||fmt.format(n))+(h?' וחצי':'');};
/* "to" before the name of a street: a name that opens with ה does not take the letter (לרחוב הכרמל, never להכרמל) */
const toSt=n=>(/^ה/.test(n)?'לרחוב ':/^[א-ת]/.test(n)?'ל':'ל-')+n;

const LRI=t=>'\u2066'+t+'\u2069';
const nice=v=>{if(!isFinite(v))return '—';v=Math.round(v);const a=Math.abs(v),r=a<100?1:a<1000?10:a<10000?100:1000;return fmt.format(Math.round(v/r)*r);};
function fmtMin(t){if(!isFinite(t))return '—';if(t<1)return 'פחות מדקה';return Math.round(t)===1?'דקה':Math.round(t)+' דק׳';}
function segDistW(px,py,x0,y0,x1,y1){const dx=x1-x0,dy=y1-y0,L=dx*dx+dy*dy||1;let t=((px-x0)*dx+(py-y0)*dy)/L;t=clamp(t,0,1);return Math.hypot(px-x0-t*dx,py-y0-t*dy);}
const goodName=nm=>!!nm&&/[א-תA-Za-z]/.test(nm)&&!/\d{2,}|^\d+$|,|בלי שם|^הולכי רגל$|^(כניסה|גישה)[ -]/.test(nm);/* not a name: register numbers, ramp and car-park notes */
/* which state the arrays hold: 0 today, 1 2031, 2 the city with every proposal. Every cache of something computed from them is keyed by it */
const YK=()=>S.scen?2:S.future?1:0;
/* change against today, shown only in the 2031 view: ▲3 / ▼2. lowerBetter flips the colour (noise, walking minutes) */
const dlt=(v1,v0,k=100,unit='',dec=0,lowerBetter=false)=>{if(!(S.future||S.scen)||v1!==v1||v0!==v0||v1==null||v0==null)return '';const d=+((v1-v0)*k).toFixed(dec);if(Math.abs(d)<(dec?Math.pow(10,-dec):1))return '<span class="dl eq" data-tip="כמו היום">=</span>';const good=lowerBetter?d<0:d>0;return '<span class="dl '+(good?'up':'dn')+'" data-tip="השינוי לעומת היום">'+(d>0?'▲':'▼')+LRI((Math.abs(d)>=100?nice(Math.abs(d)):Math.abs(d).toLocaleString('he-IL'))+unit)+'</span>';};
const meanN=(ed,fn)=>{let s=0,w=0;for(const e of ed){const v=fn(e);if(v!==v)continue;s+=v*EW[e];w+=EW[e];}return w?s/w:NaN;};
const meanE=(ed,fn)=>{let s=0,w=0;for(const e of ed){s+=fn(e)*EW[e];w+=EW[e];}return w?s/w:NaN;};
const shareE=(ed,fn)=>{let s=0,w=0;for(const e of ed){if(fn(e))s+=EW[e];w+=EW[e];}return w?s/w*100:NaN;};
const sumE=(ed,fn)=>{let s=0;for(const e of ed)if(fn(e))s+=EW[e];return s;};

/* design tokens: every colour that carries meaning, and the ramps. CSS tokens live in template.html :root */
/* ---------- colours: one diverging ramp, red = weak, green = strong ---------- */
/* colour-blind-safe (21.12.2026): red to sand to teal-green, made in OKLCH; ends and steps 0.3 apart stay >= 8 dE (OKLab x100) under deutan, protan and tritan simulation (the old ramp: 4) */
const RG=[[0,[128,14,34]],[0.2,[176,34,36]],[0.34,[208,70,34]],[0.46,[230,122,34]],[0.56,[240,170,54]],[0.65,[238,206,90]],[0.73,[196,206,112]],[0.82,[112,178,104]],[0.9,[36,142,108]],[1,[0,80,84]]];
function ramp(t,st){if(t<=st[0][0])return st[0][1];for(let i=1;i<st.length;i++){if(t<=st[i][0]){const[a,ca]=st[i-1],[b,cb]=st[i];const u=(t-a)/(b-a);return ca.map((v,k)=>Math.round(v+(cb[k]-v)*u));}}return st[st.length-1][1];}
const rgb=a=>'rgb('+a.join(',')+')';
const colRG=t=>rgb(ramp(clamp(t,0,1),RG));
const colMin=t=>colRG(1-clamp(t,0,20)/20);
const NEU=[[0,[236,233,226]],[0.25,[196,205,214]],[0.5,[136,156,180]],[0.75,[71,96,135]],[1,[24,38,70]]];
const colNeu=t=>rgb(ramp(clamp(t,0,1),NEU));
const MUTED='#dcd7cc';
const BLD_COL=['#ebe7de','#e3ded3','#d8d2c5','#c9c1b0'];
const LINECOL={'אדום':'#d1253a','סגול':'#7c4ea6','ירוק':'#24995a','rail':'#8d8980'};
const PSTG_COL=['#c9c4b8','#8d8980','#121212','#e4e0d6','#4a4742'];/* the later the stage, the darker */
const GRPC=['#a8a49a','#121212','#44423d','#77746c','#8d8980','#a8a49a','#d9d5cb'];/* kinds of business, in ink */
const colShade=v=>colRG(Math.min(1,v/60));const NCOL=['#cfcac0'].concat([1,0.8,0.55,0.3,0.1,0].map(colRG));
/* named colours used by the illustration and the bus-lane layer */
const DELTA_COL=f=>rgb(ramp(f,[[0,[205,232,211]],[0.5,[64,160,98]],[1,[10,92,52]]]));
const TOK={ink:'#57534e',fut:'#0f8a5f',sea:'#d3e2ea',neigh:'#f1eee7',neighEdge:'#d3ccbd',busLaneCand:'#57534e',
  ill:{side:'#ece7dc',road:'#b8b3a9',green:'#cfe3c3',bike:'#a2604f',bus:'#1f4fa8',yel:'#f2c230',median:'#ddd6c6',medianEdge:'#c9c1ae',bld:'#dcd5c7',walkway:'#efe6d2',bldEdge:'#cdc5b4',paper:'#f3efe6'}};

