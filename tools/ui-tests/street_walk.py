#!/usr/bin/env python3
"""Walks the street view (WSTAGE, street3d.js) like a person would, in a real browser with software WebGL.

usage: python3 tools/ui-tests/street_walk.py <folder with the built site>   (default: dist)
Needs Playwright for Python and Chrome. Exits with 1 when a step does not hold or the page throws.
"""
import os, subprocess, sys, time, urllib.parse
from playwright.sync_api import sync_playwright

D = sys.argv[1] if len(sys.argv) > 1 else 'dist'
PORT = 8793
ON = "document.querySelector('#w3')&&document.querySelector('#w3').classList.contains('on')"
LIVE = "document.querySelector('#w3')&&document.querySelector('#w3').classList.contains('live')"
OPEN = "document.querySelector('#drawer').classList.contains('on')"
BLOCK = "(document.querySelector('.wk-txt h5')||{}).textContent"
YOU = "(document.querySelector('#wk-you')||document.body).getAttribute('transform')"
RIB = "(document.querySelector('#wk-rx')||document.body).getAttribute('transform')"
ok = bad = 0


def check(name, cond, extra=''):
    global ok, bad
    ok, bad = (ok + 1, bad) if cond else (ok, bad + 1)
    print(('ok   ' if cond else 'BAD  ') + name, extra if not cond else '')


def waits(pg, js, ms=60000):
    try: pg.wait_for_function(js, timeout=ms); return True
    except Exception: return False


