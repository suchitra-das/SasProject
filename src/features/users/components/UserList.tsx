import type { User } from '../types'

const users: User[] = [
  { id: 'u1', name: 'Ava Johnson', email: 'ava@example.com', role: 'admin', status: 'active' },
  { id: 'u2', name: 'Noah Smith', email: 'noah@example.com', role: 'member', status: 'pending' },
  { id: 'u3', name: 'Mia Patel', email: 'mia@example.com', role: 'viewer', status: 'active' },
]

function UserList() {
  return (
    <section className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
      <h2 className="text-2xl font-semibold mb-4">Team members</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-50 text-left text-slate-600">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 bg-white">
            {users.map((user) => (
              <tr key={user.id}>
                <td className="px-4 py-3 font-medium text-slate-900">{user.name}</td>
                <td className="px-4 py-3 text-slate-600">{user.email}</td>
                <td className="px-4 py-3 text-slate-600">{user.role}</td>
                <td className="px-4 py-3 text-slate-600">{user.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default UserList
