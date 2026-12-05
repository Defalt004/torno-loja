import 'server-only';
// Cliente do PSP. Aqui o "PSP" é um sandbox simulado dentro do próprio app (loja fictícia):
// cria cobranças numa tabela só do service_role e, quando o pagamento é simulado, envia um
// webhook ASSINADO para /api/webhooks/psp, exatamente como um PSP real faria.
// Trocar por um PSP real = reimplementar createCharge e simulate com a API do provedor.
import { randomBytes } from 'node:crypto';
import { env } from '@/lib/env';
import { serviceClient } from '@/lib/supabase/server';
import { signPayload } from '@/lib/psp-signature';

const id = (p: string) => `${p}_${randomBytes(12).toString('base64url')}`;

export type Charge = { id: string; status: 'pending' | 'approved' | 'declined'; method: 'pix' | 'card'; amount_cents: number; pix_code: string | null };

function pixCode(amountCents: number, ref: string) {
  // "copia e cola" de DEMONSTRAÇÃO (não é BR Code válido de banco)
  return `00020126SANDBOX0014BR.GOV.BCB.PIX0136torno-demo-${ref.slice(0, 8)}5204000053039865406${(amountCents / 100).toFixed(2)}5802BR5905TORNO6014BELO HORIZONTE62070503***6304DEMO`;
}

export async function createCharge(orderId: string, amountCents: number, method: 'pix' | 'card'): Promise<Charge> {
  const sb = serviceClient();
  const existing = await sb.from('psp_sandbox_charges').select('id, status, method, amount_cents, pix_code').eq('merchant_ref', orderId).maybeSingle();
  if (existing.data) return existing.data as Charge; // idempotente por pedido
  const charge = { id: id('pay'), merchant_ref: orderId, amount_cents: amountCents, method, pix_code: method === 'pix' ? pixCode(amountCents, orderId) : null };
  const { error } = await sb.from('psp_sandbox_charges').insert(charge);
  if (error) throw new Error('psp: falha ao criar cobrança');
  return { ...charge, status: 'pending' };
}

export async function getCharge(paymentId: string) {
  const { data } = await serviceClient().from('psp_sandbox_charges').select('id, status, method, amount_cents, pix_code, merchant_ref').eq('id', paymentId).maybeSingle();
  return data as (Charge & { merchant_ref: string }) | null;
}

/** Simula a aprovação/recusa no PSP e dispara o webhook assinado. */
export async function simulate(paymentId: string, outcome: 'approved' | 'declined') {
  const sb = serviceClient();
  const { data: c } = await sb.from('psp_sandbox_charges').update({ status: outcome }).eq('id', paymentId).eq('status', 'pending').select('id, amount_cents, merchant_ref').maybeSingle();
  if (!c) return { sent: false };
  const event = {
    id: id('evt'),
    type: outcome === 'approved' ? 'payment.approved' : 'payment.declined',
    data: { payment_id: c.id, amount_cents: c.amount_cents, merchant_ref: c.merchant_ref },
    created: Math.floor(Date.now() / 1000),
  };
  const body = JSON.stringify(event);
  const target = process.env.PSP_WEBHOOK_URL || 'http://127.0.0.1:' + (process.env.PORT || '3080') + '/api/webhooks/psp';
  const res = await fetch(target, {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-psp-signature': signPayload(env.pspWebhookSecret, body) },
    body,
  });
  return { sent: res.ok };
}
