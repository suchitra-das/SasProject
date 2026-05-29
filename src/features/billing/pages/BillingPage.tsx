import BillingSummary from '../components/BillingSummary'

const BillingPage = () => {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 p-6">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-semibold mb-4">Billing..</h1>
        <p className="text-slate-600 mb-6">Manage invoices, subscriptions and payment methods.</p>
        <BillingSummary />
      </div>
    </main>
  )
}

export default BillingPage
