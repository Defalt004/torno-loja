import type { NextRequest } from 'next/server';
import { currentUser } from '@/lib/supabase/server';
import { json } from '@/lib/http';

// Status do pedido para a tela de pagamento. RLS garante que só o dono (ou admin) lê.
export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) return json({ error: 'não encontrado' }, 404);
  const { sb, user } = await currentUser();
  if (!user) return json({ error: 'não autenticado' }, 401);
  const { data } = await sb.from('orders').select('status').eq('id', id).maybeSingle();
  if (!data) return json({ error: 'não encontrado' }, 404);
  return json({ status: data.status });
}
