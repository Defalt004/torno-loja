import Link from 'next/link';
import { requireAdmin } from '@/lib/supabase/server';
import { brl } from '@/lib/money';
import { STATUS_LABEL, STATUS_TONE } from '@/lib/orders';

export default async function AdminHome() {
  const { sb } = await requireAdmin();
  const since = new Date(Date.now() - 30 * 864e5).toISOString();
  const [{ data: orders }, { data: low }] = await Promise.all([
    sb.from('orders').select('id, number, status, total_cents, created_at, contact_email').gte('created_at', since).order('created_at', { ascending: false }).limit(500),
    sb.from('product_variants').select('sku, stock, products(name, slug)').lte('stock', 2).order('stock').limit(12),
  ]);
  const paid = (orders ?? []).filter((o) => ['paid', 'shipped', 'delivered'].includes(o.status));
  const kpis = [
    ['Receita paga · 30 dias', brl(paid.reduce((s, o) => s + o.total_cents, 0))],
    ['Pedidos pagos', String(paid.length)],
    ['Aguardando pagamento', String((orders ?? []).filter((o) => o.status === 'pending_payment').length)],
    ['Ticket médio', paid.length ? brl(Math.round(paid.reduce((s, o) => s + o.total_cents, 0) / paid.length)) : '—'],
  ];
  return (
    <div className="flex flex-col gap-10">
      <ul className="grid gap-px overflow-hidden rounded-[4px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map(([k, v]) => (
          <li key={k} className="flex flex-col gap-2 bg-surface p-6"><span className="label">{k}</span><span className="num display text-[44px] leading-none">{v}</span></li>
        ))}
      </ul>
      <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr]">
        <section aria-labelledby="ult">
          <h2 id="ult" className="display mb-4 text-[30px]">Últimos pedidos</h2>
          <ul className="divide-y divide-line border-y border-line text-[14px]">
            {(orders ?? []).slice(0, 10).map((o) => (
              <li key={o.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <Link href={`/pedido/${o.id}`} className="link-draw">nº {o.number}</Link>
                <span className="text-muted">{o.contact_email.replace(/^(.).*(@.*)$/, '$1***$2')}</span>
                <span className={STATUS_TONE[o.status]}>{STATUS_LABEL[o.status]}</span>
                <span className="num">{brl(o.total_cents)}</span>
              </li>
            ))}
            {!orders?.length ? <li className="py-4 text-muted">Nenhum pedido nos últimos 30 dias.</li> : null}
          </ul>
        </section>
        <section aria-labelledby="baixo">
          <h2 id="baixo" className="display mb-4 text-[30px]">Estoque baixo</h2>
          <ul className="divide-y divide-line border-y border-line text-[14px]">
            {(low ?? []).map((v) => {
              const p = v.products as unknown as { name: string; slug: string };
              return (
                <li key={v.sku} className="flex justify-between gap-3 py-3">
                  <Link href={`/admin/produtos/${p.slug}`} className="link-draw">{p.name} <span className="text-muted">· {v.sku}</span></Link>
                  <span className={`num ${v.stock === 0 ? 'text-danger' : 'text-warn'}`}>{v.stock}</span>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
