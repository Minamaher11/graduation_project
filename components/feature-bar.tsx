import { Flower2, Gem, Ship, UtensilsCrossed, type LucideIcon } from 'lucide-react'
import { WaveDivider } from '@/components/wave-divider'

const features: { label: string; icon: LucideIcon }[] = [
  { label: 'Luxury Experience', icon: Gem },
  { label: 'Fine Dining', icon: UtensilsCrossed },
  { label: 'Relaxing Facilities', icon: Flower2 },
  { label: 'Unforgettable Views', icon: Ship },
]

export function FeatureBar() {
  return (
    <section aria-label="WAVORA highlights" className="relative bg-navy px-5 pt-32 pb-32 text-white lg:px-8">
      <WaveDivider flip className="absolute inset-x-0 top-0 h-16 text-cream sm:h-24" />

      <ul className="relative mx-auto grid max-w-6xl grid-cols-2 gap-y-10 xl:grid-cols-4 xl:divide-x xl:divide-gold/40">
        {features.map(({ label, icon: Icon }) => (
          <li key={label} className="flex items-center justify-center gap-4 px-4">
            <Icon aria-hidden="true" className="size-9 shrink-0 text-gold" strokeWidth={1.5} />
            <span className="text-base font-medium text-balance sm:text-lg">{label}</span>
          </li>
        ))}
      </ul>

      <WaveDivider className="absolute inset-x-0 bottom-0 h-16 text-cream sm:h-24" />
    </section>
  )
}
