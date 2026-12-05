import type { Metadata, Viewport } from 'next';
import { Barlow_Condensed, Inter, Newsreader } from 'next/font/google';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CartDrawer } from '@/components/CartDrawer';
import { MotionRoot } from '@/components/MotionRoot';
import './globals.css';

const barlow = Barlow_Condensed({ subsets: ['latin'], weight: ['700', '800'], variable: '--font-barlow', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const newsreader = Newsreader({ subsets: ['latin'], style: ['italic'], weight: ['400'], variable: '--font-newsreader', display: 'swap' });

const site = process.env.SITE_URL || 'http://localhost:3080';

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: 'TORNO · cerâmica, vidro e luz feitos no torno', template: '%s · TORNO' },
  description: 'Loja de objetos para casa feitos no torno: vasos, louça de mesa, vidro soprado, luminárias de barro e velas. Pix com 5% de desconto e até 10x sem juros.',
  openGraph: {
    type: 'website', locale: 'pt_BR', siteName: 'TORNO', url: site,
    images: [{ url: `${site}/share.jpg`, width: 1200, height: 630, alt: 'Vaso de cerâmica TORNO sobre fundo escuro' }],
  },
  robots: { index: false, follow: false }, // loja de demonstração: noindex até virar loja real
  icons: { icon: '/icon.svg' },
};

export const viewport: Viewport = { themeColor: '#14110f', colorScheme: 'dark' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${barlow.variable} ${inter.variable} ${newsreader.variable}`}>
      <body>
        <a href="#conteudo" className="skip">Pular para o conteúdo</a>
        <Header />
        <main id="conteudo">{children}</main>
        <Footer />
        <CartDrawer />
        <MotionRoot />
      </body>
    </html>
  );
}
