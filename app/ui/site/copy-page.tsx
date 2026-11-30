import { clientEntry, css, on, type Handle } from 'remix/component'

import { buttonVariants } from '../button.tsx'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../dropdown-menu.tsx'
import { CheckIcon, ChevronDownIcon, CopyIcon } from '../icons.tsx'
import { ChatGptIcon, ClaudeIcon, CursorIcon, GeminiIcon, GrokIcon, PerplexityIcon, V0Icon } from './brand-icons.tsx'
import { SITE } from './constants.ts'
import { copyText } from './copy-button.tsx'
import { playFeedback } from './feedback.ts'

const groupStyles = css({
  position: 'relative',
  display: 'flex',
  borderRadius: 'var(--radius)',
  backgroundColor: 'var(--secondary)',
  '& > button:focus-visible': { position: 'relative', zIndex: 10 },
})

const copyStyles = css({
  '--tw-shadow': '0 0 #0000',
  '@media (min-width: 48rem)': { height: '1.75rem', fontSize: '0.8rem' },
})

const menuTriggerStyles = css({
  marginLeft: '-0.125rem',
  width: '2rem',
  height: '2rem',
  '@media (min-width: 48rem)': { width: '1.75rem', height: '1.75rem', fontSize: '0.8rem' },
})

const separatorStyles = css({
  position: 'absolute',
  top: '0.25rem',
  right: '2rem',
  zIndex: 0,
  height: '1.5rem',
  width: '1px',
  backgroundColor: 'color-mix(in oklab, var(--foreground) 5%, transparent)',
  '@media (min-width: 40rem)': { right: '1.75rem', height: '1.25rem' },
})

const menuStyles = css({
  borderRadius: 'var(--radius) !important',
  boxShadow: 'none !important',
  animation: 'none !important',
})

const prompt = (url: string) =>
  `I'm looking at this ${SITE.NAME} documentation: ${url}.\nHelp me understand how to use it. Be ready to explain concepts, give examples, or help debug based on it.\n`

const TARGETS = [
  { label: 'Open in v0', Icon: V0Icon, href: (url: string) => `https://v0.dev?q=${encodeURIComponent(prompt(url))}` },
  {
    label: 'Open in Cursor',
    Icon: CursorIcon,
    href: (url: string) => `https://cursor.com/link/prompt?text=${encodeURIComponent(prompt(url))}`,
  },
  {
    label: 'Open in ChatGPT',
    Icon: ChatGptIcon,
    href: (url: string) => `https://chatgpt.com?q=${encodeURIComponent(prompt(url))}`,
  },
  {
    label: 'Open in Claude',
    Icon: ClaudeIcon,
    href: (url: string) => `https://claude.ai/new?q=${encodeURIComponent(prompt(url))}`,
  },
  {
    label: 'Open in Perplexity',
    Icon: PerplexityIcon,
    href: (url: string) => `https://perplexity.ai?q=${encodeURIComponent(prompt(url))}`,
  },
  {
    label: 'Open in Gemini',
    Icon: GeminiIcon,
    href: (url: string) => `https://gemini.google.com/app?q=${encodeURIComponent(prompt(url))}`,
  },
  {
    label: 'Open in Grok',
    Icon: GrokIcon,
    href: (url: string) => `https://grok.com?q=${encodeURIComponent(prompt(url))}`,
  },
]

/** pdfcn's split "Copy Page" button: copies the page as Markdown, or opens it in an AI tool. */
export const CopyPage = clientEntry(
  import.meta.url,
  function CopyPage(handle: Handle<{ markdown: string; url: string }>) {
    let copied = false
    let timer = 0
    handle.signal.addEventListener('abort', () => clearTimeout(timer))

    return () => (
      <div mix={groupStyles}>
        <button
          type="button"
          data-slot="button"
          data-sound="copy"
          mix={[
            buttonVariants({ variant: 'secondary', size: 'sm' }),
            copyStyles,
            on('click', async () => {
              if (!(await copyText(handle.props.markdown))) return
              copied = true
              void handle.update()
              clearTimeout(timer)
              timer = window.setTimeout(() => {
                copied = false
                void handle.update()
              }, 2000)
            }),
          ]}
        >
          {copied ? <CheckIcon /> : <CopyIcon />}
          Copy Page
        </button>
        <DropdownMenu onOpenChange={(open) => playFeedback(open ? 'dropdownOpen' : 'dropdownClose', { haptic: false })}>
          <DropdownMenuTrigger
            aria-label="More page actions"
            mix={[buttonVariants({ variant: 'secondary', size: 'sm' }), menuTriggerStyles]}
          >
            <ChevronDownIcon />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" mix={menuStyles}>
            {TARGETS.map(({ label, Icon, href }) => (
              <DropdownMenuItem
                onSelect={() => {
                  playFeedback('click')
                  window.open(href(handle.props.url), '_blank', 'noopener')
                }}
              >
                <Icon />
                {label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <div aria-hidden="true" mix={separatorStyles} />
      </div>
    )
  },
)
