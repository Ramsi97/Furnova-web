import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'
import { api } from '../lib/api'
import { FieldGrid } from './fields'

// Slide-over form used to add or edit one item of a section.
export default function ItemForm({ section, item, onSave, onClose }) {
  const [values, setValues] = useState(item)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const uploads = useRef([]) // images uploaded while this form was open
  const isNew = !item.id

  const setValue = (name, v) => setValues((s) => ({ ...s, [name]: v }))

  // Uploaded images that ended up unused (replaced or form cancelled) are
  // deleted on the server; it keeps any image that is still in use.
  const discardUnused = (kept) => {
    for (const url of uploads.current) {
      if (url !== kept[section.image]) {
        api(`/upload/${url.split('/').pop()}`, { method: 'DELETE', auth: true }).catch(() => {})
      }
    }
  }

  const close = () => {
    discardUnused(item)
    onClose()
  }

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const submit = async (e) => {
    e.preventDefault()
    const missingImage = section.fields.find((f) => f.type === 'image' && f.required && !values[f.name])
    if (missingImage) {
      setError(`Please add the ${missingImage.label.toLowerCase()}.`)
      return
    }
    const clean = { ...values }
    for (const f of section.fields) {
      if (f.type === 'lines') clean[f.name] = (clean[f.name] || []).map((s) => s.trim()).filter(Boolean)
    }
    setSaving(true)
    setError('')
    try {
      await onSave(clean)
      discardUnused(clean)
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/40" onClick={close} />
      <form onSubmit={submit} className="relative flex h-full w-full max-w-xl flex-col bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-200 px-6 py-4">
          <h2 className="text-lg font-semibold">
            {isNew ? 'Add' : 'Edit'} · {section.label}
          </h2>
          <button type="button" onClick={close} aria-label="Close" className="rounded-full p-1 hover:bg-gray-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          <FieldGrid
            fields={section.fields}
            values={values}
            setValue={setValue}
            round={section.round}
            onUploaded={(url) => uploads.current.push(url)}
          />
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-gray-200 px-6 py-4">
          {error && <p className="mr-auto text-sm text-red-600">{error}</p>}
          <button type="button" onClick={close} className="btn-ghost py-2">
            Cancel
          </button>
          <button type="submit" disabled={saving} className="btn-brand py-2">
            {saving ? 'Saving…' : isNew ? 'Add' : 'Save changes'}
          </button>
        </div>
      </form>
    </div>
  )
}
