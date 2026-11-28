import { useMemo, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'motion/react'
import { Expand, MapPin, Search, X } from 'lucide-react'
import Img from '../Img'
import Lightbox from './Lightbox'

// Repeating size pattern so the grid feels like a curated wall, not a table.
// Sizes follow the position in the *filtered* list, so every filter result
// still looks balanced.
const PATTERN = ['tall', 'normal', 'normal', 'wide', 'normal', 'normal', 'tall', 'normal', 'wide', 'normal']
const SIZE = {
  normal: '',
  tall: 'row-span-2',
  wide: 'sm:col-span-2',
}

const ALL = 'All'

export default function WorksGallery({ works, limit, showSearch = true, initialCategory = ALL, onCategoryChange, groupId = 'works' }) {
  const [category, setCategory] = useState(initialCategory)
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState(null)

  const categories = useMemo(() => {
    const counts = new Map()
    for (const w of works) {
      const c = w.category?.trim()
      if (c) counts.set(c, (counts.get(c) || 0) + 1)
    }
    return [[ALL, works.length], ...counts]
  }, [works])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return works.filter(
      (w) =>
        (category === ALL || w.category?.trim() === category) &&
        (!q || [w.title, w.category, w.location, w.description].some((v) => v?.toLowerCase().includes(q))),
    )
  }, [works, category, query])

  const shown = limit ? filtered.slice(0, limit) : filtered

  const choose = (c) => {
    setCategory(c)
    onCategoryChange?.(c)
  }

  return (
    <LayoutGroup id={groupId}>
      {/* Filters */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0">
          {categories.map(([name, count]) => {
            const active = name === category
            return (
              <button
                key={name}
                type="button"
                onClick={() => choose(name)}
                aria-pressed={active}
                className={`relative shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${active ? 'text-white' : 'bg-soft text-ink hover:bg-gray-200'}`}
              >
                {active && (
                  <motion.span
                    layoutId="active-chip"
                    className="absolute inset-0 rounded-full bg-brand"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative flex items-center gap-2">
                  {name}
                  <span className={`rounded-full px-1.5 text-[11px] ${active ? 'bg-white/20' : 'bg-white text-muted'}`}>{count}</span>
                </span>
              </button>
            )
          })}
        </div>

        {showSearch && (
          <label className="relative block md:w-72">
            <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search works or places…"
              aria-label="Search works"
              className="w-full rounded-full border border-gray-200 bg-white py-2.5 pr-9 pl-9 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
            {query && (
              <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="absolute top-1/2 right-3 -translate-y-1/2 text-muted hover:text-ink">
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
        )}
      </div>

      {showSearch && (
        <p className="mt-4 text-xs text-muted" aria-live="polite">
          Showing {shown.length} of {works.length} works
        </p>
      )}

      {/* Grid */}
      <motion.div layout className="mt-6 grid auto-rows-[180px] grid-flow-dense grid-cols-2 gap-3 sm:auto-rows-[220px] sm:gap-4 lg:grid-cols-4">
        <AnimatePresence mode="popLayout">
          {shown.map((w, i) => (
            <motion.button
              key={w.id}
              type="button"
              layout
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
              transition={{ type: 'spring', stiffness: 260, damping: 28, delay: Math.min(i, 8) * 0.03 }}
              onClick={() => setOpenId(w.id)}
              className={`group relative overflow-hidden rounded-2xl bg-soft text-left focus-visible:ring-4 focus-visible:ring-accent focus-visible:outline-none ${SIZE[PATTERN[i % PATTERN.length]]}`}
              aria-label={`Open ${w.title}`}
            >
              <motion.div layoutId={`work-img-${groupId}-${w.id}`} className="absolute inset-0">
                <Img src={w.image} alt={w.title} className="h-full w-full transition duration-700 ease-out group-hover:scale-110" />
              </motion.div>

              {/* caption: always visible on touch screens, slides up on hover elsewhere */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-100 transition-opacity duration-300 sm:opacity-0 sm:group-hover:opacity-100" />
              <div className="absolute inset-x-0 bottom-0 p-3 text-white transition-transform duration-300 sm:translate-y-3 sm:p-4 sm:group-hover:translate-y-0">
                {w.category && (
                  <span className="mb-1.5 inline-block rounded-full bg-accent px-2 py-0.5 text-[10px] font-medium text-ink">{w.category}</span>
                )}
                <p className="line-clamp-2 text-sm leading-snug font-medium sm:opacity-0 sm:transition-opacity sm:delay-75 sm:group-hover:opacity-100">
                  {w.title}
                </p>
                {w.location && (
                  <p className="mt-0.5 hidden items-center gap-1 text-[11px] text-white/75 sm:flex sm:opacity-0 sm:transition-opacity sm:delay-100 sm:group-hover:opacity-100">
                    <MapPin className="h-3 w-3" /> {w.location}
                  </p>
                )}
              </div>
              <span className="absolute top-3 right-3 flex h-8 w-8 scale-75 items-center justify-center rounded-full bg-white/90 text-ink opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>
        {!shown.length && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-6 rounded-2xl border-2 border-dashed border-gray-200 p-12 text-center"
          >
            <p className="font-medium">No works match your search.</p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                choose(ALL)
              }}
              className="mt-3 text-sm text-brand underline underline-offset-4"
            >
              Show all works
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {openId && (
          <Lightbox
            works={filtered}
            startId={openId}
            layoutPrefix={`work-img-${groupId}-`}
            onClose={() => setOpenId(null)}
          />
        )}
      </AnimatePresence>
    </LayoutGroup>
  )
}
