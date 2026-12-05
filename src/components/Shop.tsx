import Link from 'next/link';
import { Suspense } from 'react';
import { getCatalog, filterProducts, PRICE_BANDS, type Filters } from '@/lib/catalog';
import { ProductCard } from './ProductCard';
import { SortSelect } from './SortSelect';
import { SplitText } from './bits/SplitText';

const PER_PAGE = 24;
const clean = (v: unknown) => (typeof v === 'string' && /^[a-z0-9-]{1,30}$/.test(v) ? v : undefined);

export async function Shop({ categoria, search }: { categoria?: string; search: Record<string, string | string[] | undefined> }) {
  const { products, categories, glazes } = await getCatalog();
  const cat = categories.find((c) => c.slug === categoria);
  const f: Filters = {
    categoria: cat?.slug,
    esmalte: clean(search.esmalte),
    preco: clean(search.preco),
    disponivel: search.disponivel === '1' ? '1' : undefined,
    ordem: clean(search.ordem),
    q: typeof search.q === 'string' ? search.q.slice(0, 60) : undefined,
  };
  const all = filterProducts(products, f);
  const pages = Math.max(1, Math.ceil(all.length / PER_PAGE));
  const page = Math.min(pages, Math.max(1, Number(search.pagina) || 1));
  const list = all.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const base = cat ? `/loja/${cat.slug}` : '/loja';
  const usedGlazes = [...new Set(products.filter((p) => !cat || p.category.slug === cat.slug).flatMap((p) => p.glaze_codes))];

  const href = (patch: Record<string, string | undefined>) => {
    const q = new URLSearchParams();
    const merged = { esmalte: f.esmalte, preco: f.preco, disponivel: f.disponivel, ordem: f.ordem, q: f.q, ...patch };
    for (const [k, v] of Object.entries(merged)) if (v) q.set(k, v);
    const s = q.toString();
    return s ? `${base}?${s}` : base;
  };
  const anyFilter = f.esmalte || f.preco || f.disponivel || f.q;

  return (
    <>
      <section className="wrap pb-6 pt-12 md:pt-16" aria-labelledby="plp-titulo">
        <nav aria-label="Navegação estrutural" className="mb-6 flex gap-2 text-[13px] text-muted">
          <Link href="/" className="link-draw">Início</Link><span aria-hidden="true">/</span>
          {cat ? <><Link href="/loja" className="link-draw">Loja</Link><span aria-hidden="true">/</span><span className="text-ink">{cat.name}</span></> : <span className="text-ink">Loja</span>}
        </nav>
        <span className="kicker">{cat ? cat.tagline : 'Todas as peças do ateliê'}</span>
        <SplitText as="h1" text={cat ? cat.name : 'Tudo começa\nnum perfil'} className="display mt-3 text-[clamp(56px,9vw,132px)]" />
        <span id="plp-titulo" className="sr-only">{cat ? cat.name : 'Loja'}</span>
        <nav aria-label="Categorias" className="mt-8 flex flex-wrap gap-2">
          <Link href="/loja" className={`btn min-h-[40px] px-4 text-[14px] ${!cat ? 'btn-ghost border-clay-light' : 'btn-ghost'}`} aria-current={!cat ? 'page' : undefined}>Tudo</Link>
          {categories.map((c) => (
            <Link key={c.slug} href={`/loja/${c.slug}`} className={`btn btn-ghost min-h-[40px] px-4 text-[14px] ${cat?.slug === c.slug ? 'border-clay-light' : ''}`} aria-current={cat?.slug === c.slug ? 'page' : undefined}>{c.name}</Link>
          ))}
        </nav>
      </section>

      <section className="wrap grid gap-8 pb-24 lg:grid-cols-[220px_1fr]" aria-label="Peças">
        <aside className="flex flex-col gap-7 lg:sticky lg:top-24 lg:self-start" aria-label="Filtros">
          <form action={base} className="flex gap-2" role="search">
            <label className="sr-only" htmlFor="busca">Buscar peça</label>
            <input id="busca" name="q" defaultValue={f.q} placeholder="Buscar peça" className="input h-11" maxLength={60} />
            <button className="btn btn-ghost min-h-[44px] px-3" aria-label="Buscar">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
            </button>
          </form>
          <div className="flex flex-col gap-3">
            <span className="label">Acabamento</span>
            <div className="flex flex-wrap gap-2">
              {usedGlazes.map((code) => {
                const g = glazes[code];
                const on = f.esmalte === code;
                return (
                  <Link key={code} href={href({ esmalte: on ? undefined : code, pagina: undefined })} aria-pressed={on} aria-label={`${g.name}${on ? ' (ativo)' : ''}`} title={g.name}
                    className="h-11 w-11 rounded-full border-2 border-bg transition-transform hover:-translate-y-0.5" style={{ background: g.light, boxShadow: on ? '0 0 0 2px #e08a5f' : '0 0 0 1px rgba(240,230,218,.3)' }} />
                );
              })}
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="label mb-2">Preço</span>
            {PRICE_BANDS.map((b) => (
              <Link key={b.id} href={href({ preco: f.preco === b.id ? undefined : b.id })} aria-pressed={f.preco === b.id}
                className={`flex min-h-[40px] items-center gap-3 text-[14px] ${f.preco === b.id ? 'text-ink' : 'text-ink-2 hover:text-ink'}`}>
                <span className={`h-4 w-4 rounded-[3px] border ${f.preco === b.id ? 'border-clay-light bg-clay' : 'border-line-strong'}`} aria-hidden="true" />
                {b.label}
              </Link>
            ))}
          </div>
          <Link href={href({ disponivel: f.disponivel ? undefined : '1' })} aria-pressed={!!f.disponivel} className="flex min-h-[40px] items-center gap-3 text-[14px] text-ink-2 hover:text-ink">
            <span className={`h-4 w-4 rounded-[3px] border ${f.disponivel ? 'border-clay-light bg-clay' : 'border-line-strong'}`} aria-hidden="true" />
            Só peças em estoque
          </Link>
          {anyFilter ? <Link href={base} className="link-draw w-fit text-[14px] text-clay-light">Limpar filtros</Link> : null}
        </aside>

        <div className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-3 text-[14px] text-muted">
            <span role="status" className="num">{all.length} {all.length === 1 ? 'peça' : 'peças'}</span>
            <Suspense fallback={null}><SortSelect /></Suspense>
          </div>
          {list.length ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {list.map((p, i) => <ProductCard key={p.id} p={p} glazes={glazes} priority={i < 3} sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw" />)}
            </div>
          ) : (
            <div className="flex flex-col items-start gap-4 py-16">
              <p className="voice text-[26px] text-ink-2">Nenhuma peça com esses filtros.</p>
              <Link href={base} className="btn btn-ghost">Limpar filtros</Link>
            </div>
          )}
          {pages > 1 ? (
            <nav aria-label="Paginação" className="flex gap-2">
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <Link key={n} href={`${href({})}${href({}).includes('?') ? '&' : '?'}pagina=${n}`} aria-current={n === page ? 'page' : undefined}
                  className={`btn btn-ghost min-h-[44px] min-w-[44px] px-0 ${n === page ? 'border-clay-light' : ''}`}>{n}</Link>
              ))}
            </nav>
          ) : null}
        </div>
      </section>
    </>
  );
}
