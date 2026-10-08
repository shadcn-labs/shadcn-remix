import type { Handle, RemixNode } from 'remix/component'
import { unsafeHTML } from 'remix/component'
import { ImportMap } from 'remix/component/server'

import { globalStylesHref, scriptEntry, siteStylesHref } from '../assets.ts'

export interface DocumentProps {
  children?: RemixNode
  head?: RemixNode
  title?: string
  description?: string
}

export const SITE_NAME = 'shadcn/remix'
export const SITE_DESCRIPTION =
  'Beautifully designed components for Remix 3. A faithful port of shadcn/ui built on remix/component and @remix-run/ui.'

const META_THEME_COLORS = { light: '#ffffff', dark: '#0a0a0a' }

// Runs before first paint so the stored theme never flashes. `localStorage.theme` is
// 'light' | 'dark' | 'system' (missing = system), matching next-themes in the React docs sites.
const themeScript = `(() => {
  try {
    let stored = localStorage.getItem('theme')
    let dark = stored === 'dark' || ((stored === null || stored === 'system') && matchMedia('(prefers-color-scheme: dark)').matches)
    document.documentElement.classList.toggle('dark', dark)
    document.documentElement.style.colorScheme = dark ? 'dark' : 'light'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '${META_THEME_COLORS.dark}' : '${META_THEME_COLORS.light}')
  } catch {}
})()`

export function Document(handle: Handle<DocumentProps>) {
  return () => {
    let { children, head, title, description = SITE_DESCRIPTION } = handle.props
    let { href, importMap, preloads } = scriptEntry

    return (
      <html lang="en">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1" />
          <meta name="theme-color" content={META_THEME_COLORS.light} />
          <script innerHTML={unsafeHTML(themeScript)} />
          <title>{title ? `${title} - ${SITE_NAME}` : `${SITE_NAME} - ${SITE_DESCRIPTION.split('.')[0]}`}</title>
          <meta name="description" content={description} />
          <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
          {/* Declares `@layer base, rmx` before any generated component styles. */}
          <link rel="stylesheet" href={globalStylesHref} />
          <link rel="stylesheet" href={siteStylesHref} />
          <link rel="preconnect" href="https://fonts.googleapis.com" />
          <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
          <link
            rel="stylesheet"
            href="https://fonts.googleapis.com/css2?family=Geist:wght@100..900&family=Geist+Mono:wght@100..900&display=swap"
          />
          {head}
          <ImportMap value={importMap} />
          {preloads.map((preloadHref) => (
            <link key={preloadHref} rel="modulepreload" href={preloadHref} />
          ))}
          <script type="module" src={href}></script>
        </head>
        <body>{children}</body>
      </html>
    )
  }
}
