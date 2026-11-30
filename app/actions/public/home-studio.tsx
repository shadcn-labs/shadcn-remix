import { css } from 'remix/component'

import { Badge } from '../../ui/badge.tsx'
import { Button, buttonVariants } from '../../ui/button.tsx'
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../ui/card.tsx'
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '../../ui/empty.tsx'
import { Field, FieldGroup, FieldLabel } from '../../ui/field.tsx'
import { AlertCircleIcon, ArrowRightIcon, LockKeyholeIcon, PlusIcon } from '../../ui/icons.tsx'
import { Input } from '../../ui/input.tsx'
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from '../../ui/item.tsx'
import { Separator } from '../../ui/separator.tsx'
import { showcaseCard, showcaseCardContent, showcaseCardFooter, showcaseCardHeader } from './showcase-card.ts'

// Showcase cards ported from the shadcn-cssinjs homepage (`app/(app)/(root)/cards`).

const fullWidth = css({ width: '100%' })
const footerStack = css({ flexDirection: 'column', gap: '1rem' })
const labelRow = css({ display: 'flex', alignItems: 'center', justifyContent: 'space-between' })
const forgotLink = css({
  fontSize: '0.75rem',
  lineHeight: 'calc(1 / 0.75)',
  fontWeight: 500,
  letterSpacing: '0.05em',
  textTransform: 'uppercase',
  color: 'var(--muted-foreground)',
  '&:hover': { color: 'var(--foreground)' },
})
const lineClamp1 = css({
  display: '-webkit-box',
  overflow: 'hidden',
  WebkitBoxOrient: 'vertical',
  WebkitLineClamp: '1',
})
const destructiveIcon = css({ color: 'var(--destructive)' })

export function AccountAccess() {
  return () => (
    <Card mix={showcaseCard}>
      <CardHeader mix={showcaseCardHeader}>
        <CardTitle>Account Access</CardTitle>
        <CardDescription>Update your credentials or re-authenticate.</CardDescription>
      </CardHeader>
      <CardContent mix={showcaseCardContent}>
        <FieldGroup>
          <Field>
            <FieldLabel htmlFor="email-address">Email Address</FieldLabel>
            <Input id="email-address" type="email" placeholder="artist@studio.inc" />
          </Field>
          <Field>
            <div mix={labelRow}>
              <FieldLabel htmlFor="current-password">Current Password</FieldLabel>
              <a href="#" mix={forgotLink}>
                Forgot?
              </a>
            </div>
            <Input id="current-password" type="password" placeholder="••••••••••••••••••••••••" />
          </Field>
        </FieldGroup>
      </CardContent>
      <CardFooter mix={[showcaseCardFooter, footerStack]}>
        <Button mix={fullWidth}>
          <LockKeyholeIcon />
          Update Security
        </Button>
        <Item variant="muted" href="#" mix={fullWidth}>
          <ItemMedia variant="icon">
            <AlertCircleIcon mix={destructiveIcon} />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>Danger Zone</ItemTitle>
            <ItemDescription mix={lineClamp1}>Archive account and remove catalog</ItemDescription>
          </ItemContent>
          <ArrowRightIcon />
        </Item>
      </CardFooter>
    </Card>
  )
}

/** A static 21×21 pattern drawn like a version-1 QR code. */
const QR_CELLS = [
  '111111100101101111111',
  '100000101001001000001',
  '101110101111101011101',
  '101110100100001011101',
  '101110101010101011101',
  '100000100111001000001',
  '111111101010101111111',
  '000000001101000000000',
  '101011111001111010110',
  '010100001110010101001',
  '111010111011101111010',
  '001101000101000010101',
  '110111101111010111011',
  '000000001001010001010',
  '111111101101111101001',
  '100000100010001001111',
  '101110101011101110100',
  '101110100110100010011',
  '101110101000111101110',
  '100000101101000011001',
  '111111101011101101111',
]

const qrContent = css({ display: 'flex', justifyContent: 'center', paddingTop: '1.5rem' })
const qrFrame = css({ borderRadius: '0.75rem', borderWidth: '1px', backgroundColor: 'white', padding: '1rem' })
const qrCode = css({ display: 'block', width: '10rem', height: '10rem', color: 'black' })
const centered = css({ textAlign: 'center' })
const balanced = css({ textWrap: 'balance' })

export function QrConnect() {
  return () => (
    <Card mix={showcaseCard}>
      <CardContent mix={[showcaseCardContent, qrContent]}>
        <div mix={qrFrame}>
          <svg
            viewBox="0 0 21 21"
            role="img"
            aria-label="Connect device QR code"
            shape-rendering="crispEdges"
            mix={qrCode}
          >
            <rect width="21" height="21" fill="white" />
            {QR_CELLS.flatMap((row, y) =>
              [...row].map((cell, x) =>
                cell === '1' ? <rect x={x} y={y} width="1" height="1" fill="currentColor" /> : null,
              ),
            )}
          </svg>
        </div>
      </CardContent>
      <CardHeader mix={[showcaseCardHeader, centered]}>
        <CardTitle>Scan to connect your mobile device</CardTitle>
        <CardDescription mix={balanced}>
          Open the Ledger mobile app and scan this code to link your device.
        </CardDescription>
      </CardHeader>
    </Card>
  )
}

