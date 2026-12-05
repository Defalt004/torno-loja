import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/supabase/server';
import { AuthForm } from '@/components/AuthForm';

export const metadata: Metadata = { title: 'Entrar', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string; erro?: string }> }) {
  const { next, erro } = await searchParams;
  const safe = typeof next === 'string' && /^\/(?!\/)[a-z0-9/_-]{0,60}$/i.test(next) ? next : '/conta';
  const { user } = await currentUser();
  if (user) redirect(safe);
  return (
    <section className="wrap grid gap-12 py-16 md:grid-cols-2 md:py-24">
      <h1 className="display text-[clamp(52px,7vw,104px)]">{'Entre para\nfechar o pedido'.split('\n').map((l, i) => <span key={i} className="block">{l}</span>)}</h1>
      <div className="max-w-[440px] rounded-[4px] border border-line bg-surface p-6 md:p-8">
        <AuthForm mode="entrar" next={safe} googleError={erro === 'google'} />
      </div>
    </section>
  );
}
