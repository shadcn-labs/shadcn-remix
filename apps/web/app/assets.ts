import { dirname, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

import { createAssetServer } from 'remix/assets'
import { componentHmr } from 'remix/component-hmr/assets'

const rootDir = fileURLToPath(new URL('../', import.meta.url))
const npmDir = dirname(dirname(fileURLToPath(import.meta.resolve('remix/package.json'))))
const nodeEnv = process.env.NODE_ENV ?? 'development'
const isDevelopment = nodeEnv === 'development'
const isHmr = Boolean(isDevelopment && process.env.REMIX_NODE_HMR)

export const assets = createAssetServer({
  basePath: '/assets',
  rootDir,
  mounts: { app: 'app', npm: relative(rootDir, npmDir) },
  // `app/ui/**` is the copy-owned component registry; every file there is meant to run in the
  // browser, so the whole directory is public rather than nesting it under `public/`.
  allowFiles: ['app/routes.ts', 'app/**/public/**', 'app/ui/**'],
  allowPackages: ['remix', '@remix-run/ui'],
  denyFiles: ['app/**/*.test.*'],
  sourceMaps: isDevelopment ? 'external' : undefined,
  minify: !isDevelopment,
  watch: isDevelopment,
  // Content-hashed URLs served `immutable`, so a CDN (e.g. Vercel's) caches every module and
  // stylesheet instead of revalidating each against the server. Requires `watch: false`.
  fingerprint: nodeEnv === 'production',
  hmr: isHmr
    ? {
        // Only loadable inside the `remix/node-hmr` child process, so it cannot be static.
        channel: async () => (await import('remix/node-hmr/runtime')).createBrowserHmrChannel(),
        moduleImporter: 'remix/multiple-import-maps-polyfill',
      }
    : undefined,
  scripts: { loaders: isHmr ? [componentHmr()] : undefined },
})

export const scriptEntry = await assets.getScriptEntry('app/actions/public/entry.ts')

export const globalStylesHref = await assets.getHref('app/ui/globals.css')

export const siteStylesHref = await assets.getHref('app/ui/site/site.css')

export const themesStylesHref = await assets.getHref('app/ui/site/themes.css')
