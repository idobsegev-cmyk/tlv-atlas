#!/usr/bin/env python3
"""The back button, on a phone and on a wide screen: it closes what lies over the page one layer at a time (BACK, 120-boot), then goes back a card,
and never leaves the site while something is open.

usage: python3 tools/ui-tests/back_button.py <folder with the built site>   (default: dist)
Needs Playwright for Python and Chrome. Exits with 1 when a step does not hold or the page throws.
"""
import os, subprocess, sys, time, urllib.parse
from playwright.sync_api import sync_playwright

D = sys.argv[1] if len(sys.argv) > 1 else 'dist'
PORT = 8798
LIVE = "!!(document.querySelector('#w3')&&document.querySelector('#w3').classList.contains('live'))"
ON = "!!(document.querySelector('#w3')&&document.querySelector('#w3').classList.contains('on'))"
AT = "((document.querySelector('.mn:not([hidden]) [data-v][aria-pressed=true]')||{dataset:{}}).dataset.v||'')"
CARD = "((document.querySelector('#card .ch h3')||{}).textContent||'').trim()"
ok = bad = 0


def check(name, cond, extra=''):
    global ok, bad
    ok, bad = (ok + 1, bad) if cond else (ok, bad + 1)
    print(('ok   ' if cond else 'BAD  ') + name, extra if not cond else '')


def waits(pg, js, ms=20000):
    try: pg.wait_for_function(js, timeout=ms); return True
    except Exception: return False


def back(pg, ms=900):
    pg.evaluate('history.back()'); pg.wait_for_timeout(ms); return pg.evaluate('location.port') == str(PORT)


def home(pg, h=''):
    pg.goto('about:blank'); pg.goto(f'http://localhost:{PORT}/index.html?{time.time()}' + ('#s=' + urllib.parse.quote(h) if h else '')); pg.wait_for_function("document.querySelector('.loading.off')", timeout=60000); pg.wait_for_timeout(1200)


def press(pg, sel): pg.evaluate(f"document.querySelector({sel!r}).click()")


def street(pg, name): pg.evaluate("n=>{const T=window.__T;T.openRoad(T.ROADS.find(r=>r.name===n).i);}", name); pg.wait_for_timeout(1300)


def phone(pg, errs):
    t = 'phone: '
    home(pg); street(pg, 'דיזנגוף'); check(t + 'a street opens as a story', pg.evaluate(AT) == 'text', pg.evaluate(AT))
    press(pg, '.mn [data-v=map]'); pg.wait_for_timeout(700); check(t + 'map, back to the words', back(pg) and pg.evaluate(AT) == 'text', pg.evaluate(AT))
    press(pg, '.mn [data-v=street]'); waits(pg, LIVE, 60000); check(t + 'street, back to the words', back(pg) and pg.evaluate(AT) == 'text' and not pg.evaluate(ON), pg.evaluate(AT))
    press(pg, '.mn [data-v=street]'); waits(pg, LIVE, 60000); press(pg, '.mn [data-v=map]'); pg.wait_for_timeout(1200); check(t + 'street, map', pg.evaluate(AT) == 'map', pg.evaluate(AT)); check(t + 'and back to the words', back(pg) and pg.evaluate(AT) == 'text', pg.evaluate(AT))
    press(pg, '.mn [data-v=map]'); pg.wait_for_timeout(700); press(pg, '.mn [data-v=text]'); pg.wait_for_timeout(700); street(pg, 'שינקין'); check(t + 'another street', pg.evaluate(CARD) == 'שינקין', pg.evaluate(CARD))
    press(pg, '.mn [data-v=map]'); pg.wait_for_timeout(700); back(pg); check(t + 'its map, back to its words', pg.evaluate(CARD) == 'שינקין' and pg.evaluate(AT) == 'text', pg.evaluate(CARD))
    check(t + 'back to the street before', back(pg) and pg.evaluate(CARD) == 'דיזנגוף', pg.evaluate(CARD))
    check(t + 'back to the map of the city', back(pg) and pg.evaluate(CARD) == '' and pg.evaluate(AT) == '', [pg.evaluate(CARD), pg.evaluate(AT)])
    street(pg, 'דיזנגוף'); press(pg, '.mn [data-v=street]'); waits(pg, LIVE, 60000); press(pg, '.m3-x'); pg.wait_for_timeout(1200); check(t + '× in the street closes it all', not pg.evaluate(ON) and pg.evaluate(CARD) == '' and pg.evaluate('location.port') == str(PORT), pg.evaluate(CARD))
    street(pg, 'שינקין'); press(pg, '.mn [data-v=street]'); waits(pg, LIVE, 60000); pg.evaluate("[...document.querySelectorAll('.m3-b')].find(b=>b.textContent==='הרחוב מלמעלה').click()"); pg.wait_for_timeout(700)
    check(t + 'the large drawing opens over the street', pg.evaluate("document.documentElement.classList.contains('mill-on')")); check(t + 'back closes the drawing alone', back(pg) and not pg.evaluate("document.documentElement.classList.contains('mill-on')") and pg.evaluate(ON)); check(t + 'and then the street', back(pg) and pg.evaluate(AT) == 'text' and not pg.evaluate(ON), pg.evaluate(AT))
    pg.evaluate("window.__T.HOW.open()"); pg.wait_for_timeout(500); check(t + 'the methods page opens', pg.evaluate("document.documentElement.classList.contains('how')")); check(t + 'and back closes it', back(pg) and not pg.evaluate("document.documentElement.classList.contains('how')") and pg.evaluate(CARD) == 'שינקין', pg.evaluate(CARD))
    check(t + 'no errors', not errs, errs[:3]); errs.clear()


