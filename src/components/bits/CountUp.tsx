'use client';
// Adaptado do CountUp do React Bits: o total corre até o novo valor quando a cotação muda.
import { useEffect, useRef, useState } from 'react';
import { brl } from '@/lib/money';
import { reducedMotion } from '@/lib/motion';

export function CountUp({ cents, className }: { cents: number; className?: string }) {
  const [shown, setShown] = useState(cents);
  const from = useRef(cents);
  useEffect(() => {
    if (reducedMotion() || from.current === cents) { setShown(cents); from.current = cents; return; }
    const start = performance.now();
    const a = from.current;
    let raf = 0;
    const tick = (t: number) => {
      const k = Math.min(1, (t - start) / 520);
      const e = 1 - Math.pow(1 - k, 4);
      setShown(Math.round(a + (cents - a) * e));
      if (k < 1) raf = requestAnimationFrame(tick); else from.current = cents;
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [cents]);
  return <span className={`num ${className ?? ''}`}>{brl(shown)}</span>;
}
