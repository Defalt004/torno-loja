import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/supabase/server';
import { AdminProductForm } from '@/components/AdminProductForm';

export default async function AdminProduct({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!/^[a-z0-9-]{2,80}$/.test(slug)) notFound();
  const { sb } = await requireAdmin();
  const { data: p } = await sb.from('products').select('slug, name, active, featured, product_variants(id, sku, glaze_code, size_code, price_cents, stock, active, glazes(name))').eq('slug', slug).maybeSingle();
  if (!p) notFound();
  const variants = (p.product_variants as unknown as { id: string; sku: string; size_code: string; price_cents: number; stock: number; active: boolean; glazes: { name: string } }[])
    .map((v) => ({ id: v.id, sku: v.sku, glaze: v.glazes.name, size: v.size_code, price_cents: v.price_cents, stock: v.stock, active: v.active }))
    .sort((a, b) => a.sku.localeCompare(b.sku));
  return (
    <section aria-labelledby="ed" className="flex flex-col gap-6">
      <Link href="/admin/produtos" className="link-draw w-fit text-[14px] text-muted">← Produtos</Link>
      <h2 id="ed" className="display text-[44px]">{p.name}</h2>
      <AdminProductForm slug={p.slug} active={p.active} featured={p.featured} variants={variants} />
      <p className="text-[13px] text-faint">Cada alteração fica registrada no log de auditoria (quem, quando, antes e depois).</p>
    </section>
  );
}
