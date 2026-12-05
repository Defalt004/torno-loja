// Gera .env.local (dev em 127.0.0.1) e .env.docker (contêiner falando com o Supabase local)
// a partir de `supabase status`. Segredos do PSP e senhas de teste são aleatórios e mantidos
// entre execuções. Nenhum desses arquivos entra no git.
import { execSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';

const raw = execSync('npx -y supabase@3.5.0 status -o env', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
const sb = Object.fromEntries(
  raw.split(/\r?\n/).map((l) => l.match(/^([A-Z_]+)="?(.*?)"?$/)).filter(Boolean).map((m) => [m[1], m[2]]),
);
if (!sb.PUBLISHABLE_KEY || !sb.SECRET_KEY) throw new Error('Supabase local não está rodando (npx supabase start).');

const prev = existsSync('.env.local')
  ? Object.fromEntries(readFileSync('.env.local', 'utf8').split(/\r?\n/).map((l) => l.split(/=(.*)/s)).filter((p) => p[0] && !p[0].startsWith('#')))
  : {};
const rnd = (n) => randomBytes(n).toString('base64url');
const pass = () => 'Torno-' + rnd(12);

const common = {
  SUPABASE_PUBLISHABLE_KEY: sb.PUBLISHABLE_KEY,
  SUPABASE_SECRET_KEY: sb.SECRET_KEY,
  PSP_API_KEY: prev.PSP_API_KEY || rnd(32),
  PSP_WEBHOOK_SECRET: prev.PSP_WEBHOOK_SECRET || rnd(32),
  SEED_ADMIN_EMAIL: prev.SEED_ADMIN_EMAIL || 'admin@torno.example',
  SEED_ADMIN_PASSWORD: prev.SEED_ADMIN_PASSWORD || pass(),
  SEED_CUSTOMER_EMAIL: prev.SEED_CUSTOMER_EMAIL || 'cliente@torno.example',
  SEED_CUSTOMER_PASSWORD: prev.SEED_CUSTOMER_PASSWORD || pass(),
};
const dump = (o) => '# gerado por scripts/env-docker.mjs; não versionar\n' + Object.entries(o).map(([k, v]) => `${k}=${v}`).join('\n') + '\n';
writeFileSync('.env.local', dump({ SUPABASE_URL: 'http://127.0.0.1:54321', SITE_URL: 'http://127.0.0.1:3000', ...common }));
writeFileSync('.env.docker', dump({ SUPABASE_URL: 'http://host.docker.internal:54321', SITE_URL: 'http://localhost:3080', ...common }));
console.log('.env.local e .env.docker gerados (credenciais de teste ficam nesses arquivos).');
