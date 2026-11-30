#!/usr/bin/env node
import { spawn } from 'node:child_process'
import { mkdir, rm, writeFile } from 'node:fs/promises'
import { basename, join, resolve } from 'node:path'
import { parseArgs } from 'node:util'

import { DEFAULT_THEME, FONTS, PRESETS, RADII, renderTheme } from './src/presets.mjs'
import { loadStarterFiles } from './src/registry.mjs'
import { scaffoldStarter } from './src/starter.mjs'

const defaultRegistry = 'https://www.shadcn-remix.com/r/'
const managers = ['npm', 'pnpm']

const help = `Usage: shadcn-remix create <directory> [options]

Create a Remix 3 app with Button, Input, Label, Card, and a native CSS theme.

  --preset <name>         ${PRESETS.join(', ')} (default: ${DEFAULT_THEME.preset})
  --radius <size>         ${RADII.join(', ')} (default: ${DEFAULT_THEME.radius})
  --font <family>         ${FONTS.join(', ')} (default: ${DEFAULT_THEME.font})
  --package-manager <pm>  npm or pnpm (default: caller's manager, otherwise npm)
  --no-install            Write the project without installing dependencies
  --registry <url>        Registry directory URL (default: ${defaultRegistry})
  -h, --help              Show this help
`

async function main(args) {
  const { values, positionals } = parseArgs({
    args,
    allowPositionals: true,
    options: {
      help: { type: 'boolean', short: 'h' },
      preset: { type: 'string', default: DEFAULT_THEME.preset },
      radius: { type: 'string', default: DEFAULT_THEME.radius },
      font: { type: 'string', default: DEFAULT_THEME.font },
      'package-manager': {
        type: 'string',
        default: process.env.npm_config_user_agent?.startsWith('pnpm/') ? 'pnpm' : 'npm',
      },
      'no-install': { type: 'boolean' },
      registry: { type: 'string', default: defaultRegistry },
    },
  })
  if (values.help || positionals.length === 0 && args.length === 0) {
    console.log(help.trimEnd())
    return
  }
  if (positionals[0] !== 'create' || positionals.length !== 2) {
    throw new Error('Expected `shadcn-remix create <directory>`. See --help.')
  }

  const [major, minor] = process.versions.node.split('.').map(Number)
  if (major < 24 || major === 24 && minor < 3) throw new Error('Node.js 24.3 or later is required.')

  const preset = choice('preset', values.preset, PRESETS)
  const radius = choice('radius', values.radius, RADII)
  const font = choice('font', values.font, FONTS)
  const manager = choice('package-manager', values['package-manager'], managers)
  const registry = registryUrl(values.registry)
  const directory = resolve(positionals[1])
  const appName = basename(directory)
  if (!/^[a-z0-9][a-z0-9._-]{0,213}$/.test(appName)) {
    throw new Error('Use a project directory name containing lowercase letters, digits, dots, underscores, or hyphens.')
  }

  try {
    await mkdir(directory)
  } catch (error) {
    if (error.code === 'EEXIST') throw new Error(`Destination already exists: ${directory}`)
    throw error
  }
  try {
    const files = await loadStarterFiles(registry)
    await scaffoldStarter(directory, appName)
    const ui = join(directory, 'app', 'ui')
    await mkdir(ui)
    files.set('theme.css', renderTheme({ preset, radius, font }))
    await Promise.allSettled([
      ...Array.from(files, ([file, content]) => writeFile(join(ui, file), content, { flag: 'wx' })),
      writeFile(join(directory, 'components.json'), shadcnConfig(registry), { flag: 'wx' }),
    ]).then((results) => {
      const failure = results.find((result) => result.status === 'rejected')
      if (failure) throw failure.reason
    })
  } catch (error) {
    await rm(directory, { recursive: true, force: true })
    throw error
  }

  const installCommand = manager === 'pnpm' ? 'pnpm install --ignore-workspace' : 'npm install --workspaces=false'
  if (!values['no-install']) {
    try {
      await installDependencies(manager, directory)
    } catch (error) {
      throw new Error(`Project files were kept in ${directory}. Run \`${installCommand}\` there to retry. ${error.message}`)
    }
  }

  console.log(`\nCreated ${appName} with the ${preset} preset.\n`)
  console.log(`  cd ${JSON.stringify(directory)}`)
  if (values['no-install']) console.log(`  ${installCommand}`)
  console.log(`  ${manager === 'npm' ? 'npm run' : 'pnpm'} dev`)
}

function choice(flag, value, choices) {
  if (!choices.includes(value)) throw new Error(`Invalid --${flag} ${JSON.stringify(value)}; choose ${choices.join(', ')}.`)
  return value
}

function registryUrl(value) {
  const url = URL.parse(value)
  const loopback = url && ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname)
  if (!url || url.protocol !== 'https:' && !(url.protocol === 'http:' && loopback) ||
      url.username || url.password || url.search || url.hash) {
    throw new Error('--registry must be an HTTPS directory URL (HTTP is allowed on localhost).')
  }
  if (!url.pathname.endsWith('/')) url.pathname += '/'
  return url
}

function shadcnConfig(registry) {
  return JSON.stringify({
    $schema: 'https://ui.shadcn.com/schema.json',
    style: 'new-york',
    rsc: false,
    tsx: true,
    iconLibrary: 'lucide',
    // Required by the shadcn config schema. These registry items have no Tailwind transforms.
    tailwind: { config: '', css: 'app/ui/globals.css', baseColor: 'neutral', cssVariables: true },
    aliases: {
      components: '#app/ui',
      ui: '#app/ui',
      utils: '#app/lib/utils',
      lib: '#app/lib',
      hooks: '#app/hooks',
    },
    registries: { '@shadcn-remix': `${registry.href}{name}.json` },
  }, null, 2) + '\n'
}

function installDependencies(manager, directory) {
  const args = ['install', manager === 'pnpm' ? '--ignore-workspace' : '--workspaces=false']
  return new Promise((resolve, reject) => {
    const child = spawn(manager, args, { cwd: directory, stdio: 'inherit', shell: process.platform === 'win32' })
    child.once('error', reject)
    child.once('exit', (code, signal) => {
      if (code === 0) resolve()
      else reject(new Error(`${manager} install failed (${signal ?? `exit ${code}`}).`))
    })
  })
}

try {
  await main(process.argv.slice(2))
} catch (error) {
  console.error(`shadcn-remix: ${error.message}`)
  process.exitCode = 1
}
