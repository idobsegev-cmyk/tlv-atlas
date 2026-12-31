/* story-modules: begin */
/* section 33: links inside free text. A phrase that names a place, a problem or a change carries its target
   with it: ML(label, target) returns the label wrapped in invisible markers (U+2063 id U+2064 label U+2063).
   esc() drops the markers and keeps the label, so any text can go anywhere; mlHTML() turns them into links.
   target: {ed: edges to light and frame} | {x, y} a point | {fix: fix id} opens its card | {gate: i} opens a gateway
   | {go: function} anything else. A click lights the place and frames it; hover lights it without moving the map. */
const ML_T=[];
function ML(label,t){label=String(label==null?'':label).replace(/[\u2063\u2064]/g,'');if(!label||!t)return label;
  if(t.ed&&!t.ed.length&&t.x==null&&t.fix==null&&t.gate==null&&!t.go)return label;ML_T.push(t);return '\u2063'+(ML_T.length-1)+'\u2064'+label+'\u2063';}
function mlText(s){return String(s==null?'':s).replace(/\u2063\d+\u2064([^\u2063]*)\u2063/g,'$1');}
function mlHTML(s){s=inSt(String(s==null?'':s));let out='',i=0;const re=/\u2063(\d+)\u2064([^\u2063]*)\u2063/g;let m;
  while((m=re.exec(s))){out+=esc(s.slice(i,m.index))+'<a class="ml" role="button" tabindex="0" data-ml="'+m[1]+'">'+esc(m[2])+'</a>';i=re.lastIndex;}return out+esc(s.slice(i));}
/* the edges of a street between two chainages, for a phrase like "בין X ל-Y" */
function mlSpan(r,a,b){const out=[];if(!r||!r.edges)return out;r.edges.forEach((e,j)=>{if(r.pos[j]>=a-1&&r.pos[j]<=b+1)out.push(e);});return out;}
const MLX=(()=>{let hov=null;
  const bb=t=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;const add=(x,y)=>{x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);};
    if(t.ed)for(const e of t.ed){add(NXY[2*E[2*e]],NXY[2*E[2*e]+1]);add(NXY[2*E[2*e+1]],NXY[2*E[2*e+1]+1]);}if(t.x!=null)add(t.x,t.y);
    if(t.pts)for(const p of t.pts)add(p[0],p[1]);if(t.lines)for(const l of t.lines)for(let k=0;k<l.length;k+=2)add(l[k],l[k+1]);return isFinite(x0)?[x0,y0,x1,y1]:null;};
  function go(id){const t=ML_T[id];if(!t)return;
    if(S.dview==='walk')WALK.aside();
    if(t.go){t.go();return;}
    if(t.fix!=null){const i=typeof t.fix==='number'?t.fix:FIXID.get(t.fix);if(i!=null&&FIXES[i]){fixCard(i);return;}}
    if(t.gate!=null&&typeof gateCard==='function'){gateCard(t.gate);return;}
    S.mlHi={t,ent:S.ent};const b=bb(t);if(b){const pad=Math.max(90,0.25*Math.max(b[2]-b[0],b[3]-b[1]));const f=fitBB([b[0]-pad,b[1]-pad,b[2]+pad,b[3]+pad],30);flyTo(f.cx,f.cy,Math.min(f.s,2.4));}dirty=true;}
  const at=el=>el&&el.closest?el.closest('a.ml'):null;
  document.addEventListener('click',ev=>{const a=at(ev.target);if(!a)return;ev.preventDefault();ev.stopPropagation();go(+a.dataset.ml);},true);
  document.addEventListener('keydown',ev=>{if(ev.key!=='Enter'&&ev.key!==' ')return;const a=at(ev.target);if(!a)return;ev.preventDefault();go(+a.dataset.ml);},true);
  document.addEventListener('mouseover',ev=>{const a=at(ev.target);const t=a?ML_T[+a.dataset.ml]:null;const n=t&&(t.ed||t.x!=null||t.pts||t.lines)?t:null;if(n!==hov){hov=n;dirty=true;}});
  /* drawn over everything: the place in ink with a white casing, a ring for a point */
  function draw(c){const L=[];if(hov)L.push([hov,0.55]);const h=S.mlHi;if(h){if(h.ent!==S.ent)S.mlHi=null;else L.push([h.t,1]);}
    for(const[t,al]of L){const lw=Math.max(4,V.s*9);c.globalAlpha=al;
      if(t.ed&&t.ed.length&&S.scen)SCN.lit(c,t.ed,lw);else if(t.ed&&t.ed.length){for(const[w,col]of[[lw+5,'#fff'],[lw,'#121212']]){c.beginPath();for(const e of t.ed){const a=E[2*e],b=E[2*e+1];c.moveTo(sx(NXY[2*a]),sy(NXY[2*a+1]));c.lineTo(sx(NXY[2*b]),sy(NXY[2*b+1]));}c.strokeStyle=col;c.lineWidth=w;c.stroke();}}
      if(t.x!=null){const x=sx(t.x),y=sy(t.y);c.beginPath();c.arc(x,y,9,0,7);c.fillStyle='#fff';c.fill();c.lineWidth=3;c.strokeStyle='#121212';c.stroke();}
      if(t.lines&&t.lines.length){c.save();c.lineCap='round';c.lineJoin='round';for(const[w,col]of[[lw+4,'#fff'],[Math.max(3,lw*0.6),'#121212']]){c.beginPath();for(const l of t.lines){c.moveTo(sx(l[0]),sy(l[1]));for(let k=2;k<l.length;k+=2)c.lineTo(sx(l[k]),sy(l[k+1]));}c.strokeStyle=col;c.lineWidth=w;c.stroke();}c.restore();}
      if(t.pts)for(const p of t.pts){const x=sx(p[0]),y=sy(p[1]),r=Math.max(6,Math.min(16,(p[2]||8)*V.s));c.beginPath();c.arc(x,y,r,0,7);c.fillStyle='rgba(255,255,255,.85)';c.fill();c.lineWidth=2.5;c.strokeStyle='#121212';c.stroke();}
      c.globalAlpha=1;}}
  return {go,draw};})();
