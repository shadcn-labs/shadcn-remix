import { createAssetServer } from 'remix/assets'
import { componentHmr } from 'remix/component-hmr/assets'

const rootDir = process.cwd()
const nodeEnv = process.env.NODE_ENV ?? 'development'
const isDevelopment = nodeEnv === 'development'
const isHmr = Boolean(isDevelopment && process.env.REMIX_NODE_HMR)

export const assets = createAssetServer({
  basePath: '/assets',
  rootDir,
  // `app/ui/**` is the copy-owned component registry; every file there is meant to run in the
  // browser, so the whole directory is public rather than nesting it under `public/`.
  allowFiles: ['app/routes.ts', 'app/**/public/**', 'app/ui/**'],
  allowPackages: ['remix', '@remix-run/ui', 'goeist'],
  denyFiles: ['app/**/*.test.*'],
  // Goeist's stylesheets reference their variable .woff2 files with relative url()s.
  files: { extensions: ['.woff2'] },
  sourceMaps: isDevelopment ? 'external' : undefined,
  minify: !isDevelopment,
  watch: isDevelopment,
  // Content-hashed URLs served `immutable`, so a CDN (e.g. Vercel's) caches every module and
  // stylesheet instead of revalidating each against the server. Requires `watch: false`.
  fingerprint: nodeEnv === 'production',
  hmr: isHmr
    ? {
        // Only loadable inside the `remix/node-hmr` child process, so it cannot be static.
        channel: async () => {
          let runtime = await import('remix/node-hmr/runtime')
          return runtime.createBrowserHmrChannel()
        },
        moduleImporter: 'remix/multiple-import-maps-polyfill',
      }
    : undefined,
  scripts: { loaders: isHmr ? [componentHmr()] : undefined },
})

export const scriptEntry = await assets.getScriptEntry('app/actions/public/entry.ts')

export const globalStylesHref = await assets.getHref('app/ui/globals.css')

export const siteStylesHref = await assets.getHref('app/ui/site/site.css')

export const goeistSansStylesHref = await assets.getHref('node_modules/goeist/assets/goeist-sans/goeist-sans.css')
export const goeistMonoStylesHref = await assets.getHref('node_modules/goeist/assets/goeist-mono/goeist-mono.css')
