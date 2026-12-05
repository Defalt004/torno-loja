'use client';
// Adaptado do padrão SplitText do React Bits (reactbits.dev): letras sobem uma a uma na entrada.
// Texto acessível inteiro no aria-label; letras são decorativas. Movimento reduzido: aparece direto.
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { reducedMotion } from '@/lib/motion';

type Props = { text: string; as?: 'h1' | 'h2' | 'span'; className?: string; delay?: number; stagger?: number };

export function SplitText({ text, as: Tag = 'h1', className, delay = 0.1, stagger = 0.028 }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion()) return;
    const chars = el.querySelectorAll('[data-ch]');
    const tw = gsap.fromTo(chars, { yPercent: 110, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, ease: 'expo.out', stagger, delay });
    return () => { tw.kill(); };
  }, [delay, stagger, text]);
  const lines = text.split('\n');
  return (
    <Tag ref={ref} className={className} aria-label={text.replace(/\n/g, ' ')}>
      {lines.map((line, li) => (
        <span key={li} aria-hidden="true" style={{ display: 'block', overflow: 'hidden', paddingBottom: '0.04em' }}>
          {line.split(' ').map((word, wi, words) => (
            <span key={wi} style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
              {[...word].map((ch, ci) => (
                <span key={ci} data-ch="" style={{ display: 'inline-block' }}>{ch}</span>
              ))}
              {wi < words.length - 1 ? <span style={{ display: 'inline-block', whiteSpace: 'pre' }}> </span> : null}
            </span>
          ))}
        </span>
      ))}
    </Tag>
  );
}
