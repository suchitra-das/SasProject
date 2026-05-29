import { lazy } from 'react'

const BillingsPage = lazy(() => import('../page'))

const billingsRoutes = [
  {
    path: '/billing',
    element: <BillingsPage />,
  },
]

export { billingsRoutes }
