import Button from '@/components/ui/Button'

const benefits = [
  'Earn points on every order',
  'Exclusive app-only deals',
  'Skip the line — order ahead',
  'Track your rewards balance',
]

export default function AppDownload() {
  return (
    <section id="app-download" className="bg-chwf-black grain py-24 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Copy */}
          <div>
            <p className="font-display text-xs text-chwf-yellow uppercase tracking-[6px] mb-4">
              The App
            </p>
            <h2 className="font-display text-chwf-white uppercase text-[clamp(2.5rem,5vw,5rem)] leading-none mb-6">
              Built<br />
              <span className="text-chwf-yellow">Different</span>
            </h2>
            <p className="font-sans text-white/70 text-lg leading-relaxed mb-8 max-w-sm">
              Download the Chick-in Waffle app and turn every order into rewards. Kansas City&apos;s most addictive loyalty program.
            </p>

            <ul className="flex flex-col gap-3 mb-10">
              {benefits.map((b) => (
                <li key={b} className="flex items-center gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-chwf-yellow flex-shrink-0" />
                  <span className="font-sans text-white/80 text-sm">{b}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                href={process.env.NEXT_PUBLIC_APP_STORE_URL ?? '#'}
                external
                variant="primary"
                className="text-sm py-4 px-8"
              >
                Download on iOS
              </Button>
              <Button
                href={process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL ?? '#'}
                external
                variant="secondary"
                className="text-sm py-4 px-8"
              >
                Get on Android
              </Button>
            </div>
          </div>

          {/* Phone mockup */}
          <div className="relative flex justify-center">
            <div className="relative w-64 h-[500px] rounded-[2.5rem] border-4 border-white/20 bg-chwf-black/60 overflow-hidden shadow-2xl shadow-chwf-yellow/10">
              {/* App screenshot goes inside — replace with real screenshot */}
              <div className="absolute inset-0 bg-gradient-to-br from-chwf-yellow/20 to-chwf-red/20 flex items-center justify-center">
                <p className="font-display text-chwf-white/30 text-xs uppercase tracking-widest text-center px-4">
                  App Screenshot<br />Coming Soon
                </p>
              </div>
            </div>
            {/* Glow effect */}
            <div className="absolute inset-0 bg-chwf-yellow/5 rounded-full blur-3xl -z-10" />
          </div>
        </div>
      </div>
    </section>
  )
}
