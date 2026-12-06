import { CabinCard } from '@/components/cabin-card'
import { cabins } from '@/lib/cabins'

export function CabinsSection() {
  return (
    <section
      id="cabins"
      aria-labelledby="cabins-title"
      className="bg-background px-5 pt-28 pb-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <header className="text-center">
          <div className="flex items-center justify-center gap-6">
            <span aria-hidden="true" className="hidden h-px w-24 bg-gold sm:block" />
            <h2 id="cabins-title" className="font-serif text-4xl font-semibold text-balance text-navy sm:text-5xl">
              Our Cabins
            </h2>
            <span aria-hidden="true" className="hidden h-px w-24 bg-gold sm:block" />
          </div>
          <p className="mt-3 text-sm tracking-[0.35em] text-navy/70 uppercase">Choose your perfect stay</p>
        </header>

        <ul className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {cabins.map((cabin) => (
            <li key={cabin.id}>
              <CabinCard cabin={cabin} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
