import { buttonVariants } from '#app/ui/button.tsx'

export function ButtonAsChild() {
  return () => (
    <a href="#login" mix={buttonVariants()}>
      Login
    </a>
  )
}
