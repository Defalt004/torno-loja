'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { startMotion, scrollToTop } from '@/lib/motion';

export function MotionRoot() {
  const path = usePathname();
  useEffect(() => { startMotion(); }, []);
  useEffect(() => { scrollToTop(); }, [path]);
  return null;
}
