// Gera supabase/seed.sql a partir de catalog/catalog.mjs (catálogo fictício).
// Rodar: npm run catalog:gen  (depois: npm run db:reset)
import { writeFileSync } from 'node:fs';
import { categories, glazes, shipping, products, variantsOf, glazeByCode } from '../catalog/catalog.mjs';

const q = (s) => (s === null || s === undefined ? 'null' : `'${String(s).replace(/'/g, "''")}'`);
const out = [];
out.push('-- GERADO por scripts/gen-seed-sql.mjs a partir de catalog/catalog.mjs. Não editar à mão.');
out.push('-- Catálogo, preços e estoques são fictícios.');
out.push('begin;');
for (const c of categories)
  out.push(`insert into public.categories (slug, name, tagline, position) values (${q(c.slug)}, ${q(c.name)}, ${q(c.tagline)}, ${c.position});`);
for (const g of glazes)
  out.push(`insert into public.glazes (code, name, light, dark) values (${q(g.code)}, ${q(g.name)}, ${q(g.light)}, ${q(g.dark)});`);
for (const s of shipping)
  out.push(`insert into public.shipping_methods (code, name, price_cents, free_over_cents, days_min, days_max, position) values (${q(s.code)}, ${q(s.name)}, ${s.price_cents}, ${s.free_over_cents ?? 'null'}, ${s.days_min}, ${s.days_max}, ${s.position});`);

for (const p of products) {
  const shape = JSON.stringify({ ...p.shape, hollow: p.hollow, material: p.material_kind });
  out.push(`insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values (${q(p.slug)}, ${q(p.name)}, (select id from public.categories where slug = ${q(p.category)}), ${q(p.kicker)}, ${q(p.voice)}, ${q(p.description)}, ${q(p.material)}, ${q(p.care)}, ${q(shape)}::jsonb, ${p.featured});`);
  for (const v of variantsOf(p)) {
    out.push(`insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = ${q(p.slug)}), ${q(v.sku)}, ${q(v.glaze)}, ${q(v.size)}, ${q(v.size_label)}, ${v.scale}, ${v.price_cents}, ${v.stock});`);
  }
  p.glazes.forEach((g, gi) => {
    const gname = glazeByCode[g].name.toLowerCase();
    out.push(`insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = ${q(p.slug)}), ${q(g)}, ${q(`p/${p.slug}/${g}-a`)}, ${q(`${p.name} em ${gname}, vista de três quartos`)}, ${gi * 10}),
  ((select id from public.products where slug = ${q(p.slug)}), ${q(g)}, ${q(`p/${p.slug}/${g}-b`)}, ${q(`${p.name} em ${gname}, vista de cima`)}, ${gi * 10 + 1});`);
  });
}
out.push('commit;');
writeFileSync(new URL('../supabase/seed.sql', import.meta.url), out.join('\n') + '\n');
console.log('seed.sql gerado:', products.length, 'produtos');
