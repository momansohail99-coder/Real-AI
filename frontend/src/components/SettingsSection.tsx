import { useEffect, useState } from 'react'
import { fetchSettings, updateSettings } from '../lib/settingsApi'
import type { UserSettings } from '../types/settings'
import '../styles/settings.css'

const DEFAULT_SETTINGS: UserSettings = {
  name: '',
  email: '',
  workspaceName: '',
  defaultTool: 'writer',
  emailNotifications: true,
  productUpdates: false,
  timezone: 'UTC',
}

export function SettingsSection() {
  const [form, setForm] = useState<UserSettings>(DEFAULT_SETTINGS)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [savedMessage, setSavedMessage] = useState<string | null>(null)

  useEffect(() => {
    fetchSettings()
      .then((data) => {
        setForm(data)
        setError(null)
      })
      .catch((err) => {
        setError(err instanceof Error ? err.message : 'settings_load_failed')
      })
      .finally(() => {
        setIsLoading(false)
      })
  }, [])

  const onSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSaving(true)
    setSavedMessage(null)
    setError(null)
    try {
      const updated = await updateSettings(form)
      setForm(updated)
      setSavedMessage('Settings saved successfully.')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'settings_save_failed')
    } finally {
      setIsSaving(false)
    }
  }

  if (isLoading) {
    return <main className="dashboard-main settings-page">Loading settings...</main>
  }

  return (
    <main className="dashboard-main settings-page">
      <div className="settings-wrap">
        <h1 className="settings-title">Settings</h1>
        <p className="settings-subtitle">Manage your account preferences.</p>

        {error ? <p className="settings-error">{error}</p> : null}
        {savedMessage ? <p className="settings-success">{savedMessage}</p> : null}

        <form className="settings-form" onSubmit={onSave}>
          <label className="settings-label">
            Name
            <input
              className="settings-input"
              value={form.name}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, name: event.target.value }))
              }
              required
            />
          </label>

          <label className="settings-label">
            Email
            <input className="settings-input" value={form.email} disabled />
          </label>

          <label className="settings-label">
            Workspace Name
            <input
              className="settings-input"
              value={form.workspaceName}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, workspaceName: event.target.value }))
              }
              required
            />
          </label>

          <label className="settings-label">
            Default Tool
            <select
              className="settings-input"
              value={form.defaultTool}
              onChange={(event) =>
                setForm((prev) => ({
                  ...prev,
                  defaultTool: event.target.value as UserSettings['defaultTool'],
                }))
              }
            >
              <option value="writer">Writer</option>
              <option value="image">Image</option>
              <option value="code">Code</option>
              <option value="data">Data</option>
            </select>
          </label>

          <label className="settings-label">
            Timezone
            <input
              className="settings-input"
              value={form.timezone}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, timezone: event.target.value }))
              }
              required
            />
          </label>

          <label className="settings-check">
            <input
              type="checkbox"
              checked={form.emailNotifications}
              onChange={(event) =>
                setForm((prev) => ({
                  ...prev,
                  emailNotifications: event.target.checked,
                }))
              }
            />
            Email notifications
          </label>

          <label className="settings-check">
            <input
              type="checkbox"
              checked={form.productUpdates}
              onChange={(event) =>
                setForm((prev) => ({
                  ...prev,
                  productUpdates: event.target.checked,
                }))
              }
            />
            Product updates
          </label>

          <button className="settings-button" type="submit" disabled={isSaving}>
            {isSaving ? 'Saving...' : 'Save settings'}
          </button>
        </form>
      </div>
    </main>
  )
}
