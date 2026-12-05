'use client';
import { useActionState } from 'react';
import { saveProduct, type AdminState } from '@/app/admin/actions';

type V = { id: string; sku: string; glaze: string; size: string; price_cents: number; stock: number; active: boolean };

export function AdminProductForm({ slug, active, featured, variants }: { slug: string; active: boolean; featured: boolean; variants: V[] }) {
  const [state, action, pending] = useActionState<AdminState, FormData>(saveProduct, undefined);
  return (
    <form action={action} className="flex flex-col gap-6">
      <input type="hidden" name="slug" value={slug} />
      <div className="flex flex-wrap gap-6 text-[14px]">
        <label className="flex items-center gap-2"><input type="checkbox" name="active" defaultChecked={active} className="h-5 w-5 accent-[#c8643b]" /> À venda na loja</label>
        <label className="flex items-center gap-2"><input type="checkbox" name="featured" defaultChecked={featured} className="h-5 w-5 accent-[#c8643b]" /> Destaque na home</label>
      </div>
      <div className="overflow-x-auto rounded-[4px] border border-line">
        <table className="w-full min-w-[640px] text-left text-[14px]">
          <thead className="bg-surface text-muted"><tr><th className="p-3 font-medium">SKU</th><th className="p-3 font-medium">Acabamento</th><th className="p-3 font-medium">Preço (R$)</th><th className="p-3 font-medium">Estoque</th><th className="p-3 font-medium">Ativa</th></tr></thead>
          <tbody className="divide-y divide-line">
            {variants.map((v) => (
              <tr key={v.id}>
                <td className="p-3 font-mono text-[12px] text-muted">{v.sku}<input type="hidden" name="variant_id" value={v.id} /></td>
                <td className="p-3">{v.glaze}{v.size !== 'U' ? ` · ${v.size}` : ''}</td>
                <td className="p-3"><input name={`price_${v.id}`} defaultValue={(v.price_cents / 100).toFixed(2).replace('.', ',')} inputMode="decimal" className="input h-10 w-28" aria-label={`Preço ${v.sku}`} /></td>
                <td className="p-3"><input name={`stock_${v.id}`} type="number" min={0} max={99999} defaultValue={v.stock} className="input h-10 w-24" aria-label={`Estoque ${v.sku}`} /></td>
                <td className="p-3"><input type="checkbox" name={`active_${v.id}`} defaultChecked={v.active} className="h-5 w-5 accent-[#c8643b]" aria-label={`Ativa ${v.sku}`} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {state?.error ? <p className="input-error" role="alert">{state.error}</p> : null}
      {state?.ok ? <p className="text-[14px] text-ok" role="status">{state.ok}</p> : null}
      <button className="btn btn-clay w-fit" disabled={pending}>{pending ? 'Salvando…' : 'Salvar alterações'}</button>
    </form>
  );
}
