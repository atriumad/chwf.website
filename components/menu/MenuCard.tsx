import Image from 'next/image'
import type { MenuItem } from '@/data/menu'

export default function MenuCard({ item }: { item: MenuItem }) {
  return (
    <div className="group bg-white/5 hover:bg-white/8 transition-colors">
      <div className="relative aspect-[4/3] overflow-hidden">
        <div className="absolute inset-0 bg-chwf-black/50" />
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover transition-transform duration-200 group-hover:scale-[1.02]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
      </div>
      <div className="p-6">
        <div className="flex justify-between items-start gap-4 mb-2">
          <p className="font-display text-chwf-white uppercase text-xl leading-none">{item.name}</p>
          {item.price && (
            <p className="font-display text-chwf-yellow text-base flex-shrink-0">{item.price}</p>
          )}
        </div>
        <p className="font-sans text-white/60 text-sm leading-relaxed">{item.description}</p>
      </div>
    </div>
  )
}
