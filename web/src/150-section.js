/* section: the street seen standing in it, facade to facade (spec section 30). One model per block, read from the data:
   the width between the buildings (corr_m), building heights (floors), trees by side (canopy survey), shops by side (business
   licensing), the bike path and its side (municipal layer), bus lane and buses, light rail on the street, parking where it was
   derived or measured, one-way streets and car-free streets. The number of lanes follows the same rule as the top-down drawing,
   because there is no open lane layer; the sidewalks are what is left of the measured width, so they are drawn, never told */
const SEC=(()=>{
  const LANE=3.25,BUSW=3.5,PARKW=2.2,BIKE1=1.8,BIKE2=3,RAILW=7.4,SWMIN=1.6;
  /* blocks: the stretches between named cross streets; short ones merge, long ones split so no step is longer than 300 m */
  function blocks(r){if(r._blk)return r._blk;const xs=NARR.crossings(r).map(x=>x[0]).filter(p=>p>20&&p<r.len-20);const cut=[0];
    for(const p of xs)if(p-cut[cut.length-1]>=70)cut.push(p);if(r.len-cut[cut.length-1]<50&&cut.length>1)cut.pop();cut.push(r.len);
    const out=[];for(let i=0;i+1<cut.length;i++){const a=cut[i],b=cut[i+1],n=Math.max(1,Math.round((b-a)/300));for(let k=0;k<n;k++)out.push([a+(b-a)*k/n,a+(b-a)*(k+1)/n,n>1?k+1:0,n]);}
    const B=out.map(([a,b,part,of])=>{const ed=[];r.edges.forEach((e,j)=>{if(r.pos[j]>=a&&r.pos[j]<b+(b>=r.len?1:0))ed.push(e);});return{a,b,part,of,ed};}).filter(q=>q.ed.length);
    B.forEach(q=>{q.where=NARR.where(r,q.a,q.b)||NARR.near(r,(q.a+q.b)/2);q.mid=q.ed[q.ed.length>>1];});return r._blk=B;}
  const maj=(a,f)=>{const c=new Map();for(const e of a){const v=f(e);c.set(v,(c.get(v)||0)+EW[e]);}let b=null,bw=-1;for(const[v,w] of c)if(w>bw){bw=w;b=v;}return b;};
  /* what stands on each side of a block: storeys of the buildings and shops at street level, from the block's own edges */
  function sides(ed){let cx=0,cy=0;for(const e of ed){cx+=EMX[e];cy+=EMY[e];}cx/=ed.length;cy/=ed.length;const a=ed[0],b=ed[ed.length-1];
    let dx=EMX[b]-EMX[a],dy=EMY[b]-EMY[a];if(Math.hypot(dx,dy)<5){const n0=E[2*a],n1=E[2*a+1];dx=NXY[2*n1]-NXY[2*n0];dy=NXY[2*n1+1]-NXY[2*n0+1];}const dl=Math.hypot(dx,dy)||1;dx/=dl;dy/=dl;
    const seg=e=>[EMX[e],EMY[e]];const near=(x,y,lim)=>{let bd=1e9,bs=0;for(const e of ed){const d=segD(x,y,e);if(d<bd){bd=d;const m=seg(e);bs=dx*(y-m[1])-dy*(x-m[0]);}}return bd<=lim?bs:null;};
    let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const e of ed){x0=Math.min(x0,EMX[e]);x1=Math.max(x1,EMX[e]);y0=Math.min(y0,EMY[e]);y1=Math.max(y1,EMY[e]);}
    const fl={'-1':[],'1':[]},biz={'-1':0,'1':0};const L=BL.bld;
    for(let i=0;i<L.n;i++){const bx=BLD_CX[i],by=BLD_CY[i];if(bx<x0-60||bx>x1+60||by<y0-60||by>y1+60)continue;const s=near(bx,by,45);if(s==null)continue;fl[s>0?'-1':'1'].push(L.ex[i]||1);}
    for(let i=0;i<BIZG.length;i++){if(BIZG[i]<1||BIZG[i]>5)continue;const bx=BIZXY[2*i],by=BIZXY[2*i+1];if(bx<x0-45||bx>x1+45||by<y0-45||by>y1+45)continue;const s=near(bx,by,40);if(s==null)continue;biz[s>0?'-1':'1']++;}
    const med=a=>{if(!a.length)return 0;const q=[...a].sort((u,v)=>u-v);return q[q.length>>1];};
    return{dx,dy,cx,cy,fl:{'-1':med(fl['-1']),'1':med(fl['1'])},biz};}
  /* the model: strips from the left building to the right one, facing the direction of the street's chainage. side 1 = right */
  function model(r,blk){if(blk._m&&blk._mf===S.future)return blk._m;const ed=blk.ed,L=ed.reduce((s,e)=>s+EW[e],0)||1;
    const F=NARR.facts(ed,null),sd=sides(ed);const D=illData(r),RL=binRail(r),BB=roadBusBins(r);const kb=[];r.edges.forEach((e,j)=>{if(ed.includes(e)){const k=roadBin(r,j);if(!kb.includes(k))kb.push(k);}});
    const dd=kb.map(k=>D[k]).filter(Boolean);const rail=kb.some(k=>RL[k]&&RL[k].surf)?RL[kb.find(k=>RL[k]&&RL[k].surf)]:null,tunnel=!rail&&kb.some(k=>RL[k]&&!RL[k].surf)?RL[kb.find(k=>RL[k])]:null;
    const trees={'-1':0,'1':0};for(const d of dd)for(const t of d.trees)trees[String(t[1])]++;
    const bkSide=(()=>{const c={};for(const d of dd)if(d.bike!=null)c[d.bike]=(c[d.bike]||0)+1;let b=null,bn=0;for(const k in c)if(c[k]>bn){bn=c[k];b=+k;}return b;})();
    const pk=Math.max(0,...kb.map(k=>BB.peak[k]||0)),lane=kb.some(k=>BB.lane[k]);
    const corr=F.corr||0,blvd=F.blvd>0.5,ow=F.ow>0.5&&!blvd&&!rail,ped=F.ped>0.5,part=F.part>0.5;
    const lpd=ped||part?0:rail?1:laneGuess(r,pk,corr,F.veh||0,blvd);
    const bike=F.bpath>0.4?{side:bkSide==null?1:bkSide,two:F.two>=F.bpath*0.6,road:F.road>=0.5,old:F.old>=0.5}:null;
    const pv=maj(ed,e=>PARK?PARK[e]:255),psrc=maj(ed,e=>PSRC?PSRC[e]:0);const park=ped||part||rail?0:pv===2?2:pv===1||pv===3?1:0;
    const st=[];const add=(k,w,o)=>st.push(Object.assign({k,w},o||{}));
    /* the carriageway, left to right */
    const road=[];
    if(ped)road.push({k:'paving',w:0,flex:1});
    else if(part){road.push({k:'paving',w:0,flex:1});}
    else{
      if(park===2)road.push({k:'park',w:PARKW,side:-1});
      if(bike&&bike.road&&bike.side===-1)road.push({k:'bike',w:bike.two?BIKE2:BIKE1,side:-1,two:bike.two});
      if(ow){for(let i=0;i<lpd;i++)road.push({k:'lane',w:LANE,dir:1,bus:lane&&i===lpd-1});}
      else{for(let i=0;i<lpd;i++)road.push({k:'lane',w:i===0&&lane?BUSW:LANE,dir:-1,bus:lane&&i===0});
        if(rail)road.push({k:'rail',w:RAILW,line:rail.l});else if(blvd)road.push({k:'median',w:Math.max(6,Math.min(14,corr*0.28||10)),walk:true,bike:bike&&bike.side===0});
        for(let i=0;i<lpd;i++)road.push({k:'lane',w:LANE,dir:1});}
      if(bike&&bike.road&&bike.side!==-1&&!(blvd&&bike.side===0))road.push({k:'bike',w:bike.two?BIKE2:BIKE1,side:1,two:bike.two});
      if(park>=1)road.push({k:'park',w:PARKW,side:1});}
    const rw=road.reduce((s,q)=>s+q.w,0);
    const swBike=bike&&!bike.road&&!(blvd&&bike.side===0)?{side:bike.side===-1?-1:1,w:bike.two?BIKE2:BIKE1,old:bike.old}:null;
    /* the width the sidewalks share: the road parcel (property line to property line) where the city zones one, else the building fronts, which take in front gardens */
    const rowW=ROWM?(()=>{const a=ed.filter(e=>ROWM[e]<255).map(e=>[ROWM[e],EW[e]]).sort((x,y)=>x[0]-y[0]);if(!a.length)return 0;const T=a.reduce((s,x)=>s+x[1],0);let c=0;for(const[v,w] of a){c+=w;if(c>=T/2)return v;}return 0;})():0;
    let tot=rowW>=6?rowW:(corr||0),est=!(rowW>=6||corr);if(!tot)tot=ped?14:rw+2*3.5+(swBike?swBike.w:0);
    let sw=(tot-rw-(swBike?swBike.w:0))/2;if(ped||part){sw=0;}else if(sw<SWMIN){sw=SWMIN;tot=rw+2*SWMIN+(swBike?swBike.w:0);est=true;}
    if(ped||part){add('sw',0,{side:-1,trees:trees['-1'],flex:1,paved:true,bike:bike?{w:bike.two?BIKE2:BIKE1,old:bike.old}:null,shared:part});}
    else{add('sw',sw+(swBike&&swBike.side===-1?swBike.w:0),{side:-1,trees:trees['-1'],bike:swBike&&swBike.side===-1?swBike:null});
      road.forEach(q=>st.push(q));
      add('sw',sw+(swBike&&swBike.side===1?swBike.w:0),{side:1,trees:trees['1'],bike:swBike&&swBike.side===1?swBike:null});}
    if(ped||part)st[0].w=tot;
    const M={st,tot,corr,rowW,est,lpd,ow,ped,part,blvd,rail,tunnel,lane,bus:Math.round(F.bus),pk,park,psrc,pv,bike,fl:sd.fl,biz:sd.biz,trees,shade:F.shade,db:F.db,veh:F.veh,F,blk,len:L};
    blk._m=M;blk._mf=S.future;return M;}
  /* change a model by a fix's ops: remove, add or convert strips; the freed width goes to the sidewalks unless an op says where */
  function apply(M0,ops){const M=JSON.parse(JSON.stringify({...M0,F:null,blk:null}));M.F=M0.F;M.blk=M0.blk;const st=M.st;let freed=0;
    const find=(k,side)=>{let idx=-1;st.forEach((q,i)=>{if(q.k!==k)return;if(side==null||side===0)idx=idx<0?i:idx;else if((q.side===side)||(q.dir===side&&q.k==='lane')||(q.k==='lane'&&q.bus&&side===q.dir)){if(side===1)idx=i;else if(idx<0)idx=i;}});return idx;};
    for(const o of ops||[]){
      if(o.op==='remove'&&o.strip==='swbike'){for(const q of st)if(q.k==='sw'&&q.bike){q.bike=null;q.wider=true;}}
      else if(o.op==='remove'){const i=o.strip==='lane'?find('lane',o.side):find(o.strip,o.side);if(i>=0){freed+=st[i].w;st.splice(i,1);}}
      else if(o.op==='convert'){const i=o.strip==='lane'?find('lane',o.side):find(o.strip,o.side);if(i<0)continue;const q=st[i];
        if(o.to==='bus'){q.k='lane';q.bus=true;q.isNew=true;if(q.dir==null)q.dir=o.side===-1?-1:1;if(o.w){freed+=q.w-o.w;q.w=o.w;}}
        else if(o.to==='bike'){st[i]={k:'bike',w:o.w||q.w,side:o.side||1,two:!!o.two,isNew:true,prot:true};freed+=q.w-(o.w||q.w);}
        else if(o.to==='trees'){st[i]={k:'treepits',w:q.w,side:q.side,isNew:true};}
        else if(o.to==='paving'){st.length=0;st.push({k:'sw',w:M.tot,side:-1,flex:1,paved:true,trees:(M.trees['-1']||0)+(M.trees['1']||0),isNew:true,bike:M.bike?{w:BIKE2}:null});freed=0;break;}
        else if(o.to==='sidewalk'){freed+=q.w;st.splice(i,1);}}
      else if(o.op==='add'){const sw=st.filter(q=>q.k==='sw');const at=o.side===-1?0:st.length-1;
        if(o.strip==='trees'){sw.forEach(q=>{q.trees=Math.max(q.trees||0,2);q.newTrees=true;});}
        else if(o.strip==='bike'){const i=o.side===-1?1:st.length-1;st.splice(i,0,{k:'bike',w:o.w||(o.two?BIKE2:BIKE1),side:o.side||1,two:!!o.two,isNew:true,prot:!o.paint,contra:!!o.contra});const take=o.w||(o.two?BIKE2:BIKE1);freed-=take;}
        else if(o.strip==='crossing'){M.crossing=true;}
        else if(o.strip==='stop'){M.stop=true;}
        else if(o.strip==='slow'){M.slow=true;}}}
    if(freed){const sw=st.filter(q=>q.k==='sw'&&!q.flex);if(sw.length){sw.forEach(q=>{q.w+=freed/sw.length;q.wider=freed>0.5?true:q.wider;});}}
    M.after=true;return M;}

  /* ---------- drawing ---------- */
  const C={...TOK.ill,asph:'#8f8a82',asph2:'#a39e95',curb:'#bdb5a4',mark:'#f7f4ec',sky:'#fbfaf7',glass:'#c9d6dc',wall:'#e7e1d4',wall2:'#ded7c8',ink:'#121212',ink3:'#77746c',car:'#5d5a55',car2:'#77736c',rail:'#7c776f'};
  const person=(x,g,s,k)=>{const h=1.7*s,hr=0.13*s;const c=k%2?'#44423d':'#5e5b55';return '<g fill="'+c+'"><circle cx="'+x.toFixed(1)+'" cy="'+(g-h+hr).toFixed(1)+'" r="'+hr.toFixed(1)+'"/><rect x="'+(x-0.2*s).toFixed(1)+'" y="'+(g-h+2*hr+0.5).toFixed(1)+'" width="'+(0.4*s).toFixed(1)+'" height="'+(h-2*hr-0.5).toFixed(1)+'" rx="'+(0.15*s).toFixed(1)+'"/></g>';};
  const treeG=(x,g,s,big)=>{const h=(big?7:5.6)*s,r=(big?2.9:2.3)*s;return '<g><rect x="'+(x-0.18*s).toFixed(1)+'" y="'+(g-h*0.62).toFixed(1)+'" width="'+(0.36*s).toFixed(1)+'" height="'+(h*0.62).toFixed(1)+'" fill="#6e6151"/><circle cx="'+x.toFixed(1)+'" cy="'+(g-h+r*0.55).toFixed(1)+'" r="'+r.toFixed(1)+'" fill="#5f9c4f"/><circle cx="'+(x-r*0.45).toFixed(1)+'" cy="'+(g-h+r*0.25).toFixed(1)+'" r="'+(r*0.6).toFixed(1)+'" fill="#79b264"/></g>';};
  const carG=(x,g,s,bus)=>{const w=(bus?2.55:1.8)*s,h=(bus?3.1:1.45)*s;return '<g><rect x="'+(x-w/2).toFixed(1)+'" y="'+(g-h-0.3*s).toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="'+(0.35*s).toFixed(1)+'" fill="'+(bus?C.bus:C.car)+'"/><rect x="'+(x-w/2+0.2*s).toFixed(1)+'" y="'+(g-h-0.3*s+0.25*s).toFixed(1)+'" width="'+(w-0.4*s).toFixed(1)+'" height="'+(h*0.38).toFixed(1)+'" rx="'+(0.15*s).toFixed(1)+'" fill="'+(bus?'#3d6fcc':'#8c8a86')+'"/><rect x="'+(x-w/2+0.15*s).toFixed(1)+'" y="'+(g-0.45*s).toFixed(1)+'" width="'+(0.45*s).toFixed(1)+'" height="'+(0.4*s).toFixed(1)+'" fill="#222"/><rect x="'+(x+w/2-0.6*s).toFixed(1)+'" y="'+(g-0.45*s).toFixed(1)+'" width="'+(0.45*s).toFixed(1)+'" height="'+(0.4*s).toFixed(1)+'" fill="#222"/></g>';};
  const bikeG=(x,g,s)=>{const r=0.34*s;return '<g fill="none" stroke="#2f2d2a" stroke-width="'+Math.max(1,0.08*s).toFixed(1)+'"><circle cx="'+x.toFixed(1)+'" cy="'+(g-r).toFixed(1)+'" r="'+(r*0.35).toFixed(1)+'" fill="#2f2d2a"/><line x1="'+x.toFixed(1)+'" y1="'+(g-r).toFixed(1)+'" x2="'+x.toFixed(1)+'" y2="'+(g-1.1*s).toFixed(1)+'"/></g><circle cx="'+x.toFixed(1)+'" cy="'+(g-1.55*s).toFixed(1)+'" r="'+(0.13*s).toFixed(1)+'" fill="#2f2d2a"/><rect x="'+(x-0.22*s).toFixed(1)+'" y="'+(g-1.42*s).toFixed(1)+'" width="'+(0.44*s).toFixed(1)+'" height="'+(0.5*s).toFixed(1)+'" rx="'+(0.15*s).toFixed(1)+'" fill="#2f2d2a"/>';};
  const tramG=(x,g,s,col)=>{const w=2.65*s,h=3.4*s;return '<g><rect x="'+(x-w/2).toFixed(1)+'" y="'+(g-h-0.2*s).toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="'+(0.4*s).toFixed(1)+'" fill="'+col+'"/><rect x="'+(x-w/2+0.25*s).toFixed(1)+'" y="'+(g-h+0.2*s).toFixed(1)+'" width="'+(w-0.5*s).toFixed(1)+'" height="'+(h*0.4).toFixed(1)+'" rx="'+(0.15*s).toFixed(1)+'" fill="#e8eef1" opacity=".85"/></g>';};
  const LBL={sw:'מדרכה',lane:'נתיב',park:'חניה',bike:'שביל',median:'שדרה',rail:'רק״ל',paving:'',treepits:'עצים'};
  /* the SVG: true proportions (one scale across and up), the buildings cut at the top when tall */
  function draw(M,o){o=o||{};const Wp=o.w||640,Hp=o.h||250,pad=14,bw=Math.max(26,Wp*0.07);const gY=Hp-44;
    const items=M.st.map(q=>({...q,vw:q.w}));const cmp=o.compact!=null?o.compact:M.tot>50;
    /* a very wide street: the sidewalks are drawn shortened, with a break mark, so the carriageway stays readable; the dimension stays true */
    if(cmp&&M.tot>30)for(const q of items)if(q.k==='sw'&&!q.flex&&q.w>6){q.vw=6;q.brk=true;}
    const tot=items.reduce((s,q)=>s+q.vw,0)||M.tot;
    const maxH=Math.max(12,Math.max(M.fl['-1'],M.fl['1'])*3.2+2);let s=Math.min((Wp-2*pad-2*bw)/tot,(gY-18)/Math.min(maxH,o.compact?14:30));s=Math.max(s,2.2);
    const span=tot*s,x0=(Wp-span)/2;let x=x0;const P=[];
    let g='<svg class="xsec" viewBox="0 0 '+Wp+' '+Hp+'" role="img" aria-label="'+esc(o.label||'חתך הרחוב')+'" style="direction:ltr">';
    g+='<rect x="0" y="0" width="'+Wp+'" height="'+gY+'" fill="'+C.sky+'"/>';
    /* buildings */
    const bld=(side)=>{const fl=M.fl[String(side)]||0,biz=M.biz[String(side)]||0;const xL=side<0?0:x0+span,xR=side<0?x0:Wp,ww=xR-xL;
      if(!fl){return '<rect x="'+xL.toFixed(1)+'" y="'+(gY-1.2*s)+'" width="'+ww.toFixed(1)+'" height="'+(1.2*s)+'" fill="'+C.green+'"/>';}
      const h=Math.min(fl*3.2*s,gY-6),top=gY-h;let b='<rect x="'+xL.toFixed(1)+'" y="'+top.toFixed(1)+'" width="'+ww.toFixed(1)+'" height="'+h.toFixed(1)+'" fill="'+C.wall+'" stroke="'+C.bldEdge+'"/>';
      const fh=3.2*s;for(let k=1;k<fl&&gY-k*fh>top+2;k++){const y=gY-k*fh;b+='<line x1="'+xL.toFixed(1)+'" x2="'+xR.toFixed(1)+'" y1="'+y.toFixed(1)+'" y2="'+y.toFixed(1)+'" stroke="'+C.wall2+'"/>';}
      if(fl*3.2*s>gY-6)b+='<text x="'+(side<0?xL+4:xR-4)+'" y="'+(top+12)+'" font-size="12" fill="'+C.ink3+'" text-anchor="'+(side<0?'start':'end')+'">'+fl+' קומות</text>';
      const shop=biz>=2;b+='<rect x="'+xL.toFixed(1)+'" y="'+(gY-fh).toFixed(1)+'" width="'+ww.toFixed(1)+'" height="'+fh.toFixed(1)+'" fill="'+(shop?C.glass:C.wall2)+'"/>';
      if(shop){b+='<rect x="'+(side<0?xR-Math.min(ww,1.6*s):xL).toFixed(1)+'" y="'+(gY-fh).toFixed(1)+'" width="'+Math.min(ww,1.6*s).toFixed(1)+'" height="'+(0.35*s).toFixed(1)+'" fill="#77746c"/>';}
      return b;};
    g+=bld(-1)+bld(1);
    /* strips */
    for(const q of items){const w=q.vw*s,xa=x,xb=x+w;x=xb;q.x0=xa;q.x1=xb;
      const top=q.k==='sw'||q.k==='median'||q.k==='treepits'?gY-0.15*s:gY;
      let fill=q.k==='sw'||q.k==='paving'?C.side:q.k==='median'?C.median:q.k==='bike'?C.bike:q.k==='park'?C.asph2:q.k==='rail'?C.asph:q.k==='treepits'?C.side:C.asph;
      if(q.k==='sw'&&q.paved)fill=C.walkway;
      g+='<rect x="'+xa.toFixed(1)+'" y="'+top.toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+(Hp-top-30).toFixed(1)+'" fill="'+fill+'"/>';
      if(q.k==='lane'&&q.bus)g+='<rect x="'+(xa+2).toFixed(1)+'" y="'+(gY+2)+'" width="'+(w-4).toFixed(1)+'" height="'+(Hp-gY-34)+'" fill="none" stroke="'+C.yel+'" stroke-width="2.5"/>';
      if(q.k==='sw'&&q.bike){const bw2=q.bike.w*s,bx=q.side<0?xb-bw2:xa;g+='<rect x="'+bx.toFixed(1)+'" y="'+(gY-0.15*s).toFixed(1)+'" width="'+bw2.toFixed(1)+'" height="'+(Hp-gY-30+0.15*s).toFixed(1)+'" fill="'+C.bike+'" opacity="'+(q.bike.old?0.45:0.8)+'"/>';P.push(['b',bx+bw2/2]);}
      if(q.k==='bike'){P.push(['b',(xa+xb)/2]);if(q.prot)g+='<rect x="'+(q.side<0?xb-0.3*s:xa).toFixed(1)+'" y="'+(gY-0.45*s).toFixed(1)+'" width="'+(0.3*s).toFixed(1)+'" height="'+(0.45*s).toFixed(1)+'" fill="'+C.curb+'"/>';}
      if(q.k==='lane'){P.push([q.bus?'B':'c',(xa+xb)/2,q.dir]);}
      if(q.k==='park')P.push(['p',(xa+xb)/2]);
      if(q.k==='rail'){g+='<line x1="'+(xa+1.4*s)+'" x2="'+(xa+1.4*s)+'" y1="'+(gY-5.6*s)+'" y2="'+gY+'" stroke="'+C.rail+'"/><line x1="'+(xb-1.4*s)+'" x2="'+(xb-1.4*s)+'" y1="'+(gY-5.6*s)+'" y2="'+gY+'" stroke="'+C.rail+'"/><line x1="'+(xa+1.4*s)+'" x2="'+(xb-1.4*s)+'" y1="'+(gY-5.4*s)+'" y2="'+(gY-5.4*s)+'" stroke="'+C.rail+'"/>';P.push(['t',xa+RAILW*s*0.3,LINECOL[q.line]||C.ink]);}
      if(q.k==='sw'||q.k==='median'||q.k==='treepits'){const nt=q.k==='treepits'?2:Math.min(2,q.trees||0);const nP=q.flex?4:Math.max(1,Math.min(3,Math.floor(q.w/2.2)));
        if(q.k==='median'&&q.walk)P.push(['w',(xa+xb)/2]);
        for(let i=0;i<nt;i++){const tx=nt===1?(q.side<0?xa+Math.min(w*0.75,w-1.2*s):xa+Math.max(w*0.25,1.2*s)):xa+w*(i+1)/(nt+1);g+=treeG(tx,gY,s,!q.newTrees&&q.k!=='treepits');}
        if(q.k==='sw'){for(let i=0;i<nP;i++)P.push(['w',xa+w*(i+0.5)/nP+(i%2?0.4:-0.4)*s]);if(M.slow&&!q.flex)P.push(['s',q.side<0?xb-0.6*s:xa+0.6*s]);}}
      if(q.brk){const bx=q.side<0?xa+w*0.3:xb-w*0.3;g+='<path d="M'+(bx-4)+' '+(gY+16)+'l6 -12M'+(bx+2)+' '+(gY+16)+'l6 -12" stroke="'+C.ink3+'" stroke-width="1.2" fill="none"/>';}
      if(q.isNew||q.wider)g+='<rect x="'+(xa+1).toFixed(1)+'" y="'+(gY+2)+'" width="'+(w-2).toFixed(1)+'" height="'+(Hp-gY-34)+'" fill="none" stroke="'+C.ink+'" stroke-width="2" stroke-dasharray="'+(q.isNew?'0':'5 3')+'"/>';}
    /* curbs and lane marks */
    let prev=null;for(const q of items){if(prev&&((prev.k==='sw'||prev.k==='median')!==(q.k==='sw'||q.k==='median'))){const xx=q.x0;g+='<rect x="'+(xx-0.12*s).toFixed(1)+'" y="'+(gY-0.15*s).toFixed(1)+'" width="'+(0.24*s).toFixed(1)+'" height="'+(0.2*s).toFixed(1)+'" fill="'+C.curb+'"/>';}
      if(prev&&prev.k==='lane'&&q.k==='lane'){const same=prev.dir===q.dir;g+='<line x1="'+q.x0.toFixed(1)+'" x2="'+q.x0.toFixed(1)+'" y1="'+(gY+3)+'" y2="'+(Hp-34)+'" stroke="'+(same?C.mark:C.yel)+'" stroke-width="2" stroke-dasharray="'+(same?'6 5':'0')+'"/>';}prev=q;}
    /* people, bikes, cars, buses, the tram */
    let k=0;for(const p of P){if(p[0]==='w')g+=person(p[1],gY-0.15*s,s,k++);else if(p[0]==='b')g+=bikeG(p[1],gY,s);else if(p[0]==='c'&&(k++%3!==1))g+=carG(p[1],gY,s,false);else if(p[0]==='B')g+=carG(p[1],gY,s,true);else if(p[0]==='p')g+=carG(p[1],gY,s,false);else if(p[0]==='t')g+=tramG(p[1],gY,s,p[2]);else if(p[0]==='s'){const r0=Math.max(7,0.4*s),py=gY-2.4*s;g+='<line x1="'+p[1]+'" x2="'+p[1]+'" y1="'+py+'" y2="'+gY+'" stroke="#6e6a63" stroke-width="1.5"/><circle cx="'+p[1]+'" cy="'+py+'" r="'+r0+'" fill="#fff" stroke="#c1121f" stroke-width="'+(r0*0.28)+'"/><text x="'+p[1]+'" y="'+(py+r0*0.38)+'" font-size="'+(r0*1.05)+'" font-weight="700" text-anchor="middle" fill="#121212">30</text>';}}
    if(M.crossing){const rd=items.filter(q=>q.k!=='sw');if(rd.length){const ra=rd[0].x0,rb=rd[rd.length-1].x1,n=Math.max(4,Math.round((rb-ra)/(1.2*s)));let z='';for(let i=0;i<n;i+=2)z+='<rect x="'+(ra+i*(rb-ra)/n).toFixed(1)+'" y="'+(gY+3)+'" width="'+((rb-ra)/n).toFixed(1)+'" height="10" fill="'+C.mark+'"/>';g+='<g>'+z+'</g>'+person(ra+(rb-ra)*0.35,gY,s,0)+person(ra+(rb-ra)*0.62,gY,s,1);}}
    /* labels under the ground: what each strip is; widths on hover */
    let smX=-1e9;const news=items.filter(q=>q.isNew||q.wider).map(q=>(q.x0+q.x1)/2);
    for(const q of items){const w=q.x1-q.x0;const t=q.k==='lane'?(q.bus?'נת״צ':'נתיב'):q.k==='sw'?(q.paved?(q.shared?'רחוב משותף':'רחוב בלי רכב'):q.bike?'מדרכה ושביל':'מדרכה'):LBL[q.k]||'';if(!t)continue;if(w<26){const mx=(q.x0+q.x1)/2,nw=q.isNew||q.wider;if(!nw&&(mx-smX<30||news.some(v=>Math.abs(v-mx)<30)))continue;smX=mx;if(w>=6&&(q.k==='park'||q.k==='treepits'||q.k==='bike'||q.isNew||q.wider))g+='<text x="'+((q.x0+q.x1)/2).toFixed(1)+'" y="'+(Hp-25)+'" font-size="10" fill="'+(q.isNew||q.wider?C.ink:C.ink3)+'" font-weight="'+(q.isNew||q.wider?700:400)+'" text-anchor="middle">'+t+'</text>';continue;}
      g+='<text x="'+((q.x0+q.x1)/2).toFixed(1)+'" y="'+(Hp-14)+'" font-size="12" fill="'+(q.isNew||q.wider?C.ink:C.ink3)+'" font-weight="'+(q.isNew||q.wider?700:400)+'" text-anchor="middle">'+t+'</text>';}
    /* the measured width */
    g+='<line x1="'+x0.toFixed(1)+'" x2="'+(x0+span).toFixed(1)+'" y1="'+(Hp-4)+'" y2="'+(Hp-4)+'" stroke="'+C.ink3+'"/><line x1="'+x0.toFixed(1)+'" x2="'+x0.toFixed(1)+'" y1="'+(Hp-8)+'" y2="'+Hp+'" stroke="'+C.ink3+'"/><line x1="'+(x0+span).toFixed(1)+'" x2="'+(x0+span).toFixed(1)+'" y1="'+(Hp-8)+'" y2="'+Hp+'" stroke="'+C.ink3+'"/>';
    g+='<text x="'+(Wp/2)+'" y="'+(gY-0.15*s-4>30?20:20)+'" font-size="12" fill="'+C.ink3+'" text-anchor="middle" style="direction:rtl">'+(M.est?'כ-':'')+Math.round(M.tot)+' מ׳ מחזית לחזית'+(M.est?' (משוער)':'')+'</text>';
    return g+'</svg>';}
  /* hover text for a section: every strip with its width, and what is measured and what is the drawing's rule */
  function tip(M){const parts=M.st.map(q=>(q.k==='lane'?(q.bus?'נת״צ':'נתיב'):q.k==='sw'?'מדרכה':LBL[q.k]||q.k)+' '+q.w.toFixed(1)+' מ׳');
    return 'החתך מצויר בקנה מידה אחד לרוחב ולגובה. נמדדו: הרוחב בין חזיתות הבניינים, גובה הבניינים בקומות, עצים ועסקים בכל צד, שביל האופניים, נת״צ, רק״ל'+(M.psrc===2?', והחניה (תצלום אוויר 2023)':M.psrc===1?', והחניה (נגזרת מהשכבות)':'')+'. מספר הנתיבים משוער לפי כמות האוטובוסים והרוחב, כי אין שכבה פתוחה של נתיבים, והמדרכות הן מה שנשאר. '+parts.join(' · ');}
  return {blocks,model,apply,draw,tip};})();
