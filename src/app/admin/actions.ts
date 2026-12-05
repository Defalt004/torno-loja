'use server';
import { revalidatePath, updateTag } from 'next/cache';
import { z } from 'zod';
import { requireAdmin } from '@/lib/supabase/server';
import { CATALOG_TAG } from '@/lib/catalog';

export type AdminState = { ok?: string; error?: string } | undefined;

// Toda ação confere o papel no servidor E o banco confere de novo (RLS + função is_admin).
async function guard() {
  const a = await requireAdmin();
  if (!a.user || !a.isAdmin) throw new Error('não autorizado');
  return a.sb;
}

const money = z.string().trim().regex(/^\d{1,6}([.,]\d{1,2})?$/).transform((s) => Math.round(Number(s.replace(',', '.')) * 100));

export async function saveProduct(_: AdminState, form: FormData): Promise<AdminState> {
  try {
    const sb = await guard();
    const slug = z.string().regex(/^[a-z0-9-]{2,80}$/).parse(form.get('slug'));
    const { data: prod } = await sb.from('products').select('id').eq('slug', slug).single();
    if (!prod) return { error: 'Produto não encontrado.' };
    const up = await sb.from('products').update({ active: form.get('active') === 'on', featured: form.get('featured') === 'on' }).eq('id', prod.id);
    if (up.error) return { error: 'Sem permissão para salvar.' };
    const ids = form.getAll('variant_id').map(String);
    for (const id of ids) {
      if (!/^[0-9a-f-]{36}$/i.test(id)) continue;
      const price = money.safeParse(form.get(`price_${id}`));
      const stock = z.coerce.number().int().min(0).max(99999).safeParse(form.get(`stock_${id}`));
      if (!price.success || price.data < 100 || !stock.success) return { error: 'Preço ou estoque inválido em alguma variante.' };
      const r = await sb.from('product_variants').update({ price_cents: price.data, stock: stock.data, active: form.get(`active_${id}`) === 'on' }).eq('id', id).eq('product_id', prod.id);
      if (r.error) return { error: 'Não foi possível salvar uma variante.' };
    }
    updateTag(CATALOG_TAG);
    revalidatePath(`/p/${slug}`);
    return { ok: 'Salvo. A loja já mostra os novos valores.' };
  } catch {
    return { error: 'Não autorizado.' };
  }
}

const statusBody = z.object({ id: z.uuid(), status: z.enum(['shipped', 'delivered', 'canceled']) });

export async function setOrderStatus(form: FormData) {
  const sb = await guard();
  const p = statusBody.safeParse({ id: form.get('id'), status: form.get('status') });
  if (!p.success) return;
  await sb.rpc('admin_set_order_status', { p_order_id: p.data.id, p_status: p.data.status });
  updateTag(CATALOG_TAG); // cancelamento devolve estoque
  revalidatePath('/admin/pedidos');
}
