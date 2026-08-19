import type { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/ui/PageHero'
import Checkerboard from '@/components/ui/Checkerboard'
import DishImage from '@/components/ui/DishImage'
import { getAllArticles } from '@/lib/mdx'

export const metadata: Metadata = {
  title: 'News',
  description: 'New drops, new spots, and everything happening at Chick-in Waffle.',
}

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})

export default async function NewsPage() {
  const articles = await getAllArticles()

  return (
    <>
      <PageHero
        eyebrow="News"
        script="fresh off the iron"
        title={
          <>
            What&apos;s
            <br />
            Cooking.
          </>
        }
        intro="New sauces, new spots, and the occasional opinion about waffles."
      />

      <Checkerboard />

      <section className="bg-chwf-red py-20 md:py-24">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
          {articles.length === 0 ? (
            <p className="font-display text-chwf-cream uppercase text-2xl">
              Nothing posted yet. Check back soon.
            </p>
          ) : (
            <div
              className="stagger grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
              data-scroll
              data-scroll-offset="10%"
            >
              {articles.map((article, i) => (
                <Link key={article.slug} href={`/news/${article.slug}`} className="group block">
                  <div
                    className={`relative aspect-[4/3] overflow-hidden sticker transition-transform duration-300 group-hover:-translate-y-2 group-hover:rotate-0 ${
                      i % 2 === 0 ? 'sticker-tilt-left' : 'sticker-tilt-right'
                    }`}
                  >
                    <DishImage
                      src={article.image}
                      alt={article.title}
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>

                  <div className="mt-5">
                    <p className="font-condensed uppercase tracking-widest text-xs text-chwf-yellow mb-2">
                      {dateFormatter.format(new Date(article.date))} · {article.author}
                    </p>
                    <p className="font-display text-chwf-cream uppercase text-2xl leading-none mb-2 group-hover:text-chwf-yellow transition-colors">
                      {article.title}
                    </p>
                    <p className="font-sans text-chwf-cream/70 text-sm leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
