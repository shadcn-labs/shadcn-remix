import { css, type Handle } from 'remix/component'
import catalog from 'shadcn-remix/presets' with { type: 'json' }

import { Badge } from '../ui/badge.tsx'
import { PaletteIcon } from '../ui/icons.tsx'
import type { SiteNav } from '../ui/site/constants.ts'
import { SiteFooter, SiteHeader } from '../ui/site/site-header.tsx'
import { containerWrapper } from '../ui/site/styles.ts'
import { Document } from './document.tsx'
import { CreateTheme } from './public/create-theme.tsx'

const description = 'Pick a palette, radius, and typeface, then copy the command to create your Remix 3 app.'
const shell = css({ display: 'flex', minHeight: '100svh', flexDirection: 'column' })
const main = css({ width: '100%', flex: '1', paddingInline: 'clamp(1rem, 4vw, 3rem)' })
const content = css({ maxWidth: '75rem', marginInline: 'auto', paddingBlock: 'clamp(2.5rem, 6vw, 5rem)' })
const intro = css({ display: 'grid', justifyItems: 'start', gap: '0.75rem', marginBlockEnd: '2rem' })
const title = css({ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 650, lineHeight: 1.06, letterSpacing: '-0.045em' })
const subtitle = css({ maxWidth: '55ch', color: 'var(--muted-foreground)', fontSize: '1rem', lineHeight: 1.6 })

export function CreatePage(handle: Handle<{ pathname: string; nav: SiteNav; stars?: number }>) {
  return () => (
    <Document title="Create" description={description}>
      <div mix={shell}>
        <SiteHeader {...handle.props} />
        <main mix={[containerWrapper, main]}>
          <div mix={content}>
            <header mix={intro}>
              <Badge variant="secondary"><PaletteIcon /> Remix 3 starter</Badge>
              <h1 mix={title}>Create a Remix app</h1>
              <p mix={subtitle}>{description}</p>
            </header>
            <CreateTheme catalog={catalog} />
          </div>
        </main>
        <SiteFooter />
      </div>
    </Document>
  )
}
