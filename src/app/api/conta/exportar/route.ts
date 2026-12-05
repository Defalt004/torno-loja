import { currentUser } from '@/lib/supabase/server';
import { json } from '@/lib/http';

// LGPD (art. 18): o titular baixa uma cópia dos próprios dados em JSON.
export async function GET() {
  const { sb, user } = await currentUser();
  if (!user) return json({ error: 'não autenticado' }, 401);
  const { data, error } = await sb.rpc('export_my_data');
  if (error) return json({ error: 'falha ao exportar' }, 500);
  return new Response(JSON.stringify(data, null, 2), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'content-disposition': 'attachment; filename="meus-dados-torno.json"',
      'cache-control': 'no-store',
    },
  });
}