def run(pg, errs, street, mob):
    tag = street + (' (mobile)' if mob else '')
    pg.goto(f'http://localhost:{PORT}/index.html?{time.time()}#s=' + urllib.parse.quote(street)); pg.wait_for_selector('.wk-open', state='attached', timeout=40000)
    pg.evaluate("document.querySelector('.wk-open').click()"); pg.wait_for_function(LIVE, timeout=60000)
    check(tag + ': the street view opens over the map', pg.evaluate(ON) and pg.evaluate(OPEN))
    if mob: check(tag + ': the plan waits folded on a phone', pg.evaluate("!document.querySelector('.wk-plan')")); pg.evaluate("document.querySelector('#wk-fold').click()"); pg.wait_for_timeout(600)
    check(tag + ': the block is drawn from above', pg.evaluate("!!document.querySelector('.wk-plan')"))
    a = pg.evaluate(RIB); check(tag + ': walking moves the mark', waits(pg, f"{RIB}!=={a!r}"), a)
    g = pg.evaluate("(()=>{const a=document.querySelector('#w3').getBoundingClientRect(),d=document.querySelector('#drawer').getBoundingClientRect();return [a.bottom,d.top,a.height]})()")
    check(tag + ': the view ends where the drawer starts', abs(g[0] - g[1]) < 3 and g[2] > 180, g)
    b0 = pg.evaluate(BLOCK)
    if pg.evaluate("!document.querySelector('#wk-next').disabled"):
        pg.evaluate("document.querySelector('#wk-next').click()"); pg.wait_for_function(f"{BLOCK}!=={b0!r}", timeout=60000); check(tag + ': next block', True)
        pg.keyboard.press('ArrowRight'); pg.wait_for_function(f"{BLOCK}==={b0!r}", timeout=60000); check(tag + ': arrow key back a block', True)
    pg.evaluate("document.querySelector('#w3-play').click()"); a = None
    for _ in range(30):  # a move that is under way ends first
        q = pg.evaluate(RIB); pg.wait_for_timeout(1500)
        if q == pg.evaluate(RIB): a = q; break
    check(tag + ': stop holds the place', a is not None); a = pg.evaluate(YOU)
    pg.evaluate("(()=>{const s=document.querySelector('.wk-plan'),r=s.getBoundingClientRect();s.dispatchEvent(new MouseEvent('click',{bubbles:true,clientX:r.left+r.width*.45,clientY:r.top+r.height/2}))})()"); pg.wait_for_timeout(4500); check(tag + ': a click on the plan moves there', a != pg.evaluate(YOU))
    pg.evaluate("document.querySelector('#w3 [data-m=ride]').click()"); pg.wait_for_timeout(900); check(tag + ': riding', pg.evaluate("document.querySelector('#w3 [data-m=ride]').getAttribute('aria-pressed')") == 'true' and pg.evaluate("document.querySelector('#w3-side').hidden"))
    pg.evaluate("document.querySelector('#w3 [data-m=walk]').click()"); a = pg.evaluate("document.querySelector('.w3-cap').textContent"); pg.evaluate("document.querySelector('#w3-side').click()"); pg.wait_for_timeout(1500); check(tag + ': the other side', pg.evaluate(ON))
    if pg.evaluate("!!document.querySelector('.wk-s a.ml')"):
        pg.evaluate("document.querySelector('.wk-s a.ml').click()"); pg.wait_for_timeout(700)
        if pg.evaluate("!!document.querySelector('#wk-in')"): check(tag + ': a link in the text shows the map', not pg.evaluate(ON) and pg.evaluate(OPEN)); pg.evaluate("document.querySelector('#wk-in').click()"); pg.wait_for_function(LIVE, timeout=60000); check(tag + ': and back to the street', True)
    pg.evaluate("[...document.querySelectorAll('button')].find(b=>/2031/.test(b.textContent)&&b.offsetParent).click()"); pg.wait_for_timeout(2500); check(tag + ': 2031 keeps you in the street', pg.evaluate(ON) and pg.evaluate("!!document.querySelector('#drawer .futtag')") and pg.evaluate("document.querySelectorAll('#w3 .w3-c canvas').length") == 1)
    pg.evaluate("[...document.querySelectorAll('button')].find(b=>/^היום$/.test(b.textContent.trim())&&b.offsetParent).click()"); pg.wait_for_timeout(1500); check(tag + ': and back to today', pg.evaluate(ON) and not pg.evaluate("!!document.querySelector('#drawer .futtag')"))
    pg.evaluate("document.querySelector('#wk-fold').click()"); check(tag + ': the plan folds', pg.evaluate("!document.querySelector('.wk-plan')")); pg.evaluate("document.querySelector('#wk-fold').click()"); check(tag + ': and opens', pg.evaluate("!!document.querySelector('.wk-plan')"))
    pg.evaluate("document.querySelector('#drawer .seg2 [data-v=chart]').click()"); check(tag + ': graphs leave the street', not pg.evaluate(ON) and pg.evaluate(OPEN) and not pg.evaluate("document.querySelector('#drawer').classList.contains('wk-on')"))
    pg.evaluate("document.querySelector('#drawer .seg2 [data-v=walk]').click()"); pg.wait_for_function(LIVE, timeout=60000); check(tag + ': the walk tab returns to it', True)
    pg.keyboard.press('Escape'); pg.wait_for_timeout(500); check(tag + ': Esc returns to the map and keeps the card', not pg.evaluate(ON) and not pg.evaluate(OPEN) and pg.evaluate("!!document.querySelector('.wk-open')"))
    pg.evaluate("document.querySelector('.illthumb').click()"); check(tag + ': the illustration opens as before', pg.evaluate(OPEN) and pg.evaluate("!!document.querySelector('#dsvg')")); pg.keyboard.press('Escape')
    pg.evaluate("document.querySelector('.wk-open').click()"); pg.wait_for_timeout(200); pg.evaluate("document.querySelector('#c-close').click()"); pg.wait_for_timeout(1500); check(tag + ': closing the card while it loads leaves nothing behind', not pg.evaluate(ON) and not pg.evaluate(OPEN) and pg.evaluate("document.querySelectorAll('#w3 .w3-c canvas').length") == 0)
    check(tag + ': no errors', not errs, errs[:3]); errs.clear()



