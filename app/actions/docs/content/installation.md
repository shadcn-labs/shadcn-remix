---
title: Installation
description: How to install and set up shadcn-remix in a Remix 3 app.
---

:::steps

### Create a Remix app

Start from the Remix 3 starter, or use an existing Remix 3 app.

::command{args="remix@latest new my-app"}

### Install the headless primitives

Interactive components (dialogs, menus, selects, tabs, …) build on `@remix-run/ui`.

::install{packages="@remix-run/ui"}

### Add the global styles

The `globals` item adds `app/ui/globals.css`: the theme tokens, the Tailwind-equivalent reset, and the animation keyframes.

::command{args="shadcn@latest add {{origin}}/r/globals.json"}

Serve it through your asset server and link it before anything else in `<head>`. It declares `@layer base, rmx;` so component styles always win over the reset.

```tsx title="app/actions/document.tsx"
import { ImportMap } from 'remix/component/server'

import { assets, scriptEntry } from '../assets.ts'

const globalStylesHref = await assets.getHref('app/ui/globals.css')

export function Document(handle: Handle<{ children?: RemixNode }>) {
  return () => (
    <html lang="en">
      <head>
        <link rel="stylesheet" href={globalStylesHref} />
        <ImportMap value={scriptEntry.importMap} />
        <script type="module" src={scriptEntry.href}></script>
      </head>
      <body>{handle.props.children}</body>
    </html>
  )
}
```

### Make app/ui browser-reachable

Components run in the browser when they hydrate, so allow `app/ui` (and `@remix-run/ui`) in your asset server, and add the `#app/*` import alias the examples use.

```ts title="app/assets.ts"
export const assets = createAssetServer({
  basePath: '/assets',
  allowFiles: ['app/routes.ts', 'app/**/public/**', 'app/ui/**'],
  allowPackages: ['remix', '@remix-run/ui'],
})
```

```json title="package.json"
{
  "imports": {
    "#app/*": "./app/*"
  }
}
```

### Add components

::command{args="shadcn@latest add {{origin}}/r/button.json"}

Components that respond to events must render inside a `clientEntry(...)` boundary so they hydrate:

```tsx title="app/actions/public/settings.tsx"
import { clientEntry, type Handle } from 'remix/component'

import { Switch } from '#app/ui/switch.tsx'

export const Settings = clientEntry(import.meta.url, function Settings(handle: Handle) {
  return () => <Switch defaultChecked />
})
```

:::
