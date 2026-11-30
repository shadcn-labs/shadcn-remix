import { css, on, type CSSMixinDescriptor, type Handle, type Props } from 'remix/component'

import { buttonVariants, type ButtonProps, type ButtonVariant } from './button.tsx'
import { Input, type InputProps } from './input.tsx'
import { Textarea, type TextareaProps } from './textarea.tsx'

export type InputGroupAddonAlign = 'inline-start' | 'inline-end' | 'block-start' | 'block-end'
export type InputGroupButtonSize = 'xs' | 'sm' | 'icon-xs' | 'icon-sm'

export interface InputGroupProps extends Props<'div'> {}

export interface InputGroupAddonProps extends Props<'div'> {
  align?: InputGroupAddonAlign
}

export interface InputGroupButtonProps extends Omit<ButtonProps, 'size'> {
  size?: InputGroupButtonSize
}

export interface InputGroupTextProps extends Props<'span'> {}

export type InputGroupInputProps = InputProps

export interface InputGroupTextareaProps extends TextareaProps {}

const inputGroupStyles = css({
  position: 'relative',
  display: 'flex',
  width: '100%',
  alignItems: 'center',
  borderRadius: 'calc(var(--radius) - 2px)',
  borderWidth: '1px',
  borderColor: 'var(--input)',
  '--tw-shadow': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  boxShadow: 'var(--tw-ring-shadow), var(--tw-shadow)',
  transitionProperty: 'color, box-shadow',
  transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
  transitionDuration: '150ms',
  outlineStyle: 'none',
  height: '2.25rem',
  minWidth: 0,
  '.dark &': { backgroundColor: 'color-mix(in oklab, var(--input) 30%, transparent)' },
  '&:has(>textarea)': { height: 'auto' },
  '&:has(>[data-align="block-start"])': { height: 'auto', flexDirection: 'column' },
  '&:has(>[data-align="block-end"])': { height: 'auto', flexDirection: 'column' },
  '&:has([data-slot="input-group-control"]:focus-visible)': {
    borderColor: 'var(--ring)',
    '--tw-ring-shadow':
      '0 0 0 3px var(--tw-ring-color, color-mix(in oklab, var(--ring) 50%, transparent))',
  },
  '&:has([data-slot][aria-invalid="true"])': {
    borderColor: 'var(--destructive)',
    '--tw-ring-color': 'color-mix(in oklab, var(--destructive) 20%, transparent)',
  },
  '.dark &:has([data-slot][aria-invalid="true"])': {
    '--tw-ring-color': 'color-mix(in oklab, var(--destructive) 40%, transparent)',
  },
})

export function InputGroup(handle: Handle<InputGroupProps>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="input-group" role="group" {...props} mix={[inputGroupStyles, mix]} />
  }
}

const addonBase = css({
  display: 'flex',
  height: 'auto',
  cursor: 'text',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.5rem',
  paddingBlock: '0.375rem',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  fontWeight: 500,
  color: 'var(--muted-foreground)',
  userSelect: 'none',
  '[data-slot="input-group"][data-disabled="true"] &': { opacity: 0.5 },
  // `!important`: Tailwind's `[&>kbd]:` beats Kbd's own radius; Kbd styles sit in a later layer.
  '& > kbd': { borderRadius: 'calc(var(--radius) - 5px) !important' },
  '& > svg:not([class*="size-"])': { width: '1rem', height: '1rem' },
})

const addonAligns: Record<InputGroupAddonAlign, CSSMixinDescriptor> = {
  'inline-start': css({
    order: '-9999',
    paddingLeft: '0.75rem',
    '&:has(>button)': { marginLeft: '-0.45rem' },
    '&:has(>kbd)': { marginLeft: '-0.35rem' },
  }),
  'inline-end': css({
    order: '9999',
    paddingRight: '0.75rem',
    '&:has(>button)': { marginRight: '-0.45rem' },
    '&:has(>kbd)': { marginRight: '-0.35rem' },
  }),
  'block-start': css({
    order: '-9999',
    width: '100%',
    justifyContent: 'flex-start',
    paddingInline: '0.75rem',
    paddingTop: '0.75rem',
    '[data-slot="input-group"]:has(>input) &': { paddingTop: '0.625rem' },
  }),
  'block-end': css({
    order: '9999',
    width: '100%',
    justifyContent: 'flex-start',
    paddingInline: '0.75rem',
    paddingBottom: '0.75rem',
    '[data-slot="input-group"]:has(>input) &': { paddingBottom: '0.625rem' },
  }),
}

/** The `inputGroupAddonVariants()` of shadcn/ui, as a mix. */
export function inputGroupAddonVariants({ align = 'inline-start' }: { align?: InputGroupAddonAlign } = {}) {
  return [addonBase, addonAligns[align]]
}

