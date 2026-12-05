import 'server-only';
import { unstable_cache } from 'next/cache';
import { anonClient } from '@/lib/supabase/server';
import type { Catalog, Category, Glaze, Product } from '@/lib/types';

export const CATALOG_TAG = 'catalog';

// O catálogo inteiro (dezenas de produtos, centenas de variantes) cabe numa consulta e num cache.
// Revalida a cada 60 s ou quando o admin salva (revalidateTag/updateTag 'catalog').
// Estoque exato é conferido de novo no servidor na cotação e no pedido.
async function loadCatalog(): Promise<Catalog> {
  const sb = anonClient();
  const [cats, glz, prods] = await Promise.all([
    sb.from('categories').select('id, slug, name, tagline, position').order('position'),
    sb.from('glazes').select('code, name, light, dark'),
    sb.from('products')
      .select('id, slug, name, kicker, voice, description, material, care, shape, featured, created_at, category:categories(id, slug, name, tagline, position), variants:product_variants(id, sku, glaze_code, size_code, size_label, scale, price_cents, compare_at_cents, stock), images:product_images(key, alt, glaze_code, position)')
      .order('created_at'),
  ]);
  if (cats.error || glz.error || prods.error) throw new Error('falha ao carregar catálogo');
  const order = { P: 0, M: 1, G: 2, U: 3 } as const;
  const products: Product[] = (prods.data as unknown as Product[]).map((p) => {
    const variants = [...p.variants].sort((a, b) => a.glaze_code.localeCompare(b.glaze_code) || order[a.size_code] - order[b.size_code]);
    const glaze_codes = [...new Set(p.images.sort((a, b) => a.position - b.position).map((i) => i.glaze_code).filter(Boolean))] as string[];
    // vitrine variada: cada peça abre num esmalte diferente (determinístico pelo slug)
    const turn = [...p.slug].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % Math.max(1, glaze_codes.length);
    glaze_codes.push(...glaze_codes.splice(0, turn));
    const mid = variants.filter((v) => v.size_code === 'M' || v.size_code === 'U');
    return {
      ...p,
      variants,
      images: [...p.images].sort((a, b) => a.position - b.position),
      glaze_codes,
      min_price_cents: Math.min(...(mid.length ? mid : variants).map((v) => v.price_cents)),
      in_stock: variants.some((v) => v.stock > 0),
    };
  });
  return {
    categories: cats.data as Category[],
    glazes: Object.fromEntries((glz.data as Glaze[]).map((g) => [g.code, g])),
    products,
  };
}

export const getCatalog = unstable_cache(loadCatalog, ['catalog-v1'], { revalidate: 60, tags: [CATALOG_TAG] });

export async function getProduct(slug: string) {
  const c = await getCatalog();
  return { catalog: c, product: c.products.find((p) => p.slug === slug) ?? null };
}

export type SortKey = 'destaque' | 'menor-preco' | 'maior-preco' | 'novidades';
export type Filters = { categoria?: string; esmalte?: string; preco?: string; disponivel?: string; ordem?: string; q?: string };

export const PRICE_BANDS = [
  { id: 'ate-100', label: 'Até R$ 100', min: 0, max: 10000 },
  { id: '100-250', label: 'R$ 100 a R$ 250', min: 10000, max: 25000 },
  { id: '250-500', label: 'R$ 250 a R$ 500', min: 25000, max: 50000 },
  { id: 'acima-500', label: 'Acima de R$ 500', min: 50000, max: Infinity },
] as const;

export function filterProducts(products: Product[], f: Filters) {
  let list = products;
  if (f.categoria) list = list.filter((p) => p.category.slug === f.categoria);
  if (f.esmalte) list = list.filter((p) => p.glaze_codes.includes(f.esmalte!));
  const band = PRICE_BANDS.find((b) => b.id === f.preco);
  if (band) list = list.filter((p) => p.min_price_cents >= band.min && p.min_price_cents < band.max);
  if (f.disponivel === '1') list = list.filter((p) => p.in_stock);
  if (f.q) {
    const q = f.q.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').slice(0, 60);
    list = list.filter((p) => (p.name + ' ' + p.category.name + ' ' + p.kicker).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').includes(q));
  }
  const sort = (f.ordem ?? 'destaque') as SortKey;
  const sorted = [...list];
  if (sort === 'menor-preco') sorted.sort((a, b) => a.min_price_cents - b.min_price_cents);
  else if (sort === 'maior-preco') sorted.sort((a, b) => b.min_price_cents - a.min_price_cents);
  else if (sort === 'novidades') sorted.sort((a, b) => b.created_at.localeCompare(a.created_at));
  else sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
  return sorted;
}

/** Caminho base de uma imagem do produto (sem largura/extensão). */
export function imageBase(key: string) {
  return `/media/${key}`;
}
