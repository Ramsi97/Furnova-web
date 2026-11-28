import { useRef } from 'react'
import { ArrowLeft, ArrowRight, Star } from 'lucide-react'
import Img from '../Img'
import { imageUrl } from '../../lib/api'
import { useContent } from '../../lib/content'
import { formatMoney } from '../../lib/money'

export function SectionHeading({ tag, title, center = false, className = '' }) {
  return (
    <div className={`${center ? 'text-center' : ''} ${className}`}>
      {tag && <p className={`section-tag mb-2 ${center ? 'justify-center' : ''}`}>{tag}</p>}
      <h2 className="text-2xl font-semibold text-ink sm:text-3xl">{title}</h2>
    </div>
  )
}

export function Stars({ value, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium text-ink ${className}`}>
      <Star className="h-3.5 w-3.5 fill-accent text-accent" />
      {Number(value || 0).toFixed(1)}
    </span>
  )
}

export function StarRow({ value = 5 }) {
  return (
    <span className="inline-flex items-center gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={`h-3.5 w-3.5 ${i < Math.round(value) ? 'fill-accent text-accent' : 'text-gray-300'}`} />
      ))}
      <span className="ml-1 text-xs font-medium">{Number(value).toFixed(1)}</span>
    </span>
  )
}

export function Price({ price, oldPrice }) {
  const currency = useContent()?.content?.settings?.currency
  return (
    <p className="flex flex-wrap items-baseline gap-x-2">
      <span className="font-semibold text-brand">{formatMoney(price, currency)}</span>
      {oldPrice > price && <span className="text-xs text-muted line-through">{formatMoney(oldPrice, currency)}</span>}
    </p>
  )
}

export function Logo({ settings, light = false }) {
  if (settings.logo) {
    return <Img src={settings.logo} alt={settings.storeName} fit="contain" className="h-9 w-auto max-w-40" />
  }
  return (
    <span className={`flex items-center gap-2 text-xl font-semibold ${light ? 'text-white' : 'text-ink'}`}>
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-base font-bold text-ink">
        {(settings.storeName || 'F')[0]}
      </span>
      {settings.storeName}
    </span>
  )
}

export const Avatar = ({ src, name, className = '' }) =>
  src ? (
    <img src={imageUrl(src)} alt={name} className={`rounded-full object-cover ${className}`} />
  ) : (
    <span className={`flex items-center justify-center rounded-full bg-brand-light font-semibold text-brand ${className}`}>
      {name?.[0] || '?'}
    </span>
  )

// Horizontal snap-scroller with prev/next buttons.
export function Slider({ children, className = '', controls = 'bottom', itemClass = '' }) {
  const ref = useRef(null)
  const scroll = (dir) => {
    const el = ref.current
    if (!el) return
    const card = el.firstElementChild
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }
  return (
    <div className={className}>
      <div ref={ref} className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth">
        {[children].flat().map((child, i) => (
          <div key={child?.key ?? i} className={`shrink-0 snap-start ${itemClass}`}>
            {child}
          </div>
        ))}
      </div>
      {controls && (
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => scroll(-1)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white transition hover:bg-brand-dark"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={() => scroll(1)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-ink transition hover:bg-accent-dark"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  )
}
