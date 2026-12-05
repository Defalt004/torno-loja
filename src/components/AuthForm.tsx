'use client';
import Link from 'next/link';
import { useActionState } from 'react';
import { signIn, signUp, type AuthState } from '@/app/actions-auth';

export function AuthForm({ mode, next }: { mode: 'entrar' | 'criar'; next: string }) {
  const [state, action, pending] = useActionState<AuthState, FormData>(mode === 'entrar' ? signIn : signUp, undefined);
  return (
    <form action={action} className="flex flex-col gap-5" noValidate={false}>
      <input type="hidden" name="next" value={next} />
      {mode === 'criar' ? (
        <div className="field">
          <label htmlFor="name" className="label">Nome</label>
          <input id="name" name="name" autoComplete="name" required minLength={2} maxLength={120} className="input" />
        </div>
      ) : null}
      <div className="field">
        <label htmlFor="email" className="label">E-mail</label>
        <input id="email" name="email" type="email" autoComplete="email" required maxLength={160} defaultValue={state?.email} className="input" aria-invalid={!!state?.error} />
      </div>
      <div className="field">
        <label htmlFor="password" className="label">Senha</label>
        <input id="password" name="password" type="password" autoComplete={mode === 'entrar' ? 'current-password' : 'new-password'} required minLength={mode === 'entrar' ? 8 : 10} maxLength={72} className="input" aria-invalid={!!state?.error} />
        {mode === 'criar' ? <span className="text-[13px] text-muted">Pelo menos 10 caracteres.</span> : null}
      </div>
      {mode === 'criar' ? (
        <>
          <label className="flex items-start gap-3 text-[14px] text-ink-2">
            <input type="checkbox" name="terms" required className="mt-1 h-5 w-5 accent-[#c8643b]" />
            <span>Li a <Link href="/privacidade" className="text-clay-light underline">política de privacidade</Link> e concordo com o uso dos meus dados para processar pedidos.</span>
          </label>
          <label className="flex items-start gap-3 text-[14px] text-ink-2">
            <input type="checkbox" name="marketing" className="mt-1 h-5 w-5 accent-[#c8643b]" />
            <span>Quero receber novidades das fornadas por e-mail (opcional, dá para cancelar quando quiser).</span>
          </label>
        </>
      ) : null}
      {state?.error ? <p className="input-error shake" role="alert">{state.error}</p> : null}
      <button className="btn btn-clay w-full" disabled={pending} data-testid="enviar-auth">{pending ? 'Aguarde…' : mode === 'entrar' ? 'Entrar' : 'Criar conta'}</button>
      <p className="text-[14px] text-ink-2">
        {mode === 'entrar' ? <>Primeira compra? <Link href={`/criar-conta?next=${encodeURIComponent(next)}`} className="text-clay-light underline">Crie sua conta</Link></> : <>Já tem conta? <Link href={`/entrar?next=${encodeURIComponent(next)}`} className="text-clay-light underline">Entre</Link></>}
      </p>
    </form>
  );
}
