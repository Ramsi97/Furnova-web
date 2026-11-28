import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import { Logo } from './common'

// "/#id" links work from any page: on the home page they just scroll.
const links = [
  ['Categories', '/#categories'],
  ['Products', '/#products'],
  ['Our Works', '/works', true],
  ['Deals', '/#deals'],
  ['Blog', '/#blog'],
  ['Contact Us', '#contact'],
]

function NavItem({ label, href, route, onClick, className }) {
  if (route) {
    return (
      <NavLink to={href} onClick={onClick} className={({ isActive }) => `${className} ${isActive ? 'font-medium text-brand' : ''}`}>
        {label}
      </NavLink>
    )
  }
  return (
    <a href={href} onClick={onClick} className={className}>
      {label}
    </a>
  )
}

export default function Header({ settings }) {
  const [open, setOpen] = useState(false)
  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/95 backdrop-blur">
      <div className="container-x flex h-16 items-center justify-between gap-4">
        <Link to="/" aria-label="Home" onClick={() => window.scrollTo({ top: 0 })}>
          <Logo settings={settings} />
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-ink md:flex">
          {links.map(([label, href, route]) => (
            <NavItem key={href} label={label} href={href} route={route} className="transition hover:text-brand" />
          ))}
        </nav>

        <div className="flex items-center gap-1">
          {[
            [Search, 'Search'],
            [Heart, 'Wishlist'],
            [ShoppingBag, 'Cart'],
            [User, 'Account'],
          ].map(([Icon, label]) => (
            <button key={label} type="button" className="hidden rounded-full p-2 text-ink transition hover:bg-soft sm:block" aria-label={label}>
              <Icon className="h-5 w-5" strokeWidth={1.6} />
            </button>
          ))}
          <button type="button" className="rounded-full p-2 md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Menu">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="container-x flex flex-col border-t border-gray-100 py-2 md:hidden">
          {links.map(([label, href, route]) => (
            <NavItem key={href} label={label} href={href} route={route} onClick={() => setOpen(false)} className="py-2 text-sm hover:text-brand" />
          ))}
        </nav>
      )}
    </header>
  )
}
