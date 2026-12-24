import sys,shutil,subprocess,time
from playwright.sync_api import sync_playwright
SRC=sys.argv[1];T='/tmp/navt';shutil.rmtree(T,ignore_errors=True);shutil.copytree(SRC,T)
a=open(T+'/app.js').read();a=a.replace('window.__T={','window.__T={NAV,netCard,nwCard,stationCard,CAND,ROADS,SNAMES,openStreetAt,ES,EROAD,goodName,navBack,HOODS,LOTS_:0,',1);open(T+'/app.js','w').write(a)
srv=subprocess.Popen(['python3','-m','http.server','8797','-d',T],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
ok=bad=0
def chk(n,c,x=''):
    global ok,bad
    if c: ok+=1
    else: bad+=1
    print(('  ok ' if c else 'FAIL ')+n,x if not c else '')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    for nm,w,h in (('desktop',1440,900),('mobile',390,844)):
        print('==',nm);er=[]
        ctx=b.new_context(viewport={'width':w,'height':h},has_touch=nm=='mobile',is_mobile=nm=='mobile');ctx.add_init_script("try{localStorage.setItem('atlas.door','1')}catch(e){}");pg=ctx.new_page()  # the first-visit door (section 42) makes the page inert
        pg.on('pageerror',lambda e:er.append(str(e)));pg.goto('http://localhost:8797/index.html'+('?classic' if nm=='mobile' else ''));pg.wait_for_timeout(5000)
        J=pg.evaluate;W=lambda t=700:pg.wait_for_timeout(t)
        st=lambda:J("()=>({ent:__T.S.ent&&__T.S.ent.t,tab:document.querySelector('#panel').dataset.tab,t:(document.querySelector('#card h3')||{}).textContent||'',back:(document.querySelector('.navb')||{}).textContent||'',n:__T.NAV.stack.length,hash:decodeURIComponent(location.hash),mode:__T.S.mode,lens:__T.S.lens,drawer:document.querySelector('.drawer').classList.contains('on'),cf:!!__T.S.cfocus,hood:__T.S.selHood,top:document.querySelector('#pbody').scrollTop})")
        def click(sel,i=0):
            J("([s,i])=>{const e=document.querySelectorAll(s)[i];e.scrollIntoView({block:'center'});window.scrollTo(0,0);e.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));e.click();}",[sel,i]);W()
        def srch(q):
            pg.fill('.search input',q);W(500);J("()=>{const d=document.querySelector('.sugg div');d.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true}));d.dispatchEvent(new MouseEvent('mousedown',{bubbles:true}));d.click();}");W(1200)
        # 1 street list in the panel opens the street card
        J("()=>{const h=__T.HOODS.find(h=>h.name.includes('פלורנטין'));__T.selectHood(h.i,true)}");W(1500)
        n=J("document.querySelectorAll('#mbody .srank button[data-s]').length");print('   lists',n)
        if n:
            nmx=J("document.querySelector('#mbody .srank button[data-s] span').textContent");click('#mbody .srank button[data-s]');W();s=st();chk('list -> street card',s['ent']=='road' and s['tab']=='sel' and s['n']==1 and 'לשכונה' in s['back'],s);chk('same street',nmx.split(' ')[0] in s['t'],(nmx,s['t']))
            # all lists in the neighbourhood
            J("()=>document.querySelector('#c-close').click()");W();s=st();chk('x -> nothing marked',s['tab']=='area' and s['ent'] is None and s['hood']<0,s);J("()=>{const h=__T.HOODS.find(h=>h.name.includes('פלורנטין'));__T.selectHood(h.i,true)}");W(900)
            seg=J("()=>{let bad=[];const n=document.querySelectorAll('#mbody .srank button[data-s]').length;for(let i=0;i<n;i++){const b=document.querySelectorAll('#mbody .srank button[data-s]')[i];b.click();if(__T.S.ent.t!=='road')bad.push(document.querySelector('#card h3').textContent);if(__T.S.selHood>=0)bad.push('hood still marked');document.querySelector('.navb').click();if(__T.S.selHood<0||__T.S.ent)bad.push('no way back');}return bad}");chk('every list row -> street card',not seg,seg)
        # one mark at a time, the neighbourhood one step back
        J("()=>{__T.NAV.src='map';__T.openStreetAt(__T.ES.indexOf(__T.SNAMES.indexOf('פלורנטין')))}");W(900);s=st();chk('street releases its hood',s['ent']=='road' and s['hood']<0 and 'פלורנטין' in s['back'],s)
        J("()=>{__T.NAV.src='map';__T.openStreetAt(__T.ES.indexOf(__T.SNAMES.indexOf('הנגרים')))}");W(900);s=st();chk('next street in the hood keeps the way back',s['ent']=='road' and s['n']==1 and 'פלורנטין' in s['back'],s)
        pg.go_back();W(900);s=st();chk('browser back -> first street',s['ent']=='road' and s['t'].startswith('פלורנטין') and s['hood']<0,s)
        pg.go_back();W(900);s=st();chk('browser back -> hood',s['ent'] is None and s['hood']>=0,s)
        pg.go_forward();W(900);s=st();chk('browser forward -> street',s['ent']=='road' and s['hood']<0,s)
        pg.keyboard.press('Escape');W();s=st();chk('Esc -> hood',s['ent'] is None and s['hood']>=0,s)
        J("()=>{__T.NAV.src='map';__T.stationCard(3)}");W(900);s=st();chk('place outside: no way back to the hood',s['ent']=='station' and s['hood']<0 and s['n']==0,s)
        J("()=>{const h=__T.HOODS.find(h=>h.name.includes('פלורנטין'));__T.selectHood(h.i,true)}");W(900);s=st();chk('hood closes the card',s['ent'] is None and s['hood']>=0 and s['tab']=='area',s)
        # 2 search street, detail, drawer, Esc chain
        srch('דיזנגוף');s=st();chk('search -> street',s['ent']=='road' and 'דיזנגוף' in s['t'] and '#s=' in s['hash'],s)
        click('#card [data-lens=walk]');click('#card .cr.sub.click');s=st();chk('detail open',s['cf'],s)
        at=J("()=>{const d=document.querySelector('#cdet');return d&&!d.hidden&&d.previousElementSibling&&d.previousElementSibling.dataset.ck}");chk('detail under its row',bool(at),at)
        click('.illthumb');s=st();chk('drawer open',s['drawer'],s)
        if nm=='mobile': r=J("()=>{const d=document.querySelector('.drawer').getBoundingClientRect(),p=document.querySelector('#panel').getBoundingClientRect();return [d.top,d.bottom,p.top]}");chk('drawer above sheet',r[1]<=r[2]+2 and r[0]>=0,r);pg.screenshot(path='/tmp/nav_m_drawer.png')
        pg.keyboard.press('Escape');W();s=st();chk('Esc closes drawer only',not s['drawer'] and s['cf'] and s['ent']=='road',s)
        pg.keyboard.press('Escape');W();s=st();chk('Esc closes detail only',not s['cf'] and s['ent']=='road',s)
        pg.keyboard.press('Escape');W();s=st();chk('Esc closes card',s['ent'] is None and s['tab']=='area',s)
        # 3 card -> card -> back
        srch('אלנבי');click('#card [data-lens=transit]');
        sel=J("()=>['#card [data-ck=rapid]','#card [data-ck=rail]'].find(q=>document.querySelector(q))||''");print('   ',sel, J("[...document.querySelectorAll('#card [data-ck]')].map(x=>x.dataset.ck).join()"))
        if sel: click(sel)
        k=J("document.querySelectorAll('#card [data-st]').length")
        if k:
            click('#card [data-st]');chk('station in a street shows the way',J("!!document.querySelector('#card .wt-row .wt-s')"));s0=st();click('#card .wt-row .wt-p:last-child a.ml');s=st();s0['top']=J('()=>__T.NAV.stack[0].top');chk('station from street',s['ent']=='station' and s['n']==1 and 'אלנבי' in s['back'],s);chk('station shows its bus lines',s['mode'] in ('bus','score'),s['mode'])
            if nm=='desktop': pg.screenshot(path='/tmp/nav_station.png')
            click('.navb');s=st();chk('back to street',s['ent']=='road' and 'אלנבי' in s['t'] and s['n']==0,s);chk('mode restored',s['mode']==s0['mode'] and s['lens']==s0['lens'],(s0,s));chk('scroll restored',abs(s['top']-s0['top'])<40,(s0['top'],s['top']))
            click('#card [data-ck=rapid]') if J("!!document.querySelector('#card [data-ck=rapid]')&&!document.querySelector('#card [data-st]')") else None
            click('#card [data-st]');click('#card .wt-row .wt-p:last-child a.ml');pg.go_back();W(900);s=st();chk('browser back -> street',s['ent']=='road' and 'אלנבי' in s['t'],s)
            if J("!!document.querySelector('#card [data-ck=rapid]')&&!document.querySelector('#card [data-st]')"): click('#card [data-ck=rapid]')
            click('#card [data-st]');click('#card .wt-row .wt-p:last-child a.ml');J("()=>document.querySelector('#c-close').click()");W();s=st();chk('x closes all',s['ent'] is None and s['n']==0 and s['tab']=='area' and s['mode']==s0['mode'],s)
        # 4 environment -> street -> station; back twice
        J("()=>{__T.NAV.src='map';__T.nwCard('wnw',0)}");W();s=st();chk('env card',s['ent'] and s['n']==0,s);t0=s['t']
        click('#card .srank .flyto');s=st();chk('env row -> street',s['ent']=='road' and s['n']==1,s)
        if s['ent']=='road':
            pg.keyboard.press('Escape');W();s=st();chk('Esc -> env',s['t']==t0,s)
        # connections between environments
        if J("!!document.querySelector('#card .opennw')"):
            click('#card .opennw');s=st();chk('env -> env',s['n']==1,s);
            if J("!!document.querySelector('#card .opennw')"):
                click('#card .opennw');s=st();chk('env ping-pong does not stack',s['n']<=2,s)
        # 5 pick on map/search resets
        srch('אבן גבירול');s=st();chk('search resets stack',s['n']==0 and s['ent']=='road',s)
        # 6 lens bar with card open keeps card
        click('#modes .lensbar button',1);s=st();chk('lens bar keeps card',s['ent']=='road' and s['lens'],s);on=J("[...document.querySelectorAll('#card .sx-l.on')].map(x=>x.dataset.lens).join()");chk('card follows lens',on==s['lens'],(on,s['lens']))
        click('#modes .lensbar button',0);on=J("[...document.querySelectorAll('#card .sx-l.on')].map(x=>x.dataset.lens).join()");chk('card back to combined',on=='',on)
        # 7 search hood closes card
        srch('פלורנטין');s=st();chk('hood pick closes card',s['ent'] is None and s['tab']=='area' and s['hood']>=0 and '#h=' in s['hash'],s)
        pg.go_back();W(900);s=st();chk('browser back -> street',s['ent']=='road' and 'גבירול' in s['t'],s)
        # 8 deep links
        for u,ex in (('#s=דיזנגוף','דיזנגוף'),('#s=שפירא צבי הרמן','שפירא'),('#h=פלורנטין',None)):
            pg.goto('about:blank');pg.goto('http://localhost:8797/index.html'+('?classic' if nm=='mobile' else '')+u);pg.wait_for_timeout(5000);s=st();chk('link '+u,(ex in s['t'] and s['ent']=='road') if ex else s['hood']>=0,s)
        # 9 segment card
        J("()=>{__T.NAV.src='map';__T.segmentCard(20000)}");W();chk('segment link',J("!!document.querySelector('#seg-road')"));
        if J("!!document.querySelector('#seg-road')"): click('#seg-road');s=st();chk('segment -> street',s['ent']=='road' and 'חזרה אל' in s['back'],s)
        # 10 address point
        J("()=>{__T.NAV.src='map';__T.setOrigin(100,-400)}");W(1500);s=st();chk('point',s['ent']=='point',s);pg.keyboard.press('Escape');W();s=st();chk('Esc closes point',s['ent'] is None,s)
        print('   errors',er);bad+=len(er);ctx.close()
    b.close()
srv.kill();print('ok',ok,'bad',bad)
