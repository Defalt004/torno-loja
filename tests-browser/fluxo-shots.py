"""Capturas do fluxo de compra (gaveta, checkout, pedido) em 390 px: python -P tests-browser/fluxo-shots.py <base> <saida>"""
import sys, os
from urllib.parse import urlparse
from pathlib import Path
from playwright.sync_api import sync_playwright
base, out = sys.argv[1], sys.argv[2]; os.makedirs(out, exist_ok=True)
ENV = dict(l.split('=', 1) for l in Path('.env.local').read_text(encoding='utf-8').splitlines() if '=' in l and not l.startswith('#'))
with sync_playwright() as p:
    b = p.chromium.launch(args=['--use-angle=swiftshader', '--enable-unsafe-swiftshader'])
    for w, h in [(390, 844), (1440, 900)]:
        c = b.new_context(viewport={'width': w, 'height': h}, has_touch=w < 500); pg = c.new_page()
        pg.goto(base + '/entrar?next=/conta'); pg.fill('#email', ENV['SEED_CUSTOMER_EMAIL']); pg.fill('#password', ENV['SEED_CUSTOMER_PASSWORD']); pg.click('[data-testid=enviar-auth]')
        pg.wait_for_url(lambda u: urlparse(u).path == '/conta')
        pg.goto(base + '/p/vaso-gota', wait_until='networkidle'); pg.wait_for_timeout(1500)
        pg.screenshot(path=f'{out}/pdp-{w}.png')
        pg.click('[data-testid=adicionar]'); pg.wait_for_timeout(1500); pg.screenshot(path=f'{out}/gaveta-{w}.png')
        pg.click('[data-testid=ir-checkout]'); pg.wait_for_url(lambda u: urlparse(u).path == '/checkout'); pg.wait_for_timeout(1500)
        pg.screenshot(path=f'{out}/checkout-{w}.png', full_page=True)
        for k, v in {'cep': '30140-071', 'street': 'Rua da Bahia', 'number': '1000', 'district': 'Centro', 'city': 'Belo Horizonte'}.items(): pg.fill(f'#{k}', v)
        pg.check('[data-testid=pagar-card]'); pg.wait_for_timeout(1200)
        pg.click('[data-testid=confirmar-pedido]'); pg.wait_for_url(lambda u: '/pedido/' in u); pg.wait_for_timeout(1000)
        pg.screenshot(path=f'{out}/pedido-{w}.png', full_page=True)
        if w < 500:
            pg.goto(base + '/loja'); pg.click('button[aria-controls=menu-movel]'); pg.wait_for_timeout(700); pg.screenshot(path=f'{out}/menu-{w}.png')
        c.close()
    b.close()
