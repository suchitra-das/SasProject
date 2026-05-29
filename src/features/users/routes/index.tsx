import { lazy } from 'react'

const UsersPage = lazy(() => import('../page'))

const usersRoutes = [
  {
    path: '/users',
    element: <UsersPage />,
  },
]

export { usersRoutes }
