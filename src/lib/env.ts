import 'server-only';

function need(name: string): string {
  const v = process.env[name];
  if (!v) throw new Error(`Variável de ambiente ausente: ${name}`);
  return v;
}

export const env = {
  get supabaseUrl() { return need('SUPABASE_URL'); },
  get publishableKey() { return need('SUPABASE_PUBLISHABLE_KEY'); },
  get secretKey() { return need('SUPABASE_SECRET_KEY'); },
  get siteUrl() { return process.env.SITE_URL || 'http://localhost:3080'; },
  get pspApiKey() { return need('PSP_API_KEY'); },
  get pspWebhookSecret() { return need('PSP_WEBHOOK_SECRET'); },
};
