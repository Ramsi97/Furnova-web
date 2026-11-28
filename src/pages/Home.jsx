import { useEffect } from 'react'
import { useContent } from '../lib/content'
import Header from '../components/store/Header'
import Hero from '../components/store/Hero'
import Features from '../components/store/Features'
import Categories from '../components/store/Categories'
import Products from '../components/store/Products'
import FlashSale from '../components/store/FlashSale'
import Deals from '../components/store/Deals'
import Promos from '../components/store/Promos'
import WorksPreview from '../components/store/WorksPreview'
import Testimonials from '../components/store/Testimonials'
import Blogs from '../components/store/Blogs'
import InstagramFeed from '../components/store/InstagramFeed'
import Faq from '../components/store/Faq'
import Newsletter from '../components/store/Newsletter'
import Footer from '../components/store/Footer'

export function PageError({ error }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 p-6 text-center">
      <p className="text-lg font-semibold">The store could not be loaded.</p>
      <p className="text-sm text-muted">{error.message}</p>
      <button type="button" className="btn-brand mt-2" onClick={() => window.location.reload()}>
        Try again
      </button>
    </div>
  )
}

export function PageLoading() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-brand-light border-t-brand" />
    </div>
  )
}

export default function Home() {
  const { content, error } = useContent()

  // Content arrives after the first paint, so jump to "/#section" links once
  // the sections exist.
  useEffect(() => {
    if (!content) return
    document.title = content.settings.storeName
    const id = window.location.hash.slice(1)
    if (id) document.getElementById(id)?.scrollIntoView()
  }, [content])

  if (error) return <PageError error={error} />
  if (!content) return <PageLoading />

  const c = content
  return (
    <>
      <Header settings={c.settings} />
      <main>
        <Hero settings={c.settings} rooms={c.rooms} testimonials={c.testimonials} />
        <Features features={c.features} />
        <Categories categories={c.categories} />
        <Products products={c.products} />
        <FlashSale settings={c.settings} />
        <Deals products={c.products} />
        <Promos promos={c.promos} />
        <WorksPreview works={c.works} settings={c.settings} />
        <Testimonials testimonials={c.testimonials} />
        <Blogs blogs={c.blogs} />
        <InstagramFeed posts={c.instagram} />
        <Faq faqs={c.faqs} />
        <Newsletter settings={c.settings} />
      </main>
      <Footer settings={c.settings} />
    </>
  )
}
