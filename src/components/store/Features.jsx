import { CreditCard, Gift, Headset, RotateCcw, ShieldCheck, Truck } from 'lucide-react'

export const FEATURE_ICONS = {
  truck: Truck,
  card: CreditCard,
  headset: Headset,
  shield: ShieldCheck,
  gift: Gift,
  return: RotateCcw,
}

export default function Features({ features }) {
  if (!features.length) return null
  return (
    <section className="container-x py-10">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((f) => {
          const Icon = FEATURE_ICONS[f.icon] || Truck
          return (
            <div key={f.id} className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent-dark">
                <Icon className="h-6 w-6" strokeWidth={1.6} />
              </span>
              <div>
                <p className="text-sm font-semibold">{f.title}</p>
                <p className="text-xs text-muted">{f.text}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
