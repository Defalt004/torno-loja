import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/supabase/server';
import { CheckoutForm } from '@/components/CheckoutForm';

export const metadata: Metadata = { title: 'Fechar pedido', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function CheckoutPage() {
  const { sb, user } = await currentUser();
  if (!user) redirect('/entrar?next=/checkout');
  const { data: profile } = await sb.from('profiles').select('full_name').eq('id', user.id).maybeSingle();
  return (
    <section className="wrap py-12 md:py-16" aria-labelledby="ck">
      <h1 id="ck" className="display mb-10 text-[clamp(52px,7vw,104px)]">Fechar pedido</h1>
      <CheckoutForm defaultName={profile?.full_name ?? ''} />
    </section>
  );
}
