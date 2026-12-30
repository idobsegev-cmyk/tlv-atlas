import asyncio
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox"])
        pg=await b.new_page(viewport={"width":1440,"height":1000});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)));pg.on("console",lambda m: errs.append(m.text) if m.type=="error" else None)
        await pg.goto("file:///home/claude/tlv/dist3/index.html");await pg.wait_for_function("window.__bootMs!==undefined",timeout=120000);await pg.wait_for_timeout(500)
        for nm,f in [("ז'בוטינסקי",'j_jab'),('רוטשילד','j_roth'),('לבנון','j_lev'),('דיזנגוף','j_diz')]:
            i=await pg.evaluate("__T.ROADS.findIndex(r=>r.name.includes(%r))"%nm)
            t=await pg.evaluate(f"(()=>{{const t=performance.now();__T.openRoad({i});return performance.now()-t}})()");await pg.wait_for_timeout(1500)
            print(nm,'ms',round(t),await pg.evaluate("__T.PROF._ill.squares.map(q=>q.name+':'+Math.round(q.R)+':'+q.side)"))
            el=await pg.query_selector("#drawer");await el.screenshot(path=f+".png")
        print("errs",errs)
        await b.close()
asyncio.run(main())