def phone(pg, errs, street):
    """On a phone: one bar at the foot for the map, the words and the street, in every state, and the phone's own back button."""
    tag = street + ' (phone)'
    at = "((document.querySelector('.mn [data-v][aria-pressed=true]')||{}).dataset||{}).v"
    head = "(document.querySelector('.ms .ms-s.on h3, .ms .ms-s.on h2')||document.querySelector('.ms')||{}).textContent"
    press = lambda sel: pg.evaluate(f"document.querySelector({sel!r}).click()")
    pg.goto(f'http://localhost:{PORT}/index.html?{time.time()}#s=' + urllib.parse.quote(street)); check(tag + ': the card is told with the bar at the foot', waits(pg, f"{at}==='text'", 40000)); pg.wait_for_timeout(900)
    press('.mn-n'); pg.wait_for_timeout(700); check(tag + ': next goes on', not pg.evaluate("document.querySelector('.mn-p').disabled"))
    press('.mn [data-v=map]'); check(tag + ': the map, with its key', waits(pg, f"{at}==='map'", 9000) and waits(pg, "!!document.querySelector('.ms-lg')", 9000))
    press('.mn-n'); pg.wait_for_timeout(700); check(tag + ': next goes on there too', pg.evaluate(at) == 'map')
    press('.mn [data-v=text]'); check(tag + ': back to the words', waits(pg, f"{at}==='text'", 9000))
    press('.mn [data-v=street]'); check(tag + ': down to the street', waits(pg, LIVE, 60000) and waits(pg, f"{at}==='street'", 9000))
    g = pg.evaluate("(()=>{const a=document.querySelector('#w3').getBoundingClientRect(),d=document.querySelector('.mn').getBoundingClientRect();return [a.top,a.bottom,d.top,d.bottom,innerHeight]})()")
    check(tag + ': the street fills the screen above the bar', g[0] < 2 and abs(g[1] - g[2]) < 3 and abs(g[3] - g[4]) < 2, g)
    a = pg.evaluate("window.__T.WSTAGE.view.state().s"); pg.wait_for_timeout(5000); b = pg.evaluate("window.__T.WSTAGE.view.state().s"); check(tag + ': one walks', abs(b - a) > 1.5, [a, b])
    press('#w3 [data-m=ride]'); pg.wait_for_timeout(900); check(tag + ': one rides', pg.evaluate("document.querySelector('#w3 [data-m=ride]').getAttribute('aria-pressed')") == 'true')
    press('.mn-n'); pg.wait_for_timeout(1500); check(tag + ': next goes on along the street', pg.evaluate(ON))
    pg.go_back(); check(tag + ": the phone's back button goes up to the words", waits(pg, f"!({ON})&&{at}==='text'", 15000), pg.evaluate(at))
    press('.mn [data-v=street]'); waits(pg, LIVE, 60000); press('.m3-x'); pg.wait_for_timeout(1500); check(tag + ': × leaves the street and the card', not pg.evaluate(ON))
    check(tag + ': no errors', not errs, errs[:3]); errs.clear()


