import { ArrowRight } from 'lucide-react'
import Img from '../Img'

const fmt = (d) => {
  const date = new Date(d)
  return Number.isNaN(date.getTime())
    ? d
    : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default function Blogs({ blogs }) {
  if (!blogs.length) return null
  return (
    <section id="blog" className="container-x scroll-mt-20 py-16">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="section-tag mb-2">News &amp; Blogs</p>
          <h2 className="text-2xl font-semibold sm:text-3xl">
            Our Latest <br className="hidden sm:block" />
            News &amp; Blogs
          </h2>
        </div>
        <a href="#blog" className="btn-brand shrink-0 px-5 py-2 text-xs">
          View All Blogs <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {blogs.map((b) => (
          <article key={b.id} className="group">
            <div className="relative overflow-hidden rounded-2xl">
              <Img src={b.image} alt={b.title} className="aspect-[4/3] w-full transition duration-500 group-hover:scale-105" />
              {b.date && (
                <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-3 py-1 text-[11px] font-medium whitespace-nowrap">
                  {fmt(b.date)}
                </span>
              )}
            </div>
            <h3 className="mt-4 font-medium">{b.title}</h3>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">{b.excerpt}</p>
            <a href={b.link || '#'} className="mt-2 inline-block text-xs font-medium underline underline-offset-4 hover:text-brand">
              Read More
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
