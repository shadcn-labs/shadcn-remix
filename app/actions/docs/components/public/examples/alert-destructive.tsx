import { Alert, AlertDescription, AlertTitle } from '#app/ui/alert.tsx'
import { AlertCircleIcon } from '#app/ui/icons.tsx'

export function AlertDestructive() {
  return () => (
    <Alert variant="destructive">
      <AlertCircleIcon />
      <AlertTitle>Error</AlertTitle>
      <AlertDescription>Your session has expired. Please log in again.</AlertDescription>
    </Alert>
  )
}
