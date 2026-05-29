import { lazy } from 'react'

const BillingsPage = lazy(() => import('../pages/BillingPage'))

const billingsRoutes = [
  {
    path: 'billing-and-payments',
    element: <BillingsPage />,
  },
]

export { billingsRoutes }
