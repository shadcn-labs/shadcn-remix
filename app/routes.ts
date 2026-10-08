import { get, route } from 'remix/routes'

export const routes = route({
  assets: get('/assets/*path'),
  home: '/',
  /** One example rendered alone, like ui.shadcn.com/view/new-york-v4/<name>. */
  view: get('/view/:name'),
  docs: route('docs', {
    index: '/',
    installation: '/installation',
    theming: '/theming',
    components: route('components', {
      index: '/',
      show: '/:slug',
    }),
  }),
  registry: route('r', {
    index: get('/registry.json'),
    item: get('/:name.json'),
  }),
})
