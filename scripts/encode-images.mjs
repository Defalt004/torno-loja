// Converte os masters PNG (2000px, fundo transparente) em AVIF e WebP responsivos.
// Saída: public/media/p/<slug>/<esmalte>-<a|b>-<largura>.<avif|webp>
// Larguras 400/800/1200 cobrem card (1x/2x) e PDP. O master fica fora do site.
import { readdir, mkdir, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { availableParallelism } from 'node:os';
import sharp from 'sharp';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SRC = join(ROOT, 'media/masters/p');
const OUT = join(ROOT, 'public/media/p');
export const WIDTHS = [400, 800, 1200];
sharp.concurrency(1);

const jobs = [];
for (const slug of await readdir(SRC)) {
  for (const file of await readdir(join(SRC, slug))) {
    if (file.endsWith('.png')) jobs.push({ slug, base: file.replace(/\.png$/, '') });
  }
}
await Promise.all(jobs.map((j) => mkdir(join(OUT, j.slug), { recursive: true })));

async function exists(f) { try { await stat(f); return true; } catch { return false; } }
let n = 0;
async function work(j) {
  const src = join(SRC, j.slug, j.base + '.png');
  for (const w of WIDTHS) {
    const avif = join(OUT, j.slug, `${j.base}-${w}.avif`);
    const webp = join(OUT, j.slug, `${j.base}-${w}.webp`);
    if (!(await exists(avif))) await sharp(src).resize(w, w).avif({ quality: 52, effort: 4 }).toFile(avif);
    if (!(await exists(webp))) await sharp(src).resize(w, w).webp({ quality: 80, alphaQuality: 90 }).toFile(webp);
  }
  if (++n % 25 === 0) console.log(n, '/', jobs.length);
}
const pool = Math.max(2, Math.min(6, availableParallelism() - 1));
const queue = [...jobs];
await Promise.all(Array.from({ length: pool }, async () => { while (queue.length) await work(queue.shift()); }));
console.log('fim:', jobs.length, 'imagens x', WIDTHS.length, 'larguras x 2 formatos');
