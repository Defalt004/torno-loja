import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCatalog, getProduct } from '@/lib/catalog';
import { ProductBuy } from '@/components/pdp/ProductBuy';
import { ProductCard } from '@/components/ProductCard';

export const revalidate = 60;
export const dynamicParams = true;
export async function generateStaticParams() { return []; } // gera sob demanda e guarda em cache (ISR)

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P): Promise<Metadata> {
  const { slug } = await params;
  const { product } = await getProduct(slug);
  if (!product) return {};
  const site = process.env.SITE_URL || 'http://localhost:3080';
  const img = product.images[0];
  return {
    title: product.name,
    description: `${product.description} ${product.category.name} feita no torno.`.slice(0, 160),
    alternates: { canonical: `/p/${product.slug}` },
    openGraph: { title: `${product.name} · TORNO`, images: img ? [{ url: `${site}/media/${img.key}-1200.webp`, width: 1200, height: 1200, alt: img.alt }] : [] },
  };
}

export default async function ProductPage({ params }: P) {
  const { slug } = await params;
  const { product, catalog } = await getProduct(slug);
  if (!product) notFound();
  const related = (await getCatalog()).products.filter((p) => p.category.slug === product.category.slug && p.slug !== product.slug).slice(0, 4);
  const site = process.env.SITE_URL || 'http://localhost:3080';
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    sku: product.variants[0]?.sku,
    brand: { '@type': 'Brand', name: 'TORNO' },
    image: product.images.slice(0, 4).map((i) => `${site}/media/${i.key}-1200.webp`),
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'BRL',
      lowPrice: (Math.min(...product.variants.map((v) => v.price_cents)) / 100).toFixed(2),
      highPrice: (Math.max(...product.variants.map((v) => v.price_cents)) / 100).toFixed(2),
      offerCount: product.variants.length,
      availability: product.in_stock ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
  };

  return (
    <>
      <div className="wrap pb-20 pt-8 md:pt-10">
        <nav aria-label="Navegação estrutural" className="mb-8 flex flex-wrap gap-2 text-[13px] text-muted">
          <Link href="/" className="link-draw">Início</Link><span aria-hidden="true">/</span>
          <Link href={`/loja/${product.category.slug}`} className="link-draw">{product.category.name}</Link><span aria-hidden="true">/</span>
          <span className="text-ink">{product.name}</span>
        </nav>
        <ProductBuy product={product} glazes={catalog.glazes} />
      </div>
      {related.length ? (
        <section className="border-t border-line bg-surface py-20" aria-labelledby="rel-titulo">
          <div className="wrap">
            <h2 id="rel-titulo" className="display mb-8 text-[clamp(40px,5vw,72px)]">Da mesma bancada</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => <ProductCard key={p.id} p={p} glazes={catalog.glazes} />)}
            </div>
          </div>
        </section>
      ) : null}
      {/* JSON-LD gerado no servidor a partir do catálogo, com "<" escapado: não executa nada. */}
      {/* nosemgrep: typescript.react.security.audit.react-dangerouslysetinnerhtml.react-dangerouslysetinnerhtml */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\u003c') }} />
    </>
  );
}
