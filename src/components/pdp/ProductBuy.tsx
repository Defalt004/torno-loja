'use client';
// Galeria + 3D + escolha de esmalte/tamanho + sacola. Preço mostrado vem do catálogo do servidor;
// o valor cobrado é recalculado no servidor na cotação e no pedido.
import { useEffect, useMemo, useRef, useState, ViewTransition } from 'react';
import type { Glaze, Product, Variant } from '@/lib/types';
import { brl, installmentLine, pixPrice } from '@/lib/money';
import { cart } from '@/lib/cart-store';
import { detectTier, type Tier } from '@/lib/tier';
import { Picture } from '../Picture';
import { ClickSpark } from '../bits/ClickSpark';

type Props = { product: Product; glazes: Record<string, Glaze>; initialGlaze?: string };

export function ProductBuy({ product, glazes, initialGlaze }: Props) {
  const codes = product.glaze_codes;
  const [glaze, setGlaze] = useState(initialGlaze && codes.includes(initialGlaze) ? initialGlaze : codes[0]);
  const sizes = useMemo(() => [...new Set(product.variants.map((v) => v.size_code))], [product]);
  const [size, setSize] = useState(sizes.includes('M') ? 'M' : sizes[0]);
  const [qty, setQty] = useState(1);
  const [view, setView] = useState<'a' | 'b' | '3d'>('a');
  const [tier, setTier] = useState<Tier | null>(null);
  const [stock, setStock] = useState<Record<string, number> | null>(null);
  const [added, setAdded] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const viewer = useRef<{ setPiece: (g: Glaze, k: 'ceramic' | 'glass' | 'wax', s: number) => void; dispose(): void } | null>(null);

  const variant = product.variants.find((v) => v.glaze_code === glaze && v.size_code === size) as Variant | undefined;
  const live = variant ? (stock?.[variant.id] ?? variant.stock) : 0;
  const kind = (product.shape.material ?? 'ceramic') as 'ceramic' | 'glass' | 'wax';
  const glazeKind = (g: string) => (['cristal', 'fume', 'ambar', 'garrafa'].includes(g) ? 'glass' : g === 'cera' ? 'wax' : kind === 'wax' && ['mel', 'grafite'].includes(g) ? 'wax' : 'ceramic');

  // estoque ao vivo (cache curto no servidor), já que a página fica em cache por 60 s
  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`/api/estoque/${product.slug}`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setStock(d.stock))
      .catch(() => {});
    return () => ctrl.abort();
  }, [product.slug]);

  useEffect(() => { const t = detectTier(); setTier(t); if (t === 'completo') setView('3d'); }, []);

  useEffect(() => {
    if (view !== '3d' || !canvas.current || !tier || tier === 'estatico') return;
    let alive = true;
    import('./viewer-scene').then(({ ViewerScene }) => {
      if (!alive || !canvas.current) return;
      try {
        viewer.current = new ViewerScene(canvas.current, product.shape, tier === 'leve', window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        const v = product.variants.find((x) => x.glaze_code === glaze && x.size_code === size);
        viewer.current.setPiece(glazes[glaze], glazeKind(glaze), v?.scale ?? 1);
      } catch { setView('a'); }
    });
    return () => { alive = false; viewer.current?.dispose(); viewer.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [view, tier]);

  useEffect(() => {
    viewer.current?.setPiece(glazes[glaze], glazeKind(glaze), variant?.scale ?? 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [glaze, size]);

  useEffect(() => { setQty((q) => Math.max(1, Math.min(q, Math.max(1, live)))); }, [live]);

  const img = (v: 'a' | 'b') => product.images.find((i) => i.glaze_code === glaze && i.key.endsWith(`-${v}`));
  const main = img(view === 'b' ? 'b' : 'a');
  const price = variant?.price_cents ?? product.min_price_cents;

  function add() {
    if (!variant || live < 1) return;
    cart.add({
      variant_id: variant.id,
      quantity: qty,
      slug: product.slug,
      name: product.name,
      label: `${glazes[glaze].name}${variant.size_label ? ' · ' + variant.size_label : ''}`,
      image: img('a') ? `/media/${img('a')!.key}` : '',
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2200);
  }

  return (
    <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
      {/* -------------------------------------------------------------- mídia */}
      <section aria-label="Imagens da peça" className="flex flex-col gap-3 lg:sticky lg:top-24">
        <div className="stage relative aspect-square overflow-hidden rounded-[4px] border border-line">
          {main ? (
            <ViewTransition name={`peca-${product.slug}`} share="morph" default="none">
              <div className="h-full w-full" style={{ opacity: view === '3d' ? 0 : 1, transition: 'opacity .4s var(--ease)' }}>
                <Picture base={`/media/${main.key}`} alt={main.alt} sizes="(min-width: 1024px) 55vw, 100vw" priority className="h-full w-full object-contain" />
              </div>
            </ViewTransition>
          ) : null}
          {view === '3d' ? (
            <canvas ref={canvas} tabIndex={0} className="absolute inset-0 h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
              role="img" aria-label={`${product.name} em 3D, esmalte ${glazes[glaze].name}. Arraste ou use as setas para girar.`} data-testid="viewer-3d" />
          ) : null}
          {view === '3d' ? (
            <span className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 text-[12px] text-muted">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M3 12a9 9 0 0 1 15-6.7L21 8" /><path d="M21 3v5h-5" /><path d="M21 12a9 9 0 0 1-15 6.7L3 16" /><path d="M3 21v-5h5" /></svg>
              Arraste para girar
            </span>
          ) : null}
          <span className="absolute right-4 top-4 text-[11px] uppercase tracking-[0.14em] text-clay-light">{glazes[glaze].name}{variant?.size_code !== 'U' ? ` · ${size}` : ''}</span>
        </div>
        <div className="flex gap-2" role="group" aria-label="Escolher vista">
          {(['a', 'b'] as const).map((v) => {
            const im = img(v);
            return im ? (
              <button key={v} type="button" onClick={() => setView(v)} aria-pressed={view === v} aria-label={v === 'a' ? 'Vista de três quartos' : 'Vista de cima'}
                className={`stage h-20 w-20 overflow-hidden rounded-[4px] border transition-colors ${view === v ? 'border-clay-light' : 'border-line hover:border-line-strong'}`}>
                <img src={`/media/${im.key}-400.webp`} alt="" width={80} height={80} className="h-full w-full object-contain" />
              </button>
            ) : null;
          })}
          {tier && tier !== 'estatico' ? (
            <button type="button" onClick={() => setView('3d')} aria-pressed={view === '3d'}
              className={`display h-20 w-20 rounded-[4px] border text-[20px] transition-colors ${view === '3d' ? 'border-clay-light text-clay-light' : 'border-line text-ink-2 hover:border-line-strong'}`} data-testid="botao-3d">
              3D
            </button>
          ) : null}
        </div>
      </section>

      {/* -------------------------------------------------------------- compra */}
      <section aria-label="Comprar" className="flex flex-col gap-7">
        <div>
          <span className="kicker">{product.kicker}</span>
          <h1 className="display mt-3 text-[clamp(56px,7vw,92px)]">{product.name}</h1>
          <p className="voice mt-3 text-[22px] text-ink-2">{product.voice}</p>
        </div>

        <div className="min-h-[72px]" aria-live="polite">
          <strong className="num text-[34px] font-semibold" data-testid="preco">{brl(price * qty)}</strong>
          <div className="mt-1 text-[14px] text-muted">
            {installmentLine(price * qty)} · <span className="text-clay-light">{brl(pixPrice(price * qty))} no Pix</span>
          </div>
        </div>

        <fieldset className="flex flex-col gap-3">
          <legend className="label mb-3">Acabamento · <span className="text-ink">{glazes[glaze].name}</span></legend>
          <div className="flex flex-wrap gap-3">
            {codes.map((c) => {
              const any = product.variants.some((v) => v.glaze_code === c && (stock?.[v.id] ?? v.stock) > 0);
              return (
                <button key={c} type="button" onClick={() => setGlaze(c)} aria-pressed={glaze === c} aria-label={`${glazes[c].name}${any ? '' : ', esgotado'}`} title={glazes[c].name}
                  className="relative h-11 w-11 rounded-full border-2 border-bg transition-transform hover:-translate-y-0.5"
                  style={{ background: glazes[c].light, boxShadow: glaze === c ? '0 0 0 2px #e08a5f' : '0 0 0 1px rgba(240,230,218,.3)', opacity: any ? 1 : 0.45 }} />
              );
            })}
          </div>
        </fieldset>

        {sizes.length > 1 || sizes[0] !== 'U' ? (
          <fieldset>
            <legend className="label mb-3">Tamanho · o perfil acompanha</legend>
            <div className="grid grid-cols-3 gap-2">
              {sizes.map((s) => {
                const v = product.variants.find((x) => x.glaze_code === glaze && x.size_code === s);
                const st = v ? (stock?.[v.id] ?? v.stock) : 0;
                return (
                  <button key={s} type="button" onClick={() => setSize(s)} aria-pressed={size === s}
                    className={`flex h-16 flex-col items-center justify-center gap-0.5 rounded-[4px] border transition-colors ${size === s ? 'border-clay-light bg-elevated' : 'border-line-strong hover:border-ink-2'} ${st < 1 ? 'opacity-50' : ''}`}>
                    <span className="display text-[24px] leading-none">{s}</span>
                    <span className="text-[11px] text-muted">{v?.size_label.split(' · ')[1] ?? ''}{st < 1 ? ' · esgotado' : ''}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        ) : null}

        <p className={`text-[14px] ${live < 1 ? 'text-danger' : live <= 3 ? 'text-clay-light' : 'text-muted'}`} data-testid="estoque">
          {live < 1 ? 'Esgotado neste acabamento. Escolha outro esmalte ou tamanho.' : live <= 3 ? `Só ${live} ${live === 1 ? 'peça' : 'peças'} assim no ateliê` : 'Em estoque · despacho em até 48 h'}
        </p>

        <div className="flex gap-3">
          <div className="flex items-center rounded-[4px] border border-line-strong">
            <button type="button" className="h-14 w-11 text-[18px]" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Diminuir quantidade" disabled={qty <= 1}>−</button>
            <span className="num w-7 text-center font-semibold" aria-live="polite" aria-label={`Quantidade ${qty}`}>{qty}</span>
            <button type="button" className="h-14 w-11 text-[18px]" onClick={() => setQty((q) => Math.min(10, live, q + 1))} aria-label="Aumentar quantidade" disabled={qty >= Math.min(10, live)}>+</button>
          </div>
          <ClickSpark>
            <button type="button" onClick={add} disabled={!variant || live < 1} className="btn btn-clay h-14 w-full text-[22px]" data-testid="adicionar">
              {added ? 'Na sacola · mais uma?' : 'Levar para casa'}
            </button>
          </ClickSpark>
        </div>

        <ShippingEstimate priceCents={price * qty} />

        <div className="border-t border-line">
          {[
            ['Sobre a peça', product.description],
            ['Material e acabamento', product.material],
            ['Cuidados', product.care],
            ['Troca e quebra no transporte', 'Você tem 7 dias após a entrega para trocar ou devolver. Se a peça chegar quebrada, mande uma foto e enviamos outra sem custo.'],
          ].map(([t, d], i) => (
            <details key={t} className="border-b border-line" open={i === 0}>
              <summary className="flex min-h-[52px] items-center justify-between font-medium">{t}<span className="plus text-[20px] text-muted" aria-hidden="true">+</span></summary>
              <p className="pb-4 text-[15px] text-ink-2">{d}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}

function ShippingEstimate({ priceCents }: { priceCents: number }) {
  const [cep, setCep] = useState('');
  const [shown, setShown] = useState(false);
  const [err, setErr] = useState(false);
  const free = priceCents >= 39900;
  return (
    <form className="flex flex-col gap-3 rounded-[4px] border border-line p-4" onSubmit={(e) => { e.preventDefault(); const ok = cep.replace(/\D/g, '').length === 8; setErr(!ok); setShown(ok); }}>
      <label htmlFor="cep-pdp" className="label">Entrega · embalagem para peça frágil</label>
      <div className="flex gap-2">
        <input id="cep-pdp" inputMode="numeric" autoComplete="postal-code" placeholder="00000-000" maxLength={9} value={cep}
          onChange={(e) => { setCep(e.target.value.replace(/[^\d-]/g, '')); setShown(false); }} className={`input ${err ? 'shake' : ''}`} aria-invalid={err} />
        <button className="btn btn-ghost">Calcular</button>
      </div>
      {err ? <span className="input-error" role="alert">Digite os 8 números do CEP.</span> : null}
      {shown ? (
        <ul className="flex flex-col gap-2 text-[14px]" aria-live="polite">
          <li className="flex justify-between"><span>Normal · 5 a 8 dias úteis</span><span className={free ? 'text-ok' : 'num'}>{free ? 'Grátis' : brl(2490)}</span></li>
          <li className="flex justify-between"><span>Expressa · 2 a 3 dias úteis</span><span className="num">{brl(3990)}</span></li>
          <li className="flex justify-between"><span>Retirada no ateliê · 1 a 2 dias</span><span className="text-ok">Grátis</span></li>
          <li className="text-[12px] text-faint">Valores de demonstração; o total final é calculado no fechamento do pedido.</li>
        </ul>
      ) : null}
    </form>
  );
}
