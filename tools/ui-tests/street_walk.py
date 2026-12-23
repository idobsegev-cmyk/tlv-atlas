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
    pg.evaluate("[...document.querySelectorAll('button')].find(b=>/2031/.test(b.textContent)&&b.offsetParent).click()"); pg.wait_for_timeout(2500); check(tag + ': 2031 keeps you in the street', pg.evaluate(ON) and pg.evaluate("!!document.querySelector('#drawer .futtag')") and pg.evaluate("document.querySelectorAll('#w3 canvas').length") == 1)
    pg.evaluate("[...document.querySelectorAll('button')].find(b=>/^היום$/.test(b.textContent.trim())&&b.offsetParent).click()"); pg.wait_for_timeout(1500); check(tag + ': and back to today', pg.evaluate(ON) and not pg.evaluate("!!document.querySelector('#drawer .futtag')"))
    pg.evaluate("document.querySelector('#wk-fold').click()"); check(tag + ': the plan folds', pg.evaluate("!document.querySelector('.wk-plan')")); pg.evaluate("document.querySelector('#wk-fold').click()"); check(tag + ': and opens', pg.evaluate("!!document.querySelector('.wk-plan')"))
    pg.evaluate("document.querySelector('#drawer .seg2 [data-v=chart]').click()"); check(tag + ': graphs leave the street', not pg.evaluate(ON) and pg.evaluate(OPEN) and not pg.evaluate("document.querySelector('#drawer').classList.contains('wk-on')"))
    pg.evaluate("document.querySelector('#drawer .seg2 [data-v=walk]').click()"); pg.wait_for_function(LIVE, timeout=60000); check(tag + ': the walk tab returns to it', True)
    pg.keyboard.press('Escape'); pg.wait_for_timeout(500); check(tag + ': Esc returns to the map and keeps the card', not pg.evaluate(ON) and not pg.evaluate(OPEN) and pg.evaluate("!!document.querySelector('.wk-open')"))
    pg.evaluate("document.querySelector('.illthumb').click()"); check(tag + ': the illustration opens as before', pg.evaluate(OPEN) and pg.evaluate("!!document.querySelector('#dsvg')")); pg.keyboard.press('Escape')
    pg.evaluate("document.querySelector('.wk-open').click()"); pg.wait_for_timeout(200); pg.evaluate("document.querySelector('#c-close').click()"); pg.wait_for_timeout(1500); check(tag + ': closing the card while it loads leaves nothing behind', not pg.evaluate(ON) and not pg.evaluate(OPEN) and pg.evaluate("document.querySelectorAll('#w3 canvas').length") == 0)
    check(tag + ': no errors', not errs, errs[:3]); errs.clear()


srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '-d', D], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        for vw, vh, mob, streets in ((1280, 860, False, ['יגאל אלון', 'שדרות רוטשילד', 'ראש פינה']), (390, 844, True, ['דיזנגוף'])):
            pg = b.new_page(viewport={'width': vw, 'height': vh}) if not mob else b.new_context(viewport={'width': vw, 'height': vh}, has_touch=True, is_mobile=True).new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)[:300])); pg.on('console', lambda m: errs.append(m.text[:300]) if m.type == 'error' and '404' not in m.text else None)
            for s in streets: run(pg, errs, s, mob)
        b.close()
finally:
    srv.kill()
print(f'{ok} ok, {bad} bad'); sys.exit(1 if bad else 0)
