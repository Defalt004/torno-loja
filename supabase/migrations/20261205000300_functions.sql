-- TORNO · regras de negócio no servidor
-- Preço, desconto, frete, parcelas e estoque são calculados AQUI. O cliente manda só
-- [{variant_id, quantity}], método de frete e de pagamento. Qualquer preço vindo do
-- navegador é ignorado.

-- ---------------------------------------------------------------- limite de requisições
create function public.hit_rate_limit(p_bucket text, p_max integer, p_window_seconds integer)
returns boolean
language plpgsql security definer set search_path = '' as $$
declare
  v_window timestamptz := to_timestamp(floor(extract(epoch from now()) / p_window_seconds) * p_window_seconds);
  v_hits integer;
begin
  if p_bucket is null or char_length(p_bucket) > 200 then
    raise exception 'bucket inválido' using errcode = '22023';
  end if;
  insert into public.rate_limits as r (bucket, window_start, hits)
  values (p_bucket, v_window, 1)
  on conflict (bucket, window_start) do update set hits = r.hits + 1
  returning hits into v_hits;
  -- limpeza oportunista de janelas antigas
  if random() < 0.01 then
    delete from public.rate_limits where window_start < now() - interval '1 day';
  end if;
  return v_hits <= p_max;
end $$;

-- ---------------------------------------------------------------- carrinho normalizado
create function public.normalize_cart(p_items jsonb)
returns table (variant_id uuid, quantity integer)
language plpgsql immutable set search_path = '' as $$
begin
  if p_items is null or jsonb_typeof(p_items) <> 'array' then
    raise exception 'carrinho inválido' using errcode = '22023';
  end if;
  if jsonb_array_length(p_items) = 0 or jsonb_array_length(p_items) > 30 then
    raise exception 'carrinho vazio ou grande demais' using errcode = '22023';
  end if;
  if exists (
    select 1 from jsonb_array_elements(p_items) e
    where jsonb_typeof(e) <> 'object'
       or jsonb_typeof(e -> 'variant_id') is distinct from 'string'
       or (e ->> 'variant_id') !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
       or jsonb_typeof(e -> 'quantity') is distinct from 'number'
       or (e ->> 'quantity') !~ '^[0-9]{1,3}$'
  ) then
    raise exception 'item de carrinho inválido' using errcode = '22023';
  end if;
  if exists (
    select 1 from (
      select sum((e ->> 'quantity')::integer) q from jsonb_array_elements(p_items) e group by lower(e ->> 'variant_id')
    ) s where s.q < 1 or s.q > 10
  ) then
    raise exception 'quantidade fora do limite (1 a 10 por peça)' using errcode = '22023';
  end if;
  return query
    select (e ->> 'variant_id')::uuid, sum((e ->> 'quantity')::integer)::integer
    from jsonb_array_elements(p_items) e
    group by 1;
end $$;

create function public.max_installments(p_total_cents integer) returns integer
language sql immutable as $$
  select greatest(1, least(10, p_total_cents / 3000));   -- 10x sem juros, parcela mínima R$ 30
$$;

-- ---------------------------------------------------------------- cotação (pública)
create function public.quote_cart(
  p_items jsonb,
  p_shipping text default 'normal',
  p_payment text default 'pix',
  p_installments integer default 1
) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare
  v_lines jsonb;
  v_subtotal integer;
  v_issues jsonb;
  v_ship public.shipping_methods;
  v_ship_cents integer;
  v_discount integer := 0;
  v_total integer;
  v_max_inst integer;
  v_inst integer := coalesce(p_installments, 1);