/** Clicking the addon (but not a button inside it) focuses the group's input. */
const focusInputOnClick = on<HTMLDivElement>('click', (event) => {
  if ((event.target as HTMLElement).closest('button')) return
  event.currentTarget.parentElement?.querySelector('input')?.focus()
})

export function InputGroupAddon(handle: Handle<InputGroupAddonProps>) {
  return () => {
    let { align = 'inline-start', mix, ...props } = handle.props
    return (
      <div
        role="group"
        data-slot="input-group-addon"
        data-align={align}
        {...props}
        mix={[inputGroupAddonVariants({ align }), focusInputOnClick, mix]}
      />
    )
  }
}

const buttonBase = css({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  '--tw-shadow': '0 0 #0000',
})

const buttonSizes: Record<InputGroupButtonSize, CSSMixinDescriptor> = {
  xs: css({
    height: '1.5rem',
    gap: '0.25rem',
    borderRadius: 'calc(var(--radius) - 5px)',
    paddingInline: '0.5rem',
    '&:has(>svg)': { paddingInline: '0.5rem' },
    '& > svg:not([class*="size-"])': { width: '0.875rem', height: '0.875rem' },
  }),
  sm: css({
    height: '2rem',
    gap: '0.375rem',
    borderRadius: 'calc(var(--radius) - 2px)',
    paddingInline: '0.625rem',
    '&:has(>svg)': { paddingInline: '0.625rem' },
  }),
  'icon-xs': css({
    width: '1.5rem',
    height: '1.5rem',
    borderRadius: 'calc(var(--radius) - 5px)',
    padding: 0,
    '&:has(>svg)': { padding: 0 },
  }),
  'icon-sm': css({
    width: '2rem',
    height: '2rem',
    padding: 0,
    '&:has(>svg)': { padding: 0 },
  }),
}

/**
 * The full InputGroupButton look (Button's `variant` styles plus the input-group sizes) as a mix,
 * shadcn's `asChild` equivalent: `<TooltipTrigger mix={inputGroupButtonVariants({ size: 'icon-xs' })}>`.
 */
export function inputGroupButtonVariants({
  variant = 'ghost',
  size = 'xs',
}: { variant?: ButtonVariant; size?: InputGroupButtonSize } = {}) {
  return [buttonVariants({ variant }), buttonBase, buttonSizes[size]]
}

export function InputGroupButton(handle: Handle<InputGroupButtonProps>) {
  return () => {
    let { type = 'button', variant = 'ghost', size = 'xs', mix, ...props } = handle.props
    return (
      <button
        type={type}
        data-slot="button"
        data-variant={variant}
        data-size={size}
        {...props}
        mix={[inputGroupButtonVariants({ variant, size }), mix]}
      />
    )
  }
}

const textStyles = css({
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  color: 'var(--muted-foreground)',
  '& svg': { pointerEvents: 'none' },
  '& svg:not([class*="size-"])': { width: '1rem', height: '1rem' },
})

export function InputGroupText(handle: Handle<InputGroupTextProps>) {
  return () => {
    let { mix, ...props } = handle.props
    return <span {...props} mix={[textStyles, mix]} />
  }
}

const controlStyles = {
  flex: '1 1 0%',
  borderRadius: 0,
  borderWidth: 0,
  backgroundColor: 'transparent',
  '--tw-shadow': '0 0 #0000',
  '&:focus-visible': { '--tw-ring-shadow': '0 0 #0000' },
  '.dark &': { backgroundColor: 'transparent' },
}

const inputStyles = css({
  ...controlStyles,
  // The group's `has-[>[data-align=…]]:[&>input]:` rules. They live on the input so they come
  // after the Input's own padding in the cascade.
  '[data-slot="input-group"]:has(>[data-align="inline-start"]) > &': { paddingLeft: '0.5rem' },
  '[data-slot="input-group"]:has(>[data-align="inline-end"]) > &': { paddingRight: '0.5rem' },
  '[data-slot="input-group"]:has(>[data-align="block-start"]) > &': { paddingBottom: '0.75rem' },
  '[data-slot="input-group"]:has(>[data-align="block-end"]) > &': { paddingTop: '0.75rem' },
})

export function InputGroupInput(handle: Handle<InputGroupInputProps>) {
  return () => {
    let { mix, ...props } = handle.props
    return <Input data-slot="input-group-control" {...props} mix={[inputStyles, mix]} />
  }
}

const textareaStyles = css({
  ...controlStyles,
  resize: 'none',
  paddingBlock: '0.75rem',
})

export function InputGroupTextarea(handle: Handle<InputGroupTextareaProps>) {
  return () => {
    let { mix, ...props } = handle.props
    return <Textarea data-slot="input-group-control" {...props} mix={[textareaStyles, mix]} />
  }
}
