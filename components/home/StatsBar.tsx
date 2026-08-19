'use client'

import { useEffect, useRef, useState } from 'react'

const stats = [
  {
    target: 500_000,
    label: 'Happy Customers',
    format: (n: number) => `${Math.round(n / 1000)}K+`,
  },
  {
    target: 1_000_000,
    label: 'Waffles Served',
    format: (n: number) => `${(n / 1_000_000).toFixed(1).replace(/\.0$/, '')}M+`,
  },
  {
    target: 6,
    label: 'KC Locations',
    format: (n: number) => `${Math.round(n)}`,
  },
]

const COUNT_EVENT = 'chwf:stats-inview'
const DURATION = 1400

/** Stats band. Numbers count up the first time Locomotive reports the band in view. */
export default function StatsBar() {
  const [progress, setProgress] = useState(1)
  const rafRef = useRef<number | undefined>(undefined)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Locomotive fires this via data-scroll-call; until then, hold at zero.
    // Zeroing happens in a frame callback so the effect body stays side-effect only.
    const zeroFrame = requestAnimationFrame(() => setProgress(0))

    const run = () => {
      const start = performance.now()

      const tick = (now: number) => {
        const t = Math.min((now - start) / DURATION, 1)
        setProgress(1 - Math.pow(1 - t, 3))
        if (t < 1) rafRef.current = requestAnimationFrame(tick)
      }

      rafRef.current = requestAnimationFrame(tick)
    }

    const onCall = () => {
      window.removeEventListener(COUNT_EVENT, onCall)
      run()
    }

    window.addEventListener(COUNT_EVENT, onCall)

    // No Locomotive (JS-only fallback): show the real numbers after a beat.
    const fallback = window.setTimeout(() => {
      if (!document.documentElement.classList.contains('js-scroll')) onCall()
    }, 1200)

    return () => {
      window.removeEventListener(COUNT_EVENT, onCall)
      window.clearTimeout(fallback)
      cancelAnimationFrame(zeroFrame)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  return (
    <section
      className="bg-chwf-yellow py-12 border-y-4 border-chwf-black"
      data-scroll
      data-scroll-call={COUNT_EVENT}
      data-scroll-offset="15%"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <div
          className="grid grid-cols-3 divide-x divide-chwf-black/20 stagger"
          data-scroll
          data-scroll-offset="15%"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center px-6">
              <p className="font-display text-chwf-black text-[clamp(2.5rem,6vw,5rem)] uppercase leading-none tabular-nums">
                {stat.format(stat.target * progress)}
              </p>
              <p className="font-condensed text-chwf-black/70 text-sm uppercase tracking-widest mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
