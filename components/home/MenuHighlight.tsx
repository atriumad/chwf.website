import DishImage from '@/components/ui/DishImage'
import Link from 'next/link'
import { menuCategories } from '@/data/menu'

export default function MenuHighlight() {
  const featured = menuCategories.slice(0, 4)

  return (
    <section className="bg-chwf-red py-24 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <div className="text-center mb-14" data-scroll data-scroll-offset="15%">
          <p className="relative z-50 font-script text-chwf-yellow text-3xl md:text-4xl leading-none mb-1 reveal">
            straight off the iron
          </p>
          <h2 className="font-display text-chwf-cream uppercase text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.85] tracking-tight">
            <span className="line-mask"><span>Signature</span></span>
            <span className="line-mask"><span>Delights</span></span>
          </h2>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 stagger"
          data-scroll
          data-scroll-offset="10%"
        >
          {featured.map((cat, i) => (
            <Link
              key={cat.id}
              href={`/menu/${cat.slug}`}
              className="group block"
            >
              <div
                className={`relative aspect-[4/5] overflow-hidden sticker transition-transform duration-300 group-hover:-translate-y-2 group-hover:rotate-0 ${
                  i % 2 === 0 ? 'sticker-tilt-left' : 'sticker-tilt-right'
                }`}
              >
                <DishImage
                  src={cat.image}
                  alt={cat.name}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-chwf-cream px-4 py-3">
                  <p className="font-display text-chwf-black uppercase text-lg leading-none">
                    {cat.name}
                  </p>
                  <p className="font-sans text-chwf-black/60 text-xs mt-1 line-clamp-2">
                    {cat.description}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="flex justify-center mt-14" data-scroll data-scroll-offset="10%">
          <Link
            href="/menu"
            className="reveal inline-flex items-center gap-2 font-display uppercase tracking-widest text-sm bg-chwf-yellow text-chwf-black rounded-full border-2 border-chwf-black px-10 py-4 shadow-[5px_5px_0_0_#0D0D0D] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_0_#0D0D0D]"
          >
            Explore the Full Menu →
          </Link>
        </div>
      </div>
    </section>
  )
}
