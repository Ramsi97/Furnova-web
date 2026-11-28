import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import WorksGallery from '../works/WorksGallery'

export default function WorksPreview({ works, settings }) {
  if (!works?.length) return null
  return (
    <section id="works" className="container-x scroll-mt-20 py-16">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="section-tag mb-2">Portfolio</p>
          <h2 className="text-2xl font-semibold sm:text-3xl">{settings.worksTitle || 'Our Works'}</h2>
          {settings.worksSubtitle && <p className="mt-2 max-w-lg text-sm text-muted">{settings.worksSubtitle}</p>}
        </div>
        <Link to="/works" className="btn-brand shrink-0 px-5 py-2 text-xs">
          View All Works <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
      <WorksGallery works={works} limit={6} showSearch={false} groupId="home-works" />
    </section>
  )
}
