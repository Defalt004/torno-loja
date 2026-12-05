// TORNO · catálogo fictício (fonte única)
// Usado por: scripts/gen-seed-sql.mjs (gera supabase/seed.sql) e scripts/render-products.mjs (fotos 3D).
// Perfis: [t, r] com t de 0 (base) a 1 (topo), raio em unidades do viewBox 200x260, interpolação cosseno.
// Preço em centavos (tamanho M ou único). Tudo aqui é fictício.

export const categories = [
  { slug: 'ceramica', name: 'Cerâmica', tagline: 'Vasos e jarras torneados à mão', position: 1 },
  { slug: 'mesa', name: 'Mesa', tagline: 'Tigelas, pratos e canecas para o dia a dia', position: 2 },
  { slug: 'vidro', name: 'Vidro', tagline: 'Garrafas e copos soprados', position: 3 },
  { slug: 'iluminacao', name: 'Iluminação', tagline: 'Cúpulas e luminárias de barro', position: 4 },
  { slug: 'aromas', name: 'Aromas', tagline: 'Velas e difusores', position: 5 },
];

export const glazes = [
  { code: 'crua', name: 'Argila crua', light: '#c8643b', dark: '#5a2714', kind: 'ceramic' },
  { code: 'areia', name: 'Areia', light: '#d8c3a5', dark: '#6d5c46', kind: 'ceramic' },
  { code: 'grafite', name: 'Grafite', light: '#3a3632', dark: '#0f0d0c', kind: 'ceramic' },
  { code: 'celadon', name: 'Celadon', light: '#8fa58e', dark: '#34443a', kind: 'ceramic' },
  { code: 'mel', name: 'Mel', light: '#d9a55b', dark: '#6b4a1c', kind: 'ceramic' },
  { code: 'cristal', name: 'Cristal', light: '#dfe6e3', dark: '#7d8a86', kind: 'glass' },
  { code: 'fume', name: 'Fumê', light: '#8a8178', dark: '#2b2622', kind: 'glass' },
  { code: 'ambar', name: 'Âmbar', light: '#c98a3c', dark: '#5c3510', kind: 'glass' },
  { code: 'garrafa', name: 'Verde-garrafa', light: '#5f7f5a', dark: '#1f2e1d', kind: 'glass' },
  { code: 'cera', name: 'Cera natural', light: '#eadcc3', dark: '#9b8463', kind: 'wax' },
];

export const shipping = [
  { code: 'retirada', name: 'Retirada no ateliê', price_cents: 0, free_over_cents: null, days_min: 1, days_max: 2, position: 1 },
  { code: 'normal', name: 'Normal', price_cents: 2490, free_over_cents: 39900, days_min: 5, days_max: 8, position: 2 },
  { code: 'expressa', name: 'Expressa', price_cents: 3990, free_over_cents: null, days_min: 2, days_max: 3, position: 3 },
];

const CER = ['crua', 'areia', 'grafite', 'celadon', 'mel'];
const SIZES3 = [
  { code: 'P', scale: 0.8, mult: 0.76 },
  { code: 'M', scale: 1, mult: 1 },
  { code: 'G', scale: 1.15, mult: 1.28 },
];

const careCeramic = 'Pode ir à lava-louças e ao micro-ondas. Evite choque térmico: não leve do congelador direto ao forno.';
const careVase = 'Esmalte interno impermeável: aceita água para flores. Limpe com pano úmido e sabão neutro.';
const careGlass = 'Lave à mão com água morna. Não vai ao micro-ondas.';
const careLamp = 'Use lâmpada LED de até 9 W. Limpe a cúpula com pincel seco.';
const careCandle = 'Apare o pavio em 5 mm antes de acender. Queime por no máximo 3 horas seguidas.';

