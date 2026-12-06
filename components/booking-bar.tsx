'use client'

import {
  BedDouble,
  CalendarCheck,
  CalendarDays,
  ChevronDown,
  Search,
  Users,
  type LucideIcon,
} from 'lucide-react'
import type { FormEvent, ReactNode } from 'react'
import { cabins } from '@/lib/cabins'

const cabinTypeOptions = ['All Cabins', ...cabins.map((cabin) => cabin.title)]
const guestOptions = ['1 Guest', '2 Guests', '3 Guests', '4 Guests']

const controlClassName = 'w-full min-w-0 bg-transparent text-base font-medium text-navy outline-none'

export function BookingBar() {
  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    document.getElementById('cabins')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="booking"
      aria-label="Find your cabin"
      className="relative z-20 -mt-20 -mb-12 px-4 sm:-mt-24 lg:px-8"
    >
      <form
        onSubmit={handleSearch}
        className="mx-auto grid max-w-6xl gap-1 rounded-3xl border border-gold bg-white p-3 shadow-[0_24px_60px_-20px_rgba(11,29,54,0.45)] md:grid-cols-2 xl:flex xl:items-center xl:gap-0 xl:rounded-full xl:p-2"
      >
        <BookingField id="cabin-type" label="Select Cabin Type" icon={BedDouble}>
          <SelectControl id="cabin-type" name="cabinType" options={cabinTypeOptions} />
        </BookingField>
        <FieldDivider />
        <BookingField id="check-in" label="Check In" icon={CalendarDays}>
          <input id="check-in" name="checkIn" type="date" className={controlClassName} />
        </BookingField>
        <FieldDivider />
        <BookingField id="check-out" label="Check Out" icon={CalendarCheck}>
          <input id="check-out" name="checkOut" type="date" className={controlClassName} />
        </BookingField>
        <FieldDivider />
        <BookingField id="guests" label="Guests" icon={Users}>
          <SelectControl id="guests" name="guests" options={guestOptions} />
        </BookingField>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-navy px-8 py-4 text-base font-semibold text-white transition-colors hover:bg-navy/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:col-span-2 xl:col-auto xl:ml-2 xl:py-3.5"
        >
          <Search aria-hidden="true" className="size-5" />
          Search
        </button>
      </form>
    </section>
  )
}

function BookingField({
  id,
  label,
  icon: Icon,
  children,
}: {
  id: string
  label: string
  icon: LucideIcon
  children: ReactNode
}) {
  return (
    <div className="flex flex-1 items-center gap-3 rounded-full px-4 py-2 transition-colors focus-within:bg-cream">
      <Icon aria-hidden="true" className="size-6 shrink-0 text-navy" strokeWidth={1.5} />
      <div className="flex min-w-0 flex-1 flex-col">
        <label htmlFor={id} className="text-sm text-navy/70">
          {label}
        </label>
        {children}
      </div>
    </div>
  )
}

function SelectControl({ id, name, options }: { id: string; name: string; options: string[] }) {
  return (
    <div className="relative">
      <select id={id} name={name} className={`${controlClassName} cursor-pointer appearance-none pr-7`}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute top-1/2 right-0 size-4 -translate-y-1/2 text-navy" />
    </div>
  )
}

function FieldDivider() {
  return <span aria-hidden="true" className="mx-2 hidden h-px bg-gold/40 xl:mx-0 xl:block xl:h-10 xl:w-px" />
}
