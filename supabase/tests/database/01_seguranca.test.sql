-- TORNO · testes de segurança do banco (pgTAP), por papel: anon, cliente A, cliente B, admin, service_role.
-- Rodar: npm run test:db
begin;
create extension if not exists pgtap with schema extensions;
select plan(38);

-- ---------------------------------------------------------------- dados de teste
insert into auth.users (id, email, instance_id, aud, role, raw_user_meta_data)
values
  ('00000000-0000-0000-0000-0000000000a1', 'a@teste.example', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', '{"full_name":"Cliente A"}'),
  ('00000000-0000-0000-0000-0000000000b2', 'b@teste.example', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', '{"full_name":"Cliente B"}'),
  ('00000000-0000-0000-0000-0000000000ad', 'adm@teste.example', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', '{"full_name":"Admin"}');
update public.profiles set role = 'admin' where id = '00000000-0000-0000-0000-0000000000ad';

-- uma variante com estoque 5 e preço conhecido
create temp table tv as
  select v.id, v.price_cents from public.product_variants v
  join public.products p on p.id = v.product_id
  where p.slug = 'caneca-torno' and v.glaze_code = 'crua' and v.size_code = 'M';
update public.product_variants set stock = 5 where id = (select id from tv);
grant select on tv to anon, authenticated;

create temp table ctx (k text primary key, v text);
grant all on ctx to anon, authenticated, service_role;

-- ---------------------------------------------------------------- anon
set local role anon;
select ok((select count(*) from public.products) > 30, 'anon lê o catálogo ativo');
select throws_ok($$ select * from public.orders $$, '42501', null, 'anon não tem acesso a pedidos');
select throws_ok($$ select * from public.profiles $$, '42501', null, 'anon não tem acesso a perfis');
select throws_ok($$ insert into public.products (slug, name, category_id, shape) values ('x', 'X', 1, '{}') $$,
  '42501', null, 'anon não cria produto');
select throws_ok($$ update public.product_variants set price_cents = 100 $$, '42501', null, 'anon não altera preço');
select throws_ok($$ select public.create_order('[]', 'normal', 'pix', 1, '{}', gen_random_uuid()) $$,
  '42501', null, 'anon não cria pedido');
select throws_ok($$ select public.apply_payment_event('e', 'payment.approved', 'x', 1, '{}') $$,
  '42501', null, 'anon não confirma pagamento');
select lives_ok($$ select public.quote_cart(jsonb_build_array(jsonb_build_object('variant_id', (select id from tv)::text, 'quantity', 1)), 'normal', 'pix', 1) $$,
  'anon pode cotar o carrinho');
reset role;

-- ---------------------------------------------------------------- cliente A compra
set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-0000000000a1","role":"authenticated"}';

-- preço adulterado no corpo é ignorado: o servidor usa o preço do banco
insert into ctx values ('quote', (public.quote_cart(
  jsonb_build_array(jsonb_build_object('variant_id', (select id from tv)::text, 'quantity', 2, 'price_cents', 1, 'unit_price_cents', 1)),
  'expressa', 'card', 1))::text);
select is(((select v from ctx where k = 'quote')::jsonb ->> 'subtotal_cents')::int, (select price_cents * 2 from tv),
  'preço enviado pelo cliente é ignorado na cotação');
select is(((public.quote_cart(jsonb_build_array(jsonb_build_object('variant_id', (select id from tv)::text, 'quantity', 2)), 'normal', 'pix', 1)) ->> 'discount_cents')::int,
  (select (price_cents * 2 * 500) / 10000 from tv), 'Pix dá 5% de desconto calculado no servidor');

select throws_ok($$ select public.quote_cart('[{"variant_id":"not-a-uuid","quantity":1}]', 'normal', 'pix', 1) $$,
  '22023', null, 'item malformado é rejeitado');
select throws_ok($$ select public.quote_cart(jsonb_build_array(jsonb_build_object('variant_id', (select id from tv)::text, 'quantity', 11)), 'normal', 'pix', 1) $$,
  '22023', null, 'quantidade acima de 10 é rejeitada');
select throws_ok($$ select public.quote_cart(jsonb_build_array(jsonb_build_object('variant_id', (select id from tv)::text, 'quantity', -1)), 'normal', 'pix', 1) $$,
  '22023', null, 'quantidade negativa é rejeitada');
select throws_ok($$ select public.quote_cart(jsonb_build_array(jsonb_build_object('variant_id', (select id from tv)::text, 'quantity', 1)), 'normal', 'card', 40) $$,
  '22023', null, 'parcelas acima do permitido são rejeitadas');
select throws_ok($$ select public.quote_cart(jsonb_build_array(jsonb_build_object('variant_id', (select id from tv)::text, 'quantity', 1)), 'gratis', 'pix', 1) $$,
  '22023', null, 'frete inexistente é rejeitado');

insert into ctx values ('order', (public.create_order(
  jsonb_build_array(jsonb_build_object('variant_id', (select id from tv)::text, 'quantity', 2, 'price_cents', 1)),
  'normal', 'pix', 1,
  '{"name":"Cliente A","cep":"30140-071","street":"Rua Teste","number":"10","district":"Centro","city":"Belo Horizonte","state":"MG","role":"admin"}',
  '11111111-1111-1111-1111-111111111111'))::text);
select ok(((select v from ctx where k = 'order')::jsonb ->> 'order_id') is not null, 'cliente A cria pedido');
select is((select total_cents from public.orders where id = ((select v from ctx where k = 'order')::jsonb ->> 'order_id')::uuid),
  (select price_cents * 2 - (price_cents * 2 * 500) / 10000 + 2490 from tv), 'total gravado vem do servidor (preço, Pix e frete)');
select is((select stock from public.product_variants where id = (select id from tv)), 3, 'estoque reservado ao criar o pedido');
select is((public.create_order(
  jsonb_build_array(jsonb_build_object('variant_id', (select id from tv)::text, 'quantity', 2)),
  'normal', 'pix', 1,
  '{"name":"Cliente A","cep":"30140071","street":"Rua Teste","number":"10","district":"Centro","city":"Belo Horizonte","state":"MG"}',
  '11111111-1111-1111-1111-111111111111') ->> 'replayed')::boolean, true, 'mesma chave de idempotência devolve o mesmo pedido');
select is((select stock from public.product_variants where id = (select id from tv)), 3, 'repetição não reserva estoque de novo');
select throws_ok($$ select public.create_order(
  jsonb_build_array(jsonb_build_object('variant_id', (select id from tv)::text, 'quantity', 4)),
  'normal', 'pix', 1,
  '{"name":"Cliente A","cep":"30140071","street":"Rua Teste","number":"10","district":"Centro","city":"Belo Horizonte","state":"MG"}',
  gen_random_uuid()) $$, 'P0409', null, 'sem estoque suficiente o pedido é recusado');
select throws_ok($$ select public.create_order(
  jsonb_build_array(jsonb_build_object('variant_id', (select id from tv)::text, 'quantity', 1)),
  'normal', 'pix', 1, '{"name":"<script>","cep":"123","street":"","number":"","district":"","city":"","state":"XX"}',
  gen_random_uuid()) $$, '22023', null, 'endereço inválido é recusado');
select is((select shipping_address ? 'role' from public.orders where id = ((select v from ctx where k = 'order')::jsonb ->> 'order_id')::uuid),
  false, 'campos extras no endereço são descartados');
select is((select count(*) from public.orders), 1::bigint, 'cliente A vê só o próprio pedido');
select throws_ok($$ update public.orders set status = 'paid' $$, '42501', null, 'cliente não marca pedido como pago');
select throws_ok($$ update public.orders set total_cents = 1 $$, '42501', null, 'cliente não altera total');
select throws_ok($$ select public.apply_payment_event('evt-fake', 'payment.approved', 'x', 1, '{}') $$,
  '42501', null, 'cliente não chama a confirmação de pagamento');
select throws_ok($$ update public.profiles set role = 'admin' $$, '42501', null, 'cliente não se promove a admin');
select is((select count(*)::int from public.product_variants where price_cents = 100), 0, 'nenhum preço foi alterado por cliente');
select throws_ok($$ select public.admin_set_order_status(((select v from ctx where k = 'order')::jsonb ->> 'order_id')::uuid, 'shipped') $$,
  '42501', null, 'cliente não usa função de admin');
reset role;

-- ---------------------------------------------------------------- cliente B (IDOR)
set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-0000000000b2","role":"authenticated"}';
select is((select count(*) from public.orders where id = ((select v from ctx where k = 'order')::jsonb ->> 'order_id')::uuid),
  0::bigint, 'cliente B não lê o pedido de A pelo id');
select is((select count(*) from public.order_items), 0::bigint, 'cliente B não lê itens de A');
select is(public.cancel_my_order(((select v from ctx where k = 'order')::jsonb ->> 'order_id')::uuid), false, 'cliente B não cancela pedido de A');
reset role;

-- ---------------------------------------------------------------- admin
set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-0000000000ad","role":"authenticated"}';
select is((select count(*) from public.orders), 1::bigint, 'admin vê todos os pedidos');
update public.product_variants set price_cents = 9990 where id = (select id from tv);
select is((select price_cents from public.product_variants where id = (select id from tv)), 9990, 'admin altera preço');
reset role;

-- ---------------------------------------------------------------- service_role (webhook)
set local role service_role;
select public.attach_psp_payment(((select v from ctx where k = 'order')::jsonb ->> 'order_id')::uuid, 'pay_teste_1');
select is(public.apply_payment_event('evt_1', 'payment.approved', 'pay_teste_1', 1, '{}'), 'amount_mismatch',
  'valor diferente do pedido não libera o pagamento');
select is(public.apply_payment_event('evt_2', 'payment.approved', 'pay_teste_1',
  (select total_cents from public.orders where psp_payment_id = 'pay_teste_1'), '{}'), 'paid', 'valor correto marca como pago');
select is(public.apply_payment_event('evt_2', 'payment.approved', 'pay_teste_1', 1, '{}'), 'duplicate',
  'evento repetido é ignorado (idempotência)');
reset role;

select * from finish();
rollback;
