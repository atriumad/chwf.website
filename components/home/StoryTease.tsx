import Link from 'next/link'

export default function StoryTease() {
  return (
    <section className="bg-chwf-red py-24">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="font-display text-xs text-chwf-white/60 uppercase tracking-[6px] mb-4">
              Our Story
            </p>
            <h2 className="font-display text-chwf-white uppercase text-[clamp(2.5rem,5vw,5rem)] leading-none mb-6">
              Started Small.<br />Built Different.
            </h2>
            <p className="font-sans text-white/80 text-lg leading-relaxed mb-8 max-w-sm">
              Dennis and Sara started with a craving and a home kitchen. What they built became Kansas City&apos;s most addictive fast food story.
            </p>
            <Link
              href="/our-story"
              className="font-display text-xs uppercase tracking-widest text-chwf-white border-b-2 border-chwf-white/40 pb-1 hover:border-chwf-white transition-colors"
            >
              Read Our Story →
            </Link>
          </div>

          {/* Founders photo placeholder */}
          <div className="relative aspect-[4/3] overflow-hidden rounded">
            <div className="absolute inset-0 bg-gradient-to-br from-chwf-black/50 to-chwf-black/80 z-10" />
            <div className="absolute inset-0 bg-gradient-to-br from-chwf-yellow/10 to-chwf-red/10" />
            <p className="absolute inset-0 flex items-center justify-center font-display text-chwf-white/30 text-xs uppercase tracking-widest text-center px-4">
              Founders Photo<br />Coming Soon
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