def tour(pg, errs, t):
    home(pg); pg.evaluate('window.__T.GUIDE.start()'); pg.wait_for_timeout(700); step = "document.querySelectorAll('#guide .gd-p i.on').length"
    press(pg, '.gd-nx'); pg.wait_for_timeout(500); press(pg, '.gd-o'); pg.wait_for_timeout(300); press(pg, '.gd-nx'); pg.wait_for_timeout(500); n = pg.evaluate(step); check(t + 'three steps into the tour', n == 3, n)
    check(t + 'back is a step back', back(pg) and pg.evaluate(step) == 2, pg.evaluate(step)); press(pg, '.gd-pv'); pg.wait_for_timeout(700); check(t + "the tour's own button too", pg.evaluate(step) == 1, pg.evaluate(step))
    check(t + 'and from the first step to the map', back(pg) and not pg.evaluate("document.documentElement.classList.contains('tour')"))
    pg.evaluate('window.__T.GUIDE.start()'); pg.wait_for_timeout(500); press(pg, '.gd-nx'); pg.wait_for_timeout(400); press(pg, '.gd-x'); pg.wait_for_timeout(900); street(pg, 'דיזנגוף'); check(t + 'a street after the tour, back to the map', back(pg, 1200) and pg.evaluate(CARD) == '', pg.evaluate(CARD))
    check(t + 'no errors in the tour', not errs, errs[:3]); errs.clear()


def wide(pg, errs):
    t = 'wide: '
    home(pg); street(pg, 'דיזנגוף'); pg.evaluate("document.querySelector('.wk-open').click()"); waits(pg, LIVE, 60000); check(t + 'the street, and back to the map with the card', back(pg) and not pg.evaluate(ON) and pg.evaluate(CARD) == 'דיזנגוף', pg.evaluate(CARD))
    pg.evaluate("document.querySelector('.wk-open').click()"); waits(pg, LIVE, 60000); pg.keyboard.press('Escape'); pg.wait_for_timeout(900); check(t + 'Esc does the same', not pg.evaluate(ON) and pg.evaluate(CARD) == 'דיזנגוף')
    street(pg, 'שינקין'); check(t + 'back a card', back(pg) and pg.evaluate(CARD) == 'דיזנגוף', pg.evaluate(CARD)); check(t + 'back to the city', back(pg) and pg.evaluate(CARD) == '', pg.evaluate(CARD))
    check(t + 'no errors', not errs, errs[:3]); errs.clear()


srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '-d', D], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
        for mob in (True, False):
            pg = (b.new_context(viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True) if mob else b.new_context(viewport={'width': 1280, 'height': 860})).new_page(); errs = []
            pg.add_init_script("try{localStorage.setItem('atlas.door','1')}catch(e){}"); pg.on('pageerror', lambda e: errs.append(str(e)[:300]))
            (phone if mob else wide)(pg, errs); tour(pg, errs, 'phone: ' if mob else 'wide: ')
        b.close()
finally:
    srv.kill()
print(f'{ok} ok, {bad} bad'); sys.exit(1 if bad else 0)
