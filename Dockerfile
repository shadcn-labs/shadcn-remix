# Production image, same shape as remix-run/remix-website: no build step, the server compiles
# browser assets on demand through remix/assets and runs TypeScript via remix/node-tsx.
FROM node:24-bookworm-slim
WORKDIR /app
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml .npmrc ./
COPY apps/web/package.json ./apps/web/
COPY packages/cli/package.json ./packages/cli/
RUN corepack enable && pnpm install --frozen-lockfile --prod

ENV NODE_ENV="production"
ENV PORT="8080"
COPY --chown=node:node apps/web/app ./apps/web/app
COPY --chown=node:node apps/web/public ./apps/web/public
COPY --chown=node:node apps/web/server.ts apps/web/tsconfig.json ./apps/web/
COPY --chown=node:node packages/cli/src/presets.json ./packages/cli/src/
WORKDIR /app/apps/web
USER node
EXPOSE 8080
CMD ["node", "--import", "remix/node-tsx", "server.ts"]
