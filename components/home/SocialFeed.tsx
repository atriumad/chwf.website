export default function SocialFeed() {
  return (
    <section className="bg-chwf-black grain py-24">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 text-center">
        <p className="font-display text-xs text-chwf-yellow uppercase tracking-[6px] mb-3">
          Follow the Madness
        </p>
        <h2 className="font-display text-chwf-white uppercase text-[clamp(2rem,4vw,4rem)] leading-none mb-4">
          @chick_in_waffle_co
        </h2>
        <p className="font-sans text-white/50 text-sm mb-12">
          TikTok · Instagram · Facebook
        </p>

        {/* Social grid placeholder — replace with real embed or API grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-1 mb-12">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="aspect-square bg-white/5 flex items-center justify-center text-white/10 font-display text-xs uppercase tracking-widest"
            >
              Photo {i + 1}
            </div>
          ))}
        </div>

        <div className="flex justify-center gap-6">
          {[
            { href: 'https://instagram.com/chick_in_waffle_co', label: 'Instagram' },
            { href: 'https://tiktok.com/@chickinwaffleco', label: 'TikTok' },
            { href: 'https://facebook.com/chickinwaffle', label: 'Facebook' },
          ].map((s) => (
            <a
              key={s.href}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-xs uppercase tracking-widest text-white/40 border border-white/20 px-6 py-3 hover:border-chwf-yellow hover:text-chwf-yellow transition-colors"
            >
              {s.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
