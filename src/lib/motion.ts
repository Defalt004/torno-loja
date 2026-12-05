'use client';
// Rolagem suave (Lenis) ligada ao GSAP ScrollTrigger. Sem Lenis com movimento reduzido.
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

let lenis: Lenis | null = null;

export function reducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function startMotion() {
  gsap.registerPlugin(ScrollTrigger);
  if (lenis || reducedMotion()) return lenis;
  lenis = new Lenis({ lerp: 0.12, smoothWheel: true });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis?.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  return lenis;
}

export function stopMotion() {
  lenis?.destroy();
  lenis = null;
}

/** Rolar para o topo sem brigar com a posição interna do Lenis. */
export function scrollToTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true });
  else window.scrollTo(0, 0);
}
