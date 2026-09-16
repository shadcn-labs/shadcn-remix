import type { Handle, RemixNode } from 'remix/ui'
import { css, on } from 'remix/ui'

export interface ToggleGroupProps {
  children?: RemixNode
  value?: string[]
  defaultValue?: string[]
  type?: 'single' | 'multiple'
  disabled?: boolean
  onValueChange?: (value: string[]) => void
}

export interface ToggleGroupItemProps {
  value: string
  disabled?: boolean
  children?: RemixNode
}

interface ToggleGroupState {
  readonly disabled: boolean
  isSelected(value: string): boolean
  toggle(value: string): void
}

const groupStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '1px',
  borderRadius: 'var(--radius)',
  border: '1px solid var(--border)',
  backgroundColor: 'transparent',
  padding: '1px',
})

const itemStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  height: '32px',
  minWidth: '32px',
  padding: '0 8px',
  borderRadius: 'calc(var(--radius) - 2px)',
  fontSize: '13px',
  fontWeight: 500,
  cursor: 'pointer',
  backgroundColor: 'transparent',
  border: 'none',
  color: 'var(--muted-foreground)',
  outline: 'none',
  transition: 'background-color 150ms ease, color 150ms ease',
  '&:hover': { backgroundColor: 'var(--muted)', color: 'var(--foreground)' },
  '&[data-state="on"]': { backgroundColor: 'var(--accent)', color: 'var(--accent-foreground)' },
  '&:disabled': { cursor: 'not-allowed', opacity: 0.5 },
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
})

export function ToggleGroup(handle: Handle<ToggleGroupProps, ToggleGroupState>) {
  let internalValue = handle.props.defaultValue ?? handle.props.value ?? []
  let state: ToggleGroupState = {
    get disabled() {
      return handle.props.disabled ?? false
    },
    isSelected(value) {
      return (handle.props.value ?? internalValue).includes(value)
    },
    toggle(value) {
      let current = handle.props.value ?? internalValue
      let selected = current.includes(value)
      let nextValue =
        (handle.props.type ?? 'single') === 'single'
          ? selected
            ? []
            : [value]
          : selected
            ? current.filter((item) => item !== value)
            : [...current, value]
      if (handle.props.value === undefined) {
        internalValue = nextValue
        void handle.update()
      }
      handle.props.onValueChange?.(nextValue)
    },
  }
  handle.context.set(state)
  return () => <div role="group" mix={groupStyles}>{handle.props.children}</div>
}

export function ToggleGroupItem(handle: Handle<ToggleGroupItemProps>) {
  let state = handle.context.get(ToggleGroup)
  return () => {
    let selected = state.isSelected(handle.props.value)
    return (
      <button
        type="button"
        aria-pressed={selected}
        data-state={selected ? 'on' : 'off'}
        value={handle.props.value}
        disabled={state.disabled || handle.props.disabled}
        mix={[itemStyles, on('click', () => state.toggle(handle.props.value))]}
      >
        {handle.props.children}
      </button>
    )
  }
}

export { groupStyles as toggleGroupStyles, itemStyles as toggleGroupItemStyles }
