import { css, on, type Handle } from 'remix/component'

import { CheckIcon, CopyIcon, InfoIcon, StarIcon } from '#app/ui/icons.tsx'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  inputGroupButtonVariants,
} from '#app/ui/input-group.tsx'
import { Popover, PopoverContent, PopoverTrigger } from '#app/ui/popover.tsx'

const gridStyles = css({ display: 'grid', width: '100%', maxWidth: '24rem', gap: '1.5rem' })
const pillGroup = css({ '--radius': '9999px' })
const prefixStyles = css({ paddingLeft: '0.375rem', color: 'var(--muted-foreground)' })
const popoverStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '0.25rem',
  borderRadius: 'calc(var(--radius) + 4px)',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
})
const titleStyles = css({ fontWeight: 500 })
const starStyles = css({
  '&[data-favorite="true"]': {
    fill: 'oklch(54.6% 0.245 262.881)',
    stroke: 'oklch(54.6% 0.245 262.881)',
  },
})

export function InputGroupButtonExample(handle: Handle) {
  let isCopied = false
  let isFavorite = false
  let resetCopied: ReturnType<typeof setTimeout> | undefined
  handle.signal.addEventListener('abort', () => clearTimeout(resetCopied))

  return () => (
    <div mix={gridStyles}>
      <InputGroup>
        <InputGroupInput placeholder="https://x.com/shadcn" readOnly />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            aria-label="Copy"
            title="Copy"
            size="icon-xs"
            mix={on('click', async () => {
              await navigator.clipboard.writeText('https://x.com/shadcn')
              isCopied = true
              handle.update()
              clearTimeout(resetCopied)
              resetCopied = setTimeout(() => {
                isCopied = false
                handle.update()
              }, 2000)
            })}
          >
            {isCopied ? <CheckIcon /> : <CopyIcon />}
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup mix={pillGroup}>
        <InputGroupAddon>
          <Popover>
            <PopoverTrigger
              data-slot="button"
              data-size="icon-xs"
              mix={inputGroupButtonVariants({ variant: 'secondary', size: 'icon-xs' })}
            >
              <InfoIcon />
            </PopoverTrigger>
            <PopoverContent align="start" mix={popoverStyles}>
              <p mix={titleStyles}>Your connection is not secure.</p>
              <p>You should not enter any sensitive information on this site.</p>
            </PopoverContent>
          </Popover>
        </InputGroupAddon>
        <InputGroupAddon mix={prefixStyles}>https://</InputGroupAddon>
        <InputGroupInput id="input-secure-19" />
        <InputGroupAddon align="inline-end">
          <InputGroupButton
            size="icon-xs"
            mix={on('click', () => {
              isFavorite = !isFavorite
              handle.update()
            })}
          >
            <StarIcon data-favorite={String(isFavorite)} mix={starStyles} />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupInput placeholder="Type to search..." />
        <InputGroupAddon align="inline-end">
          <InputGroupButton variant="secondary">Search</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
