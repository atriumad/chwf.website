import Link from 'next/link'
import Checkerboard from '@/components/ui/Checkerboard'

const footerLinks = {
  Explore: [
    { href: '/menu', label: 'Menu' },
    { href: '/locations', label: 'Locations' },
    { href: '/our-story', label: 'Our Story' },
    { href: '/news', label: 'News' },
  ],
  Services: [
    { href: '/catering', label: 'Catering' },
    { href: '/careers', label: 'Careers' },
    { href: '/contact', label: 'Contact' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-chwf-black">
      <Checkerboard size={18} color="var(--color-chwf-red)" background="var(--color-chwf-cream)" />

      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <p className="relative z-50 font-script text-chwf-yellow text-3xl leading-none mb-1 -rotate-2">
              waffly good
            </p>
            <p className="font-display text-3xl uppercase leading-none mb-4">
              <span className="text-chwf-red">Chick-in</span>{' '}
              <span className="text-chwf-cream">Waffle</span>
            </p>
            <p className="text-white/60 text-sm leading-relaxed max-w-xs">
              No shortcuts. Just real food. Kansas City&apos;s boldest chicken &amp; waffle spot.
            </p>
            {/* App badges */}
            <div className="flex gap-3 mt-6">
              <a
                href={process.env.NEXT_PUBLIC_APP_STORE_URL ?? '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-xs uppercase tracking-widest rounded-full border-2 border-chwf-yellow text-chwf-yellow px-5 py-3 transition-all duration-200 hover:bg-chwf-yellow hover:text-chwf-black hover:-translate-y-0.5"
              >
                App Store
              </a>
              <a
                href={process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL ?? '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-xs uppercase tracking-widest rounded-full border-2 border-chwf-yellow text-chwf-yellow px-5 py-3 transition-all duration-200 hover:bg-chwf-yellow hover:text-chwf-black hover:-translate-y-0.5"
              >
                Google Play
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, items]) => (
            <div key={group}>
              <p className="font-display text-xs uppercase tracking-[4px] text-chwf-yellow mb-4">{group}</p>
              <ul className="flex flex-col gap-3">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="font-condensed uppercase tracking-widest text-sm text-white/70 hover:text-chwf-yellow transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Oversized wordmark — one line, stretched to the content width.
            textLength pins it to the box so it never wraps or leaves a gap. */}
        <svg
          viewBox="0 0 1000 150"
          className="w-full h-auto text-chwf-cream opacity-[0.07] select-none mb-8"
          aria-hidden="true"
          focusable="false"
        >
          <text
            x="0"
            y="118"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fontSize="150"
            fill="currentColor"
            style={{ fontFamily: 'var(--font-display), sans-serif', textTransform: 'uppercase' }}
          >
            CHICK-IN WAFFLE
          </text>
        </svg>

        {/* Social + legal */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Chick-in Waffle. All rights reserved.
          </p>
          <div className="flex gap-6">
            {[
              { href: 'https://facebook.com/chickinwaffle', label: 'Facebook' },
              { href: 'https://instagram.com/chick_in_waffle_co', label: 'Instagram' },
              { href: 'https://tiktok.com/@chickinwaffleco', label: 'TikTok' },
            ].map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs uppercase tracking-widest text-white/40 hover:text-chwf-yellow transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
