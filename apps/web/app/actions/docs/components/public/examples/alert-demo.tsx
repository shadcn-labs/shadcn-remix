import { css } from 'remix/component'

import { Alert, AlertDescription, AlertTitle } from '#app/ui/alert.tsx'
import { AlertCircleIcon, CheckCircle2Icon, PopcornIcon } from '#app/ui/icons.tsx'

export function AlertDemo() {
  return () => (
    <div
      mix={css({
        display: 'grid',
        width: '100%',
        maxWidth: '36rem',
        alignItems: 'start',
        gap: '1rem',
      })}
    >
      <Alert>
        <CheckCircle2Icon />
        <AlertTitle>Success! Your changes have been saved</AlertTitle>
        <AlertDescription>This is an alert with icon, title and description.</AlertDescription>
      </Alert>
      <Alert>
        <PopcornIcon />
        <AlertTitle>This Alert has a title and an icon. No description.</AlertTitle>
      </Alert>
      <Alert variant="destructive">
        <AlertCircleIcon />
        <AlertTitle>Unable to process your payment.</AlertTitle>
        <AlertDescription>
          <p>Please verify your billing information and try again.</p>
          <ul
            mix={css({
              listStylePosition: 'inside',
              listStyleType: 'disc',
              fontSize: '0.875rem',
              lineHeight: 'calc(1.25 / 0.875)',
            })}
          >
            <li>Check your card details</li>
            <li>Ensure sufficient funds</li>
            <li>Verify billing address</li>
          </ul>
        </AlertDescription>
      </Alert>
    </div>
  )
}
