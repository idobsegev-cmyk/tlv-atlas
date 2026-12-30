import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":1440,"height":900});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)));pg.on("console",lambda m: errs.append(m.text) if m.type=="error" else None)
        await pg.goto("file:///home/claude/tlv/dist3/index.html");await pg.wait_for_function("window.__bootMs!==undefined",timeout=120000);await pg.wait_for_timeout(800)
        # main road profile
        i=await pg.evaluate("__T.ROADS.findIndex(r=>r.name.includes('לבנון'))");await pg.evaluate(f"__T.openRoad({i})");await pg.wait_for_timeout(1800);await pg.screenshot(path="p_road.png")
        # small street via click simulation: pick a non-main street edge, then click it on screen
        r=await pg.evaluate("""(()=>{const T=__T;T.flyTo(1200,-1500,1.4,10);return 1})()""");await pg.wait_for_timeout(900)
        info=await pg.evaluate("""(()=>{const T=__T;const W=document.getElementById('cv').clientWidth,H=document.getElementById('cv').clientHeight;
          for(let py=200;py<H-300;py+=17)for(let px=200;px<W-200;px+=19){const x=T.V.cx+(px-W/2)/T.V.s,y=T.V.cy-(py-H/2)/(T.V.s*T.V.tk);const e=T.nearestEdgeAt(x,y,6);if(e>=0&&T.EROAD[e]<0){const nm=document&&1;return [px,py,e];}}return null;})()""")
        print("click",info)
        await pg.mouse.click(info[0]+ (await pg.evaluate("document.getElementById('cv').getBoundingClientRect().left")), info[1]+(await pg.evaluate("document.getElementById('cv').getBoundingClientRect().top")))
        await pg.wait_for_timeout(1800);print("ent",await pg.evaluate("JSON.stringify(__T.S.ent)"),await pg.evaluate("__T.PROF&&[__T.PROF.name,__T.PROF.len,__T.PROF.bins.length,__T.PROF.xs.length]"))
        await pg.screenshot(path="p_street.png")
        # card replacement: open station card while street open, then a dest
        await pg.evaluate("__T.stationCard(3)");await pg.wait_for_timeout(600);print("after station",await pg.evaluate("JSON.stringify(__T.S.ent)"),await pg.evaluate("!!__T.PROF"))
        # origin then click a destination
        await pg.evaluate("__T.setOrigin(0,0,'בדיקה')");await pg.wait_for_timeout(800)
        await pg.evaluate("__T.flyTo(0,0,0.5,10)");await pg.wait_for_timeout(900)
        d=await pg.evaluate("""(()=>{const T=__T,W=document.getElementById('cv').clientWidth,H=document.getElementById('cv').clientHeight;const P=T.PLACED;for(const i of P.dest){const o=T.DEST[i];return [W/2+(o.x-T.V.cx)*T.V.s,H/2-(o.y-T.V.cy)*T.V.s*T.V.tk,o.n];}return null;})()""")
        print("dest",d)
        if d:
            await pg.evaluate(f"__T.clickAt({d[0]},{d[1]})");await pg.wait_for_timeout(1500);print("after origin click",await pg.evaluate("JSON.stringify(__T.S.ent)"),await pg.evaluate("!!__T.S.origin"))
        # hood label click at district zoom
        await pg.evaluate("__T.closeCard();__T.flyTo(0,1500,0.2,10)");await pg.wait_for_timeout(1000)
        h=await pg.evaluate("""(()=>{const P=__T.PLACED;for(const[i,r] of P.hood)return [(r[0]+r[2])/2,(r[1]+r[3])/2,i];return null;})()""");print("hood",h)
        await pg.evaluate(f"__T.clickAt({h[0]},{h[1]})");await pg.wait_for_timeout(1200);print("selHood",await pg.evaluate("__T.S.selHood"))
        # hood area click at district zoom where no street
        await pg.screenshot(path="p_hood.png")
        print("errs",errs)
        await b.close()
asyncio.run(main())
