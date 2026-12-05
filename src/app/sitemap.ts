import type { MetadataRoute } from 'next';
import { getCatalog } from '@/lib/catalog';

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = process.env.SITE_URL || 'http://localhost:3080';
  const { categories, products } = await getCatalog();
  return [
    { url: `${site}/`, priority: 1 },
    { url: `${site}/loja`, priority: 0.9 },
    ...categories.map((c) => ({ url: `${site}/loja/${c.slug}`, priority: 0.8 })),
    ...products.map((p) => ({ url: `${site}/p/${p.slug}`, priority: 0.7 })),
    { url: `${site}/trocas`, priority: 0.3 },
    { url: `${site}/privacidade`, priority: 0.3 },
  ];
}
