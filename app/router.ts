import { render } from 'remix/middleware/render'
import { staticFiles } from 'remix/middleware/static'
import { createRouter, type MiddlewareContext } from 'remix/router'

import controller from './actions/controller.tsx'
import docsComponentsController from './actions/docs/components/controller.tsx'
import docsController from './actions/docs/controller.tsx'
import { notFound } from './actions/not-found.tsx'
import registryController from './actions/registry/controller.ts'
import { assets } from './assets.ts'
import { routes } from './routes.ts'

const renderMiddleware = render({ assets })
export type AppContext = MiddlewareContext<[typeof renderMiddleware]>

declare module 'remix' {
  interface RouterTypes {
    context: AppContext
  }
}

export const router = createRouter<AppContext>({
  middleware: [staticFiles('./public', { index: false }), renderMiddleware],
  defaultHandler: notFound,
})

router.map(routes, controller)
router.map(routes.docs, docsController)
router.map(routes.docs.components, docsComponentsController)
router.map(routes.registry, registryController)
