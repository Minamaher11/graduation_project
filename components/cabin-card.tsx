import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import type { Cabin } from '@/lib/cabins'

export function CabinCard({ cabin }: { cabin: Cabin }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-navy shadow-[0_18px_40px_-18px_rgba(11,29,54,0.5)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={cabin.image}
          alt={cabin.alt}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      </div>

      <div className="mt-auto flex items-center justify-between gap-4 px-5 py-4">
        <h3 className="font-serif text-xl font-semibold text-white">{cabin.title}</h3>
        <button
          type="button"
          aria-label={`View ${cabin.title} details`}
          className="flex size-10 shrink-0 items-center justify-center rounded-full border border-gold text-gold transition-colors hover:bg-gold hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
        >
          <ArrowRight aria-hidden="true" className="size-5" />
        </button>
      </div>
    </article>
  )
}
