# TORNO · continuidade

## Estado atual (05/12/2026, à tarde)

**Publicada** a pedido do Nicolas: https://torno-loja.vercel.app (Vercel, projeto `torno-loja`, deploy automático a cada push na `main`
de https://github.com/Defalt004/torno-loja). Banco: Supabase na nuvem, projeto `torno-loja` (ref `tamgrhbkpkiikwkoadhg`,
São Paulo, plano gratuito), criado com autorização escrita do Nicolas. Variáveis de produção em `.env.vercel` (fora do git).
Verificado no endereço público: páginas 200 em 1440 e 390 sem erro de console nem estouro, hero 3D carrega, CSP/HSTS/
X-Frame-Options, og:image absoluto, CSRF 403, webhook sem assinatura 400, e os 38 testes pgTAP rodados no banco da nuvem.
CI do GitHub verde (gitleaks, Semgrep com actions fixadas por SHA, tipos, testes, pgTAP).
Conta do Nicolas promovida a admin na nuvem (ele se cadastrou no site).
Login com Google publicado (`/auth/google` -> Supabase OAuth PKCE -> `/auth/callback`); falta o Nicolas criar o OAuth Client no
Google Cloud e colar ID e segredo no painel do Supabase (Auth > Providers > Google). Redirect no Google:
`https://tamgrhbkpkiikwkoadhg.supabase.co/auth/v1/callback`. O `config.jsonc` não tem bloco `google` de propósito: assim o
`supabase config push` não desliga o provedor configurado no painel.
Atenção: `supabase projects api-keys` sem `--reveal` devolve a chave secreta mascarada; na primeira publicação ela foi para a
Vercel assim e o service_role falhava calado (limite de requisições aberto). Corrigido com `--reveal` e redeploy; 429 conferido.

## Estado anterior (05/12/2026, manhã)

Loja de demonstração **construída e rodando no Docker Desktop** em http://localhost:3080 (contêiner `torno-loja`),
com Supabase local (`npx supabase start`, projeto `torno`, Studio em http://127.0.0.1:54323).
**Não publicada**: sem GitHub, sem Vercel, sem push. Repositório git local na branch `main`.

- Contas de TESTE (admin e cliente): e-mails e senhas em `.env.local` (fora do git), criadas por `npm run seed:users`.
- Pagamento: PSP **sandbox** simulado no próprio app. Sem PSP real, NF-e ou ERP (loja fictícia, decisão do Nicolas).
- `noindex` ligado (layout + robots) por ser portfólio fictício.

## Como subir de novo

```bash
npx supabase start
npm run env:docker
docker compose --env-file .env.docker up --build -d
```
Se o banco foi resetado: `npx supabase db reset` e `npm run seed:users`.

## Decisões (e porquê)

- **Nicho e nome**: casa e objetos (cerâmica, mesa, vidro, iluminação, aromas), nome provisório TORNO. Escolhido por mim
  com delegação total do Nicolas; casa com um conceito de animação forte e permite fotos originais.
- **Visual**: direção "TORNO" da thread de design (escuro quente #14110F, argila #C8643B, Barlow Condensed 800 +
  Inter + Newsreader itálico, raio 4px). A Taste Skill restringe página escura e cena 3D a sites de tecnologia; o
  Nicolas pediu algo "fora da curva" com nível LUSTRO, então isso prevalece (regra da raiz).
- **Conceito de animação "o torno"**: estado puro `src/lib/acts.js` (perfil desenha, gira, esmalta, assenta) e cena
  `src/components/home/torno-scene.ts`; três níveis (completo, leve, estático) em `src/lib/tier.ts`, `?tier=` para teste.
- **Fotos**: renders 3D das próprias peças paramétricas (`scripts/render-products.mjs`), 304 masters 2000px, AVIF/WebP
  400/800/1200. Não usei a skill `carrossel-marketing` (a memória do projeto pede confirmação antes; fotos são renders
  técnicos, sem texto). `share.jpg` é composição dos renders (`scripts/make-share.mjs`).
- **CSP**: rotas públicas estáticas/ISR (cache de CDN) com política-base (`'unsafe-inline'` só para script do Next);
  rotas com sessão com nonce + `strict-dynamic` via `src/proxy.ts`. Troca consciente entre escala e CSP estrita.
- **Navegador nunca fala com o Supabase**: login, sacola e checkout passam pelo servidor Next (menos superfície, sem chave no bundle).
- **Contêiner sem `read_only`**: o cache de ISR do Next grava em `.next/`. Mantidos usuário sem root, `cap_drop: ALL`, `no-new-privileges`.
- **Classes próprias em `@layer components`**: no Tailwind 4 as utilidades ficam em camada; CSS solto vencia `hidden`, `px-*` etc.
  A gaveta usa `.drawer-right/.drawer-top` próprios porque o Lightning CSS descartava `translate: none`.

## Testes (resultado desta sessão)

- `node --test "tests/*.test.mjs"`: 8/8.
- `npx supabase test db`: 38/38 (RLS por papel, preço no servidor, estoque, idempotência, IDOR, webhook).
- `python -P tests-browser/e2e.py http://localhost:3080` (no contêiner): 38/38 (cabeçalhos, CSRF, mass assignment,
  injeção, webhook sem/errado/duplicado, compra Pix completa até pago, idempotência, IDOR, admin, movimento reduzido,
  hero 3D, limite de requisições 429).
- Capturas 1440 e 390 em `shots/` (fora do git); sem estouro horizontal em 390; sem erros de console.

## Pendências

- Gate completo da Taste Skill não rodado (o gate está armado na raiz do ProjetoSite por outra build).
- Revisão independente por outro revisor ainda não feita.
- Vidro renderizado fica opaco (transmissão sem fundo); aceitável para demo.
- CI (`.github/workflows/ci.yml`: gitleaks, Semgrep, audit, tipos, testes, pgTAP) só roda quando houver repositório no GitHub.
- Para virar loja real: PSP de verdade (Mercado Pago/Pagar.me) em `src/lib/psp.ts`, e-mail transacional, remover `noindex`.
