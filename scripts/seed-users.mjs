// Cria (ou atualiza a senha de) duas contas de TESTE no Supabase local: admin e cliente.
// Lê .env.local. Só para ambiente local; nunca rodar contra produção.
import { readFileSync } from 'node:fs';
import { createClient } from '@supabase/supabase-js';

const env = Object.fromEntries(readFileSync('.env.local', 'utf8').split(/\r?\n/).map((l) => l.split(/=(.*)/s)).filter((p) => p[0] && !p[0].startsWith('#')));
if (!/^http:\/\/(127\.0\.0\.1|localhost)/.test(env.SUPABASE_URL)) throw new Error('seed-users só roda no Supabase local');
const admin = createClient(env.SUPABASE_URL, env.SUPABASE_SECRET_KEY, { auth: { persistSession: false } });

async function upsert(email, password, name) {
  const { data: list } = await admin.auth.admin.listUsers({ perPage: 200 });
  const found = list?.users.find((u) => u.email === email);
  if (found) {
    await admin.auth.admin.updateUserById(found.id, { password });
    return found.id;
  }
  const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { full_name: name } });
  if (error) throw error;
  return data.user.id;
}

const adminId = await upsert(env.SEED_ADMIN_EMAIL, env.SEED_ADMIN_PASSWORD, 'Equipe TORNO');
await upsert(env.SEED_CUSTOMER_EMAIL, env.SEED_CUSTOMER_PASSWORD, 'Cliente de Teste');
const { error } = await admin.from('profiles').update({ role: 'admin' }).eq('id', adminId);
if (error) throw error;
console.log('contas de teste prontas:', env.SEED_ADMIN_EMAIL, '(admin) e', env.SEED_CUSTOMER_EMAIL);
