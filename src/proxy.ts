import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { nonceCsp } from '@/lib/csp';

// Roda só nas rotas com sessão: renova o cookie do Supabase e aplica CSP com nonce.
// As rotas públicas ficam fora para continuarem cacheáveis.
export async function proxy(req: NextRequest) {
  const dev = process.env.NODE_ENV === 'development';
  const https = (process.env.SITE_URL || '').startsWith('https');
  const nonce = Buffer.from(crypto.randomUUID()).toString('base64');
  const csp = nonceCsp(nonce, dev, https);

  const headers = new Headers(req.headers);
  headers.set('x-nonce', nonce);
  headers.set('content-security-policy', csp);
  let res = NextResponse.next({ request: { headers } });

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (url && key) {
    const sb = createServerClient(url, key, {
      cookies: {
        getAll: () => req.cookies.getAll(),
        setAll: (list) => {
          for (const { name, value } of list) req.cookies.set(name, value);
          res = NextResponse.next({ request: { headers } });
          for (const { name, value, options } of list) res.cookies.set(name, value, { ...options, httpOnly: true, sameSite: 'lax', secure: https, path: '/' });
        },
      },
    });
    await sb.auth.getUser(); // valida o JWT no servidor de auth e renova se preciso
  }
  res.headers.set('content-security-policy', csp);
  res.headers.set('cache-control', 'private, no-store');
  return res;
}

export const config = {
  matcher: [
    { source: '/(conta|checkout|pedido|admin|entrar|criar-conta)/:path*', missing: [{ type: 'header', key: 'next-router-prefetch' }] },
    { source: '/(conta|checkout|admin|entrar|criar-conta)', missing: [{ type: 'header', key: 'next-router-prefetch' }] },
  ],
};

