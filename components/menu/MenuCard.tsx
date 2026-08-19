import DishImage from '@/components/ui/DishImage'
import type { MenuItem } from '@/data/menu'

export default function MenuCard({ item }: { item: MenuItem }) {
  return (
    <div className="group bg-chwf-cream border-2 border-chwf-black shadow-[6px_6px_0_0_#0D0D0D] transition-transform duration-300 hover:-translate-y-1">
      <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-chwf-black">
        <DishImage
          src={item.image}
          alt={item.name}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start gap-4 mb-2">
          <p className="font-display text-chwf-black uppercase text-xl leading-none">{item.name}</p>
          {item.price && (
            <p className="font-display text-chwf-red text-base flex-shrink-0">{item.price}</p>
          )}
        </div>
        <p className="font-sans text-chwf-black/65 text-sm leading-relaxed">{item.description}</p>
      </div>
    </div>
  )
}
