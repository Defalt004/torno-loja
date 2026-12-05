import Link from 'next/link';
import { requireAdmin } from '@/lib/supabase/server';
import { brl } from '@/lib/money';

export default async function AdminProducts() {
  const { sb } = await requireAdmin();
  const { data } = await sb.from('products').select('slug, name, active, featured, categories(name), product_variants(price_cents, stock)').order('name');
  return (
    <section aria-labelledby="prods" className="flex flex-col gap-6">
      <h2 id="prods" className="display text-[30px]">Produtos e estoque</h2>
      <div className="overflow-x-auto rounded-[4px] border border-line">
        <table className="w-full min-w-[680px] text-left text-[14px]">
          <thead className="bg-surface text-muted"><tr><th className="p-3 font-medium">Peça</th><th className="p-3 font-medium">Categoria</th><th className="p-3 font-medium">Variantes</th><th className="p-3 font-medium">Estoque total</th><th className="p-3 font-medium">A partir de</th><th className="p-3 font-medium">Situação</th></tr></thead>
          <tbody className="divide-y divide-line">
            {(data ?? []).map((p) => {
              const v = p.product_variants as { price_cents: number; stock: number }[];
              const total = v.reduce((s, x) => s + x.stock, 0);
              return (
                <tr key={p.slug}>
                  <td className="p-3"><Link href={`/admin/produtos/${p.slug}`} className="link-draw font-medium">{p.name}</Link></td>
                  <td className="p-3 text-muted">{(p.categories as unknown as { name: string }).name}</td>
                  <td className="num p-3">{v.length}</td>
                  <td className={`num p-3 ${total < 10 ? 'text-warn' : ''}`}>{total}</td>
                  <td className="num p-3">{brl(Math.min(...v.map((x) => x.price_cents)))}</td>
                  <td className="p-3">{p.active ? <span className="text-ok">À venda</span> : <span className="text-muted">Oculto</span>}{p.featured ? ' · destaque' : ''}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
