import assert from 'node:assert/strict'
import { copyFile, readFile, unlink, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { runRemix } from 'remix/cli'
import remixPackage from 'remix/package.json' with { type: 'json' }

const REMIX_VERSION = '3.0.0'
const HOME_PAGE = new URL('../templates/home-page.tsx', import.meta.url)

export async function scaffoldStarter(directory, appName) {
  assert.equal(remixPackage.version, REMIX_VERSION, 'Unexpected Remix starter version')

  const exitCode = await runRemix(['new', directory, '--app-name', appName], {
    remixVersion: REMIX_VERSION,
  })
  if (exitCode !== 0) throw new Error(`remix new failed with exit code ${exitCode}`)

  const packagePath = join(directory, 'package.json')
  const manifest = JSON.parse(await readFile(packagePath, 'utf8'))
  manifest.imports = { ...manifest.imports, '#app/*': './app/*' }
  // The official CLI emits a caret range and honors REMIX_VERSION; this starter pins its version.
  manifest.dependencies.remix = REMIX_VERSION
  manifest.dependencies['@remix-run/ui'] = '0.12.1'
  await writeFile(packagePath, JSON.stringify(manifest, null, 2) + '\n')

  // Remix runs TypeScript from source; Node package imports keep their explicit extensions.
  await patchStarter(directory, 'tsconfig.json', [
    ['    "rewriteRelativeImportExtensions": true,\n', ''],
  ])

  await patchStarter(directory, 'app/assets.ts', [
    [
      "allowFiles: ['app/routes.ts', 'app/**/public/**'],",
      "allowFiles: ['app/routes.ts', 'app/**/public/**', 'app/ui/**'],",
    ],
    ["allowPackages: ['remix'],", "allowPackages: ['remix', '@remix-run/ui'],"],
    [
      'export const scriptEntry = await assets.getScriptEntry(entry)',
      `export const scriptEntry = await assets.getScriptEntry(entry)
export const globalStylesHref = await assets.getHref('app/ui/globals.css')
export const themeStylesHref = await assets.getHref('app/ui/theme.css')`,
    ],
  ])

  await patchStarter(directory, 'app/actions/document.tsx', [
    ["import { css } from 'remix/component'", "import { css, unsafeHTML } from 'remix/component'"],
    [
      "import { scriptEntry } from '../assets.ts'",
      `import { globalStylesHref, scriptEntry, themeStylesHref } from '../assets.ts'

const themeScript = \`(() => {
  const media = matchMedia('(prefers-color-scheme: dark)')
  function syncTheme() {
    document.documentElement.classList.toggle('dark', media.matches)
  }
  syncTheme()
  media.addEventListener('change', syncTheme)
})()
\``,
    ],
    [
      '          {head}',
      `          <script innerHTML={unsafeHTML(themeScript)} />
          <link rel="stylesheet" href={globalStylesHref} />
          <link rel="stylesheet" href={themeStylesHref} />
          {head}`,
    ],
  ])

  await patchStarter(directory, 'app/actions/controller.tsx', [
    [
      '      return context.render(<HomePage />)',
      `      let project = new URL(context.request.url).searchParams.get('project')?.trim().slice(0, 60)
      return context.render(<HomePage project={project} />)`,
    ],
  ])

  await copyFile(HOME_PAGE, join(directory, 'app/actions/home-page.tsx'))
  await unlink(join(directory, 'app/actions/public/prompt-button.tsx'))

  await patchStarter(directory, 'README.md', [
    [
      '- `app/actions/public/` contains the browser runtime entry and interactive prompt button.',
      '- `app/actions/public/` contains the browser runtime entry.\n- `app/ui/` contains your local UI components, `globals.css`, and the preset tokens in `theme.css`. Import them with `#app/*` (for example, `#app/ui/button.tsx`).',
    ],
    [
      '- Move shared UI into `app/ui/` once more than one route needs it.',
      '- Keep shared UI in `app/ui/`; edit `app/ui/theme.css` to change the light and dark tokens.',
    ],
  ])
  await patchStarter(directory, 'AGENTS.md', [
    [
      '- `app/actions/public/` contains the browser runtime entry and interactive prompt button',
      '- `app/actions/public/` contains the browser runtime entry\n- `app/ui/` contains local components and CSS. Use `#app/*` to import from `app/`. Edit `app/ui/theme.css` to change the preset.',
    ],
    [
      'add directories like `app/data/`, `app/middleware/`, `app/ui/`, and `test/`',
      'add directories like `app/data/`, `app/middleware/`, and `test/`',
    ],
  ])
}

async function patchStarter(directory, file, replacements) {
  const path = join(directory, file)
  let source = await readFile(path, 'utf8')
  for (const [from, to] of replacements) {
    const firstMatch = source.indexOf(from)
    if (firstMatch === -1 || firstMatch !== source.lastIndexOf(from)) {
      throw new Error(`Unexpected Remix ${REMIX_VERSION} starter in ${file}: expected one match for ${JSON.stringify(from)}`)
    }
    source = source.replace(from, () => to)
  }
  await writeFile(path, source)
}
