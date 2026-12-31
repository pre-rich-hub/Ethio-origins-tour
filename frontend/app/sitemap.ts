import type { MetadataRoute } from 'next'
import { isPublishedCompletePost } from '@/features/blog/data/posts'
import { destinations } from '@/features/destinations'
import { tourCategories } from '@/features/tours'
import { getBlogPosts, getTours } from '@/lib/api/cms'
import { absoluteUrl } from '@/lib/seo/urls'

// Tours and posts are managed in the admin, so the list is rebuilt from them every few minutes.
export const revalidate = 300

/** Sitemap files are XML, so an address with `&` in it would break them. */
function sitemapImages(image: string) {
  return image.includes('&') ? undefined : [absoluteUrl(image)]
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [tours, posts] = await Promise.all([getTours(), getBlogPosts()])
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl('/'),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: absoluteUrl('/destinations'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: absoluteUrl('/tours'),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: absoluteUrl('/about'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: absoluteUrl('/blog'),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: absoluteUrl('/contact'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: absoluteUrl('/gallery'),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: absoluteUrl('/terms'),
      changeFrequency: 'yearly',
      priority: 0.2,
    },
    {
      url: absoluteUrl('/privacy'),
      changeFrequency: 'yearly',
      priority: 0.2,
    },
  ]

  const destinationPages: MetadataRoute.Sitemap = destinations
    .filter((destination) => destination.indexable)
    .map((destination) => ({
      url: absoluteUrl(destination.seo.canonicalPath),
      images: sitemapImages(destination.image),
      changeFrequency: 'monthly',
      priority: 0.8,
    }))

  const blogPages: MetadataRoute.Sitemap = posts
    .filter(isPublishedCompletePost)
    .map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      changeFrequency: 'monthly',
      priority: 0.6,
    }))

  const categoryPages: MetadataRoute.Sitemap = tourCategories
    .filter((category) => category.indexable)
    .map((category) => ({
      url: absoluteUrl(category.seo.canonicalPath),
      changeFrequency: 'monthly',
      priority: 0.7,
    }))

  const tourPages: MetadataRoute.Sitemap = tours.map((tour) => ({
    url: absoluteUrl(tour.seo.canonicalPath),
    images: sitemapImages(tour.image),
    changeFrequency: 'monthly',
    priority: 0.8,
  }))

  return [
    ...staticPages,
    ...destinationPages,
    ...categoryPages,
    ...tourPages,
    ...blogPages,
  ]
}
