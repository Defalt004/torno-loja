import type { NextRequest } from 'next/server';
import { currentUser, serviceClient } from '@/lib/supabase/server';
import { checkoutBody } from '@/lib/schemas';
import { createCharge } from '@/lib/psp';
import { clientIp, dbError, handle, HttpError, json, rateLimit, readJson, sameOrigin } from '@/lib/http';

// Fecha o pedido: valida, reserva estoque e calcula o total NO BANCO (create_order), depois abre a cobrança no PSP.
// O pedido só vira "pago" quando o webhook assinado do PSP chega.
export async function POST(req: NextRequest) {
  try {
    if (!sameOrigin(req)) throw new HttpError(403, 'Origem não permitida.');
    if (!(await rateLimit(`checkout:${clientIp(req)}`, 20, 600))) throw new HttpError(429, 'Muitas tentativas. Aguarde alguns minutos.');
    const { sb, user } = await currentUser();
    if (!user) throw new HttpError(401, 'Entre na sua conta para fechar o pedido.');
    const parsed = checkoutBody.safeParse(await readJson(req));
    if (!parsed.success) throw new HttpError(422, 'Revise o endereço e a sacola.');
    const b = parsed.data;

    const { data, error } = await sb.rpc('create_order', {
      p_items: b.items, p_shipping: b.shipping, p_payment: b.payment, p_installments: b.installments,
      p_address: b.address, p_idempotency_key: b.idempotency_key,
    });
    if (error) throw dbError(error);
    const order = data as { order_id: string; total_cents: number; replayed: boolean };

    const charge = await createCharge(order.order_id, order.total_cents, b.payment);
    await serviceClient().rpc('attach_psp_payment', { p_order_id: order.order_id, p_psp_payment_id: charge.id });
    return json({ order_id: order.order_id, replayed: order.replayed }, order.replayed ? 200 : 201);
  } catch (e) { return handle(e); }
}
