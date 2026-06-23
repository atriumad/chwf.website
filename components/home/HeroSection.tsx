import Button from '@/components/ui/Button'

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-chwf-black grain flex items-center overflow-hidden">
      {/* Background gradient — replaces missing hero-bg.jpg */}
      <div
        className="absolute inset-0 opacity-30"
        style={{ background: 'linear-gradient(135deg, #1a0a00 0%, #0D0D0D 100%)' }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-20 py-32">
        <p className="font-display text-chwf-yellow text-xs uppercase tracking-[6px] mb-6 animate-fade-up">
          Kansas City&apos;s #1 Chicken &amp; Waffle
        </p>

        <h1 className="font-display text-chwf-white uppercase leading-none mb-4 animate-fade-up animation-delay-100">
          <span className="block text-[clamp(3rem,10vw,9rem)]">Waffly</span>
          <span className="block text-[clamp(3rem,10vw,9rem)] text-chwf-yellow">Good</span>
          <span className="block text-[clamp(3rem,10vw,9rem)]">Chicken</span>
        </h1>

        <p className="font-condensed text-white/70 text-xl uppercase tracking-widest mb-12 animate-fade-up animation-delay-200">
          No Shortcuts. Just Real Food.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 animate-fade-up animation-delay-300">
          <Button
            href="#app-download"
            variant="primary"
            className="text-base py-5 px-12"
          >
            Download the App
          </Button>
          <Button
            href="https://order.chick-in-waffle.com"
            external
            variant="secondary"
            className="text-base py-5 px-12"
          >
            Order Online
          </Button>
        </div>

        <p className="mt-8 text-xs text-white/40 font-sans animate-fade-up animation-delay-400">
          Available on iOS &amp; Android · Earn rewards on every order
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-xs text-white/30 font-display uppercase tracking-widest">Scroll</span>
        <div className="w-px h-8 bg-chwf-yellow/40" />
      </div>
    </section>
  )
}
