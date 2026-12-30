import asyncio
from playwright.async_api import async_playwright
URL="file:///home/claude/tlv/dist3/index.html"
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":1440,"height":900})
        errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
        await pg.goto(URL);await pg.wait_for_function("window.__bootMs!==undefined",timeout=120000);await pg.wait_for_timeout(800)
        async def shot(js,name,wait=1600):
            await pg.evaluate(js);await pg.wait_for_timeout(wait);await pg.screenshot(path=name)
        await shot("__T.setMode('bus');__T.flyTo(180,1200,0.32);setTimeout(()=>{document.getElementById('t-speed')&&document.getElementById('t-speed').click()},600)","v3_bus.png",2500)
        await shot("__T.setMode('car');__T.flyTo(-300,-1800,0.45)","v3_car.png")
        await shot("__T.setMode('score');__T.flyTo(300,1500,1.1,10,0.55);__T.S.tilt=1;__T.bump()","v3_3d.png",2600)
        await pg.evaluate("__T.S.tilt=0;__T.V.tk=1;__T.bump()")
        k=await pg.evaluate("__T.DEST.findIndex(d=>d.n.includes('בלומפילד'))")
        await shot(f"__T.setMode('score');__T.destCard({k})","v3_dest.png",2200)
        await shot("__T.closeCard();__T.setMode('walk');document.querySelector('[data-acc=\"1\"]').click();__T.flyTo(400,1500,0.4)","v3_access.png")
        await shot("__T.setMode('score');__T.openRoad(__T.ROADS.findIndex(r=>r.name.includes('אבן גבירול')))","v3_road.png",2200)
        print("errs",errs[:6])
        m=await b.new_page(viewport={"width":412,"height":915},device_scale_factor=2,is_mobile=True,has_touch=True)
        m.on("pageerror",lambda e:errs.append("m:"+str(e)))
        await m.goto(URL);await m.wait_for_function("window.__bootMs!==undefined",timeout=120000);await m.wait_for_timeout(1000)
        await m.evaluate("document.getElementById('explorer').scrollIntoView()");await m.wait_for_timeout(500);await m.screenshot(path="v3_mobile.png")
        j=await m.evaluate("__T.P.rail_future.n.findIndex(n=>n.includes('אלנבי'))")
        await m.evaluate(f"__T.stationCard({j})");await m.wait_for_timeout(1500);await m.screenshot(path="v3_mobile_card.png")
        print("errs",errs[:6])
        await b.close()
asyncio.run(main())
