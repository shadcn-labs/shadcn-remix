import { clientEntry, css, on, ref, type Handle } from 'remix/component'

import { routes } from '../../routes.ts'
import { buttonVariants } from '../button.tsx'
import { ArrowLeftIcon, CheckIcon, ChevronRightIcon, Loader2Icon, XIcon } from '../icons.tsx'
import { Input } from '../input.tsx'
import { GithubIcon, LogoMark, ShadcnWeeklyIcon, XIcon as XBrandIcon } from './brand-icons.tsx'
import { LINK, SITE, withUtm } from './constants.ts'
import { transitionColors } from './styles.ts'

const PROMPT_DELAY_MS = 15_000
const DISMISS_MS = 7 * 24 * 60 * 60 * 1000
const DISMISSED_KEY = 'shadcn-remix:subscribe-prompt-dismissed'
const SOURCE = 'shadcn-remix'

type Status = 'idle' | 'loading' | 'success' | 'error'
type View = 'main' | 'weekly'
/** Views slide in the direction of travel; the first open shows the main view without a slide. */
type ViewMode = 'forward' | 'back' | 'instant'

function wasRecentlyDismissed(): boolean {
  try {
    let at = Number(localStorage.getItem(DISMISSED_KEY))
    return at > 0 && at <= Date.now() && Date.now() - at < DISMISS_MS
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

/** Shadcn Weekly's brand blue, from its app icon. */
const weeklyCta = {
  border: 0,
  backgroundImage: 'linear-gradient(to bottom, #41a4ff, #0082fb)',
  color: '#fff',
  boxShadow: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  '&:hover': { filter: 'brightness(1.1)' },
  '&:focus-visible': { outline: 'none', boxShadow: '0 0 0 3px rgb(0 130 251 / 0.4)' },
} as const

/** Strong ease-out: starts fast, so the interface answers immediately. */
const easeOut = 'cubic-bezier(0.23, 1, 0.32, 1)'

const promptStyles = css({
  position: 'fixed',
  insetInline: 'auto 1rem',
  bottom: '1rem',
  zIndex: '50',
  margin: 0,
  width: 'calc(100vw - 2rem)',
  maxHeight: 'calc(100dvh - 2rem)',
  overflowX: 'hidden',
  overflowY: 'auto',
  padding: 0,
  borderRadius: '1rem',
  border: '1px solid var(--border)',
  backgroundColor: 'var(--popover)',
  color: 'var(--popover-foreground)',
  boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  animation: 'enter 350ms cubic-bezier(0.32, 0.72, 0, 1)',
  '--tw-enter-opacity': 0,
  '--tw-enter-translate-y': '1.5rem',
  '--tw-enter-scale': 0.98,
  '&[open]': { display: 'block' },
  '@media (min-width: 40rem)': { right: '1.5rem', bottom: '1.5rem', width: '22rem' },
  '@media (prefers-reduced-motion: reduce)': { '--tw-enter-translate-y': 0, '--tw-enter-scale': 1 },
  '@media print': { display: 'none' },
})

const cornerStyles = css({
  ...transitionColors,
  position: 'absolute',
  top: '0.75rem',
  zIndex: 10,
  display: 'grid',
  placeItems: 'center',
  width: '2rem',
  height: '2rem',
  padding: 0,
  border: 0,
  borderRadius: '9999px',
  backgroundColor: 'transparent',
  color: 'var(--muted-foreground)',
  cursor: 'pointer',
  outline: 'none',
  '&:hover': { color: 'var(--foreground)', backgroundColor: 'var(--muted)' },
  '&:focus-visible': { boxShadow: '0 0 0 2px var(--ring)' },
})

const viewsStyles = css({ position: 'relative', overflow: 'hidden' })

const viewStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.75rem',
  padding: '1rem',
  '@keyframes subscribe-view-forward': {
    from: { opacity: 0, filter: 'blur(2px)', transform: 'translateX(40px)' },
  },
  '@keyframes subscribe-view-back': {
    from: { opacity: 0, filter: 'blur(2px)', transform: 'translateX(-40px)' },
  },
  '@keyframes subscribe-view-fade': { from: { opacity: 0 } },
})

