import UserList from './components/UserList'

function UsersPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-semibold mb-4">Users</h1>
        <p className="text-slate-600 mb-6">View and manage your user base, roles, and invitations.</p>
        <UserList />
      </div>
    </main>
  )
}

export default UsersPage
