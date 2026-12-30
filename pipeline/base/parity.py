"""Parity check: render a fixed set of states from a built single-file atlas and save screenshots.
usage: python3 scripts/parity.py <html> <outdir>"""
import asyncio, sys, json
from playwright.async_api import async_playwright
HTML, OUT = sys.argv[1], sys.argv[2]
STATES = [
 ("default", None, None),
 ("hood", "__T.selectHood(__T.HOODS.findIndex(h=>h.name.includes('פלורנטין')),true)", None),
 ("street", "__T.openRoad(__T.ROADS.findIndex(r=>r.name.includes(\"ז'בוטינסקי\")))", None),
 ("street_chart", "__T.openRoad(__T.ROADS.findIndex(r=>r.name.includes('דיזנגוף')))", "#drawer .seg2 button[data-v=chart]"),
 ("small_street", "__T.openStreet(__T.ES[23405],23405)", None),
 ("focus_front", "__T.S.lens='walk';__T.openRoad(__T.ROADS.findIndex(r=>r.name.includes(\"ז'בוטינסקי\")))", "#card .cr.click[data-ck=front]"),
 ("station", "__T.stationCard(3)", None),
 ("dest", "__T.destCard(0)", None),
 ("bus", "__T.setMode('bus')", None),
 ("cand", "__T.setMode('bus');__T.candCard(0)", None),
]
async def run():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox", "--font-render-hinting=none"])
        errs = {}
        for vp, suffix in (({"width": 1440, "height": 900}, ""), ({"width": 390, "height": 844}, "_m")):
            for name, js, click in STATES:
                if suffix and name not in ("default", "street", "station"): continue
                pg = await b.new_page(viewport=vp, device_scale_factor=1); e = []
                pg.on("pageerror", lambda x: e.append(str(x))); pg.on("console", lambda m: e.append(m.text) if m.type == "error" else None)
                await pg.goto("file://" + HTML); await pg.wait_for_function("window.__bootMs!==undefined", timeout=120000)
                await pg.add_style_tag(content="*{transition:none!important;animation:none!important;caret-color:transparent!important}")
                await pg.wait_for_timeout(700)
                if js: await pg.evaluate(js); await pg.wait_for_timeout(1600)
                if click: await pg.click(click); await pg.wait_for_timeout(900)
                await pg.mouse.move(1, 1); await pg.wait_for_timeout(400)
                await pg.screenshot(path=f"{OUT}/{name}{suffix}.png", full_page=False)
                errs[name + suffix] = e; await pg.close()
        await b.close()
        json.dump(errs, open(f"{OUT}/errors.json", "w"), ensure_ascii=False, indent=1)
        print("errors:", {k: v for k, v in errs.items() if v} or "none")
asyncio.run(run())
