import { lazy } from 'react'

const AuthPage = lazy(() => import('../page'))

const authRoutes = [
  {
    path: '/sign-in',
    element: <AuthPage />,
  },
]

export { authRoutes }
