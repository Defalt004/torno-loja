'use client';
// Três níveis por aparelho, como no LUSTRO: completo (WebGL cheio), leve (WebGL econômico), estatico (sem WebGL).
// Forçar em teste: ?tier=completo|leve|estatico
export type Tier = 'completo' | 'leve' | 'estatico';

export function detectTier(): Tier {
  if (typeof window === 'undefined') return 'estatico';
  const forced = new URLSearchParams(location.search).get('tier');
  if (forced === 'completo' || forced === 'leve' || forced === 'estatico') return forced;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'estatico';
  try {
    const c = document.createElement('canvas');
    if (!c.getContext('webgl2')) return 'estatico';
  } catch { return 'estatico'; }
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return 'estatico';
  const small = window.matchMedia('(max-width: 767px), (pointer: coarse)').matches;
  if (small || (nav.deviceMemory !== undefined && nav.deviceMemory <= 4) || navigator.hardwareConcurrency <= 4) return 'leve';
  return 'completo';
}