begin
  if p_payment is null or p_payment not in ('pix', 'card') then
    raise exception 'pagamento inválido' using errcode = '22023';
  end if;

  with c as (select * from public.normalize_cart(p_items)),
  j as (
    select c.variant_id, c.quantity, v.price_cents, v.stock, v.sku, v.size_code, v.size_label,
           p.slug, p.name, g.name as glaze_name, g.code as glaze_code,
           coalesce(v.active and p.active, false) as available
    from c
    left join public.product_variants v on v.id = c.variant_id
    left join public.products p on p.id = v.product_id
    left join public.glazes g on g.code = v.glaze_code
  )
  select
    coalesce(jsonb_agg(jsonb_build_object(
      'variant_id', variant_id, 'sku', sku, 'slug', slug, 'name', name,
      'glaze', glaze_name, 'glaze_code', glaze_code, 'size', size_code, 'size_label', size_label,
      'quantity', quantity, 'unit_price_cents', price_cents,
      'line_total_cents', price_cents * quantity, 'stock', stock
    ) order by name, sku) filter (where available), '[]'::jsonb),
    coalesce(sum(price_cents * quantity) filter (where available and stock >= quantity), 0),
    coalesce(jsonb_agg(jsonb_build_object(
      'variant_id', variant_id,
      'issue', case when not available then 'unavailable' else 'insufficient_stock' end,
      'available', case when available then stock else 0 end
    )) filter (where not available or stock < quantity), '[]'::jsonb)
  into v_lines, v_subtotal, v_issues
  from j;

  select * into v_ship from public.shipping_methods where code = p_shipping;
  if not found then
    raise exception 'frete inválido' using errcode = '22023';
  end if;
  v_ship_cents := case when v_ship.free_over_cents is not null and v_subtotal >= v_ship.free_over_cents
                       then 0 else v_ship.price_cents end;

  if p_payment = 'pix' then
    v_discount := (v_subtotal * 500) / 10000;   -- 5% no Pix
    v_inst := 1;
  end if;
  v_total := v_subtotal - v_discount + v_ship_cents;
  v_max_inst := public.max_installments(v_subtotal + v_ship_cents);

  if p_payment = 'card' and (v_inst < 1 or v_inst > v_max_inst) then
    raise exception 'parcelas inválidas' using errcode = '22023';
  end if;

  return jsonb_build_object(
    'lines', v_lines,
    'issues', v_issues,
    'subtotal_cents', v_subtotal,
    'discount_cents', v_discount,
    'shipping', jsonb_build_object('code', v_ship.code, 'name', v_ship.name, 'cents', v_ship_cents,
                                   'days_min', v_ship.days_min, 'days_max', v_ship.days_max),
    'total_cents', v_total,
    'payment', p_payment,
    'installments', v_inst,
    'installment_cents', ceil(v_total::numeric / v_inst)::integer,
    'max_installments', v_max_inst,
    'card_total_cents', v_subtotal + v_ship_cents,
    'pix_total_cents', v_subtotal - (v_subtotal * 500) / 10000 + v_ship_cents
  );
end $$;

-- ---------------------------------------------------------------- devolução de estoque
create function public.release_order_stock(p_order_id uuid) returns void
language sql security definer set search_path = '' as $$
  update public.product_variants v
  set stock = v.stock + i.quantity
  from public.order_items i
  where i.order_id = p_order_id and v.id = i.variant_id;
$$;

create function public.expire_stale_orders() returns integer
language plpgsql security definer set search_path = '' as $$
declare
  r record;
  n integer := 0;
begin
  for r in
    select id from public.orders
    where status = 'pending_payment' and expires_at < now()
    order by expires_at
    limit 200
    for update skip locked
  loop
    update public.orders set status = 'expired', updated_at = now() where id = r.id;
    perform public.release_order_stock(r.id);
    n := n + 1;
  end loop;
  return n;
end $$;

-- ---------------------------------------------------------------- criação do pedido
create function public.create_order(
  p_items jsonb,
  p_shipping text,
  p_payment text,
  p_installments integer,
  p_address jsonb,
  p_idempotency_key uuid
) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare
  v_uid uuid := auth.uid();
  v_email text;
  v_existing public.orders;
  v_quote jsonb;
  v_order public.orders;
  v_addr jsonb;
  r record;
