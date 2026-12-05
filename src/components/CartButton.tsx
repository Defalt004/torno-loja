'use client';
import { useEffect, useRef, useState } from 'react';
import { cart, cartCount, useCart } from '@/lib/cart-store';

export function CartButton() {
  const { items } = useCart();
  const n = cartCount(items);
  const [bump, setBump] = useState(false);
  const prev = useRef(n);
  useEffect(() => {
    if (n > prev.current) { setBump(true); const t = setTimeout(() => setBump(false), 420); prev.current = n; return () => clearTimeout(t); }
    prev.current = n;
  }, [n]);
  return (
    <button type="button" className="btn btn-ghost min-h-[44px] gap-2 px-3 sm:px-4" onClick={() => cart.setOpen(true)} aria-label={`Sacola, ${n} ${n === 1 ? 'peça' : 'peças'}`} data-testid="abrir-sacola">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M5 8h14l-1.2 12H6.2z" /><path d="M9 8a3 3 0 0 1 6 0" /></svg>
      <span className="hidden sm:inline">Sacola</span>
      <span className={`num inline-flex min-w-6 justify-center rounded-full bg-clay px-1.5 text-[13px] font-semibold text-bg ${bump ? 'pop' : ''}`} suppressHydrationWarning>{n}</span>
    </button>
  );
}