// helpers --------------------------------------------------------------------
function p(slug, name, cat, price, profile, height, opts = {}) {
  return {
    slug, name, category: cat, price_cents: price, shape: { profile, height },
    glazes: opts.glazes ?? CER,
    sizes: opts.sizes ?? (cat === 'ceramica' || cat === 'mesa' ? SIZES3 : [{ code: 'U', scale: 1, mult: 1 }]),
    dims: opts.dims ?? null,
    kicker: opts.kicker ?? '',
    voice: opts.voice ?? '',
    description: opts.description ?? '',
    material: opts.material ?? '',
    care: opts.care ?? careCeramic,
    featured: opts.featured ?? false,
    hollow: opts.hollow ?? true,
    material_kind: opts.material_kind ?? 'ceramic',
  };
}

export const products = [
  // ------------------------------------------------------------- cerâmica
  p('vaso-anfora', 'Vaso Ânfora', 'ceramica', 28900, [[0, 30], [0.12, 44], [0.45, 66], [0.75, 38], [0.9, 24], [1, 32]], 205, {
    featured: true, kicker: 'Cerâmica · torneada à mão', voice: 'Cada peça sai do torno um pouco diferente da outra.',
    description: 'O vaso que abriu o ateliê. Barriga larga, gargalo estreito e boca levemente aberta, para galhos secos ou um ramo só.',
    material: 'Grês queimado a 1.250 °C, esmalte interno transparente e esmalte externo à escolha.', care: careVase, dims: ['22 cm', '28 cm', '32 cm'] }),
  p('vaso-coluna', 'Vaso Coluna', 'ceramica', 21900, [[0, 34], [0.1, 38], [0.9, 36], [1, 40]], 220, {
    kicker: 'Cerâmica · paredes retas', voice: 'Reto como uma coluna, firme como o chão.',
    description: 'Cilindro alto com borda engrossada. Ocupa pouco espaço na mesa e segura arranjos altos sem tombar.',
    material: 'Grês com chamote, queima de alta temperatura.', care: careVase, dims: ['24 cm', '30 cm', '35 cm'] }),
  p('vaso-gota', 'Vaso Gota', 'ceramica', 19900, [[0, 24], [0.2, 52], [0.45, 60], [0.8, 26], [1, 12]], 170, {
    kicker: 'Cerâmica · boca mínima', voice: 'Uma gota que parou antes de cair.',
    description: 'Corpo arredondado que afina até uma boca de 2 cm, feita para um único talo.',
    material: 'Grês queimado a 1.250 °C.', care: careVase, dims: ['16 cm', '20 cm', '23 cm'] }),
  p('vaso-bojo', 'Vaso Bojo', 'ceramica', 34900, [[0, 40], [0.3, 76], [0.6, 72], [0.85, 46], [1, 50]], 190, {
    featured: true, kicker: 'Cerâmica · peça de centro', voice: 'Grande o bastante para ser a mesa inteira.',
    description: 'Peça de centro com bojo largo e boca generosa, para folhagens volumosas.',
    material: 'Grês com chamote grosso, paredes de 8 mm.', care: careVase, dims: ['20 cm', '26 cm', '30 cm'] }),
  p('jarra-moringa', 'Jarra Moringa', 'ceramica', 23900, [[0, 38], [0.3, 60], [0.6, 54], [0.85, 32], [1, 42]], 190, {
    kicker: 'Cerâmica · água fresca', voice: 'A moringa da casa da avó, redesenhada.',
    description: 'Jarra de 1,2 litro com gargalo que facilita servir. O barro poroso por fora mantém a água fresca.',
    material: 'Terracota com esmalte interno atóxico.', dims: ['0,8 L', '1,2 L', '1,6 L'] }),
  p('vaso-garrafa', 'Vaso Garrafa', 'ceramica', 17900, [[0, 36], [0.5, 40], [0.68, 18], [0.92, 11], [1, 14]], 215, {
    kicker: 'Cerâmica · gargalo longo', voice: 'Um pescoço longo para um galho só.',
    description: 'Corpo cilíndrico e gargalo alto. Funciona sozinho ou em trio, em alturas diferentes.',
    material: 'Grês queimado a 1.250 °C.', care: careVase, dims: ['22 cm', '28 cm', '32 cm'] }),
  p('cachepo-raiz', 'Cachepô Raiz', 'ceramica', 15900, [[0, 44], [0.2, 54], [0.85, 70], [1, 74]], 120, {
    kicker: 'Cerâmica · para plantas', voice: 'Casa de barro para o que cresce devagar.',
    description: 'Cachepô com furo de drenagem e prato acoplado na base.',
    material: 'Terracota sem esmalte externo, que respira junto com a planta.', care: 'Não precisa de esmalte por fora; limpe com escova seca.', dims: ['12 cm', '15 cm', '18 cm'] }),
  p('vaso-onda', 'Vaso Onda', 'ceramica', 26900, [[0, 32], [0.2, 50], [0.4, 40], [0.6, 56], [0.8, 38], [1, 46]], 200, {
    kicker: 'Cerâmica · relevo', voice: 'O dedo do oleiro deixou a marca, e a gente deixou ficar.',
    description: 'Perfil ondulado em três anéis, marcado durante a subida da argila no torno.',
    material: 'Grês queimado a 1.250 °C.', care: careVase, dims: ['20 cm', '26 cm', '30 cm'] }),

  // ------------------------------------------------------------- mesa
  p('tigela-baixa', 'Tigela Baixa', 'mesa', 14900, [[0, 28], [0.35, 62], [0.75, 82], [1, 88]], 80, {
    featured: true, kicker: 'Mesa · servir', voice: 'Rasa o bastante para salada, funda o bastante para o caldo.',
    description: 'Tigela de servir com abertura larga e pé discreto.', material: 'Grês esmaltado, livre de chumbo e cádmio.', dims: ['18 cm', '24 cm', '28 cm'] }),
  p('tigela-funda', 'Tigela Funda', 'mesa', 9900, [[0, 26], [0.3, 50], [0.7, 62], [1, 64]], 95, {
    kicker: 'Mesa · cumbuca', voice: 'Cabe a sopa inteira e as duas mãos em volta.',
    description: 'Cumbuca para sopa, açaí ou ramen, com paredes altas que seguram o calor.', material: 'Grês esmaltado, livre de chumbo e cádmio.', dims: ['400 ml', '600 ml', '800 ml'] }),
  p('prato-raso', 'Prato Raso', 'mesa', 9900, [[0, 46], [0.5, 86], [1, 94]], 22, {
    kicker: 'Mesa · jantar', voice: 'A borda sobe só o bastante para segurar o molho.',
    description: 'Prato raso de 27 cm com aba curta.', material: 'Grês esmaltado, livre de chumbo e cádmio.', dims: ['21 cm', '27 cm', '31 cm'] }),
  p('prato-fundo', 'Prato Fundo', 'mesa', 10900, [[0, 40], [0.45, 72], [0.8, 88], [1, 92]], 40, {
    kicker: 'Mesa · massas', voice: 'Para o macarrão de domingo.',
    description: 'Prato fundo de 24 cm com centro rebaixado.', material: 'Grês esmaltado, livre de chumbo e cádmio.', dims: ['20 cm', '24 cm', '28 cm'] }),
  p('caneca-torno', 'Caneca Torno', 'mesa', 8900, [[0, 36], [0.1, 42], [1, 46]], 110, {
    featured: true, kicker: 'Mesa · café', voice: 'A primeira peça que todo aprendiz faz no torno.',
    description: 'Caneca de 350 ml, paredes grossas que mantêm o café quente por mais tempo.', material: 'Grês esmaltado, livre de chumbo e cádmio.', dims: ['250 ml', '350 ml', '450 ml'] }),
  p('xicara-cafe', 'Xícara de Café', 'mesa', 6900, [[0, 22], [0.15, 30], [0.7, 40], [1, 44]], 70, {
    kicker: 'Mesa · espresso', voice: 'Pequena, para quem toma café em pé.',
    description: 'Xícara de 90 ml com boca aberta para o aroma.', material: 'Grês esmaltado, livre de chumbo e cádmio.', dims: ['70 ml', '90 ml', '120 ml'] }),
  p('copo-barro', 'Copo de Barro', 'mesa', 6900, [[0, 30], [0.5, 36], [1, 40]], 105, {
    kicker: 'Mesa · água', voice: 'Copo sem alça, como se bebe no interior.',
    description: 'Copo de 300 ml com leve abertura e textura de argila na base.', material: 'Grês esmaltado por dentro, base em argila aparente.', dims: ['200 ml', '300 ml', '400 ml'] }),
  p('bowl-pe', 'Bowl com Pé', 'mesa', 12900, [[0, 20], [0.12, 22], [0.18, 40], [0.6, 70], [1, 76]], 90, {
    kicker: 'Mesa · frutas', voice: 'Um pedestal pequeno para o que está maduro.',
    description: 'Fruteira com pé torneado, eleva a peça da mesa.', material: 'Grês esmaltado.', dims: ['20 cm', '25 cm', '29 cm'] }),
  p('pote-tampa', 'Pote Despensa', 'mesa', 11900, [[0, 40], [0.1, 46], [0.85, 46], [0.9, 40], [1, 40]], 130, {
    kicker: 'Mesa · despensa', voice: 'Para o café, o sal grosso e o que mais tiver cheiro.',
    description: 'Pote cilíndrico com tampa de encaixe.', material: 'Grês esmaltado, tampa com borda de silicone alimentar.', dims: ['400 ml', '700 ml', '1 L'] }),
  p('molheira', 'Molheira Bico', 'mesa', 7900, [[0, 24], [0.25, 38], [0.8, 46], [1, 52]], 75, {
    kicker: 'Mesa · servir', voice: 'O bico foi puxado com o dedo, ainda mole.',
    description: 'Molheira de 200 ml com bico de serviço.', material: 'Grês esmaltado.', dims: ['120 ml', '200 ml', '300 ml'] }),

  // ------------------------------------------------------------- vidro
  p('garrafa-sopro', 'Garrafa Sopro', 'vidro', 21900, [[0, 40], [0.55, 44], [0.7, 20], [0.9, 12], [1, 14]], 210, {
    featured: true, glazes: ['cristal', 'fume', 'ambar', 'garrafa'], material_kind: 'glass', kicker: 'Vidro · soprado', voice: 'Uma bolha de ar que virou garrafa.',
    description: 'Garrafa de 1 litro soprada em molde aberto. Pequenas bolhas no vidro são da técnica.', material: 'Vidro reciclado soprado.', care: careGlass }),
  p('copo-alto', 'Copo Alto', 'vidro', 5900, [[0, 30], [1, 38]], 130, {
    glazes: ['cristal', 'fume', 'ambar', 'garrafa'], material_kind: 'glass', kicker: 'Vidro · água e drinque', voice: 'Fino na boca, pesado na base.',
    description: 'Copo de 400 ml com fundo espesso.', material: 'Vidro reciclado soprado.', care: careGlass }),
  p('copo-baixo', 'Copo Baixo', 'vidro', 4900, [[0, 38], [1, 42]], 80, {
    glazes: ['cristal', 'fume', 'ambar', 'garrafa'], material_kind: 'glass', kicker: 'Vidro · dose', voice: 'Para o gelo grande e a conversa longa.',
    description: 'Copo baixo de 280 ml.', material: 'Vidro reciclado soprado.', care: careGlass }),
  p('jarra-vidro', 'Jarra de Vidro', 'vidro', 16900, [[0, 44], [0.6, 52], [0.85, 40], [1, 46]], 180, {
    glazes: ['cristal', 'fume', 'ambar', 'garrafa'], material_kind: 'glass', kicker: 'Vidro · servir', voice: 'Água com limão na mesa do almoço.',
    description: 'Jarra de 1,4 litro com boca larga para gelo.', material: 'Vidro reciclado soprado.', care: careGlass }),
  p('vaso-bolha', 'Vaso Bolha', 'vidro', 18900, [[0, 30], [0.4, 70], [0.8, 50], [1, 26]], 160, {
    glazes: ['cristal', 'fume', 'ambar', 'garrafa'], material_kind: 'glass', kicker: 'Vidro · flores', voice: 'Dá para ver a água, o caule e a luz.',
    description: 'Vaso esférico com boca média.', material: 'Vidro reciclado soprado.', care: careGlass }),
  p('taca-pe', 'Taça de Pé', 'vidro', 7900, [[0, 34], [0.06, 34], [0.1, 6], [0.45, 6], [0.55, 30], [0.85, 42], [1, 40]], 170, {
    glazes: ['cristal', 'fume', 'ambar', 'garrafa'], material_kind: 'glass', kicker: 'Vidro · vinho', voice: 'O pé foi puxado na hora, ainda quente.',
    description: 'Taça de 380 ml para vinho tinto ou branco.', material: 'Vidro reciclado soprado.', care: careGlass, hollow: false }),
  p('decanter', 'Decanter Âncora', 'vidro', 26900, [[0, 64], [0.3, 70], [0.55, 40], [0.75, 14], [1, 18]], 200, {
    glazes: ['cristal', 'fume', 'ambar'], material_kind: 'glass', kicker: 'Vidro · vinho', voice: 'Base larga para o vinho respirar.',
    description: 'Decanter de 1,5 litro com base larga e gargalo estreito.', material: 'Vidro reciclado soprado.', care: careGlass }),

  // ------------------------------------------------------------- iluminação
  p('cupula-barro', 'Cúpula Barro', 'iluminacao', 45900, [[0, 86], [0.55, 62], [0.88, 22], [1, 8]], 150, {
    featured: true, glazes: ['crua', 'areia', 'grafite'], kicker: 'Iluminação · pendente', voice: 'A luz sai por baixo e o barro esquenta a cor.',
    description: 'Pendente de 36 cm com cabo têxtil de 1,5 m e canopla.', material: 'Terracota com esmalte interno branco para refletir a luz.', care: careLamp }),
  p('cupula-sino', 'Cúpula Sino', 'iluminacao', 38900, [[0, 72], [0.25, 66], [0.7, 40], [0.9, 18], [1, 10]], 170, {
    glazes: ['crua', 'areia', 'grafite'], kicker: 'Iluminação · pendente', voice: 'Um sino que toca luz em vez de som.',
    description: 'Pendente de 30 cm em formato de sino.', material: 'Terracota com esmalte interno branco.', care: careLamp }),
  p('abajur-cogumelo', 'Abajur Cogumelo', 'iluminacao', 52900, [[0, 40], [0.08, 36], [0.12, 14], [0.55, 14], [0.6, 70], [0.8, 64], [1, 10]], 200, {
    glazes: ['crua', 'areia', 'grafite', 'mel'], kicker: 'Iluminação · mesa', voice: 'Cresce no canto da sala, perto do sofá.',
    description: 'Abajur de mesa de 34 cm com chapéu de cerâmica e interruptor no cabo.', material: 'Grês esmaltado.', care: careLamp, hollow: false }),
  p('arandela-concha', 'Arandela Concha', 'iluminacao', 29900, [[0, 10], [0.3, 46], [0.7, 60], [1, 62]], 70, {
    glazes: ['crua', 'areia', 'grafite'], kicker: 'Iluminação · parede', voice: 'Luz rebatida, nunca direto no olho.',
    description: 'Arandela de parede em forma de meia concha.', material: 'Terracota esmaltada por dentro.', care: careLamp }),
  p('luminaria-torre', 'Luminária Torre', 'iluminacao', 61900, [[0, 50], [0.1, 44], [0.5, 30], [0.9, 34], [1, 38]], 230, {
    glazes: ['crua', 'grafite', 'areia'], kicker: 'Iluminação · chão', voice: 'Uma coluna de barro que acende.',
    description: 'Luminária de piso de 1,2 m com corpo vazado.', material: 'Terracota sobre base de aço.', care: careLamp }),

  // ------------------------------------------------------------- aromas
  p('vela-coluna', 'Vela Coluna', 'aromas', 11900, [[0, 30], [1, 30]], 170, {
    featured: true, glazes: ['cera', 'mel', 'grafite'], material_kind: 'wax', hollow: false, kicker: 'Aromas · cera de soja',
    voice: 'Quarenta horas de chama lenta.', description: 'Vela de 17 cm em cera de soja com fragrância de madeira e alecrim.',
    material: 'Cera de soja, pavio de algodão, óleos essenciais.', care: careCandle }),
  p('vela-copo', 'Vela no Copo', 'aromas', 9900, [[0, 38], [0.1, 42], [1, 44]], 100, {
    glazes: ['crua', 'areia', 'grafite', 'celadon'], hollow: false, kicker: 'Aromas · vela + copo',
    voice: 'Quando a vela acaba, o copo fica.', description: 'Vela de 200 g em copo de cerâmica reutilizável.',
    material: 'Cera de soja em copo de grês esmaltado.', care: careCandle }),
  p('difusor-gargalo', 'Difusor Gargalo', 'aromas', 13900, [[0, 40], [0.55, 46], [0.75, 18], [1, 12]], 150, {
    glazes: ['crua', 'areia', 'grafite', 'celadon'], kicker: 'Aromas · varetas', voice: 'Cheiro de casa sem fogo.',
    description: 'Difusor de 250 ml com oito varetas de rattan.', material: 'Frasco de grês esmaltado, essência à base de água.', care: 'Vire as varetas uma vez por semana.' }),
  p('porta-incenso', 'Porta-incenso Disco', 'aromas', 4900, [[0, 50], [0.6, 56], [1, 58]], 14, {
    glazes: ['crua', 'areia', 'grafite', 'celadon', 'mel'], hollow: false, kicker: 'Aromas · incenso',
    voice: 'Um disco pequeno que segura a cinza.', description: 'Porta-incenso de 10 cm com furo central.',
    material: 'Grês esmaltado.', care: 'Lave com água e sabão neutro.' }),
  p('vela-esfera', 'Vela Esfera', 'aromas', 8900, [[0, 20], [0.25, 56], [0.6, 58], [0.9, 30], [1, 8]], 110, {
    glazes: ['cera', 'mel', 'grafite'], material_kind: 'wax', hollow: false, kicker: 'Aromas · decorativa',
    voice: 'Redonda como a última pedra do rio.', description: 'Vela esférica de 10 cm, fragrância de flor de laranjeira.',
    material: 'Cera de soja e de abelha.', care: careCandle }),
];

