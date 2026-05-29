export type UserRole = 'admin' | 'member' | 'viewer'

export type User = {
  id: string
  name: string
  email: string
  role: UserRole
  status: 'active' | 'pending'
}
