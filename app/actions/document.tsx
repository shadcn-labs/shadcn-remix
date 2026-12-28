import type { Handle, RemixNode } from 'remix/component'
import { unsafeHTML } from 'remix/component'
import { ImportMap } from 'remix/component/server'

import { globalStylesHref, goeistMonoStylesHref, goeistSansStylesHref, scriptEntry, siteStylesHref } from '../assets.ts'

export interface DocumentProps {
  children?: RemixNode
  head?: RemixNode
  title?: string
  description?: string
}

export const SITE_NAME = 'shadcn-remix'
export const SITE_DESCRIPTION =
  'Beautifully designed components for Remix 3. A faithful port of shadcn/ui built on remix/component and @remix-run/ui.'

const META_THEME_COLORS = { light: '#ffffff', dark: '#0a0a0a' }

/** Absolute site origin for Open Graph tags (Vercel sets the production host). */
const SITE_URL =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'https://shadcn-remix.vercel.app')

// Runs before first paint so the stored color scheme never flashes. `localStorage.theme` is
// 'light' | 'dark' | 'system' (missing = system), matching next-themes in the React docs sites.
const themeScript = `(() => {
  try {
    let root = document.documentElement
    let stored = localStorage.getItem('theme')
    let dark = stored === 'dark' || ((stored === null || stored === 'system') && matchMedia('(prefers-color-scheme: dark)').matches)
    root.classList.toggle('dark', dark)
    root.style.colorScheme = dark ? 'dark' : 'light'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '${META_THEME_COLORS.dark}' : '${META_THEME_COLORS.light}')
  } catch {}
})()`

// Queues events until Vercel's script loads. `@vercel/analytics` is not used because the asset server
// cannot compile it: its published tsconfig.json extends a file outside the package.
const analyticsScript = `window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments) }`

export function Document(handle: Handle<DocumentProps>) {
  return () => {
    let { children, head, title, description = SITE_DESCRIPTION } = handle.props
    let ogTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME
    // The image shows the bare page title, like the shadcn-cssinjs `/og` route.
    let ogImage = `${SITE_URL}/og?${new URLSearchParams({ title: title ?? SITE_NAME, description })}`
    let { href, importMap, preloads } = scriptEntry

    return (
      <html lang="en">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="theme-color" content={META_THEME_COLORS.light} />
          <script innerHTML={unsafeHTML(themeScript)} />
          <title>{title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | ${SITE_DESCRIPTION.split('.')[0]}`}</title>
          <meta name="description" content={description} />
          <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
          <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
          <meta property="og:type" content="website" />
          <meta property="og:site_name" content={SITE_NAME} />
          <meta property="og:title" content={ogTitle} />
          <meta property="og:description" content={description} />
          <meta property="og:image" content={ogImage} />
          <meta property="og:image:width" content="1200" />
          <meta property="og:image:height" content="630" />
          <meta property="og:image:alt" content={ogTitle} />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={ogTitle} />
          <meta name="twitter:description" content={description} />
          <meta name="twitter:image" content={ogImage} />
          {/* Declares `@layer base, rmx` before any generated component styles. */}
          <link rel="stylesheet" href={globalStylesHref} />
          <link rel="stylesheet" href={siteStylesHref} />
          <link rel="stylesheet" href={goeistSansStylesHref} />
          <link rel="stylesheet" href={goeistMonoStylesHref} />
          {head}
          <ImportMap value={importMap} />
          {preloads.map((preloadHref) => (
            <link key={preloadHref} rel="modulepreload" href={preloadHref} />
          ))}
          {process.env.VERCEL ? (
            <>
              <script innerHTML={unsafeHTML(analyticsScript)} />
              <script defer src="/_vercel/insights/script.js" data-disable-auto-track="1"></script>
            </>
          ) : null}
          <script type="module" src={href}></script>
        </head>
        <body class="theme-container">{children}</body>
      </html>
    )
  }
}
