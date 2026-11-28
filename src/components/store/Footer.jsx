import { ChevronDown } from 'lucide-react'
import { Facebook, Instagram, Linkedin, Twitter, Youtube } from '../icons'
import { Logo } from './common'

const columns = [
  ['Company', ['About Us', 'Blog', 'Contact Us', 'Career']],
  ['Customer Services', ['My Account', 'Track Your Order', 'Return', 'FAQ']],
  ['Our Information', ['Privacy', 'User Terms & Condition', 'Return Policy']],
]

export default function Footer({ settings }) {
  const socials = [
    [Facebook, settings.facebook, 'Facebook'],
    [Twitter, settings.twitter, 'Twitter'],
    [Linkedin, settings.linkedin, 'LinkedIn'],
    [Instagram, settings.instagram, 'Instagram'],
    [Youtube, settings.youtube, 'YouTube'],
  ].filter(([, url]) => url)

  return (
    <footer id="contact" className="scroll-mt-20 bg-brand text-white">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.2fr]">
        <div>
          <Logo settings={settings} light />
          <p className="mt-4 max-w-xs text-xs leading-relaxed text-white/70">{settings.footerAbout}</p>
          <div className="mt-5 flex gap-2">
            {socials.map(([Icon, url, label]) => (
              <a
                key={label}
                href={url}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-brand transition hover:bg-accent"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {columns.map(([title, items]) => (
          <div key={title}>
            <h4 className="text-sm font-semibold">{title}</h4>
            <ul className="mt-4 space-y-2 text-xs text-white/70">
              {items.map((item) => (
                <li key={item}>
                  <a href="#top" className="hover:text-accent">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h4 className="text-sm font-semibold">Contact Info</h4>
          <ul className="mt-4 space-y-2 text-xs text-white/70">
            {settings.phone && <li>{settings.phone}</li>}
            {settings.email && (
              <li>
                <a href={`mailto:${settings.email}`} className="hover:text-accent">
                  {settings.email}
                </a>
              </li>
            )}
            {settings.address && <li>{settings.address}</li>}
          </ul>
        </div>
      </div>

      <div className="bg-accent text-ink">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-3 text-xs sm:flex-row">
          <p>{settings.copyright}</p>
          <p className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              English <ChevronDown className="h-3 w-3" />
            </span>
            <span className="flex items-center gap-1">
              {settings.currency || 'ETB'} <ChevronDown className="h-3 w-3" />
            </span>
          </p>
        </div>
      </div>
    </footer>
  )
}
