import type { NextRequest } from 'next/server';
import { anonClient } from '@/lib/supabase/server';
import { json } from '@/lib/http';

// Estoque ao vivo por produto, com cache curto (10 s) para aguentar pico de acesso.
export async function GET(_req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!/^[a-z0-9-]{2,80}$/.test(slug)) return json({ error: 'não encontrado' }, 404);
  const { data, error } = await anonClient().from('products').select('product_variants(id, stock)').eq('slug', slug).maybeSingle();
  if (error || !data) return json({ error: 'não encontrado' }, 404);
  const stock = Object.fromEntries((data.product_variants as { id: string; stock: number }[]).map((v) => [v.id, v.stock]));
  return json({ stock }, 200, { 'cache-control': 'public, s-maxage=10, stale-while-revalidate=30' });
}
