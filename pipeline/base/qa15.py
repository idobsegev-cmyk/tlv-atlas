import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":1440,"height":900});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
        await pg.goto("file:///home/claude/tlv/dist3/index.html");await pg.wait_for_function("window.__bootMs!==undefined",timeout=120000);await pg.wait_for_timeout(800)
        await pg.evaluate("__T.setMode('bus')");await pg.wait_for_timeout(1500);await pg.screenshot(path="b_bus.png")
        await pg.evaluate("__T.candCard(0)");await pg.wait_for_timeout(2200);await pg.screenshot(path="b_cand.png")
        await pg.evaluate("document.getElementById('find').scrollIntoView()");await pg.wait_for_timeout(600);await pg.screenshot(path="b_find.png")
        print("errs",errs)
        await b.close()
asyncio.run(main())
