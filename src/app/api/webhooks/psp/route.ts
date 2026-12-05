import type { NextRequest } from 'next/server';
import { env } from '@/lib/env';
import { serviceClient } from '@/lib/supabase/server';
import { verifySignature } from '@/lib/psp-signature';
import { webhookEvent } from '@/lib/schemas';
import { json } from '@/lib/http';

// Webhook do PSP: assinatura HMAC + janela de tempo, evento validado, aplicação idempotente no banco.
export async function POST(req: NextRequest) {
  const body = await req.text();
  if (body.length > 10_000) return json({ error: 'grande demais' }, 413);
  const sig = verifySignature(env.pspWebhookSecret, body, req.headers.get('x-psp-signature'));
  if (!sig.ok) return json({ error: 'assinatura inválida' }, 400);
  let evt;
  try { evt = webhookEvent.parse(JSON.parse(body)); } catch { return json({ error: 'evento inválido' }, 400); }
  const { data, error } = await serviceClient().rpc('apply_payment_event', {
    p_event_id: evt.id, p_type: evt.type, p_psp_payment_id: evt.data.payment_id, p_amount_cents: evt.data.amount_cents, p_payload: evt,
  });
  if (error) return json({ error: 'falha ao processar' }, 500); // o PSP tenta de novo
  return json({ received: true, outcome: data });
}
