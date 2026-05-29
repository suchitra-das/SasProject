import LoginForm from './components/LoginForm'

function AuthPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-semibold mb-4">Sign in</h1>
        <p className="text-slate-600 mb-6">Secure access for customers and administrators.</p>
        <LoginForm />
      </div>
    </main>
  )
}

export default AuthPage
