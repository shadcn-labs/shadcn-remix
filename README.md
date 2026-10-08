# shadcn/remix

A faithful port of [shadcn/ui](https://ui.shadcn.com) to [Remix 3](https://remix.run). Same
components, same API, same styles — written with `remix/component` and its `css()` mixin, with
behavior from the [`@remix-run/ui`](https://www.npmjs.com/package/@remix-run/ui) headless
primitives. Copy the source into your app and own it.

## Using the components

1. Copy `app/ui/globals.css` into your app and link it first in `<head>`. It declares
   `@layer base, rmx` so component styles override the reset, and defines the theme tokens.
2. Add the `#app/*` import alias to `package.json`: `"imports": { "#app/*": "./app/*" }`.
3. Add components with the shadcn CLI, e.g.
   `npx shadcn@latest add https://<docs-host>/r/button.json`, or copy `app/ui/<name>.tsx`.
4. Interactive components (dialogs, menus, tabs, …) run in the browser, so render them inside a
   `clientEntry(...)` boundary.

## Project shape

- `app/ui/` — registry components, `globals.css`, generated `icons.tsx`, and docs chrome in `site/`.
- `app/actions/docs/` — docs pages; component content in `components/content/`, examples in
  `components/public/examples/`.
- `app/actions/registry/` — shadcn registry JSON at `/r/registry.json` and `/r/<name>.json`.
- `/view/<example>` — a single example, for comparison with `ui.shadcn.com/view/new-york-v4/<example>`.

## Commands

```sh
pnpm i
pnpm dev
pnpm hmr
pnpm start
pnpm typecheck
pnpm icons
```

## Deploying

There is no build step: the server runs the TypeScript source through `remix/node-tsx`, and
`remix/assets` compiles browser modules on request. In production, asset URLs are content-hashed
and served `immutable`, so a CDN caches them after the first request.

### Vercel

Import the repository in Vercel (Framework Preset: **Other**) or run `vercel deploy`. `vercel.json`
does the rest:

- `api/index.mjs` is a Node.js Vercel Function using the fetch web-handler export. It registers
  `remix/node-tsx` and forwards every request to `router.fetch`.
- Every path rewrites to that function; files in `public/` are served by the CDN first.
- `app/**` and `node_modules/**` ship with the function, because the asset server reads source
  files at request time.

`.npmrc` sets `node-linker=hoisted` so `node_modules` holds real directories at stable paths
inside the function bundle.

### Docker

`Dockerfile` runs `node --import remix/node-tsx server.ts` on port 8080 (Fly.io, Railway, etc.).
