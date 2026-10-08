import { Input } from '#app/ui/input.tsx'

export function InputDisabled() {
  return () => <Input disabled type="email" placeholder="Email" />
}
