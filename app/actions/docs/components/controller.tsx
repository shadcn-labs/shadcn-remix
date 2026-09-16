import { createController } from 'remix/router'

import { routes } from '../../../routes.ts'
import { findComponentDoc } from '../../../ui/component-catalog.ts'
import { ComponentNotFoundPage, ComponentPage, ComponentsIndexPage } from './pages.tsx'

export default createController(routes.docs.components, {
  actions: {
    index(context) {
      return context.render(<ComponentsIndexPage />)
    },
    show(context) {
      let component = findComponentDoc(context.params.slug)
      if (!component) {
        return context.render(<ComponentNotFoundPage slug={context.params.slug} />, { status: 404 })
      }
      return context.render(<ComponentPage component={component} />)
    },
  },
})
