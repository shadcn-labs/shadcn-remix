import { css } from 'remix/component'

import { Button } from '#app/ui/button.tsx'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '#app/ui/card.tsx'
import { Input } from '#app/ui/input.tsx'
import { Label } from '#app/ui/label.tsx'

const field = css({ display: 'grid', gap: '0.5rem' })
const fullWidth = css({ width: '100%' })

export function CardDemo() {
  return () => (
    <Card mix={css({ width: '100%', maxWidth: '24rem' })}>
      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
        <CardDescription>Enter your email below to login to your account</CardDescription>
        <CardAction>
          <Button variant="link">Sign Up</Button>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form>
          <div mix={css({ display: 'flex', flexDirection: 'column', gap: '1.5rem' })}>
            <div mix={field}>
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="m@example.com" required />
            </div>
            <div mix={field}>
              <div mix={css({ display: 'flex', alignItems: 'center' })}>
                <Label htmlFor="password">Password</Label>
                <a
                  href="#"
                  mix={css({
                    marginLeft: 'auto',
                    display: 'inline-block',
                    fontSize: '0.875rem',
                    lineHeight: 'calc(1.25 / 0.875)',
                    textUnderlineOffset: '4px',
                    '&:hover': { textDecorationLine: 'underline' },
                  })}
                >
                  Forgot your password?
                </a>
              </div>
              <Input id="password" type="password" required />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter mix={css({ flexDirection: 'column', gap: '0.5rem' })}>
        <Button type="submit" mix={fullWidth}>
          Login
        </Button>
        <Button variant="outline" mix={fullWidth}>
          Login with Google
        </Button>
      </CardFooter>
    </Card>
  )
}
