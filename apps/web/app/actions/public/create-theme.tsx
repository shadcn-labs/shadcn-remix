import { clientEntry, css, on, type Handle } from 'remix/component'

import { Button } from '../../ui/button.tsx'
import { Card, CardContent, CardDescription, CardHeader } from '../../ui/card.tsx'
import { ArrowRightIcon, CheckIcon, CopyIcon } from '../../ui/icons.tsx'
import { Input } from '../../ui/input.tsx'
import { Label } from '../../ui/label.tsx'
import { LINK } from '../../ui/site/constants.ts'
import { copyText } from '../../ui/site/copy-button.tsx'
import { srOnly } from '../../ui/site/styles.ts'

interface ThemeCatalog {
  defaults: { preset: string; radius: string; font: string }
  palettes: Record<string, { light: Record<string, string>; dark: Record<string, string> }>
  radii: Record<string, string>
  fonts: Record<string, string>
  monoStack: string
}

const workspace = css({
  display: 'grid',
  gridTemplateAreas: '"options" "preview" "command"',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: '1rem',
  '@media (min-width: 56rem)': {
    gridTemplateColumns: 'minmax(17rem, 1fr) minmax(0, 2.2fr)',
    gridTemplateRows: 'auto 1fr',
    gridTemplateAreas: '"options preview" "command preview"',
  },
})
const optionsPanel = css({ gridArea: 'options', gap: '1.25rem', paddingBlock: '1.25rem' })
const commandPanel = css({ gridArea: 'command', gap: '0.75rem', paddingBlock: '1.25rem' })
const inset = css({ paddingInline: '1.25rem' })
const sectionTitle = css({ fontSize: '0.9375rem', fontWeight: 600 })
const controls = css({ display: 'grid', gap: '1.125rem' })
const groupLabel = css({ marginBlockEnd: '0.5rem', fontSize: '0.8125rem', fontWeight: 500 })
const optionList = css({ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' })
const option = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '0.375rem',
  padding: '0.375rem 0.625rem',
  minHeight: '2rem',
  borderWidth: '1px',
  borderRadius: 'calc(var(--radius) - 2px)',
  cursor: 'pointer',
  fontSize: '0.8125rem',
  lineHeight: 1.25,
  '&:hover, &:has(input:checked)': { backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' },
  '&:has(input:checked)': { borderColor: 'var(--foreground)' },
  '&:has(input:focus-visible)': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
})
const swatchStyle = css({ width: '0.625rem', height: '0.625rem', borderRadius: '50%' })
const commandHeader = css({ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' })
const commandContent = css({ display: 'grid', gap: '0.75rem' })
const commandStyles = css({
  backgroundColor: 'var(--muted)',
  borderRadius: 'calc(var(--radius) - 2px)',
  padding: '0.625rem 0.75rem',
  fontSize: '0.8125rem',
  lineHeight: 1.6,
  overflowWrap: 'anywhere',
})
const repoLink = css({ textDecoration: 'underline', textUnderlineOffset: '3px' })
const previewPanel = css({
  gridArea: 'preview',
  display: 'grid',
  gridTemplateRows: 'auto 1fr',
  minWidth: 0,
  overflow: 'hidden',
  borderRadius: 'calc(var(--radius) + 4px)',
  borderWidth: '1px',
  backgroundColor: 'var(--card)',
})
const previewBar = css({
  display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.25rem 1rem',
  borderBottomWidth: '1px', padding: '0.75rem 1rem',
})
const mutedSmall = css({ color: 'var(--muted-foreground)', fontSize: '0.75rem' })
const themeScope = css({ display: 'grid' })
const canvas = css({
  display: 'grid',
  alignItems: 'center',
  minHeight: '24rem',
  padding: 'clamp(1rem, 4vw, 3rem)',
  backgroundColor: 'var(--background)',
  color: 'var(--foreground)',
  fontFamily: 'var(--font-sans)',
})
const previewLayout = css({
  display: 'grid', alignItems: 'center', gap: '1.5rem', width: '100%', maxWidth: '24rem', marginInline: 'auto',
  '@media (min-width: 72rem)': { gridTemplateColumns: 'minmax(0, 0.8fr) minmax(0, 1.2fr)', gap: '2rem', maxWidth: 'none' },
})
const previewIntro = css({ display: 'grid', gap: '0.5rem' })
const previewTitle = css({ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', fontWeight: 650, lineHeight: 1.12, letterSpacing: '-0.045em' })
const previewCopy = css({ color: 'var(--muted-foreground)', fontSize: '0.875rem', lineHeight: 1.5 })
const starterCard = css({ gap: '1rem', paddingBlock: '1.25rem' })
const squareCard = css({ borderRadius: 0 })
const previewForm = css({ display: 'grid', gap: '0.625rem', '& [data-slot="button"]': { justifySelf: 'start' } })
const result = css({
  display: 'grid', gap: '0.25rem', marginBlockStart: '1rem', padding: '0.75rem', backgroundColor: 'var(--accent)',
  color: 'var(--accent-foreground)', borderRadius: 'var(--radius)', fontSize: '0.875rem', overflowWrap: 'anywhere',
})

function ThemeOptions(handle: Handle<{
  label: string
  name: string
  value: string
  choices: Array<{ value: string; label: string; swatch?: string }>
  onChange: (value: string) => void
}>) {
  return () => {
    const { label, name, value, choices, onChange } = handle.props
    return (
      <fieldset>
        <legend mix={groupLabel}>{label}</legend>
        <div mix={optionList}>
          {choices.map((choice) => (
            <label key={choice.value} mix={option}>
              <input name={name} type="radio" value={choice.value} checked={choice.value === value} mix={[
                srOnly, on('change', () => onChange(choice.value)),
              ]} />
              {choice.swatch ? <span aria-hidden="true" mix={swatchStyle} style={{ backgroundColor: choice.swatch }} /> : null}
              {choice.label}
            </label>
          ))}
        </div>
      </fieldset>
    )
  }
}

export const CreateTheme = clientEntry(import.meta.url, function CreateTheme(handle: Handle<{ catalog: ThemeCatalog }>) {
  let { defaults } = handle.props.catalog
  let selected = { ...defaults }
  let previewName = 'Acme Studio'
  let copyResult: 'copied' | 'failed' | undefined

  function select(key: keyof typeof selected, value: string) {
    selected[key] = value
    copyResult = undefined
    handle.update()
  }

  return () => {
    const { preset, radius, font } = selected
    const { palettes, radii, fonts, monoStack } = handle.props.catalog
    const { light, dark } = palettes[preset]
    const theme = css({
      '--radius': radii[radius],
      '--font-sans': fonts[font],
      '--font-mono': monoStack,
      ':root:not(.dark) &': light,
      '.dark &': dark,
    })
    const command = `pnpm cli create ../my-app --preset ${preset} --radius ${radius} --font ${font}`

    return (
      <div mix={workspace}>
        <Card mix={optionsPanel}>
          <CardHeader mix={inset}>
            <h2 mix={sectionTitle}>Theme settings</h2>
            <CardDescription>Choose how your starter looks.</CardDescription>
          </CardHeader>
          <CardContent mix={[inset, controls]}>
            <ThemeOptions label="Palette" name="create-preset" value={preset} onChange={(value) => select('preset', value)}
              choices={Object.entries(palettes).map(([value, palette]) => ({
                value, label: value[0].toUpperCase() + value.slice(1), swatch: palette.light['--primary'],
              }))} />
            <ThemeOptions label="Corner radius" name="create-radius" value={radius} onChange={(value) => select('radius', value)}
              choices={Object.keys(radii).map((value) => ({ value, label: value === 'none' ? 'None' : value.toUpperCase() }))} />
            <ThemeOptions label="Typeface" name="create-font" value={font} onChange={(value) => select('font', value)}
              choices={Object.keys(fonts).map((value) => ({ value, label: value === 'mono' ? 'Monospace' : 'Sans serif' }))} />
          </CardContent>
        </Card>

        <section aria-label="Starter preview" mix={previewPanel}>
          <div mix={previewBar}>
            <h2 mix={sectionTitle}>Live preview</h2>
            <span mix={mutedSmall}>Follows the site’s light or dark mode</span>
          </div>
          <div data-theme-root="" mix={themeScope}>
            <div mix={[canvas, theme]} data-slot="create-preview">
              <div mix={previewLayout}>
                <div mix={previewIntro}>
                  <p mix={mutedSmall}>SHADCN-REMIX STARTER</p>
                  <h3 mix={previewTitle}>Make it yours.</h3>
                  <p mix={previewCopy}>Local components and a theme you can edit. Built with Remix and native CSS.</p>
                </div>
                <Card mix={[starterCard, radius === 'none' ? squareCard : undefined]}>
                  <CardHeader mix={inset}>
                    <h4 mix={sectionTitle}>Project preview</h4>
                    <CardDescription>Try your preset with a project name.</CardDescription>
                  </CardHeader>
                  <CardContent mix={inset}>
                    <form mix={[previewForm, on('submit', (event) => {
                      event.preventDefault()
                      previewName = String(new FormData(event.currentTarget).get('project') ?? '').trim() || 'Untitled project'
                      handle.update()
                    })]}>
                      <Label htmlFor="create-preview-name">Project name</Label>
                      <Input id="create-preview-name" name="project" defaultValue={previewName} maxLength={60} />
                      <Button type="submit">Update preview <ArrowRightIcon /></Button>
                    </form>
                    <div role="status" mix={result}>
                      <span mix={mutedSmall}>Preview name</span>
                      <strong>{previewName}</strong>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        <Card mix={commandPanel}>
          <CardContent mix={[inset, commandContent]}>
            <div mix={commandHeader}>
              <h2 mix={sectionTitle}>Create command</h2>
              <Button variant="secondary" size="sm" mix={on('click', async () => {
                const ok = await copyText(command)
                if (selected.preset !== preset || selected.radius !== radius || selected.font !== font) return
                copyResult = ok ? 'copied' : 'failed'
                handle.update()
              })}>
                {copyResult === 'copied' ? <><CheckIcon /> Copied</> : <><CopyIcon /> Copy command</>}
              </Button>
            </div>
            <code mix={commandStyles}>{command}</code>
            <CardDescription>
              Run from a <a href={LINK.GITHUB} mix={repoLink}>checkout of shadcn-remix</a> after <code>pnpm install</code>.
              Requires Node.js 24.3 or newer.
            </CardDescription>
            <span role="status" mix={copyResult === 'failed' ? mutedSmall : srOnly}>
              {copyResult === 'copied' ? 'Command copied to clipboard.' : copyResult === 'failed' ? 'Clipboard unavailable. Select the command to copy it manually.' : ''}
            </span>
          </CardContent>
        </Card>
      </div>
    )
  }
})
