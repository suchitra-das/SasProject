import { lazy } from 'react'

const BillingsPage = lazy(() => import('../page'))

const billingsRoutes = [
  {
    path: '/billing-and-payments',
    element: <BillingsPage />,
  },
]

export { billingsRoutes }
