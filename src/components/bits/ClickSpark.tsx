'use client';
// Adaptado do ClickSpark do React Bits: faíscas de argila saem do ponto do clique.
import { useRef, type ReactNode, type PointerEvent } from 'react';
import { reducedMotion } from '@/lib/motion';

export function ClickSpark({ children, color = '#e08a5f', count = 10 }: { children: ReactNode; color?: string; count?: number }) {
  const host = useRef<HTMLSpanElement>(null);
  function burst(e: PointerEvent) {
    if (reducedMotion() || !host.current) return;
    const box = host.current.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    for (let i = 0; i < count; i++) {
      const s = document.createElement('span');
      const ang = (360 / count) * i;
      s.setAttribute('aria-hidden', 'true');
      Object.assign(s.style, {
        position: 'absolute', left: `${x - 1}px`, top: `${y - 6}px`, width: '2px', height: '12px',
        background: color, borderRadius: '1px', pointerEvents: 'none',
      });
      host.current.appendChild(s);
      s.animate(
        [
          { transform: `rotate(${ang}deg) translateY(-6px)`, opacity: 1 },
          { transform: `rotate(${ang}deg) translateY(-44px)`, opacity: 0 },
        ],
        { duration: 520, easing: 'cubic-bezier(.22,1,.36,1)' },
      ).onfinish = () => s.remove();
    }
  }
  return (
    <span ref={host} onPointerDown={burst} style={{ position: 'relative', display: 'flex', flex: 1 }}>
      {children}
    </span>
  );
}
