import { ArrowRight } from 'lucide-react'
import Img from '../Img'
import { Price, Slider, Stars } from './common'

export default function Deals({ products }) {
  const deals = products.filter((p) => p.deal)
  if (!deals.length) return null

  return (
    <section id="deals" className="container-x scroll-mt-20 py-16">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="section-tag mb-2">Today Deals</p>
          <h2 className="text-2xl font-semibold sm:text-3xl">Deals of the Day</h2>
        </div>
        <p className="max-w-md text-xs leading-relaxed text-muted">
          Hand-picked pieces at special prices, available for a limited time only. Grab your favourite before the deal ends.
        </p>
      </div>

      <Slider className="mt-8" itemClass="w-[90%] sm:w-[60%] lg:w-[calc(33.333%-14px)]" controls={deals.length > 3 ? 'bottom' : null}>
        {deals.map((p) => (
          <article key={p.id} className="flex gap-4 rounded-2xl border border-gray-100 p-4">
            <div className="relative min-h-44 w-2/5 shrink-0 overflow-hidden rounded-xl bg-soft">
              <Img src={p.image} alt={p.name} className="absolute inset-0 h-full w-full" />
              {p.discount > 0 && (
                <span className="absolute top-2 left-2 rounded-full bg-brand px-2 py-0.5 text-[10px] font-medium text-white">
                  {p.discount}% off
                </span>
              )}
            </div>
            <div className="flex min-w-0 flex-col">
              <p className="text-xs text-muted">{p.category}</p>
              <h3 className="text-sm font-medium">{p.name}</h3>
              <Price price={p.price} oldPrice={p.oldPrice} />
              <Stars value={p.rating} className="mt-1" />
              {p.description && <p className="mt-2 line-clamp-4 text-xs leading-relaxed text-muted">{p.description}</p>}
              <a href="#products" className="mt-auto inline-flex items-center gap-1 pt-3 text-xs font-medium hover:text-brand">
                Shop Now <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        ))}
      </Slider>
    </section>
  )
}
