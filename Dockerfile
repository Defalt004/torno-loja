# TORNO · imagem de produção (Next standalone). Fala com o Supabase local do Docker Desktop via host.docker.internal.
# Build: docker compose --env-file .env.docker up --build -d
FROM node:22-alpine AS deps
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

FROM deps AS build
WORKDIR /app
COPY . .
# Só valores públicos no build (a home é pré-renderizada com o catálogo). A chave secreta entra só em tempo de execução.
ARG SUPABASE_URL
ARG SUPABASE_PUBLISHABLE_KEY
ARG SITE_URL=http://localhost:3080
ENV SUPABASE_URL=$SUPABASE_URL SUPABASE_PUBLISHABLE_KEY=$SUPABASE_PUBLISHABLE_KEY SITE_URL=$SITE_URL NEXT_TELEMETRY_DISABLED=1
RUN npm run build

FROM node:22-alpine AS run
WORKDIR /app
ENV NODE_ENV=production PORT=3080 HOSTNAME=0.0.0.0 NEXT_TELEMETRY_DISABLED=1
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
EXPOSE 3080
HEALTHCHECK --interval=30s --timeout=5s --retries=3 CMD wget -qO- http://127.0.0.1:3080/robots.txt > /dev/null || exit 1
CMD ["node", "server.js"]
