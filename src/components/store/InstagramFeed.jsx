import Img from '../Img'
import { Instagram } from '../icons'
import { SectionHeading } from './common'

export default function InstagramFeed({ posts }) {
  if (!posts.length) return null
  return (
    <section className="py-12">
      <SectionHeading tag="Follow Us" title="Follow Us On Instagram" center className="container-x" />
      <div className="no-scrollbar mt-8 flex gap-3 overflow-x-auto px-4">
        {posts.map((post) => (
          <a
            key={post.id}
            href={post.link || '#'}
            target="_blank"
            rel="noreferrer"
            className="group relative aspect-square w-40 shrink-0 overflow-hidden rounded-xl sm:w-52 lg:flex-1"
          >
            <Img src={post.image} alt="Instagram post" className="h-full w-full transition duration-500 group-hover:scale-110" />
            <span className="absolute inset-0 flex items-center justify-center bg-ink/40 text-white opacity-0 transition group-hover:opacity-100">
              <Instagram className="h-8 w-8" />
            </span>
          </a>
        ))}
      </div>
    </section>
  )
}
