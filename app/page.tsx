import { BookingBar } from '@/components/booking-bar'
import { CabinsSection } from '@/components/cabins-section'
import { FeatureBar } from '@/components/feature-bar'
import { Hero } from '@/components/hero'

export default function HomePage() {
  return (
    <main>
      <Hero />
      <BookingBar />
      <CabinsSection />
      <FeatureBar />
    </main>
  )
}
