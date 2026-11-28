import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react'
import Img from '../Img'

const slide = {
  enter: (dir) => ({ x: dir > 0 ? 120 : -120, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir) => ({ x: dir > 0 ? -120 : 120, opacity: 0 }),
}

// Full-screen viewer. The photo that was clicked "grows" out of its grid tile
// (shared layoutId); moving to other photos slides them in from the side.
export default function Lightbox({ works, startId, layoutPrefix, onClose }) {
  const [index, setIndex] = useState(() => Math.max(0, works.findIndex((w) => w.id === startId)))
  const [dir, setDir] = useState(0)
  const work = works[index]

  const go = (step) => {
    if (works.length < 2) return
    setDir(step)
    setIndex((i) => (i + step + works.length) % works.length)
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
    }
  })

  if (!work) return null
  // Only the photo that was opened keeps the shared-element link, so closing
  // it flies back to its tile; photos reached by swiping just fade out.
  const shared = work.id === startId

  return (
    <motion.div
      className="fixed inset-0 z-[70] flex flex-col bg-black/90 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-label={work.title}
      onClick={onClose}
    >
      <div className="flex items-center justify-between p-4 text-white/80" onClick={(e) => e.stopPropagation()}>
        <span className="text-sm tabular-nums">
          {index + 1} / {works.length}
        </span>
        <button type="button" onClick={onClose} aria-label="Close" className="rounded-full p-2 transition hover:bg-white/10 hover:text-white">
          <X className="h-6 w-6" />
        </button>
      </div>

      <div className="relative flex flex-1 items-center justify-center overflow-hidden px-4 sm:px-20">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.div
            key={work.id}
            layoutId={shared ? layoutPrefix + work.id : undefined}
            custom={dir}
            variants={shared && dir === 0 ? undefined : slide}
            initial={shared && dir === 0 ? false : 'enter'}
            animate="center"
            exit="exit"
            transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            drag={works.length > 1 ? 'x' : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            onDragEnd={(_e, info) => {
              if (info.offset.x < -80) go(1)
              else if (info.offset.x > 80) go(-1)
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative h-full max-h-[70vh] w-full max-w-5xl cursor-grab overflow-hidden rounded-2xl active:cursor-grabbing"
          >
            <Img src={work.image} alt={work.title} fit="contain" className="pointer-events-none h-full w-full" />
          </motion.div>
        </AnimatePresence>

        {works.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                go(-1)
              }}
              aria-label="Previous"
              className="absolute left-2 hidden h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-accent hover:text-ink sm:left-6 sm:flex"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                go(1)
              }}
              aria-label="Next"
              className="absolute right-2 hidden h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-accent hover:text-ink sm:right-6 sm:flex"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={work.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0, transition: { delay: 0.1 } }}
          exit={{ opacity: 0, y: -6, transition: { duration: 0.12 } }}
          onClick={(e) => e.stopPropagation()}
          className="mx-auto w-full max-w-3xl px-6 pt-4 pb-6 text-center text-white"
        >
          {work.category && <span className="rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-medium text-ink">{work.category}</span>}
          <h3 className="mt-2 text-lg font-semibold sm:text-xl">{work.title}</h3>
          {work.location && (
            <p className="mt-1 flex items-center justify-center gap-1 text-xs text-white/60">
              <MapPin className="h-3.5 w-3.5" /> {work.location}
            </p>
          )}
          {work.description && <p className="mt-2 text-sm text-white/75">{work.description}</p>}
        </motion.div>
      </AnimatePresence>

      {/* thumbnails */}
      {works.length > 1 && (
        <div className="no-scrollbar mx-auto flex max-w-full gap-2 overflow-x-auto px-4 pb-5" onClick={(e) => e.stopPropagation()}>
          {works.map((w, i) => (
            <button
              key={w.id}
              type="button"
              aria-label={`Show ${w.title}`}
              onClick={() => {
                setDir(i > index ? 1 : -1)
                setIndex(i)
              }}
              className={`h-12 w-16 shrink-0 overflow-hidden rounded-lg transition ${i === index ? 'opacity-100 ring-2 ring-accent' : 'opacity-40 hover:opacity-80'}`}
            >
              <Img src={w.image} alt="" className="h-full w-full" />
            </button>
          ))}
        </div>
      )}
    </motion.div>
  )
}
