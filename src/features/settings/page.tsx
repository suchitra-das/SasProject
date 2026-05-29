import SettingsForm from './components/SettingsForm'

function SettingsPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-semibold mb-4">Settings</h1>
        <p className="text-slate-600 mb-6">Configure account options, preferences, and integrations.</p>
        <SettingsForm />
      </div>
    </main>
  )
}

export default SettingsPage
