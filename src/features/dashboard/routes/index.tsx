import { lazy } from 'react'

const DashboardPage = lazy(() => import('../page'))

const dashboardRoutes = [
  {
    path: '/dashboard',
    element: <DashboardPage />,
  },
]

export { dashboardRoutes }
