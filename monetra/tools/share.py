"""Render app/opengraph-image.png from the running site's own fonts and logo: python tools/share.py http://localhost:3000"""
import sys, pathlib
from playwright.sync_api import sync_playwright
out = pathlib.Path(__file__).resolve().parents[1] / "app/opengraph-image.png"
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome"); g = b.new_page(viewport={"width": 1200, "height": 630}); g.goto(sys.argv[1] + "/help"); g.wait_for_timeout(1500)
    g.evaluate("""() => {
      const logo = document.querySelector('.nav-logo svg').outerHTML;
      const o = document.createElement('div'); document.documentElement.append(o); o.innerHTML = `<div style="position:fixed;inset:0;z-index:999;font-family:var(--host);height:630px;display:grid;grid-template-rows:1fr 1fr;font-weight:640;font-size:300px;letter-spacing:-.05em;line-height:1">
        <div class="cob" style="position:relative;overflow:hidden"><span style="position:absolute;left:44px;bottom:0;color:var(--mint)">Get</span><span style="position:absolute;right:56px;top:52px;width:250px;line-height:0">${logo}</span></div>
        <div class="mint" style="position:relative;overflow:hidden"><span style="position:absolute;left:44px;top:-18px;color:var(--cob)">even.</span></div></div>`;
    }""")
    g.wait_for_timeout(600); g.screenshot(path=str(out)); b.close()
