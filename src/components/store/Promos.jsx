import { ArrowRight } from 'lucide-react'
import Img from '../Img'

const STYLES = {
  light: { box: 'bg-soft', label: 'text-muted', text: 'text-muted', btn: 'btn-brand' },
  yellow: { box: 'bg-accent', label: 'text-ink/70', text: 'text-ink/70', btn: 'btn-brand' },
  green: { box: 'bg-brand text-white', label: 'text-white/70', text: 'text-white/70', btn: 'btn-accent' },
}

export default function Promos({ promos }) {
  if (!promos.length) return null
  return (
    <section className="container-x py-4">
      <div className="grid gap-5 md:grid-cols-2">
        {promos.map((p) => {
          const s = STYLES[p.style] || STYLES.light
          return (
            <div key={p.id} className={`flex min-h-56 items-center gap-4 overflow-hidden rounded-2xl p-6 sm:p-8 ${s.box}`}>
              <div className="flex-1">
                <p className={`text-xs ${s.label}`}>{p.label}</p>
                <h3 className="mt-1 text-2xl font-semibold">{p.title}</h3>
                <p className={`mt-2 max-w-xs text-xs leading-relaxed ${s.text}`}>{p.text}</p>
                <a href={p.link || '#products'} className={`${s.btn} mt-5 px-5 py-2 text-xs`}>
                  Shop Now <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
              <Img src={p.image} alt={p.title} className="h-44 w-2/5 shrink-0 rounded-xl" />
            </div>
          )
        })}
      </div>
    </section>
  )
}
