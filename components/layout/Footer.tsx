import Link from 'next/link'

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
    <footer className="bg-chwf-black border-t border-white/10 pt-16 pb-8">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="md:col-span-2">
            <p className="font-display text-chwf-yellow text-3xl uppercase mb-4">
              Chick-in Waffle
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
                className="font-display text-xs uppercase tracking-widest border border-chwf-yellow text-chwf-yellow px-4 py-2 hover:bg-chwf-yellow hover:text-chwf-black transition-colors"
              >
                App Store
              </a>
              <a
                href={process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL ?? '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="font-display text-xs uppercase tracking-widest border border-chwf-yellow text-chwf-yellow px-4 py-2 hover:bg-chwf-yellow hover:text-chwf-black transition-colors"
              >
                Google Play
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([group, items]) => (
            <div key={group}>
              <p className="font-display text-xs uppercase tracking-widest text-white/40 mb-4">{group}</p>
              <ul className="flex flex-col gap-3">
                {items.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-white/70 hover:text-chwf-yellow transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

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
