import { NextResponse, type NextRequest } from 'next/server';
import { userClient } from '@/lib/supabase/server';
import { env } from '@/lib/env';
import { safeNext } from '@/lib/safe-next';

// Começa o login com Google (OAuth com PKCE pelo Supabase Auth). O verificador PKCE fica em cookie httpOnly.
export async function GET(req: NextRequest) {
  const next = safeNext(req.nextUrl.searchParams.get('next'));
  const sb = await userClient();
  const { data, error } = await sb.auth.signInWithOAuth({
    provider: 'google',
    options: { redirectTo: `${env.siteUrl}/auth/callback?next=${encodeURIComponent(next)}`, skipBrowserRedirect: true },
  });
  if (error || !data.url) return NextResponse.redirect(new URL(`/entrar?erro=google&next=${encodeURIComponent(next)}`, env.siteUrl));
  return NextResponse.redirect(data.url);
}
