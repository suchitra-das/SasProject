import { useState, type ReactNode } from "react"

type SidebarLayoutProps = {
  sidebar?: ReactNode
  children?: ReactNode
}

const SidebarLayout = ({ sidebar, children }: SidebarLayoutProps) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 shadow-sm md:hidden">
        <span className="text-base font-semibold">Menu</span>
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 shadow-sm transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
          aria-label={isOpen ? "Close sidebar" : "Open sidebar"}
          aria-expanded={isOpen}
        >
          <div className="flex h-5 w-5 flex-col items-center justify-between">
            <span
              className={`block h-0.5 w-full rounded bg-slate-700 transition-transform duration-300 ${
                isOpen ? "translate-y-1.5 rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-full rounded bg-slate-700 transition-opacity duration-300 ${
                isOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-full rounded bg-slate-700 transition-transform duration-300 ${
                isOpen ? "-translate-y-1.5 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </header>

      <div className="relative flex">
        <aside
          className={`fixed inset-y-0 left-0 z-30 w-72 overflow-y-auto border-r border-slate-200 bg-white px-4 py-6 shadow-xl transition-transform duration-300 ease-in-out md:static md:translate-x-0 md:shadow-none ${
            isOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="hidden md:block">{sidebar ?? <div className="text-slate-600">Sidebar content</div>}</div>
          <div className="md:hidden">{sidebar ?? <div className="text-slate-600">Sidebar content</div>}</div>
        </aside>

        {isOpen && (
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-20 bg-slate-900/30 md:hidden"
            aria-label="Close sidebar overlay"
          />
        )}

        <main className="flex-1 p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

export default SidebarLayout
