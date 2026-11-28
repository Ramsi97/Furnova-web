import { useState } from 'react'
import { api } from '../lib/api'
import { SETTINGS_GROUPS } from './schema'
import { FieldGrid } from './fields'
import { useAdmin } from './AdminApp'
import { useToast } from './Toast'

export default function SettingsPage() {
  const { content, patch } = useAdmin()
  const toast = useToast()
  const [values, setValues] = useState(content.settings)
  const [saving, setSaving] = useState(false)
  const dirty = JSON.stringify(values) !== JSON.stringify(content.settings)

  const setValue = (name, v) => setValues((s) => ({ ...s, [name]: v }))

  const save = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      const saved = await api('/settings', { method: 'PUT', body: values, auth: true })
      patch('settings', saved)
      setValues(saved)
      toast('Settings saved')
    } catch (err) {
      toast(err.message, 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={save} className="pb-24">
      <h1 className="text-2xl font-semibold">Store Settings</h1>
      <p className="mt-1 text-sm text-muted">Text and photos used across the home page.</p>

      <div className="mt-6 space-y-6">
        {SETTINGS_GROUPS.map((g) => (
          <section key={g.title} className="rounded-xl border border-gray-200 bg-white p-5">
            <h2 className="font-semibold">{g.title}</h2>
            {g.help && <p className="text-xs text-muted">{g.help}</p>}
            <div className="mt-4">
              <FieldGrid fields={g.fields} values={values} setValue={setValue} />
            </div>
          </section>
        ))}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-gray-200 bg-white/95 backdrop-blur lg:left-64">
        <div className="mx-auto flex max-w-5xl items-center justify-end gap-3 px-4 py-3 sm:px-8">
          {dirty && <span className="mr-auto text-sm text-amber-600">You have unsaved changes</span>}
          <button type="button" disabled={!dirty || saving} onClick={() => setValues(content.settings)} className="btn-ghost py-2">
            Undo changes
          </button>
          <button type="submit" disabled={!dirty || saving} className="btn-brand py-2">
            {saving ? 'Saving…' : 'Save settings'}
          </button>
        </div>
      </div>
    </form>
  )
}
