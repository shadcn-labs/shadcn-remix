# Production image, same shape as remix-run/remix-website: no build step, the server compiles
# browser assets on demand through remix/assets and runs TypeScript via remix/node-tsx.
FROM node:24-bookworm-slim AS base

FROM base AS deps
WORKDIR /app
COPY package.json pnpm-lock.yaml .npmrc ./
RUN corepack enable && pnpm install --frozen-lockfile --prod

FROM base
ENV NODE_ENV="production"
ENV PORT="8080"
WORKDIR /app
COPY --chown=node:node --from=deps /app/node_modules ./node_modules
COPY --chown=node:node app ./app
COPY --chown=node:node public ./public
COPY --chown=node:node server.ts tsconfig.json package.json ./
USER node
EXPOSE 8080
CMD ["node", "--import", "remix/node-tsx", "server.ts"]
