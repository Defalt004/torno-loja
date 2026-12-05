"""Capturas do hero 'o torno' em vários pontos da rolagem: python -P tests-browser/hero.py <base> <saida> [largura]"""
import sys, os
from playwright.sync_api import sync_playwright
base, out = sys.argv[1], sys.argv[2]; w = int(sys.argv[3]) if len(sys.argv) > 3 else 1440
os.makedirs(out, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'])
    pg = b.new_page(viewport={'width': w, 'height': 900 if w > 500 else 844})
    pg.goto(base + '/?tier=completo', wait_until='networkidle')
    pg.wait_for_function('() => document.querySelector("section[data-tier=completo]")?.dataset.ready === "true"', timeout=60000)
    total = pg.evaluate('document.querySelector("section[data-tier]").offsetHeight - innerHeight')
    for k in [0, 0.15, 0.35, 0.6, 0.85, 1.0]:
        pg.evaluate(f'window.scrollTo(0, {int(total * k)})')
        pg.wait_for_timeout(1500)
        pg.screenshot(path=f'{out}/hero-{w}-{int(k*100):03d}.png')
    b.close()
