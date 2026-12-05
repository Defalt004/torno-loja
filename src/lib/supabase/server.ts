import 'server-only';
import { cookies } from 'next/headers';
import { createServerClient } from '@supabase/ssr';
import { createClient } from '@supabase/supabase-js';
import { env } from '@/lib/env';

/** Cliente com a sessão do visitante (cookies httpOnly). RLS vale como o usuário logado. */
export async function userClient() {
  const store = await cookies();
  return createServerClient(env.supabaseUrl, env.publishableKey, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          for (const { name, value, options } of list) {
            store.set(name, value, { ...options, httpOnly: true, sameSite: 'lax', secure: env.siteUrl.startsWith('https'), path: '/' });
          }
        } catch {
          // chamado de Server Component: a renovação de sessão acontece no proxy
        }
      },
    },
  });
}

/** Cliente anônimo sem cookies: catálogo público, pode ficar em cache. */
export function anonClient() {
  return createClient(env.supabaseUrl, env.publishableKey, { auth: { persistSession: false, autoRefreshToken: false } });
}

/** Cliente de serviço: SÓ no servidor, só para webhook do PSP e limite de requisições. */
export function serviceClient() {
  return createClient(env.supabaseUrl, env.secretKey, { auth: { persistSession: false, autoRefreshToken: false } });
}

export async function currentUser() {
  const sb = await userClient();
  const { data } = await sb.auth.getUser();
  return { sb, user: data.user };
}

export async function requireAdmin() {
  const { sb, user } = await currentUser();
  if (!user) return { sb, user: null, isAdmin: false } as const;
  const { data } = await sb.rpc('is_admin');
  return { sb, user, isAdmin: data === true } as const;
}
