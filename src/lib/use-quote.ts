'use client';
import { useEffect, useState } from 'react';
import type { CartItem } from './cart-store';
import type { Quote } from './types';

export type QuoteInput = { shipping?: string; payment?: 'pix' | 'card'; installments?: number };

/** Pede a cotação ao servidor sempre que a sacola ou as opções mudam. */
export function useQuote(items: CartItem[], opts: QuoteInput = {}) {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const key = JSON.stringify([items.map((i) => [i.variant_id, i.quantity]), opts.shipping, opts.payment, opts.installments]);
  useEffect(() => {
    if (!items.length) { setQuote(null); setError(null); return; }
    const ctrl = new AbortController();
    setLoading(true);
    fetch('/api/cotacao', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        items: items.map((i) => ({ variant_id: i.variant_id, quantity: i.quantity })),
        shipping: opts.shipping ?? 'normal',
        payment: opts.payment ?? 'pix',
        installments: opts.installments ?? 1,
      }),
      signal: ctrl.signal,
    })
      .then(async (r) => {
        const body = await r.json().catch(() => ({}));
        if (!r.ok) throw new Error(body.error || 'Não foi possível calcular agora.');
        setQuote(body as Quote);
        setError(null);
      })
      .catch((e) => { if (e.name !== 'AbortError') setError(e.message); })
      .finally(() => setLoading(false));
    return () => ctrl.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return { quote, error, loading };
}
