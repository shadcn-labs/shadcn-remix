# Development

## Prerequisites

- [Node.js](https://nodejs.org/) 24.3+
- [pnpm](https://pnpm.io/)

## Setup

```bash
pnpm install
```

## Running the docs site

```bash
pnpm dev   # restart the server on change
pnpm hmr   # live server and browser updates
```

The site runs at http://localhost:44100. There is no build step: the server runs the TypeScript
source through `remix/node-tsx`, and `remix/assets` compiles browser modules on request.

## The registry

Components are served as a [shadcn registry](https://ui.shadcn.com/docs/registry) straight from
their source, so there is nothing to build:

- `/r/registry.json` lists every item.
- `/r/<name>.json` serves one item (`globals`, `icons`, or a component) with its file contents.

```bash
npx shadcn@latest add https://www.shadcn-remix.com/r/button.json
```

## Project Structure

```text
app/
├── ui/                          # Registry components (one file per component)
│   ├── globals.css              # Theme tokens, preflight, `@layer base, rmx`, keyframes
│   ├── icons.tsx                # Generated Lucide icons (`pnpm icons`)
│   └── site/                    # Docs site chrome (header, sidebar, TOC, code blocks, …)
├── actions/
│   ├── docs/components/
│   │   ├── content/<slug>.md    # Component pages (Markdown + frontmatter)
│   │   └── public/examples/     # One example per file, hydrated as its own client entry
│   └── registry/                # shadcn registry endpoints
├── routes.ts                    # Route contract
└── router.ts                    # Router and controllers
api/index.mjs                    # Vercel Function entry
```

`/view/<example>` renders one example alone, for comparison with
`https://ui.shadcn.com/view/new-york-v4/<example>`.

## Docs content

Docs pages are Markdown with YAML frontmatter, parsed with remark (GFM and directives):

- `app/actions/docs/content/<page>.md` — the guides (introduction, installation, …).
- `app/actions/docs/components/content/<slug>.md` — one page per component. The frontmatter holds
  the registry metadata (`title`, `description`, `dependencies`, `registryDependencies`,
  `remixUiPrimitive`) and the `api` prop tables.

Block directives render site components: `::example{name="button-demo"}`, `::component-install`,
`::api-reference`, `::command{args="…"}`, `::install{packages="…"}`, `:::steps`, `::::tabs` with
`:::tab[Label]`, `:::callout`, and `::features`. `{{origin}}` stands for the site origin. The `.md`
mirrors, `/llms-full.txt`, and Copy Page serve the same files with every directive resolved to plain
Markdown. See `app/actions/docs/content.tsx` for the full list.

## Scripts

| Script           | Description                                                    |
| ---------------- | -------------------------------------------------------------- |
| `pnpm dev`       | Start the dev server (restarts on change)                      |
| `pnpm hmr`       | Start the dev server with hot module replacement               |
| `pnpm start`     | Start in production mode                                       |
| `pnpm typecheck` | Run TypeScript type checking                                   |
| `pnpm test`      | Run the tests                                                  |
| `pnpm check`     | Lint (oxlint) and check formatting (oxfmt) with Ultracite      |
| `pnpm fix`       | Format and fix lint issues                                     |
| `pnpm icons`     | Regenerate `app/ui/icons.tsx` from `scripts/generate-icons.ts` |

## Deploying

In production, asset URLs are content-hashed and served `immutable`, so a CDN caches them after
the first request.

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

## Built With

- [Remix 3](https://remix.run) — `remix/component` for components and the `css()` mixin, `remix/router`, `remix/assets`
- [@remix-run/ui](https://www.npmjs.com/package/@remix-run/ui) for headless primitives
- [Lucide](https://lucide.dev) for icons
- [shiki](https://shiki.style/) for code blocks
