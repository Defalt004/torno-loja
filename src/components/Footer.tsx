import Link from 'next/link';
import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="wrap grid gap-10 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="voice max-w-[34ch] text-[20px] text-ink-2">Peças de cerâmica, vidro e cera feitas no torno, uma por vez.</p>
        </div>
        <div className="flex flex-col gap-3 text-[14px] text-ink-2">
          <span className="label">Loja</span>
          <Link href="/loja/ceramica" className="link-draw w-fit">Cerâmica</Link>
          <Link href="/loja/mesa" className="link-draw w-fit">Mesa</Link>
          <Link href="/loja/vidro" className="link-draw w-fit">Vidro</Link>
          <Link href="/loja/iluminacao" className="link-draw w-fit">Iluminação</Link>
          <Link href="/loja/aromas" className="link-draw w-fit">Aromas</Link>
        </div>
        <div className="flex flex-col gap-3 text-[14px] text-ink-2">
          <span className="label">Ajuda</span>
          <Link href="/trocas" className="link-draw w-fit">Trocas e quebra no transporte</Link>
          <Link href="/privacidade" className="link-draw w-fit">Privacidade e dados (LGPD)</Link>
          <Link href="/conta" className="link-draw w-fit">Meus pedidos</Link>
        </div>
        <div className="flex flex-col gap-3 text-[14px] text-ink-2">
          <span className="label">Ateliê e pagamento</span>
          <span>Pix com 5% de desconto</span>
          <span>Cartão em até 10x sem juros</span>
          <span>Ateliê no bairro Santa Tereza, Belo Horizonte</span>
          <span>contato@torno.example</span>
        </div>
      </div>
      <div className="wrap border-t border-line py-6 text-[13px] text-muted">
        TORNO é uma loja de demonstração: marca, peças, preços e estoque são fictícios. Fotos são renders 3D das próprias peças.
      </div>
    </footer>
  );
}
