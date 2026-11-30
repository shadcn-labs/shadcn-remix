import { css, type Handle } from 'remix/component'

import { Button } from '#app/ui/button.tsx'
import { Card, CardContent, CardDescription, CardHeader } from '#app/ui/card.tsx'
import { Input } from '#app/ui/input.tsx'
import { Label } from '#app/ui/label.tsx'

import { routes } from '../routes.ts'
import { Document } from './document.tsx'

const page = css({
  minHeight: '100svh',
  display: 'grid',
  alignItems: 'center',
  padding: 'clamp(1.5rem, 5vw, 4rem)',
  color: 'var(--foreground)',
  background: 'var(--background)',
})
const layout = css({
  display: 'grid',
  gap: 'clamp(2rem, 6vw, 5rem)',
  alignItems: 'center',
  width: '100%',
  maxWidth: '64rem',
  marginInline: 'auto',
  '@media (min-width: 52rem)': { gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 1fr)' },
})
const intro = css({ display: 'grid', gap: '1.25rem' })
const eyebrow = css({
  color: 'var(--muted-foreground)',
  fontSize: '0.75rem',
  fontWeight: 600,
  letterSpacing: '0.12em',
  textTransform: 'uppercase',
})
const heading = css({
  fontSize: 'clamp(2.5rem, 6vw, 4.25rem)',
  fontWeight: 650,
  lineHeight: 1.05,
  letterSpacing: '-0.055em',
  textWrap: 'balance',
})
const description = css({ maxWidth: '33ch', color: 'var(--muted-foreground)' })
const docsLink = css({
  justifySelf: 'start',
  fontSize: '0.875rem',
  fontWeight: 500,
  textDecoration: 'underline',
  textUnderlineOffset: '0.25em',
})
const cardTitle = css({ fontSize: '1.25rem', fontWeight: 600, letterSpacing: '-0.02em' })
const form = css({ display: 'grid', gap: '0.75rem' })
const fields = css({
  display: 'grid',
  gap: '0.5rem',
  '@media (min-width: 28rem)': { gridTemplateColumns: 'minmax(0, 1fr) auto' },
})
const preview = css({
  display: 'grid',
  gap: '0.25rem',
  marginTop: '1.5rem',
  padding: '1rem',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius)',
  background: 'var(--muted)',
})
const previewTitle = css({ fontSize: '1rem', fontWeight: 600, overflowWrap: 'anywhere' })

export function HomePage(handle: Handle<{ project?: string }>) {
  return () => {
    let { project } = handle.props

    return (
      <Document>
        <main mix={page}>
          <div mix={layout}>
            <header mix={intro}>
              <p mix={eyebrow}>shadcn-remix starter</p>
              <h1 mix={heading}>Make it yours.</h1>
              <p mix={description}>
                Local components and a theme you can edit. Built with Remix and native CSS.
              </p>
              <a href="https://www.shadcn-remix.com/docs" mix={docsLink}>
                Browse the documentation <span aria-hidden="true">↗</span>
              </a>
            </header>
            <Card>
              <CardHeader>
                <h2 mix={cardTitle}>Project preview</h2>
                <CardDescription>Try your preset with a project name.</CardDescription>
              </CardHeader>
              <CardContent>
                <form method="get" action={routes.home.href()} mix={form}>
                  <Label htmlFor="project">Project name</Label>
                  <div mix={fields}>
                    <Input id="project" name="project" placeholder="e.g. Acme Studio" defaultValue={project} maxLength={60} />
                    <Button type="submit">Update preview</Button>
                  </div>
                </form>
                <div mix={preview}>
                  <span mix={eyebrow}>Preview name</span>
                  <p mix={previewTitle}>{project || 'Untitled project'}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
      </Document>
    )
  }
}
