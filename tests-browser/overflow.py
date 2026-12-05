"""Lista elementos que passam da largura da janela: python -P tests-browser/overflow.py <url> [largura]"""
import sys
from playwright.sync_api import sync_playwright
url = sys.argv[1]; w = int(sys.argv[2]) if len(sys.argv) > 2 else 390
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': w, 'height': 844})
    pg.goto(url, wait_until='networkidle')
    print('scrollWidth', pg.evaluate('document.documentElement.scrollWidth'))
    print(pg.evaluate('''(w) => [...document.querySelectorAll('body *')].filter(e => { const r = e.getBoundingClientRect(); return r.right > w + 1 && r.width > 0; })
      .slice(0, 12).map(e => e.tagName + '.' + (e.className && e.className.baseVal === undefined ? String(e.className).slice(0, 60) : '') + ' right=' + Math.round(e.getBoundingClientRect().right))''', w))
    b.close()
