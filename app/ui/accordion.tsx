import {
  Accordion as RemixAccordion,
  AccordionContent as RemixAccordionContent,
  AccordionItem as RemixAccordionItem,
  AccordionTrigger as RemixAccordionTrigger,
} from 'remix/ui/accordion'
import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'

export interface AccordionComponentProps {
  defaultValue?: string | string[]
  type?: 'single' | 'multiple'
  disabled?: boolean
  headingLevel?: 1 | 2 | 3 | 4 | 5 | 6
  collapsible?: boolean
  children?: RemixNode
}

export interface AccordionItemProps {
  value: string
  disabled?: boolean
  children?: RemixNode
}

const accordionStyles = css({ width: '100%' })

const itemStyles = css({ borderBottom: '1px solid var(--border)' })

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
  '&:hover': { color: 'var(--brand)' },
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
  '&[data-disabled="true"]': { cursor: 'not-allowed', opacity: 0.5 },
})

const indicatorStyles = css({
  width: '16px',
  height: '16px',
  flexShrink: 0,
  transition: 'transform 200ms ease',
  color: 'var(--muted-foreground)',
  '[data-state="open"] &': { transform: 'rotate(180deg)' },
})

const contentStyles = css({
  overflow: 'hidden',
  '&[data-state="closed"]': { display: 'none' },
})

const contentBodyStyles = css({
  paddingBottom: '16px',
  fontSize: '14px',
  color: 'var(--muted-foreground)',
  lineHeight: 1.65,
})

function ChevronIcon() {
  return () => (
    <svg
      aria-hidden="true"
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
    let { defaultValue, type = 'single', disabled, headingLevel = 3, collapsible, children } =
      handle.props

    if (type === 'multiple') {
      let values = Array.isArray(defaultValue)
        ? defaultValue
        : defaultValue
          ? [defaultValue]
          : undefined
      return (
        <RemixAccordion
          defaultValue={values}
          type="multiple"
          disabled={disabled}
          headingLevel={headingLevel}
          mix={accordionStyles}
        >
          {children}
        </RemixAccordion>
      )
    }

    let value = Array.isArray(defaultValue) ? defaultValue[0] : defaultValue
    return (
      <RemixAccordion
        defaultValue={value}
        disabled={disabled}
        headingLevel={headingLevel}
        collapsible={collapsible}
        mix={accordionStyles}
      >
        {children}
      </RemixAccordion>
    )
  }
}

export function AccordionItem(handle: Handle<AccordionItemProps>) {
  return () => (
    <RemixAccordionItem
      value={handle.props.value}
      disabled={handle.props.disabled}
      mix={itemStyles}
    >
      {handle.props.children}
    </RemixAccordionItem>
  )
}

export function AccordionTrigger(handle: Handle<{ children?: RemixNode }>) {
  return () => (
    <RemixAccordionTrigger indicator={<ChevronIcon />} mix={triggerStyles}>
      {handle.props.children}
    </RemixAccordionTrigger>
  )
}

export function AccordionContent(handle: Handle<{ children?: RemixNode }>) {
  return () => (
    <RemixAccordionContent mix={contentStyles}>
      <div mix={contentBodyStyles}>{handle.props.children}</div>
    </RemixAccordionContent>
  )
}

export { itemStyles as accordionItemStyles }
export { triggerStyles as accordionTriggerStyles }
export { contentStyles as accordionContentStyles }
export { contentBodyStyles as accordionContentBodyStyles }
export { ChevronIcon as accordionChevron }
