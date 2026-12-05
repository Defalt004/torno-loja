import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[60vh] flex-col items-start justify-center gap-6 py-20">
      <span className="kicker">Erro 404</span>
      <h1 className="display text-[clamp(56px,9vw,132px)]">Essa peça<br />rachou no forno</h1>
      <p className="voice text-[24px] text-ink-2">A página não existe ou saiu do catálogo.</p>
      <Link href="/loja" className="btn btn-clay">Ver as peças</Link>
    </section>
  );
}
