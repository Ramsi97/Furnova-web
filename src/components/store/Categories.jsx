import Img from '../Img'

function CategoryCard({ cat, big }) {
  return (
    <a
      href="#products"
      className={`group flex overflow-hidden rounded-2xl bg-soft p-6 transition hover:shadow-lg ${big ? 'min-h-80 md:row-span-2' : 'min-h-44'}`}
    >
      <div className="flex w-2/5 shrink-0 flex-col">
        <p className="text-xs font-medium text-accent-dark">{Number(cat.items || 0).toLocaleString()}+ Items</p>
        <h3 className="mt-1 text-2xl font-semibold">{cat.name}</h3>
        {big && cat.description && <p className="mt-2 text-xs leading-relaxed text-muted">{cat.description}</p>}
        <ul className="mt-3 space-y-1 text-xs text-muted">
          {(cat.subtypes || []).map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
      <div className="relative flex-1 overflow-hidden rounded-xl">
        <Img
          src={cat.image}
          alt={cat.name}
          className="absolute inset-0 h-full w-full rounded-xl transition duration-500 group-hover:scale-105"
        />
      </div>
    </a>
  )
}

export default function Categories({ categories }) {
  if (!categories.length) return null
  return (
    <section id="categories" className="container-x scroll-mt-20 py-8">
      <div className="grid gap-5 md:grid-cols-2">
        {categories.map((cat, i) => (
          <CategoryCard key={cat.id} cat={cat} big={i === 0} />
        ))}
      </div>
    </section>
  )
}
