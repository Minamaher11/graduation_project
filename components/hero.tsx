import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Navbar } from '@/components/navbar'
import { WaveDivider } from '@/components/wave-divider'

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col overflow-hidden bg-navy text-white"
    >
      <Image
        src="/images/wavora-hero-ship.png"
        alt="Illuminated WAVORA luxury cruise ship sailing on the Nile at sunset"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-[60%_center] lg:object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-b from-navy/85 via-navy/55 to-navy/75 lg:bg-linear-to-r lg:from-navy/90 lg:via-navy/50 lg:to-navy/0"
      />

      <Navbar />

      <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-36 pb-44 sm:pb-48 lg:px-8 lg:pt-28">
        <p className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both flex items-center gap-3 text-sm font-medium tracking-[0.2em] text-gold duration-1000 motion-reduce:animate-none sm:gap-4 sm:tracking-[0.35em]">
          <span aria-hidden="true" className="hidden h-px w-16 bg-gold sm:block" />
          SAIL • RELAX • DISCOVER
          <span aria-hidden="true" className="hidden h-px w-16 bg-gold sm:block" />
        </p>

        <h1
          id="hero-title"
          className="animate-in fade-in slide-in-from-bottom-4 fill-mode-both mt-6 font-serif text-balance delay-150 duration-1000 motion-reduce:animate-none"
        >
          <span className="block text-6xl leading-none font-semibold tracking-wide sm:text-8xl lg:text-9xl">
            WAVORA
          </span>
          <span className="mt-4 block text-3xl leading-tight font-normal italic sm:text-4xl lg:text-5xl">
            A Luxurious Journey on the Nile
          </span>
        </h1>

        <Link
          href="#cabins"
          className="group animate-in fade-in slide-in-from-bottom-4 fill-mode-both mt-10 inline-flex w-fit items-center gap-3 rounded-full bg-gold px-8 py-4 text-base font-semibold text-navy delay-300 transition-colors duration-1000 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold motion-reduce:animate-none"
        >
          Explore Our Cruise
          <ArrowRight aria-hidden="true" className="size-5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      <WaveDivider className="absolute inset-x-0 bottom-0 h-16 text-cream sm:h-24 lg:h-28" />
    </section>
  )
}
