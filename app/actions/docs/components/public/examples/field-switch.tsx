import { css } from 'remix/component'

import { Field, FieldContent, FieldDescription, FieldLabel } from '#app/ui/field.tsx'
import { Switch } from '#app/ui/switch.tsx'

const wrapperStyles = css({ width: '100%', maxWidth: '28rem' })

export function FieldSwitch() {
  return () => (
    <div mix={wrapperStyles}>
      <Field orientation="horizontal">
        <FieldContent>
          <FieldLabel htmlFor="2fa">Multi-factor authentication</FieldLabel>
          <FieldDescription>
            Enable multi-factor authentication. If you do not have a two-factor device, you can use
            a one-time code sent to your email.
          </FieldDescription>
        </FieldContent>
        <Switch id="2fa" />
      </Field>
    </div>
  )
}
