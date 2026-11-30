import { css, type Handle } from 'remix/component'

import { Progress } from '#app/ui/progress.tsx'

export function ProgressDemo(handle: Handle) {
  let progress = 13

  handle.queueTask(() => {
    let timer = setTimeout(() => {
      progress = 66
      void handle.update()
    }, 500)
    handle.signal.addEventListener('abort', () => clearTimeout(timer))
  })

  return () => <Progress value={progress} mix={css({ width: '60%' })} />
}
