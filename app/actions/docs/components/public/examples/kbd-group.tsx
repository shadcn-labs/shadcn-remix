import { css } from 'remix/component'

import { Kbd, KbdGroup } from '#app/ui/kbd.tsx'

export function KbdGroupExample() {
  return () => (
    <div mix={css({ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' })}>
      <p
        mix={css({
          fontSize: '0.875rem',
          lineHeight: 'calc(1.25 / 0.875)',
          color: 'var(--muted-foreground)',
        })}
      >
        Use{' '}
        <KbdGroup>
          <Kbd>Ctrl + B</Kbd>
          <Kbd>Ctrl + K</Kbd>
        </KbdGroup>{' '}
        to open the command palette
      </p>
    </div>
  )
}
