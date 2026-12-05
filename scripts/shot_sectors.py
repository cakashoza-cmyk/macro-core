import sys, asyncio
from playwright.async_api import async_playwright
base = sys.argv[1]; out = sys.argv[2]; tag = sys.argv[3] if len(sys.argv) > 3 else ""
async def main():
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        errs = []
        for name, vp, mob in (("desktop", {"width": 1366, "height": 900}, False), ("mobile", {"width": 390, "height": 844}, True)):
            for theme, lang in (("light", "en"), ("dark", "en"), ("light", "gu")):
                for frag in ("", "#sectors", "#sector-textiles"):
                    ctx = await br.new_context(viewport=vp, is_mobile=mob, device_scale_factor=2 if mob else 1, color_scheme=theme)
                    await ctx.add_init_script(f"localStorage.setItem('mc-theme','{theme}');localStorage.setItem('mc-lang','{lang}')")
                    pg = await ctx.new_page()
                    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
                    pg.on("pageerror", lambda e: errs.append(str(e)))
                    await pg.goto(base + frag, wait_until="networkidle"); await pg.wait_for_timeout(1200)
                    v = frag.strip("#") or "global"
                    if frag: await pg.screenshot(path=f"{out}/{tag}{v}-{name}-{theme}-{lang}.png", full_page=True)
                    await ctx.close()
        print("errors:", errs)
        await br.close()
asyncio.run(main())
