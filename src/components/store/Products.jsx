import { useState } from 'react'
import { Eye, Heart, Shuffle } from 'lucide-react'
import Img from '../Img'
import { Price, SectionHeading, Slider, Stars } from './common'
import { pad, useCountdown } from '../../lib/useCountdown'

const TABS = [
  ['all', 'All Products'],
  ['latest', 'Latest Products'],
  ['bestSeller', 'Best Sellers'],
  ['featured', 'Featured Products'],
]

function MiniCountdown({ endsAt }) {
  const t = useCountdown(endsAt)
  if (!t.active) return null
  return (
    <div className="absolute inset-x-3 bottom-3 grid grid-cols-4 rounded-lg bg-accent py-1.5 text-center">
      {[
        [t.days, 'Days'],
        [t.hours, 'Hours'],
        [t.minutes, 'Mins'],
        [t.seconds, 'Sec'],
      ].map(([v, l]) => (
        <div key={l}>
          <p className="text-sm leading-none font-semibold">{pad(v)}</p>
          <p className="text-[10px] text-ink/70">{l}</p>
        </div>
      ))}
    </div>
  )
}

export function ProductCard({ p }) {
  return (
    <article className="group">
      <div className="relative overflow-hidden rounded-2xl bg-soft">
        <Img src={p.image} alt={p.name} className="aspect-square w-full transition duration-500 group-hover:scale-105" />
        {p.discount > 0 && (
          <span className="absolute top-3 left-3 rounded-full bg-brand px-2.5 py-1 text-[11px] font-medium text-white">
            {p.discount}% off
          </span>
        )}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-100 transition sm:translate-x-2 sm:opacity-0 sm:group-hover:translate-x-0 sm:group-hover:opacity-100">
          {[
            [Heart, 'Add to wishlist'],
            [Eye, 'Quick view'],
            [Shuffle, 'Compare'],
          ].map(([Icon, label]) => (
            <button key={label} type="button" aria-label={label} className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm hover:bg-brand hover:text-white">
              <Icon className="h-4 w-4" strokeWidth={1.6} />
            </button>
          ))}
        </div>
        <MiniCountdown endsAt={p.saleEndsAt} />
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-muted">
        <span>{p.category}</span>
        <Stars value={p.rating} />
      </div>
      <h3 className="mt-1 text-sm font-medium">{p.name}</h3>
      <Price price={p.price} oldPrice={p.oldPrice} />
    </article>
  )
}

export default function Products({ products }) {
  const [tab, setTab] = useState('latest')
  const shown = tab === 'all' ? products : products.filter((p) => p[tab])

  return (
    <section id="products" className="container-x scroll-mt-20 py-16">
      <SectionHeading tag="Our Products" title="Our Products Collections" center />
      <div className="no-scrollbar mt-6 flex justify-start gap-2 overflow-x-auto sm:justify-center">
        {TABS.map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`shrink-0 rounded-full px-4 py-2 text-xs font-medium transition ${tab === key ? 'bg-brand text-white' : 'text-muted hover:text-ink'}`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-8">
        {shown.length ? (
          <Slider key={tab} itemClass="w-[70%] sm:w-[40%] lg:w-[calc(25%-15px)]" controls={shown.length > 4 ? 'bottom' : null}>
            {shown.map((p) => (
              <ProductCard key={p.id} p={p} />
            ))}
          </Slider>
        ) : (
          <p className="py-10 text-center text-sm text-muted">No products here yet.</p>
        )}
      </div>
    </section>
  )
}
