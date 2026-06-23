import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const contentDir = path.join(process.cwd(), 'content/news')

export type ArticleMeta = {
  title: string
  date: string
  slug: string
  excerpt: string
  image: string
  author: string
}

export async function getAllArticles(): Promise<ArticleMeta[]> {
  const files = fs.readdirSync(contentDir).filter((f) => f.endsWith('.mdx'))
  return files
    .map((filename) => {
      const raw = fs.readFileSync(path.join(contentDir, filename), 'utf-8')
      const { data } = matter(raw)
      return data as ArticleMeta
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export async function getArticle(slug: string): Promise<{ meta: ArticleMeta; content: string }> {
  const filename = `${slug}.mdx`
  const filepath = path.join(contentDir, filename)
  if (!fs.existsSync(filepath)) {
    throw new Error(`Article not found: ${slug}`)
  }
  const raw = fs.readFileSync(filepath, 'utf-8')
  const { data, content } = matter(raw)
  return { meta: data as ArticleMeta, content }
}
