import type { BillingPlan, Invoice } from '../types'

const currentPlan: BillingPlan = {
  name: 'Growth',
  pricePerMonth: '$79',
  features: ['Unlimited projects', 'Priority email support', 'Team analytics'],
}

const invoices: Invoice[] = [
  { id: 'INV-0012', date: 'May 15, 2026', amount: '$79.00', status: 'paid' },
  { id: 'INV-0011', date: 'Apr 15, 2026', amount: '$79.00', status: 'paid' },
]

function BillingSummary() {
  return (
    <section className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold">Current plan</h2>
        <p className="mt-2 text-slate-600">{currentPlan.name} — {currentPlan.pricePerMonth} / month</p>
        <ul className="mt-4 grid gap-2 text-slate-700 sm:grid-cols-2">
          {currentPlan.features.map((feature) => (
            <li key={feature} className="rounded-2xl bg-slate-50 p-3">{feature}</li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="text-xl font-semibold mb-3">Recent invoices</h3>
        <div className="space-y-3">
          {invoices.map((invoice) => (
            <div key={invoice.id} className="rounded-2xl bg-slate-50 p-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-medium">{invoice.id}</p>
                  <p className="text-sm text-slate-500">{invoice.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{invoice.amount}</p>
                  <p className="text-sm text-slate-600">{invoice.status}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default BillingSummary
