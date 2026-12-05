-- TORNO · permissões e RLS
-- Regra geral: começa tudo fechado (revoke) e abre só o necessário, por papel.
--   anon           lê catálogo ativo
--   authenticated  lê catálogo ativo, o próprio perfil e os próprios pedidos; nunca grava pedido direto
--   admin          (authenticated com profiles.role = 'admin') lê e edita catálogo e pedidos
--   service_role   só no servidor (webhook do PSP e limites de requisição)

revoke all on all tables in schema public from anon, authenticated;
revoke all on all functions in schema public from anon, authenticated, public;
alter default privileges in schema public revoke all on tables from anon, authenticated;
alter default privileges in schema public revoke execute on functions from anon, authenticated, public;

grant usage on schema public to anon, authenticated;
grant execute on function public.is_admin() to anon, authenticated;

alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.glazes enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.product_images enable row level security;
alter table public.shipping_methods enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.payment_events enable row level security;
alter table public.rate_limits enable row level security;
alter table public.audit_log enable row level security;
alter table public.privacy_requests enable row level security;

-- ---------------------------------------------------------------- catálogo (leitura pública)
grant select on public.categories, public.glazes, public.shipping_methods to anon, authenticated;
grant select on public.products, public.product_variants, public.product_images to anon, authenticated;

create policy "catalogo: categorias publicas" on public.categories for select to anon, authenticated using (true);
create policy "catalogo: esmaltes publicos" on public.glazes for select to anon, authenticated using (true);
create policy "catalogo: fretes publicos" on public.shipping_methods for select to anon, authenticated using (true);

create policy "catalogo: produto ativo ou admin" on public.products for select to anon, authenticated
  using (active or (select public.is_admin()));
create policy "catalogo: variante ativa ou admin" on public.product_variants for select to anon, authenticated
  using (
    (active and exists (select 1 from public.products p where p.id = product_id and p.active))
    or (select public.is_admin())
  );
create policy "catalogo: imagem de produto ativo ou admin" on public.product_images for select to anon, authenticated
  using (exists (select 1 from public.products p where p.id = product_id and p.active) or (select public.is_admin()));

-- admin edita catálogo (campos limitados por GRANT de coluna)
grant update (name, kicker, voice, description, material, care, featured, active) on public.products to authenticated;
grant update (price_cents, compare_at_cents, stock, active) on public.product_variants to authenticated;
create policy "admin: edita produto" on public.products for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "admin: edita variante" on public.product_variants for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));

-- ---------------------------------------------------------------- perfil
grant select on public.profiles to authenticated;
grant update (full_name, marketing_opt_in) on public.profiles to authenticated;  -- "role" nunca
create policy "perfil: o proprio ou admin" on public.profiles for select to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()));
create policy "perfil: edita o proprio" on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));

-- ---------------------------------------------------------------- pedidos (só leitura; gravação via funções)
grant select on public.orders, public.order_items to authenticated;
create policy "pedido: o dono ou admin" on public.orders for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()));
create policy "item: do pedido do dono ou admin" on public.order_items for select to authenticated
  using (exists (select 1 from public.orders o where o.id = order_id
                 and (o.user_id = (select auth.uid()) or (select public.is_admin()))));

-- ---------------------------------------------------------------- LGPD
grant select, insert on public.privacy_requests to authenticated;
create policy "lgpd: le os proprios pedidos" on public.privacy_requests for select to authenticated
  using (user_id = (select auth.uid()) or (select public.is_admin()));
create policy "lgpd: cria para si" on public.privacy_requests for insert to authenticated
  with check (user_id = (select auth.uid()));

-- ---------------------------------------------------------------- auditoria (admin lê)
grant select on public.audit_log to authenticated;
create policy "auditoria: so admin" on public.audit_log for select to authenticated using ((select public.is_admin()));

-- payment_events e rate_limits: RLS ligada e nenhuma política -> só service_role.

-- gatilho de auditoria para mudanças de catálogo
create function public.audit_catalog_change() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.audit_log (actor, action, entity, entity_id, data)
  values (auth.uid(), 'update', tg_table_name, new.id::text,
          jsonb_build_object('antes', to_jsonb(old), 'depois', to_jsonb(new)));
  return new;
end $$;

create trigger audit_products after update on public.products
for each row execute function public.audit_catalog_change();
create trigger audit_variants after update on public.product_variants
for each row execute function public.audit_catalog_change();
