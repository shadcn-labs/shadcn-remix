import { createController } from 'remix/router'

import { routes } from '../../routes.ts'
import { DocsOverviewPage } from './pages.tsx'

export default createController(routes.docs, {
  actions: {
    index(context) {
      return context.render(<DocsOverviewPage />)
    },
  },
})
