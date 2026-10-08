import { css, type CSSMixinDescriptor, type Handle, type Props, type RemixNode } from 'remix/component'

import { Label } from './label.tsx'
import { Separator } from './separator.tsx'

export type FieldOrientation = 'vertical' | 'horizontal' | 'responsive'

export interface FieldSetProps extends Props<'fieldset'> {}

export interface FieldLegendProps extends Props<'legend'> {
  variant?: 'legend' | 'label'
}

export interface FieldGroupProps extends Props<'div'> {}

export interface FieldProps extends Props<'div'> {
  orientation?: FieldOrientation
}

export interface FieldContentProps extends Props<'div'> {}

export interface FieldLabelProps extends Props<'label'> {}

export interface FieldTitleProps extends Props<'div'> {}

export interface FieldDescriptionProps extends Props<'p'> {}

export interface FieldSeparatorProps extends Props<'div'> {}

export interface FieldErrorProps extends Props<'div'> {
  errors?: Array<{ message?: string } | undefined>
}

const fieldSetStyles = css({
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
  '&:has(>[data-slot="checkbox-group"])': { gap: '0.75rem' },
  '&:has(>[data-slot="radio-group"])': { gap: '0.75rem' },
})

export function FieldSet(handle: Handle<FieldSetProps>) {
  return () => {
    let { mix, ...props } = handle.props
    return <fieldset data-slot="field-set" {...props} mix={[fieldSetStyles, mix]} />
  }
}

const fieldLegendStyles = css({
  marginBottom: '0.75rem',
  fontWeight: 500,
  '&[data-variant="legend"]': { fontSize: '1rem', lineHeight: 1.5 },
  '&[data-variant="label"]': { fontSize: '0.875rem', lineHeight: 'calc(1.25 / 0.875)' },
})

export function FieldLegend(handle: Handle<FieldLegendProps>) {
  return () => {
    let { variant = 'legend', mix, ...props } = handle.props
    return (
      <legend
        data-slot="field-legend"
        data-variant={variant}
        {...props}
        mix={[fieldLegendStyles, mix]}
      />
    )
  }
}

const fieldGroupStyles = css({
  containerType: 'inline-size',
  containerName: 'field-group',
  display: 'flex',
  width: '100%',
  flexDirection: 'column',
  gap: '1.75rem',
  '&[data-slot="checkbox-group"]': { gap: '0.75rem' },
  '& > [data-slot="field-group"]': { gap: '1rem' },
})

export function FieldGroup(handle: Handle<FieldGroupProps>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="field-group" {...props} mix={[fieldGroupStyles, mix]} />
  }
}

const fieldBase = css({
  display: 'flex',
  width: '100%',
  gap: '0.75rem',
  '&[data-invalid="true"]': { color: 'var(--destructive)' },
})

/** `@md/field-group:` — the nearest `FieldGroup` container is at least 28rem wide. */
const md = '@container field-group (min-width: 28rem)'

/*
 * Tailwind's `[&>*]:w-full` beats the children's own width utilities (`w-fit` on FieldLabel,
 * SelectTrigger, …). Each child's styles live in a later cascade layer here, so the child rules
 * are `!important` to keep shadcn's precedence.
 */
const childFullWidth = {
  '& > *': { width: '100% !important' },
  '& > .sr-only': { width: 'auto !important' },
}

const fieldOrientations: Record<FieldOrientation, CSSMixinDescriptor> = {
  vertical: css({
    flexDirection: 'column',
    ...childFullWidth,
  }),
  horizontal: css({
    flexDirection: 'row',
    alignItems: 'center',
    '& > [data-slot="field-label"]': { flex: '1 1 auto' },
    '&:has(>[data-slot="field-content"])': { alignItems: 'flex-start' },
    '&:has(>[data-slot="field-content"]) > :is([role="checkbox"], [role="radio"])': {
      marginTop: '1px',
    },
  }),
  responsive: css({
    flexDirection: 'column',
    ...childFullWidth,
    [md]: {
      flexDirection: 'row',
      alignItems: 'center',
      '& > *': { width: 'auto !important' },
      '& > [data-slot="field-label"]': { flex: '1 1 auto' },
      '&:has(>[data-slot="field-content"])': { alignItems: 'flex-start' },
      '&:has(>[data-slot="field-content"]) > :is([role="checkbox"], [role="radio"])': {
        marginTop: '1px',
      },
    },
  }),
}

/** The `fieldVariants()` of shadcn/ui, as a mix. */
export function fieldVariants({ orientation = 'vertical' }: { orientation?: FieldOrientation } = {}) {
  return [fieldBase, fieldOrientations[orientation]]
}

export function Field(handle: Handle<FieldProps>) {
  return () => {
    let { orientation = 'vertical', mix, ...props } = handle.props
    return (
      <div
        role="group"
        data-slot="field"
        data-orientation={orientation}
        {...props}
        mix={[fieldVariants({ orientation }), mix]}
      />
    )
  }
}

const fieldContentStyles = css({
  display: 'flex',
  flex: '1 1 0%',
  flexDirection: 'column',
  gap: '0.375rem',
  lineHeight: 1.375,
})

