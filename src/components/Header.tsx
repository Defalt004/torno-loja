import Link from 'next/link';
import { getCatalog } from '@/lib/catalog';
import { Logo } from './Logo';
import { CartButton } from './CartButton';
import { MobileMenu } from './MobileMenu';

export async function Header() {
  const { categories } = await getCatalog();
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/90 backdrop-blur-md">
      <div className="wrap flex h-[72px] items-center justify-between gap-4">
        <div className="flex items-center gap-2 sm:gap-3">
          <MobileMenu categories={categories} />
          <Link href="/" aria-label="TORNO, página inicial"><Logo /></Link>
        </div>
        <nav aria-label="Categorias" className="hidden items-center gap-7 text-[14px] text-ink-2 lg:flex">
          <Link href="/loja" className="link-draw py-3 hover:text-ink">Tudo</Link>
          {categories.map((c) => (
            <Link key={c.slug} href={`/loja/${c.slug}`} className="link-draw py-3 hover:text-ink">{c.name}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/conta" className="btn btn-ghost hidden min-h-[44px] px-4 sm:inline-flex">Conta</Link>
          <CartButton />
        </div>
      </div>
    </header>
  );
}
