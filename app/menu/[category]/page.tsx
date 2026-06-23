import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { menuCategories } from '@/data/menu'
import MenuCard from '@/components/menu/MenuCard'
import Button from '@/components/ui/Button'

export const dynamicParams = false

export async function generateStaticParams() {
  return menuCategories.map((cat) => ({ category: cat.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>
}): Promise<Metadata> {
  const { category: slug } = await params
  const cat = menuCategories.find((c) => c.slug === slug)
  if (!cat) return {}
  return {
    title: cat.name,
    description: cat.description,
  }
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  const { category: slug } = await params
  const cat = menuCategories.find((c) => c.slug === slug)
  if (!cat) notFound()

  return (
    <div className="bg-chwf-black min-h-screen">
      {/* Header */}
      <div className="grain bg-chwf-black pt-24 pb-16 px-6 lg:px-20 max-w-[1440px] mx-auto">
        <Button href="/menu" variant="ghost" className="text-white/40 text-xs mb-8 px-0">
          ← Back to Menu
        </Button>
        <p className="font-display text-xs text-chwf-yellow uppercase tracking-[6px] mb-4">
          {cat.name}
        </p>
        <h1 className="font-display text-chwf-white uppercase text-[clamp(3rem,8vw,7rem)] leading-none mb-4">
          {cat.name}
        </h1>
        <p className="font-sans text-white/60 text-lg">{cat.description}</p>
      </div>

      {/* Items */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1">
          {cat.items.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>

        {/* Order CTA */}
        <div className="mt-16 text-center">
          <Button
            href="https://order.chick-in-waffle.com"
            external
            variant="primary"
            className="text-base py-5 px-16"
          >
            Order Now
          </Button>
        </div>
      </div>
    </div>
  )
}