begin
  if v_uid is null then
    raise exception 'login necessário' using errcode = '42501';
  end if;
  if p_idempotency_key is null then
    raise exception 'chave de idempotência ausente' using errcode = '22023';
  end if;

  -- mesma tentativa repetida (duplo clique, rede instável): devolve o mesmo pedido
  select * into v_existing from public.orders where user_id = v_uid and idempotency_key = p_idempotency_key;
  if found then
    return jsonb_build_object('order_id', v_existing.id, 'number', v_existing.number,
                              'total_cents', v_existing.total_cents, 'replayed', true);
  end if;

  if not public.hit_rate_limit('order:' || v_uid::text, 8, 600) then
    raise exception 'muitas tentativas, aguarde alguns minutos' using errcode = 'P0429';
  end if;

  if p_address is null or jsonb_typeof(p_address) <> 'object' then
    raise exception 'endereço inválido' using errcode = '22023';
  end if;
  v_addr := jsonb_build_object(
    'name', btrim(p_address ->> 'name'),
    'cep', regexp_replace(coalesce(p_address ->> 'cep', ''), '\D', '', 'g'),
    'street', btrim(p_address ->> 'street'),
    'number', btrim(p_address ->> 'number'),
    'complement', coalesce(btrim(p_address ->> 'complement'), ''),
    'district', btrim(p_address ->> 'district'),
    'city', btrim(p_address ->> 'city'),
    'state', upper(btrim(p_address ->> 'state'))
  );
  if (v_addr ->> 'cep') !~ '^[0-9]{8}$'
     or char_length(coalesce(v_addr ->> 'name', '')) not between 3 and 120
     or char_length(coalesce(v_addr ->> 'street', '')) not between 2 and 160
     or char_length(coalesce(v_addr ->> 'number', '')) not between 1 and 12
     or char_length(v_addr ->> 'complement') > 80
     or char_length(coalesce(v_addr ->> 'district', '')) not between 2 and 80
     or char_length(coalesce(v_addr ->> 'city', '')) not between 2 and 80
     or coalesce(v_addr ->> 'state', '') !~ '^(AC|AL|AP|AM|BA|CE|DF|ES|GO|MA|MT|MS|MG|PA|PB|PR|PE|PI|RJ|RN|RS|RO|RR|SC|SP|SE|TO)$'
  then
    raise exception 'endereço inválido' using errcode = '22023';
  end if;

  perform public.expire_stale_orders();

  -- trava as variantes em ordem estável (evita deadlock entre compras simultâneas)
  perform 1 from public.product_variants v
  where v.id in (select n.variant_id from public.normalize_cart(p_items) n)
  order by v.id
  for update;

  v_quote := public.quote_cart(p_items, p_shipping, p_payment, coalesce(p_installments, 1));
  if jsonb_array_length(v_quote -> 'issues') > 0 then
    raise exception 'estoque insuficiente ou peça indisponível' using errcode = 'P0409',
      detail = (v_quote -> 'issues')::text;
  end if;

  select email into v_email from auth.users where id = v_uid;

  insert into public.orders (user_id, payment_method, installments, subtotal_cents, discount_cents,
                             shipping_cents, total_cents, shipping_method, shipping_address,
                             contact_email, idempotency_key, expires_at)
  values (v_uid, p_payment, (v_quote ->> 'installments')::smallint,
          (v_quote ->> 'subtotal_cents')::integer, (v_quote ->> 'discount_cents')::integer,
          (v_quote -> 'shipping' ->> 'cents')::integer, (v_quote ->> 'total_cents')::integer,
          p_shipping, v_addr, v_email, p_idempotency_key, now() + interval '30 minutes')
  returning * into v_order;

  for r in select * from jsonb_to_recordset(v_quote -> 'lines')
             as x(variant_id uuid, sku text, slug text, name text, glaze text, size_label text,
                  quantity integer, unit_price_cents integer, line_total_cents integer)
  loop
    insert into public.order_items (order_id, variant_id, product_slug, product_name, variant_label, sku,
                                    unit_price_cents, quantity, line_total_cents)
    values (v_order.id, r.variant_id, r.slug, r.name,
            r.glaze || case when coalesce(r.size_label, '') <> '' then ' · ' || r.size_label else '' end,
            r.sku, r.unit_price_cents, r.quantity, r.line_total_cents);
    update public.product_variants set stock = stock - r.quantity where id = r.variant_id;
  end loop;

  return jsonb_build_object('order_id', v_order.id, 'number', v_order.number,
                            'total_cents', v_order.total_cents, 'replayed', false);
end $$;

-- ---------------------------------------------------------------- vínculo com o PSP (servidor)
create function public.attach_psp_payment(p_order_id uuid, p_psp_payment_id text) returns void
language sql security definer set search_path = '' as $$
  update public.orders set psp_payment_id = p_psp_payment_id, updated_at = now()
  where id = p_order_id and psp_payment_id is null;
$$;

-- ---------------------------------------------------------------- webhook: confirmação (servidor)
create function public.apply_payment_event(
  p_event_id text, p_type text, p_psp_payment_id text, p_amount_cents integer, p_payload jsonb
) returns text
language plpgsql security definer set search_path = '' as $$
declare
  v_order public.orders;
  v_outcome text;
