// Renderiza as fotos de produto (masters PNG 2000px, fundo transparente) a partir do catálogo.
// Uso: npm run images:render  [-- --only=vaso-anfora] [--size=2000]
// Saída: media/masters/p/<slug>/<esmalte>-<a|b>.png  (fora do git; o site usa os AVIF/WebP gerados por encode-images)
import http from 'node:http';
import { readFile, mkdir, writeFile, access } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';
import { products, glazeByCode } from '../catalog/catalog.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, '').split('=')));
const SIZE = Number(args.size || 2000);
const ALLOWED = ['node_modules/three/', 'src/lib/', 'scripts/render/'];
const TYPES = { '.js': 'text/javascript', '.html': 'text/html', '.mjs': 'text/javascript' };

const server = http.createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname).slice(1);
  if (!ALLOWED.some((p) => path.startsWith(p)) || path.includes('..')) { res.writeHead(404).end(); return; }
  try {
    const body = await readFile(join(ROOT, path));
    res.writeHead(200, { 'content-type': TYPES[extname(path)] || 'application/octet-stream' }).end(body);
  } catch { res.writeHead(404).end(); }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const port = server.address().port;

const exe = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const browser = await chromium.launch({ executablePath: exe, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 800, height: 800 } });
page.on('pageerror', (e) => console.error('pageerror', e.message));
await page.goto(`http://127.0.0.1:${port}/scripts/render/index.html?size=${SIZE}`);
await page.waitForFunction(() => window.ready === true, null, { timeout: 60000 });

let done = 0, skipped = 0;
const list = args.only ? products.filter((p) => args.only.split(',').includes(p.slug)) : products;
const t0 = Date.now();
for (const p of list) {
  const shape = { ...p.shape, hollow: p.hollow };
  for (const g of p.glazes) {
    const glaze = glazeByCode[g];
    const kind = glaze.kind === 'ceramic' && p.material_kind !== 'ceramic' ? p.material_kind : glaze.kind;
    for (const view of ['a', 'b']) {
      const out = join(ROOT, 'media/masters/p', p.slug, `${g}-${view}.png`);
      if (!args.force) { try { await access(out); skipped++; continue; } catch {} }
      const url = await page.evaluate((spec) => window.renderPiece(spec), { shape, glaze, kind, view });
      await mkdir(join(ROOT, 'media/masters/p', p.slug), { recursive: true });
      await writeFile(out, Buffer.from(url.split(',')[1], 'base64'));
      done++;
      if (done % 10 === 0) console.log(`${done} renders, ${((Date.now() - t0) / done / 1000).toFixed(1)} s cada`);
    }
  }
}
console.log(`fim: ${done} novos, ${skipped} já existiam`);
await browser.close();
server.close();
