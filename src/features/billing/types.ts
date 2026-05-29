export type BillingPlan = {
  name: string
  pricePerMonth: string
  features: string[]
}

export type Invoice = {
  id: string
  date: string
  amount: string
  status: 'paid' | 'pending' | 'overdue'
}
