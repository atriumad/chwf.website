'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import Button from '@/components/ui/Button'
import Checkerboard from '@/components/ui/Checkerboard'

const links = [
  { href: '/menu', label: 'Menu' },
  { href: '/locations', label: 'Locations' },
  { href: '/our-story', label: 'Our Story' },
  { href: '/catering', label: 'Catering' },
  { href: '/news', label: 'News' },
  { href: '/careers', label: 'Careers' },
  { href: '/contact', label: 'Contact' },
]

/** Tells SmoothScroll to pause/resume Locomotive while the overlay is open. */
function setScrollLock(locked: boolean) {
  window.dispatchEvent(new CustomEvent('chwf:scroll-lock', { detail: { locked } }))
}

export default function Nav() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return

    setScrollLock(true)

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('keydown', onKey)

    return () => {
      document.removeEventListener('keydown', onKey)
      setScrollLock(false)
    }
  }, [open])

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[100] bg-chwf-cream">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20 flex items-center justify-between h-16 border-b border-chwf-black/15">
          {/* Logo */}
          <Link href="/" className="flex items-center" aria-label="Chick-in Waffle — home">
            <Image
              src="/logo.png"
              alt="Chick-in Waffle"
              width={3301}
              height={1623}
              loading="eager"
              fetchPriority="high"
              sizes="120px"
              className="h-9 md:h-10 w-auto brightness-0"
            />
          </Link>

          {/* Menu trigger — desktop and mobile */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="site-menu"
            className="flex items-center gap-3 font-display text-xs uppercase tracking-[3px] text-chwf-black hover:text-chwf-red transition-colors cursor-pointer"
          >
            <span className="hidden sm:inline">Menu</span>
            <span className="flex flex-col gap-[5px]" aria-hidden="true">
              <span className="block w-6 h-0.5 bg-current" />
              <span className="block w-6 h-0.5 bg-current" />
              <span className="block w-6 h-0.5 bg-current" />
            </span>
          </button>
        </div>

        {/* Scroll progress — thin line riding the bottom edge */}
        <div
          className="absolute bottom-0 left-0 right-0 h-[3px] bg-chwf-red scroll-progress-bar"
          aria-hidden="true"
        />
      </header>

      {/* Fullscreen navigation — always mounted, toggled with opacity/visibility
          so opening never pays for a full mount and repaint. */}
      <div
        id="site-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!open}
        className={`fixed inset-0 z-[110] bg-chwf-cream paper-grid flex flex-col transition-opacity duration-300 ease-out ${
          open ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between max-w-[1440px] w-full mx-auto px-6 lg:px-20 h-16">
            <Link href="/" className="flex items-center" aria-label="Chick-in Waffle — home">
              <Image
                src="/logo.png"
                alt="Chick-in Waffle"
                width={3301}
                height={1623}
                sizes="120px"
                className="h-9 md:h-10 w-auto brightness-0"
              />
            </Link>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="font-display text-xs uppercase tracking-[3px] text-chwf-black hover:text-chwf-red transition-colors cursor-pointer flex items-center gap-3"
            >
              Close
              <span className="relative block w-6 h-6" aria-hidden="true">
                <span className="absolute top-1/2 left-0 w-6 h-0.5 bg-current rotate-45" />
                <span className="absolute top-1/2 left-0 w-6 h-0.5 bg-current -rotate-45" />
              </span>
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto max-w-[1440px] w-full mx-auto px-6 lg:px-20 py-8">
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-12">
              {links.map((l, i) => (
                <li
                  key={l.href}
                  className={`border-b-2 border-chwf-black/10 transition-all duration-500 ease-out ${
                    open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                  }`}
                  style={{ transitionDelay: `${open ? 60 + i * 45 : 0}ms` }}
                >
                  <Link
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-4 py-3 md:py-4 font-display uppercase text-chwf-black text-[clamp(2rem,6vw,4.5rem)] leading-none hover:text-chwf-red transition-colors"
                  >
                    <span className="font-condensed text-xs tracking-widest text-chwf-red/60 translate-y-[-0.4em]">
                      0{i + 1}
                    </span>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="relative z-50 font-script text-chwf-yellow text-4xl md:text-5xl leading-none mt-12 mb-8 -rotate-2 drop-shadow-[3px_3px_0_#0D0D0D]">
              waffly good
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button href="https://order.chick-in-waffle.com" external variant="pill" className="text-sm py-4 px-10">
                Order Now
              </Button>
              <Button href="#app-download" variant="pillOutline" className="text-sm py-4 px-10">
                Get the App
              </Button>
            </div>
          </nav>

        <Checkerboard size={6} color="var(--color-chwf-red)" background="var(--color-chwf-black)" />
      </div>
    </>
  )
}
