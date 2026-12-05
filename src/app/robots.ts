import type { MetadataRoute } from 'next';

// Loja de demonstração: bloqueia indexação. Para virar loja real, trocar por allow: '/' e remover o noindex do layout.
export default function robots(): MetadataRoute.Robots {
  const site = process.env.SITE_URL || 'http://localhost:3080';
  return { rules: [{ userAgent: '*', disallow: '/' }], sitemap: `${site}/sitemap.xml` };
}
