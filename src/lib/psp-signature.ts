// Assinatura do webhook do PSP (formato no estilo dos PSPs de mercado):
//   cabeçalho  x-psp-signature: t=<unix>,v1=<hex hmac-sha256(segredo, "<t>.<corpo cru>")>
// Verificação com comparação em tempo constante e janela de 5 minutos contra replay.
import { createHmac, timingSafeEqual } from 'node:crypto';

export const SIGNATURE_TOLERANCE_S = 300;

export function signPayload(secret: string, body: string, timestamp = Math.floor(Date.now() / 1000)): string {
  const v1 = createHmac('sha256', secret).update(`${timestamp}.${body}`).digest('hex');
  return `t=${timestamp},v1=${v1}`;
}

export function verifySignature(secret: string, body: string, header: string | null, now = Math.floor(Date.now() / 1000)):
  { ok: true } | { ok: false; reason: string } {
  if (!header || header.length > 300) return { ok: false, reason: 'sem assinatura' };
  const parts = Object.fromEntries(header.split(',').map((p) => p.trim().split('=')));
  const t = Number(parts.t);
  const v1 = parts.v1;
  if (!Number.isInteger(t) || typeof v1 !== 'string' || !/^[0-9a-f]{64}$/.test(v1)) return { ok: false, reason: 'formato inválido' };
  if (Math.abs(now - t) > SIGNATURE_TOLERANCE_S) return { ok: false, reason: 'fora da janela de tempo' };
  const expected = createHmac('sha256', secret).update(`${t}.${body}`).digest();
  const given = Buffer.from(v1, 'hex');
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) return { ok: false, reason: 'assinatura não confere' };
  return { ok: true };
}
