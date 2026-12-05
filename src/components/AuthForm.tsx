'use client';
import Link from 'next/link';
import { useActionState } from 'react';
import { signIn, signUp, type AuthState } from '@/app/actions-auth';

export function AuthForm({ mode, next, googleError = false }: { mode: 'entrar' | 'criar'; next: string; googleError?: boolean }) {
  const [state, action, pending] = useActionState<AuthState, FormData>(mode === 'entrar' ? signIn : signUp, undefined);
  return (
    <div className="flex flex-col gap-5">
    {googleError ? <p className="input-error" role="alert">Não foi possível entrar com Google agora. Tente de novo ou use e-mail e senha.</p> : null}
    <a href={`/auth/google?next=${encodeURIComponent(next)}`} className="btn btn-ghost w-full gap-3" data-testid="entrar-google">
      <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
        <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
        <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
        <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z" />
        <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
      </svg>
      {mode === 'entrar' ? 'Entrar com Google' : 'Criar conta com Google'}
    </a>
    <div className="flex items-center gap-3 text-[13px] text-muted" aria-hidden="true"><span className="h-px flex-1 bg-line" />ou com e-mail<span className="h-px flex-1 bg-line" /></div>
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
    </div>
  );
}
