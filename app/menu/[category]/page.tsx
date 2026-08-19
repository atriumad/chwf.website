import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { menuCategories } from '@/data/menu'
import MenuCard from '@/components/menu/MenuCard'
import PageHero from '@/components/ui/PageHero'
import Checkerboard from '@/components/ui/Checkerboard'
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
    <>
      <PageHero eyebrow="The Menu" title={cat.name} intro={cat.description}>
        <Link
          href="/menu"
          className="font-display text-xs uppercase tracking-[3px] text-chwf-red hover:text-chwf-black transition-colors"
        >
          ← All categories
        </Link>
      </PageHero>

      <Checkerboard />

      <section className="bg-chwf-cream paper-grid py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <div
            className="stagger grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7"
            data-scroll
            data-scroll-offset="10%"
          >
            {cat.items.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>

          <div className="mt-16 flex flex-col sm:flex-row justify-center gap-4">
            <Button
              href="https://order.chick-in-waffle.com"
              external
              variant="pill"
              className="text-sm py-4 px-12"
            >
              Order Now
            </Button>
            <Button href="/menu" variant="pillOutline" className="text-sm py-4 px-12">
              Back to Menu
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
