// Testes de lógica pura (sem navegador, sem banco): node --test "tests/*.test.mjs"
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { actsAt, revolveIndexCount } from '../src/lib/acts.js';
import { profileAt, sampleProfile, silhouettePath } from '../src/lib/profile.js';
import { brl, pixPrice, maxInstallments, installmentLine } from '../src/lib/money.ts';
import { signPayload, verifySignature } from '../src/lib/psp-signature.ts';
import { products, variantsOf } from '../catalog/catalog.mjs';

test('atos do hero: começo, meio e fim', () => {
  const a0 = actsAt(0), a1 = actsAt(1);
  assert.equal(a0.draw, 0); assert.equal(a0.revolve, 0); assert.equal(a0.caption, 0);
  assert.equal(a1.draw, 1); assert.equal(a1.revolve, 1); assert.equal(a1.glaze, 1); assert.equal(a1.settle, 1); assert.equal(a1.caption, 3);
});

test('atos do hero: monotônicos e imunes a valores estranhos', () => {
  let prev = actsAt(0);
  for (let i = 1; i <= 100; i++) {
    const s = actsAt(i / 100);
    for (const k of ['draw', 'revolve', 'glaze', 'settle']) assert.ok(s[k] >= prev[k] - 1e-9, `${k} recuou em ${i}`);
    prev = s;
  }
  assert.deepEqual(actsAt(-5), actsAt(0));
  assert.deepEqual(actsAt(7), actsAt(1));
  assert.deepEqual(actsAt(NaN), actsAt(0));
});

test('giro parcial da LatheGeometry conta triângulos inteiros', () => {
  assert.equal(revolveIndexCount(128, 40, 0), 0);
  assert.equal(revolveIndexCount(128, 40, 1), 128 * 39 * 6);
  assert.equal(revolveIndexCount(128, 40, 0.5) % 6, 0);
});

test('perfil do torno interpola entre os pontos', () => {
  const pts = [[0, 30], [0.5, 60], [1, 30]];
  assert.equal(profileAt(pts, 0), 30);
  assert.equal(profileAt(pts, 0.5), 60);
  assert.equal(profileAt(pts, 1), 30);
  const mid = profileAt(pts, 0.25);
  assert.ok(mid > 30 && mid < 60);
  assert.equal(sampleProfile({ profile: pts, height: 100 }, 10).length, 11);
  assert.match(silhouettePath({ profile: pts, height: 100 }), /^M[\d. L]+Z$/);
});

test('dinheiro em reais', () => {
  assert.equal(brl(28890), 'R$ 288,90');
  assert.equal(brl(123456789), 'R$ 1.234.567,89');
  assert.equal(pixPrice(10000), 9500);
  assert.equal(maxInstallments(2999), 1);
  assert.equal(maxInstallments(30000), 10);
  assert.equal(maxInstallments(9000), 3);
  assert.match(installmentLine(28890), /^9x de R\$ 32,10 sem juros$/);
});

test('webhook: assinatura válida passa', () => {
  const body = '{"id":"evt_1"}';
  const h = signPayload('segredo', body, 1000);
  assert.deepEqual(verifySignature('segredo', body, h, 1000), { ok: true });
});

test('webhook: corpo adulterado, segredo errado, replay antigo e cabeçalho torto falham', () => {
  const body = '{"amount_cents":100}';
  const h = signPayload('segredo', body, 1000);
  assert.equal(verifySignature('segredo', '{"amount_cents":1}', h, 1000).ok, false);
  assert.equal(verifySignature('outro', body, h, 1000).ok, false);
  assert.equal(verifySignature('segredo', body, h, 1000 + 301).ok, false);
  assert.equal(verifySignature('segredo', body, null, 1000).ok, false);
  assert.equal(verifySignature('segredo', body, 't=abc,v1=zz', 1000).ok, false);
  assert.equal(verifySignature('segredo', body, 'x'.repeat(400), 1000).ok, false);
});

test('catálogo: SKUs únicos, preços positivos e estoque não negativo', () => {
  const skus = new Set();
  for (const p of products) {
    for (const v of variantsOf(p)) {
      assert.ok(!skus.has(v.sku), `SKU repetido ${v.sku}`);
      skus.add(v.sku);
      assert.ok(v.price_cents >= 100);
      assert.ok(v.stock >= 0);
      assert.match(v.sku, /^[A-Z0-9-]{4,40}$/);
    }
  }
  assert.ok(skus.size > 300);
});
