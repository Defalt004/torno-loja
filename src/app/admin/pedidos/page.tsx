import Link from 'next/link';
import { requireAdmin } from '@/lib/supabase/server';
import { brl } from '@/lib/money';
import { STATUS_LABEL, STATUS_TONE } from '@/lib/orders';
import { setOrderStatus } from '../actions';

const NEXT: Record<string, { status: string; label: string }[]> = {
  pending_payment: [{ status: 'canceled', label: 'Cancelar' }],
  paid: [{ status: 'shipped', label: 'Marcar enviado' }, { status: 'canceled', label: 'Cancelar e estornar' }],
  shipped: [{ status: 'delivered', label: 'Marcar entregue' }],
};
const FILTERS = ['todos', 'pending_payment', 'paid', 'shipped', 'delivered', 'canceled', 'expired'];

export default async function AdminOrders({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const { status } = await searchParams;
  const { sb } = await requireAdmin();
  let q = sb.from('orders').select('id, number, status, payment_method, total_cents, created_at, contact_email, shipping_method').order('created_at', { ascending: false }).limit(100);
  if (status && FILTERS.includes(status) && status !== 'todos') q = q.eq('status', status);
  const { data: orders } = await q;
  return (
    <section aria-labelledby="peds" className="flex flex-col gap-6">
      <h2 id="peds" className="display text-[30px]">Pedidos</h2>
      <nav aria-label="Filtrar por status" className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <Link key={f} href={f === 'todos' ? '/admin/pedidos' : `/admin/pedidos?status=${f}`} aria-current={(status ?? 'todos') === f ? 'page' : undefined}
            className={`btn btn-ghost min-h-[40px] px-3 text-[13px] ${(status ?? 'todos') === f ? 'border-clay-light' : ''}`}>{f === 'todos' ? 'Todos' : STATUS_LABEL[f].split(' (')[0]}</Link>
        ))}
      </nav>
      <div className="overflow-x-auto rounded-[4px] border border-line">
        <table className="w-full min-w-[760px] text-left text-[14px]">
          <thead className="bg-surface text-muted"><tr><th className="p-3 font-medium">Nº</th><th className="p-3 font-medium">Data</th><th className="p-3 font-medium">Cliente</th><th className="p-3 font-medium">Pagamento</th><th className="p-3 font-medium">Status</th><th className="p-3 text-right font-medium">Total</th><th className="p-3 font-medium">Ação</th></tr></thead>
          <tbody className="divide-y divide-line">
            {(orders ?? []).map((o) => (
              <tr key={o.id}>
                <td className="p-3"><Link href={`/pedido/${o.id}`} className="link-draw">{o.number}</Link></td>
                <td className="p-3 text-muted">{new Date(o.created_at).toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo', dateStyle: 'short', timeStyle: 'short' })}</td>
                <td className="p-3 text-muted">{o.contact_email.replace(/^(.).*(@.*)$/, '$1***$2')}</td>
                <td className="p-3">{o.payment_method === 'pix' ? 'Pix' : 'Cartão'} · {o.shipping_method}</td>
                <td className={`p-3 ${STATUS_TONE[o.status]}`}>{STATUS_LABEL[o.status].split(' (')[0]}</td>
                <td className="num p-3 text-right">{brl(o.total_cents)}</td>
                <td className="p-3">
                  <div className="flex flex-wrap gap-2">
                    {(NEXT[o.status] ?? []).map((n) => (
                      <form key={n.status} action={setOrderStatus}>
                        <input type="hidden" name="id" value={o.id} /><input type="hidden" name="status" value={n.status} />
                        <button className={`btn btn-ghost min-h-[36px] px-3 text-[13px] ${n.status === 'canceled' ? 'text-danger' : ''}`}>{n.label}</button>
                      </form>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!orders?.length ? <p className="p-4 text-muted">Nenhum pedido.</p> : null}
      </div>
    </section>
  );
}
