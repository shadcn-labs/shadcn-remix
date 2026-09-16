import { get, route } from 'remix/routes'

export const routes = route({
  assets: get('/assets/*path'),
  home: '/',
  docs: route('docs', {
    index: '/',
    components: route('components', {
      index: '/',
      show: '/:slug',
    }),
  }),
})
