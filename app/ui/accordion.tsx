import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from 'remix/ui/accordion'
import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

export interface AccordionComponentProps {
  defaultValue?: string[]
  type?: 'multiple'
  disabled?: boolean
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6
  children?: RemixNode
}

const accordionStyles = css({
  width: '100%',
})

const itemStyles = css({
  borderBottom: '1px solid var(--border)',
})

const triggerStyles = css({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  width: '100%',
  padding: '16px 0',
  fontSize: '15px',
  fontWeight: 500,
  lineHeight: 1,
  textAlign: 'left',
  cursor: 'pointer',
  backgroundColor: 'transparent',
  border: 'none',
  outline: 'none',
  color: 'var(--foreground)',
  transition: 'color 150ms ease',
  '&:hover': { color: 'var(--primary)' },
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
  '&[data-disabled="true"]': { cursor: 'not-allowed', opacity: 0.5 },
})

const indicatorStyles = css({
  width: '16px',
  height: '16px',
  flexShrink: 0,
  transition: 'transform 200ms ease',
  color: 'var(--muted-foreground)',
  '&[data-state="open"]': { transform: 'rotate(180deg)' },
})

const contentStyles = css({
  overflow: 'hidden',
  transition: 'height 200ms ease',
  '&[data-state="closed"]': { height: '0' },
})

const contentBodyStyles = css({
  paddingBottom: '16px',
  fontSize: '14px',
  color: 'var(--muted-foreground)',
  lineHeight: 1.6,
})

function ChevronIcon() {
  return () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      mix={indicatorStyles}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function AccordionComponent(handle: Handle<AccordionComponentProps>) {
  return () => {
    let {
      defaultValue,
      type,
      disabled,
      headingLevel = 3,
      children,
    } = handle.props

    return (
      <Accordion
        defaultValue={defaultValue}
        type={type as 'multiple'}
        disabled={disabled}
        headingLevel={headingLevel}
        mix={accordionStyles}
      >
        {children}
      </Accordion>
    )
  }
}

export { AccordionItem, AccordionTrigger, AccordionContent }
export { itemStyles as accordionItemStyles }
export { triggerStyles as accordionTriggerStyles }
export { contentStyles as accordionContentStyles }
export { contentBodyStyles as accordionContentBodyStyles }
export { ChevronIcon as accordionChevron }
