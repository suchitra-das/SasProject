

import { Suspense } from 'react'
import './App.css'
import { appRoutes } from './routes'

const getActivePath = () => {
  const path = window.location.pathname.replace(/\/+$/, '')
  return path || '/dashboard'
}

const activeRoute = appRoutes.find((route) => route.path === getActivePath()) ?? appRoutes[0]

function App() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      {activeRoute.element}
    </Suspense>
  )
}

export default App
