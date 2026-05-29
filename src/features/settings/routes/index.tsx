import { lazy } from 'react'

const SettingsPage = lazy(() => import('../page'))

const settingsRoutes = [
  {
    path: '/settings',
    element: <SettingsPage />,
  },
]

export { settingsRoutes }
