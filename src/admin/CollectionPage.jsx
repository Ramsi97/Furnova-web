import { useRef, useState } from 'react'
import { Navigate, useParams } from 'react-router-dom'
import { ArrowDown, ArrowUp, ImageOff, Images, LoaderCircle, Pencil, Plus, Search, Trash2 } from 'lucide-react'
import { api, imageUrl, uploadImage } from '../lib/api'
import { SECTIONS, emptyItem } from './schema'
import { useAdmin } from './AdminApp'
import { useToast } from './Toast'
import ItemForm from './ItemForm'

function Thumb({ src, round }) {
  const shape = round ? 'rounded-full' : 'rounded-lg'
  if (!src) {
    return (
      <span className={`flex h-16 w-16 shrink-0 flex-col items-center justify-center gap-0.5 bg-amber-50 text-amber-600 ${shape}`}>
        <ImageOff className="h-5 w-5" />
        <span className="text-[9px] font-medium">No photo</span>
      </span>
    )
  }
  return <img src={imageUrl(src)} alt="" className={`h-16 w-16 shrink-0 bg-gray-100 object-cover ${shape}`} />
}

export default function CollectionPage() {
  const { key } = useParams()
  const section = SECTIONS.find((s) => s.key === key)
  const { content, patch } = useAdmin()
  const toast = useToast()
  const [editing, setEditing] = useState(null)
  const [confirmId, setConfirmId] = useState(null)
  const [search, setSearch] = useState('')
  const [bulk, setBulk] = useState(null) // { done, total } while uploading many
  const bulkInput = useRef(null)

  if (!section) return <Navigate to="/admin" replace />
  const items = content[key] || []
  const currency = content.settings.currency || 'ETB'
  const formSection = {
    ...section,
    fields: section.fields.map((f) => ({
      ...f,
      label: f.label.replace('{currency}', currency),
      suggestions: f.suggest ? [...new Set(items.map((i) => i[f.name]?.trim()).filter(Boolean))].sort() : undefined,
    })),
  }

  const q = search.trim().toLowerCase()
  const visible = q
    ? items.filter((item, i) => [section.title(item, i), section.subtitle?.(item, i, content.settings)].some((v) => String(v ?? '').toLowerCase().includes(q)))
    : items

  // Upload many photos at once: one new item per photo, titled from the file
  // name. The owner can add details afterwards.
  const bulkAdd = async (files) => {
    const list = [...files].filter((f) => f.type.startsWith('image/'))
    if (!list.length) return
    const added = []
    let failed = 0
    for (let n = 0; n < list.length; n++) {
      setBulk({ done: n, total: list.length })
      try {
        const { url } = await uploadImage(list[n])
        const title = list[n].name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim()
        const created = await api(`/${key}`, {
          method: 'POST',
          auth: true,
          body: { ...emptyItem(section), [section.image]: url, title: title.charAt(0).toUpperCase() + title.slice(1) },
        })
        added.push(created)
      } catch {
        failed++
      }
    }
    setBulk(null)
    patch(key, [...items, ...added])
    if (added.length) toast(`${added.length} photo${added.length > 1 ? 's' : ''} added. Click each one to add a category.`)
    if (failed) toast(`${failed} photo${failed > 1 ? 's' : ''} could not be uploaded`, 'error')
  }

  const save = async (values) => {
    if (values.id) {
      const updated = await api(`/${key}/${values.id}`, { method: 'PUT', body: values, auth: true })
      patch(key, items.map((i) => (i.id === updated.id ? updated : i)))
      toast('Saved')
    } else {
      const created = await api(`/${key}`, { method: 'POST', body: values, auth: true })
      patch(key, [...items, created])
      toast('Added')
    }
    setEditing(null)
  }

  const remove = async (id) => {
    try {
      await api(`/${key}/${id}`, { method: 'DELETE', auth: true })
      patch(key, items.filter((i) => i.id !== id))
      toast('Deleted')
    } catch (err) {
      toast(err.message, 'error')
    }
    setConfirmId(null)
  }

  const move = async (index, dir) => {
    const next = [...items]
    const [it] = next.splice(index, 1)
    next.splice(index + dir, 0, it)
    patch(key, next)
    try {
      await api(`/${key}/order`, { method: 'PUT', body: { ids: next.map((i) => i.id) }, auth: true })
    } catch (err) {
      patch(key, items)
      toast(err.message, 'error')
    }
  }

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold">{section.label}</h1>
          <p className="mt-1 max-w-xl text-sm text-muted">{section.help}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {section.bulk && (
            <>
              <button type="button" disabled={!!bulk} className="btn-ghost py-2" onClick={() => bulkInput.current?.click()}>
                <Images className="h-4 w-4" /> Upload many photos
              </button>
              <input
                ref={bulkInput}
                type="file"
                accept="image/*"
                multiple
                className="hidden"
                onChange={(e) => {
                  bulkAdd(e.target.files)
                  e.target.value = ''
                }}
              />
            </>
          )}
          <button type="button" disabled={!!bulk} className="btn-brand py-2" onClick={() => setEditing(emptyItem(section))}>
            <Plus className="h-4 w-4" /> Add new
          </button>
        </div>
      </div>

      {bulk && (
        <div className="mt-4 rounded-xl border border-brand/20 bg-brand-light p-4">
          <p className="flex items-center gap-2 text-sm font-medium text-brand">
            <LoaderCircle className="h-4 w-4 animate-spin" /> Uploading photo {bulk.done + 1} of {bulk.total}…
          </p>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white">
            <div className="h-full rounded-full bg-brand transition-all" style={{ width: `${(bulk.done / bulk.total) * 100}%` }} />
          </div>
        </div>
      )}

      {items.length > 6 && (
        <label className="relative mt-6 block">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder={`Search ${section.label.toLowerCase()}…`} className="input pl-9" />
        </label>
      )}

      <ul className="mt-6 space-y-3">
        {visible.map((item) => {
          const i = items.indexOf(item)
          return (
          <li key={item.id} className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-3">
            {section.image && (
              <button type="button" onClick={() => setEditing(item)} aria-label="Change photo">
                <Thumb src={item[section.image]} round={section.round} />
              </button>
            )}
            <button type="button" onClick={() => setEditing(item)} className="min-w-0 flex-1 text-left">
              <p className="truncate font-medium">{section.title(item, i) || 'Untitled'}</p>
              <p className="truncate text-xs text-muted">{section.subtitle?.(item, i, content.settings)}</p>
            </button>

            {confirmId === item.id ? (
              <div className="flex items-center gap-2">
                <span className="hidden text-sm text-red-600 sm:inline">Delete?</span>
                <button type="button" onClick={() => remove(item.id)} className="rounded-md bg-red-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-red-700">
                  Yes, delete
                </button>
                <button type="button" onClick={() => setConfirmId(null)} className="rounded-md border border-gray-300 px-3 py-1.5 text-xs">
                  No
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1">
                <button type="button" disabled={i === 0 || !!q} onClick={() => move(i, -1)} className="rounded-md p-2 text-gray-500 hover:bg-gray-100 disabled:opacity-30" aria-label="Move up">
                  <ArrowUp className="h-4 w-4" />
                </button>
                <button type="button" disabled={i === items.length - 1 || !!q} onClick={() => move(i, 1)} className="rounded-md p-2 text-gray-500 hover:bg-gray-100 disabled:opacity-30" aria-label="Move down">
                  <ArrowDown className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => setEditing(item)} className="rounded-md p-2 text-gray-500 hover:bg-gray-100 hover:text-brand" aria-label="Edit">
                  <Pencil className="h-4 w-4" />
                </button>
                <button type="button" onClick={() => setConfirmId(item.id)} className="rounded-md p-2 text-gray-500 hover:bg-red-50 hover:text-red-600" aria-label="Delete">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            )}
          </li>
          )
        })}
      </ul>

      {q && !visible.length && <p className="mt-6 text-center text-sm text-muted">Nothing matches “{search}”.</p>}

      {!items.length && (
        <div className="mt-6 rounded-xl border-2 border-dashed border-gray-200 p-10 text-center text-sm text-muted">
          Nothing here yet. Click <b>Add new</b> to create the first one.
        </div>
      )}

      {editing && <ItemForm key={editing.id || 'new'} section={formSection} item={editing} onSave={save} onClose={() => setEditing(null)} />}
    </div>
  )
}