function mlOverlay(c){MLX.draw(c);}
/* section 33: one focus mode. When a feature shows one thing on the map (a link, a fix, a gateway or chain,
   a block of a street walk), everything else is washed back so that thing stands out; nothing is switched off
   in the state, so leaving the card, Esc or Back restores the map as it was. Stories keep their own wash. */
function focusOn(){if(typeof ARG!=='undefined'&&ARG.live())return true;if(S.story&&$('#panel').dataset.tab==='story')return false;
  if(S.mlHi&&S.mlHi.ent===S.ent)return true;const t=S.ent&&S.ent.t;if(t==='fix'||t==='gate'||t==='gchain')return true;
  return S.dview==='walk'&&!!S.prof&&typeof drawerOpen==='function'&&drawerOpen();}
function focusWash(c){if(!focusOn())return;c.fillStyle='rgba(251,250,247,'+ARG.washA().toFixed(3)+')';c.fillRect(0,0,W,H);
  const t=S.ent&&S.ent.t,w=Math.max(3,Math.min(9,V.s*9));
  if(t==='gate'&&typeof GATES!=='undefined'){const g=GATES[S.ent.i];if(!g)return;const G=GCH[g.mode];
    for(const j of [g.a,g.b])if(j>=0&&G[j])drawChainLines(c,G[j],'#121212',w*0.9);
    if(g.pl||(g.ed&&g.ed.length)){c.beginPath();if(g.pl)polyline(c,g.pl,0);else edgesPath(c,g.ed);c.strokeStyle='#fff';c.lineWidth=w+3;c.stroke();c.strokeStyle=colRG(g.score/100);c.lineWidth=w;c.stroke();}
    dot(c,sx(g.mx),sy(g.my),7,colRG(g.score/100),'#fff',2.5);}
  else if(t==='gchain'&&typeof GCH!=='undefined'){const k=(typeof gateKindOn==='function'&&gateKindOn())||'walk';const ch=GCH[k][S.ent.i];if(ch)drawChainLines(c,ch,'#121212',w);}}
