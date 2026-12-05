'use client';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';

const OPTIONS = [
  ['destaque', 'Destaques'],
  ['menor-preco', 'Menor preço'],
  ['maior-preco', 'Maior preço'],
  ['novidades', 'Novidades'],
] as const;

export function SortSelect() {
  const router = useRouter();
  const path = usePathname();
  const params = useSearchParams();
  return (
    <label className="flex items-center gap-2 text-[14px] text-ink-2">
      <span>Ordenar</span>
      <select
        className="input h-11 w-auto pr-8"
        value={params.get('ordem') ?? 'destaque'}
        onChange={(e) => {
          const q = new URLSearchParams(params);
          q.set('ordem', e.target.value);
          q.delete('pagina');
          router.push(`${path}?${q.toString()}`, { scroll: false });
        }}
      >
        {OPTIONS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </label>
  );
}
