import Button from '@/components/ui/Button'

const benefits = [
  'Earn points on every order',
  'Exclusive app-only deals',
  'Skip the line — order ahead',
  'Track your rewards balance',
]

export default function AppDownload() {
  return (
    <section id="app-download" className="relative bg-chwf-black grain py-24 overflow-hidden">
      {/* Oversized ghost word behind the block */}
      <span
        className="pointer-events-none absolute -left-6 top-10 font-display uppercase text-chwf-cream opacity-[0.05] text-[22vw] leading-none tracking-tight select-none"
        aria-hidden="true"
      >
        Rewards
      </span>

      <div className="relative max-w-[1440px] mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Copy */}
          <div data-scroll data-scroll-offset="15%" className="stagger">
            <p className="relative z-50 font-script text-chwf-yellow text-3xl md:text-4xl leading-none mb-1 -rotate-2">
              tap, order, eat
            </p>
            <h2 className="font-display text-chwf-cream uppercase text-[clamp(2.5rem,5.5vw,5.5rem)] leading-[0.85] mb-6">
              Built<br />
              <span className="text-chwf-yellow">Different</span>
            </h2>
            <p className="font-sans text-white/70 text-lg leading-relaxed mb-8 max-w-sm">
              Download the Chick-in Waffle app and turn every order into rewards. Kansas City&apos;s most addictive loyalty program.
            </p>

            <ul className="flex flex-wrap gap-3 mb-10">
              {benefits.map((b) => (
                <li
                  key={b}
                  className="font-condensed uppercase tracking-widest text-xs text-chwf-cream border-2 border-chwf-cream/30 rounded-full px-4 py-2"
                >
                  {b}
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                href={process.env.NEXT_PUBLIC_APP_STORE_URL ?? '#'}
                external
                variant="pill"
                className="text-sm py-4 px-8"
              >
                Download on iOS
              </Button>
              <Button
                href={process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL ?? '#'}
                external
                variant="secondary"
                className="text-sm py-4 px-8 rounded-full"
              >
                Get on Android
              </Button>
            </div>
          </div>

          {/* Phone mockup — sticker framed, parallaxed */}
          <div className="relative flex justify-center" data-scroll data-scroll-speed="0.2">
            <div className="relative w-64 h-[500px] rounded-[2.5rem] border-4 border-chwf-cream bg-chwf-black overflow-hidden shadow-[14px_14px_0_0_#E8250D] rotate-2">
              <div className="absolute inset-0 bg-gradient-to-br from-chwf-yellow/25 to-chwf-red/25 flex items-center justify-center">
                <p className="font-display text-chwf-cream/40 text-xs uppercase tracking-widest text-center px-4">
                  App Screenshot<br />Coming Soon
                </p>
              </div>
            </div>
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-chwf-yellow text-chwf-black font-display uppercase text-xs tracking-widest px-5 py-3 rounded-full border-2 border-chwf-black -rotate-3 whitespace-nowrap">
              Free · iOS &amp; Android
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
