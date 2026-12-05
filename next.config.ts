import type { NextConfig } from 'next';
import { baseCsp } from './src/lib/csp';

const dev = process.env.NODE_ENV === 'development';
const https = (process.env.SITE_URL || '').startsWith('https');

const security = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  ...(https ? [{ key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' }] : []),
];

const config: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  reactStrictMode: true,
  async headers() {
    return [
      // política-base nas rotas públicas (as privadas recebem a de nonce no proxy)
      { source: '/((?!conta|checkout|pedido|admin|entrar|criar-conta).*)', headers: [...security, { key: 'Content-Security-Policy', value: baseCsp(dev, https) }] },
      { source: '/(conta|checkout|pedido|admin|entrar|criar-conta)/:path*', headers: security },
      { source: '/(conta|checkout|admin|entrar|criar-conta)', headers: security },
      { source: '/media/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      { source: '/api/:path*', headers: [{ key: 'X-Robots-Tag', value: 'noindex' }] },
    ];
  },
};

export default config;
