import { Textarea } from '#app/ui/textarea.tsx'

export function TextareaDisabled() {
  return () => <Textarea placeholder="Type your message here." disabled />
}
