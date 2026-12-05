-- GERADO por scripts/gen-seed-sql.mjs a partir de catalog/catalog.mjs. Não editar à mão.
-- Catálogo, preços e estoques são fictícios.
begin;
insert into public.categories (slug, name, tagline, position) values ('ceramica', 'Cerâmica', 'Vasos e jarras torneados à mão', 1);
insert into public.categories (slug, name, tagline, position) values ('mesa', 'Mesa', 'Tigelas, pratos e canecas para o dia a dia', 2);
insert into public.categories (slug, name, tagline, position) values ('vidro', 'Vidro', 'Garrafas e copos soprados', 3);
insert into public.categories (slug, name, tagline, position) values ('iluminacao', 'Iluminação', 'Cúpulas e luminárias de barro', 4);
insert into public.categories (slug, name, tagline, position) values ('aromas', 'Aromas', 'Velas e difusores', 5);
insert into public.glazes (code, name, light, dark) values ('crua', 'Argila crua', '#c8643b', '#5a2714');
insert into public.glazes (code, name, light, dark) values ('areia', 'Areia', '#d8c3a5', '#6d5c46');
insert into public.glazes (code, name, light, dark) values ('grafite', 'Grafite', '#3a3632', '#0f0d0c');
insert into public.glazes (code, name, light, dark) values ('celadon', 'Celadon', '#8fa58e', '#34443a');
insert into public.glazes (code, name, light, dark) values ('mel', 'Mel', '#d9a55b', '#6b4a1c');
insert into public.glazes (code, name, light, dark) values ('cristal', 'Cristal', '#dfe6e3', '#7d8a86');
insert into public.glazes (code, name, light, dark) values ('fume', 'Fumê', '#8a8178', '#2b2622');
insert into public.glazes (code, name, light, dark) values ('ambar', 'Âmbar', '#c98a3c', '#5c3510');
insert into public.glazes (code, name, light, dark) values ('garrafa', 'Verde-garrafa', '#5f7f5a', '#1f2e1d');
insert into public.glazes (code, name, light, dark) values ('cera', 'Cera natural', '#eadcc3', '#9b8463');
insert into public.shipping_methods (code, name, price_cents, free_over_cents, days_min, days_max, position) values ('retirada', 'Retirada no ateliê', 0, null, 1, 2, 1);
insert into public.shipping_methods (code, name, price_cents, free_over_cents, days_min, days_max, position) values ('normal', 'Normal', 2490, 39900, 5, 8, 2);
insert into public.shipping_methods (code, name, price_cents, free_over_cents, days_min, days_max, position) values ('expressa', 'Expressa', 3990, null, 2, 3, 3);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('vaso-anfora', 'Vaso Ânfora', (select id from public.categories where slug = 'ceramica'), 'Cerâmica · torneada à mão', 'Cada peça sai do torno um pouco diferente da outra.', 'O vaso que abriu o ateliê. Barriga larga, gargalo estreito e boca levemente aberta, para galhos secos ou um ramo só.', 'Grês queimado a 1.250 °C, esmalte interno transparente e esmalte externo à escolha.', 'Esmalte interno impermeável: aceita água para flores. Limpe com pano úmido e sabão neutro.', '{"profile":[[0,30],[0.12,44],[0.45,66],[0.75,38],[0.9,24],[1,32]],"height":205,"hollow":true,"material":"ceramic"}'::jsonb, true);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-anfora'), 'VASO-ANFORA-CRUA-P', 'crua', 'P', 'P · 22 cm', 0.8, 21990, 8);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-anfora'), 'VASO-ANFORA-CRUA-M', 'crua', 'M', 'M · 28 cm', 1, 28890, 13);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-anfora'), 'VASO-ANFORA-CRUA-G', 'crua', 'G', 'G · 32 cm', 1.15, 36990, 18);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-anfora'), 'VASO-ANFORA-AREI-P', 'areia', 'P', 'P · 22 cm', 0.8, 21990, 10);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-anfora'), 'VASO-ANFORA-AREI-M', 'areia', 'M', 'M · 28 cm', 1, 28890, 2);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-anfora'), 'VASO-ANFORA-AREI-G', 'areia', 'G', 'G · 32 cm', 1.15, 36990, 1);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-anfora'), 'VASO-ANFORA-GRAF-P', 'grafite', 'P', 'P · 22 cm', 0.8, 21990, 10);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-anfora'), 'VASO-ANFORA-GRAF-M', 'grafite', 'M', 'M · 28 cm', 1, 28890, 11);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-anfora'), 'VASO-ANFORA-GRAF-G', 'grafite', 'G', 'G · 32 cm', 1.15, 36990, 6);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-anfora'), 'VASO-ANFORA-CELA-P', 'celadon', 'P', 'P · 22 cm', 0.8, 21990, 2);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-anfora'), 'VASO-ANFORA-CELA-M', 'celadon', 'M', 'M · 28 cm', 1, 28890, 23);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-anfora'), 'VASO-ANFORA-CELA-G', 'celadon', 'G', 'G · 32 cm', 1.15, 36990, 13);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-anfora'), 'VASO-ANFORA-MEL-P', 'mel', 'P', 'P · 22 cm', 0.8, 21990, 19);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-anfora'), 'VASO-ANFORA-MEL-M', 'mel', 'M', 'M · 28 cm', 1, 28890, 1);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-anfora'), 'VASO-ANFORA-MEL-G', 'mel', 'G', 'G · 32 cm', 1.15, 36990, 10);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-anfora'), 'crua', 'p/vaso-anfora/crua-a', 'Vaso Ânfora em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'vaso-anfora'), 'crua', 'p/vaso-anfora/crua-b', 'Vaso Ânfora em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-anfora'), 'areia', 'p/vaso-anfora/areia-a', 'Vaso Ânfora em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'vaso-anfora'), 'areia', 'p/vaso-anfora/areia-b', 'Vaso Ânfora em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-anfora'), 'grafite', 'p/vaso-anfora/grafite-a', 'Vaso Ânfora em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'vaso-anfora'), 'grafite', 'p/vaso-anfora/grafite-b', 'Vaso Ânfora em grafite, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-anfora'), 'celadon', 'p/vaso-anfora/celadon-a', 'Vaso Ânfora em celadon, vista de três quartos', 30),
  ((select id from public.products where slug = 'vaso-anfora'), 'celadon', 'p/vaso-anfora/celadon-b', 'Vaso Ânfora em celadon, vista de cima', 31);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-anfora'), 'mel', 'p/vaso-anfora/mel-a', 'Vaso Ânfora em mel, vista de três quartos', 40),
  ((select id from public.products where slug = 'vaso-anfora'), 'mel', 'p/vaso-anfora/mel-b', 'Vaso Ânfora em mel, vista de cima', 41);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('vaso-coluna', 'Vaso Coluna', (select id from public.categories where slug = 'ceramica'), 'Cerâmica · paredes retas', 'Reto como uma coluna, firme como o chão.', 'Cilindro alto com borda engrossada. Ocupa pouco espaço na mesa e segura arranjos altos sem tombar.', 'Grês com chamote, queima de alta temperatura.', 'Esmalte interno impermeável: aceita água para flores. Limpe com pano úmido e sabão neutro.', '{"profile":[[0,34],[0.1,38],[0.9,36],[1,40]],"height":220,"hollow":true,"material":"ceramic"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-coluna'), 'VASO-COLUNA-CRUA-P', 'crua', 'P', 'P · 24 cm', 0.8, 16590, 15);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-coluna'), 'VASO-COLUNA-CRUA-M', 'crua', 'M', 'M · 30 cm', 1, 21890, 16);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-coluna'), 'VASO-COLUNA-CRUA-G', 'crua', 'G', 'G · 35 cm', 1.15, 27990, 6);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-coluna'), 'VASO-COLUNA-AREI-P', 'areia', 'P', 'P · 24 cm', 0.8, 16590, 0);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-coluna'), 'VASO-COLUNA-AREI-M', 'areia', 'M', 'M · 30 cm', 1, 21890, 22);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-coluna'), 'VASO-COLUNA-AREI-G', 'areia', 'G', 'G · 35 cm', 1.15, 27990, 17);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-coluna'), 'VASO-COLUNA-GRAF-P', 'grafite', 'P', 'P · 24 cm', 0.8, 16590, 9);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-coluna'), 'VASO-COLUNA-GRAF-M', 'grafite', 'M', 'M · 30 cm', 1, 21890, 10);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-coluna'), 'VASO-COLUNA-GRAF-G', 'grafite', 'G', 'G · 35 cm', 1.15, 27990, 19);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-coluna'), 'VASO-COLUNA-CELA-P', 'celadon', 'P', 'P · 24 cm', 0.8, 16590, 6);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-coluna'), 'VASO-COLUNA-CELA-M', 'celadon', 'M', 'M · 30 cm', 1, 21890, 1);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-coluna'), 'VASO-COLUNA-CELA-G', 'celadon', 'G', 'G · 35 cm', 1.15, 27990, 3);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-coluna'), 'VASO-COLUNA-MEL-P', 'mel', 'P', 'P · 24 cm', 0.8, 16590, 13);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-coluna'), 'VASO-COLUNA-MEL-M', 'mel', 'M', 'M · 30 cm', 1, 21890, 22);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-coluna'), 'VASO-COLUNA-MEL-G', 'mel', 'G', 'G · 35 cm', 1.15, 27990, 12);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-coluna'), 'crua', 'p/vaso-coluna/crua-a', 'Vaso Coluna em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'vaso-coluna'), 'crua', 'p/vaso-coluna/crua-b', 'Vaso Coluna em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-coluna'), 'areia', 'p/vaso-coluna/areia-a', 'Vaso Coluna em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'vaso-coluna'), 'areia', 'p/vaso-coluna/areia-b', 'Vaso Coluna em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-coluna'), 'grafite', 'p/vaso-coluna/grafite-a', 'Vaso Coluna em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'vaso-coluna'), 'grafite', 'p/vaso-coluna/grafite-b', 'Vaso Coluna em grafite, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-coluna'), 'celadon', 'p/vaso-coluna/celadon-a', 'Vaso Coluna em celadon, vista de três quartos', 30),
  ((select id from public.products where slug = 'vaso-coluna'), 'celadon', 'p/vaso-coluna/celadon-b', 'Vaso Coluna em celadon, vista de cima', 31);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-coluna'), 'mel', 'p/vaso-coluna/mel-a', 'Vaso Coluna em mel, vista de três quartos', 40),
  ((select id from public.products where slug = 'vaso-coluna'), 'mel', 'p/vaso-coluna/mel-b', 'Vaso Coluna em mel, vista de cima', 41);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('vaso-gota', 'Vaso Gota', (select id from public.categories where slug = 'ceramica'), 'Cerâmica · boca mínima', 'Uma gota que parou antes de cair.', 'Corpo arredondado que afina até uma boca de 2 cm, feita para um único talo.', 'Grês queimado a 1.250 °C.', 'Esmalte interno impermeável: aceita água para flores. Limpe com pano úmido e sabão neutro.', '{"profile":[[0,24],[0.2,52],[0.45,60],[0.8,26],[1,12]],"height":170,"hollow":true,"material":"ceramic"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-gota'), 'VASO-GOTA-CRUA-P', 'crua', 'P', 'P · 16 cm', 0.8, 15090, 10);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-gota'), 'VASO-GOTA-CRUA-M', 'crua', 'M', 'M · 20 cm', 1, 19890, 23);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-gota'), 'VASO-GOTA-CRUA-G', 'crua', 'G', 'G · 23 cm', 1.15, 25490, 9);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-gota'), 'VASO-GOTA-AREI-P', 'areia', 'P', 'P · 16 cm', 0.8, 15090, 8);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-gota'), 'VASO-GOTA-AREI-M', 'areia', 'M', 'M · 20 cm', 1, 19890, 17);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-gota'), 'VASO-GOTA-AREI-G', 'areia', 'G', 'G · 23 cm', 1.15, 25490, 7);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-gota'), 'VASO-GOTA-GRAF-P', 'grafite', 'P', 'P · 16 cm', 0.8, 15090, 8);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-gota'), 'VASO-GOTA-GRAF-M', 'grafite', 'M', 'M · 20 cm', 1, 19890, 12);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-gota'), 'VASO-GOTA-GRAF-G', 'grafite', 'G', 'G · 23 cm', 1.15, 25490, 7);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-gota'), 'VASO-GOTA-CELA-P', 'celadon', 'P', 'P · 16 cm', 0.8, 15090, 20);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-gota'), 'VASO-GOTA-CELA-M', 'celadon', 'M', 'M · 20 cm', 1, 19890, 10);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-gota'), 'VASO-GOTA-CELA-G', 'celadon', 'G', 'G · 23 cm', 1.15, 25490, 19);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-gota'), 'VASO-GOTA-MEL-P', 'mel', 'P', 'P · 16 cm', 0.8, 15090, 17);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-gota'), 'VASO-GOTA-MEL-M', 'mel', 'M', 'M · 20 cm', 1, 19890, 7);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-gota'), 'VASO-GOTA-MEL-G', 'mel', 'G', 'G · 23 cm', 1.15, 25490, 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-gota'), 'crua', 'p/vaso-gota/crua-a', 'Vaso Gota em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'vaso-gota'), 'crua', 'p/vaso-gota/crua-b', 'Vaso Gota em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-gota'), 'areia', 'p/vaso-gota/areia-a', 'Vaso Gota em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'vaso-gota'), 'areia', 'p/vaso-gota/areia-b', 'Vaso Gota em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-gota'), 'grafite', 'p/vaso-gota/grafite-a', 'Vaso Gota em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'vaso-gota'), 'grafite', 'p/vaso-gota/grafite-b', 'Vaso Gota em grafite, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-gota'), 'celadon', 'p/vaso-gota/celadon-a', 'Vaso Gota em celadon, vista de três quartos', 30),
  ((select id from public.products where slug = 'vaso-gota'), 'celadon', 'p/vaso-gota/celadon-b', 'Vaso Gota em celadon, vista de cima', 31);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-gota'), 'mel', 'p/vaso-gota/mel-a', 'Vaso Gota em mel, vista de três quartos', 40),
  ((select id from public.products where slug = 'vaso-gota'), 'mel', 'p/vaso-gota/mel-b', 'Vaso Gota em mel, vista de cima', 41);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('vaso-bojo', 'Vaso Bojo', (select id from public.categories where slug = 'ceramica'), 'Cerâmica · peça de centro', 'Grande o bastante para ser a mesa inteira.', 'Peça de centro com bojo largo e boca generosa, para folhagens volumosas.', 'Grês com chamote grosso, paredes de 8 mm.', 'Esmalte interno impermeável: aceita água para flores. Limpe com pano úmido e sabão neutro.', '{"profile":[[0,40],[0.3,76],[0.6,72],[0.85,46],[1,50]],"height":190,"hollow":true,"material":"ceramic"}'::jsonb, true);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-bojo'), 'VASO-BOJO-CRUA-P', 'crua', 'P', 'P · 20 cm', 0.8, 26490, 16);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-bojo'), 'VASO-BOJO-CRUA-M', 'crua', 'M', 'M · 26 cm', 1, 34890, 7);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-bojo'), 'VASO-BOJO-CRUA-G', 'crua', 'G', 'G · 30 cm', 1.15, 44690, 12);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-bojo'), 'VASO-BOJO-AREI-P', 'areia', 'P', 'P · 20 cm', 0.8, 26490, 24);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-bojo'), 'VASO-BOJO-AREI-M', 'areia', 'M', 'M · 26 cm', 1, 34890, 10);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-bojo'), 'VASO-BOJO-AREI-G', 'areia', 'G', 'G · 30 cm', 1.15, 44690, 20);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-bojo'), 'VASO-BOJO-GRAF-P', 'grafite', 'P', 'P · 20 cm', 0.8, 26490, 19);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-bojo'), 'VASO-BOJO-GRAF-M', 'grafite', 'M', 'M · 26 cm', 1, 34890, 1);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-bojo'), 'VASO-BOJO-GRAF-G', 'grafite', 'G', 'G · 30 cm', 1.15, 44690, 9);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-bojo'), 'VASO-BOJO-CELA-P', 'celadon', 'P', 'P · 20 cm', 0.8, 26490, 14);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-bojo'), 'VASO-BOJO-CELA-M', 'celadon', 'M', 'M · 26 cm', 1, 34890, 8);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-bojo'), 'VASO-BOJO-CELA-G', 'celadon', 'G', 'G · 30 cm', 1.15, 44690, 18);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-bojo'), 'VASO-BOJO-MEL-P', 'mel', 'P', 'P · 20 cm', 0.8, 26490, 3);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-bojo'), 'VASO-BOJO-MEL-M', 'mel', 'M', 'M · 26 cm', 1, 34890, 17);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-bojo'), 'VASO-BOJO-MEL-G', 'mel', 'G', 'G · 30 cm', 1.15, 44690, 7);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-bojo'), 'crua', 'p/vaso-bojo/crua-a', 'Vaso Bojo em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'vaso-bojo'), 'crua', 'p/vaso-bojo/crua-b', 'Vaso Bojo em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-bojo'), 'areia', 'p/vaso-bojo/areia-a', 'Vaso Bojo em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'vaso-bojo'), 'areia', 'p/vaso-bojo/areia-b', 'Vaso Bojo em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-bojo'), 'grafite', 'p/vaso-bojo/grafite-a', 'Vaso Bojo em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'vaso-bojo'), 'grafite', 'p/vaso-bojo/grafite-b', 'Vaso Bojo em grafite, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-bojo'), 'celadon', 'p/vaso-bojo/celadon-a', 'Vaso Bojo em celadon, vista de três quartos', 30),
  ((select id from public.products where slug = 'vaso-bojo'), 'celadon', 'p/vaso-bojo/celadon-b', 'Vaso Bojo em celadon, vista de cima', 31);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-bojo'), 'mel', 'p/vaso-bojo/mel-a', 'Vaso Bojo em mel, vista de três quartos', 40),
  ((select id from public.products where slug = 'vaso-bojo'), 'mel', 'p/vaso-bojo/mel-b', 'Vaso Bojo em mel, vista de cima', 41);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('jarra-moringa', 'Jarra Moringa', (select id from public.categories where slug = 'ceramica'), 'Cerâmica · água fresca', 'A moringa da casa da avó, redesenhada.', 'Jarra de 1,2 litro com gargalo que facilita servir. O barro poroso por fora mantém a água fresca.', 'Terracota com esmalte interno atóxico.', 'Pode ir à lava-louças e ao micro-ondas. Evite choque térmico: não leve do congelador direto ao forno.', '{"profile":[[0,38],[0.3,60],[0.6,54],[0.85,32],[1,42]],"height":190,"hollow":true,"material":"ceramic"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'jarra-moringa'), 'JARRA-MORINGA-CRUA-P', 'crua', 'P', 'P · 0,8 L', 0.8, 18190, 8);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'jarra-moringa'), 'JARRA-MORINGA-CRUA-M', 'crua', 'M', 'M · 1,2 L', 1, 23890, 1);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'jarra-moringa'), 'JARRA-MORINGA-CRUA-G', 'crua', 'G', 'G · 1,6 L', 1.15, 30590, 18);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'jarra-moringa'), 'JARRA-MORINGA-AREI-P', 'areia', 'P', 'P · 0,8 L', 0.8, 18190, 20);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'jarra-moringa'), 'JARRA-MORINGA-AREI-M', 'areia', 'M', 'M · 1,2 L', 1, 23890, 14);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'jarra-moringa'), 'JARRA-MORINGA-AREI-G', 'areia', 'G', 'G · 1,6 L', 1.15, 30590, 19);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'jarra-moringa'), 'JARRA-MORINGA-GRAF-P', 'grafite', 'P', 'P · 0,8 L', 0.8, 18190, 21);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'jarra-moringa'), 'JARRA-MORINGA-GRAF-M', 'grafite', 'M', 'M · 1,2 L', 1, 23890, 22);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'jarra-moringa'), 'JARRA-MORINGA-GRAF-G', 'grafite', 'G', 'G · 1,6 L', 1.15, 30590, 17);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'jarra-moringa'), 'JARRA-MORINGA-CELA-P', 'celadon', 'P', 'P · 0,8 L', 0.8, 18190, 10);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'jarra-moringa'), 'JARRA-MORINGA-CELA-M', 'celadon', 'M', 'M · 1,2 L', 1, 23890, 3);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'jarra-moringa'), 'JARRA-MORINGA-CELA-G', 'celadon', 'G', 'G · 1,6 L', 1.15, 30590, 9);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'jarra-moringa'), 'JARRA-MORINGA-MEL-P', 'mel', 'P', 'P · 0,8 L', 0.8, 18190, 20);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'jarra-moringa'), 'JARRA-MORINGA-MEL-M', 'mel', 'M', 'M · 1,2 L', 1, 23890, 20);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'jarra-moringa'), 'JARRA-MORINGA-MEL-G', 'mel', 'G', 'G · 1,6 L', 1.15, 30590, 0);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'jarra-moringa'), 'crua', 'p/jarra-moringa/crua-a', 'Jarra Moringa em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'jarra-moringa'), 'crua', 'p/jarra-moringa/crua-b', 'Jarra Moringa em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'jarra-moringa'), 'areia', 'p/jarra-moringa/areia-a', 'Jarra Moringa em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'jarra-moringa'), 'areia', 'p/jarra-moringa/areia-b', 'Jarra Moringa em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'jarra-moringa'), 'grafite', 'p/jarra-moringa/grafite-a', 'Jarra Moringa em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'jarra-moringa'), 'grafite', 'p/jarra-moringa/grafite-b', 'Jarra Moringa em grafite, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'jarra-moringa'), 'celadon', 'p/jarra-moringa/celadon-a', 'Jarra Moringa em celadon, vista de três quartos', 30),
  ((select id from public.products where slug = 'jarra-moringa'), 'celadon', 'p/jarra-moringa/celadon-b', 'Jarra Moringa em celadon, vista de cima', 31);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'jarra-moringa'), 'mel', 'p/jarra-moringa/mel-a', 'Jarra Moringa em mel, vista de três quartos', 40),
  ((select id from public.products where slug = 'jarra-moringa'), 'mel', 'p/jarra-moringa/mel-b', 'Jarra Moringa em mel, vista de cima', 41);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('vaso-garrafa', 'Vaso Garrafa', (select id from public.categories where slug = 'ceramica'), 'Cerâmica · gargalo longo', 'Um pescoço longo para um galho só.', 'Corpo cilíndrico e gargalo alto. Funciona sozinho ou em trio, em alturas diferentes.', 'Grês queimado a 1.250 °C.', 'Esmalte interno impermeável: aceita água para flores. Limpe com pano úmido e sabão neutro.', '{"profile":[[0,36],[0.5,40],[0.68,18],[0.92,11],[1,14]],"height":215,"hollow":true,"material":"ceramic"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-garrafa'), 'VASO-GARRAFA-CRUA-P', 'crua', 'P', 'P · 22 cm', 0.8, 13590, 2);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-garrafa'), 'VASO-GARRAFA-CRUA-M', 'crua', 'M', 'M · 28 cm', 1, 17890, 16);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-garrafa'), 'VASO-GARRAFA-CRUA-G', 'crua', 'G', 'G · 32 cm', 1.15, 22890, 21);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-garrafa'), 'VASO-GARRAFA-AREI-P', 'areia', 'P', 'P · 22 cm', 0.8, 13590, 15);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-garrafa'), 'VASO-GARRAFA-AREI-M', 'areia', 'M', 'M · 28 cm', 1, 17890, 14);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-garrafa'), 'VASO-GARRAFA-AREI-G', 'areia', 'G', 'G · 32 cm', 1.15, 22890, 24);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-garrafa'), 'VASO-GARRAFA-GRAF-P', 'grafite', 'P', 'P · 22 cm', 0.8, 13590, 6);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-garrafa'), 'VASO-GARRAFA-GRAF-M', 'grafite', 'M', 'M · 28 cm', 1, 17890, 3);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-garrafa'), 'VASO-GARRAFA-GRAF-G', 'grafite', 'G', 'G · 32 cm', 1.15, 22890, 24);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-garrafa'), 'VASO-GARRAFA-CELA-P', 'celadon', 'P', 'P · 22 cm', 0.8, 13590, 17);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-garrafa'), 'VASO-GARRAFA-CELA-M', 'celadon', 'M', 'M · 28 cm', 1, 17890, 2);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-garrafa'), 'VASO-GARRAFA-CELA-G', 'celadon', 'G', 'G · 32 cm', 1.15, 22890, 3);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-garrafa'), 'VASO-GARRAFA-MEL-P', 'mel', 'P', 'P · 22 cm', 0.8, 13590, 3);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-garrafa'), 'VASO-GARRAFA-MEL-M', 'mel', 'M', 'M · 28 cm', 1, 17890, 11);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-garrafa'), 'VASO-GARRAFA-MEL-G', 'mel', 'G', 'G · 32 cm', 1.15, 22890, 2);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-garrafa'), 'crua', 'p/vaso-garrafa/crua-a', 'Vaso Garrafa em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'vaso-garrafa'), 'crua', 'p/vaso-garrafa/crua-b', 'Vaso Garrafa em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-garrafa'), 'areia', 'p/vaso-garrafa/areia-a', 'Vaso Garrafa em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'vaso-garrafa'), 'areia', 'p/vaso-garrafa/areia-b', 'Vaso Garrafa em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-garrafa'), 'grafite', 'p/vaso-garrafa/grafite-a', 'Vaso Garrafa em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'vaso-garrafa'), 'grafite', 'p/vaso-garrafa/grafite-b', 'Vaso Garrafa em grafite, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-garrafa'), 'celadon', 'p/vaso-garrafa/celadon-a', 'Vaso Garrafa em celadon, vista de três quartos', 30),
  ((select id from public.products where slug = 'vaso-garrafa'), 'celadon', 'p/vaso-garrafa/celadon-b', 'Vaso Garrafa em celadon, vista de cima', 31);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-garrafa'), 'mel', 'p/vaso-garrafa/mel-a', 'Vaso Garrafa em mel, vista de três quartos', 40),
  ((select id from public.products where slug = 'vaso-garrafa'), 'mel', 'p/vaso-garrafa/mel-b', 'Vaso Garrafa em mel, vista de cima', 41);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('cachepo-raiz', 'Cachepô Raiz', (select id from public.categories where slug = 'ceramica'), 'Cerâmica · para plantas', 'Casa de barro para o que cresce devagar.', 'Cachepô com furo de drenagem e prato acoplado na base.', 'Terracota sem esmalte externo, que respira junto com a planta.', 'Não precisa de esmalte por fora; limpe com escova seca.', '{"profile":[[0,44],[0.2,54],[0.85,70],[1,74]],"height":120,"hollow":true,"material":"ceramic"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'cachepo-raiz'), 'CACHEPO-RAIZ-CRUA-P', 'crua', 'P', 'P · 12 cm', 0.8, 12090, 9);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'cachepo-raiz'), 'CACHEPO-RAIZ-CRUA-M', 'crua', 'M', 'M · 15 cm', 1, 15890, 8);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'cachepo-raiz'), 'CACHEPO-RAIZ-CRUA-G', 'crua', 'G', 'G · 18 cm', 1.15, 20390, 13);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'cachepo-raiz'), 'CACHEPO-RAIZ-AREI-P', 'areia', 'P', 'P · 12 cm', 0.8, 12090, 11);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'cachepo-raiz'), 'CACHEPO-RAIZ-AREI-M', 'areia', 'M', 'M · 15 cm', 1, 15890, 24);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'cachepo-raiz'), 'CACHEPO-RAIZ-AREI-G', 'areia', 'G', 'G · 18 cm', 1.15, 20390, 0);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'cachepo-raiz'), 'CACHEPO-RAIZ-GRAF-P', 'grafite', 'P', 'P · 12 cm', 0.8, 12090, 24);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'cachepo-raiz'), 'CACHEPO-RAIZ-GRAF-M', 'grafite', 'M', 'M · 15 cm', 1, 15890, 15);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'cachepo-raiz'), 'CACHEPO-RAIZ-GRAF-G', 'grafite', 'G', 'G · 18 cm', 1.15, 20390, 3);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'cachepo-raiz'), 'CACHEPO-RAIZ-CELA-P', 'celadon', 'P', 'P · 12 cm', 0.8, 12090, 21);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'cachepo-raiz'), 'CACHEPO-RAIZ-CELA-M', 'celadon', 'M', 'M · 15 cm', 1, 15890, 7);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'cachepo-raiz'), 'CACHEPO-RAIZ-CELA-G', 'celadon', 'G', 'G · 18 cm', 1.15, 20390, 17);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'cachepo-raiz'), 'CACHEPO-RAIZ-MEL-P', 'mel', 'P', 'P · 12 cm', 0.8, 12090, 6);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'cachepo-raiz'), 'CACHEPO-RAIZ-MEL-M', 'mel', 'M', 'M · 15 cm', 1, 15890, 12);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'cachepo-raiz'), 'CACHEPO-RAIZ-MEL-G', 'mel', 'G', 'G · 18 cm', 1.15, 20390, 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'cachepo-raiz'), 'crua', 'p/cachepo-raiz/crua-a', 'Cachepô Raiz em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'cachepo-raiz'), 'crua', 'p/cachepo-raiz/crua-b', 'Cachepô Raiz em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'cachepo-raiz'), 'areia', 'p/cachepo-raiz/areia-a', 'Cachepô Raiz em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'cachepo-raiz'), 'areia', 'p/cachepo-raiz/areia-b', 'Cachepô Raiz em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'cachepo-raiz'), 'grafite', 'p/cachepo-raiz/grafite-a', 'Cachepô Raiz em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'cachepo-raiz'), 'grafite', 'p/cachepo-raiz/grafite-b', 'Cachepô Raiz em grafite, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'cachepo-raiz'), 'celadon', 'p/cachepo-raiz/celadon-a', 'Cachepô Raiz em celadon, vista de três quartos', 30),
  ((select id from public.products where slug = 'cachepo-raiz'), 'celadon', 'p/cachepo-raiz/celadon-b', 'Cachepô Raiz em celadon, vista de cima', 31);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'cachepo-raiz'), 'mel', 'p/cachepo-raiz/mel-a', 'Cachepô Raiz em mel, vista de três quartos', 40),
  ((select id from public.products where slug = 'cachepo-raiz'), 'mel', 'p/cachepo-raiz/mel-b', 'Cachepô Raiz em mel, vista de cima', 41);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('vaso-onda', 'Vaso Onda', (select id from public.categories where slug = 'ceramica'), 'Cerâmica · relevo', 'O dedo do oleiro deixou a marca, e a gente deixou ficar.', 'Perfil ondulado em três anéis, marcado durante a subida da argila no torno.', 'Grês queimado a 1.250 °C.', 'Esmalte interno impermeável: aceita água para flores. Limpe com pano úmido e sabão neutro.', '{"profile":[[0,32],[0.2,50],[0.4,40],[0.6,56],[0.8,38],[1,46]],"height":200,"hollow":true,"material":"ceramic"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-onda'), 'VASO-ONDA-CRUA-P', 'crua', 'P', 'P · 20 cm', 0.8, 20390, 17);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-onda'), 'VASO-ONDA-CRUA-M', 'crua', 'M', 'M · 26 cm', 1, 26890, 7);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-onda'), 'VASO-ONDA-CRUA-G', 'crua', 'G', 'G · 30 cm', 1.15, 34390, 21);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-onda'), 'VASO-ONDA-AREI-P', 'areia', 'P', 'P · 20 cm', 0.8, 20390, 20);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-onda'), 'VASO-ONDA-AREI-M', 'areia', 'M', 'M · 26 cm', 1, 26890, 21);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-onda'), 'VASO-ONDA-AREI-G', 'areia', 'G', 'G · 30 cm', 1.15, 34390, 11);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-onda'), 'VASO-ONDA-GRAF-P', 'grafite', 'P', 'P · 20 cm', 0.8, 20390, 22);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-onda'), 'VASO-ONDA-GRAF-M', 'grafite', 'M', 'M · 26 cm', 1, 26890, 8);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-onda'), 'VASO-ONDA-GRAF-G', 'grafite', 'G', 'G · 30 cm', 1.15, 34390, 18);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-onda'), 'VASO-ONDA-CELA-P', 'celadon', 'P', 'P · 20 cm', 0.8, 20390, 17);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-onda'), 'VASO-ONDA-CELA-M', 'celadon', 'M', 'M · 26 cm', 1, 26890, 0);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-onda'), 'VASO-ONDA-CELA-G', 'celadon', 'G', 'G · 30 cm', 1.15, 34390, 16);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-onda'), 'VASO-ONDA-MEL-P', 'mel', 'P', 'P · 20 cm', 0.8, 20390, 21);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-onda'), 'VASO-ONDA-MEL-M', 'mel', 'M', 'M · 26 cm', 1, 26890, 1);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-onda'), 'VASO-ONDA-MEL-G', 'mel', 'G', 'G · 30 cm', 1.15, 34390, 2);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-onda'), 'crua', 'p/vaso-onda/crua-a', 'Vaso Onda em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'vaso-onda'), 'crua', 'p/vaso-onda/crua-b', 'Vaso Onda em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-onda'), 'areia', 'p/vaso-onda/areia-a', 'Vaso Onda em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'vaso-onda'), 'areia', 'p/vaso-onda/areia-b', 'Vaso Onda em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-onda'), 'grafite', 'p/vaso-onda/grafite-a', 'Vaso Onda em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'vaso-onda'), 'grafite', 'p/vaso-onda/grafite-b', 'Vaso Onda em grafite, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-onda'), 'celadon', 'p/vaso-onda/celadon-a', 'Vaso Onda em celadon, vista de três quartos', 30),
  ((select id from public.products where slug = 'vaso-onda'), 'celadon', 'p/vaso-onda/celadon-b', 'Vaso Onda em celadon, vista de cima', 31);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-onda'), 'mel', 'p/vaso-onda/mel-a', 'Vaso Onda em mel, vista de três quartos', 40),
  ((select id from public.products where slug = 'vaso-onda'), 'mel', 'p/vaso-onda/mel-b', 'Vaso Onda em mel, vista de cima', 41);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('tigela-baixa', 'Tigela Baixa', (select id from public.categories where slug = 'mesa'), 'Mesa · servir', 'Rasa o bastante para salada, funda o bastante para o caldo.', 'Tigela de servir com abertura larga e pé discreto.', 'Grês esmaltado, livre de chumbo e cádmio.', 'Pode ir à lava-louças e ao micro-ondas. Evite choque térmico: não leve do congelador direto ao forno.', '{"profile":[[0,28],[0.35,62],[0.75,82],[1,88]],"height":80,"hollow":true,"material":"ceramic"}'::jsonb, true);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-baixa'), 'TIGELA-BAIXA-CRUA-P', 'crua', 'P', 'P · 18 cm', 0.8, 11290, 20);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-baixa'), 'TIGELA-BAIXA-CRUA-M', 'crua', 'M', 'M · 24 cm', 1, 14890, 15);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-baixa'), 'TIGELA-BAIXA-CRUA-G', 'crua', 'G', 'G · 28 cm', 1.15, 19090, 10);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-baixa'), 'TIGELA-BAIXA-AREI-P', 'areia', 'P', 'P · 18 cm', 0.8, 11290, 7);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-baixa'), 'TIGELA-BAIXA-AREI-M', 'areia', 'M', 'M · 24 cm', 1, 14890, 22);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-baixa'), 'TIGELA-BAIXA-AREI-G', 'areia', 'G', 'G · 28 cm', 1.15, 19090, 8);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-baixa'), 'TIGELA-BAIXA-GRAF-P', 'grafite', 'P', 'P · 18 cm', 0.8, 11290, 20);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-baixa'), 'TIGELA-BAIXA-GRAF-M', 'grafite', 'M', 'M · 24 cm', 1, 14890, 24);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-baixa'), 'TIGELA-BAIXA-GRAF-G', 'grafite', 'G', 'G · 28 cm', 1.15, 19090, 0);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-baixa'), 'TIGELA-BAIXA-CELA-P', 'celadon', 'P', 'P · 18 cm', 0.8, 11290, 20);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-baixa'), 'TIGELA-BAIXA-CELA-M', 'celadon', 'M', 'M · 24 cm', 1, 14890, 2);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-baixa'), 'TIGELA-BAIXA-CELA-G', 'celadon', 'G', 'G · 28 cm', 1.15, 19090, 1);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-baixa'), 'TIGELA-BAIXA-MEL-P', 'mel', 'P', 'P · 18 cm', 0.8, 11290, 3);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-baixa'), 'TIGELA-BAIXA-MEL-M', 'mel', 'M', 'M · 24 cm', 1, 14890, 21);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-baixa'), 'TIGELA-BAIXA-MEL-G', 'mel', 'G', 'G · 28 cm', 1.15, 19090, 12);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'tigela-baixa'), 'crua', 'p/tigela-baixa/crua-a', 'Tigela Baixa em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'tigela-baixa'), 'crua', 'p/tigela-baixa/crua-b', 'Tigela Baixa em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'tigela-baixa'), 'areia', 'p/tigela-baixa/areia-a', 'Tigela Baixa em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'tigela-baixa'), 'areia', 'p/tigela-baixa/areia-b', 'Tigela Baixa em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'tigela-baixa'), 'grafite', 'p/tigela-baixa/grafite-a', 'Tigela Baixa em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'tigela-baixa'), 'grafite', 'p/tigela-baixa/grafite-b', 'Tigela Baixa em grafite, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'tigela-baixa'), 'celadon', 'p/tigela-baixa/celadon-a', 'Tigela Baixa em celadon, vista de três quartos', 30),
  ((select id from public.products where slug = 'tigela-baixa'), 'celadon', 'p/tigela-baixa/celadon-b', 'Tigela Baixa em celadon, vista de cima', 31);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'tigela-baixa'), 'mel', 'p/tigela-baixa/mel-a', 'Tigela Baixa em mel, vista de três quartos', 40),
  ((select id from public.products where slug = 'tigela-baixa'), 'mel', 'p/tigela-baixa/mel-b', 'Tigela Baixa em mel, vista de cima', 41);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('tigela-funda', 'Tigela Funda', (select id from public.categories where slug = 'mesa'), 'Mesa · cumbuca', 'Cabe a sopa inteira e as duas mãos em volta.', 'Cumbuca para sopa, açaí ou ramen, com paredes altas que seguram o calor.', 'Grês esmaltado, livre de chumbo e cádmio.', 'Pode ir à lava-louças e ao micro-ondas. Evite choque térmico: não leve do congelador direto ao forno.', '{"profile":[[0,26],[0.3,50],[0.7,62],[1,64]],"height":95,"hollow":true,"material":"ceramic"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-funda'), 'TIGELA-FUNDA-CRUA-P', 'crua', 'P', 'P · 400 ml', 0.8, 7490, 0);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-funda'), 'TIGELA-FUNDA-CRUA-M', 'crua', 'M', 'M · 600 ml', 1, 9890, 1);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-funda'), 'TIGELA-FUNDA-CRUA-G', 'crua', 'G', 'G · 800 ml', 1.15, 12690, 2);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-funda'), 'TIGELA-FUNDA-AREI-P', 'areia', 'P', 'P · 400 ml', 0.8, 7490, 14);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-funda'), 'TIGELA-FUNDA-AREI-M', 'areia', 'M', 'M · 600 ml', 1, 9890, 8);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-funda'), 'TIGELA-FUNDA-AREI-G', 'areia', 'G', 'G · 800 ml', 1.15, 12690, 2);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-funda'), 'TIGELA-FUNDA-GRAF-P', 'grafite', 'P', 'P · 400 ml', 0.8, 7490, 23);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-funda'), 'TIGELA-FUNDA-GRAF-M', 'grafite', 'M', 'M · 600 ml', 1, 9890, 22);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-funda'), 'TIGELA-FUNDA-GRAF-G', 'grafite', 'G', 'G · 800 ml', 1.15, 12690, 1);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-funda'), 'TIGELA-FUNDA-CELA-P', 'celadon', 'P', 'P · 400 ml', 0.8, 7490, 24);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-funda'), 'TIGELA-FUNDA-CELA-M', 'celadon', 'M', 'M · 600 ml', 1, 9890, 9);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-funda'), 'TIGELA-FUNDA-CELA-G', 'celadon', 'G', 'G · 800 ml', 1.15, 12690, 23);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-funda'), 'TIGELA-FUNDA-MEL-P', 'mel', 'P', 'P · 400 ml', 0.8, 7490, 12);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-funda'), 'TIGELA-FUNDA-MEL-M', 'mel', 'M', 'M · 600 ml', 1, 9890, 17);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'tigela-funda'), 'TIGELA-FUNDA-MEL-G', 'mel', 'G', 'G · 800 ml', 1.15, 12690, 22);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'tigela-funda'), 'crua', 'p/tigela-funda/crua-a', 'Tigela Funda em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'tigela-funda'), 'crua', 'p/tigela-funda/crua-b', 'Tigela Funda em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'tigela-funda'), 'areia', 'p/tigela-funda/areia-a', 'Tigela Funda em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'tigela-funda'), 'areia', 'p/tigela-funda/areia-b', 'Tigela Funda em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'tigela-funda'), 'grafite', 'p/tigela-funda/grafite-a', 'Tigela Funda em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'tigela-funda'), 'grafite', 'p/tigela-funda/grafite-b', 'Tigela Funda em grafite, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'tigela-funda'), 'celadon', 'p/tigela-funda/celadon-a', 'Tigela Funda em celadon, vista de três quartos', 30),
  ((select id from public.products where slug = 'tigela-funda'), 'celadon', 'p/tigela-funda/celadon-b', 'Tigela Funda em celadon, vista de cima', 31);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'tigela-funda'), 'mel', 'p/tigela-funda/mel-a', 'Tigela Funda em mel, vista de três quartos', 40),
  ((select id from public.products where slug = 'tigela-funda'), 'mel', 'p/tigela-funda/mel-b', 'Tigela Funda em mel, vista de cima', 41);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('prato-raso', 'Prato Raso', (select id from public.categories where slug = 'mesa'), 'Mesa · jantar', 'A borda sobe só o bastante para segurar o molho.', 'Prato raso de 27 cm com aba curta.', 'Grês esmaltado, livre de chumbo e cádmio.', 'Pode ir à lava-louças e ao micro-ondas. Evite choque térmico: não leve do congelador direto ao forno.', '{"profile":[[0,46],[0.5,86],[1,94]],"height":22,"hollow":true,"material":"ceramic"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-raso'), 'PRATO-RASO-CRUA-P', 'crua', 'P', 'P · 21 cm', 0.8, 7490, 0);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-raso'), 'PRATO-RASO-CRUA-M', 'crua', 'M', 'M · 27 cm', 1, 9890, 10);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-raso'), 'PRATO-RASO-CRUA-G', 'crua', 'G', 'G · 31 cm', 1.15, 12690, 19);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-raso'), 'PRATO-RASO-AREI-P', 'areia', 'P', 'P · 21 cm', 0.8, 7490, 23);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-raso'), 'PRATO-RASO-AREI-M', 'areia', 'M', 'M · 27 cm', 1, 9890, 0);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-raso'), 'PRATO-RASO-AREI-G', 'areia', 'G', 'G · 31 cm', 1.15, 12690, 2);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-raso'), 'PRATO-RASO-GRAF-P', 'grafite', 'P', 'P · 21 cm', 0.8, 7490, 14);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-raso'), 'PRATO-RASO-GRAF-M', 'grafite', 'M', 'M · 27 cm', 1, 9890, 6);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-raso'), 'PRATO-RASO-GRAF-G', 'grafite', 'G', 'G · 31 cm', 1.15, 12690, 15);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-raso'), 'PRATO-RASO-CELA-P', 'celadon', 'P', 'P · 21 cm', 0.8, 7490, 1);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-raso'), 'PRATO-RASO-CELA-M', 'celadon', 'M', 'M · 27 cm', 1, 9890, 9);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-raso'), 'PRATO-RASO-CELA-G', 'celadon', 'G', 'G · 31 cm', 1.15, 12690, 23);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-raso'), 'PRATO-RASO-MEL-P', 'mel', 'P', 'P · 21 cm', 0.8, 7490, 24);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-raso'), 'PRATO-RASO-MEL-M', 'mel', 'M', 'M · 27 cm', 1, 9890, 15);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-raso'), 'PRATO-RASO-MEL-G', 'mel', 'G', 'G · 31 cm', 1.15, 12690, 3);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'prato-raso'), 'crua', 'p/prato-raso/crua-a', 'Prato Raso em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'prato-raso'), 'crua', 'p/prato-raso/crua-b', 'Prato Raso em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'prato-raso'), 'areia', 'p/prato-raso/areia-a', 'Prato Raso em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'prato-raso'), 'areia', 'p/prato-raso/areia-b', 'Prato Raso em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'prato-raso'), 'grafite', 'p/prato-raso/grafite-a', 'Prato Raso em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'prato-raso'), 'grafite', 'p/prato-raso/grafite-b', 'Prato Raso em grafite, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'prato-raso'), 'celadon', 'p/prato-raso/celadon-a', 'Prato Raso em celadon, vista de três quartos', 30),
  ((select id from public.products where slug = 'prato-raso'), 'celadon', 'p/prato-raso/celadon-b', 'Prato Raso em celadon, vista de cima', 31);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'prato-raso'), 'mel', 'p/prato-raso/mel-a', 'Prato Raso em mel, vista de três quartos', 40),
  ((select id from public.products where slug = 'prato-raso'), 'mel', 'p/prato-raso/mel-b', 'Prato Raso em mel, vista de cima', 41);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('prato-fundo', 'Prato Fundo', (select id from public.categories where slug = 'mesa'), 'Mesa · massas', 'Para o macarrão de domingo.', 'Prato fundo de 24 cm com centro rebaixado.', 'Grês esmaltado, livre de chumbo e cádmio.', 'Pode ir à lava-louças e ao micro-ondas. Evite choque térmico: não leve do congelador direto ao forno.', '{"profile":[[0,40],[0.45,72],[0.8,88],[1,92]],"height":40,"hollow":true,"material":"ceramic"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-fundo'), 'PRATO-FUNDO-CRUA-P', 'crua', 'P', 'P · 20 cm', 0.8, 8290, 18);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-fundo'), 'PRATO-FUNDO-CRUA-M', 'crua', 'M', 'M · 24 cm', 1, 10890, 19);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-fundo'), 'PRATO-FUNDO-CRUA-G', 'crua', 'G', 'G · 28 cm', 1.15, 13990, 14);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-fundo'), 'PRATO-FUNDO-AREI-P', 'areia', 'P', 'P · 20 cm', 0.8, 8290, 0);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-fundo'), 'PRATO-FUNDO-AREI-M', 'areia', 'M', 'M · 24 cm', 1, 10890, 17);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-fundo'), 'PRATO-FUNDO-AREI-G', 'areia', 'G', 'G · 28 cm', 1.15, 13990, 12);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-fundo'), 'PRATO-FUNDO-GRAF-P', 'grafite', 'P', 'P · 20 cm', 0.8, 8290, 15);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-fundo'), 'PRATO-FUNDO-GRAF-M', 'grafite', 'M', 'M · 24 cm', 1, 10890, 10);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-fundo'), 'PRATO-FUNDO-GRAF-G', 'grafite', 'G', 'G · 28 cm', 1.15, 13990, 2);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-fundo'), 'PRATO-FUNDO-CELA-P', 'celadon', 'P', 'P · 20 cm', 0.8, 8290, 18);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-fundo'), 'PRATO-FUNDO-CELA-M', 'celadon', 'M', 'M · 24 cm', 1, 10890, 23);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-fundo'), 'PRATO-FUNDO-CELA-G', 'celadon', 'G', 'G · 28 cm', 1.15, 13990, 0);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-fundo'), 'PRATO-FUNDO-MEL-P', 'mel', 'P', 'P · 20 cm', 0.8, 8290, 11);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-fundo'), 'PRATO-FUNDO-MEL-M', 'mel', 'M', 'M · 24 cm', 1, 10890, 20);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'prato-fundo'), 'PRATO-FUNDO-MEL-G', 'mel', 'G', 'G · 28 cm', 1.15, 13990, 10);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'prato-fundo'), 'crua', 'p/prato-fundo/crua-a', 'Prato Fundo em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'prato-fundo'), 'crua', 'p/prato-fundo/crua-b', 'Prato Fundo em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'prato-fundo'), 'areia', 'p/prato-fundo/areia-a', 'Prato Fundo em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'prato-fundo'), 'areia', 'p/prato-fundo/areia-b', 'Prato Fundo em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'prato-fundo'), 'grafite', 'p/prato-fundo/grafite-a', 'Prato Fundo em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'prato-fundo'), 'grafite', 'p/prato-fundo/grafite-b', 'Prato Fundo em grafite, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'prato-fundo'), 'celadon', 'p/prato-fundo/celadon-a', 'Prato Fundo em celadon, vista de três quartos', 30),
  ((select id from public.products where slug = 'prato-fundo'), 'celadon', 'p/prato-fundo/celadon-b', 'Prato Fundo em celadon, vista de cima', 31);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'prato-fundo'), 'mel', 'p/prato-fundo/mel-a', 'Prato Fundo em mel, vista de três quartos', 40),
  ((select id from public.products where slug = 'prato-fundo'), 'mel', 'p/prato-fundo/mel-b', 'Prato Fundo em mel, vista de cima', 41);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('caneca-torno', 'Caneca Torno', (select id from public.categories where slug = 'mesa'), 'Mesa · café', 'A primeira peça que todo aprendiz faz no torno.', 'Caneca de 350 ml, paredes grossas que mantêm o café quente por mais tempo.', 'Grês esmaltado, livre de chumbo e cádmio.', 'Pode ir à lava-louças e ao micro-ondas. Evite choque térmico: não leve do congelador direto ao forno.', '{"profile":[[0,36],[0.1,42],[1,46]],"height":110,"hollow":true,"material":"ceramic"}'::jsonb, true);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'caneca-torno'), 'CANECA-TORNO-CRUA-P', 'crua', 'P', 'P · 250 ml', 0.8, 6790, 0);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'caneca-torno'), 'CANECA-TORNO-CRUA-M', 'crua', 'M', 'M · 350 ml', 1, 8890, 17);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'caneca-torno'), 'CANECA-TORNO-CRUA-G', 'crua', 'G', 'G · 450 ml', 1.15, 11390, 12);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'caneca-torno'), 'CANECA-TORNO-AREI-P', 'areia', 'P', 'P · 250 ml', 0.8, 6790, 14);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'caneca-torno'), 'CANECA-TORNO-AREI-M', 'areia', 'M', 'M · 350 ml', 1, 8890, 15);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'caneca-torno'), 'CANECA-TORNO-AREI-G', 'areia', 'G', 'G · 450 ml', 1.15, 11390, 1);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'caneca-torno'), 'CANECA-TORNO-GRAF-P', 'grafite', 'P', 'P · 250 ml', 0.8, 6790, 15);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'caneca-torno'), 'CANECA-TORNO-GRAF-M', 'grafite', 'M', 'M · 350 ml', 1, 8890, 20);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'caneca-torno'), 'CANECA-TORNO-GRAF-G', 'grafite', 'G', 'G · 450 ml', 1.15, 11390, 0);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'caneca-torno'), 'CANECA-TORNO-CELA-P', 'celadon', 'P', 'P · 250 ml', 0.8, 6790, 2);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'caneca-torno'), 'CANECA-TORNO-CELA-M', 'celadon', 'M', 'M · 350 ml', 1, 8890, 3);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'caneca-torno'), 'CANECA-TORNO-CELA-G', 'celadon', 'G', 'G · 450 ml', 1.15, 11390, 1);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'caneca-torno'), 'CANECA-TORNO-MEL-P', 'mel', 'P', 'P · 250 ml', 0.8, 6790, 16);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'caneca-torno'), 'CANECA-TORNO-MEL-M', 'mel', 'M', 'M · 350 ml', 1, 8890, 12);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'caneca-torno'), 'CANECA-TORNO-MEL-G', 'mel', 'G', 'G · 450 ml', 1.15, 11390, 22);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'caneca-torno'), 'crua', 'p/caneca-torno/crua-a', 'Caneca Torno em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'caneca-torno'), 'crua', 'p/caneca-torno/crua-b', 'Caneca Torno em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'caneca-torno'), 'areia', 'p/caneca-torno/areia-a', 'Caneca Torno em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'caneca-torno'), 'areia', 'p/caneca-torno/areia-b', 'Caneca Torno em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'caneca-torno'), 'grafite', 'p/caneca-torno/grafite-a', 'Caneca Torno em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'caneca-torno'), 'grafite', 'p/caneca-torno/grafite-b', 'Caneca Torno em grafite, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'caneca-torno'), 'celadon', 'p/caneca-torno/celadon-a', 'Caneca Torno em celadon, vista de três quartos', 30),
  ((select id from public.products where slug = 'caneca-torno'), 'celadon', 'p/caneca-torno/celadon-b', 'Caneca Torno em celadon, vista de cima', 31);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'caneca-torno'), 'mel', 'p/caneca-torno/mel-a', 'Caneca Torno em mel, vista de três quartos', 40),
  ((select id from public.products where slug = 'caneca-torno'), 'mel', 'p/caneca-torno/mel-b', 'Caneca Torno em mel, vista de cima', 41);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('xicara-cafe', 'Xícara de Café', (select id from public.categories where slug = 'mesa'), 'Mesa · espresso', 'Pequena, para quem toma café em pé.', 'Xícara de 90 ml com boca aberta para o aroma.', 'Grês esmaltado, livre de chumbo e cádmio.', 'Pode ir à lava-louças e ao micro-ondas. Evite choque térmico: não leve do congelador direto ao forno.', '{"profile":[[0,22],[0.15,30],[0.7,40],[1,44]],"height":70,"hollow":true,"material":"ceramic"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'xicara-cafe'), 'XICARA-CAFE-CRUA-P', 'crua', 'P', 'P · 70 ml', 0.8, 5190, 13);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'xicara-cafe'), 'XICARA-CAFE-CRUA-M', 'crua', 'M', 'M · 90 ml', 1, 6890, 1);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'xicara-cafe'), 'XICARA-CAFE-CRUA-G', 'crua', 'G', 'G · 120 ml', 1.15, 8790, 22);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'xicara-cafe'), 'XICARA-CAFE-AREI-P', 'areia', 'P', 'P · 70 ml', 0.8, 5190, 2);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'xicara-cafe'), 'XICARA-CAFE-AREI-M', 'areia', 'M', 'M · 90 ml', 1, 6890, 9);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'xicara-cafe'), 'XICARA-CAFE-AREI-G', 'areia', 'G', 'G · 120 ml', 1.15, 8790, 14);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'xicara-cafe'), 'XICARA-CAFE-GRAF-P', 'grafite', 'P', 'P · 70 ml', 0.8, 5190, 23);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'xicara-cafe'), 'XICARA-CAFE-GRAF-M', 'grafite', 'M', 'M · 90 ml', 1, 6890, 22);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'xicara-cafe'), 'XICARA-CAFE-GRAF-G', 'grafite', 'G', 'G · 120 ml', 1.15, 8790, 13);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'xicara-cafe'), 'XICARA-CAFE-CELA-P', 'celadon', 'P', 'P · 70 ml', 0.8, 5190, 14);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'xicara-cafe'), 'XICARA-CAFE-CELA-M', 'celadon', 'M', 'M · 90 ml', 1, 6890, 6);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'xicara-cafe'), 'XICARA-CAFE-CELA-G', 'celadon', 'G', 'G · 120 ml', 1.15, 8790, 15);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'xicara-cafe'), 'XICARA-CAFE-MEL-P', 'mel', 'P', 'P · 70 ml', 0.8, 5190, 15);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'xicara-cafe'), 'XICARA-CAFE-MEL-M', 'mel', 'M', 'M · 90 ml', 1, 6890, 9);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'xicara-cafe'), 'XICARA-CAFE-MEL-G', 'mel', 'G', 'G · 120 ml', 1.15, 8790, 3);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'xicara-cafe'), 'crua', 'p/xicara-cafe/crua-a', 'Xícara de Café em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'xicara-cafe'), 'crua', 'p/xicara-cafe/crua-b', 'Xícara de Café em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'xicara-cafe'), 'areia', 'p/xicara-cafe/areia-a', 'Xícara de Café em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'xicara-cafe'), 'areia', 'p/xicara-cafe/areia-b', 'Xícara de Café em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'xicara-cafe'), 'grafite', 'p/xicara-cafe/grafite-a', 'Xícara de Café em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'xicara-cafe'), 'grafite', 'p/xicara-cafe/grafite-b', 'Xícara de Café em grafite, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'xicara-cafe'), 'celadon', 'p/xicara-cafe/celadon-a', 'Xícara de Café em celadon, vista de três quartos', 30),
  ((select id from public.products where slug = 'xicara-cafe'), 'celadon', 'p/xicara-cafe/celadon-b', 'Xícara de Café em celadon, vista de cima', 31);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'xicara-cafe'), 'mel', 'p/xicara-cafe/mel-a', 'Xícara de Café em mel, vista de três quartos', 40),
  ((select id from public.products where slug = 'xicara-cafe'), 'mel', 'p/xicara-cafe/mel-b', 'Xícara de Café em mel, vista de cima', 41);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('copo-barro', 'Copo de Barro', (select id from public.categories where slug = 'mesa'), 'Mesa · água', 'Copo sem alça, como se bebe no interior.', 'Copo de 300 ml com leve abertura e textura de argila na base.', 'Grês esmaltado por dentro, base em argila aparente.', 'Pode ir à lava-louças e ao micro-ondas. Evite choque térmico: não leve do congelador direto ao forno.', '{"profile":[[0,30],[0.5,36],[1,40]],"height":105,"hollow":true,"material":"ceramic"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'copo-barro'), 'COPO-BARRO-CRUA-P', 'crua', 'P', 'P · 200 ml', 0.8, 5190, 2);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'copo-barro'), 'COPO-BARRO-CRUA-M', 'crua', 'M', 'M · 300 ml', 1, 6890, 2);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'copo-barro'), 'COPO-BARRO-CRUA-G', 'crua', 'G', 'G · 400 ml', 1.15, 8790, 23);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'copo-barro'), 'COPO-BARRO-AREI-P', 'areia', 'P', 'P · 200 ml', 0.8, 5190, 1);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'copo-barro'), 'COPO-BARRO-AREI-M', 'areia', 'M', 'M · 300 ml', 1, 6890, 3);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'copo-barro'), 'COPO-BARRO-AREI-G', 'areia', 'G', 'G · 400 ml', 1.15, 8790, 11);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'copo-barro'), 'COPO-BARRO-GRAF-P', 'grafite', 'P', 'P · 200 ml', 0.8, 5190, 0);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'copo-barro'), 'COPO-BARRO-GRAF-M', 'grafite', 'M', 'M · 300 ml', 1, 6890, 13);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'copo-barro'), 'COPO-BARRO-GRAF-G', 'grafite', 'G', 'G · 400 ml', 1.15, 8790, 18);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'copo-barro'), 'COPO-BARRO-CELA-P', 'celadon', 'P', 'P · 200 ml', 0.8, 5190, 1);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'copo-barro'), 'COPO-BARRO-CELA-M', 'celadon', 'M', 'M · 300 ml', 1, 6890, 21);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'copo-barro'), 'COPO-BARRO-CELA-G', 'celadon', 'G', 'G · 400 ml', 1.15, 8790, 12);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'copo-barro'), 'COPO-BARRO-MEL-P', 'mel', 'P', 'P · 200 ml', 0.8, 5190, 12);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'copo-barro'), 'COPO-BARRO-MEL-M', 'mel', 'M', 'M · 300 ml', 1, 6890, 3);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'copo-barro'), 'COPO-BARRO-MEL-G', 'mel', 'G', 'G · 400 ml', 1.15, 8790, 2);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'copo-barro'), 'crua', 'p/copo-barro/crua-a', 'Copo de Barro em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'copo-barro'), 'crua', 'p/copo-barro/crua-b', 'Copo de Barro em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'copo-barro'), 'areia', 'p/copo-barro/areia-a', 'Copo de Barro em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'copo-barro'), 'areia', 'p/copo-barro/areia-b', 'Copo de Barro em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'copo-barro'), 'grafite', 'p/copo-barro/grafite-a', 'Copo de Barro em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'copo-barro'), 'grafite', 'p/copo-barro/grafite-b', 'Copo de Barro em grafite, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'copo-barro'), 'celadon', 'p/copo-barro/celadon-a', 'Copo de Barro em celadon, vista de três quartos', 30),
  ((select id from public.products where slug = 'copo-barro'), 'celadon', 'p/copo-barro/celadon-b', 'Copo de Barro em celadon, vista de cima', 31);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'copo-barro'), 'mel', 'p/copo-barro/mel-a', 'Copo de Barro em mel, vista de três quartos', 40),
  ((select id from public.products where slug = 'copo-barro'), 'mel', 'p/copo-barro/mel-b', 'Copo de Barro em mel, vista de cima', 41);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('bowl-pe', 'Bowl com Pé', (select id from public.categories where slug = 'mesa'), 'Mesa · frutas', 'Um pedestal pequeno para o que está maduro.', 'Fruteira com pé torneado, eleva a peça da mesa.', 'Grês esmaltado.', 'Pode ir à lava-louças e ao micro-ondas. Evite choque térmico: não leve do congelador direto ao forno.', '{"profile":[[0,20],[0.12,22],[0.18,40],[0.6,70],[1,76]],"height":90,"hollow":true,"material":"ceramic"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'bowl-pe'), 'BOWL-PE-CRUA-P', 'crua', 'P', 'P · 20 cm', 0.8, 9790, 1);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'bowl-pe'), 'BOWL-PE-CRUA-M', 'crua', 'M', 'M · 25 cm', 1, 12890, 13);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'bowl-pe'), 'BOWL-PE-CRUA-G', 'crua', 'G', 'G · 29 cm', 1.15, 16490, 8);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'bowl-pe'), 'BOWL-PE-AREI-P', 'areia', 'P', 'P · 20 cm', 0.8, 9790, 17);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'bowl-pe'), 'BOWL-PE-AREI-M', 'areia', 'M', 'M · 25 cm', 1, 12890, 7);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'bowl-pe'), 'BOWL-PE-AREI-G', 'areia', 'G', 'G · 29 cm', 1.15, 16490, 16);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'bowl-pe'), 'BOWL-PE-GRAF-P', 'grafite', 'P', 'P · 20 cm', 0.8, 9790, 6);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'bowl-pe'), 'BOWL-PE-GRAF-M', 'grafite', 'M', 'M · 25 cm', 1, 12890, 19);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'bowl-pe'), 'BOWL-PE-GRAF-G', 'grafite', 'G', 'G · 29 cm', 1.15, 16490, 10);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'bowl-pe'), 'BOWL-PE-CELA-P', 'celadon', 'P', 'P · 20 cm', 0.8, 9790, 13);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'bowl-pe'), 'BOWL-PE-CELA-M', 'celadon', 'M', 'M · 25 cm', 1, 12890, 18);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'bowl-pe'), 'BOWL-PE-CELA-G', 'celadon', 'G', 'G · 29 cm', 1.15, 16490, 23);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'bowl-pe'), 'BOWL-PE-MEL-P', 'mel', 'P', 'P · 20 cm', 0.8, 9790, 12);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'bowl-pe'), 'BOWL-PE-MEL-M', 'mel', 'M', 'M · 25 cm', 1, 12890, 16);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'bowl-pe'), 'BOWL-PE-MEL-G', 'mel', 'G', 'G · 29 cm', 1.15, 16490, 7);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'bowl-pe'), 'crua', 'p/bowl-pe/crua-a', 'Bowl com Pé em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'bowl-pe'), 'crua', 'p/bowl-pe/crua-b', 'Bowl com Pé em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'bowl-pe'), 'areia', 'p/bowl-pe/areia-a', 'Bowl com Pé em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'bowl-pe'), 'areia', 'p/bowl-pe/areia-b', 'Bowl com Pé em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'bowl-pe'), 'grafite', 'p/bowl-pe/grafite-a', 'Bowl com Pé em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'bowl-pe'), 'grafite', 'p/bowl-pe/grafite-b', 'Bowl com Pé em grafite, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'bowl-pe'), 'celadon', 'p/bowl-pe/celadon-a', 'Bowl com Pé em celadon, vista de três quartos', 30),
  ((select id from public.products where slug = 'bowl-pe'), 'celadon', 'p/bowl-pe/celadon-b', 'Bowl com Pé em celadon, vista de cima', 31);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'bowl-pe'), 'mel', 'p/bowl-pe/mel-a', 'Bowl com Pé em mel, vista de três quartos', 40),
  ((select id from public.products where slug = 'bowl-pe'), 'mel', 'p/bowl-pe/mel-b', 'Bowl com Pé em mel, vista de cima', 41);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('pote-tampa', 'Pote Despensa', (select id from public.categories where slug = 'mesa'), 'Mesa · despensa', 'Para o café, o sal grosso e o que mais tiver cheiro.', 'Pote cilíndrico com tampa de encaixe.', 'Grês esmaltado, tampa com borda de silicone alimentar.', 'Pode ir à lava-louças e ao micro-ondas. Evite choque térmico: não leve do congelador direto ao forno.', '{"profile":[[0,40],[0.1,46],[0.85,46],[0.9,40],[1,40]],"height":130,"hollow":true,"material":"ceramic"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'pote-tampa'), 'POTE-TAMPA-CRUA-P', 'crua', 'P', 'P · 400 ml', 0.8, 8990, 11);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'pote-tampa'), 'POTE-TAMPA-CRUA-M', 'crua', 'M', 'M · 700 ml', 1, 11890, 0);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'pote-tampa'), 'POTE-TAMPA-CRUA-G', 'crua', 'G', 'G · 1 L', 1.15, 15190, 1);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'pote-tampa'), 'POTE-TAMPA-AREI-P', 'areia', 'P', 'P · 400 ml', 0.8, 8990, 9);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'pote-tampa'), 'POTE-TAMPA-AREI-M', 'areia', 'M', 'M · 700 ml', 1, 11890, 22);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'pote-tampa'), 'POTE-TAMPA-AREI-G', 'areia', 'G', 'G · 1 L', 1.15, 15190, 8);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'pote-tampa'), 'POTE-TAMPA-GRAF-P', 'grafite', 'P', 'P · 400 ml', 0.8, 8990, 21);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'pote-tampa'), 'POTE-TAMPA-GRAF-M', 'grafite', 'M', 'M · 700 ml', 1, 11890, 22);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'pote-tampa'), 'POTE-TAMPA-GRAF-G', 'grafite', 'G', 'G · 1 L', 1.15, 15190, 17);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'pote-tampa'), 'POTE-TAMPA-CELA-P', 'celadon', 'P', 'P · 400 ml', 0.8, 8990, 22);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'pote-tampa'), 'POTE-TAMPA-CELA-M', 'celadon', 'M', 'M · 700 ml', 1, 11890, 12);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'pote-tampa'), 'POTE-TAMPA-CELA-G', 'celadon', 'G', 'G · 1 L', 1.15, 15190, 21);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'pote-tampa'), 'POTE-TAMPA-MEL-P', 'mel', 'P', 'P · 400 ml', 0.8, 8990, 10);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'pote-tampa'), 'POTE-TAMPA-MEL-M', 'mel', 'M', 'M · 700 ml', 1, 11890, 1);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'pote-tampa'), 'POTE-TAMPA-MEL-G', 'mel', 'G', 'G · 1 L', 1.15, 15190, 19);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'pote-tampa'), 'crua', 'p/pote-tampa/crua-a', 'Pote Despensa em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'pote-tampa'), 'crua', 'p/pote-tampa/crua-b', 'Pote Despensa em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'pote-tampa'), 'areia', 'p/pote-tampa/areia-a', 'Pote Despensa em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'pote-tampa'), 'areia', 'p/pote-tampa/areia-b', 'Pote Despensa em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'pote-tampa'), 'grafite', 'p/pote-tampa/grafite-a', 'Pote Despensa em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'pote-tampa'), 'grafite', 'p/pote-tampa/grafite-b', 'Pote Despensa em grafite, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'pote-tampa'), 'celadon', 'p/pote-tampa/celadon-a', 'Pote Despensa em celadon, vista de três quartos', 30),
  ((select id from public.products where slug = 'pote-tampa'), 'celadon', 'p/pote-tampa/celadon-b', 'Pote Despensa em celadon, vista de cima', 31);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'pote-tampa'), 'mel', 'p/pote-tampa/mel-a', 'Pote Despensa em mel, vista de três quartos', 40),
  ((select id from public.products where slug = 'pote-tampa'), 'mel', 'p/pote-tampa/mel-b', 'Pote Despensa em mel, vista de cima', 41);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('molheira', 'Molheira Bico', (select id from public.categories where slug = 'mesa'), 'Mesa · servir', 'O bico foi puxado com o dedo, ainda mole.', 'Molheira de 200 ml com bico de serviço.', 'Grês esmaltado.', 'Pode ir à lava-louças e ao micro-ondas. Evite choque térmico: não leve do congelador direto ao forno.', '{"profile":[[0,24],[0.25,38],[0.8,46],[1,52]],"height":75,"hollow":true,"material":"ceramic"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'molheira'), 'MOLHEIRA-CRUA-P', 'crua', 'P', 'P · 120 ml', 0.8, 5990, 7);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'molheira'), 'MOLHEIRA-CRUA-M', 'crua', 'M', 'M · 200 ml', 1, 7890, 6);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'molheira'), 'MOLHEIRA-CRUA-G', 'crua', 'G', 'G · 300 ml', 1.15, 10090, 16);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'molheira'), 'MOLHEIRA-AREI-P', 'areia', 'P', 'P · 120 ml', 0.8, 5990, 14);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'molheira'), 'MOLHEIRA-AREI-M', 'areia', 'M', 'M · 200 ml', 1, 7890, 9);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'molheira'), 'MOLHEIRA-AREI-G', 'areia', 'G', 'G · 300 ml', 1.15, 10090, 23);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'molheira'), 'MOLHEIRA-GRAF-P', 'grafite', 'P', 'P · 120 ml', 0.8, 5990, 23);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'molheira'), 'MOLHEIRA-GRAF-M', 'grafite', 'M', 'M · 200 ml', 1, 7890, 13);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'molheira'), 'MOLHEIRA-GRAF-G', 'grafite', 'G', 'G · 300 ml', 1.15, 10090, 22);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'molheira'), 'MOLHEIRA-CELA-P', 'celadon', 'P', 'P · 120 ml', 0.8, 5990, 11);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'molheira'), 'MOLHEIRA-CELA-M', 'celadon', 'M', 'M · 200 ml', 1, 7890, 10);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'molheira'), 'MOLHEIRA-CELA-G', 'celadon', 'G', 'G · 300 ml', 1.15, 10090, 20);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'molheira'), 'MOLHEIRA-MEL-P', 'mel', 'P', 'P · 120 ml', 0.8, 5990, 23);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'molheira'), 'MOLHEIRA-MEL-M', 'mel', 'M', 'M · 200 ml', 1, 7890, 18);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'molheira'), 'MOLHEIRA-MEL-G', 'mel', 'G', 'G · 300 ml', 1.15, 10090, 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'molheira'), 'crua', 'p/molheira/crua-a', 'Molheira Bico em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'molheira'), 'crua', 'p/molheira/crua-b', 'Molheira Bico em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'molheira'), 'areia', 'p/molheira/areia-a', 'Molheira Bico em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'molheira'), 'areia', 'p/molheira/areia-b', 'Molheira Bico em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'molheira'), 'grafite', 'p/molheira/grafite-a', 'Molheira Bico em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'molheira'), 'grafite', 'p/molheira/grafite-b', 'Molheira Bico em grafite, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'molheira'), 'celadon', 'p/molheira/celadon-a', 'Molheira Bico em celadon, vista de três quartos', 30),
  ((select id from public.products where slug = 'molheira'), 'celadon', 'p/molheira/celadon-b', 'Molheira Bico em celadon, vista de cima', 31);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'molheira'), 'mel', 'p/molheira/mel-a', 'Molheira Bico em mel, vista de três quartos', 40),
  ((select id from public.products where slug = 'molheira'), 'mel', 'p/molheira/mel-b', 'Molheira Bico em mel, vista de cima', 41);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('garrafa-sopro', 'Garrafa Sopro', (select id from public.categories where slug = 'vidro'), 'Vidro · soprado', 'Uma bolha de ar que virou garrafa.', 'Garrafa de 1 litro soprada em molde aberto. Pequenas bolhas no vidro são da técnica.', 'Vidro reciclado soprado.', 'Lave à mão com água morna. Não vai ao micro-ondas.', '{"profile":[[0,40],[0.55,44],[0.7,20],[0.9,12],[1,14]],"height":210,"hollow":true,"material":"glass"}'::jsonb, true);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'garrafa-sopro'), 'GARRAFA-SOPRO-CRIS-U', 'cristal', 'U', '', 1, 21890, 13);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'garrafa-sopro'), 'GARRAFA-SOPRO-FUME-U', 'fume', 'U', '', 1, 21890, 15);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'garrafa-sopro'), 'GARRAFA-SOPRO-AMBA-U', 'ambar', 'U', '', 1, 21890, 16);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'garrafa-sopro'), 'GARRAFA-SOPRO-GARR-U', 'garrafa', 'U', '', 1, 21890, 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'garrafa-sopro'), 'cristal', 'p/garrafa-sopro/cristal-a', 'Garrafa Sopro em cristal, vista de três quartos', 0),
  ((select id from public.products where slug = 'garrafa-sopro'), 'cristal', 'p/garrafa-sopro/cristal-b', 'Garrafa Sopro em cristal, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'garrafa-sopro'), 'fume', 'p/garrafa-sopro/fume-a', 'Garrafa Sopro em fumê, vista de três quartos', 10),
  ((select id from public.products where slug = 'garrafa-sopro'), 'fume', 'p/garrafa-sopro/fume-b', 'Garrafa Sopro em fumê, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'garrafa-sopro'), 'ambar', 'p/garrafa-sopro/ambar-a', 'Garrafa Sopro em âmbar, vista de três quartos', 20),
  ((select id from public.products where slug = 'garrafa-sopro'), 'ambar', 'p/garrafa-sopro/ambar-b', 'Garrafa Sopro em âmbar, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'garrafa-sopro'), 'garrafa', 'p/garrafa-sopro/garrafa-a', 'Garrafa Sopro em verde-garrafa, vista de três quartos', 30),
  ((select id from public.products where slug = 'garrafa-sopro'), 'garrafa', 'p/garrafa-sopro/garrafa-b', 'Garrafa Sopro em verde-garrafa, vista de cima', 31);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('copo-alto', 'Copo Alto', (select id from public.categories where slug = 'vidro'), 'Vidro · água e drinque', 'Fino na boca, pesado na base.', 'Copo de 400 ml com fundo espesso.', 'Vidro reciclado soprado.', 'Lave à mão com água morna. Não vai ao micro-ondas.', '{"profile":[[0,30],[1,38]],"height":130,"hollow":true,"material":"glass"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'copo-alto'), 'COPO-ALTO-CRIS-U', 'cristal', 'U', '', 1, 5890, 3);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'copo-alto'), 'COPO-ALTO-FUME-U', 'fume', 'U', '', 1, 5890, 15);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'copo-alto'), 'COPO-ALTO-AMBA-U', 'ambar', 'U', '', 1, 5890, 20);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'copo-alto'), 'COPO-ALTO-GARR-U', 'garrafa', 'U', '', 1, 5890, 16);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'copo-alto'), 'cristal', 'p/copo-alto/cristal-a', 'Copo Alto em cristal, vista de três quartos', 0),
  ((select id from public.products where slug = 'copo-alto'), 'cristal', 'p/copo-alto/cristal-b', 'Copo Alto em cristal, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'copo-alto'), 'fume', 'p/copo-alto/fume-a', 'Copo Alto em fumê, vista de três quartos', 10),
  ((select id from public.products where slug = 'copo-alto'), 'fume', 'p/copo-alto/fume-b', 'Copo Alto em fumê, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'copo-alto'), 'ambar', 'p/copo-alto/ambar-a', 'Copo Alto em âmbar, vista de três quartos', 20),
  ((select id from public.products where slug = 'copo-alto'), 'ambar', 'p/copo-alto/ambar-b', 'Copo Alto em âmbar, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'copo-alto'), 'garrafa', 'p/copo-alto/garrafa-a', 'Copo Alto em verde-garrafa, vista de três quartos', 30),
  ((select id from public.products where slug = 'copo-alto'), 'garrafa', 'p/copo-alto/garrafa-b', 'Copo Alto em verde-garrafa, vista de cima', 31);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('copo-baixo', 'Copo Baixo', (select id from public.categories where slug = 'vidro'), 'Vidro · dose', 'Para o gelo grande e a conversa longa.', 'Copo baixo de 280 ml.', 'Vidro reciclado soprado.', 'Lave à mão com água morna. Não vai ao micro-ondas.', '{"profile":[[0,38],[1,42]],"height":80,"hollow":true,"material":"glass"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'copo-baixo'), 'COPO-BAIXO-CRIS-U', 'cristal', 'U', '', 1, 4890, 7);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'copo-baixo'), 'COPO-BAIXO-FUME-U', 'fume', 'U', '', 1, 4890, 7);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'copo-baixo'), 'COPO-BAIXO-AMBA-U', 'ambar', 'U', '', 1, 4890, 6);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'copo-baixo'), 'COPO-BAIXO-GARR-U', 'garrafa', 'U', '', 1, 4890, 12);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'copo-baixo'), 'cristal', 'p/copo-baixo/cristal-a', 'Copo Baixo em cristal, vista de três quartos', 0),
  ((select id from public.products where slug = 'copo-baixo'), 'cristal', 'p/copo-baixo/cristal-b', 'Copo Baixo em cristal, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'copo-baixo'), 'fume', 'p/copo-baixo/fume-a', 'Copo Baixo em fumê, vista de três quartos', 10),
  ((select id from public.products where slug = 'copo-baixo'), 'fume', 'p/copo-baixo/fume-b', 'Copo Baixo em fumê, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'copo-baixo'), 'ambar', 'p/copo-baixo/ambar-a', 'Copo Baixo em âmbar, vista de três quartos', 20),
  ((select id from public.products where slug = 'copo-baixo'), 'ambar', 'p/copo-baixo/ambar-b', 'Copo Baixo em âmbar, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'copo-baixo'), 'garrafa', 'p/copo-baixo/garrafa-a', 'Copo Baixo em verde-garrafa, vista de três quartos', 30),
  ((select id from public.products where slug = 'copo-baixo'), 'garrafa', 'p/copo-baixo/garrafa-b', 'Copo Baixo em verde-garrafa, vista de cima', 31);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('jarra-vidro', 'Jarra de Vidro', (select id from public.categories where slug = 'vidro'), 'Vidro · servir', 'Água com limão na mesa do almoço.', 'Jarra de 1,4 litro com boca larga para gelo.', 'Vidro reciclado soprado.', 'Lave à mão com água morna. Não vai ao micro-ondas.', '{"profile":[[0,44],[0.6,52],[0.85,40],[1,46]],"height":180,"hollow":true,"material":"glass"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'jarra-vidro'), 'JARRA-VIDRO-CRIS-U', 'cristal', 'U', '', 1, 16890, 2);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'jarra-vidro'), 'JARRA-VIDRO-FUME-U', 'fume', 'U', '', 1, 16890, 24);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'jarra-vidro'), 'JARRA-VIDRO-AMBA-U', 'ambar', 'U', '', 1, 16890, 3);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'jarra-vidro'), 'JARRA-VIDRO-GARR-U', 'garrafa', 'U', '', 1, 16890, 18);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'jarra-vidro'), 'cristal', 'p/jarra-vidro/cristal-a', 'Jarra de Vidro em cristal, vista de três quartos', 0),
  ((select id from public.products where slug = 'jarra-vidro'), 'cristal', 'p/jarra-vidro/cristal-b', 'Jarra de Vidro em cristal, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'jarra-vidro'), 'fume', 'p/jarra-vidro/fume-a', 'Jarra de Vidro em fumê, vista de três quartos', 10),
  ((select id from public.products where slug = 'jarra-vidro'), 'fume', 'p/jarra-vidro/fume-b', 'Jarra de Vidro em fumê, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'jarra-vidro'), 'ambar', 'p/jarra-vidro/ambar-a', 'Jarra de Vidro em âmbar, vista de três quartos', 20),
  ((select id from public.products where slug = 'jarra-vidro'), 'ambar', 'p/jarra-vidro/ambar-b', 'Jarra de Vidro em âmbar, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'jarra-vidro'), 'garrafa', 'p/jarra-vidro/garrafa-a', 'Jarra de Vidro em verde-garrafa, vista de três quartos', 30),
  ((select id from public.products where slug = 'jarra-vidro'), 'garrafa', 'p/jarra-vidro/garrafa-b', 'Jarra de Vidro em verde-garrafa, vista de cima', 31);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('vaso-bolha', 'Vaso Bolha', (select id from public.categories where slug = 'vidro'), 'Vidro · flores', 'Dá para ver a água, o caule e a luz.', 'Vaso esférico com boca média.', 'Vidro reciclado soprado.', 'Lave à mão com água morna. Não vai ao micro-ondas.', '{"profile":[[0,30],[0.4,70],[0.8,50],[1,26]],"height":160,"hollow":true,"material":"glass"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-bolha'), 'VASO-BOLHA-CRIS-U', 'cristal', 'U', '', 1, 18890, 0);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-bolha'), 'VASO-BOLHA-FUME-U', 'fume', 'U', '', 1, 18890, 0);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-bolha'), 'VASO-BOLHA-AMBA-U', 'ambar', 'U', '', 1, 18890, 2);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vaso-bolha'), 'VASO-BOLHA-GARR-U', 'garrafa', 'U', '', 1, 18890, 18);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-bolha'), 'cristal', 'p/vaso-bolha/cristal-a', 'Vaso Bolha em cristal, vista de três quartos', 0),
  ((select id from public.products where slug = 'vaso-bolha'), 'cristal', 'p/vaso-bolha/cristal-b', 'Vaso Bolha em cristal, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-bolha'), 'fume', 'p/vaso-bolha/fume-a', 'Vaso Bolha em fumê, vista de três quartos', 10),
  ((select id from public.products where slug = 'vaso-bolha'), 'fume', 'p/vaso-bolha/fume-b', 'Vaso Bolha em fumê, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-bolha'), 'ambar', 'p/vaso-bolha/ambar-a', 'Vaso Bolha em âmbar, vista de três quartos', 20),
  ((select id from public.products where slug = 'vaso-bolha'), 'ambar', 'p/vaso-bolha/ambar-b', 'Vaso Bolha em âmbar, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vaso-bolha'), 'garrafa', 'p/vaso-bolha/garrafa-a', 'Vaso Bolha em verde-garrafa, vista de três quartos', 30),
  ((select id from public.products where slug = 'vaso-bolha'), 'garrafa', 'p/vaso-bolha/garrafa-b', 'Vaso Bolha em verde-garrafa, vista de cima', 31);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('taca-pe', 'Taça de Pé', (select id from public.categories where slug = 'vidro'), 'Vidro · vinho', 'O pé foi puxado na hora, ainda quente.', 'Taça de 380 ml para vinho tinto ou branco.', 'Vidro reciclado soprado.', 'Lave à mão com água morna. Não vai ao micro-ondas.', '{"profile":[[0,34],[0.06,34],[0.1,6],[0.45,6],[0.55,30],[0.85,42],[1,40]],"height":170,"hollow":false,"material":"glass"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'taca-pe'), 'TACA-PE-CRIS-U', 'cristal', 'U', '', 1, 7890, 3);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'taca-pe'), 'TACA-PE-FUME-U', 'fume', 'U', '', 1, 7890, 19);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'taca-pe'), 'TACA-PE-AMBA-U', 'ambar', 'U', '', 1, 7890, 11);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'taca-pe'), 'TACA-PE-GARR-U', 'garrafa', 'U', '', 1, 7890, 12);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'taca-pe'), 'cristal', 'p/taca-pe/cristal-a', 'Taça de Pé em cristal, vista de três quartos', 0),
  ((select id from public.products where slug = 'taca-pe'), 'cristal', 'p/taca-pe/cristal-b', 'Taça de Pé em cristal, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'taca-pe'), 'fume', 'p/taca-pe/fume-a', 'Taça de Pé em fumê, vista de três quartos', 10),
  ((select id from public.products where slug = 'taca-pe'), 'fume', 'p/taca-pe/fume-b', 'Taça de Pé em fumê, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'taca-pe'), 'ambar', 'p/taca-pe/ambar-a', 'Taça de Pé em âmbar, vista de três quartos', 20),
  ((select id from public.products where slug = 'taca-pe'), 'ambar', 'p/taca-pe/ambar-b', 'Taça de Pé em âmbar, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'taca-pe'), 'garrafa', 'p/taca-pe/garrafa-a', 'Taça de Pé em verde-garrafa, vista de três quartos', 30),
  ((select id from public.products where slug = 'taca-pe'), 'garrafa', 'p/taca-pe/garrafa-b', 'Taça de Pé em verde-garrafa, vista de cima', 31);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('decanter', 'Decanter Âncora', (select id from public.categories where slug = 'vidro'), 'Vidro · vinho', 'Base larga para o vinho respirar.', 'Decanter de 1,5 litro com base larga e gargalo estreito.', 'Vidro reciclado soprado.', 'Lave à mão com água morna. Não vai ao micro-ondas.', '{"profile":[[0,64],[0.3,70],[0.55,40],[0.75,14],[1,18]],"height":200,"hollow":true,"material":"glass"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'decanter'), 'DECANTER-CRIS-U', 'cristal', 'U', '', 1, 26890, 7);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'decanter'), 'DECANTER-FUME-U', 'fume', 'U', '', 1, 26890, 9);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'decanter'), 'DECANTER-AMBA-U', 'ambar', 'U', '', 1, 26890, 10);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'decanter'), 'cristal', 'p/decanter/cristal-a', 'Decanter Âncora em cristal, vista de três quartos', 0),
  ((select id from public.products where slug = 'decanter'), 'cristal', 'p/decanter/cristal-b', 'Decanter Âncora em cristal, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'decanter'), 'fume', 'p/decanter/fume-a', 'Decanter Âncora em fumê, vista de três quartos', 10),
  ((select id from public.products where slug = 'decanter'), 'fume', 'p/decanter/fume-b', 'Decanter Âncora em fumê, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'decanter'), 'ambar', 'p/decanter/ambar-a', 'Decanter Âncora em âmbar, vista de três quartos', 20),
  ((select id from public.products where slug = 'decanter'), 'ambar', 'p/decanter/ambar-b', 'Decanter Âncora em âmbar, vista de cima', 21);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('cupula-barro', 'Cúpula Barro', (select id from public.categories where slug = 'iluminacao'), 'Iluminação · pendente', 'A luz sai por baixo e o barro esquenta a cor.', 'Pendente de 36 cm com cabo têxtil de 1,5 m e canopla.', 'Terracota com esmalte interno branco para refletir a luz.', 'Use lâmpada LED de até 9 W. Limpe a cúpula com pincel seco.', '{"profile":[[0,86],[0.55,62],[0.88,22],[1,8]],"height":150,"hollow":true,"material":"ceramic"}'::jsonb, true);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'cupula-barro'), 'CUPULA-BARRO-CRUA-U', 'crua', 'U', '', 1, 45890, 8);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'cupula-barro'), 'CUPULA-BARRO-AREI-U', 'areia', 'U', '', 1, 45890, 0);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'cupula-barro'), 'CUPULA-BARRO-GRAF-U', 'grafite', 'U', '', 1, 45890, 7);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'cupula-barro'), 'crua', 'p/cupula-barro/crua-a', 'Cúpula Barro em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'cupula-barro'), 'crua', 'p/cupula-barro/crua-b', 'Cúpula Barro em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'cupula-barro'), 'areia', 'p/cupula-barro/areia-a', 'Cúpula Barro em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'cupula-barro'), 'areia', 'p/cupula-barro/areia-b', 'Cúpula Barro em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'cupula-barro'), 'grafite', 'p/cupula-barro/grafite-a', 'Cúpula Barro em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'cupula-barro'), 'grafite', 'p/cupula-barro/grafite-b', 'Cúpula Barro em grafite, vista de cima', 21);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('cupula-sino', 'Cúpula Sino', (select id from public.categories where slug = 'iluminacao'), 'Iluminação · pendente', 'Um sino que toca luz em vez de som.', 'Pendente de 30 cm em formato de sino.', 'Terracota com esmalte interno branco.', 'Use lâmpada LED de até 9 W. Limpe a cúpula com pincel seco.', '{"profile":[[0,72],[0.25,66],[0.7,40],[0.9,18],[1,10]],"height":170,"hollow":true,"material":"ceramic"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'cupula-sino'), 'CUPULA-SINO-CRUA-U', 'crua', 'U', '', 1, 38890, 12);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'cupula-sino'), 'CUPULA-SINO-AREI-U', 'areia', 'U', '', 1, 38890, 17);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'cupula-sino'), 'CUPULA-SINO-GRAF-U', 'grafite', 'U', '', 1, 38890, 18);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'cupula-sino'), 'crua', 'p/cupula-sino/crua-a', 'Cúpula Sino em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'cupula-sino'), 'crua', 'p/cupula-sino/crua-b', 'Cúpula Sino em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'cupula-sino'), 'areia', 'p/cupula-sino/areia-a', 'Cúpula Sino em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'cupula-sino'), 'areia', 'p/cupula-sino/areia-b', 'Cúpula Sino em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'cupula-sino'), 'grafite', 'p/cupula-sino/grafite-a', 'Cúpula Sino em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'cupula-sino'), 'grafite', 'p/cupula-sino/grafite-b', 'Cúpula Sino em grafite, vista de cima', 21);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('abajur-cogumelo', 'Abajur Cogumelo', (select id from public.categories where slug = 'iluminacao'), 'Iluminação · mesa', 'Cresce no canto da sala, perto do sofá.', 'Abajur de mesa de 34 cm com chapéu de cerâmica e interruptor no cabo.', 'Grês esmaltado.', 'Use lâmpada LED de até 9 W. Limpe a cúpula com pincel seco.', '{"profile":[[0,40],[0.08,36],[0.12,14],[0.55,14],[0.6,70],[0.8,64],[1,10]],"height":200,"hollow":false,"material":"ceramic"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'abajur-cogumelo'), 'ABAJUR-COGUMELO-CRUA-U', 'crua', 'U', '', 1, 52890, 10);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'abajur-cogumelo'), 'ABAJUR-COGUMELO-AREI-U', 'areia', 'U', '', 1, 52890, 17);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'abajur-cogumelo'), 'ABAJUR-COGUMELO-GRAF-U', 'grafite', 'U', '', 1, 52890, 3);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'abajur-cogumelo'), 'ABAJUR-COGUMELO-MEL-U', 'mel', 'U', '', 1, 52890, 6);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'abajur-cogumelo'), 'crua', 'p/abajur-cogumelo/crua-a', 'Abajur Cogumelo em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'abajur-cogumelo'), 'crua', 'p/abajur-cogumelo/crua-b', 'Abajur Cogumelo em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'abajur-cogumelo'), 'areia', 'p/abajur-cogumelo/areia-a', 'Abajur Cogumelo em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'abajur-cogumelo'), 'areia', 'p/abajur-cogumelo/areia-b', 'Abajur Cogumelo em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'abajur-cogumelo'), 'grafite', 'p/abajur-cogumelo/grafite-a', 'Abajur Cogumelo em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'abajur-cogumelo'), 'grafite', 'p/abajur-cogumelo/grafite-b', 'Abajur Cogumelo em grafite, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'abajur-cogumelo'), 'mel', 'p/abajur-cogumelo/mel-a', 'Abajur Cogumelo em mel, vista de três quartos', 30),
  ((select id from public.products where slug = 'abajur-cogumelo'), 'mel', 'p/abajur-cogumelo/mel-b', 'Abajur Cogumelo em mel, vista de cima', 31);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('arandela-concha', 'Arandela Concha', (select id from public.categories where slug = 'iluminacao'), 'Iluminação · parede', 'Luz rebatida, nunca direto no olho.', 'Arandela de parede em forma de meia concha.', 'Terracota esmaltada por dentro.', 'Use lâmpada LED de até 9 W. Limpe a cúpula com pincel seco.', '{"profile":[[0,10],[0.3,46],[0.7,60],[1,62]],"height":70,"hollow":true,"material":"ceramic"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'arandela-concha'), 'ARANDELA-CONCHA-CRUA-U', 'crua', 'U', '', 1, 29890, 17);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'arandela-concha'), 'ARANDELA-CONCHA-AREI-U', 'areia', 'U', '', 1, 29890, 10);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'arandela-concha'), 'ARANDELA-CONCHA-GRAF-U', 'grafite', 'U', '', 1, 29890, 20);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'arandela-concha'), 'crua', 'p/arandela-concha/crua-a', 'Arandela Concha em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'arandela-concha'), 'crua', 'p/arandela-concha/crua-b', 'Arandela Concha em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'arandela-concha'), 'areia', 'p/arandela-concha/areia-a', 'Arandela Concha em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'arandela-concha'), 'areia', 'p/arandela-concha/areia-b', 'Arandela Concha em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'arandela-concha'), 'grafite', 'p/arandela-concha/grafite-a', 'Arandela Concha em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'arandela-concha'), 'grafite', 'p/arandela-concha/grafite-b', 'Arandela Concha em grafite, vista de cima', 21);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('luminaria-torre', 'Luminária Torre', (select id from public.categories where slug = 'iluminacao'), 'Iluminação · chão', 'Uma coluna de barro que acende.', 'Luminária de piso de 1,2 m com corpo vazado.', 'Terracota sobre base de aço.', 'Use lâmpada LED de até 9 W. Limpe a cúpula com pincel seco.', '{"profile":[[0,50],[0.1,44],[0.5,30],[0.9,34],[1,38]],"height":230,"hollow":true,"material":"ceramic"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'luminaria-torre'), 'LUMINARIA-TORRE-CRUA-U', 'crua', 'U', '', 1, 61890, 1);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'luminaria-torre'), 'LUMINARIA-TORRE-GRAF-U', 'grafite', 'U', '', 1, 61890, 15);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'luminaria-torre'), 'LUMINARIA-TORRE-AREI-U', 'areia', 'U', '', 1, 61890, 0);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'luminaria-torre'), 'crua', 'p/luminaria-torre/crua-a', 'Luminária Torre em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'luminaria-torre'), 'crua', 'p/luminaria-torre/crua-b', 'Luminária Torre em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'luminaria-torre'), 'grafite', 'p/luminaria-torre/grafite-a', 'Luminária Torre em grafite, vista de três quartos', 10),
  ((select id from public.products where slug = 'luminaria-torre'), 'grafite', 'p/luminaria-torre/grafite-b', 'Luminária Torre em grafite, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'luminaria-torre'), 'areia', 'p/luminaria-torre/areia-a', 'Luminária Torre em areia, vista de três quartos', 20),
  ((select id from public.products where slug = 'luminaria-torre'), 'areia', 'p/luminaria-torre/areia-b', 'Luminária Torre em areia, vista de cima', 21);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('vela-coluna', 'Vela Coluna', (select id from public.categories where slug = 'aromas'), 'Aromas · cera de soja', 'Quarenta horas de chama lenta.', 'Vela de 17 cm em cera de soja com fragrância de madeira e alecrim.', 'Cera de soja, pavio de algodão, óleos essenciais.', 'Apare o pavio em 5 mm antes de acender. Queime por no máximo 3 horas seguidas.', '{"profile":[[0,30],[1,30]],"height":170,"hollow":false,"material":"wax"}'::jsonb, true);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vela-coluna'), 'VELA-COLUNA-CERA-U', 'cera', 'U', '', 1, 11890, 0);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vela-coluna'), 'VELA-COLUNA-MEL-U', 'mel', 'U', '', 1, 11890, 17);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vela-coluna'), 'VELA-COLUNA-GRAF-U', 'grafite', 'U', '', 1, 11890, 12);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vela-coluna'), 'cera', 'p/vela-coluna/cera-a', 'Vela Coluna em cera natural, vista de três quartos', 0),
  ((select id from public.products where slug = 'vela-coluna'), 'cera', 'p/vela-coluna/cera-b', 'Vela Coluna em cera natural, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vela-coluna'), 'mel', 'p/vela-coluna/mel-a', 'Vela Coluna em mel, vista de três quartos', 10),
  ((select id from public.products where slug = 'vela-coluna'), 'mel', 'p/vela-coluna/mel-b', 'Vela Coluna em mel, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vela-coluna'), 'grafite', 'p/vela-coluna/grafite-a', 'Vela Coluna em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'vela-coluna'), 'grafite', 'p/vela-coluna/grafite-b', 'Vela Coluna em grafite, vista de cima', 21);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('vela-copo', 'Vela no Copo', (select id from public.categories where slug = 'aromas'), 'Aromas · vela + copo', 'Quando a vela acaba, o copo fica.', 'Vela de 200 g em copo de cerâmica reutilizável.', 'Cera de soja em copo de grês esmaltado.', 'Apare o pavio em 5 mm antes de acender. Queime por no máximo 3 horas seguidas.', '{"profile":[[0,38],[0.1,42],[1,44]],"height":100,"hollow":false,"material":"ceramic"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vela-copo'), 'VELA-COPO-CRUA-U', 'crua', 'U', '', 1, 9890, 8);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vela-copo'), 'VELA-COPO-AREI-U', 'areia', 'U', '', 1, 9890, 15);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vela-copo'), 'VELA-COPO-GRAF-U', 'grafite', 'U', '', 1, 9890, 0);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vela-copo'), 'VELA-COPO-CELA-U', 'celadon', 'U', '', 1, 9890, 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vela-copo'), 'crua', 'p/vela-copo/crua-a', 'Vela no Copo em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'vela-copo'), 'crua', 'p/vela-copo/crua-b', 'Vela no Copo em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vela-copo'), 'areia', 'p/vela-copo/areia-a', 'Vela no Copo em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'vela-copo'), 'areia', 'p/vela-copo/areia-b', 'Vela no Copo em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vela-copo'), 'grafite', 'p/vela-copo/grafite-a', 'Vela no Copo em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'vela-copo'), 'grafite', 'p/vela-copo/grafite-b', 'Vela no Copo em grafite, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vela-copo'), 'celadon', 'p/vela-copo/celadon-a', 'Vela no Copo em celadon, vista de três quartos', 30),
  ((select id from public.products where slug = 'vela-copo'), 'celadon', 'p/vela-copo/celadon-b', 'Vela no Copo em celadon, vista de cima', 31);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('difusor-gargalo', 'Difusor Gargalo', (select id from public.categories where slug = 'aromas'), 'Aromas · varetas', 'Cheiro de casa sem fogo.', 'Difusor de 250 ml com oito varetas de rattan.', 'Frasco de grês esmaltado, essência à base de água.', 'Vire as varetas uma vez por semana.', '{"profile":[[0,40],[0.55,46],[0.75,18],[1,12]],"height":150,"hollow":true,"material":"ceramic"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'difusor-gargalo'), 'DIFUSOR-GARGALO-CRUA-U', 'crua', 'U', '', 1, 13890, 8);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'difusor-gargalo'), 'DIFUSOR-GARGALO-AREI-U', 'areia', 'U', '', 1, 13890, 3);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'difusor-gargalo'), 'DIFUSOR-GARGALO-GRAF-U', 'grafite', 'U', '', 1, 13890, 16);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'difusor-gargalo'), 'DIFUSOR-GARGALO-CELA-U', 'celadon', 'U', '', 1, 13890, 23);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'difusor-gargalo'), 'crua', 'p/difusor-gargalo/crua-a', 'Difusor Gargalo em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'difusor-gargalo'), 'crua', 'p/difusor-gargalo/crua-b', 'Difusor Gargalo em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'difusor-gargalo'), 'areia', 'p/difusor-gargalo/areia-a', 'Difusor Gargalo em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'difusor-gargalo'), 'areia', 'p/difusor-gargalo/areia-b', 'Difusor Gargalo em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'difusor-gargalo'), 'grafite', 'p/difusor-gargalo/grafite-a', 'Difusor Gargalo em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'difusor-gargalo'), 'grafite', 'p/difusor-gargalo/grafite-b', 'Difusor Gargalo em grafite, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'difusor-gargalo'), 'celadon', 'p/difusor-gargalo/celadon-a', 'Difusor Gargalo em celadon, vista de três quartos', 30),
  ((select id from public.products where slug = 'difusor-gargalo'), 'celadon', 'p/difusor-gargalo/celadon-b', 'Difusor Gargalo em celadon, vista de cima', 31);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('porta-incenso', 'Porta-incenso Disco', (select id from public.categories where slug = 'aromas'), 'Aromas · incenso', 'Um disco pequeno que segura a cinza.', 'Porta-incenso de 10 cm com furo central.', 'Grês esmaltado.', 'Lave com água e sabão neutro.', '{"profile":[[0,50],[0.6,56],[1,58]],"height":14,"hollow":false,"material":"ceramic"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'porta-incenso'), 'PORTA-INCENSO-CRUA-U', 'crua', 'U', '', 1, 4890, 7);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'porta-incenso'), 'PORTA-INCENSO-AREI-U', 'areia', 'U', '', 1, 4890, 19);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'porta-incenso'), 'PORTA-INCENSO-GRAF-U', 'grafite', 'U', '', 1, 4890, 3);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'porta-incenso'), 'PORTA-INCENSO-CELA-U', 'celadon', 'U', '', 1, 4890, 7);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'porta-incenso'), 'PORTA-INCENSO-MEL-U', 'mel', 'U', '', 1, 4890, 14);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'porta-incenso'), 'crua', 'p/porta-incenso/crua-a', 'Porta-incenso Disco em argila crua, vista de três quartos', 0),
  ((select id from public.products where slug = 'porta-incenso'), 'crua', 'p/porta-incenso/crua-b', 'Porta-incenso Disco em argila crua, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'porta-incenso'), 'areia', 'p/porta-incenso/areia-a', 'Porta-incenso Disco em areia, vista de três quartos', 10),
  ((select id from public.products where slug = 'porta-incenso'), 'areia', 'p/porta-incenso/areia-b', 'Porta-incenso Disco em areia, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'porta-incenso'), 'grafite', 'p/porta-incenso/grafite-a', 'Porta-incenso Disco em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'porta-incenso'), 'grafite', 'p/porta-incenso/grafite-b', 'Porta-incenso Disco em grafite, vista de cima', 21);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'porta-incenso'), 'celadon', 'p/porta-incenso/celadon-a', 'Porta-incenso Disco em celadon, vista de três quartos', 30),
  ((select id from public.products where slug = 'porta-incenso'), 'celadon', 'p/porta-incenso/celadon-b', 'Porta-incenso Disco em celadon, vista de cima', 31);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'porta-incenso'), 'mel', 'p/porta-incenso/mel-a', 'Porta-incenso Disco em mel, vista de três quartos', 40),
  ((select id from public.products where slug = 'porta-incenso'), 'mel', 'p/porta-incenso/mel-b', 'Porta-incenso Disco em mel, vista de cima', 41);
