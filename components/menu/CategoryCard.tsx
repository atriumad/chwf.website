import Image from 'next/image'
import Link from 'next/link'
import type { MenuCategory } from '@/data/menu'

export default function CategoryCard({ category }: { category: MenuCategory }) {
  return (
    <Link href={`/menu/${category.slug}`} className="group block relative aspect-[3/2] overflow-hidden">
      <div className="absolute inset-0 bg-chwf-black" />
      <Image
        src={category.image}
        alt={category.name}
        fill
        className="object-cover transition-transform duration-300 group-hover:scale-105"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-chwf-black/90 to-transparent" />
      <div className="absolute bottom-0 left-0 p-8">
        <p className="font-display text-chwf-white uppercase text-3xl leading-none mb-1">
          {category.name}
        </p>
        <p className="font-sans text-white/60 text-sm">{category.description}</p>
      </div>
      <div className="absolute inset-0 bg-chwf-yellow/10 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
    </Link>
  )
}
