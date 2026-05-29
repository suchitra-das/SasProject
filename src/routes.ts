import { billingsRoutes } from './features/billing/routes'

export const appRoutes = [...billingsRoutes]
export const defaultRoute = appRoutes[0]
export const routeByPath = new Map(appRoutes.map((route) => [route.path, route]))

