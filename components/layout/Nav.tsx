'use client'

import Link from 'next/link'
import { useState } from 'react'
import Button from '@/components/ui/Button'

const links = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/locations', label: 'Locations' },
  { href: '/our-story', label: 'Our Story' },
  { href: '/news', label: 'News' },
  { href: '/catering', label: 'Catering' },
  { href: '/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact' },
]

export default function Nav() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-chwf-black/95 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="font-display text-chwf-yellow text-xl uppercase tracking-widest">
          Chick-in Waffle
        </Link>

        {/* Desktop links */}
        <nav className="hidden lg:flex items-center gap-8">
          {links.slice(1, 6).map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-condensed text-sm uppercase tracking-widest text-chwf-white hover:text-chwf-yellow transition-colors"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Button href="https://order.chick-in-waffle.com" external variant="secondary" className="text-xs py-3 px-6">
            Order Online
          </Button>
          <Button href="#app-download" variant="primary" className="text-xs py-3 px-6">
            Get the App
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="lg:hidden text-chwf-white p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-current transition-transform mb-1.5 ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-current transition-opacity mb-1.5 ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-current transition-transform ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden bg-chwf-black border-t border-white/10 px-6 py-8 flex flex-col gap-6">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="font-display text-5xl uppercase text-chwf-white hover:text-chwf-yellow transition-colors"
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <div className="flex flex-col gap-3 pt-4">
            <Button href="https://order.chick-in-waffle.com" external variant="secondary">
              Order Online
            </Button>
            <Button href="#app-download" variant="primary">
              Get the App
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
