import Image from 'next/image'
import Link from 'next/link'

export default function StoryTease() {
  return (
    <section className="bg-chwf-cream paper-grid py-24 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div data-scroll data-scroll-offset="15%" className="stagger">
            <p className="font-display text-xs text-chwf-red uppercase tracking-[6px] mb-3">
              Our Story
            </p>
            <h2 className="font-display text-chwf-black uppercase text-[clamp(2.5rem,5.5vw,5.5rem)] leading-[0.85] mb-2">
              Started Small.
            </h2>
            <p className="relative z-50 font-script text-chwf-red text-4xl md:text-5xl leading-none mb-2 -rotate-2">
              built different
            </p>
            <p className="font-sans text-chwf-black/70 text-lg leading-relaxed mb-8 max-w-sm">
              Dennis and Sara started with a craving and a home kitchen. What they built became Kansas City&apos;s most addictive fast food story.
            </p>
            <Link
              href="/our-story"
              className="inline-flex items-center gap-2 font-display uppercase tracking-widest text-sm bg-chwf-cream text-chwf-red rounded-full border-2 border-chwf-red px-8 py-4 shadow-[5px_5px_0_0_#E8250D] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#E8250D]"
            >
              Read Our Story →
            </Link>
          </div>

          {/* Founders photo — tilted sticker */}
          <div data-scroll data-scroll-speed="0.15" className="relative">
            <div
              className="relative aspect-[4/3] overflow-hidden sticker sticker-tilt-right reveal-scale"
              data-scroll
              data-scroll-offset="10%"
            >
              <Image
                src="/founders.jpg"
                alt="Dennis and Sara, founders of Chick-in Waffle"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <span className="absolute -bottom-5 -left-4 md:left-4 bg-chwf-yellow text-chwf-black font-display uppercase text-xs tracking-widest px-5 py-3 rounded-full border-2 border-chwf-black -rotate-3">
              Est. Kansas City
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
