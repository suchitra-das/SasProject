import { useEffect, useState, type ReactNode } from "react"

type SidebarLayoutProps = {
  sidebar?: ReactNode
  children?: ReactNode
}

const defaultSidebar = (
  <nav className="space-y-1">
    <a className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-950" href="/dashboard">
      Dashboard
    </a>
    <a className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-950" href="/billing">
      Billing
    </a>
    <a className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-950" href="/users">
      Users
    </a>
    <a className="block rounded-md px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-950" href="/settings">
      Settings
    </a>
  </nav>
)

const SidebarLayout = ({ sidebar, children }: SidebarLayoutProps) => {
  const [isOpen, setIsOpen] = useState(() => {
    if (typeof window === "undefined") {
      return true
    }

    return window.matchMedia("(min-width: 768px)").matches
  })

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false)
      }
    }

    window.addEventListener("keydown", closeOnEscape)

    return () => window.removeEventListener("keydown", closeOnEscape)
  }, [])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="fixed left-4 top-4 z-50 flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
        aria-label={isOpen ? "Close sidebar" : "Open sidebar"}
        aria-expanded={isOpen}
        aria-controls="app-sidebar"
      >
        <span className="flex h-5 w-5 flex-col items-center justify-between" aria-hidden="true">
          <span
            className={`block h-0.5 w-full rounded bg-slate-700 transition-transform duration-300 ${
              isOpen ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-full rounded bg-slate-700 transition-opacity duration-300 ${
              isOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-full rounded bg-slate-700 transition-transform duration-300 ${
              isOpen ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </span>
      </button>

      <aside
        id="app-sidebar"
        className={`fixed inset-y-0 left-0 z-40 w-72 overflow-y-auto border-r border-slate-200 bg-white px-4 pb-6 pt-20 shadow-xl transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-6 px-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Workspace</p>
          <h2 className="mt-1 text-lg font-semibold text-slate-950">SaaS Project</h2>
        </div>

        {sidebar ?? defaultSidebar}
      </aside>

      {isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-30 bg-slate-900/30 md:hidden"
          aria-label="Close sidebar overlay"
        />
      )}

      <div
        className={`min-h-screen pt-14 transition-[margin] duration-300 ease-in-out md:pt-0 ${
          isOpen ? "md:ml-72" : "md:ml-0"
        }`}
      >
        {children}
      </div>
    </div>
  )
}

export default SidebarLayout
