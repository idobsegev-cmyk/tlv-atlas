/* share: begin */
/* share (docs/ARCHITECTURE.md, section 47): the last step of the main path. Every card has an address of its own (PROTO_ROUTE), and a small button
   in its header passes it on: the phone's own share sheet, or the link in the clipboard. Only on a copy that has a public address: inside
   claude.ai the address of the page is not the address of the card. */
const SHARE=(()=>{const on=!(window.claude&&window.claude.use)&&!/claude/.test(location.hostname);if(!on)return{on,go(){}};
  const ICON='<svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 10V1.800M5 4.600l3-2.800 3 2.800M3.200 7.600v5.600h9.600V7.600"/></svg>';
  let tip=null,tt=0;function say(t){if(!tip){tip=document.createElement('div');tip.className='sh-t';tip.setAttribute('role','status');document.body.appendChild(tip);}tip.textContent=t;tip.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>tip.classList.remove('on'),2600);}
  function go(){const h=PROTO_ROUTE.address(),url=location.origin+location.pathname+(h?'#'+h:''),T=PROTO_ROUTE.title(),title=(T?T+' · ':'')+'כל רחוב, כל דקה';
    if(navigator.share&&matchMedia('(pointer:coarse)').matches){navigator.share({title,url}).catch(()=>{});return;}
    const by=()=>{const a=document.createElement('textarea');a.value=url;a.style.cssText='position:fixed;opacity:0';document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand('copy');}catch(e){}a.remove();say(ok?'הקישור הועתק':'הקישור נמצא בשורת הכתובת');};
    try{navigator.clipboard.writeText(url).then(()=>say('הקישור הועתק'),by);}catch(e){by();}}
  function put(){for(const h of document.querySelectorAll('#card>.ch,#mbody>.ch,#mbody>.ctx,#stbody article.st>header')){if(h.querySelector('.sh-b'))continue;const b=document.createElement('button');b.type='button';b.className='x sh-b';b.setAttribute('aria-label','שיתוף הכרטיס');b.dataset.tip='קישור לכרטיס הזה';b.innerHTML=ICON;b.onclick=e=>{e.stopPropagation();go();};
      const x=h.querySelector(':scope>.fb-hb,:scope>.x,:scope>div>.x');if(x)x.parentElement.insertBefore(b,x);else h.appendChild(b);}}
  let q=0;const box=$('#pbody');new MutationObserver(()=>{if(!q)q=requestAnimationFrame(()=>{q=0;put();});}).observe(box,{childList:true,subtree:true});put();
  return{on,go,say,hush(){if(tip)tip.classList.remove('on');}};})();
/* share: end */
