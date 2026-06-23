import type { Metadata } from 'next'
import { menuCategories } from '@/data/menu'
import CategoryCard from '@/components/menu/CategoryCard'

export const metadata: Metadata = {
  title: 'Menu',
  description: 'Hand-breaded tenders, loaded waffles, and 8 signature sauces. No shortcuts.',
}

export default function MenuPage() {
  return (
    <div className="bg-chwf-black min-h-screen">
      {/* Header */}
      <div className="grain bg-chwf-black pt-24 pb-16 px-6 lg:px-20 max-w-[1440px] mx-auto">
        <p className="font-display text-xs text-chwf-yellow uppercase tracking-[6px] mb-4">
          The Menu
        </p>
        <h1 className="font-display text-chwf-white uppercase text-[clamp(3rem,8vw,7rem)] leading-none">
          Real Food.<br />No Shortcuts.
        </h1>
      </div>

      {/* Categories grid */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-1">
          {menuCategories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))}
        </div>
      </div>
    </div>
  )
}
