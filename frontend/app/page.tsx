import { Navbar } from '@/components/layout/navbar'
import { SiteFooter } from '@/components/layout/site-footer'
import { createMetadata } from '@/lib/seo/create-metadata'
import {
  getFeaturedDestinations,
  getGalleryImages,
  // getTestimonials,
} from '@/lib/api/cms'
import {
  BrandStory,
  CustomJourneys,
  Experiences,
  FeaturedDestinations,
  Hero,
  HomeGallery,
  // HomeTestimonials,
  TrustStrip,
  TrustindexReviews,
  WhyEthiopia,
} from '@/features/home'
import { tours } from '@/features/tours'

export const metadata = createMetadata({
  title: 'Ethio Origins Tour | Local Ethiopia Tour Company',
  description:
    'Ethio Origins Tour is a local tour company in Addis Ababa. Private and guided tours to Lalibela, Gondar, the Omo Valley, Danakil and Simien Mountains.',
  canonicalPath: '/',
  primaryKeyword: 'Ethiopia Tour Company',
  secondaryKeywords: [
    'Ethiopia Travel Agency',
    'Best Tour Operator in Ethiopia',
    'Trusted Ethiopian Tour Operator',
    'Ethiopia Travel Experts',
    'Ethiopia Travel Services',
    'Ethiopia Tourism Company',
  ],
  ogImage: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782244137/Ancient_Wonders_The_Monolithic_Rock-Cut_Church_of_Lalibela_Ethiopia_gh7iwx.jpg',
  ogImageAlt: 'Ethiopian landscape with mountain light',
})

// The 10-day and 8-day Omo tours share a cover photo, so the homepage gives the first its own.
const homeTourImages: Record<string, string> = {
  '10-day-omo-valley-and-bale-mountains-cultural-adventure':
    '/images/home/omo-valley-portrait.webp',
}

export default async function Page() {
  const [featuredDestinations, galleryImages] = await Promise.all([
    getFeaturedDestinations(),
    getGalleryImages(),
    // getTestimonials(),
  ])
  const featuredTours = tours.slice(0, 6).map((tour) => ({
    title: tour.title,
    slug: tour.slug,
    image: homeTourImages[tour.slug] ?? tour.image,
    duration: tour.duration,
    highlights: tour.highlights,
    description: tour.description,
  }))

  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <TrustStrip />
      <Experiences items={featuredTours} />
      <FeaturedDestinations items={featuredDestinations} />
      <WhyEthiopia />
      <CustomJourneys />
      {/* Manual testimonials are temporarily hidden in favor of live Trustindex reviews. */}
      {/* <HomeTestimonials items={testimonials} /> */}
      <TrustindexReviews />
      {/* Kept apart from CustomJourneys: two full-width photos in a row read as one. */}
      <HomeGallery items={galleryImages.slice(0, 6)} />
      <BrandStory />
      <SiteFooter />
    </main>
  )
}
