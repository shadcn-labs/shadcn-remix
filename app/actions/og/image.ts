import * as fs from 'node:fs/promises'

import { Resvg } from '@resvg/resvg-js'
import satori from 'satori'

import { REMIX_COLORS } from '../../ui/site/brand-icons.tsx'

// Open Graph images in the shadcn-cssinjs layout (`apps/www/app/og/route.tsx`): black canvas,
// dashed and solid guide lines, the title over the description, the mark in the corner.

const WIDTH = 1200
const HEIGHT = 630
const STONE_700 = '#44403c'
const STONE_400 = '#a8a29e'

const fonts = loadFonts()

async function loadFonts() {
  // Satori reads WOFF2 directly; use the static weights so the 500/600 distinction survives.
  let [medium, semibold] = await Promise.all([
    fs.readFile(new URL('../../../node_modules/goeist/assets/goeist-sans/Goeist-Medium.woff2', import.meta.url)),
    fs.readFile(new URL('../../../node_modules/goeist/assets/goeist-sans/Goeist-SemiBold.woff2', import.meta.url)),
  ])
  return [
    { name: 'Goeist', data: medium, weight: 500 as const, style: 'normal' as const },
    { name: 'Goeist', data: semibold, weight: 600 as const, style: 'normal' as const },
  ]
}

const stops = REMIX_COLORS.map(
  (color, index) => `<stop offset="${index / (REMIX_COLORS.length - 1)}" stop-color="${color}"/>`,
).join('')
const LOGO_SRC = `data:image/svg+xml;base64,${Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"><defs><linearGradient id="g" x1="3" y1="21" x2="21" y2="3" gradientUnits="userSpaceOnUse">${stops}</linearGradient></defs><path d="M21 12.43 12.43 21m6.86-18L3 19.29" stroke="url(#g)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
).toString('base64')}`

/** Satori's element shape: `{ type, props: { style, children } }`, like a React element. */
interface Node {
  type: string
  props: Record<string, unknown> & { style?: Record<string, unknown>; children?: unknown }
}

function h(type: string, props: Node['props'] = {}): Node {
  return { type, props }
}

const rule = (style: Record<string, unknown>) =>
  h('div', { style: { display: 'flex', position: 'absolute', borderColor: STONE_700, borderWidth: 0, ...style } })

function card(title: string, description: string): Node {
  return h('div', {
    style: {
      display: 'flex',
      width: '100%',
      height: '100%',
      backgroundColor: 'black',
      color: 'white',
      fontFamily: 'Goeist',
    },
    children: [
      rule({ top: 0, bottom: 0, left: 64, width: 1, borderLeftWidth: 1, borderStyle: 'dashed' }),
      rule({ top: 0, bottom: 0, right: 64, width: 1, borderLeftWidth: 1, borderStyle: 'dashed' }),
      rule({ left: 0, right: 0, top: 64, height: 1, backgroundColor: STONE_700 }),
      rule({ left: 0, right: 0, bottom: 64, height: 1, backgroundColor: STONE_700 }),
      h('img', { src: LOGO_SRC, width: 48, height: 48, style: { position: 'absolute', right: 96, bottom: 96 } }),
      h('div', {
        style: {
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          position: 'absolute',
          top: 128,
          bottom: 128,
          left: 128,
          width: 896,
        },
        children: [
          h('div', {
            style: {
              display: 'flex',
              flexDirection: 'column',
              flexGrow: 1,
              justifyContent: 'center',
              fontSize: title.length > 20 ? 64 : 80,
              fontWeight: 600,
              lineHeight: 1.1,
              letterSpacing: '-0.04em',
              textWrap: 'balance',
            },
            children: title,
          }),
          h('div', {
            style: {
              display: 'flex',
              flexGrow: 1,
              fontSize: 40,
              fontWeight: 500,
              lineHeight: 1.5,
              color: STONE_400,
              textWrap: 'balance',
            },
            children: description,
          }),
        ],
      }),
    ],
  })
}

const isProduction = process.env.NODE_ENV === 'production'
/** Images kept in memory; the oldest is dropped first (titles come from the query string). */
const CACHE_LIMIT = 200
const cache = new Map<string, Promise<Uint8Array<ArrayBuffer>>>()

/** Renders a 1200×630 PNG for a page title and description. Cached per text in production. */
export function renderOgImage(title: string, description: string): Promise<Uint8Array<ArrayBuffer>> {
  let key = `${title}\n${description}`
  let cached = cache.get(key)
  if (cached) return cached

  let png = renderPng(title, description)
  if (isProduction) {
    let oldest = cache.size >= CACHE_LIMIT ? cache.keys().next() : undefined
    if (oldest && !oldest.done) cache.delete(oldest.value)
    cache.set(key, png)
  }
  return png
}

async function renderPng(title: string, description: string): Promise<Uint8Array<ArrayBuffer>> {
  let loaded = await fonts
  // Satori's types expect React elements; the plain `{ type, props }` shape is what it reads.
  let svg = await satori(card(title, description) as never, { width: WIDTH, height: HEIGHT, fonts: loaded })
  return new Uint8Array(new Resvg(svg, { fitTo: { mode: 'width', value: WIDTH } }).render().asPng())
}
