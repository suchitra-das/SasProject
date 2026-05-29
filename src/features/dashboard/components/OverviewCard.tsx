import type { DashboardStats } from '../types'

const stats: DashboardStats = {
  monthlyRevenue: '$48,200',
  activeUsers: 1_240,
  churnRate: '3.4%',
}

function OverviewCard() {
  return (
    <section className="rounded-3xl bg-white shadow-sm border border-slate-200 p-6">
      <h2 className="text-2xl font-semibold mb-4">Quick overview</h2>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Monthly revenue</p>
          <p className="mt-3 text-3xl font-semibold">{stats.monthlyRevenue}</p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Active users</p>
          <p className="mt-3 text-3xl font-semibold">{stats.activeUsers}</p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-4">
          <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Churn rate</p>
          <p className="mt-3 text-3xl font-semibold">{stats.churnRate}</p>
        </div>
      </div>
    </section>
  )
}

export default OverviewCard
