import { clientEntry, css, on, type Handle } from 'remix/component'

import { routes } from '../../routes.ts'
import { buttonVariants } from '../button.tsx'
import { ArrowUpRightIcon, CheckIcon, Loader2Icon, XIcon } from '../icons.tsx'
import { Input } from '../input.tsx'
import { GithubIcon, ShadcnWeeklyIcon, XIcon as XBrandIcon } from './brand-icons.tsx'
import { LINK, withUtm } from './constants.ts'
import { transitionColors } from './styles.ts'

const PROMPT_DELAY_MS = 15_000
const DISMISS_MS = 7 * 24 * 60 * 60 * 1000
const DISMISSED_KEY = 'shadcn-remix:subscribe-prompt-dismissed'
const SOURCE = 'shadcn-remix'

type Status = 'idle' | 'loading' | 'success' | 'error'

function wasRecentlyDismissed(): boolean {
  try {
    let at = Number(localStorage.getItem(DISMISSED_KEY))
    return at > 0 && Date.now() - at < DISMISS_MS
  } catch {
    return false
  }
}

function rememberDismissal() {
  try {
    localStorage.setItem(DISMISSED_KEY, String(Date.now()))
  } catch {
    // Storage can be unavailable; the prompt still closes for this visit.
  }
}

const promptStyles = css({
  position: 'fixed',
  insetInline: 'auto 1rem',
  bottom: '1rem',
  zIndex: '50',
  margin: 0,
  width: 'calc(100vw - 2rem)',
  maxHeight: 'calc(100dvh - 2rem)',
  overflowY: 'auto',
  flexDirection: 'column',
  gap: '0.75rem',
  padding: '1rem',
  borderRadius: '1rem',
  border: '1px solid var(--border)',
  backgroundColor: 'var(--popover)',
  color: 'var(--popover-foreground)',
  boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  animation: 'enter 300ms cubic-bezier(0.16, 1, 0.3, 1)',
  '--tw-enter-opacity': 0,
  '--tw-enter-translate-y': '1.5rem',
  '--tw-enter-scale': 0.98,
  '&[open]': { display: 'flex' },
  '@media (min-width: 40rem)': { right: '1.5rem', bottom: '1.5rem', width: '22rem' },
  '@media (prefers-reduced-motion: reduce)': { '--tw-enter-translate-y': 0, '--tw-enter-scale': 1 },
  '@media print': { display: 'none' },
})

const headerStyles = css({ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' })

const brandStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  fontSize: '1.125rem',
  fontWeight: 600,
  letterSpacing: '-0.025em',
})

const closeStyles = css({ marginTop: '-0.25rem', marginRight: '-0.25rem', borderRadius: '9999px' })

const titleStyles = css({ margin: 0, fontSize: '15px', fontWeight: 600, letterSpacing: '-0.025em' })

const mutedTextStyles = css({ margin: 0, fontSize: '0.875rem', color: 'var(--muted-foreground)' })

const issueLinkStyles = css({
  ...transitionColors,
  display: 'inline-flex',
  width: 'fit-content',
  alignItems: 'center',
  gap: '0.25rem',
  fontSize: '0.75rem',
  fontWeight: 500,
  color: 'var(--muted-foreground)',
  textDecoration: 'none',
  '&:hover': { color: 'var(--foreground)' },
})

const fieldStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: '0.25rem',
  padding: '0.25rem',
  borderRadius: 'calc(var(--radius) - 2px)',
  border: '1px solid var(--input)',
  backgroundColor: 'var(--background)',
  '&:focus-within': { borderColor: 'var(--ring)' },
})

const fieldInputStyles = css({
  height: '2rem',
  border: 0,
  backgroundColor: 'transparent',
  boxShadow: 'none',
  '&:focus-visible': { '--tw-ring-shadow': '0 0 #0000' },
  '.dark &': { backgroundColor: 'transparent' },
})

const successStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem',
  padding: '0.75rem',
  borderRadius: 'calc(var(--radius) - 2px)',
  backgroundColor: 'color-mix(in oklab, var(--muted) 60%, transparent)',
})

const successTitleStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: '0.375rem',
  margin: 0,
  fontSize: '0.875rem',
  fontWeight: 500,
})

const errorStyles = css({ margin: 0, fontSize: '0.75rem', color: 'var(--destructive)' })

const spinStyles = css({ animation: 'spin 1s linear infinite' })

const actionsStyles = css({ display: 'flex', gap: '0.5rem' })

const actionStyles = css({ flex: '1', justifyContent: 'center' })

/**
 * Site-wide, non-modal prompt for Shadcn Weekly. It slides in after a short delay; only the close
 * button or Escape dismisses it, which hides it for a week. Subscribing posts to `/api/subscribe`,
 * which forwards to the central Shadcn Weekly API.
 */
