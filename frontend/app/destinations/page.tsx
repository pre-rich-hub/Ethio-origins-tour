import type { Metadata } from 'next'
import { Navbar } from '@/components/layout/navbar'
import { SiteFooter } from '@/components/layout/site-footer'
import {
  DestinationExtrasSection,
  DestinationsGrid,
  DestinationsHero,
} from '@/features/destinations'
import { getDestinations } from '@/lib/api/cms'
import { JsonLd } from '@/components/seo/json-ld'
import { createMetadata } from '@/lib/seo/create-metadata'
import { createItemListSchema } from '@/lib/seo/schemas'

export const metadata: Metadata = createMetadata({
  title: 'Ethiopia Travel Destinations & Places to Visit',
  description:
    "Discover Ethiopia's top places to visit: Lalibela, Gondar, Axum, the Omo Valley, Danakil Depression, Simien and Bale Mountains, with local guides.",
  canonicalPath: '/destinations',
  primaryKeyword: 'Ethiopia Travel Destinations',
  secondaryKeywords: [
    'Places to Visit in Ethiopia',
    'Explore Ethiopia',
    'Ethiopia Sightseeing Destinations',
    'Best Ethiopia Destinations',
  ],
  ogImage: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782308427/Gondar_Ethiopia_guosib.jpg',
  ogImageAlt: 'Ethiopian highland travel destination landscape',
})

export default async function DestinationsPage() {
  const destinations = await getDestinations()

  return (
    <main className="bg-background text-foreground">
      <Navbar />
      <JsonLd
        data={createItemListSchema(
          'Places to visit in Ethiopia',
          destinations.map((item) => ({ name: item.name, path: `/destinations/${item.slug}` })),
        )}
      />
      <DestinationsHero />
      <DestinationsGrid items={destinations} />
      <DestinationExtrasSection />
      <SiteFooter />
    </main>
  )
}
