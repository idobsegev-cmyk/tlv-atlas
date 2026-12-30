import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":1440,"height":900});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)));pg.on("console",lambda m: errs.append(m.text) if m.type=="error" else None)
        await pg.goto("file:///home/claude/tlv/dist3/index.html");await pg.wait_for_function("window.__bootMs!==undefined",timeout=120000);await pg.wait_for_timeout(600)
        for nm,f in [('לבנון','i_levanon'),('אבן גבירול','i_ibn'),('רוטשילד','i_roth')]:
            i=await pg.evaluate(f"__T.ROADS.findIndex(r=>r.name.includes('{nm}'))")
            if i<0: print('no',nm);continue
            await pg.evaluate(f"__T.openRoad({i})");await pg.wait_for_timeout(1500)
            await pg.click("#drawer .seg2 button[data-v=ill]");await pg.wait_for_timeout(400)
            el=await pg.query_selector("#drawer");await el.screenshot(path=f+".png")
        # a small street
        await pg.evaluate("__T.openStreet(__T.ES[23405],23405)");await pg.wait_for_timeout(1500)
        el=await pg.query_selector("#drawer");await el.screenshot(path="i_small.png")
        t0=await pg.evaluate("(()=>{const t=performance.now();const r=__T.ROADS[0];r._ill=null;__T.S.prof=r;return 0})()")
        print("errs",errs)
        await b.close()
asyncio.run(main())