insert into public.products (slug, name, category_id, kicker, voice, description, material, care, shape, featured)
  values ('vela-esfera', 'Vela Esfera', (select id from public.categories where slug = 'aromas'), 'Aromas · decorativa', 'Redonda como a última pedra do rio.', 'Vela esférica de 10 cm, fragrância de flor de laranjeira.', 'Cera de soja e de abelha.', 'Apare o pavio em 5 mm antes de acender. Queime por no máximo 3 horas seguidas.', '{"profile":[[0,20],[0.25,56],[0.6,58],[0.9,30],[1,8]],"height":110,"hollow":false,"material":"wax"}'::jsonb, false);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vela-esfera'), 'VELA-ESFERA-CERA-U', 'cera', 'U', '', 1, 8890, 1);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vela-esfera'), 'VELA-ESFERA-MEL-U', 'mel', 'U', '', 1, 8890, 22);
insert into public.product_variants (product_id, sku, glaze_code, size_code, size_label, scale, price_cents, stock)
  values ((select id from public.products where slug = 'vela-esfera'), 'VELA-ESFERA-GRAF-U', 'grafite', 'U', '', 1, 8890, 22);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vela-esfera'), 'cera', 'p/vela-esfera/cera-a', 'Vela Esfera em cera natural, vista de três quartos', 0),
  ((select id from public.products where slug = 'vela-esfera'), 'cera', 'p/vela-esfera/cera-b', 'Vela Esfera em cera natural, vista de cima', 1);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vela-esfera'), 'mel', 'p/vela-esfera/mel-a', 'Vela Esfera em mel, vista de três quartos', 10),
  ((select id from public.products where slug = 'vela-esfera'), 'mel', 'p/vela-esfera/mel-b', 'Vela Esfera em mel, vista de cima', 11);
insert into public.product_images (product_id, glaze_code, key, alt, position) values
  ((select id from public.products where slug = 'vela-esfera'), 'grafite', 'p/vela-esfera/grafite-a', 'Vela Esfera em grafite, vista de três quartos', 20),
  ((select id from public.products where slug = 'vela-esfera'), 'grafite', 'p/vela-esfera/grafite-b', 'Vela Esfera em grafite, vista de cima', 21);
commit;
