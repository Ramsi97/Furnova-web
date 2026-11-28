import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'motion/react'
import { ArrowLeft, Phone } from 'lucide-react'
import { useContent } from '../lib/content'
import Header from '../components/store/Header'
import Footer from '../components/store/Footer'
import WorksGallery from '../components/works/WorksGallery'
import { PageError, PageLoading } from './Home'

export default function Works() {
  const { content, error } = useContent()
  const [params, setParams] = useSearchParams()

  useEffect(() => {
    if (content) document.title = `${content.settings.worksTitle || 'Our Works'} · ${content.settings.storeName}`
  }, [content])

  if (error) return <PageError error={error} />
  if (!content) return <PageLoading />

  const { settings, works = [] } = content
  const categories = new Set(works.map((w) => w.category?.trim()).filter(Boolean))
  const initial = params.get('category')

  return (
    <>
      <Header settings={settings} />
      <main>
        <section className="relative overflow-hidden bg-brand text-white">
          <div aria-hidden className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
          <div aria-hidden className="absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="container-x relative py-14 sm:py-20">
            <Link to="/" className="inline-flex items-center gap-1 text-xs text-white/70 hover:text-white">
              <ArrowLeft className="h-3.5 w-3.5" /> Home
            </Link>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-4 text-4xl font-semibold sm:text-5xl"
            >
              {settings.worksTitle || 'Our Works'}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-3 max-w-xl text-sm leading-relaxed text-white/75"
            >
              {settings.worksSubtitle}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-8 flex gap-10"
            >
              <div>
                <p className="text-3xl font-semibold text-accent">{works.length}</p>
                <p className="text-xs text-white/70">Projects</p>
              </div>
              <div>
                <p className="text-3xl font-semibold text-accent">{categories.size}</p>
                <p className="text-xs text-white/70">Categories</p>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="container-x py-10 sm:py-14">
          {works.length ? (
            <WorksGallery
              works={works}
              groupId="works-page"
              initialCategory={initial && categories.has(initial) ? initial : 'All'}
              onCategoryChange={(c) => setParams(c === 'All' ? {} : { category: c }, { replace: true })}
            />
          ) : (
            <p className="py-20 text-center text-muted">Photos of our work are coming soon.</p>
          )}
        </section>

        <section className="container-x pb-16">
          <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-accent px-6 py-10 text-center sm:flex-row sm:px-10 sm:text-left">
            <div>
              <h2 className="text-2xl font-semibold">Like what you see?</h2>
              <p className="mt-1 text-sm text-ink/70">We can make furniture like this for your home or business.</p>
            </div>
            {settings.phone && (
              <a href={`tel:${settings.phone.replace(/\s/g, '')}`} className="btn-brand shrink-0">
                <Phone className="h-4 w-4" /> Call {settings.phone}
              </a>
            )}
          </div>
        </section>
      </main>
      <Footer settings={settings} />
    </>
  )
}
