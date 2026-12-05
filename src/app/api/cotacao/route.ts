import type { NextRequest } from 'next/server';
import { anonClient } from '@/lib/supabase/server';
import { quoteBody } from '@/lib/schemas';
import { clientIp, dbError, handle, HttpError, json, rateLimit, readJson } from '@/lib/http';

// Cotação pública: o servidor calcula preço, desconto, frete e parcelas a partir de variante + quantidade.
export async function POST(req: NextRequest) {
  try {
    if (!(await rateLimit(`quote:${clientIp(req)}`, 120, 60))) throw new HttpError(429, 'Muitas requisições. Aguarde um instante.');
    const parsed = quoteBody.safeParse(await readJson(req));
    if (!parsed.success) throw new HttpError(422, 'Sacola inválida.');
    const b = parsed.data;
    const { data, error } = await anonClient().rpc('quote_cart', { p_items: b.items, p_shipping: b.shipping, p_payment: b.payment, p_installments: b.installments });
    if (error) throw dbError(error);
    return json(data);
  } catch (e) { return handle(e); }
}
