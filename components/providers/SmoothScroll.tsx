'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import type LocomotiveScroll from 'locomotive-scroll'

/** Height of the fixed header — anchor scrolls land below it. */
const NAV_OFFSET = -64

/**
 * Boots Locomotive Scroll (v5, Lenis-based) on the client.
 *
 * Adds `js-scroll` to <html> so the CSS reveal system only hides content when
 * JS is actually running, exposes scroll progress as `--scroll-progress`, and
 * rebuilds the instance on route change so new [data-scroll] elements register.
 */
export default function SmoothScroll() {
  const pathname = usePathname()

  useEffect(() => {
    const root = document.documentElement
    root.classList.add('js-scroll')

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let scroll: LocomotiveScroll | undefined
    let cancelled = false

    const onScrollLock = (event: Event) => {
      const locked = (event as CustomEvent<{ locked: boolean }>).detail?.locked
      if (locked) scroll?.stop()
      else scroll?.start()
    }

    const onAnchorClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest?.('a[href^="#"]')
      if (!anchor || !scroll) return

      const hash = anchor.getAttribute('href')
      if (!hash || hash === '#') return

      const target = document.querySelector(hash)
      if (!target) return

      event.preventDefault()
      scroll.scrollTo(target as HTMLElement, { offset: NAV_OFFSET, duration: 1.1 })
    }

    import('locomotive-scroll').then(({ default: LocomotiveScrollClass }) => {
      if (cancelled) return

      scroll = new LocomotiveScrollClass({
        lenisOptions: {
          lerp: 0.09,
          wheelMultiplier: 1,
          touchMultiplier: 1.8,
          smoothWheel: true,
        },
        scrollCallback: ({ progress, velocity }) => {
          root.style.setProperty('--scroll-progress', String(progress))
          root.style.setProperty('--scroll-velocity', String(velocity))
        },
      })

      document.addEventListener('click', onAnchorClick)
      window.addEventListener('chwf:scroll-lock', onScrollLock)
    })

    return () => {
      cancelled = true
      document.removeEventListener('click', onAnchorClick)
      window.removeEventListener('chwf:scroll-lock', onScrollLock)
      scroll?.destroy()
      scroll = undefined
    }
  }, [pathname])

  return null
}
