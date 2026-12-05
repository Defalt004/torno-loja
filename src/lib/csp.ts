// Política de conteúdo. Páginas públicas são estáticas/ISR (cache de CDN), então usam a política-base
// (scripts só da própria origem + inline do Next). Páginas com sessão (conta, checkout, pedido, admin, login)
// são dinâmicas e recebem nonce por requisição com 'strict-dynamic', sem 'unsafe-inline' para script.
export function baseCsp(dev: boolean, https: boolean) {
  return [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    `connect-src 'self'${dev ? ' ws:' : ''}`,
    "worker-src 'self' blob:",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    https ? 'upgrade-insecure-requests' : '',
  ].filter(Boolean).join('; ');
}

export function nonceCsp(nonce: string, dev: boolean, https: boolean) {
  return baseCsp(dev, https).replace(
    /script-src [^;]+/,
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${dev ? " 'unsafe-eval'" : ''}`,
  );
}

export const PRIVATE_PATHS = /^\/(conta|checkout|pedido|admin|entrar|criar-conta)(\/|$)/;
