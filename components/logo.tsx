import { Waves } from 'lucide-react'
import Link from 'next/link'

export function Logo() {
  return (
    <Link href="#home" className="inline-flex flex-col items-center text-gold">
      <Waves aria-hidden="true" className="size-7" strokeWidth={1.5} />
      <span className="font-serif text-2xl font-semibold tracking-[0.25em] sm:text-3xl">WAVORA</span>
      <span className="text-sm tracking-[0.3em] uppercase">Luxury Cruise</span>
    </Link>
  )
}
