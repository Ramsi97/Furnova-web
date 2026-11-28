import { useRef, useState } from 'react'
import { Quote } from 'lucide-react'
import { Avatar, SectionHeading, StarRow } from './common'

export default function Testimonials({ testimonials }) {
  const ref = useRef(null)
  const [active, setActive] = useState(0)
  if (!testimonials.length) return null

  const onScroll = () => {
    const el = ref.current
    const card = el?.firstElementChild
    if (!card) return
    setActive(Math.round(el.scrollLeft / (card.getBoundingClientRect().width + 20)))
  }
  const goTo = (i) => {
    const el = ref.current
    const card = el?.children[i]
    if (card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: 'smooth' })
  }

  return (
    <section className="bg-soft py-16">
      <div className="container-x">
        <SectionHeading tag="Testimonial" title="What Our Clients Say" center />
        <div ref={ref} onScroll={onScroll} className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto">
          {testimonials.map((t) => (
            <figure key={t.id} className="w-[88%] shrink-0 snap-start rounded-2xl bg-white p-6 sm:w-[calc(50%-10px)]">
              <div className="flex items-start gap-4">
                <Avatar src={t.avatar} name={t.name} className="h-14 w-14 shrink-0 ring-2 ring-brand ring-offset-2" />
                <div className="flex-1">
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                  <StarRow value={t.rating || 5} />
                </div>
                <Quote className="h-8 w-8 fill-brand-light text-brand-light" />
              </div>
              <blockquote className="mt-4 text-sm leading-relaxed text-muted">{t.text}</blockquote>
            </figure>
          ))}
        </div>
        {testimonials.length > 1 && (
          <div className="mt-6 flex justify-center gap-2">
            {testimonials.map((t, i) => (
              <button
                key={t.id}
                type="button"
                aria-label={`Show review ${i + 1}`}
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all ${i === active ? 'w-8 bg-ink' : 'w-4 bg-gray-300'}`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
