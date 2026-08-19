import Link from 'next/link'
import DishImage from '@/components/ui/DishImage'
import type { MenuCategory } from '@/data/menu'

export default function CategoryCard({
  category,
  index = 0,
}: {
  category: MenuCategory
  index?: number
}) {
  return (
    <Link href={`/menu/${category.slug}`} className="group block">
      <div
        className={`relative aspect-[4/3] overflow-hidden sticker transition-transform duration-300 group-hover:-translate-y-2 group-hover:rotate-0 ${
          index % 2 === 0 ? 'sticker-tilt-left' : 'sticker-tilt-right'
        }`}
      >
        <DishImage
          src={category.image}
          alt={category.name}
          sizes="(max-width: 768px) 100vw, 50vw"
          className="transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute inset-x-0 bottom-0 bg-chwf-cream px-5 py-4">
          <p className="font-display text-chwf-black uppercase text-2xl leading-none">
            {category.name}
          </p>
          <p className="font-sans text-chwf-black/60 text-sm mt-1">{category.description}</p>
        </div>
      </div>
    </Link>
  )
}
