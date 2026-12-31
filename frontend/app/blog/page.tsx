import type { Metadata } from 'next'
import { Navbar } from '@/components/layout/navbar'
import { SiteFooter } from '@/components/layout/site-footer'
import { BlogHero, BlogPostsSection } from '@/features/blog'
import { getBlogPosts } from '@/lib/api/cms'
import { createMetadata } from '@/lib/seo/create-metadata'

export const metadata: Metadata = createMetadata({
  title: 'Ethiopia Travel Guide, Tips & Inspiration',
  description:
    'Travel stories and planning tips from Ethio Origins Tour, a local tour company in Addis Ababa: places, festivals, culture and heritage in Ethiopia.',
  canonicalPath: '/blog',
  primaryKeyword: 'Ethiopia Travel Guide',
  secondaryKeywords: [
    'Ethiopia Travel Tips',
    'Ethiopia Travel Planning',
    'Ethiopia Holiday Planner',
    'Ethiopia Destination Guides',
  ],
  ogImage: '/images/gallery-market.png',
  ogImageAlt: 'Vibrant Ethiopian market for travel inspiration',
})

export default async function BlogPage() {
  const posts = await getBlogPosts()

  return (
    <main className="bg-background text-foreground">
      <Navbar />
      <BlogHero />
      <BlogPostsSection items={posts} />
      <SiteFooter />
    </main>
  )
}
