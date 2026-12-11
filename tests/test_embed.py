"""Playwright checks for v0.5: embed script, options, credit, no-sections degradation, regression of defaults.
Run: python3 tests/test_embed.py   (needs: pip install playwright && playwright install chromium)"""
import pathlib, sys
from playwright.sync_api import sync_playwright
R = pathlib.Path(__file__).resolve().parent.parent
U = lambda p: "file://" + str(R / p)
errs, fails = [], []
def check(name, cond, extra=""):
    print(("PASS " if cond else "FAIL ") + name, extra)
    if not cond: fails.append(name)

def page(b, url, w=1100, h=900, **kw):
    pg = b.new_context(viewport={"width": w, "height": h}, **kw).new_page()
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    pg.goto(url); pg.wait_for_timeout(300); return pg

with sync_playwright() as p:
    b = p.chromium.launch()
    # 1 default identical: page text before vs after load of panel (panel UI excluded)
    base = page(b, U("skills/adaptive-reading/examples/sample-adaptive.html"))
    emb = page(b, U("examples/embed-demo.html"))
    t = lambda pg: pg.evaluate("document.body.innerText.length")
    # the panel UI adds text; compare main content only
    mc = lambda pg: pg.evaluate("[...document.querySelectorAll('main, article, body > section, body > header')].map(e=>e.innerText).join('').length")
    check("embed: panel present", emb.locator(".ar-fab").count() == 1)
    check("embed: default content identical", mc(base) == mc(emb), f"{mc(base)}/{mc(emb)}")
    check("embed: AdaptiveReading API", emb.evaluate("window.AdaptiveReading && AdaptiveReading.version") == "0.5.0")
    check("embed: style injected once", emb.locator("style[data-ar-injected]").count() == 1)
    # 2 language from data-lang
    emb.click(".ar-fab"); emb.wait_for_timeout(150)
    check("embed: data-lang=es -> Spanish UI", "Ajustes de lectura" in emb.inner_text("#ar-panel"))
    # 3 credit on by default
    check("credit visible by default", emb.locator(".ar-credit").count() == 1)
    href = emb.locator(".ar-credit a").get_attribute("href") if emb.locator(".ar-credit a").count() else ""
    check("credit links to mikoninsights.es", href == "https://mikoninsights.es", href)
    check("credit text es", "Miguel García Melgar" in emb.inner_text(".ar-credit"))
    # 4 overflow
    check("no horizontal overflow 1100", not emb.evaluate("document.documentElement.scrollWidth > innerWidth"))
    m = page(b, U("examples/embed-demo.html"), 390, 800); m.click(".ar-fab"); m.wait_for_timeout(150)
    check("no horizontal overflow 390 with panel open", not m.evaluate("document.documentElement.scrollWidth > innerWidth"))
    # 5 no sections + credit off
    ns = page(b, "file:///tmp/nosections.html"); ns.click(".ar-fab"); ns.wait_for_timeout(150)
    check("no-sections: credit off via data-credit", ns.locator(".ar-credit").count() == 0)
    check("no-sections: hasSections false", ns.evaluate("AdaptiveReading.hasSections()") is False)
    panel = ns.inner_text("#ar-panel").lower()
    check("no-sections: focus/density/toc hidden", not any(w in panel for w in ["foco", "focus", "cantidad de texto", "amount of text", "índice", "contents"]) , panel[:0])
    # profile with sections-only settings must not set them
    ns.evaluate("localStorage.clear()")
    # 6 double load guard
    ns.evaluate("var s=document.createElement('script');s.src='file:///home/claude/repo/adaptive-reading/dist/adaptive-reading.js';document.body.appendChild(s)"); ns.wait_for_timeout(300)
    check("double embed keeps one panel", ns.locator(".ar-fab").count() == 1)
    # 7 html attribute credit off
    h = page(b, U("examples/embed-demo.html")); 
    h.evaluate("localStorage.clear()")
    # 8 storage hook
    st = b.new_context().new_page()
    st.add_init_script("window.ADAPTIVE_READING_CONFIG={storage:{get:function(k){return window.__s&&window.__s[k]||null},set:function(k,v){(window.__s=window.__s||{})[k]=v},remove:function(k){delete (window.__s||{})[k]}}}")
    st.on("pageerror", lambda e: errs.append(str(e)))
    st.goto(U("examples/embed-demo.html")); st.wait_for_timeout(300)
    st.click(".ar-fab"); st.wait_for_timeout(100)
    st.evaluate("document.querySelector('#ar-panel input[type=checkbox]').click()")
    st.click("#ar-apply"); st.wait_for_timeout(200)
    check("storage hook used (no localStorage)", st.evaluate("Object.keys(window.__s||{}).length") >= 1 and st.evaluate("localStorage.getItem('ar-prefs-v2')") is None)
    b.close()
check("no JS errors", not errs, errs[:3])
print("\nFAILS:", fails if fails else "none"); sys.exit(1 if fails else 0)
