import { css } from 'remix/component'

import type { AppContext } from '../router.ts'
import { routes } from '../routes.ts'
import { buttonVariants } from '../ui/button.tsx'
import { ArrowLeftIcon, BookOpenTextIcon } from '../ui/icons.tsx'
import { SiteFooter, SiteHeader } from '../ui/site/site-header.tsx'
import { githubStars, siteNav } from './docs/navigation.ts'
import { Document } from './document.tsx'

const pageStyles = css({
  display: 'flex',
  flex: '1 1 0%',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '1rem',
  paddingInline: '1.5rem',
  paddingBlock: '6rem',
  textAlign: 'center',
})

const codeStyles = css({
  fontFamily: 'var(--font-mono)',
  fontSize: '6rem',
  lineHeight: 1,
  fontWeight: 700,
  letterSpacing: '-0.05em',
  color: 'color-mix(in oklab, var(--foreground) 15%, transparent)',
})

const titleStyles = css({ fontSize: '1.5rem', lineHeight: 'calc(2 / 1.5)', fontWeight: 500 })

const textStyles = css({
  maxWidth: '24rem',
  fontSize: '0.875rem',
  lineHeight: 1.625,
  textWrap: 'balance',
  color: 'var(--muted-foreground)',
})

/** The router's `defaultHandler`: a 404 page with the site chrome, like pdfcn's not-found page. */
export function notFound(context: AppContext) {
  return context.render(
    <Document title="Page not found">
      <div style={{ display: 'flex', minHeight: '100svh', flexDirection: 'column' }}>
        <SiteHeader pathname={context.url.pathname} nav={siteNav} stars={githubStars()} />
        <main mix={pageStyles}>
          <div mix={codeStyles}>404</div>
          <h1 mix={titleStyles}>Page not found</h1>
          <p mix={textStyles}>
            The page you're looking for may have been moved, removed, renamed, or might never have existed.
          </p>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <a href={routes.home.href()} mix={buttonVariants({ variant: 'outline', size: 'sm' })}>
              <ArrowLeftIcon />
              Back to Home
            </a>
            <a href={routes.docs.index.href()} mix={buttonVariants({ size: 'sm' })}>
              <BookOpenTextIcon />
              Go to Docs
            </a>
          </div>
        </main>
        <SiteFooter />
      </div>
    </Document>,
    { status: 404 },
  )
}