export function FieldContent(handle: Handle<FieldContentProps>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="field-content" {...props} mix={[fieldContentStyles, mix]} />
  }
}

const fieldLabelStyles = css({
  display: 'flex',
  width: 'fit-content',
  gap: '0.5rem',
  lineHeight: 1.375,
  '[data-slot="field"][data-disabled="true"] &': { opacity: 0.5 },
  '&:has(>[data-slot="field"])': {
    width: '100%',
    flexDirection: 'column',
    borderRadius: 'calc(var(--radius) - 2px)',
    borderWidth: '1px',
  },
  '& > [data-slot="field"]': { padding: '1rem' },
  '&:has([data-state="checked"])': {
    borderColor: 'var(--primary)',
    backgroundColor: 'color-mix(in oklab, var(--primary) 5%, transparent)',
  },
  '.dark &:has([data-state="checked"])': {
    backgroundColor: 'color-mix(in oklab, var(--primary) 10%, transparent)',
  },
})

export function FieldLabel(handle: Handle<FieldLabelProps>) {
  return () => {
    let { mix, ...props } = handle.props
    return <Label data-slot="field-label" {...props} mix={[fieldLabelStyles, mix]} />
  }
}

const fieldTitleStyles = css({
  display: 'flex',
  width: 'fit-content',
  alignItems: 'center',
  gap: '0.5rem',
  fontSize: '0.875rem',
  lineHeight: 1.375,
  fontWeight: 500,
  '[data-slot="field"][data-disabled="true"] &': { opacity: 0.5 },
})

export function FieldTitle(handle: Handle<FieldTitleProps>) {
  return () => {
    let { mix, ...props } = handle.props
    return <div data-slot="field-label" {...props} mix={[fieldTitleStyles, mix]} />
  }
}

const fieldDescriptionStyles = css({
  fontSize: '0.875rem',
  lineHeight: 1.5,
  fontWeight: 400,
  color: 'var(--muted-foreground)',
  '[data-slot="field"]:has([data-orientation="horizontal"]) &': { textWrap: 'balance' },
  '&:last-child': { marginTop: 0 },
  '&:nth-last-child(2)': { marginTop: '-0.25rem' },
  '[data-variant="legend"] + &': { marginTop: '-0.375rem' },
  '& > a': { textDecorationLine: 'underline', textUnderlineOffset: '4px' },
  '& > a:hover': { color: 'var(--primary)' },
})

export function FieldDescription(handle: Handle<FieldDescriptionProps>) {
  return () => {
    let { mix, ...props } = handle.props
    return <p data-slot="field-description" {...props} mix={[fieldDescriptionStyles, mix]} />
  }
}

const fieldSeparatorStyles = css({
  position: 'relative',
  marginBlock: '-0.5rem',
  height: '1.25rem',
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  '[data-slot="field-group"][data-variant="outline"] &': { marginBottom: '-0.5rem' },
})

const fieldSeparatorLineStyles = css({ position: 'absolute', inset: 0, top: '50%' })

const fieldSeparatorContentStyles = css({
  position: 'relative',
  marginInline: 'auto',
  display: 'block',
  width: 'fit-content',
  backgroundColor: 'var(--background)',
  paddingInline: '0.5rem',
  color: 'var(--muted-foreground)',
})

export function FieldSeparator(handle: Handle<FieldSeparatorProps>) {
  return () => {
    let { children, mix, ...props } = handle.props
    let hasContent = children != null && children !== false && children !== ''
    return (
      <div
        data-slot="field-separator"
        data-content={hasContent}
        {...props}
        mix={[fieldSeparatorStyles, mix]}
      >
        <Separator mix={fieldSeparatorLineStyles} />
        {hasContent && (
          <span data-slot="field-separator-content" mix={fieldSeparatorContentStyles}>
            {children}
          </span>
        )}
      </div>
    )
  }
}

const fieldErrorStyles = css({
  fontSize: '0.875rem',
  lineHeight: 'calc(1.25 / 0.875)',
  fontWeight: 400,
  color: 'var(--destructive)',
})

const fieldErrorListStyles = css({
  marginLeft: '1rem',
  display: 'flex',
  listStyleType: 'disc',
  flexDirection: 'column',
  gap: '0.25rem',
})

export function FieldError(handle: Handle<FieldErrorProps>) {
  return () => {
    let { children, errors, mix, ...props } = handle.props

    let content: RemixNode = children
    if (!children) {
      let uniqueErrors = [...new Map(errors?.map((error) => [error?.message, error])).values()]
      if (uniqueErrors.length === 1) {
        content = uniqueErrors[0]?.message
      } else if (uniqueErrors.length > 1) {
        content = (
          <ul mix={fieldErrorListStyles}>
            {uniqueErrors.map((error, index) => error?.message && <li key={index}>{error.message}</li>)}
          </ul>
        )
      }
    }

    if (!content) return null

    return (
      <div role="alert" data-slot="field-error" {...props} mix={[fieldErrorStyles, mix]}>
        {content}
      </div>
    )
  }
}
