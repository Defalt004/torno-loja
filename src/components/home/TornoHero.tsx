'use client';
// Hero "o torno": a rolagem desenha o perfil, gira a peça, aplica o esmalte e apresenta a peça à venda.
// Nível estático (movimento reduzido, sem WebGL, economia de dados): foto da peça e os quatro textos em sequência.
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { detectTier, type Tier } from '@/lib/tier';
import { actsAt } from '@/lib/acts';
import { silhouettePath } from '@/lib/profile';
import type { Glaze, Shape } from '@/lib/types';
import { Picture } from '../Picture';
import { SplitText } from '../bits/SplitText';

type Props = {
  shape: Shape;
  glaze: Glaze;
  product: { slug: string; name: string; price: string; pix: string; image: string; alt: string };
};

const CAPTIONS = [
  { k: '01 · perfil', t: 'Tudo começa numa linha', d: 'Antes da argila, o oleiro desenha meia silhueta. Ela decide a peça inteira.' },
  { k: '02 · torno', t: 'A linha gira e vira parede', d: 'No torno, o perfil dá a volta completa: bojo, gargalo e boca saem do mesmo gesto.' },
  { k: '03 · esmalte', t: 'Depois, a cor queima a 1.250 °C', d: 'Cinco esmaltes, do barro cru ao celadon. Cada fornada sai um pouco diferente.' },
  { k: '04 · casa', t: 'E a peça chega à sua mesa', d: 'Embalada para peça frágil. Se quebrar no caminho, a gente repõe.' },
];

