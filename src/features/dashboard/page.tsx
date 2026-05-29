import OverviewCard from './components/OverviewCard'

function DashboardPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-semibold mb-4">Dashboard</h1>
        <p className="text-slate-600 mb-6">Your product analytics and account summary in one place.</p>
        <OverviewCard />
      </div>
    </main>
  )
}

export default DashboardPage