export function EmptyDistributeTrack() {
  return () => (
    <Card mix={showcaseCard}>
      <CardContent mix={showcaseCardContent}>
        <Empty mix={css({ padding: '1rem' })}>
          <EmptyMedia variant="icon">
            <PlusIcon />
          </EmptyMedia>
          <EmptyHeader>
            <EmptyTitle>Distribute Track</EmptyTitle>
            <EmptyDescription>
              Upload your first master to start reaching listeners on Spotify, Apple Music, and more.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button>Create Release</Button>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  )
}

/** shadcn `Card size="sm"`, with the chart running to the card's edges. */
const analyticsCard = css({ paddingBottom: 0 })
const visitors = css({ display: 'flex', alignItems: 'center', gap: '0.5rem' })
const areaChart = css({ display: 'block', width: '100%', aspectRatio: '1 / 0.35', color: 'var(--chart-1)' })

const AREA_PATH = 'M0 52L18 40L36 46L54 70L72 50L100 49V86H0Z'
const STROKE_PATH = 'M0 52L18 40L36 46L54 70L72 50L100 49'

export function AnalyticsCard() {
  return () => (
    <Card data-size="sm" mix={[showcaseCard, analyticsCard]}>
      <CardHeader mix={showcaseCardHeader}>
        <CardTitle>Analytics</CardTitle>
        <CardDescription mix={visitors}>
          418.2K Visitors <Badge>+10%</Badge>
        </CardDescription>
        <CardAction>
          <a href="#" mix={buttonVariants({ variant: 'outline', size: 'sm' })}>
            View Analytics
          </a>
        </CardAction>
      </CardHeader>
      <svg viewBox="0 0 100 86" preserveAspectRatio="none" role="img" aria-label="Visitor trend" mix={areaChart}>
        <path d={AREA_PATH} fill="currentColor" opacity="0.28" />
        <path d={STROKE_PATH} fill="none" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke" />
      </svg>
    </Card>
  )
}

const usage = [
  { hour: '6a', kw: 1.2 },
  { hour: '8a', kw: 2.8 },
  { hour: '10a', kw: 3.1 },
  { hour: '12p', kw: 2.4 },
  { hour: '2p', kw: 3.4 },
  { hour: '4p', kw: 2.9 },
  { hour: '6p', kw: 3.8 },
  { hour: '8p', kw: 3.2 },
]
const maxUsage = Math.max(...usage.map(({ kw }) => kw))

const usageContent = css({ display: 'flex', flexDirection: 'column', gap: '1rem' })
const usageChart = css({ display: 'flex', height: '140px', width: '100%', alignItems: 'flex-end', gap: '0.5rem' })
const usageColumn = css({
  display: 'flex',
  height: '100%',
  flex: '1 1 0%',
  flexDirection: 'column',
  justifyContent: 'flex-end',
  gap: '0.375rem',
})
const usageBar = css({
  minHeight: '0.5rem',
  borderTopLeftRadius: '0.25rem',
  borderTopRightRadius: '0.25rem',
  backgroundColor: 'var(--chart-2)',
})
const usageLabel = css({
  textAlign: 'center',
  fontSize: '0.75rem',
  lineHeight: 'calc(1 / 0.75)',
  color: 'var(--muted-foreground)',
})
const statGrid = css({ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: '1rem' })
const stat = css({ display: 'flex', flexDirection: 'column', gap: '0.125rem' })
const statLabel = css({ fontSize: '0.875rem', lineHeight: 'calc(1.25 / 0.875)', color: 'var(--muted-foreground)' })
const statValue = css({
  fontSize: '1.125rem',
  lineHeight: 'calc(1.75 / 1.125)',
  fontWeight: 600,
  fontVariantNumeric: 'tabular-nums',
})

export function PowerUsage() {
  return () => (
    <Card mix={showcaseCard}>
      <CardHeader mix={showcaseCardHeader}>
        <CardTitle>Power Usage</CardTitle>
        <CardDescription>Whole Home</CardDescription>
      </CardHeader>
      <CardContent mix={[showcaseCardContent, usageContent]}>
        <div role="img" aria-label="Power usage by hour" mix={usageChart}>
          {usage.map(({ hour, kw }) => (
            <div mix={usageColumn}>
              <div mix={usageBar} style={{ height: `${(kw / maxUsage) * 100}%` }} />
              <span mix={usageLabel}>{hour}</span>
            </div>
          ))}
        </div>
        <Separator />
        <div mix={statGrid}>
          <div mix={stat}>
            <span mix={statLabel}>Currently Using</span>
            <span mix={statValue}>3.4 kW</span>
          </div>
          <div mix={stat}>
            <span mix={statLabel}>Solar Gen</span>
            <span mix={statValue}>+1.2 kW</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
