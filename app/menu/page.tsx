import type { Metadata } from 'next'
import { menuCategories } from '@/data/menu'
import CategoryCard from '@/components/menu/CategoryCard'
import PageHero from '@/components/ui/PageHero'
import Checkerboard from '@/components/ui/Checkerboard'
import Marquee from '@/components/home/Marquee'
import Button from '@/components/ui/Button'

export const metadata: Metadata = {
  title: 'Menu',
  description: 'Hand-breaded tenders, loaded waffles, and 8 signature sauces. No shortcuts.',
}

export default function MenuPage() {
  return (
    <>
      <PageHero
        eyebrow="The Menu"
        script="straight off the iron"
        title={
          <>
            Real Food.
            <br />
            No Shortcuts.
          </>
        }
        intro="Every tender hand-breaded each morning, every waffle pressed to order, eight sauces made in-house."
      />

      <Checkerboard />

      <section className="bg-chwf-red py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          <div
            className="stagger grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
            data-scroll
            data-scroll-offset="10%"
          >
            {menuCategories.map((cat, i) => (
              <CategoryCard key={cat.id} category={cat} index={i} />
            ))}
          </div>

          <div className="flex justify-center mt-14">
            <Button
              href="https://order.chick-in-waffle.com"
              external
              variant="pill"
              className="text-sm py-4 px-12"
            >
              Order Online
            </Button>
          </div>
        </div>
      </section>

      <Marquee />
    </>
  )
}
