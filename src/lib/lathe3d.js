// Geometria e materiais do torno em three.js. Compartilhado entre o site (cena do hero e PDP)
// e scripts/render (fotos de produto). Não importa nada do DOM além de canvas para a textura.
import * as THREE from 'three';
import { sampleProfile } from './profile.js';

const UNIT = 1 / 100; // 100 unidades do viewBox = 1 unidade three

/**
 * Pontos do torno (Vector2: x = raio, y = altura) com parede, borda arredondada e fundo.
 * hollow: peça aberta no topo (vaso, tigela) mostra a parede interna.
 */
export function lathePoints(shape, scale = 1, segments = 64) {
  const outer = sampleProfile(shape, segments, scale).map((p) => new THREE.Vector2(p.r * UNIT, p.y * UNIT));
  const pts = [new THREE.Vector2(0.0001, 0)];
  // pé chanfrado
  pts.push(new THREE.Vector2(outer[0].x * 0.86, 0));
  pts.push(new THREE.Vector2(outer[0].x * 0.97, 0.012));
  pts.push(...outer.slice(1));
  const top = outer[outer.length - 1];
  if (shape.hollow === false) {
    pts.push(new THREE.Vector2(top.x * 0.7, top.y + 0.006));
    pts.push(new THREE.Vector2(0.0001, top.y + 0.008));
    return pts;
  }
  const wall = Math.max(0.018, Math.min(0.05, shape.height * UNIT * 0.035));
  // lábio arredondado
  for (let a = 0; a <= 6; a++) {
    const ang = (a / 6) * Math.PI;
    pts.push(new THREE.Vector2(top.x - wall / 2 + Math.cos(ang) * (wall / 2), top.y + Math.sin(ang) * wall * 0.45));
  }
  // parede interna descendo
  const floor = Math.min(top.y * 0.35, 0.06 + wall);
  for (let i = outer.length - 1; i >= 0; i--) {
    const o = outer[i];
    if (o.y < floor) break;
    pts.push(new THREE.Vector2(Math.max(0.0001, o.x - wall), o.y));
  }
  pts.push(new THREE.Vector2(0.0001, floor));
  return pts;
}

export function latheGeometry(shape, scale = 1, radial = 128, phiLength = Math.PI * 2) {
  const g = new THREE.LatheGeometry(lathePoints(shape, scale), radial, 0, phiLength);
  g.computeVertexNormals();
  return g;
}

/** Textura de anéis do torno (marcas dos dedos), usada como bumpMap. */
export function throwingRings(seed = 1, size = 512) {
  const c = document.createElement('canvas');
  c.width = 8;
  c.height = size;
  const x = c.getContext('2d');
  let s = seed * 9301 + 49297;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  for (let y = 0; y < size; y++) {
    const v = 128 + Math.sin(y * 0.19 + rnd() * 0.4) * 38 + Math.sin(y * 0.047) * 22 + (rnd() - 0.5) * 18;
    x.fillStyle = `rgb(${v | 0},${v | 0},${v | 0})`;
    x.fillRect(0, y, 8, 1);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

/** Material por tipo: cerâmica esmaltada, argila crua, vidro, cera. */
export function glazeMaterial(glaze, kind = 'ceramic', bump) {
  const color = new THREE.Color(glaze.light);
  if (kind === 'glass') {
    return new THREE.MeshPhysicalMaterial({
      color, transmission: 0.82, thickness: 0.08, roughness: 0.04, ior: 1.5, metalness: 0,
      attenuationColor: new THREE.Color(glaze.light), attenuationDistance: 1.4,
      clearcoat: 1, clearcoatRoughness: 0.03, specularIntensity: 1, envMapIntensity: 1.7,
      transparent: true, opacity: 0.72, side: THREE.DoubleSide,
    });
  }
  if (kind === 'wax') {
    return new THREE.MeshPhysicalMaterial({
      color, roughness: 0.62, sheen: 0.6, sheenColor: new THREE.Color('#fff4e0'), sheenRoughness: 0.5,
      clearcoat: 0.05, envMapIntensity: 0.7,
    });
  }
  const raw = glaze.code === 'crua';
  return new THREE.MeshPhysicalMaterial({
    color,
    roughness: raw ? 0.86 : 0.32,
    clearcoat: raw ? 0 : 0.7,
    clearcoatRoughness: 0.18,
    bumpMap: bump ?? null,
    bumpScale: raw ? 1.6 : 0.7,
    envMapIntensity: raw ? 0.6 : 1,
    side: THREE.DoubleSide,
  });
}

export function boundsOf(shape, scale = 1) {
  const s = sampleProfile(shape, 64, scale);
  const r = Math.max(...s.map((p) => p.r)) * UNIT;
  const h = shape.height * scale * UNIT;
  return { radius: r, height: h };
}
