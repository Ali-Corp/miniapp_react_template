import { lazy } from 'react'
import { createMemoryRouter } from 'react-router'
import { ROUTE_PATH } from './routePath'

const DashboardPage = lazy(() => import('src/pages/dashboard'))
const ErrorPage = lazy(() => import('src/pages/error'))
const PageA = lazy(() => import('src/pages/page-a'))
const PageB = lazy(() => import('src/pages/page-b'))
const PageC = lazy(() => import('src/pages/page-c'))

export const createAppRouter = () => {
  return createMemoryRouter([
    {
      path: ROUTE_PATH.home,
      element: <DashboardPage />,
      children: [
        {
          path: ROUTE_PATH.pageA,
          element: <PageA />,
        },
        {
          path: ROUTE_PATH.pageB,
          element: <PageB />,
        },
        {
          path: ROUTE_PATH.pageC,
          element: <PageC />,
        },
      ],
    },
    {
      path: ROUTE_PATH.error,
      element: <ErrorPage />,
    },
  ])
}
