# TORNO · loja de demonstração

Loja virtual fictícia de objetos para casa feitos no torno (cerâmica, mesa, vidro, iluminação e aromas).
Marca, peças, preços e estoque são inventados. As fotos são renders 3D das próprias peças, geradas a partir
dos perfis do catálogo (`catalog/catalog.mjs`), sem imagem de terceiros.

**Conceito de animação, "o torno":** na home, a rolagem desenha o perfil da peça, gira a linha 360° até virar
o vaso, aplica o esmalte e apresenta a peça à venda. Na página de produto, a peça gira no torno e o cliente arrasta
para girar; esmalte e tamanho mudam o modelo 3D. Três níveis por aparelho (completo, leve, estático) e versão
estática com `prefers-reduced-motion`. Forçar nível: `?tier=completo|leve|estatico`.

## Pilha

Next.js 16 (App Router, standalone), React 19.3, TypeScript, Tailwind 4, three.js, GSAP + Lenis, Supabase
(Postgres + Auth) local via CLI, Zod. Componentes adaptados do React Bits: SplitText, ClickSpark, CountUp.

## Rodar no Docker Desktop

```bash
npm ci
npx supabase start          # Postgres, Auth e Studio no Docker
npx supabase db reset       # migrações + catálogo fictício
npm run env:docker          # gera .env.local e .env.docker (fora do git)
npm run seed:users          # contas de TESTE (admin e cliente); senhas ficam em .env.local
docker compose --env-file .env.docker up --build -d
```

Loja: http://localhost:3080 · Painel: http://localhost:3080/admin · Supabase Studio: http://127.0.0.1:54323

Pagamento é **sandbox**: o "PSP" é simulado dentro do app (`src/lib/psp.ts`). Na página do pedido há botões para
o banco de teste aprovar ou recusar; a confirmação chega por webhook assinado (HMAC + janela de 5 min + idempotência).

## Segurança (resumo)

- Preço, desconto Pix, frete, parcelas e estoque calculados no banco (`quote_cart`, `create_order`); o navegador manda só variante e quantidade.
- RLS em todas as tabelas, testada por papel (anon, cliente A, cliente B, admin, service_role) em `supabase/tests`.
- Pedido só vira pago pelo webhook do PSP (`apply_payment_event`, só service_role), com conferência de valor.
- Zod `.strict()` contra mass assignment; GRANT por coluna (cliente não muda `role`); idempotência no pedido.
- Limite de requisições no Postgres (vale para várias instâncias); CSRF por origem; CSP com nonce nas rotas com sessão.
- Sessão em cookie httpOnly (nada de token no localStorage); JWT validado no servidor de auth (`getUser`).
- LGPD: política, exportação dos dados em JSON, pedido de exclusão, opt-in de marketing, sem rastreadores.

## Testes

```bash
node --test "tests/*.test.mjs"                       # lógica pura (atos do hero, dinheiro, assinatura do webhook, catálogo)
npx supabase test db                                 # 38 testes pgTAP de RLS, preço, estoque, IDOR e webhook
python -P tests-browser/e2e.py http://localhost:3080 # compra completa + ataques HTTP (38 verificações)
```

## Escala

Catálogo inteiro em cache (`unstable_cache`, 60 s, invalidado pelo admin); páginas públicas estáticas/ISR prontas
para CDN; imagens AVIF/WebP com cache imutável de 1 ano; estoque ao vivo por produto com `s-maxage=10`; travas de
linha ordenadas no pedido para não haver deadlock nem venda acima do estoque.
