'use client'

import { CalendarDays, House, Menu, X, type LucideIcon } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { Logo } from '@/components/logo'
import { cn } from '@/lib/utils'

type NavItem = {
  label: string
  href: string
  icon?: LucideIcon
  isCurrent?: boolean
}

const navItems: NavItem[] = [
  { label: 'Home', href: '#home', icon: House, isCurrent: true },
  { label: 'Our Cabins', href: '#cabins' },
  { label: 'Dining', href: '#dining' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="absolute inset-x-0 top-0 z-30">
      <nav aria-label="Primary" className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-5 lg:px-8">
        <Logo />

        <ul className="hidden items-center xl:flex">
          {navItems.map((item, index) => (
            <li key={item.href} className="flex items-center">
              {index > 0 && <span aria-hidden="true" className="mx-5 h-4 w-px bg-gold/60" />}
              <NavLink item={item} />
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <BookNowLink className="hidden md:inline-flex" />
          <button
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            className="inline-flex size-11 items-center justify-center rounded-full border border-gold/70 text-gold transition-colors hover:bg-gold hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold xl:hidden"
          >
            {isMenuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
          </button>
        </div>
      </nav>

      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="mx-4 rounded-2xl border border-gold/40 bg-navy/95 p-6 shadow-2xl backdrop-blur-sm xl:hidden"
        >
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={closeMenu}
                  className="block border-b border-gold/20 py-3 text-lg text-white transition-colors hover:text-gold"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <BookNowLink className="mt-6 flex w-full md:hidden" onClick={closeMenu} />
        </div>
      )}
    </header>
  )
}

function NavLink({ item }: { item: NavItem }) {
  const Icon = item.icon

  return (
    <Link
      href={item.href}
      aria-current={item.isCurrent ? 'page' : undefined}
      className={cn(
        'inline-flex items-center gap-2 pb-1 text-base font-medium text-white transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold',
        item.isCurrent && 'border-b border-gold text-gold',
      )}
    >
      {Icon && <Icon aria-hidden="true" className="size-4" />}
      {item.label}
    </Link>
  )
}

function BookNowLink({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link
      href="#booking"
      onClick={onClick}
      className={cn(
        'group inline-flex items-center gap-2 rounded-full border border-gold px-5 py-2.5 text-base font-medium text-white transition-colors hover:bg-gold hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
        className,
      )}
    >
      <CalendarDays aria-hidden="true" className="size-5 text-gold transition-colors group-hover:text-navy" />
      Book Now
    </Link>
  )
}
