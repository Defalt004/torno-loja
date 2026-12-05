import 'server-only';
import { NextResponse, type NextRequest } from 'next/server';
import { env } from '@/lib/env';
import { serviceClient } from '@/lib/supabase/server';

export const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  NextResponse.json(body, { status, headers: { 'cache-control': 'no-store', ...headers } });

/** IP do cliente. Atrás de proxy confiável, o primeiro valor de x-forwarded-for; senão x-real-ip. */
export function clientIp(req: NextRequest) {
  const xf = req.headers.get('x-forwarded-for');
  const ip = (xf?.split(',')[0] || req.headers.get('x-real-ip') || 'desconhecido').trim();
  return ip.slice(0, 64);
}

/** Proteção CSRF para POST com cookie: só aceita a própria origem. */
export function sameOrigin(req: NextRequest) {
  const site = req.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin' && site !== 'none') return false;
  const origin = req.headers.get('origin');
  if (!origin) return site === 'same-origin';
  try {
    const o = new URL(origin);
    const host = req.headers.get('x-forwarded-host') || req.headers.get('host');
    return o.host === host || o.origin === new URL(env.siteUrl).origin;
  } catch { return false; }
}

/** Lê JSON com limite de tamanho (evita corpo gigante). */
export async function readJson(req: NextRequest, max = 16_000): Promise<unknown> {
  const len = Number(req.headers.get('content-length') || 0);
  if (len > max) throw new HttpError(413, 'Requisição grande demais.');
  if (!(req.headers.get('content-type') || '').includes('application/json')) throw new HttpError(415, 'Envie JSON.');
  const text = await req.text();
  if (text.length > max) throw new HttpError(413, 'Requisição grande demais.');
  try { return JSON.parse(text); } catch { throw new HttpError(400, 'JSON inválido.'); }
}

export class HttpError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

/** Limite por janela no Postgres (vale para várias instâncias do app). */
export async function rateLimit(bucket: string, max: number, windowSeconds: number) {
  const { data, error } = await serviceClient().rpc('hit_rate_limit', { p_bucket: bucket, p_max: max, p_window_seconds: windowSeconds });
  if (error) return true; // se o limitador falhar, não derruba a loja; o banco ainda tem limite próprio no pedido
  return data === true;
}

/** Traduz erros do Postgres para mensagens seguras (sem detalhes internos). */
export function dbError(e: { code?: string; message?: string } | null) {
  switch (e?.code) {
    case '22023': return new HttpError(422, 'Dados inválidos. Revise a sacola e o endereço.');
    case '42501': return new HttpError(401, 'Entre na sua conta para continuar.');
    case 'P0409': return new HttpError(409, 'Alguma peça acabou enquanto você decidia. Revise a sacola.');
    case 'P0429': return new HttpError(429, 'Muitas tentativas. Aguarde alguns minutos.');
    default: return new HttpError(500, 'Não foi possível concluir agora. Tente de novo.');
  }
}

export function handle(e: unknown) {
  if (e instanceof HttpError) return json({ error: e.message }, e.status);
  console.error('erro inesperado', e instanceof Error ? e.message : e);
  return json({ error: 'Erro inesperado.' }, 500);
}
