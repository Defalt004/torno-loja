import Link from 'next/link';
import { getCatalog, imageBase } from '@/lib/catalog';
import { brl, pixPrice } from '@/lib/money';
import { ProductCard } from '@/components/ProductCard';
import { Picture } from '@/components/Picture';
import { TornoHero } from '@/components/home/TornoHero';

export const revalidate = 60;

export default async function Home() {
  const { products, categories, glazes } = await getCatalog();
  const hero = products.find((p) => p.slug === 'vaso-anfora') ?? products[0];
  const heroGlaze = glazes['celadon'] ?? glazes[hero.glaze_codes[0]];
  const heroImg = hero.images.find((i) => i.glaze_code === 'celadon' && i.key.endsWith('-a')) ?? hero.images[0];
  const featured = [...products.filter((p) => p.featured), ...products.filter((p) => !p.featured && p.in_stock)].slice(0, 8);

  return (
    <>
      <TornoHero
        shape={hero.shape}
        glaze={heroGlaze}
        product={{ slug: hero.slug, name: hero.name, price: brl(hero.min_price_cents), pix: brl(pixPrice(hero.min_price_cents)), image: imageBase(heroImg.key), alt: heroImg.alt }}
      />

      <section className="wrap py-20 md:py-28" aria-labelledby="cat-titulo">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 id="cat-titulo" className="display text-[clamp(44px,6vw,84px)]">Cinco ofícios,<br />uma bancada</h2>
          <Link href="/loja" className="btn btn-ghost">Ver todas as peças</Link>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((c) => {
            const p = products.find((x) => x.category.slug === c.slug && x.featured) ?? products.find((x) => x.category.slug === c.slug);
            const img = p?.images[0];
            return (
              <li key={c.slug}>
                <Link href={`/loja/${c.slug}`} className="card group flex h-full flex-col overflow-hidden rounded-[4px] border border-line bg-surface">
                  <div className="stage aspect-[4/5] overflow-hidden">
                    {img ? <div className="shot h-full w-full"><Picture base={imageBase(img.key)} alt="" sizes="(min-width: 1024px) 20vw, 50vw" className="h-full w-full object-contain" /></div> : null}
                  </div>
                  <div className="flex flex-col gap-1 border-t border-line/70 p-4">
                    <span className="display text-[28px] leading-none">{c.name}</span>
                    <span className="text-[13px] text-muted">{c.tagline}</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="border-y border-line bg-surface py-20 md:py-28" aria-labelledby="dest-titulo">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 id="dest-titulo" className="display text-[clamp(44px,6vw,84px)]">As mais pedidas<br />da fornada</h2>
            <p className="voice max-w-[32ch] text-[22px] text-ink-2">Passe o mouse para ver a peça de cima.</p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => <ProductCard key={p.id} p={p} glazes={glazes} />)}
          </div>
        </div>
      </section>

      <section className="wrap py-20 md:py-28" aria-labelledby="cond-titulo">
        <h2 id="cond-titulo" className="display mb-10 text-[clamp(44px,6vw,84px)]">Como a peça<br />chega até você</h2>
        <ul className="grid gap-px overflow-hidden rounded-[4px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            ['Pix', '5% de desconto', 'O desconto aparece na sacola e é calculado de novo no fechamento.'],
            ['Cartão', 'Até 10x sem juros', 'Parcela mínima de R$ 30. Sem juros em nenhuma parcela.'],
            ['Frete', 'Grátis acima de R$ 399', 'Normal em 5 a 8 dias úteis, expressa em 2 a 3 ou retirada no ateliê.'],
            ['Quebrou?', 'A gente repõe', 'Mande uma foto em até 7 dias após a entrega e enviamos outra peça.'],
          ].map(([k, t, d]) => (
            <li key={k} className="flex flex-col gap-3 bg-bg p-7">
              <span className="kicker">{k}</span>
              <span className="display text-[32px] leading-none">{t}</span>
              <span className="text-[14px] text-ink-2">{d}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-line" aria-labelledby="fim-titulo">
        <div className="wrap grid items-center gap-10 py-20 md:grid-cols-2 md:py-28">
          <div className="flex flex-col gap-6">
            <h2 id="fim-titulo" className="display text-[clamp(52px,7vw,104px)]">Escolha pela<br />forma</h2>
            <p className="voice max-w-[30ch] text-[24px] text-ink-2">Trinta e cinco peças, cinco esmaltes, três tamanhos. Nenhuma sai igual do forno.</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/loja" className="btn btn-clay">Ver a loja</Link>
              <Link href="/loja/ceramica" className="btn btn-ghost">Começar pelos vasos</Link>
            </div>
          </div>
          <div className="stage aspect-square overflow-hidden rounded-[4px] border border-line">
            {(() => {
              const p = products.find((x) => x.slug === 'vaso-bojo') ?? products[0];
              const img = p.images.find((i) => i.key.endsWith('-a'))!;
              return <Picture base={imageBase(img.key)} alt={img.alt} sizes="(min-width: 768px) 50vw, 100vw" className="h-full w-full object-contain" />;
            })()}
          </div>
        </div>
      </section>
    </>
  );
}
