import { NextResponse, type NextRequest } from 'next/server';
import { userClient } from '@/lib/supabase/server';
import { env } from '@/lib/env';
import { safeNext } from '@/lib/safe-next';

// Volta do Google: troca o código pela sessão (cookie httpOnly) e segue para a página pedida.
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get('code');
  const next = safeNext(req.nextUrl.searchParams.get('next'));
  if (code && code.length < 500) {
    const sb = await userClient();
    const { error } = await sb.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, env.siteUrl));
  }
  return NextResponse.redirect(new URL(`/entrar?erro=google&next=${encodeURIComponent(next)}`, env.siteUrl));
}
