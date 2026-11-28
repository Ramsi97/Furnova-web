import { useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { ExternalLink, LayoutDashboard, LogOut, Mail, Menu, Settings, X } from 'lucide-react'
import { SECTIONS } from './schema'
import { useAdmin } from './AdminApp'

const linkCls = ({ isActive }) =>
  `flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition ${isActive ? 'bg-white/15 font-medium text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'}`

export default function Layout() {
  const { content, logout } = useAdmin()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const [lastPath, setLastPath] = useState(pathname)
  if (lastPath !== pathname) {
    setLastPath(pathname)
    setOpen(false)
  }

  const nav = (
    <nav className="flex h-full flex-col gap-1 p-4">
      <p className="mb-4 px-3 text-lg font-semibold text-white">{content.settings.storeName} Admin</p>
      <NavLink to="/admin" end className={linkCls}>
        <LayoutDashboard className="h-4 w-4" /> Overview
      </NavLink>
      <NavLink to="/admin/settings" className={linkCls}>
        <Settings className="h-4 w-4" /> Store Settings
      </NavLink>
      <p className="mt-4 mb-1 px-3 text-[11px] font-medium tracking-wider text-white/40 uppercase">Home page</p>
      {SECTIONS.map((s) => (
        <NavLink key={s.key} to={`/admin/s/${s.key}`} className={linkCls}>
          <span className="flex-1">{s.label}</span>
          <span className="text-xs text-white/40">{content[s.key]?.length ?? 0}</span>
        </NavLink>
      ))}
      <p className="mt-4 mb-1 px-3 text-[11px] font-medium tracking-wider text-white/40 uppercase">Customers</p>
      <NavLink to="/admin/subscribers" className={linkCls}>
        <Mail className="h-4 w-4" /> Subscribers
      </NavLink>

      <div className="mt-auto space-y-1 pt-6">
        <a href="/" target="_blank" rel="noreferrer" className={linkCls({})}>
          <ExternalLink className="h-4 w-4" /> View store
        </a>
        <button type="button" onClick={logout} className={`${linkCls({})} w-full`}>
          <LogOut className="h-4 w-4" /> Log out
        </button>
      </div>
    </nav>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <aside className="fixed inset-y-0 left-0 hidden w-64 overflow-y-auto bg-brand lg:block">{nav}</aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 overflow-y-auto bg-brand">
            <button type="button" onClick={() => setOpen(false)} className="absolute top-4 right-4 text-white" aria-label="Close menu">
              <X className="h-5 w-5" />
            </button>
            {nav}
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-gray-200 bg-white px-4 lg:hidden">
          <button type="button" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
          <span className="font-semibold">{content.settings.storeName} Admin</span>
        </header>
        <main className="mx-auto max-w-5xl p-4 sm:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