export function TornoHero({ shape, glaze, product }: Props) {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [tier, setTier] = useState<Tier | null>(null);
  const [caption, setCaption] = useState(0);
  const [settled, setSettled] = useState(false);

  useEffect(() => { setTier(detectTier()); }, []);

  useEffect(() => {
    if (!tier || tier === 'estatico' || !canvas.current || !section.current) return;
    let scene: { set(p: number): void; dispose(): void } | null = null;
    let trigger: ScrollTrigger | null = null;
    let alive = true;
    gsap.registerPlugin(ScrollTrigger);
    import('./torno-scene').then(({ TornoScene }) => {
      if (!alive || !canvas.current || !section.current) return;
      try {
        scene = new TornoScene(canvas.current, shape, glaze, tier === 'leve');
      } catch {
        setTier('estatico');
        return;
      }
      canvas.current.addEventListener('webglcontextlost', () => setTier('estatico'), { once: true });
      trigger = ScrollTrigger.create({
        trigger: section.current,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          scene?.set(self.progress);
          const a = actsAt(self.progress);
          setCaption(a.caption);
          setSettled(a.settle > 0.5);
        },
      });
      scene.set(trigger.progress);
      section.current.dataset.ready = 'true';
    });
    return () => { alive = false; trigger?.kill(); scene?.dispose(); };
  }, [tier, shape, glaze]);

  const outline = silhouettePath(shape, 1.05);

  // ------------------------------------------------------------ nível estático
  if (tier === 'estatico') {
    return (
      <section ref={section} className="border-b border-line" data-tier="estatico" aria-labelledby="hero-titulo">
        <div className="wrap grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
          <HeroCopy />
          <div className="stage relative aspect-square overflow-hidden rounded-[4px] border border-line">
            <Picture base={product.image} alt={product.alt} sizes="(min-width: 768px) 50vw, 100vw" priority className="h-full w-full object-contain" />
          </div>
        </div>
        <ol className="wrap grid gap-px pb-16 sm:grid-cols-2 lg:grid-cols-4">
          {CAPTIONS.map((c) => (
            <li key={c.k} className="border-t border-line pt-5 pr-6">
              <span className="kicker">{c.k}</span>
              <h2 className="display mt-3 text-[34px]">{c.t}</h2>
              <p className="mt-2 text-[15px] text-ink-2">{c.d}</p>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  // ------------------------------------------------------------ cena pela rolagem
  return (
    <section ref={section} className="relative h-[420vh] border-b border-line" data-tier={tier ?? 'carregando'} aria-labelledby="hero-titulo">
      <div className="sticky top-[72px] h-[calc(100dvh-72px)] overflow-hidden">
        <div className="wrap grid h-full grid-rows-[auto_1fr] gap-4 py-6 md:grid-cols-[1fr_1.05fr] md:grid-rows-1 md:items-center md:gap-10 md:py-10">
          <div className="relative z-10 flex flex-col gap-4 md:gap-6">
            <HeroCopy compact />
            <div className="relative min-h-[118px] md:min-h-[170px]" aria-live="polite">
              {CAPTIONS.map((c, i) => (
                <div
                  key={c.k}
                  className="absolute inset-0 transition-all duration-500"
                  style={{ opacity: caption === i ? 1 : 0, transform: `translateY(${caption === i ? 0 : caption > i ? -14 : 14}px)`, transitionTimingFunction: 'var(--ease)' }}
                  aria-hidden={caption !== i}
                >
                  <span className="kicker">{c.k}</span>
                  <h2 className="display mt-2 text-[clamp(30px,3.6vw,46px)]">{c.t}</h2>
                  <p className="mt-2 max-w-[42ch] text-[15px] text-ink-2">{c.d}</p>
                </div>
              ))}
            </div>
            <ol className="hidden gap-2 md:flex" aria-hidden="true">
              {CAPTIONS.map((c, i) => (
                <li key={c.k} className="h-[3px] w-12 overflow-hidden rounded bg-line">
                  <span className="block h-full bg-clay transition-transform duration-500" style={{ transform: `scaleX(${caption >= i ? 1 : 0})`, transformOrigin: 'left' }} />
                </li>
              ))}
            </ol>
          </div>

          <div className="relative h-full min-h-[260px] md:h-[min(76dvh,720px)]">
            <div className="stage absolute inset-0 rounded-[4px] border border-line" />
            {/* silhueta enquanto o 3D carrega (e fallback visual) */}
            <svg viewBox="0 0 200 260" aria-hidden="true" className="hero-ghost absolute inset-0 m-auto h-[78%] w-auto opacity-30">
              <path d={outline} fill="none" stroke="#e08a5f" strokeWidth="0.8" />
            </svg>
            <canvas ref={canvas} className="absolute inset-0 h-full w-full" aria-label={`${product.name} sendo torneado em 3D`} role="img" />
            <Link
              href={`/p/${product.slug}`}
              className="card absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 rounded-[4px] border border-line bg-bg/85 px-5 py-4 backdrop-blur md:left-auto md:w-[320px]"
              style={{ opacity: settled ? 1 : 0, transform: `translateY(${settled ? 0 : 16}px)`, transition: 'opacity .5s var(--ease), transform .5s var(--ease)', pointerEvents: settled ? 'auto' : 'none' }}
              tabIndex={settled ? 0 : -1}
            >
              <span className="flex flex-col">
                <span className="display text-[26px] leading-none">{product.name}</span>
                <span className="mt-1 text-[13px] text-muted">{product.pix} no Pix</span>
              </span>
              <span className="num text-[18px] font-semibold">{product.price}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function HeroCopy({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex flex-col gap-3 md:gap-4">
      <span className="kicker rise">Casa e objetos · feitos no torno</span>
      <SplitText text={'Cerâmica, vidro\ne luz para casa'} className={`display ${compact ? 'text-[clamp(40px,8vw,118px)]' : 'text-[clamp(52px,8vw,118px)]'}`} />
      <p className={`voice rise max-w-[30ch] text-[clamp(19px,2vw,24px)] text-ink-2 ${compact ? 'hidden md:block' : ''}`} style={{ animationDelay: '.25s' }}>
        Uma linha gira no torno e vira peça. Escolha a sua pela forma.
      </p>
      <p className={`rise flex-wrap gap-x-4 gap-y-1 text-[13px] text-muted ${compact ? 'hidden md:flex' : 'flex'}`} style={{ animationDelay: '.35s' }}>
        <span>Pix com 5% de desconto</span><span aria-hidden="true">·</span><span>10x sem juros</span><span aria-hidden="true">·</span><span>Frete grátis acima de R$ 399</span>
      </p>
    </div>
  );
}
