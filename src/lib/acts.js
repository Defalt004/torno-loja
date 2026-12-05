// Estado puro do hero "o torno": progresso da rolagem (0 a 1) -> estado de cada ato.
// A cena só desenha este estado; é reversível e não depende de ordem de eventos.
const clamp = (v) => Math.min(1, Math.max(0, v));
const ease = (t) => 1 - Math.pow(1 - t, 3);

export const CAPTIONS = 4;

/** @param {number} p progresso 0..1 */
export function actsAt(p) {
  const x = clamp(Number.isFinite(p) ? p : 0);
  const draw = ease(clamp(x / 0.24));
  const revolve = ease(clamp((x - 0.2) / 0.34));
  const glaze = ease(clamp((x - 0.54) / 0.2));
  const settle = ease(clamp((x - 0.76) / 0.22));
  const caption = x < 0.22 ? 0 : x < 0.54 ? 1 : x < 0.76 ? 2 : 3;
  return {
    p: x,
    draw,                     // fração do perfil desenhada
    revolve,                  // fração dos 360° já girados
    glaze,                    // 0 = argila úmida, 1 = esmalte
    wire: 1 - glaze,          // meridianos somem quando o esmalte entra
    settle,                   // peça gira e a etiqueta de preço aparece
    spin: revolve * 0.6 + settle * 1.4,
    caption,
  };
}

/** Número de triângulos visíveis da LatheGeometry para um giro parcial. */
export function revolveIndexCount(segments, points, revolve) {
  const segs = Math.round(segments * clamp(revolve));
  return segs * (points - 1) * 6;
}
