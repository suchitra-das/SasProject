

import { Suspense } from 'react'
import './App.css'
import { appRoutes } from './routes'
import { SidebarLayout } from './shared/layout'

const getActivePath = () => {
  const path = window.location.pathname.replace(/\/+$/, '')
  return path || '/dashboard'
}

const activeRoute = appRoutes.find((route) => route.path === getActivePath()) ?? appRoutes[0]

function App() {
  const page = activeRoute.path === '/auth' ? (
    activeRoute.element
  ) : (
    <SidebarLayout>{activeRoute.element}</SidebarLayout>
  )

  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      {page}
    </Suspense>
  )
}

export default App