/* the movement is a transform plus a 2px blur, so it runs on the compositor; reduced motion only fades */
const viewModeStyles = {
  forward: css({
    animation: `subscribe-view-forward 280ms ${easeOut}`,
    '@media (prefers-reduced-motion: reduce)': { animation: 'subscribe-view-fade 150ms ease-out' },
  }),
  back: css({
    animation: `subscribe-view-back 280ms ${easeOut}`,
    '@media (prefers-reduced-motion: reduce)': { animation: 'subscribe-view-fade 150ms ease-out' },
  }),
  instant: css({}),
}

const titleStyles = css({
  margin: 0,
  fontSize: '17px',
  fontWeight: 600,
  letterSpacing: '-0.025em',
  textWrap: 'balance',
})

const mutedTextStyles = css({
  margin: 0,
  fontSize: '0.875rem',
  color: 'var(--muted-foreground)',
  textWrap: 'pretty',
})

const stackStyles = css({ display: 'flex', flexDirection: 'column', gap: '0.25rem' })

const actionsStyles = css({ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' })

const weeklyCardStyles = css({
  ...weeklyCta,
  display: 'flex',
  width: '100%',
  alignItems: 'center',
  gap: '0.75rem',
  padding: '0.375rem 0.625rem 0.375rem 0.375rem',
  borderRadius: '0.75rem',
  textAlign: 'left',
  font: 'inherit',
  cursor: 'pointer',
  transitionProperty: 'filter, scale',
  transitionDuration: '150ms',
  transitionTimingFunction: 'ease-out',
  '&:active': { scale: '0.97' },
})

const weeklyTileStyles = css({
  display: 'grid',
  flexShrink: 0,
  placeItems: 'center',
  width: '2.5rem',
  height: '2.5rem',
  borderRadius: '0.5rem',
  backgroundColor: 'rgb(255 255 255 / 0.15)',
})

const weeklyHeaderStyles = css({
  display: 'flex',
  height: '1.5rem',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.5rem',
  fontSize: '0.875rem',
  fontWeight: 600,
  letterSpacing: '-0.025em',
})

const issueLinkStyles = css({
  fontWeight: 500,
  color: 'inherit',
  textDecoration: 'underline',
  textUnderlineOffset: '4px',
})

const successBadgeStyles = css({
  display: 'grid',
  placeItems: 'center',
  alignSelf: 'center',
  width: '3.25rem',
  height: '3.25rem',
  borderRadius: '9999px',
  backgroundColor: 'rgb(0 130 251 / 0.1)',
  color: '#0082fb',
})

const helperStyles = css({ margin: '-0.25rem 0 0', fontSize: '0.75rem', textAlign: 'center' })

const spinStyles = css({ animation: 'spin 1s linear infinite' })

/**
 * Site-wide, non-modal "Liking shadcn-remix so far?" prompt. It slides in after a short delay. The
 * main view puts the project first (star the repo, follow Shadcn Labs on X) with a Shadcn Weekly
 * card below; the card moves the whole prompt to a signup view, and back returns. Only the close
 * button or Escape on the main view dismisses it, which hides it for a week. Subscribing posts to
 * `/api/subscribe`, which forwards to the central Shadcn Weekly API.
 */
export const SubscribePrompt = clientEntry(import.meta.url, function SubscribePrompt(handle: Handle) {
  let open = false
  let view: View = 'main'
  let viewMode: ViewMode = 'instant'
  let email = ''
  let website = ''
  let status: Status = 'idle'
  let message = ''
  let weeklyCard: HTMLElement | undefined
  let dialogNode: HTMLElement | undefined
  let emailInput: HTMLInputElement | undefined
  let successTitle: HTMLElement | undefined

  /*
   * The view's first stop: the email field, or the confirmation once subscribed. The confirmation
   * replaces the form (and its focused Subscribe button), so it takes focus itself: screen readers
   * announce it and the next Tab reaches "Read the latest issue".
   */
  function focusWeekly() {
    if (status === 'success') successTitle?.focus({ preventScroll: true })
    else emailInput?.focus({ preventScroll: true })
  }

  /* After subscribing: only while the visitor is still in the prompt, not if they moved on to the page */
  function focusConfirmation() {
    let active = document.activeElement
    if (active === document.body || (successTitle?.closest('dialog')?.contains(active) ?? false)) focusWeekly()
  }

  function dismiss() {
    rememberDismissal()
    open = false
    void handle.update()
  }

  function showWeekly() {
    viewMode = 'forward'
    view = 'weekly'
    void handle.update()
    handle.queueTask(focusWeekly)
  }

  function showMain() {
    // stay on the signup while it is sending, so its confirmation is seen
    if (status === 'loading') return
    viewMode = 'back'
    view = 'main'
    if (status === 'error') {
      status = 'idle'
      message = ''
    }
    void handle.update()
    /* going back returns focus to the card that opened the signup */
    handle.queueTask(() => weeklyCard?.focus({ preventScroll: true }))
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
    if (status === 'success') handle.queueTask(focusConfirmation)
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
        // skip an Escape another overlay (a menu, a dialog) already handled
        if (!open || event.key !== 'Escape' || event.defaultPrevented) return
        // an Escape meant for a search box or a menu elsewhere leaves the prompt alone
        let active = document.activeElement
        if (active && active !== document.body && !dialogNode?.contains(active)) return
        if (view === 'weekly') showMain()
        else dismiss()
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

  function renderMain() {
    return (
      <div key="main" mix={[viewStyles, viewModeStyles[viewMode]]}>
        <LogoMark width="24" height="24" />

        <div mix={stackStyles}>
          <h2 id="subscribe-prompt-title" mix={titleStyles}>
            Liking {SITE.NAME} so far?
          </h2>
          <p id="subscribe-prompt-description" mix={mutedTextStyles}>
            Star the repo and follow Shadcn Labs on X for new components and releases.
          </p>
        </div>

        <div mix={actionsStyles}>
          <a
            href={withUtm(LINK.GITHUB)}
            target="_blank"
            rel="noreferrer"
            aria-label={`Star ${SITE.NAME} on GitHub`}
            data-sound="success"
            mix={buttonVariants()}
          >
            <GithubIcon width="16" height="16" />
            Star
          </a>
          <a
            href={withUtm(LINK.X_SHADCN_LABS)}
            target="_blank"
            rel="noreferrer"
            aria-label="Follow Shadcn Labs on X"
            data-sound="click"
            mix={buttonVariants({ variant: 'outline' })}
          >
            <XBrandIcon width="14" height="14" />
            Follow
          </a>
        </div>

        <button
          type="button"
          data-sound="click"
          mix={[weeklyCardStyles, ref((node: HTMLElement) => (weeklyCard = node)), on('click', () => showWeekly())]}
        >
          <span mix={weeklyTileStyles}>
            <ShadcnWeeklyIcon
              width="24"
              height="24"
              mix={css({ borderRadius: '0.375rem', boxShadow: '0 0 0 1px rgb(255 255 255 / 0.3)' })}
            />
          </span>
          <span mix={css({ display: 'flex', minWidth: 0, flex: '1', flexDirection: 'column' })}>
            <span mix={css({ fontSize: '15px', fontWeight: 600, lineHeight: 1.25 })}>Get Shadcn Weekly</span>
            <span mix={css({ fontSize: '13px', lineHeight: 1.375, color: 'rgb(255 255 255 / 0.8)' })}>
              The best of shadcn, every Monday
            </span>
          </span>
          <ChevronRightIcon size={16} />
        </button>
      </div>
    )
  }

  function renderWeekly() {
    return (
      <div key="weekly" mix={[viewStyles, viewModeStyles[viewMode]]}>
        <div mix={weeklyHeaderStyles}>
          <ShadcnWeeklyIcon width="20" height="20" />
          Shadcn Weekly
        </div>

        {status === 'success' ? (
          <>
            <span mix={successBadgeStyles}>
              <CheckIcon size={24} strokeWidth={2.5} />
            </span>
            <output mix={[stackStyles, css({ textAlign: 'center' })]}>
              <h2
                id="subscribe-prompt-title"
                tabIndex={-1}
                mix={[titleStyles, css({ outline: 'none' }), ref((node: HTMLElement) => (successTitle = node))]}
              >
                Thanks for subscribing!
              </h2>
              <span id="subscribe-prompt-description" mix={[mutedTextStyles, css({ textWrap: 'balance' })]}>
                We've sent you an email to{' '}
                <strong mix={css({ fontWeight: 500, color: 'var(--foreground)' })}>confirm your address</strong>. If you
                don't see it, check your spam.
              </span>
            </output>
            <a
              href={withUtm(LINK.SHADCN_WEEKLY_LATEST_ISSUE)}
              target="_blank"
              rel="noreferrer"
              data-sound="click"
              mix={[buttonVariants({ variant: 'outline' }), css({ width: '100%' })]}
            >
              Read the latest issue
            </a>
          </>
        ) : (
          <>
            <div mix={stackStyles}>
              <h2 id="subscribe-prompt-title" mix={titleStyles}>
                The best of shadcn, every Monday
              </h2>
              <p id="subscribe-prompt-description" mix={mutedTextStyles}>
                News, tutorials and tools from the ecosystem. See the{' '}
                <a
                  href={withUtm(LINK.SHADCN_WEEKLY_LATEST_ISSUE)}
                  target="_blank"
                  rel="noreferrer"
                  mix={issueLinkStyles}
                >
                  latest issue
                </a>
                .
              </p>
            </div>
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
              <Input
                type="email"
                name="email"
                required
                maxLength={254}
                autoComplete="email"
                inputMode="email"
                placeholder="you@example.com"
                aria-label="Email address for Shadcn Weekly"
                aria-invalid={status === 'error' ? 'true' : undefined}
                disabled={status === 'loading'}
                value={email}
                mix={[
                  css({ height: '2.25rem' }),
                  ref((node: HTMLInputElement) => (emailInput = node)),
                  // The browser's own validation blocked the submit: outline the field in red too.
                  on('invalid', () => {
                    status = 'error'
                    message = ''
                    void handle.update()
                  }),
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
                mix={[buttonVariants(), css({ ...weeklyCta, width: '100%' })]}
              >
                {status === 'loading' ? (
                  <>
                    <Loader2Icon size={16} mix={spinStyles} />
                    Subscribing
                  </>
                ) : (
                  'Subscribe'
                )}
              </button>
              {/* the central API's message (already subscribed, rate limited) takes the helper's place */}
              {status === 'error' && message ? (
                <p role="alert" mix={[helperStyles, css({ color: 'var(--destructive)' })]}>
                  {message}
                </p>
              ) : (
                <p mix={[helperStyles, css({ color: 'var(--muted-foreground)' })]}>
                  Free, no spam, unsubscribe anytime.
                </p>
              )}
            </form>
          </>
        )}
      </div>
    )
  }

  return () => {
    if (!open) return null

    return (
      <dialog
        open
        aria-labelledby="subscribe-prompt-title"
        aria-describedby="subscribe-prompt-description"
        mix={[promptStyles, ref((node: HTMLElement) => (dialogNode = node))]}
      >
        {view === 'weekly' ? (
          <button
            type="button"
            aria-label="Back"
            data-sound="click"
            disabled={status === 'loading'}
            mix={[
              cornerStyles,
              css({ left: '0.75rem', '&:disabled': { opacity: 0.5, cursor: 'default' } }),
              on('click', () => showMain()),
            ]}
          >
            <ArrowLeftIcon size={16} />
          </button>
        ) : null}
        <button
          type="button"
          aria-label="Dismiss"
          data-sound="click"
          mix={[cornerStyles, css({ right: '0.75rem' }), on('click', dismiss)]}
        >
          <XIcon size={16} />
        </button>

        <div mix={viewsStyles}>{view === 'main' ? renderMain() : renderWeekly()}</div>
      </dialog>
    )
  }
})
