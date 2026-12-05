import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { requireAdmin } from '@/lib/supabase/server';

export const metadata: Metadata = { title: 'Painel', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, isAdmin } = await requireAdmin();
  if (!user) redirect('/entrar?next=/admin');
  if (!isAdmin) notFound(); // não revela que o painel existe
  return (
    <div className="wrap py-10">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
        <span className="display text-[40px]">Painel do ateliê</span>
        <nav aria-label="Painel" className="flex gap-2">
          <Link href="/admin" className="btn btn-ghost min-h-[44px]">Resumo</Link>
          <Link href="/admin/pedidos" className="btn btn-ghost min-h-[44px]">Pedidos</Link>
          <Link href="/admin/produtos" className="btn btn-ghost min-h-[44px]">Produtos e estoque</Link>
        </nav>
      </div>
      {children}
    </div>
  );
}
