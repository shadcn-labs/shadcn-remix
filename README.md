# Shadcn Remix

An open-code component system for Remix 3, inspired by shadcn/ui and built on the
first-party `remix/ui` runtime.

## Project Shape

- `app/ui/` contains the copy-owned component source, design tokens, document shell, and docs shell.
- `app/assets/component-preview.tsx` is the selective hydration boundary for interactive examples.
- `app/actions/docs/` owns the introduction and component documentation routes.
- `app/routes.ts` defines the typed URL contract; `app/router.ts` maps each nested controller.
- `app/middleware/render.tsx` streams server-rendered Remix UI and resolves browser modules.
- `app/assets.ts` compiles the browser entry and component-preview dependency graph.

The documentation website is the Remix application itself. Component pages render on the server;
only each preview subtree hydrates in the browser.

## Commands

```sh
npm i
npm run start
npm test
npm run typecheck
```