def story(pg, errs, mob):
    """The story of the walk (STROLL): a sentence for the place, the crossing ahead, going on at the end of a street, and a whole way to its end."""
    tag = 'story' + (' (mobile)' if mob else '')
    say = "document.querySelector('.nar-t').textContent"
    pg.goto(f'http://localhost:{PORT}/index.html?{time.time()}'); pg.wait_for_function("document.querySelector('.loading.off')", timeout=60000); errs.clear()
    pg.evaluate("(()=>{const T=window.__T,r=T.STROLL.recOf(T.RIDE.streetEdges(T.SNAMES.indexOf('ארלוזורוב'))[0]);T.openProfile(r,false);T.WALK.open(r,0);})()"); pg.wait_for_function(LIVE, timeout=60000)
    check(tag + ': it opens with the street and what it is like', waits(pg, f"/^הולכים ברחוב ארלוזורוב/.test({say})", 20000), pg.evaluate(say))
    check(tag + ': the noise is a line, not a figure', pg.evaluate("document.querySelector('.nar-n').width>40&&!/dB/.test(document.querySelector('.w3-nar').textContent)"))
    pg.evaluate("(()=>{const T=window.__T,X=T.EYE.X,j=X.centre(X.r).J.find(j=>j.arms.some(a=>/נמיר/.test(T.SNAMES[T.ES[a.e]])));T.WSTAGE.view.goto(T.WALK.cur.W.sOfP(j.c)-22,true);})()")
    check(tag + ': a hard crossing says so, with its road drawn', waits(pg, f"/דרך נמיר: 6 נתיבים/.test({say})&&document.querySelector('.w3-nar').classList.contains('xing')", 30000), pg.evaluate(say))
    pg.evaluate("window.__T.WSTAGE.view.goto(window.__T.WALK.cur.W.len-6,true)")
    check(tag + ': the walk goes on where the street ends', waits(pg, "window.__T.EYE.X.r&&window.__T.EYE.X.r.name!=='ארלוזורוב'&&" + LIVE, 90000), pg.evaluate(say))
    check(tag + ': and says where', waits(pg, f"/^ממשיכים|נגמר/.test({say})", 20000), pg.evaluate(say))
    pg.keyboard.press('Escape'); pg.wait_for_timeout(600); check(tag + ': Esc ends it', not pg.evaluate(ON) and not pg.evaluate("window.__T.STROLL.on"))
    pg.evaluate("window.__T.RANKS.open('rwalk',0)"); pg.wait_for_timeout(300); pg.evaluate("document.querySelector('.rk-l>.rb').click()"); pg.wait_for_timeout(300)
    check(tag + ': a way in the lists can be walked', pg.evaluate("!!document.querySelector('.rk-d [data-go]')")); pg.evaluate("document.querySelector('.rk-d [data-go]').click()"); pg.wait_for_function(LIVE, timeout=60000)
    n = pg.evaluate("window.__T.STROLL.trip.L.length"); check(tag + ': the trip has its streets and a bar', n > 3 and pg.evaluate("!document.querySelector('.w3-trip').hidden"), n)
    seen = []
    for _ in range(2):
        i = pg.evaluate("window.__T.STROLL.trip.i"); seen.append(i); waits(pg, "(()=>{const S=window.__T.STROLL,l=S.trip.L[S.trip.i];return l.s1!=null&&window.__T.WALK.cur.W===l.W})()", 30000)
        pg.evaluate("(()=>{const S=window.__T.STROLL,l=S.trip.L[S.trip.i];window.__T.WSTAGE.view.goto(l.s1-l.dir*6,true);})()")
        if not waits(pg, f"window.__T.STROLL.trip&&window.__T.STROLL.trip.i>{i}&&" + LIVE, 90000): break
    check(tag + ': one street leads to the next by itself', pg.evaluate("window.__T.STROLL.trip.i") >= 2, seen)
    pg.evaluate("(()=>{const S=window.__T.STROLL;S.leg(S.trip.L.length-1);})()"); waits(pg, "(()=>{const S=window.__T.STROLL,l=S.trip.L[S.trip.L.length-1];return l.s1!=null&&window.__T.WALK.cur.W===l.W})()", 60000)
    pg.evaluate("(()=>{const S=window.__T.STROLL,l=S.trip.L[S.trip.i];window.__T.WSTAGE.view.goto(l.s1-l.dir*6,true);})()")
    check(tag + ': it arrives', waits(pg, f"/^הגעת אל/.test({say})&&window.__T.STROLL.trip.over", 60000), pg.evaluate(say))
    pg.evaluate("document.querySelector('.w3-trip [data-t=list]').click()"); pg.wait_for_timeout(700); check(tag + ': and leads back to the list', not pg.evaluate(ON) and pg.evaluate("document.querySelector('#panel').dataset.tab") == 'lists')
    check(tag + ': no errors', not errs, errs[:3]); errs.clear()


srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '-d', D], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        for vw, vh, mob, streets in ((1280, 860, False, ['יגאל אלון', 'שדרות רוטשילד', 'ראש פינה']), (390, 844, True, ['דיזנגוף'])):
            pg = b.new_page(viewport={'width': vw, 'height': vh}) if not mob else b.new_context(viewport={'width': vw, 'height': vh}, has_touch=True, is_mobile=True).new_page(); errs = []
            pg.add_init_script("try{localStorage.setItem('atlas.door','1')}catch(e){}")          # the first visit is tested on its own
            pg.on('pageerror', lambda e: errs.append(str(e)[:300])); pg.on('console', lambda m: errs.append(m.text[:300]) if m.type == 'error' and '404' not in m.text else None)
            for s in ([] if os.environ.get('ONLY') == 'story' else streets): phone(pg, errs, s) if mob else run(pg, errs, s, mob)
            story(pg, errs, mob)
        b.close()
finally:
    srv.kill()
print(f'{ok} ok, {bad} bad'); sys.exit(1 if bad else 0)
