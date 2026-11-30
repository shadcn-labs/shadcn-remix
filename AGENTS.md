# Shadcn Remix Agent Guide

A port of shadcn/ui (style `new-york-v4`) to Remix 3, plus the docs site that ships it. Built on
`remix@3` (`remix/component` runtime and `css()` mixin) and `@remix-run/ui` headless primitives.

## Commands

```sh
pnpm i
pnpm dev        # watch + restart server
pnpm hmr        # live server and browser updates
pnpm start      # production mode, no build step
pnpm test
pnpm typecheck
pnpm icons      # regenerate app/ui/icons.tsx from scripts/generate-icons.ts
```

## Building Features

Refer to ./.agents/skills/remix/SKILL.md and `node_modules/remix/INDEX.md`.

## Layout

- `app/ui/<slug>.tsx` — copy-owned registry components. Same exported names, props, variants, and
  `data-*` attributes as shadcn/ui; `className` becomes `mix`, `asChild` becomes exported style
  recipes such as `buttonVariants()`. Browser-reachable (see `app/assets.ts`).
- `app/ui/globals.css` — theme tokens, Tailwind preflight, `@layer base, rmx`, animation keyframes.
- `app/ui/icons.tsx` — generated Lucide icons (`pnpm icons`); never edit by hand.
- `app/ui/site/` — docs site chrome (header, sidebar, TOC, code blocks, command menu).
- `app/actions/docs/components/content/<slug>.md` — component page: metadata and `api` tables in
  frontmatter, the page in Markdown with directives (`::example{name="…"}`, `::component-install`,
  `::api-reference`). Guides live in `app/actions/docs/content/<page>.md`; directives are
  documented in `app/actions/docs/content.tsx`.
- `app/actions/docs/components/public/examples/<name>.tsx` — one example per file, exporting the
  PascalCase of the file name (or `<PascalCase>Example` when that name is a component it imports,
  e.g. `field-group.tsx` → `FieldGroupExample`); the docs hydrate each as its own client entry.
- `app/actions/registry/controller.ts` — shadcn registry at `/r/registry.json` and `/r/<name>.json`.
- `/view/<example>` renders one example alone for comparison with
  `https://ui.shadcn.com/view/new-york-v4/<example>`.
- `app/routes.ts` is the route contract; `app/router.ts` maps each controller.

## Styling Rules

- Translate Tailwind classes exactly (`--radius`, tokens from `globals.css`).
- Every `css()` descriptor is its own cascade sub-layer ordered by first use: a later layer wins
  regardless of selector specificity. Compose `[base, variant, size, userMix]` and keep state
  selectors with the plain declaration they override.
- Compose box shadows through `--tw-shadow` / `--tw-ring-shadow` / `--tw-ring-color`, as
  `app/ui/button.tsx` does.
- Write numeric values of properties `css()` does not know are unitless as strings
  (`gridColumnStart: '2'`, `zIndex: '50'`); numbers get `px` appended.
- Top-layer surfaces (`popover="manual"`, `<dialog>`) must not set `display` unconditionally —
  scope it to `&:popover-open` / `&[open]`, or the closed element stays visible.

## Behavior

- Floating surfaces (popover, tooltip, hover card, select, combobox) share `floatingLayer()` from
  `app/ui/popover.tsx`: Radix positioning (side/align/offset, flip, arrow), dismissal, and exit
  animations. Menus build on `@remix-run/ui/menu`; dialogs and sheets on native `<dialog>`.
- Docs chrome in `app/ui/site/` renders on the server; only small controllers hydrate
  (`SiteTabs` toggles server-rendered panels), so highlighted code never crosses a client entry.
