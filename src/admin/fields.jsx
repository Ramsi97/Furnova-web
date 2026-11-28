import { useRef, useState } from 'react'
import { ImagePlus, Link2, LoaderCircle, Trash2, Upload } from 'lucide-react'
import { imageUrl, uploadImage } from '../lib/api'

const toLocalInput = (iso) => {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  const off = d.getTimezoneOffset() * 60000
  return new Date(d.getTime() - off).toISOString().slice(0, 16)
}
const fromLocalInput = (v) => (v ? new Date(v).toISOString() : '')

export function ImageField({ value, onChange, onUploaded, round = false }) {
  const inputRef = useRef(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [dragging, setDragging] = useState(false)
  const [showUrl, setShowUrl] = useState(false)

  const handleFile = async (file) => {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('Please choose an image file (JPG, PNG, WEBP).')
      return
    }
    setError('')
    setBusy(true)
    try {
      const { url } = await uploadImage(file)
      onUploaded?.(url)
      onChange(url)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  const onDrop = (e) => {
    e.preventDefault()
    setDragging(false)
    handleFile(e.dataTransfer.files?.[0])
  }

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`relative flex items-center gap-4 rounded-xl border-2 border-dashed p-3 transition ${dragging ? 'border-brand bg-brand-light' : 'border-gray-200 bg-gray-50'}`}
      >
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={`relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden bg-white text-gray-400 ring-1 ring-gray-200 transition hover:ring-brand ${round ? 'rounded-full' : 'rounded-lg'}`}
          aria-label={value ? 'Change image' : 'Upload image'}
        >
          {value ? (
            <img src={imageUrl(value)} alt="" className="h-full w-full object-cover" />
          ) : (
            <ImagePlus className="h-8 w-8" strokeWidth={1.4} />
          )}
          {busy && (
            <span className="absolute inset-0 flex items-center justify-center bg-white/80">
              <LoaderCircle className="h-6 w-6 animate-spin text-brand" />
            </span>
          )}
        </button>

        <div className="min-w-0 flex-1 text-sm">
          <p className="font-medium text-ink">{busy ? 'Uploading…' : value ? 'Image ready' : 'No image yet'}</p>
          <p className="text-xs text-gray-500">Drag a photo here, or use the buttons. Max 8 MB.</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" disabled={busy} onClick={() => inputRef.current?.click()} className="inline-flex items-center gap-1.5 rounded-md bg-brand px-3 py-1.5 text-xs font-medium text-white hover:bg-brand-dark disabled:opacity-60">
              <Upload className="h-3.5 w-3.5" /> {value ? 'Replace' : 'Upload'}
            </button>
            <button type="button" onClick={() => setShowUrl((v) => !v)} className="inline-flex items-center gap-1.5 rounded-md border border-gray-300 bg-white px-3 py-1.5 text-xs font-medium hover:bg-gray-50">
              <Link2 className="h-3.5 w-3.5" /> Use a link
            </button>
            {value && (
              <button type="button" onClick={() => onChange('')} className="inline-flex items-center gap-1.5 rounded-md border border-red-200 bg-white px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50">
                <Trash2 className="h-3.5 w-3.5" /> Remove
              </button>
            )}
          </div>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            handleFile(e.target.files?.[0])
            e.target.value = ''
          }}
        />
      </div>
      {showUrl && (
        <input
          className="input mt-2"
          placeholder="https://example.com/photo.jpg"
          value={value?.startsWith('/uploads/') ? '' : value || ''}
          onChange={(e) => onChange(e.target.value.trim())}
        />
      )}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  )
}

export function Field({ field, value, onChange, onUploaded, round }) {
  const id = `f-${field.name}`
  const label = (
    <label htmlFor={id} className="mb-1 block text-sm font-medium text-ink">
      {field.label}
      {field.required && <span className="text-red-500"> *</span>}
    </label>
  )
  const hint = field.hint && <p className="mt-1 text-xs text-gray-500">{field.hint}</p>

  if (field.type === 'checkbox') {
    return (
      <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-200 px-3 py-2.5 text-sm hover:bg-gray-50">
        <input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-brand" />
        {field.label}
      </label>
    )
  }

  let input
  switch (field.type) {
    case 'image':
      return (
        <div>
          <span className="mb-1 block text-sm font-medium text-ink">
            {field.label}
            {field.required && <span className="text-red-500"> *</span>}
          </span>
          <ImageField value={value} onChange={onChange} onUploaded={onUploaded} round={round} />
          {hint}
        </div>
      )
    case 'textarea':
      input = <textarea id={id} rows={4} className="input resize-y" value={value ?? ''} onChange={(e) => onChange(e.target.value)} required={field.required} />
      break
    case 'lines':
      input = (
        <textarea
          id={id}
          rows={5}
          className="input resize-y"
          value={(value || []).join('\n')}
          onChange={(e) => onChange(e.target.value.split('\n'))}
        />
      )
      break
    case 'number':
      input = (
        <input
          id={id}
          type="number"
          className="input"
          step={field.step || '1'}
          min={field.min}
          max={field.max}
          value={value ?? ''}
          required={field.required}
          onChange={(e) => onChange(e.target.value === '' ? '' : Number(e.target.value))}
        />
      )
      break
    case 'select':
      input = (
        <select id={id} className="input" value={value ?? ''} onChange={(e) => onChange(e.target.value)}>
          {field.options.map(([v, l]) => (
            <option key={v} value={v}>
              {l}
            </option>
          ))}
        </select>
      )
      break
    case 'date':
      input = <input id={id} type="date" className="input" value={value ?? ''} onChange={(e) => onChange(e.target.value)} />
      break
    case 'datetime':
      input = (
        <input id={id} type="datetime-local" className="input" value={toLocalInput(value)} onChange={(e) => onChange(fromLocalInput(e.target.value))} />
      )
      break
    default:
      input = (
        <>
          <input
            id={id}
            type="text"
            className="input"
            placeholder={field.placeholder}
            value={value ?? ''}
            required={field.required}
            list={field.suggestions?.length ? `${id}-list` : undefined}
            onChange={(e) => onChange(e.target.value)}
          />
          {field.suggestions?.length > 0 && (
            <>
              <datalist id={`${id}-list`}>
                {field.suggestions.map((s) => (
                  <option key={s} value={s} />
                ))}
              </datalist>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {field.suggestions.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => onChange(s)}
                    className={`rounded-full px-2.5 py-1 text-xs transition ${value === s ? 'bg-brand text-white' : 'bg-gray-100 text-ink hover:bg-gray-200'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </>
          )}
        </>
      )
  }
  return (
    <div>
      {label}
      {input}
      {hint}
    </div>
  )
}

// Lay fields out in a 2-column grid; fields marked `half` share a row.
export function FieldGrid({ fields, values, setValue, onUploaded, round }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {fields.map((f) => (
        <div key={f.name} className={f.half ? '' : 'sm:col-span-2'}>
          <Field field={f} value={values[f.name]} onChange={(v) => setValue(f.name, v)} onUploaded={onUploaded} round={round} />
        </div>
      ))}
    </div>
  )
}
