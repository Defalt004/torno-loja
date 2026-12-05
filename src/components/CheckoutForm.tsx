'use client';
import Link from 'next/link';
import { useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { cart, useCart } from '@/lib/cart-store';
import { useQuote } from '@/lib/use-quote';
import { brl } from '@/lib/money';
import { CountUp } from './bits/CountUp';

const UFS = ['AC','AL','AP','AM','BA','CE','DF','ES','GO','MA','MT','MS','MG','PA','PB','PR','PE','PI','RJ','RN','RS','RO','RR','SC','SP','SE','TO'];
const SHIP = [
  { code: 'normal', name: 'Normal', note: '5 a 8 dias úteis · grátis acima de R$ 399' },
  { code: 'expressa', name: 'Expressa', note: '2 a 3 dias úteis' },
  { code: 'retirada', name: 'Retirada no ateliê', note: 'Belo Horizonte · 1 a 2 dias' },
] as const;

export function CheckoutForm({ defaultName }: { defaultName: string }) {
  const router = useRouter();
  const { items } = useCart();
  const [shipping, setShipping] = useState<'normal' | 'expressa' | 'retirada'>('normal');
  const [payment, setPayment] = useState<'pix' | 'card'>('pix');
  const [installments, setInstallments] = useState(1);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { quote, error: qErr, loading } = useQuote(items, { shipping, payment, installments: payment === 'card' ? installments : 1 });
  // mesma chave para a mesma sacola: duplo clique ou reenvio não cria dois pedidos
  const cartKey = useMemo(() => JSON.stringify(items.map((i) => [i.variant_id, i.quantity])), [items]);
  const idem = useRef<{ key: string; id: string } | null>(null);
  if (!idem.current || idem.current.key !== cartKey + shipping + payment + installments) {
    idem.current = { key: cartKey + shipping + payment + installments, id: crypto.randomUUID() };
  }

  if (!items.length) {
    return (
      <div className="flex flex-col items-start gap-5 py-10">
        <p className="voice text-[28px] text-ink-2">A sacola está vazia.</p>
        <Link href="/loja" className="btn btn-clay">Ver as peças</Link>
      </div>
    );
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const fd = new FormData(e.currentTarget);
    const address = Object.fromEntries(['name', 'cep', 'street', 'number', 'complement', 'district', 'city', 'state'].map((k) => [k, String(fd.get(k) ?? '').trim()]));
    setSending(true); setError(null);
    try {
      const r = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          items: items.map((i) => ({ variant_id: i.variant_id, quantity: i.quantity })),
          shipping, payment, installments: payment === 'card' ? installments : 1, address, idempotency_key: idem.current!.id,
        }),
      });
      const body = await r.json().catch(() => ({}));
      if (r.status === 401) { router.push('/entrar?next=/checkout'); return; }
      if (!r.ok) throw new Error(body.error || 'Não foi possível fechar o pedido.');
      cart.clear();
      router.push(`/pedido/${body.order_id}`);
    } catch (err) {
      setError((err as Error).message);
      setSending(false);
    }
  }

  const blocked = !quote || loading || quote.issues.length > 0;

  return (
    <form onSubmit={submit} className="grid items-start gap-10 lg:grid-cols-[1.2fr_1fr]" data-testid="checkout">
      <div className="flex flex-col gap-10">
        <fieldset className="grid gap-4 sm:grid-cols-6">
          <legend className="display mb-4 text-[34px]">1 · Entrega</legend>
          <Field id="name" label="Nome de quem recebe" className="sm:col-span-6" defaultValue={defaultName} autoComplete="name" minLength={3} maxLength={120} />
          <Field id="cep" label="CEP" className="sm:col-span-2" inputMode="numeric" autoComplete="postal-code" pattern="\d{5}-?\d{3}" placeholder="00000-000" maxLength={9} />
          <Field id="street" label="Rua" className="sm:col-span-4" autoComplete="address-line1" maxLength={160} />
          <Field id="number" label="Número" className="sm:col-span-2" maxLength={12} />
          <Field id="complement" label="Complemento (opcional)" className="sm:col-span-4" required={false} autoComplete="address-line2" maxLength={80} />
          <Field id="district" label="Bairro" className="sm:col-span-3" maxLength={80} />
          <Field id="city" label="Cidade" className="sm:col-span-2" autoComplete="address-level2" maxLength={80} />
          <div className="field sm:col-span-1">
            <label htmlFor="state" className="label">UF</label>
            <select id="state" name="state" required className="input" defaultValue="MG">{UFS.map((u) => <option key={u}>{u}</option>)}</select>
          </div>
        </fieldset>

        <fieldset className="flex flex-col gap-3">
          <legend className="display mb-4 text-[34px]">2 · Frete</legend>
          {SHIP.map((s) => (
            <label key={s.code} className={`flex min-h-[60px] cursor-pointer items-center gap-4 rounded-[4px] border px-4 transition-colors ${shipping === s.code ? 'border-clay-light bg-elevated' : 'border-line hover:border-line-strong'}`}>
              <input type="radio" name="shipping" value={s.code} checked={shipping === s.code} onChange={() => setShipping(s.code)} className="h-5 w-5 accent-[#c8643b]" />
              <span className="flex flex-1 flex-col"><span className="font-medium">{s.name}</span><span className="text-[13px] text-muted">{s.note}</span></span>
              <span className="num text-[14px]">{quote && quote.shipping.code === s.code ? (quote.shipping.cents ? brl(quote.shipping.cents) : 'Grátis') : ''}</span>
            </label>
          ))}
        </fieldset>

        <fieldset className="flex flex-col gap-3">
          <legend className="display mb-4 text-[34px]">3 · Pagamento</legend>
          <p className="text-[13px] text-muted">Ambiente de demonstração: o pagamento é simulado e nenhum dado de cartão é pedido.</p>
          {([['pix', 'Pix', '5% de desconto · aprovação na hora'], ['card', 'Cartão de crédito', 'Até 10x sem juros']] as const).map(([v, t, n]) => (
            <label key={v} className={`flex min-h-[60px] cursor-pointer items-center gap-4 rounded-[4px] border px-4 transition-colors ${payment === v ? 'border-clay-light bg-elevated' : 'border-line hover:border-line-strong'}`}>
              <input type="radio" name="payment" value={v} checked={payment === v} onChange={() => setPayment(v)} className="h-5 w-5 accent-[#c8643b]" data-testid={`pagar-${v}`} />
              <span className="flex flex-1 flex-col"><span className="font-medium">{t}</span><span className="text-[13px] text-muted">{n}</span></span>
            </label>
          ))}
          {payment === 'card' && quote ? (
            <div className="field max-w-[320px]">
              <label htmlFor="installments" className="label">Parcelas</label>
              <select id="installments" className="input" value={Math.min(installments, quote.max_installments)} onChange={(e) => setInstallments(Number(e.target.value))}>
                {Array.from({ length: quote.max_installments }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>{n}x de {brl(Math.ceil(quote.card_total_cents / n))} sem juros</option>
                ))}
              </select>
            </div>
          ) : null}
        </fieldset>
      </div>

      <aside className="flex flex-col gap-4 rounded-[4px] border border-line bg-surface p-6 lg:sticky lg:top-24" aria-label="Resumo do pedido">
        <span className="display text-[34px]">Resumo</span>
        <ul className="flex flex-col divide-y divide-line">
          {items.map((i) => {
            const l = quote?.lines.find((x) => x.variant_id === i.variant_id);
            const iss = quote?.issues.find((x) => x.variant_id === i.variant_id);
            return (
              <li key={i.variant_id} className="flex justify-between gap-3 py-3 text-[14px]">
                <span className="flex flex-col"><span>{i.quantity}× {i.name}</span><span className="text-[12px] text-muted">{i.label}</span>{iss ? <span className="text-[12px] text-danger">Sem estoque suficiente</span> : null}</span>
                <span className="num">{l ? brl(l.line_total_cents) : '…'}</span>
              </li>
            );
          })}
        </ul>
        {quote ? (
          <dl className="flex flex-col gap-2 border-t border-line pt-4 text-[14px]">
            <div className="flex justify-between"><dt className="text-ink-2">Subtotal</dt><dd className="num">{brl(quote.subtotal_cents)}</dd></div>
            {quote.discount_cents ? <div className="flex justify-between text-ok"><dt>Desconto Pix (5%)</dt><dd className="num">− {brl(quote.discount_cents)}</dd></div> : null}
            <div className="flex justify-between"><dt className="text-ink-2">Frete · {quote.shipping.name}</dt><dd className="num">{quote.shipping.cents ? brl(quote.shipping.cents) : 'Grátis'}</dd></div>
            <div className="mt-2 flex items-baseline justify-between"><dt className="font-medium">Total</dt><dd><CountUp cents={quote.total_cents} className="text-[30px] font-semibold" /></dd></div>
            {payment === 'card' ? <div className="text-right text-[13px] text-muted">{quote.installments}x de {brl(quote.installment_cents)} sem juros</div> : null}
          </dl>
        ) : <p className="text-[14px] text-muted">Calculando…</p>}
        {qErr || error ? <p className="input-error" role="alert">{error ?? qErr}</p> : null}
        <button className="btn btn-clay w-full" disabled={blocked || sending} data-testid="confirmar-pedido">{sending ? 'Reservando as peças…' : payment === 'pix' ? 'Gerar Pix' : 'Pagar com cartão'}</button>
        <p className="text-[12px] text-faint">Preços, frete e desconto são recalculados no servidor ao confirmar. Ao confirmar, as peças ficam reservadas por 30 minutos.</p>
      </aside>
    </form>
  );
}

function Field({ id, label, className, required = true, ...rest }: { id: string; label: string; className?: string; required?: boolean } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={`field ${className ?? ''}`}>
      <label htmlFor={id} className="label">{label}</label>
      <input id={id} name={id} required={required} className="input" {...rest} />
    </div>
  );
}
