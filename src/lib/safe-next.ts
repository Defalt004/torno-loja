/** Só aceita caminhos internos (evita redirecionamento aberto para outro site). */
export function safeNext(v: unknown, fallback = '/conta') {
  const s = typeof v === 'string' ? v : '';
  return /^\/(?!\/)[a-z0-9/_-]{0,60}$/i.test(s) ? s : fallback;
}
