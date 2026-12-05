'use server';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { userClient, serviceClient } from '@/lib/supabase/server';

export type AuthState = { error?: string; email?: string } | undefined;

const safeNext = (v: FormDataEntryValue | null) => {
  const s = typeof v === 'string' ? v : '';
  return /^\/(?!\/)[a-z0-9/_-]{0,60}$/i.test(s) ? s : '/conta'; // só caminhos internos (evita open redirect)
};

async function limited(kind: string, max: number) {
  const h = await headers();
  const ip = (h.get('x-forwarded-for')?.split(',')[0] || h.get('x-real-ip') || 'x').trim().slice(0, 64);
  const { data, error } = await serviceClient().rpc('hit_rate_limit', { p_bucket: `${kind}:${ip}`, p_max: max, p_window_seconds: 600 });
  return !error && data === false;
}

const login = z.object({ email: z.email().max(160), password: z.string().min(8).max(72) });

export async function signIn(_: AuthState, form: FormData): Promise<AuthState> {
  const email = String(form.get('email') ?? '').trim().toLowerCase();
  if (await limited('login', 10)) return { error: 'Muitas tentativas. Aguarde alguns minutos.', email };
  const p = login.safeParse({ email, password: form.get('password') });
  if (!p.success) return { error: 'E-mail ou senha inválidos.', email };
  const sb = await userClient();
  const { error } = await sb.auth.signInWithPassword(p.data);
  if (error) return { error: 'E-mail ou senha inválidos.', email }; // mesma mensagem: não revela se o e-mail existe
  redirect(safeNext(form.get('next')));
}

const signup = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.email().max(160),
  password: z.string().min(10, 'A senha precisa de pelo menos 10 caracteres.').max(72),
  terms: z.literal('on', { error: 'Aceite a política de privacidade para criar a conta.' }),
  marketing: z.string().optional(),
});

export async function signUp(_: AuthState, form: FormData): Promise<AuthState> {
  const email = String(form.get('email') ?? '').trim().toLowerCase();
  if (await limited('signup', 5)) return { error: 'Muitas tentativas. Aguarde alguns minutos.', email };
  const p = signup.safeParse({ name: form.get('name'), email, password: form.get('password'), terms: form.get('terms') ?? undefined, marketing: form.get('marketing') ?? undefined });
  if (!p.success) return { error: p.error.issues[0]?.message?.startsWith('A ') ? p.error.issues[0].message : 'Revise nome, e-mail e senha (mínimo de 10 caracteres).', email };
  const sb = await userClient();
  const { data, error } = await sb.auth.signUp({ email: p.data.email, password: p.data.password, options: { data: { full_name: p.data.name } } });
  if (error) return { error: error.message.includes('already') ? 'Não foi possível criar a conta com esse e-mail.' : 'Não foi possível criar a conta agora.', email };
  if (data.user && p.data.marketing === 'on') await sb.from('profiles').update({ marketing_opt_in: true }).eq('id', data.user.id);
  redirect(safeNext(form.get('next')));
}

export async function signOut() {
  const sb = await userClient();
  await sb.auth.signOut();
  redirect('/');
}
