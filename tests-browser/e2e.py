"""Teste de ponta a ponta e de ataque contra um servidor rodando.
Uso: python -P tests-browser/e2e.py http://127.0.0.1:3000   (lê contas de teste e segredo do PSP de .env.local)
"""
import sys, json, time, uuid, hmac, hashlib, re
from urllib.parse import urlparse
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

BASE = sys.argv[1].rstrip('/')
ENV = dict(l.split('=', 1) for l in Path('.env.local').read_text(encoding='utf-8').splitlines() if '=' in l and not l.startswith('#'))
ARGS = ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']
results = []

def check(name, cond, extra=''):
    results.append((name, bool(cond)))
    print(('PASSOU ' if cond else 'FALHOU ') + name + (f'  [{extra}]' if extra and not cond else ''))

def sign(body: str, secret: str):
    t = int(time.time())
    v1 = hmac.new(secret.encode(), f'{t}.{body}'.encode(), hashlib.sha256).hexdigest()
    return f't={t},v1={v1}'

def login(page, email, password, nxt='/conta'):
    page.goto(f'{BASE}/entrar?next={nxt}')
    page.fill('#email', email)
    page.fill('#password', password)
    page.click('[data-testid=enviar-auth]')
    page.wait_for_url(lambda u: urlparse(u).path == nxt, timeout=20000)

