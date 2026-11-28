import { ArrowRight, ArrowUpRight } from 'lucide-react'
import Img from '../Img'
import { Avatar, Slider } from './common'

export default function Hero({ settings, rooms, testimonials }) {
  const faces = testimonials.slice(0, 4)
  return (
    <section id="top" className="bg-soft">
      <div className="container-x grid grid-cols-1 items-center gap-10 py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:py-20">
        <div>
          <p className="section-tag mb-4">{settings.heroTagline}</p>
          <h1 className="text-4xl leading-tight font-semibold text-brand sm:text-5xl">{settings.heroTitle}</h1>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">{settings.heroSubtitle}</p>

          <div className="mt-8 flex flex-wrap items-center gap-6">
            <a href="#products" className="btn-brand">
              Shop Now <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#products" className="text-sm font-medium underline underline-offset-4 hover:text-brand">
              View All Products
            </a>
          </div>

          <div className="mt-10 flex items-center gap-3">
            <div className="flex -space-x-3">
              {faces.map((t) => (
                <Avatar key={t.id} src={t.avatar} name={t.name} className="h-10 w-10 border-2 border-white text-sm" />
              ))}
              <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white bg-accent text-lg font-semibold">
                +
              </span>
            </div>
            <div>
              <p className="text-sm font-semibold">{settings.heroRating}</p>
              <p className="text-xs text-muted">{settings.heroRatingText}</p>
            </div>
          </div>
        </div>

        <Slider className="min-w-0" itemClass="w-[78%] sm:w-[46%]">
          {rooms.map((room) => (
            <a key={room.id} href="#categories" className="group block">
              <Img src={room.image} alt={room.name} className="aspect-[4/5] w-full rounded-2xl transition duration-500 group-hover:brightness-95" />
              <div className="mt-3 flex items-center justify-between">
                <div>
                  <p className="font-medium">{room.name}</p>
                  <p className="text-xs text-muted">{Number(room.items || 0).toLocaleString()}+ Items</p>
                </div>
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-white transition group-hover:bg-accent group-hover:text-ink">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </a>
          ))}
        </Slider>
      </div>
    </section>
  )
}
