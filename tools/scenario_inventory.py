"""Every proposal the site makes, read from the site itself, for pipeline/scenario_v60.py.

The catalogue (cat-) and the corners (cn-) are made by the page's own triggers (web/src/160-fixes.js, 245-ideas.js), so the only way to hold the
same ids as the cards is to run the page: the lists (x-, b-, k-, nb-, nw-), the gateways (gw-), the ideas (id-), every corner, and the catalogue of
every street with a name. The city's announced plans (fut.json) are not proposals of the atlas and are not listed.

Writes pipeline/data/scenario_inventory.json. Needs a built dist/ and Chrome, as tools/station_walks.py:
    node tools/build.mjs && python3 tools/scenario_inventory.py
"""
import json, os, shutil, subprocess, sys, tempfile, time
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS = r"""(()=>{fixesFor(new Set());
  const bySid=new Map(ROADS.filter(r=>r.sid>=0).map(r=>[r.sid,r]));
  for(let sid=0;sid<SNAMES.length;sid++){if(!goodName(SNAMES[sid]))continue;const r=bySid.get(sid)||IDEA.rOf(sid);if(r&&r.edges&&r.edges.length)FIX.onStreet(r);}
  for(let i=0;i<IDEA.NC;i++)IDEA.corner(i);
  const plain=t=>{const d=document.createElement('div');d.innerHTML=mlText(t);return d.textContent.replace(/[\u2063\u2064]/g,'').replace(/\*\*/g,'').replace(/\s+/g,' ').trim();};
  const n=v=>typeof v==='number'||typeof v==='string'||typeof v==='boolean';
  return JSON.stringify(FIXES.map(f=>{const m=f.ed[f.ed.length>>1],sid=f.sid!=null?f.sid:m==null?-1:ES[m],W={};
    if(f.w)for(const k of ['ln','ow','len','bike','park','meas','prot','two','heavy','ped','x','gw','part','nw','k','L','q'])if(f.w[k]!=null&&n(f.w[k]))W[k]=f.w[k];
    const k=f.type==='crossing'&&f.w&&f.w.k&&f.w.k.ends?f.w.k:null;
    return{id:f.id,type:f.type,title:plain(f.title||WORDS.act(f)),what:plain(f.what),street:plain(f.street||(sid>=0&&goodName(SNAMES[sid])?protoDisp(sid):'')),
      x:Math.round(f.x),y:Math.round(f.y),ed:Array.from(f.ed),ops:f.ops||[],w:W,conf:f.conf||'estimate',
      xing:k?{std:k.std,gap:Math.max(...k.ends.map(e=>e.m))}:undefined};}));})()"""


def main():
    d = tempfile.mkdtemp(); shutil.copytree(os.path.join(ROOT, 'dist'), d, dirs_exist_ok=True)
    p = os.path.join(d, 'app.js'); s = open(p, encoding='utf8').read(); open(p, 'w', encoding='utf8').write(s.replace('window.__T={', 'window.__E=x=>eval(x);window.__T={', 1))
    port = 9635; srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '-d', d], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    try:
        with sync_playwright() as pw:
            b = pw.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox'])
            pg = b.new_page(viewport={'width': 1280, 'height': 800}); pg.set_default_timeout(600000)
            pg.goto(f'http://localhost:{port}/index.html'); pg.wait_for_function("document.querySelector('.loading.off')", timeout=120000)
            r = json.loads(pg.evaluate('q=>{window.__q=q;return __E("eval(window.__q)")}', JS)); b.close()
    finally:
        srv.kill(); shutil.rmtree(d, ignore_errors=True)
    r.sort(key=lambda o: o['id'])
    with open(os.path.join(ROOT, 'pipeline', 'data', 'scenario_inventory.json'), 'w', encoding='utf8') as f:
        f.write('[\n' + ',\n'.join(json.dumps(o, ensure_ascii=False, separators=(',', ':')) for o in r) + '\n]\n')
    print(len(r), 'proposals')


if __name__ == '__main__': main()
