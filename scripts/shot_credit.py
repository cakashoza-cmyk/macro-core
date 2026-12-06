import sys, asyncio, json
from pathlib import Path
from playwright.async_api import async_playwright
base = sys.argv[1]
out = Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)

async def main():
    errs = []
    async with async_playwright() as p:
        br = await p.chromium.launch(executable_path="/usr/bin/google-chrome")
        # Functional test: all tabs, EN/GU, light/dark, mobile/desktop; zero console errors
        cases = [
            ("desktop", {"width": 1366, "height": 900}, False, "light", "en", "#credit", "live-credit-desktop-light-en.png", False),
            ("desktop", {"width": 1366, "height": 900}, False, "dark", "en", "#cr-mmf_weaving", "live-credit-desktop-dark.png", True),
            ("desktop", {"width": 1366, "height": 900}, False, "dark", "gu", "#credit", "live-credit-desktop-dark-gu.png", False),
            ("mobile", {"width": 390, "height": 844}, True, "light", "en", "#credit", "live-credit-mobile-light.png", True),
            ("mobile", {"width": 390, "height": 844}, True, "light", "gu", "#credit", "live-credit-mobile-light-gu.png", False),
            ("mobile", {"width": 390, "height": 844}, True, "dark", "en", "#parity", "check-parity-mobile-dark.png", False),
            ("desktop", {"width": 1366, "height": 900}, False, "light", "en", "#sectors", "check-sectors-desktop-light.png", False),
            ("desktop", {"width": 1366, "height": 900}, False, "light", "en", "#", "check-global-desktop-light.png", False),
        ]
        for name, vp, mob, theme, lang, hash_, fname, required in cases:
            local = []
            ctx = await br.new_context(viewport=vp, is_mobile=mob, device_scale_factor=2 if mob else 1, color_scheme=theme)
            await ctx.add_init_script(f"localStorage.setItem('mc-theme','{theme}');localStorage.setItem('mc-lang','{lang}')")
            pg = await ctx.new_page()
            pg.on("console", lambda m: local.append(f"console.{m.type}: {m.text}") if m.type in ("error", "warning") else None)
            pg.on("pageerror", lambda e: local.append(f"pageerror: {e}"))
            url = base + ("" if hash_ in ("", "#") else hash_)
            if hash_ in ("", "#"):
                url = base.rstrip("/") + "/"
            await pg.goto(url, wait_until="networkidle")
            await pg.wait_for_timeout(2000)
            # evidence the right view is visible
            vis = await pg.evaluate("""() => ({
              g: !document.getElementById('view-global')?.hidden,
              s: !document.getElementById('view-sectors')?.hidden,
              p: !document.getElementById('view-parity')?.hidden,
              c: !document.getElementById('view-credit')?.hidden,
              tabc: document.getElementById('tab-credit')?.classList.contains('on'),
              title: document.querySelector('#view-credit h1')?.textContent || '',
              lang: document.documentElement.lang,
              theme: document.documentElement.dataset.theme,
              creditHtml: (document.getElementById('view-credit')?.innerText || '').slice(0, 180)
            })""")
            want_c = hash_.startswith("#credit") or hash_.startswith("#cr-")
            want_p = hash_.startswith("#parity")
            want_s = hash_.startswith("#sectors")
            want_g = hash_ in ("", "#")
            if want_c and not vis["c"]:
                local.append(f"view-credit not visible for {hash_}: {vis}")
            if want_p and not vis["p"]:
                local.append(f"view-parity not visible: {vis}")
            if want_s and not vis["s"]:
                local.append(f"view-sectors not visible: {vis}")
            if want_g and not vis["g"]:
                local.append(f"view-global not visible: {vis}")
            if want_c and vis["lang"] != lang:
                local.append(f"lang {vis['lang']} != {lang}")
            if want_c and vis["theme"] != theme:
                local.append(f"theme {vis['theme']} != {theme}")
            if want_c and "could not" in (vis["creditHtml"] or "").lower():
                local.append(f"credit failed to draw: {vis['creditHtml']}")
            await pg.screenshot(path=str(out / fname), full_page=True if not required else (fname.endswith("mobile-light.png")))
            # required shots: mobile light is full page overview; desktop dark industry is full page too actually
            # redo required as specified
            if required:
                await pg.screenshot(path=str(out / fname), full_page=True)
            print(fname, vis["title"][:80] if vis["title"] else vis, "errs", local)
            errs.extend([f"{fname}: {e}" for e in local if "console.error" in e or e.startswith("pageerror") or "not visible" in e or "could not" in e or e.startswith("lang") or e.startswith("theme")])
            # also keep warnings listed but not fatal unless error
            for e in local:
                if e.startswith("console.warning"):
                    print("  warn:", e[:200])
            await ctx.close()
        print("ERRORS:", json.dumps(errs, ensure_ascii=False, indent=2))
        await br.close()
        if errs:
            sys.exit(1)

asyncio.run(main())