with sync_playwright() as p:
    b = p.chromium.launch(args=ARGS)

    # ------------------------------------------------------------ cabeçalhos de segurança
    api = p.request.new_context(base_url=BASE)
    r = api.get('/')
    h = r.headers
    check('home responde 200', r.status == 200)
    check('CSP na home', "frame-ancestors 'none'" in h.get('content-security-policy', ''))
    check('X-Frame-Options DENY', h.get('x-frame-options') == 'DENY')
    check('nosniff', h.get('x-content-type-options') == 'nosniff')
    check('sem X-Powered-By', 'x-powered-by' not in h)
    r = api.get('/entrar')
    check('CSP com nonce nas rotas com sessão', "'nonce-" in r.headers.get('content-security-policy', '') and 'strict-dynamic' in r.headers.get('content-security-policy', ''))
    check('rota com sessão não fica em cache', 'no-store' in r.headers.get('cache-control', ''))
    check('sem mapa de código público', api.get('/_next/static/chunks/main.js.map').status == 404)

    # ------------------------------------------------------------ ataques à API
    cat = api.get('/api/estoque/vaso-anfora').json()['stock']
    vid = next(k for k, v in cat.items() if v >= 3)
    q = api.post('/api/cotacao', data={'items': [{'variant_id': vid, 'quantity': 1}], 'shipping': 'normal', 'payment': 'pix', 'installments': 1})
    check('cotação válida', q.status == 200 and q.json()['subtotal_cents'] > 0)
    unit = q.json()['lines'][0]['unit_price_cents']
    r = api.post('/api/cotacao', data={'items': [{'variant_id': vid, 'quantity': 1, 'price_cents': 1}], 'shipping': 'normal', 'payment': 'pix', 'installments': 1})
    check('preço enviado pelo cliente é rejeitado (mass assignment)', r.status == 422)
    r = api.post('/api/cotacao', data={'items': [{'variant_id': vid, 'quantity': 99}], 'shipping': 'normal', 'payment': 'pix', 'installments': 1})
    check('quantidade absurda rejeitada', r.status == 422)
    r = api.post('/api/cotacao', data={'items': [{'variant_id': "' or 1=1 --", 'quantity': 1}], 'shipping': 'normal', 'payment': 'pix', 'installments': 1})
    check('injeção no id da variante rejeitada', r.status == 422)
    r = api.post('/api/checkout', data={}, headers={'origin': 'https://ataque.example'})
    check('checkout de outra origem bloqueado (CSRF)', r.status == 403)
    r = api.post('/api/checkout', data={}, headers={'origin': BASE})
    check('checkout sem login recusado', r.status == 401)
    r = api.post('/api/webhooks/psp', data='{"id":"evt_aaaaaaaaaa"}', headers={'content-type': 'application/json'})
    check('webhook sem assinatura recusado', r.status == 400)
    body = json.dumps({'id': 'evt_falsoaaaaaa', 'type': 'payment.approved', 'data': {'payment_id': 'pay_xxxxxxxxxxxx', 'amount_cents': 1, 'merchant_ref': str(uuid.uuid4())}, 'created': 1})
    r = api.post('/api/webhooks/psp', data=body, headers={'content-type': 'application/json', 'x-psp-signature': sign(body, 'segredo-errado')})
    check('webhook com segredo errado recusado', r.status == 400)
    r = api.post('/api/psp-sandbox/simular', data={'order_id': str(uuid.uuid4()), 'outcome': 'approved'}, headers={'origin': BASE})
    check('simulador do banco exige login', r.status == 401)

    # ------------------------------------------------------------ compra completa (cliente A, 1440)
    ctx = b.new_context(viewport={'width': 1440, 'height': 900})
    page = ctx.new_page()
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    login(page, ENV['SEED_CUSTOMER_EMAIL'], ENV['SEED_CUSTOMER_PASSWORD'])
    check('cliente entra na conta', '/conta' in page.url)
    page.goto(f'{BASE}/loja/ceramica')
    page.locator('[data-testid=card-produto]').first.click()
    page.wait_for_url(re.compile(r'/p/'))
    page.wait_for_selector('[data-testid=estoque]')
    page.wait_for_timeout(800)
    # escolhe um esmalte/tamanho com estoque (testes anteriores podem ter esgotado o padrão)
    for btn in page.locator('fieldset button[aria-pressed]').all():
        if not page.locator('[data-testid=adicionar]').is_disabled():
            break
        btn.click(); page.wait_for_timeout(150)
    page.click('[data-testid=adicionar]')
    expect(page.locator('[role=dialog][data-open=true]')).to_be_visible()
    expect(page.locator('[data-testid=item-sacola]')).to_have_count(1)
    page.wait_for_function('() => !document.querySelector("[data-testid=ir-checkout]").getAttribute("aria-disabled") || document.querySelector("[data-testid=ir-checkout]").getAttribute("aria-disabled") === "false"', timeout=15000)
    page.click('[data-testid=ir-checkout]')
    page.wait_for_url(lambda u: urlparse(u).path == '/checkout')
    for k, v in {'cep': '30140-071', 'street': 'Rua da Bahia', 'number': '1000', 'district': 'Centro', 'city': 'Belo Horizonte'}.items():
        page.fill(f'#{k}', v)
    page.wait_for_function('() => !document.querySelector("[data-testid=confirmar-pedido]").disabled', timeout=15000)
    page.click('[data-testid=confirmar-pedido]')
    page.wait_for_url(re.compile(r'/pedido/[0-9a-f-]{36}$'), timeout=20000)
    order_url = page.url
    order_id = order_url.rsplit('/', 1)[1]
    check('pedido criado e aguardando pagamento', page.locator('[data-testid=status-pedido]').get_attribute('data-status') == 'pending_payment')
    check('Pix de teste aparece', page.locator('[data-testid=pagamento-pendente] svg').count() > 0)
    page.click('[data-testid=simular-aprovado]')
    page.wait_for_function('() => document.querySelector("[data-testid=status-pedido]")?.dataset.status === "paid"', timeout=30000)
    check('webhook assinado marca o pedido como pago', True)
    check('sem erros de console no fluxo de compra', not errors, '; '.join(errors[:3]))

    # idempotência pela API, com a sessão do cliente
    cookies = ctx.cookies()
    capi = p.request.new_context(base_url=BASE, extra_http_headers={'origin': BASE, 'cookie': '; '.join(f"{c['name']}={c['value']}" for c in cookies)})
    key = str(uuid.uuid4())
    payload = {'items': [{'variant_id': vid, 'quantity': 1}], 'shipping': 'normal', 'payment': 'pix', 'installments': 1,
               'address': {'name': 'Cliente A', 'cep': '30140071', 'street': 'Rua da Bahia', 'number': '10', 'complement': '', 'district': 'Centro', 'city': 'Belo Horizonte', 'state': 'MG'}, 'idempotency_key': key}
    r1 = capi.post('/api/checkout', data=payload); r2 = capi.post('/api/checkout', data=payload)
    check('mesma chave de idempotência = mesmo pedido', r1.ok and r2.ok and r1.json()['order_id'] == r2.json()['order_id'] and r2.json()['replayed'])
    o2 = r1.json()['order_id']
    payload2 = dict(payload, idempotency_key=str(uuid.uuid4()), address=dict(payload['address'], role='admin'))
    check('campo extra no endereço rejeitado', capi.post('/api/checkout', data=payload2).status == 422)
    payload3 = dict(payload, idempotency_key=str(uuid.uuid4()), total_cents=1)
    check('total enviado pelo cliente rejeitado', capi.post('/api/checkout', data=payload3).status == 422)

    # webhook forjado com valor menor (assinado com o segredo certo, simulando PSP comprometido) não libera
    pg2 = ctx.new_page(); pg2.goto(f'{BASE}/pedido/{o2}')
    tot_txt = pg2.locator('[data-testid=total-pedido]').inner_text()
    body = json.dumps({'id': 'evt_' + uuid.uuid4().hex[:16], 'type': 'payment.approved', 'data': {'payment_id': 'pay_naoexiste123', 'amount_cents': 100, 'merchant_ref': o2}, 'created': int(time.time())})
    r = api.post('/api/webhooks/psp', data=body, headers={'content-type': 'application/json', 'x-psp-signature': sign(body, ENV['PSP_WEBHOOK_SECRET'])})
    check('webhook de pagamento desconhecido não marca nada', r.ok and r.json()['outcome'] == 'unknown_payment')
    r = api.post('/api/webhooks/psp', data=body, headers={'content-type': 'application/json', 'x-psp-signature': sign(body, ENV['PSP_WEBHOOK_SECRET'])})
    check('evento repetido é ignorado', r.ok and r.json()['outcome'] == 'duplicate')

    # ------------------------------------------------------------ cliente B (IDOR) e acesso ao admin
    ctxb = b.new_context(viewport={'width': 390, 'height': 844}, has_touch=True)
    pb = ctxb.new_page()
    email_b = f'b-{uuid.uuid4().hex[:8]}@teste.example'
    pb.goto(f'{BASE}/criar-conta')
    pb.fill('#name', 'Cliente B'); pb.fill('#email', email_b); pb.fill('#password', 'B-' + uuid.uuid4().hex)
    pb.check('input[name=terms]')
    pb.click('[data-testid=enviar-auth]')
    pb.wait_for_url(lambda u: urlparse(u).path == '/conta', timeout=20000)
    check('cadastro de novo cliente', True)
    resp = pb.goto(order_url)
    check('cliente B não vê o pedido de A (IDOR)', resp.status == 404)
    r = pb.request.get(f'{BASE}/api/pedido/{order_id}')
    check('API de status não revela pedido de A', r.status == 404)
    resp = pb.goto(f'{BASE}/admin')
    check('cliente comum não acessa o painel', resp.status == 404)
    r = pb.request.post(f'{BASE}/api/psp-sandbox/simular', data={'order_id': o2, 'outcome': 'approved'}, headers={'origin': BASE})
    check('cliente B não paga pedido de A pelo simulador', r.status == 404)

    # ------------------------------------------------------------ admin
    ctxa = b.new_context(viewport={'width': 1440, 'height': 900})
    pa = ctxa.new_page()
    login(pa, ENV['SEED_ADMIN_EMAIL'], ENV['SEED_ADMIN_PASSWORD'], '/admin')
    check('admin abre o painel', pa.locator('text=Painel do ateliê').count() == 1)
    pa.goto(f'{BASE}/admin/pedidos?status=paid')
    btn = pa.locator('button:has-text("Marcar enviado")').first
    check('admin vê pedido pago com ação de envio', btn.count() == 1)
    btn.click(); pa.wait_for_load_state('networkidle')
    pa.goto(f'{BASE}/admin/pedidos?status=shipped')
    check('admin marca como enviado', pa.locator('td:has-text("Enviado")').count() >= 1)

    # ------------------------------------------------------------ movimento reduzido e níveis
    ctxr = b.new_context(viewport={'width': 1440, 'height': 900}, reduced_motion='reduce')
    pr = ctxr.new_page(); pr.goto(BASE + '/', wait_until='networkidle')
    check('movimento reduzido usa o hero estático', pr.locator('section[data-tier=estatico]').count() == 1)
    pr.goto(BASE + '/?tier=completo', wait_until='networkidle')
    pr.wait_for_function('() => document.querySelector("section[data-tier=completo]")?.dataset.ready === "true"', timeout=30000)
    check('hero 3D carrega no nível completo', True)

    # ------------------------------------------------------------ limite de requisições
    codes = [api.post('/api/cotacao', data={'items': [{'variant_id': vid, 'quantity': 1}]}).status for _ in range(125)]
    check('limite de requisições devolve 429', 429 in codes, str(sorted(set(codes))))

    b.close()

ok = sum(1 for _, c in results if c)
print(f'\n{ok}/{len(results)} verificações passaram')
sys.exit(0 if ok == len(results) else 1)
