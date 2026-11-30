import { css, type Handle, type Props } from 'remix/component'

export type InputProps = Props<'input'>

const inputStyles = css({
  height: '2.25rem',
  width: '100%',
  minWidth: 0,
  borderRadius: 'calc(var(--radius) - 2px)',
  borderWidth: '1px',
  borderColor: 'var(--input)',
  backgroundColor: 'transparent',
  paddingInline: '0.75rem',
  paddingBlock: '0.25rem',
  fontSize: '1rem',
  lineHeight: 1.5,
  '--tw-shadow': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  boxShadow: 'var(--tw-ring-shadow), var(--tw-shadow)',
  transitionProperty: 'color, box-shadow',
  transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
  transitionDuration: '150ms',
  outlineStyle: 'none',
  '& *::selection, &::selection': {
    backgroundColor: 'var(--primary)',
    color: 'var(--primary-foreground)',
  },
  '&::file-selector-button': {
    display: 'inline-flex',
    height: '1.75rem',
    borderWidth: 0,
    backgroundColor: 'transparent',
    fontSize: '0.875rem',
    lineHeight: 'calc(1.25 / 0.875)',
    fontWeight: 500,
    color: 'var(--foreground)',
  },
  '&::placeholder': { color: 'var(--muted-foreground)' },
  '&:disabled': { pointerEvents: 'none', cursor: 'not-allowed', opacity: 0.5 },
  '@media (min-width: 48rem)': { fontSize: '0.875rem', lineHeight: 'calc(1.25 / 0.875)' },
  '.dark &': { backgroundColor: 'color-mix(in oklab, var(--input) 30%, transparent)' },
  '&:focus-visible': {
    borderColor: 'var(--ring)',
    '--tw-ring-shadow':
      '0 0 0 3px var(--tw-ring-color, color-mix(in oklab, var(--ring) 50%, transparent))',
  },
  '&[aria-invalid="true"]': {
    borderColor: 'var(--destructive)',
    '--tw-ring-color': 'color-mix(in oklab, var(--destructive) 20%, transparent)',
  },
  '.dark &[aria-invalid="true"]': {
    '--tw-ring-color': 'color-mix(in oklab, var(--destructive) 40%, transparent)',
  },
})

export function Input(handle: Handle<InputProps>) {
  return () => {
    let { mix, ...props } = handle.props

    return <input data-slot="input" {...props} mix={[inputStyles, mix]} />
  }
}
