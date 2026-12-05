# TORNO (Ecommerce)

Loja de demonstração (fictícia) do portfólio. Antes de editar, leia `CONTINUIDADE.md` e as regras da raiz
(`../AGENTS.md`, `../CLAUDE.md`, `../SEGURANCA-WEB.md`).

- Preço e estoque só no banco (`supabase/migrations/*functions.sql`). Nunca confiar em valor vindo do navegador.
- Mudou regra de banco: rode `npx supabase test db`. Mudou fluxo: rode `python -P tests-browser/e2e.py <url>`.
- Catálogo nasce em `catalog/catalog.mjs` -> `npm run catalog:gen` -> `npx supabase db reset` -> `npm run seed:users`.
- Fotos: `npm run images:render` (masters 2000px em `media/masters`, fora do git) e `npm run images:encode`.
- Rebuild local: `powershell -File scripts/fresh.ps1` (porta 3000). Docker: `docker compose --env-file .env.docker up --build -d` (porta 3080).
- Em Git Bash, use `MSYS_NO_PATHCONV=1` antes de comandos com caminhos tipo `/loja`.
- Pagamento é sandbox (PSP simulado). Não ligar PSP real, NF-e ou ERP: a loja é fictícia (decisão do Nicolas, 05/12/2026).
