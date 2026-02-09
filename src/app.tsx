import { RouterProvider, createRouter } from '@tanstack/react-router'

import reportWebVitals from '@/report-web-vitals.ts'
import { routeTree } from '@/routeTree.gen.ts'
import '@/styles.css'

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

const router = createRouter({
  routeTree,
  context: {},
  defaultPreload: 'intent',
  scrollRestoration: true,
  defaultStructuralSharing: true,
  defaultPreloadStaleTime: 0,
})

export const App = () => {
  return <RouterProvider router={router}></RouterProvider>
}

reportWebVitals()
