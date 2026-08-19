const socials = [
  { href: 'https://instagram.com/chick_in_waffle_co', label: 'Instagram' },
  { href: 'https://tiktok.com/@chickinwaffleco', label: 'TikTok' },
  { href: 'https://facebook.com/chickinwaffle', label: 'Facebook' },
]

export default function SocialFeed() {
  return (
    <section className="bg-chwf-black grain py-24 overflow-hidden">
      <div
        className="max-w-[1440px] mx-auto px-6 lg:px-20 text-center"
        data-scroll
        data-scroll-offset="15%"
      >
        <p className="relative z-50 font-script text-chwf-yellow text-3xl md:text-4xl leading-none mb-1 reveal">
          follow the madness
        </p>
        <h2 className="font-display text-chwf-cream uppercase text-[clamp(2rem,5vw,4.5rem)] leading-[0.85] mb-3">
          <span className="line-mask pb-3"><span>@chick_in_waffle_co</span></span>
        </h2>
        <p className="font-condensed text-white/50 text-xs uppercase tracking-[4px] mb-14 reveal">
          Tag us and land on the wall
        </p>

        {/* Photo wall — tilted sticker tiles */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6 mb-14 stagger"
          data-scroll
          data-scroll-offset="10%"
        >
          {Array.from({ length: 8 }).map((_, i) => {
            const stripe = ['#FFD000', '#E8250D', '#FFF5E1'][i % 3]
            return (
            <div
              key={i}
              className={`aspect-square sticker bg-chwf-black flex items-center justify-center transition-transform duration-300 hover:rotate-0 hover:-translate-y-2 ${
                i % 2 === 0 ? 'sticker-tilt-left' : 'sticker-tilt-right'
              }`}
              style={{
                backgroundImage: `repeating-linear-gradient(45deg, ${stripe} 0 14px, #0D0D0D 14px 28px)`,
              }}
            >
              <span className="font-display text-[10px] uppercase tracking-[3px] text-chwf-cream/70 bg-chwf-black/80 px-3 py-2">
                Photo {i + 1}
              </span>
            </div>
            )
          })}
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {socials.map((s) => (
            <a
              key={s.href}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-xs uppercase tracking-widest text-chwf-black bg-chwf-yellow rounded-full border-2 border-chwf-cream px-8 py-4 shadow-[5px_5px_0_0_#E8250D] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#E8250D]"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
