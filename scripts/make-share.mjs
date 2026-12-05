// Imagem de compartilhamento 1200x630 (og:image): três peças renderizadas sobre o fundo da marca, sem texto.
import sharp from 'sharp';
const W = 1200, H = 630;
const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><radialGradient id="g" cx="50%" cy="42%" r="70%"><stop offset="0" stop-color="#2e2620"/><stop offset="1" stop-color="#14110f"/></radialGradient></defs><rect width="${W}" height="${H}" fill="url(#g)"/></svg>`);
const pieces = [
  ['media/masters/p/vaso-bojo/crua-a.png', 380, 140, 215],
  ['media/masters/p/vaso-anfora/celadon-a.png', 520, 385, 40],
  ['media/masters/p/garrafa-sopro/ambar-a.png', 430, 760, 120],
];
const layers = await Promise.all(pieces.map(async ([f, s, left, top]) => ({ input: await sharp(f).resize(s, s).toBuffer(), left, top })));
await sharp(bg).composite(layers).jpeg({ quality: 86, mozjpeg: true }).toFile('public/share.jpg');
console.log('public/share.jpg');
