import { Link } from 'react-router-dom'
import { ArrowRight, ImageOff, Settings } from 'lucide-react'
import { SECTIONS } from './schema'
import { useAdmin } from './AdminApp'

export default function Overview() {
  const { content } = useAdmin()

  return (
    <div>
      <h1 className="text-2xl font-semibold">Welcome back 👋</h1>
      <p className="mt-1 text-sm text-muted">
        Choose a part of your home page to change. Every change is live on the store as soon as you save.
      </p>

      <Link to="/admin/settings" className="mt-6 flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-4 transition hover:border-brand hover:shadow-sm">
        <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-light text-brand">
          <Settings className="h-5 w-5" />
        </span>
        <div className="flex-1">
          <p className="font-medium">Store Settings</p>
          <p className="text-xs text-muted">Logo, hero text, flash sale photos and timer, newsletter, contact details, social links</p>
        </div>
        <ArrowRight className="h-4 w-4 text-gray-400" />
      </Link>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        {SECTIONS.map((s) => {
          const items = content[s.key] || []
          const missing = s.image ? items.filter((i) => !i[s.image]).length : 0
          return (
            <Link key={s.key} to={`/admin/s/${s.key}`} className="group rounded-xl border border-gray-200 bg-white p-4 transition hover:border-brand hover:shadow-sm">
              <div className="flex items-center justify-between">
                <p className="font-medium">{s.label}</p>
                <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs text-muted">{items.length}</span>
              </div>
              <p className="mt-1 text-xs text-muted">{s.help}</p>
              {missing > 0 && (
                <p className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-amber-50 px-2 py-1 text-xs text-amber-700">
                  <ImageOff className="h-3.5 w-3.5" />
                  {missing} {missing === 1 ? 'item needs' : 'items need'} a photo
                </p>
              )}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
