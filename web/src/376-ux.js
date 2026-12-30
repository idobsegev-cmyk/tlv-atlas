/* ux: begin */
/* what the page does for the reader's hands and eyes, apart from what it says: the loading state, the map by keyboard, the place one was reading when a tab is
   left and returned to, the thumbs on a paragraph by touch, and still animations while the map is being moved */
(()=>{const root=document.documentElement,q=s=>document.querySelector(s);
  /* until the first screen stands, the panel is drawn as a skeleton and nothing in it can be pressed (CSS: html:not(.ready)) */
  const ld=q('#loading');if(ld){const on=()=>{if(ld.classList.contains('off'))root.classList.add('ready');};new MutationObserver(on).observe(ld,{attributes:true,attributeFilter:['class']});on();}

  /* the map by keyboard: arrows move, + and - zoom, 0 shows the whole city, Enter opens what stands under the ring in the middle */
  cv.tabIndex=0;cv.setAttribute('role','application');cv.setAttribute('aria-label','מפת הרחובות של תל אביב-יפו. חצים להזזה, פלוס ומינוס לזום, אפס לכל העיר, Enter לפתיחת מה שבמרכז');
  const ring=document.createElement('span');ring.className='kbx';ring.setAttribute('aria-hidden','true');cv.after(ring);
  cv.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;const d={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
    if(d){anim=null;V.cx+=d[0]*80/V.s;V.cy-=d[1]*80/(V.s*V.tk);dirty=true;}
    else if(e.key==='+'||e.key==='='||e.key==='-'){anim=null;zoomAt(W/2,H/2,e.key==='-'?1/1.4:1.4);}
    else if(e.key==='0')q('#zfit').click();
    else if(e.key==='Enter'||e.key===' ')clickAt(W/2,H/2);
    else return;e.preventDefault();});

  /* a tab is left and returned to: the reader is where they were, as long as it still shows the same thing */
  const tabs=q('#ptabs'),box=q('#pbody'),AT=new Map();
  const where=()=>{const t=q('#panel').dataset.tab;return t+'|'+(t==='sel'?navKey():t==='area'?S.selHood:'');};
  tabs.addEventListener('click',()=>{AT.set(where(),box.scrollTop);setTimeout(()=>{const y=AT.get(where());if(y)box.scrollTop=y;},0);},true);

  /* by touch there is no hover: the two thumbs of a paragraph come when the paragraph itself is tapped */
  let down=null;
  addEventListener('pointerdown',e=>{down=e.pointerType==='touch'?{x:e.clientX,y:e.clientY,t:e.timeStamp}:null;},true);
  addEventListener('pointerup',e=>{const d=down;down=null;if(!d||Math.hypot(e.clientX-d.x,e.clientY-d.y)>10||e.timeStamp-d.t>500)return;const t=e.target;if(!t.closest||t.closest('a,button,input,label,summary,[role=button]'))return;
    let el=t;while(el&&el!==document.body&&![...el.children].some(c=>c.classList.contains('fb-lk')))el=el.parentElement;if(!el||el===document.body)return;
    const was=el.classList.contains('fb-open');document.querySelectorAll('.fb-open').forEach(x=>x.classList.remove('fb-open'));el.classList.toggle('fb-open',!was);},true);

  /* the drawings stand still while the map is being moved, so that the frames go to the map */
  let still=0;const move=ms=>{root.classList.add('panning');clearTimeout(still);if(ms)still=setTimeout(()=>root.classList.remove('panning'),ms);};
  cv.addEventListener('pointerdown',()=>move(0));cv.addEventListener('pointerup',()=>move(200));cv.addEventListener('pointercancel',()=>move(200));cv.addEventListener('wheel',()=>move(300),{passive:true});
})();
/* ux: end */