export const SubscribePrompt = clientEntry(import.meta.url, function SubscribePrompt(handle: Handle) {
  let open = false
  let email = ''
  let website = ''
  let status: Status = 'idle'
  let message = ''

  function dismiss() {
    rememberDismissal()
    open = false
    void handle.update()
  }

  async function subscribe() {
    let value = email.trim()
    if (!value) {
      status = 'error'
      message = 'Enter your email address.'
      void handle.update()
      return
    }

    status = 'loading'
    message = ''
    void handle.update()

    try {
      let response = await fetch(routes.subscribe.href(), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: value, page: location.pathname, source: SOURCE, website }),
      })
      let result = (await response.json().catch(() => null)) as { message?: string } | null
      message = result?.message ?? 'Something went wrong. Please try again.'
      status = response.ok ? 'success' : 'error'
    } catch {
      status = 'error'
      message = 'Network error. Please try again.'
    }

    if (status === 'success') {
      email = ''
      rememberDismissal()
    }
    void handle.update()
  }

  handle.queueTask(() => {
    if (wasRecentlyDismissed()) return

    // Recheck at open time: another tab may have dismissed the prompt while this timer was pending.
    let timer = window.setTimeout(() => {
      if (wasRecentlyDismissed()) return
      open = true
      void handle.update()
    }, PROMPT_DELAY_MS)
    handle.signal.addEventListener('abort', () => clearTimeout(timer))

    window.addEventListener(
      'keydown',
      (event) => {
        if (open && event.key === 'Escape') dismiss()
      },
      { signal: handle.signal },
    )
    window.addEventListener(
      'storage',
      (event) => {
        if (open && event.key === DISMISSED_KEY && wasRecentlyDismissed()) {
          open = false
          void handle.update()
        }
      },
      { signal: handle.signal },
    )
  })

  return () => {
    if (!open) return null

    return (
      <dialog
        open
        aria-labelledby="subscribe-prompt-title"
        aria-describedby="subscribe-prompt-description"
        mix={promptStyles}
      >
        <div mix={headerStyles}>
          <span mix={brandStyles}>
            <ShadcnWeeklyIcon width="36" height="36" />
            Shadcn Weekly
          </span>
          <button
            type="button"
            aria-label="Dismiss"
            data-sound="click"
            mix={[buttonVariants({ variant: 'ghost', size: 'icon-sm' }), closeStyles, on('click', dismiss)]}
          >
            <XIcon size={16} />
          </button>
        </div>

        <div mix={css({ display: 'flex', flexDirection: 'column', gap: '0.25rem' })}>
          <h2 id="subscribe-prompt-title" mix={titleStyles}>
            The best of shadcn, every Monday
          </h2>
          <p id="subscribe-prompt-description" mix={mutedTextStyles}>
            News, tutorials, projects, and tools from the ecosystem. Free, every Monday, no spam.
          </p>
        </div>

        <a href={withUtm(LINK.SHADCN_WEEKLY_LATEST_ISSUE)} target="_blank" rel="noreferrer" mix={issueLinkStyles}>
          Read the latest issue
          <ArrowUpRightIcon size={12} />
        </a>

        {status === 'success' ? (
          <output mix={successStyles}>
            <p mix={successTitleStyles}>
              <CheckIcon size={16} />
              Check your inbox
            </p>
            <p mix={mutedTextStyles}>{message}</p>
          </output>
        ) : (
          <form
            mix={[
              css({ display: 'flex', flexDirection: 'column', gap: '0.5rem' }),
              on('submit', (event) => {
                event.preventDefault()
                void subscribe()
              }),
            ]}
          >
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              hidden
              value={website}
              mix={on('input', (event) => {
                website = event.currentTarget.value
                void handle.update()
              })}
            />
            <div mix={fieldStyles}>
              <Input
                type="email"
                name="email"
                required
                maxLength={254}
                autoComplete="email"
                inputMode="email"
                placeholder="you@example.com"
                aria-label="Email address"
                aria-invalid={status === 'error' ? 'true' : undefined}
                disabled={status === 'loading'}
                value={email}
                mix={[
                  fieldInputStyles,
                  on('input', (event) => {
                    email = event.currentTarget.value
                    if (status === 'error') {
                      status = 'idle'
                      message = ''
                    }
                    // `value` is controlled: re-render so the runtime keeps what was typed.
                    void handle.update()
                  }),
                ]}
              />
              <button
                type="submit"
                data-sound="click"
                disabled={status === 'loading'}
                mix={[buttonVariants({ size: 'sm' }), css({ flexShrink: 0 })]}
              >
                {status === 'loading' ? (
                  <>
                    <Loader2Icon size={16} mix={spinStyles} />
                    Joining
                  </>
                ) : (
                  'Subscribe'
                )}
              </button>
            </div>
            {status === 'error' && message ? (
              <p role="alert" mix={errorStyles}>
                {message}
              </p>
            ) : null}
          </form>
        )}

        <div mix={actionsStyles}>
          <a
            href={withUtm(LINK.X_SHADCN_LABS)}
            target="_blank"
            rel="noreferrer"
            aria-label="Follow Shadcn Labs on X"
            data-sound="click"
            mix={[buttonVariants({ variant: 'outline', size: 'sm' }), actionStyles]}
          >
            <XBrandIcon width="14" height="14" />
            Follow
          </a>
          <a
            href={withUtm(LINK.GITHUB)}
            target="_blank"
            rel="noreferrer"
            aria-label="Star shadcn-remix on GitHub"
            data-sound="success"
            mix={[buttonVariants({ variant: 'outline', size: 'sm' }), actionStyles]}
          >
            <GithubIcon width="14" height="14" />
            Star
          </a>
        </div>
      </dialog>
    )
  }
})
