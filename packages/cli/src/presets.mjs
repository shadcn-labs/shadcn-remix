import catalog from './presets.json' with { type: 'json' }

const { defaults, palettes, radii, fonts, monoStack } = catalog
export const DEFAULT_THEME = defaults

function declarations(tokens) {
  return Object.entries(tokens)
    .map(([name, value]) => `  ${name}: ${value};`)
    .join('\n')
}

export const PRESETS = Object.keys(palettes)
export const RADII = Object.keys(radii)
export const FONTS = Object.keys(fonts)

export function renderTheme({ preset, radius, font }) {
  const { light, dark } = palettes[preset]
  const squareCard = radius === 'none' ? `
/* The registry card adds 4px to the radius token. */
:where([data-slot="card"]) {
  border-radius: 0;
}
` : ''

  const root = declarations({
    '--radius': radii[radius],
    '--font-sans': fonts[font],
    '--font-mono': monoStack,
    ...light,
  })

  return `/* This theme is yours. Edit these tokens to customize your app. */
:root {
${root}
}

.dark {
${declarations(dark)}
}
${squareCard}`
}
