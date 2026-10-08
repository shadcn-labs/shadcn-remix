import { css, type Handle } from 'remix/component'

import { LoaderIcon, type IconProps } from '#app/ui/icons.tsx'

const spin = css({ animation: 'spin 1s linear infinite' })

function Spinner(handle: Handle<IconProps>) {
  return () => {
    let { mix, ...props } = handle.props
    return (
      <LoaderIcon
        role="status"
        aria-label="Loading"
        size={16}
        class="size-4"
        {...props}
        mix={[spin, mix]}
      />
    )
  }
}

export function SpinnerCustom() {
  return () => (
    <div mix={css({ display: 'flex', alignItems: 'center', gap: '1rem' })}>
      <Spinner />
    </div>
  )
}
