import { clientEntry, css, navigate, type Handle } from 'remix/component'

import { buttonVariants } from '../button.tsx'
import { ArrowLeftIcon, ArrowRightIcon } from '../icons.tsx'
import { Tooltip, TooltipContent, TooltipTrigger } from '../tooltip.tsx'
import { onHotkey, playFeedback } from './feedback.ts'
import { kbd, srOnly } from './styles.ts'

const navButtonStyles = css({
  '--tw-shadow': '0 0 #0000',
  width: '2rem',
  height: '2rem',
  '@media (min-width: 48rem)': { width: '1.75rem', height: '1.75rem' },
})

const tooltipStyles = css({ paddingLeft: '0.75rem', paddingRight: '0.5rem' })

/** shadcn-cssinjs's `DocsNavLink` icon button: previous/next page with a "Previous Page ←" tooltip. */
export const DocsNavLink = clientEntry(
  import.meta.url,
  function DocsNavLink(handle: Handle<{ href: string; direction: 'previous' | 'next' }>) {
    return () => {
      let { href, direction } = handle.props
      let Icon = direction === 'previous' ? ArrowLeftIcon : ArrowRightIcon
      return (
        <Tooltip>
          <TooltipTrigger
            href={href}
            data-sound="click"
            mix={[buttonVariants({ variant: 'secondary', size: 'icon' }), navButtonStyles]}
          >
            <Icon />
            <span mix={srOnly}>{direction === 'previous' ? 'Previous' : 'Next'}</span>
          </TooltipTrigger>
          <TooltipContent mix={tooltipStyles}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              {direction === 'previous' ? 'Previous Page' : 'Next Page'}
              <kbd mix={kbd}>
                <Icon />
              </kbd>
            </div>
          </TooltipContent>
        </Tooltip>
      )
    }
  },
)

/** `←` / `→` go to the previous / next docs page (shadcn-cssinjs `DocsKeyboardShortcuts`). */
export const DocsKeyboardShortcuts = clientEntry(
  import.meta.url,
  function DocsKeyboardShortcuts(handle: Handle<{ previous?: string; next?: string }>) {
    let go = (href: string | undefined) => {
      if (!href) return
      playFeedback('click')
      void navigate(href)
    }
    handle.queueTask(() => {
      onHotkey('ArrowLeft', () => go(handle.props.previous), handle.signal)
      onHotkey('ArrowRight', () => go(handle.props.next), handle.signal)
    })
    return () => null
  },
)
