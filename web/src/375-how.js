/* how: begin */
/* The methods page from anywhere. A button with data-how opens it, at the part whose heading starts with that text: from the colour key, from the
   sources of every card, from the end of a story. On a wide screen it is the page below the map; on a phone it comes up over the map, and closing it
   leaves the reader where they were (docs/ARCHITECTURE.md, section 47). */
const HOW=(()=>{const root=document.documentElement,box=$('#method');let from=null,hist=false;
  const x=document.createElement('button');x.type='button';x.className='how-x';x.onclick=()=>close();
  function open(k,by){if(!x.isConnected)box.prepend(x);const d=k&&[...box.querySelectorAll(':scope>div>details')].find(q=>q.querySelector('summary').textContent.trim().startsWith(k));if(d)d.open=true;from=by||null;const h=(d&&d.querySelector('summary'))||box.querySelector('h2');
    const ph=root.classList.contains('mh');x.textContent=ph?'×':'חזרה למפה';x.classList.toggle('x',ph);if(ph)x.setAttribute('aria-label','סגירה');else x.removeAttribute('aria-label');
    if(root.classList.contains('mh')){root.classList.add('how');box.scrollTop=0;if(d)box.scrollTop=Math.max(0,d.offsetTop-64);if(!hist)try{history.pushState({how:1},'',location.href);hist=true;}catch(e){}x.focus({preventScroll:true});}
    else{root.classList.add('how-d');(d||box).scrollIntoView({behavior:calmUI()?'auto':'smooth',block:'start'});if(d)h.focus({preventScroll:true});}}
  function close(back){if(root.classList.contains('how-d')){root.classList.remove('how-d');window.scrollTo({top:0,behavior:calmUI()?'auto':'smooth'});if(from&&from.isConnected)from.focus({preventScroll:true});from=null;return;}if(!root.classList.contains('how'))return;root.classList.remove('how');if(hist){hist=false;if(!back)try{swallow=true;history.back();}catch(e){swallow=false;}}if(from&&from.isConnected)from.focus({preventScroll:true});from=null;}
  let swallow=false;addEventListener('popstate',e=>{if(swallow){swallow=false;e.stopImmediatePropagation();return;}if(root.classList.contains('how')){e.stopImmediatePropagation();close(true);}},true);
  addEventListener('keydown',e=>{if(e.key==='Escape'&&root.classList.contains('how')){e.stopImmediatePropagation();close();}},true);
  document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-how]');if(!b)return;e.stopPropagation();e.preventDefault();open(b.dataset.how,b);},true);
  return{open,close};})();
/* how: end */