// estoque determinístico (sem aleatório de verdade): alguns poucos, alguns esgotados
export function stockFor(slug, glaze, size) {
  let h = 2166136261;
  for (const ch of `${slug}:${glaze}:${size}`) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  const n = (h >>> 0) % 100;
  if (n < 6) return 0;
  if (n < 22) return 1 + (n % 3);
  return 6 + (n % 19);
}

export function variantsOf(prod) {
  const out = [];
  prod.glazes.forEach((g, gi) => {
    prod.sizes.forEach((s, si) => {
      const price = Math.round((prod.price_cents * s.mult) / 100) * 100 - 10; // termina em ,90
      const label = s.code === 'U' ? '' : `${s.code}${prod.dims ? ' · ' + prod.dims[si] : ''}`;
      out.push({
        sku: `${prod.slug.toUpperCase().replace(/[^A-Z0-9]+/g, '-').slice(0, 24)}-${g.toUpperCase().slice(0, 4)}-${s.code}`,
        glaze: g, size: s.code, size_label: label, scale: s.scale, price_cents: price,
        stock: stockFor(prod.slug, g, s.code),
        position: gi * 10 + si,
      });
    });
  });
  return out;
}

export const glazeByCode = Object.fromEntries(glazes.map((g) => [g.code, g]));
