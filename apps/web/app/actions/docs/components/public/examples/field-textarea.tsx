import { css } from 'remix/component'

import { Field, FieldDescription, FieldGroup, FieldLabel, FieldSet } from '#app/ui/field.tsx'
import { Textarea } from '#app/ui/textarea.tsx'

const wrapperStyles = css({ width: '100%', maxWidth: '28rem' })

export function FieldTextarea() {
  return () => (
    <div mix={wrapperStyles}>
      <FieldSet>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="feedback">Feedback</FieldLabel>
            <Textarea id="feedback" placeholder="Your feedback helps us improve..." rows={4} />
            <FieldDescription>Share your thoughts about our service.</FieldDescription>
          </Field>
        </FieldGroup>
      </FieldSet>
    </div>
  )
}
