import { authRoutes } from './features/auth/routes'
import { billingsRoutes } from './features/billing/routes'
 
import { dashboardRoutes } from './features/dashboard/routes'
import { settingsRoutes } from './features/settings/routes'
import { usersRoutes } from './features/users/routes'

export const appRoutes = [
  ...dashboardRoutes,
  ...billingsRoutes,
  ...usersRoutes,
  ...settingsRoutes,
  ...authRoutes,
]
export const defaultRoute = appRoutes[0]
export const routeByPath = new Map(appRoutes.map((route) => [route.path, route]))

