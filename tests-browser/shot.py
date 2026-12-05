"""Capturas rápidas: python -P tests-browser/shot.py <base_url> <saida> <caminho> [<caminho>...]
Gera <saida>/<nome>-1440.png e -390.png e lista erros de console."""
import sys, os, re
from playwright.sync_api import sync_playwright

base, out, paths = sys.argv[1], sys.argv[2], sys.argv[3:]
os.makedirs(out, exist_ok=True)
ARGS = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
with sync_playwright() as p:
    b = p.chromium.launch(args=ARGS)
    for w, h in [(1440, 900), (390, 844)]:
        ctx = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=1, has_touch=(w < 500))
        page = ctx.new_page()
        errs = []
        page.on('console', lambda m: errs.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: errs.append(str(e)))
        for path in paths:
            errs.clear()
            page.goto(base + path, wait_until='networkidle')
            page.wait_for_timeout(800)
            if '--full' in os.environ.get('SHOT', ''):
                hgt = page.evaluate('document.body.scrollHeight')
                for y in range(0, hgt, 600):
                    page.mouse.wheel(0, 600)
                    page.wait_for_timeout(60)
                page.evaluate('window.scrollTo(0,0)')
                page.wait_for_timeout(600)
            name = re.sub(r'[^a-z0-9]+', '-', path.split('?')[0].strip('/') or 'home')
            full = '--full' in os.environ.get('SHOT', '')
            page.screenshot(path=f'{out}/{name}-{w}.png', full_page=full)
            print(f'{w} {path}: {len(errs)} erros', *errs[:3], sep='\n  ')
        ctx.close()
    b.close()
