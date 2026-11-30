import { clientEntry, css, on, type Handle } from 'remix/component'

import { Badge } from '../../ui/badge.tsx'
import { Button, buttonVariants } from '../../ui/button.tsx'
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../ui/card.tsx'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from '../../ui/dropdown-menu.tsx'
import { Field, FieldContent, FieldDescription, FieldGroup, FieldLabel } from '../../ui/field.tsx'
import { CreditCardIcon, EllipsisIcon } from '../../ui/icons.tsx'
import { Item, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from '../../ui/item.tsx'
import { Switch } from '../../ui/switch.tsx'
import { showcaseCard, showcaseCardContent, showcaseCardFooter, showcaseCardHeader } from './showcase-card.ts'

const methods = [
  { brand: 'Visa', lastFour: '4242' },
  { brand: 'Mastercard', lastFour: '5100' },
  { brand: 'Amex', lastFour: '3005' },
]

const notifications = [
  {
    id: 'transactions',
    label: 'Transaction alerts',
    description: 'Deposits, withdrawals, and transfers.',
    enabled: true,
  },
  { id: 'security', label: 'Security alerts', description: 'Login attempts and account changes.', enabled: true },
  { id: 'goals', label: 'Goal milestones', description: 'Progress toward your savings goals.', enabled: false },
  { id: 'market', label: 'Market updates', description: 'Portfolio summaries and price alerts.', enabled: false },
]

const menuButton = buttonVariants({ variant: 'ghost', size: 'icon-sm' })
const paymentList = css({ gap: '0.375rem' })
const paymentRow = css({ flexWrap: 'nowrap', gap: '0.5rem', padding: '0.625rem' })
const cardIcon = css({ alignSelf: 'center', translate: 'none', backgroundColor: 'var(--card)' })
const rowCopy = css({ minWidth: 0, gap: '0.125rem' })
const rowDescription = css({ fontSize: '0.8125rem', lineHeight: 1.4, textWrap: 'wrap' })
const defaultBadge = css({ backgroundColor: 'var(--card)' })
const notificationList = css({ gap: '0.875rem' })
const notificationRow = css({ '&:has(>[data-slot="field-content"])': { alignItems: 'center' } })
const notificationLabel = css({ cursor: 'pointer' })
const notificationFooter = css({ gap: '0.75rem', justifyContent: 'space-between' })
const notificationStatus = css({ fontSize: '0.75rem', color: 'var(--muted-foreground)' })

export const PaymentMethods = clientEntry(import.meta.url, function PaymentMethods(handle: Handle) {
  let defaultMethod = methods[0].lastFour

  return () => (
    <Card mix={showcaseCard}>
      <CardHeader mix={showcaseCardHeader}>
        <CardTitle>Payment methods</CardTitle>
        <CardDescription>Manage your saved cards.</CardDescription>
        <CardAction>
          <DropdownMenu>
            <DropdownMenuTrigger aria-label="Choose a default payment method" mix={menuButton}>
              <EllipsisIcon />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Default payment method</DropdownMenuLabel>
              <DropdownMenuRadioGroup
                aria-label="Default payment method"
                value={defaultMethod}
                onValueChange={(value) => {
                  defaultMethod = value
                  handle.update()
                }}
              >
                {methods.map(({ brand, lastFour }) => (
                  <DropdownMenuRadioItem key={lastFour} value={lastFour}>
                    {brand} ending in {lastFour}
                  </DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </CardAction>
      </CardHeader>
      <CardContent mix={showcaseCardContent}>
        <ItemGroup aria-label="Saved cards" mix={paymentList}>
          {methods.map(({ brand, lastFour }) => (
            <Item key={lastFour} role="listitem" variant="muted" size="sm" mix={paymentRow}>
              <ItemMedia variant="icon" mix={cardIcon}>
                <CreditCardIcon />
              </ItemMedia>
              <ItemContent mix={rowCopy}>
                <ItemTitle>{brand}</ItemTitle>
                <ItemDescription mix={rowDescription}>Ending in {lastFour}</ItemDescription>
              </ItemContent>
              {lastFour === defaultMethod && (
                <Badge variant="outline" mix={defaultBadge}>
                  Default
                </Badge>
              )}
            </Item>
          ))}
        </ItemGroup>
      </CardContent>
    </Card>
  )
})

export const NotificationSettings = clientEntry(import.meta.url, function NotificationSettings(handle: Handle) {
  let saved = notifications.map(({ enabled }) => enabled)
  let draft = [...saved]

  return () => {
    let changed = draft.some((enabled, index) => enabled !== saved[index])
    let activeCount = saved.reduce((count, enabled) => count + Number(enabled), 0)

    return (
      <Card mix={showcaseCard}>
        <CardHeader mix={showcaseCardHeader}>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Choose which email and push alerts you receive.</CardDescription>
        </CardHeader>
        <CardContent mix={showcaseCardContent}>
          <FieldGroup role="group" aria-label="Notification preferences" mix={notificationList}>
            {notifications.map(({ id, label, description }, index) => {
              let switchId = `${handle.id}-${id}`
              let descriptionId = `${switchId}-description`

              return (
                <Field key={id} orientation="horizontal" mix={notificationRow}>
                  <FieldContent mix={rowCopy}>
                    <FieldLabel htmlFor={switchId} mix={notificationLabel}>
                      {label}
                    </FieldLabel>
                    <FieldDescription id={descriptionId} mix={rowDescription}>
                      {description}
                    </FieldDescription>
                  </FieldContent>
                  <Switch
                    id={switchId}
                    aria-describedby={descriptionId}
                    checked={draft[index]}
                    onCheckedChange={(enabled) => {
                      draft[index] = enabled
                      handle.update()
                    }}
                  />
                </Field>
              )
            })}
          </FieldGroup>
        </CardContent>
        <CardFooter mix={[showcaseCardFooter, notificationFooter]}>
          <p role="status" mix={notificationStatus}>
            {changed ? 'Unsaved changes' : `${activeCount} of ${notifications.length} alerts enabled`}
          </p>
          <Button
            size="sm"
            disabled={!changed}
            mix={on('click', () => {
              saved = [...draft]
              handle.update()
            })}
          >
            Save preferences
          </Button>
        </CardFooter>
      </Card>
    )
  }
})
