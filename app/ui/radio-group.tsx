import type { Handle, RemixNode } from 'remix/ui'
import { css } from 'remix/ui'
import radio from 'remix/ui/radio'

export interface RadioGroupProps {
  name: string
  value?: string
  children?: RemixNode
  disabled?: boolean
}

export interface RadioItemProps {
  value: string
  disabled?: boolean
  id?: string
  children?: RemixNode
}

interface RadioGroupState {
  readonly name: string
  readonly value: string | undefined
  readonly disabled: boolean
}

const groupStyles = css({ display: 'grid', gap: '10px', border: 0, padding: 0, margin: 0 })
const itemStyles = css({
  display: 'inline-flex',
  alignItems: 'center',
  gap: '8px',
  cursor: 'pointer',
  fontSize: '14px',
  lineHeight: 1,
  '&[data-disabled="true"]': { cursor: 'not-allowed', opacity: 0.5 },
})
const radioInputStyles = css({
  cursor: 'pointer',
  '&:focus-visible': { outline: '2px solid var(--ring)', outlineOffset: '2px' },
})

export function RadioGroup(handle: Handle<RadioGroupProps, RadioGroupState>) {
  let state: RadioGroupState = {
    get name() {
      return handle.props.name
    },
    get value() {
      return handle.props.value
    },
    get disabled() {
      return handle.props.disabled ?? false
    },
  }
  handle.context.set(state)
  return () => (
    <fieldset disabled={handle.props.disabled} mix={groupStyles}>
      {handle.props.children}
    </fieldset>
  )
}

export function RadioItem(handle: Handle<RadioItemProps>) {
  let group = handle.context.get(RadioGroup)
  return () => {
    let disabled = group.disabled || handle.props.disabled
    return (
      <label mix={itemStyles} data-disabled={disabled ? 'true' : undefined}>
        <input
          type="radio"
          name={group.name}
          value={handle.props.value}
          defaultChecked={group.value === handle.props.value}
          disabled={disabled}
          id={handle.props.id}
          mix={[radio(), radioInputStyles]}
        />
        {handle.props.children}
      </label>
    )
  }
}
