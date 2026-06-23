import Image from 'next/image'
import Link from 'next/link'
import { menuCategories } from '@/data/menu'

export default function MenuHighlight() {
  const featured = menuCategories.slice(0, 4)

  return (
    <section className="bg-chwf-cream py-24">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <p className="font-display text-xs text-chwf-red uppercase tracking-[6px] mb-3">
              The Menu
            </p>
            <h2 className="font-display text-chwf-black uppercase text-[clamp(2.5rem,5vw,5rem)] leading-none">
              Pick Your<br />Weapon
            </h2>
          </div>
          <Link
            href="/menu"
            className="font-display text-xs uppercase tracking-widest text-chwf-black border-b-2 border-chwf-red pb-1 hover:text-chwf-red transition-colors mt-6 md:mt-0"
          >
            Full Menu →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1">
          {featured.map((cat) => (
            <Link
              key={cat.id}
              href={`/menu/${cat.slug}`}
              className="group relative aspect-[4/3] overflow-hidden block"
            >
              {/* Fallback color while image loads */}
              <div className="absolute inset-0 bg-chwf-black" />
              <Image
                src={cat.image}
                alt={cat.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
              {/* Default label */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 bg-gradient-to-t from-chwf-black/80 to-transparent">
                <p className="font-display text-chwf-white uppercase text-2xl leading-none">
                  {cat.name}
                </p>
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-chwf-yellow/90 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-6">
                <p className="font-display text-chwf-black uppercase text-2xl leading-none text-center mb-2">
                  {cat.name}
                </p>
                <p className="font-sans text-chwf-black/70 text-sm text-center">
                  {cat.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
