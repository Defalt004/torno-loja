'use client';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { cart, cartCount, useCart } from '@/lib/cart-store';
import { useQuote } from '@/lib/use-quote';
import { brl } from '@/lib/money';
import { CountUp } from './bits/CountUp';

export function CartDrawer() {
  const { items, open } = useCart();
  const { quote, error, loading } = useQuote(open ? items : []);
  const panel = useRef<HTMLDivElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement;
    panel.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') cart.setOpen(false);
      if (e.key === 'Tab' && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
      (opener.current as HTMLElement | null)?.focus?.();
    };
  }, [open]);

  const issue = (id: string) => quote?.issues.find((i) => i.variant_id === id);
  const line = (id: string) => quote?.lines.find((l) => l.variant_id === id);

  return (
    <>
      <div className="scrim fixed inset-0 z-[60] bg-black/60" style={{ opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none' }} onClick={() => cart.setOpen(false)} aria-hidden="true" />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Sacola"
        tabIndex={-1}
        data-open={open}
        className="drawer fixed bottom-0 right-0 top-0 z-[70] flex w-full max-w-[440px] drawer-right flex-col border-l border-line bg-surface outline-none"
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <span className="display text-3xl">Sacola · <span className="num">{cartCount(items)}</span></span>
          <button type="button" className="btn btn-ghost min-h-[44px] px-3" onClick={() => cart.setOpen(false)} aria-label="Fechar sacola">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-5 px-6">
            <p className="voice text-[26px] text-ink-2">A sacola está vazia. O torno, não.</p>
            <Link href="/loja" className="btn btn-clay" onClick={() => cart.setOpen(false)}>Ver as peças</Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-6" data-lenis-prevent>
              {items.map((i) => {
                const l = line(i.variant_id);
                const iss = issue(i.variant_id);
                return (
                  <li key={i.variant_id} className="flex gap-4 border-b border-line py-5" data-testid="item-sacola">
                    <Link href={`/p/${i.slug}`} onClick={() => cart.setOpen(false)} className="stage h-20 w-20 shrink-0 overflow-hidden rounded-[4px] border border-line">
                      {i.image ? <img src={`${i.image}-400.webp`} alt="" width={80} height={80} className="h-full w-full object-contain" /> : null}
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      <div className="flex justify-between gap-3">
                        <Link href={`/p/${i.slug}`} onClick={() => cart.setOpen(false)} className="display truncate text-[22px]">{i.name}</Link>
                        <span className="num shrink-0 font-semibold">{l ? brl(l.line_total_cents) : '…'}</span>
                      </div>
                      <span className="text-[13px] text-muted">{i.label}</span>
                      {iss ? (
                        <span className="text-[13px] text-danger" role="status">
                          {iss.issue === 'unavailable' ? 'Peça indisponível. Remova da sacola.' : iss.available > 0 ? `Só ${iss.available} em estoque.` : 'Esgotada neste esmalte.'}
                        </span>
                      ) : null}
                      <div className="mt-1 flex items-center gap-3">
                        <div className="flex items-center rounded-[4px] border border-line-strong">
                          <button type="button" className="h-11 w-11" aria-label={`Diminuir ${i.name}`} onClick={() => cart.setQty(i.variant_id, i.quantity - 1)}>−</button>
                          <span className="num w-6 text-center" aria-live="polite">{i.quantity}</span>
                          <button type="button" className="h-11 w-11" aria-label={`Aumentar ${i.name}`} disabled={i.quantity >= 10} onClick={() => cart.setQty(i.variant_id, i.quantity + 1)}>+</button>
                        </div>
                        <button type="button" className="link-draw text-[13px] text-muted" onClick={() => cart.remove(i.variant_id)}>Remover</button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
            <div className="flex flex-col gap-3 border-t border-line px-6 py-5">
              {error ? <p className="text-[14px] text-danger" role="alert">{error}</p> : null}
              <div className="flex justify-between text-[14px] text-ink-2"><span>Subtotal</span><span className="num">{quote ? brl(quote.subtotal_cents) : '…'}</span></div>
              <div className="flex items-baseline justify-between">
                <span className="text-[14px] text-ink-2">No Pix, com frete normal</span>
                {quote ? <CountUp cents={quote.pix_total_cents} className="text-[26px] font-semibold" /> : <span className="text-[26px]">…</span>}
              </div>
              {quote && quote.shipping.cents === 0 ? <p className="text-[13px] text-ok">Frete normal grátis acima de R$ 399.</p> : <p className="text-[13px] text-muted">Frete normal grátis acima de R$ 399.</p>}
              <Link
                href="/checkout"
                className={`btn btn-clay mt-1 w-full ${loading || !quote || quote.issues.length ? 'pointer-events-none opacity-50' : ''}`}
                aria-disabled={loading || !quote || !!quote?.issues.length}
                onClick={() => cart.setOpen(false)}
                data-testid="ir-checkout"
              >
                Fechar pedido
              </Link>
            </div>
          </>
        )}
      </div>
    </>
  );
}
