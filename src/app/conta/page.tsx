import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { currentUser } from '@/lib/supabase/server';
import { signOut } from '@/app/actions-auth';
import { brl } from '@/lib/money';
import { STATUS_LABEL, STATUS_TONE } from '@/lib/orders';
import { requestDeletion, setMarketing } from './actions';

export const metadata: Metadata = { title: 'Minha conta', robots: { index: false } };
export const dynamic = 'force-dynamic';

export default async function AccountPage() {
  const { sb, user } = await currentUser();
  if (!user) redirect('/entrar?next=/conta');
  const [{ data: profile }, { data: orders }, { data: reqs }] = await Promise.all([
    sb.from('profiles').select('full_name, role, marketing_opt_in').eq('id', user.id).maybeSingle(),
    sb.from('orders').select('id, number, status, total_cents, created_at').eq('user_id', user.id).order('created_at', { ascending: false }).limit(50),
    sb.from('privacy_requests').select('kind, status, created_at').eq('user_id', user.id),
  ]);
  const deletion = reqs?.find((r) => r.kind === 'delete' && r.status === 'open');

  return (
    <section className="wrap grid items-start gap-12 py-12 md:py-16 lg:grid-cols-[1.4fr_1fr]" aria-labelledby="conta">
      <div className="flex flex-col gap-8">
        <div>
          <span className="kicker">{user.email}</span>
          <h1 id="conta" className="display mt-3 text-[clamp(52px,7vw,104px)]">Olá, {(profile?.full_name || 'cliente').split(' ')[0]}</h1>
        </div>
        <div>
          <h2 className="display mb-4 text-[34px]">Pedidos</h2>
          {orders?.length ? (
            <ul className="flex flex-col divide-y divide-line border-y border-line">
              {orders.map((o) => (
                <li key={o.id}>
                  <Link href={`/pedido/${o.id}`} className="flex min-h-[64px] flex-wrap items-center justify-between gap-3 py-3 hover:text-clay-light">
                    <span className="flex flex-col"><span className="font-medium">Pedido nº {o.number}</span><span className="text-[13px] text-muted">{new Date(o.created_at).toLocaleDateString('pt-BR', { timeZone: 'America/Sao_Paulo' })}</span></span>
                    <span className={`text-[14px] ${STATUS_TONE[o.status]}`}>{STATUS_LABEL[o.status]}</span>
                    <span className="num font-semibold">{brl(o.total_cents)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : <p className="voice text-[24px] text-ink-2">Nenhum pedido ainda. <Link href="/loja" className="text-clay-light underline">Ver as peças</Link></p>}
        </div>
      </div>
      <aside className="flex flex-col gap-6 rounded-[4px] border border-line bg-surface p-6" aria-label="Privacidade e dados">
        <h2 className="display text-[30px]">Seus dados</h2>
        {profile?.role === 'admin' ? <Link href="/admin" className="btn btn-clay">Abrir o painel</Link> : null}
        <form action={setMarketing} className="flex flex-col gap-3">
          <label className="flex items-start gap-3 text-[14px] text-ink-2">
            <input type="checkbox" name="marketing" defaultChecked={profile?.marketing_opt_in} className="mt-1 h-5 w-5 accent-[#c8643b]" />
            Receber novidades das fornadas por e-mail
          </label>
          <button className="btn btn-ghost w-fit">Salvar preferência</button>
        </form>
        <div className="flex flex-col gap-2 border-t border-line pt-5">
          <span className="label">LGPD</span>
          <a href="/api/conta/exportar" className="btn btn-ghost w-fit" download>Baixar meus dados (JSON)</a>
          {deletion ? (
            <p className="text-[14px] text-warn" role="status">Pedido de exclusão recebido em {new Date(deletion.created_at).toLocaleDateString('pt-BR')}. Respondemos em até 15 dias.</p>
          ) : (
            <form action={requestDeletion}><button className="btn btn-ghost w-fit text-danger">Pedir exclusão da conta</button></form>
          )}
          <p className="text-[12px] text-faint">Notas e pedidos pagos são guardados pelo prazo fiscal; o resto é apagado.</p>
        </div>
        <form action={signOut} className="border-t border-line pt-5"><button className="btn btn-ghost">Sair</button></form>
      </aside>
    </section>
  );
}
