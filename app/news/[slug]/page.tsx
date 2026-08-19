import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { MDXRemote } from 'next-mdx-remote/rsc'
import Checkerboard from '@/components/ui/Checkerboard'
import DishImage from '@/components/ui/DishImage'
import Button from '@/components/ui/Button'
import { getAllArticles, getArticle } from '@/lib/mdx'

export const dynamicParams = false

const dateFormatter = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
})

export async function generateStaticParams() {
  const articles = await getAllArticles()
  return articles.map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params

  try {
    const { meta } = await getArticle(slug)
    return { title: meta.title, description: meta.excerpt }
  } catch {
    return {}
  }
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  let article: Awaited<ReturnType<typeof getArticle>>

  try {
    article = await getArticle(slug)
  } catch {
    notFound()
  }

  const { meta, content } = article

  return (
    <>
      <article className="bg-chwf-cream paper-grid pt-16 pb-20 md:pt-24 md:pb-24">
        <div className="max-w-[820px] mx-auto px-6">
          <Link
            href="/news"
            className="inline-block font-display text-xs uppercase tracking-[3px] text-chwf-red hover:text-chwf-black transition-colors mb-8"
          >
            ← All news
          </Link>

          <p className="font-condensed uppercase tracking-widest text-xs text-chwf-black/60 mb-3">
            {dateFormatter.format(new Date(meta.date))} · {meta.author}
          </p>

          <h1 className="font-display text-chwf-black uppercase text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.85] mb-8">
            {meta.title}
          </h1>

          <div className="relative aspect-[16/9] overflow-hidden sticker sticker-tilt-right mb-12">
            <DishImage src={meta.image} alt={meta.title} sizes="(max-width: 820px) 100vw, 820px" />
          </div>

          <div className="article-body">
            <MDXRemote source={content} />
          </div>
        </div>
      </article>

      <Checkerboard />

      <section className="bg-chwf-black grain py-16 text-center">
        <p className="relative z-50 font-script text-chwf-yellow text-4xl md:text-5xl leading-none mb-4 -rotate-2">
          hungry yet
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button href="https://order.chick-in-waffle.com" external variant="pill" className="text-sm py-4 px-10">
            Order Now
          </Button>
          <Button href="/news" variant="secondary" className="text-sm py-4 px-10 rounded-full">
            More News
          </Button>
        </div>
      </section>
    </>
  )
}
