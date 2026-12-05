'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

export function MobileMenu({ categories }: { categories: { slug: string; name: string }[] }) {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  return (
    <div className="lg:hidden">
      <button type="button" className="btn btn-ghost min-h-[44px] px-3" aria-expanded={open} aria-controls="menu-movel" onClick={() => setOpen((v) => !v)}>
        <span className="sr-only">Menu</span>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
        </svg>
      </button>
      <nav id="menu-movel" aria-label="Categorias" data-open={open} className="drawer fixed inset-x-0 top-[73px] z-40 drawer-top border-b border-line bg-bg px-[var(--gutter)] pb-6 pt-2">
        <ul className="flex flex-col">
          <li><Link href="/loja" className="block border-b border-line py-4 display text-3xl">Tudo</Link></li>
          {categories.map((c) => (
            <li key={c.slug}><Link href={`/loja/${c.slug}`} className="block border-b border-line py-4 display text-3xl">{c.name}</Link></li>
          ))}
          <li><Link href="/conta" className="block py-4 text-ink-2">Minha conta</Link></li>
        </ul>
      </nav>
    </div>
  );
}
