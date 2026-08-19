import Button from '@/components/ui/Button'

/** Small sparkle mark, borrowed from old-school diner menu art. */
function Sparkle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="currentColor">
      <path d="M12 0c.6 5.7 5.7 10.8 12 12-6.3 1.2-11.4 6.3-12 12-.6-5.7-5.7-10.8-12-12C6.3 10.8 11.4 5.7 12 0Z" />
    </svg>
  )
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen bg-chwf-cream paper-grid overflow-hidden flex items-center">
      {/* Sparkles */}
      <Sparkle className="absolute top-28 left-[7%] w-6 h-6 text-chwf-red/60 animate-fade-up" />
      <Sparkle className="absolute bottom-32 right-[9%] w-8 h-8 text-chwf-yellow animate-fade-up animation-delay-300" />
      <Sparkle className="absolute top-[52%] left-[4%] w-4 h-4 text-chwf-black/25 animate-fade-up animation-delay-200" />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 lg:px-20 py-20 md:py-24">
        {/* Wordmark lockup — CHICK-IN in red over WAFFLE in solid black,
            with the script accent riding on top of both. */}
        <div className="relative">
          <h1 className="font-display uppercase text-center leading-[0.78]">
            <span className="block text-chwf-red text-[clamp(3rem,13vw,11.5rem)] tracking-tight drop-shadow-[6px_6px_0_rgba(13,13,13,0.14)] animate-fade-up animation-delay-100">
              Chick-in
            </span>
            <span className="block text-chwf-black text-[clamp(3.5rem,16vw,14rem)] tracking-tight animate-fade-up animation-delay-200">
              Waffle
            </span>
          </h1>

          {/* Script accent — centered, above everything */}
          <span className="pointer-events-none absolute z-50 left-1/2 top-[42%] -translate-x-1/2 -rotate-[6deg] font-script text-chwf-yellow text-[clamp(2.5rem,8vw,7rem)] leading-none drop-shadow-[4px_4px_0_#0D0D0D] animate-fade-up animation-delay-300">
            waffly good
          </span>
        </div>

        {/* CTA */}
        <div className="relative z-40 mt-12 md:mt-16 flex flex-col sm:flex-row justify-center items-center gap-4 animate-fade-up animation-delay-300">
          <Button href="https://order.chick-in-waffle.com" external variant="pill" className="text-sm py-4 px-10">
            Order Now
          </Button>
          <Button href="#app-download" variant="pillOutline" className="text-sm py-4 px-10">
            Get the App
          </Button>
        </div>

        <p className="relative z-40 mt-6 text-center font-condensed text-chwf-black/50 text-[10px] uppercase tracking-[4px] animate-fade-up animation-delay-400">
          8 signature sauces · 6 KC locations · Rewards on every order
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="text-[10px] text-chwf-black/40 font-display uppercase tracking-widest">Scroll</span>
        <div className="w-px h-6 bg-chwf-red/50" />
      </div>
    </section>
  )
}
