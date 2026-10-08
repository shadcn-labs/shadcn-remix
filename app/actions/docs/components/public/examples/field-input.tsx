import { css } from 'remix/component'

import { Field, FieldDescription, FieldGroup, FieldLabel, FieldSet } from '#app/ui/field.tsx'
import { Input } from '#app/ui/input.tsx'

const wrapperStyles = css({ width: '100%', maxWidth: '28rem' })

export function FieldInput() {
  return () => (
    <div mix={wrapperStyles}>
      <FieldSet>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="username">Username</FieldLabel>
            <Input id="username" type="text" placeholder="Max Leiter" />
            <FieldDescription>Choose a unique username for your account.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="password">Password</FieldLabel>
            <FieldDescription>Must be at least 8 characters long.</FieldDescription>
            <Input id="password" type="password" placeholder="••••••••" />
          </Field>
        </FieldGroup>
      </FieldSet>
    </div>
  )
}
