import { css, type Handle } from 'remix/component'

import { Loader2Icon, type IconProps } from './icons.tsx'

const spin = css({ animation: 'spin 1s linear infinite' })

/**
 * shadcn's `size-4 animate-spin`. The default 16px size is the SVG's `width`/`height`
 * attributes, so parent rules such as Badge's `[&>svg]:size-3` and any `mix` size win over it,
 * exactly like Tailwind specificity does for `size-4`. The `size-4` class keeps the spinner out
 * of `[class*="size-"]` icon-sizing rules (Button, Empty, Item…), as in shadcn.
 */
export function Spinner(handle: Handle<IconProps>) {
  return () => {
    let { class: className, mix, ...props } = handle.props
    return (
      <Loader2Icon
        role="status"
        aria-label="Loading"
        size={16}
        class={className ? `size-4 ${className}` : 'size-4'}
        {...props}
        mix={[spin, mix]}
      />
    )
  }
}
