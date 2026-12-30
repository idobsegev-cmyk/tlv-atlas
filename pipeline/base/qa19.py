import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":1440,"height":1000});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)));pg.on("console",lambda m: errs.append(m.text) if m.type=="error" else None)
        await pg.goto("file:///home/claude/tlv/dist3/index.html");await pg.wait_for_function("window.__bootMs!==undefined",timeout=120000);await pg.wait_for_timeout(500)
        i=await pg.evaluate("__T.ROADS.findIndex(r=>r.name.includes(\"ז'בוטינסקי\"))");await pg.evaluate(f"__T.openRoad({i})");await pg.wait_for_timeout(1500)
        for k in ['need','front','shade','bus','rail','bike','calm','park']:
            await pg.click(f"#card .cr.click[data-ck={k}]");await pg.wait_for_timeout(700)
            await pg.screenshot(path=f"c_{k}.png")
        # toggle off
        await pg.click("#card .cr.click[data-ck=park]");await pg.wait_for_timeout(300);print("off",await pg.evaluate("__T.S.cfocus===null"))
        print("errs",errs)
        await b.close()
asyncio.run(main())
