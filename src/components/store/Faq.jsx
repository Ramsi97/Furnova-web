import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'

export default function Faq({ faqs }) {
  const [open, setOpen] = useState(faqs[1]?.id ?? faqs[0]?.id)
  if (!faqs.length) return null

  return (
    <section className="container-x max-w-4xl py-16">
      <div className="text-center">
        <p className="section-tag mb-2 justify-center">Faqs</p>
        <h2 className="text-2xl font-semibold sm:text-3xl">
          Question? <span className="text-brand">Look here.</span>
        </h2>
      </div>
      <div className="mt-8 space-y-3">
        {faqs.map((f) => {
          const isOpen = open === f.id
          return (
            <div key={f.id} className={`rounded-xl transition ${isOpen ? 'bg-brand text-white' : 'border border-gray-200'}`}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : f.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium"
              >
                {f.question}
                {isOpen ? <Minus className="h-4 w-4 shrink-0" /> : <Plus className="h-4 w-4 shrink-0" />}
              </button>
              {isOpen && <p className="px-5 pb-5 text-xs leading-relaxed text-white/80">{f.answer}</p>}
            </div>
          )
        })}
      </div>
    </section>
  )
}
