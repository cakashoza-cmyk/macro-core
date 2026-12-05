import sys, asyncio
from playwright.async_api import async_playwright
base = sys.argv[1]; out = sys.argv[2]; tag = sys.argv[3] if len(sys.argv) > 3 else ""
async def main():
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        errs = []
        for name, vp, mob in (("desktop", {"width": 1366, "height": 900}, False), ("mobile", {"width": 390, "height": 844}, True)):
            for theme, lang in (("light", "en"), ("dark", "en"), ("light", "gu")):
                ctx = await br.new_context(viewport=vp, is_mobile=mob, device_scale_factor=2 if mob else 1, color_scheme=theme)
                await ctx.add_init_script(f"localStorage.setItem('mc-theme','{theme}');localStorage.setItem('mc-lang','{lang}')")
                pg = await ctx.new_page()
                pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
                pg.on("pageerror", lambda e: errs.append(str(e)))
                await pg.goto(base + "#parity", wait_until="networkidle"); await pg.wait_for_timeout(1500)
                await pg.screenshot(path=f"{out}/{tag}parity-{name}-{theme}-{lang}.png", full_page=True)
                if theme == "light" and lang == "en":
                    await pg.screenshot(path=f"{out}/{tag}parity-{name}-top.png", full_page=False)
                await ctx.close()
        print("errors:", errs)
        await br.close()
asyncio.run(main())
