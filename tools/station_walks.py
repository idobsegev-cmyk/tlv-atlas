"""Who walks to each station, and how much of the last 400 m is out of the trees' shade, by the atlas's own routing (WAYTO, web/src/230-way-to.js):
streets, bridges and paths, from every address to the station's own point. One routing for the station's card and for the lists of ideas.

Writes pipeline/station_walks.json, which pipeline/ideas_v41.py reads. Needs a built dist/ and Chrome:
    node tools/build.mjs && python3 tools/station_walks.py
"""
import json, os, shutil, subprocess, sys, tempfile, time
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
JS = """(()=>{const st=P.rail_future,out=[];for(let i=0;i<st.n.length;i++){
  const s=WAYTO.ofStation(i),G=WAYTO.graph('walk'),q=RANKS.ways(s.n,EW,800,false,G,{rev:1}),Z=N+G.n,ord=[],at=v=>v<N?[NXY[2*v],NXY[2*v+1]]:[G.X[v-N],G.Y[v-N]];
  for(let v=0;v<Z;v++)if(q.D[v]<1e9)ord.push(v);ord.sort((a,b)=>q.D[a]-q.D[b]);
  const len=new Float32Array(Z).fill(Infinity);len[s.n]=s.o||0;for(const v of ord){if(v===s.n)continue;const p=q.pn[v],e=q.pe[v],a=at(v),b=at(p);len[v]=len[p]+(e>=0?EW[e]:Math.hypot(a[0]-b[0],a[1]-b[1]));}
  const fl=new Float64Array(Z);let pop=0;for(let j=0;j<NA;j++){const n=ANODE[j];if(len[n]+AOFF[j]<=800){fl[n]+=APOP[j];pop+=APOP[j];}}
  let hot=0,tot=0;const ed=[];for(let z=ord.length-1;z>0;z--){const v=ord[z],p=q.pn[v],e=q.pe[v];if(p<0)continue;fl[p]+=fl[v];if(e<0||len[v]>400||!(fl[v]>0))continue;tot+=fl[v]*EW[e];if(SH[e]<20){hot+=fl[v]*EW[e];ed.push([fl[v],e]);}}
  const by=new Map();for(const[f,e]of ed)by.set(ES[e],(by.get(ES[e])||0)+f*EW[e]);
  out.push({n:st.n[i],l:st.l[i],x:st.xy[2*i],y:st.xy[2*i+1],pop:Math.round(pop),card:Math.round(WAYTO.access(i,'walk').pop),sun:tot?+(hot/tot).toFixed(4):null,
    ed:ed.filter(o=>o[0]>=.04*pop).sort((a,b)=>b[0]-a[0]||a[1]-b[1]).slice(0,60).map(o=>o[1]),st:[...by].sort((a,b)=>b[1]-a[1]).map(o=>o[0])});}
  return JSON.stringify(out);})()"""


def main():
    d = tempfile.mkdtemp(); shutil.copytree(os.path.join(ROOT, 'dist'), d, dirs_exist_ok=True)
    p = os.path.join(d, 'app.js'); s = open(p, encoding='utf8').read(); open(p, 'w', encoding='utf8').write(s.replace('window.__T={', 'window.__E=x=>eval(x);window.__T={', 1))
    port = 9634; srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '-d', d], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(1)
    try:
        with sync_playwright() as pw:
            b = pw.chromium.launch(executable_path=os.environ.get('CHROME', '/usr/bin/google-chrome'), args=['--no-sandbox'])
            pg = b.new_page(viewport={'width': 1280, 'height': 800}); pg.goto(f'http://localhost:{port}/index.html'); pg.wait_for_function("document.querySelector('.loading.off')", timeout=60000)
            r = json.loads(pg.evaluate('q=>{window.__q=q;return __E("eval(window.__q)")}', JS)); b.close()
    finally:
        srv.kill(); shutil.rmtree(d, ignore_errors=True)
    off = [o['n'] for o in r if o['pop'] != o['card']]
    if off: sys.exit('the count differs from the card at: ' + ', '.join(off))
    for o in r: o.pop('card')
    with open(os.path.join(ROOT, 'pipeline', 'station_walks.json'), 'w', encoding='utf8') as f:
        f.write('[\n' + ',\n'.join(json.dumps(o, ensure_ascii=False, separators=(',', ':')) for o in r) + '\n]\n')
    print(len(r), 'stations')


if __name__ == '__main__': main()
