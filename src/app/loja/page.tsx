import type { Metadata } from 'next';
import { Shop } from '@/components/Shop';

export const metadata: Metadata = { title: 'Loja', description: 'Todas as peças do ateliê TORNO: cerâmica, louça de mesa, vidro soprado, iluminação e velas.' };

export default async function LojaPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  return <Shop search={await searchParams} />;
}
