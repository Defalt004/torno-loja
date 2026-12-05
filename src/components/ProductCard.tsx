import Link from 'next/link';
import { ViewTransition } from 'react';
import type { Product, Glaze } from '@/lib/types';
import { imageBase } from '@/lib/catalog';
import { brl } from '@/lib/money';
import { Picture } from './Picture';

export function ProductCard({ p, glazes, priority = false, sizes = '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw' }:
  { p: Product; glazes: Record<string, Glaze>; priority?: boolean; sizes?: string }) {
  const g = p.glaze_codes[0];
  const a = p.images.find((i) => i.glaze_code === g && i.key.endsWith('-a'));
  const b = p.images.find((i) => i.glaze_code === g && i.key.endsWith('-b'));
  return (
    <Link href={`/p/${p.slug}`} className="card group flex flex-col overflow-hidden rounded-[4px] border border-line bg-surface" data-testid="card-produto">
      <div className="stage relative aspect-square overflow-hidden">
        {a ? (
          <ViewTransition name={`peca-${p.slug}`} share="morph" default="none">
            <div className="shot h-full w-full">
              <Picture base={imageBase(a.key)} alt={a.alt} sizes={sizes} priority={priority} className="h-full w-full object-contain" />
            </div>
          </ViewTransition>
        ) : null}
        {b ? (
          <div className="shot-b absolute inset-0" aria-hidden="true">
            <Picture base={imageBase(b.key)} alt="" sizes={sizes} className="h-full w-full object-contain" />
          </div>
        ) : null}
        {!p.in_stock ? <span className="absolute left-3 top-3 rounded-[4px] bg-bg/80 px-2 py-1 text-[11px] uppercase tracking-[0.14em] text-muted">Esgotado</span> : null}
      </div>
      <div className="flex flex-col gap-1.5 border-t border-line/70 px-[18px] pb-5 pt-4">
        <span className="label text-[11px]">{p.category.name}</span>
        <div className="flex items-baseline justify-between gap-3">
          <span className="display text-[24px] leading-none">{p.name}</span>
          <span className="num whitespace-nowrap font-semibold">{brl(p.min_price_cents)}</span>
        </div>
        <span className="flex items-center gap-2 text-[13px] text-muted">
          <span className="flex -space-x-1" aria-hidden="true">
            {p.glaze_codes.slice(0, 5).map((c) => (
              <span key={c} className="h-3 w-3 rounded-full border border-bg" style={{ background: glazes[c]?.light }} />
            ))}
          </span>
          {p.glaze_codes.length} {p.glaze_codes.length === 1 ? 'acabamento' : 'acabamentos'}
        </span>
      </div>
    </Link>
  );
}
