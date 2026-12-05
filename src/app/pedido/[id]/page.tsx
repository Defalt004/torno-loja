import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import QRCode from 'qrcode';
import { currentUser } from '@/lib/supabase/server';
import { getCharge } from '@/lib/psp';
import { brl } from '@/lib/money';
import { STATUS_LABEL, STATUS_TONE } from '@/lib/orders';
import { OrderPayment } from '@/components/OrderPayment';

export const metadata: Metadata = { title: 'Pedido', robots: { index: false } };
export const dynamic = 'force-dynamic';

type Addr = { name: string; cep: string; street: string; number: string; complement: string; district: string; city: string; state: string };

export default async function OrderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const { sb, user } = await currentUser();
  if (!user) redirect(`/entrar?next=/pedido/${id}`);
  // RLS: só o dono (ou admin) enxerga. Pedido de outra pessoa = 404, sem revelar que existe.
  const { data: o } = await sb.from('orders')
    .select('id, number, status, payment_method, installments, subtotal_cents, discount_cents, shipping_cents, total_cents, shipping_method, shipping_address, psp_payment_id, expires_at, created_at, order_items(product_slug, product_name, variant_label, quantity, unit_price_cents, line_total_cents)')
    .eq('id', id).maybeSingle();
  if (!o) notFound();
  const a = o.shipping_address as Addr;
  let pix: string | null = null, qr: string | null = null;
  if (o.status === 'pending_payment' && o.psp_payment_id) {
    const c = await getCharge(o.psp_payment_id);
    pix = c?.pix_code ?? null;
    if (pix) qr = await QRCode.toString(pix, { type: 'svg', margin: 0, color: { dark: '#14110f', light: '#f0e6da' } });
  }

  return (
    <section className="wrap grid items-start gap-10 py-12 md:py-16 lg:grid-cols-[1.2fr_1fr]" aria-labelledby="ped">
      <div className="flex flex-col gap-8">
        <div>
          <span className="kicker">Pedido nº {o.number}</span>
          <h1 id="ped" className="display mt-3 whitespace-pre-line text-[clamp(48px,6vw,92px)]">{o.status === 'paid' ? 'Obrigado.\nA peça é sua.' : o.status === 'pending_payment' ? 'Falta só\no pagamento' : STATUS_LABEL[o.status]}</h1>
          <p className={`mt-3 text-[15px] ${STATUS_TONE[o.status]}`} data-testid="status-pedido" data-status={o.status}>{STATUS_LABEL[o.status]}</p>
          {o.status === 'pending_payment' ? <p className="mt-1 text-[13px] text-muted">Peças reservadas até {new Date(o.expires_at).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Sao_Paulo' })}.</p> : null}
        </div>
        {o.status === 'pending_payment' ? <OrderPayment orderId={o.id} method={o.payment_method as 'pix' | 'card'} pixCode={pix} qrSvg={qr} /> : null}
        <div className="flex flex-col gap-2 text-[14px] text-ink-2">
          <span className="label">Entrega · {o.shipping_method === 'retirada' ? 'retirada no ateliê' : o.shipping_method}</span>
          <span>{a.name}</span>
          <span>{a.street}, {a.number}{a.complement ? ` · ${a.complement}` : ''} · {a.district}</span>
          <span>{a.city}/{a.state} · CEP {a.cep.replace(/(\d{5})(\d{3})/, '$1-$2')}</span>
        </div>
        <div className="flex gap-3"><Link href="/conta" className="btn btn-ghost">Meus pedidos</Link><Link href="/loja" className="btn btn-ghost">Continuar comprando</Link></div>
      </div>
      <aside className="rounded-[4px] border border-line bg-surface p-6" aria-label="Itens do pedido">
        <ul className="flex flex-col divide-y divide-line">
          {o.order_items.map((i) => (
            <li key={i.product_slug + i.variant_label} className="flex justify-between gap-3 py-3 text-[14px]">
              <span className="flex flex-col"><Link href={`/p/${i.product_slug}`} className="link-draw w-fit">{i.quantity}× {i.product_name}</Link><span className="text-[12px] text-muted">{i.variant_label}</span></span>
              <span className="num">{brl(i.line_total_cents)}</span>
            </li>
          ))}
        </ul>
        <dl className="mt-3 flex flex-col gap-2 border-t border-line pt-4 text-[14px]">
          <div className="flex justify-between"><dt className="text-ink-2">Subtotal</dt><dd className="num">{brl(o.subtotal_cents)}</dd></div>
          {o.discount_cents ? <div className="flex justify-between text-ok"><dt>Desconto Pix</dt><dd className="num">− {brl(o.discount_cents)}</dd></div> : null}
          <div className="flex justify-between"><dt className="text-ink-2">Frete</dt><dd className="num">{o.shipping_cents ? brl(o.shipping_cents) : 'Grátis'}</dd></div>
          <div className="flex justify-between text-[18px] font-semibold"><dt>Total</dt><dd className="num" data-testid="total-pedido">{brl(o.total_cents)}</dd></div>
          <div className="text-right text-[13px] text-muted">{o.payment_method === 'pix' ? 'Pix' : `Cartão em ${o.installments}x sem juros`}</div>
        </dl>
      </aside>
    </section>
  );
}