begin
  insert into public.payment_events (event_id, type, payload)
  values (p_event_id, p_type, p_payload)
  on conflict (event_id) do nothing;
  if not found then
    return 'duplicate';
  end if;

  select * into v_order from public.orders where psp_payment_id = p_psp_payment_id for update;
  if not found then
    v_outcome := 'unknown_payment';
  elsif p_type = 'payment.approved' then
    if v_order.status = 'paid' then
      v_outcome := 'already_paid';
    elsif v_order.status <> 'pending_payment' then
      v_outcome := 'needs_review';           -- pago depois de expirar/cancelar: equipe avalia
    elsif p_amount_cents is distinct from v_order.total_cents then
      v_outcome := 'amount_mismatch';        -- valor diferente do pedido: não libera
    else
      update public.orders set status = 'paid', paid_at = now(), updated_at = now() where id = v_order.id;
      v_outcome := 'paid';
    end if;
  elsif p_type = 'payment.declined' then
    if v_order.status = 'pending_payment' then
      update public.orders set status = 'canceled', updated_at = now() where id = v_order.id;
      perform public.release_order_stock(v_order.id);
      v_outcome := 'canceled';
    else
      v_outcome := 'ignored';
    end if;
  else
    v_outcome := 'ignored';
  end if;

  update public.payment_events set outcome = v_outcome, order_id = v_order.id where event_id = p_event_id;
  return v_outcome;
end $$;

-- ---------------------------------------------------------------- cliente cancela pedido pendente
create function public.cancel_my_order(p_order_id uuid) returns boolean
language plpgsql security definer set search_path = '' as $$
declare
  v_order public.orders;
begin
  select * into v_order from public.orders
  where id = p_order_id and user_id = auth.uid() and status = 'pending_payment'
  for update;
  if not found then
    return false;
  end if;
  update public.orders set status = 'canceled', updated_at = now() where id = p_order_id;
  perform public.release_order_stock(p_order_id);
  return true;
end $$;

-- ---------------------------------------------------------------- admin: status do pedido
create function public.admin_set_order_status(p_order_id uuid, p_status public.order_status) returns void
language plpgsql security definer set search_path = '' as $$
declare
  v_order public.orders;
begin
  if not public.is_admin() then
    raise exception 'apenas administradores' using errcode = '42501';
  end if;
  select * into v_order from public.orders where id = p_order_id for update;
  if not found then
    raise exception 'pedido não encontrado' using errcode = 'P0002';
  end if;
  if not (
    (v_order.status = 'paid' and p_status in ('shipped', 'canceled')) or
    (v_order.status = 'shipped' and p_status = 'delivered') or
    (v_order.status = 'pending_payment' and p_status = 'canceled')
  ) then
    raise exception 'transição de % para % não permitida', v_order.status, p_status using errcode = '22023';
  end if;
  update public.orders set status = p_status, updated_at = now() where id = p_order_id;
  if p_status = 'canceled' then
    perform public.release_order_stock(p_order_id);
  end if;
  insert into public.audit_log (actor, action, entity, entity_id, data)
  values (auth.uid(), 'status', 'orders', p_order_id::text,
          jsonb_build_object('de', v_order.status, 'para', p_status));
end $$;

-- ---------------------------------------------------------------- LGPD
create function public.export_my_data() returns jsonb
language sql stable security definer set search_path = '' as $$
  select jsonb_build_object(
    'gerado_em', now(),
    'conta', (select jsonb_build_object('email', u.email, 'criada_em', u.created_at)
              from auth.users u where u.id = auth.uid()),
    'perfil', (select to_jsonb(p) from public.profiles p where p.id = auth.uid()),
    'pedidos', coalesce((select jsonb_agg(to_jsonb(o) || jsonb_build_object('itens',
                  (select jsonb_agg(to_jsonb(i)) from public.order_items i where i.order_id = o.id)))
                from public.orders o where o.user_id = auth.uid()), '[]'::jsonb),
    'solicitacoes_lgpd', coalesce((select jsonb_agg(to_jsonb(r)) from public.privacy_requests r
                                   where r.user_id = auth.uid()), '[]'::jsonb)
  )
  where auth.uid() is not null;
$$;

-- ---------------------------------------------------------------- permissões de execução
revoke execute on all functions in schema public from public, anon, authenticated;
grant execute on function public.is_admin() to anon, authenticated;
grant execute on function public.quote_cart(jsonb, text, text, integer) to anon, authenticated;
grant execute on function public.max_installments(integer) to anon, authenticated;
grant execute on function public.create_order(jsonb, text, text, integer, jsonb, uuid) to authenticated;
grant execute on function public.cancel_my_order(uuid) to authenticated;
grant execute on function public.admin_set_order_status(uuid, public.order_status) to authenticated;
grant execute on function public.export_my_data() to authenticated;

-- só o servidor (service_role) confirma pagamento, vincula PSP, consome limites e expira pedidos
grant execute on function public.apply_payment_event(text, text, text, integer, jsonb) to service_role;
grant execute on function public.attach_psp_payment(uuid, text) to service_role;
grant execute on function public.hit_rate_limit(text, integer, integer) to service_role;
grant execute on function public.expire_stale_orders() to service_role;
