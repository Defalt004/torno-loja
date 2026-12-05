// Perfil do torno: função pura, sem DOM. Usada pelo site (3D e SVG), pelo render das fotos e pelos testes.
// pts: [[t, r], ...] com t de 0 (base) a 1 (topo); interpolação cosseno entre pontos.

/** @param {number[][]} pts @param {number} t */
export function profileAt(pts, t) {
  if (t <= pts[0][0]) return pts[0][1];
  for (let i = 1; i < pts.length; i++) {
    if (t <= pts[i][0]) {
      const [t0, r0] = pts[i - 1];
      const [t1, r1] = pts[i];
      const k = t1 === t0 ? 1 : (1 - Math.cos(((t - t0) / (t1 - t0)) * Math.PI)) / 2;
      return r0 + (r1 - r0) * k;
    }
  }
  return pts[pts.length - 1][1];
}

/**
 * Amostra o perfil externo em `segments` pontos.
 * @returns {{r:number,y:number}[]} r e y em unidades do viewBox (r até ~95, y até ~230)
 */
export function sampleProfile(shape, segments = 48, scale = 1) {
  const out = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    out.push({ r: profileAt(shape.profile, t) * scale, y: t * shape.height * scale });
  }
  return out;
}

/**
 * Caminho SVG (silhueta frontal) para o perfil, no viewBox 200x260, base em y=244.
 * Usado no hero estático e no fallback sem WebGL.
 */
export function silhouettePath(shape, scale = 1, segments = 40) {
  const s = sampleProfile(shape, segments, scale);
  const cx = 100;
  const base = 244;
  const f = (n) => n.toFixed(1);
  const left = s.map((p) => `${f(cx - p.r)} ${f(base - p.y)}`);
  const right = s.map((p) => `${f(cx + p.r)} ${f(base - p.y)}`).reverse();
  return `M${left.join(' L')} L${right.join(' L')} Z`;
}

/** Comprimento aproximado do contorno (para stroke-dasharray do desenho do perfil). */
export function pathLength(shape, scale = 1, segments = 40) {
  const s = sampleProfile(shape, segments, scale);
  let len = 0;
  for (let i = 1; i < s.length; i++) len += Math.hypot(s[i].r - s[i - 1].r, s[i].y - s[i - 1].y);
  return Math.ceil(len * 2 + s[0].r * 2 + s[s.length - 1].r * 2);
}
