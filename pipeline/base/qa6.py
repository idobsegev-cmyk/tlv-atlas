import asyncio, sys, json
from playwright.async_api import async_playwright
URL="file:///home/claude/tlv/dist3/index.html"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--disable-gpu"])
        pg=await b.new_page(viewport={"width":1440,"height":900})
        errs=[];pg.on("pageerror",lambda e:errs.append(str(e)));pg.on("console",lambda m:errs.append("console:"+m.text) if m.type=="error" else None)
        await pg.goto(URL);await pg.wait_for_function("window.__bootMs!==undefined",timeout=120000);await pg.wait_for_timeout(1500)
        print("boot",await pg.evaluate("window.__bootMs"),"errs",errs[:5])
        await pg.screenshot(path="v3_default.png")
        # neighbourhood zoom
        i=await pg.evaluate("__T.HOODS.findIndex(h=>h.name.includes('פלורנטין'))")
        await pg.evaluate(f"__T.selectHood({i},true)");await pg.wait_for_timeout(1800);await pg.screenshot(path="v3_hood.png")
        await pg.evaluate("__T.selectHood(-1)")
        # station card (Carlebach)
        j=await pg.evaluate("__T.P.rail_future.n.findIndex(n=>n.includes('קרליבך'))")
        await pg.evaluate(f"__T.setMode('rail');__T.flyTo(__T.P.rail_future.xy[2*{j}],__T.P.rail_future.xy[2*{j}+1],0.9);__T.stationCard({j})");await pg.wait_for_timeout(2000);await pg.screenshot(path="v3_station.png")
        print("errs",errs[:8])
        await b.close()
asyncio.run(main())
