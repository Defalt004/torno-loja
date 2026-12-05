-- TORNO · "banco" do PSP de sandbox. Simula o lado do provedor de pagamento (não é dado da loja).
-- RLS ligada e sem política nem GRANT: só o service_role (servidor) acessa.
create table public.psp_sandbox_charges (
  id text primary key,
  merchant_ref uuid not null,
  amount_cents integer not null check (amount_cents > 0),
  method text not null check (method in ('pix', 'card')),
  status text not null default 'pending' check (status in ('pending', 'approved', 'declined')),
  pix_code text,
  created_at timestamptz not null default now(),
  unique (merchant_ref)
);
alter table public.psp_sandbox_charges enable row level security;
revoke all on public.psp_sandbox_charges from anon, authenticated;
