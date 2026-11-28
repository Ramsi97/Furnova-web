import { ArrowRight } from 'lucide-react'
import Img from '../Img'
import { pad, useCountdown } from '../../lib/useCountdown'

export default function FlashSale({ settings }) {
  const t = useCountdown(settings.flashEndsAt)
  if (!t.active) return null

  return (
    <section className="container-x py-8">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="flex flex-col items-center justify-center rounded-2xl bg-soft px-6 py-12 text-center">
          <h2 className="text-3xl font-semibold">{settings.flashTitle}</h2>
          <p className="mt-2 text-sm text-muted">{settings.flashSubtitle}</p>
          <div className="mt-6 flex items-start gap-3 sm:gap-4">
            {[
              [t.days, 'Days'],
              [t.hours, 'Hours'],
              [t.minutes, 'Minutes'],
              [t.seconds, 'Seconds'],
            ].map(([v, l], i) => (
              <div key={l} className="flex items-start gap-3 sm:gap-4">
                {i > 0 && <span className="text-2xl font-semibold">:</span>}
                <div>
                  <p className="text-3xl font-semibold tabular-nums">{pad(v)}</p>
                  <p className="text-xs text-muted">{l}</p>
                </div>
              </div>
            ))}
          </div>
          <a href="#products" className="btn-brand mt-8">
            Shop Now <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <div className="grid grid-cols-2 gap-5">
          <Img src={settings.flashImage1} alt="Flash sale" className="h-full min-h-64 w-full rounded-2xl" />
          <Img src={settings.flashImage2} alt="Flash sale" className="h-full min-h-64 w-full rounded-2xl" />
        </div>
      </div>
    </section>
  )
}
