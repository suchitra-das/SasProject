import { useState } from 'react'
import type { AppSettings } from '../types'

function SettingsForm() {
  const [settings, setSettings] = useState<AppSettings>({
    companyName: 'Acme SaaS',
    timezone: 'GMT',
    notificationsEnabled: true,
  })

  const handleToggle = () => {
    setSettings((current) => ({
      ...current,
      notificationsEnabled: !current.notificationsEnabled,
    }))
  }

  return (
    <form className="space-y-6 rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
      <div>
        <label className="block text-sm font-medium text-slate-700">Company name</label>
        <input
          type="text"
          className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 focus:border-slate-500 focus:outline-none"
          value={settings.companyName}
          onChange={(event) => setSettings({ ...settings, companyName: event.target.value })}
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700">Timezone</label>
        <input
          type="text"
          className="mt-2 w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 focus:border-slate-500 focus:outline-none"
          value={settings.timezone}
          onChange={(event) => setSettings({ ...settings, timezone: event.target.value })}
        />
      </div>
      <div className="flex items-center gap-3">
        <input
          id="notifications"
          type="checkbox"
          checked={settings.notificationsEnabled}
          onChange={handleToggle}
          className="h-5 w-5 rounded border-slate-300 text-slate-900"
        />
        <label htmlFor="notifications" className="text-sm text-slate-700">
          Enable notifications
        </label>
      </div>
      <button type="button" className="rounded-2xl bg-slate-900 px-4 py-3 text-white transition hover:bg-slate-700">
        Save settings
      </button>
    </form>
  )
}

export default SettingsForm
