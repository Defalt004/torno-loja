import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCatalog } from '@/lib/catalog';
import { Shop } from '@/components/Shop';

type P = { params: Promise<{ categoria: string }>; searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { categoria } = await params;
  const { categories } = await getCatalog();
  const c = categories.find((x) => x.slug === categoria);
  return c ? { title: c.name, description: `${c.tagline}. Peças da TORNO feitas no torno, com Pix 5% off e até 10x sem juros.` } : {};
}

export default async function CategoriaPage({ params, searchParams }: P) {
  const { categoria } = await params;
  const { categories } = await getCatalog();
  if (!categories.some((c) => c.slug === categoria)) notFound();
  return <Shop categoria={categoria} search={await searchParams} />;
}
