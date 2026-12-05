import type { NextRequest } from 'next/server';
import { z } from 'zod';
import { currentUser } from '@/lib/supabase/server';
import { getCharge, simulate } from '@/lib/psp';
import { handle, HttpError, json, readJson, sameOrigin } from '@/lib/http';

// Só existe em modo sandbox: o "banco" aprova ou recusa a cobrança de um pedido DO PRÓPRIO usuário.
const body = z.object({ order_id: z.uuid(), outcome: z.enum(['approved', 'declined']) }).strict();

export async function POST(req: NextRequest) {
  try {
    if (process.env.PSP_MODE === 'live') throw new HttpError(404, 'não encontrado');
    if (!sameOrigin(req)) throw new HttpError(403, 'Origem não permitida.');
    const { sb, user } = await currentUser();
    if (!user) throw new HttpError(401, 'Entre na sua conta.');
    const parsed = body.safeParse(await readJson(req));
    if (!parsed.success) throw new HttpError(422, 'Pedido inválido.');
    const { data: order } = await sb.from('orders').select('id, psp_payment_id, status, user_id').eq('id', parsed.data.order_id).maybeSingle();
    if (!order || order.user_id !== user.id || !order.psp_payment_id) throw new HttpError(404, 'Pedido não encontrado.');
    const charge = await getCharge(order.psp_payment_id);
    if (!charge || charge.merchant_ref !== order.id) throw new HttpError(404, 'Cobrança não encontrada.');
    const r = await simulate(charge.id, parsed.data.outcome);
    return json({ ok: r.sent });
  } catch (e) { return handle(e); }
}
