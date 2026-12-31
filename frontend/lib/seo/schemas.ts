import { siteConfig } from './site-config'
import { absoluteUrl } from './urls'

type BreadcrumbItem = {
  name: string
  path: string
}

function compactObject<T extends Record<string, unknown>>(value: T) {
  return Object.fromEntries(
    Object.entries(value).filter(([, entry]) => {
      if (Array.isArray(entry)) {
        return entry.length > 0
      }

      return entry !== undefined && entry !== null && entry !== ''
    }),
  )
}

export function createOrganizationSchema() {
  const sameAs = Object.values(siteConfig.social).filter(Boolean)

  return compactObject({
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': absoluteUrl('/#organization'),
    name: siteConfig.name,
    alternateName: siteConfig.alternateNames,
    url: siteConfig.url,
    logo: absoluteUrl(siteConfig.logo),
    description: siteConfig.description,
    telephone: siteConfig.contact.phones,
    email: siteConfig.contact.email,
    address: siteConfig.contact.address,
    sameAs,
  })
}

export function createTravelAgencySchema() {
  const sameAs = Object.values(siteConfig.social).filter(Boolean)

  return compactObject({
    '@context': 'https://schema.org',
    '@type': 'TravelAgency',
    '@id': absoluteUrl('/#travel-agency'),
    name: siteConfig.name,
    alternateName: siteConfig.alternateNames,
    url: siteConfig.url,
    logo: absoluteUrl(siteConfig.logo),
    image: absoluteUrl(siteConfig.defaultOgImage),
    description: siteConfig.description,
    telephone: siteConfig.contact.phones,
    email: siteConfig.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Bole Road',
      addressLocality: 'Addis Ababa',
      addressCountry: siteConfig.country,
    },
    areaServed: { '@type': 'Country', name: 'Ethiopia' },
    founder: { '@id': absoluteUrl('/about#founder') },
    contactPoint: siteConfig.contact.phones.map((telephone) => ({
      '@type': 'ContactPoint',
      contactType: 'reservations',
      telephone,
      email: siteConfig.contact.email,
      url: absoluteUrl('/contact'),
    })),
    knowsAbout: [
      'Private and customized tours in Ethiopia',
      'Lalibela rock-hewn churches',
      'Omo Valley cultural tours',
      'Danakil Depression and Erta Ale expeditions',
      'Simien Mountains trekking',
      'Bale Mountains wildlife',
      'Ethiopian festivals',
    ],
    sameAs,
    parentOrganization: { '@id': absoluteUrl('/#organization') },
  })
}

export function createWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': absoluteUrl('/#website'),
    name: siteConfig.name,
    alternateName: siteConfig.alternateNames,
    url: siteConfig.url,
    inLanguage: siteConfig.language,
    publisher: { '@id': absoluteUrl('/#organization') },
  }
}

export function createFounderSchema(image: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': absoluteUrl('/about#founder'),
    name: 'Asfaw Adane Ali',
    jobTitle: 'Founder & CEO',
    description:
      'Born in Lalibela, with a degree in Tourism Management and years of work as a professional tour guide across Ethiopia.',
    image: absoluteUrl(image),
    url: absoluteUrl('/about#founder'),
    birthPlace: { '@type': 'Place', name: 'Lalibela, Ethiopia' },
    worksFor: { '@id': absoluteUrl('/#travel-agency') },
  }
}

/** Tells search engines that a page is a list, and what is in it. */
export function createItemListSchema(name: string, items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  }
}

export function createBlogPostingSchema({
  description,
  image,
  path,
  publishedAt,
  title,
}: {
  description: string
  image: string
  path: string
  publishedAt?: string
  title: string
}) {
  return compactObject({
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    image: absoluteUrl(image),
    url: absoluteUrl(path),
    mainEntityOfPage: absoluteUrl(path),
    datePublished: publishedAt,
    inLanguage: siteConfig.language,
    author: { '@id': absoluteUrl('/#organization') },
    publisher: { '@id': absoluteUrl('/#organization') },
  })
}

export function createFaqSchema(items: readonly { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function createBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function createTourSchema({
  description,
  image,
  itinerary = [],
  name,
  path,
  price,
}: {
  description: string
  image: string
  itinerary?: readonly { day?: number; title: string; activities: string }[]
  name: string
  path: string
  price?: number | null
}) {
  const url = absoluteUrl(path)
  const hasPrice =
    typeof price === 'number' && Number.isFinite(price) && price > 0

  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name,
    description,
    image: absoluteUrl(image),
    url,
    provider: {
      '@type': 'TravelAgency',
      '@id': absoluteUrl('/#travel-agency'),
      name: siteConfig.name,
      url: siteConfig.url,
    },
    ...(itinerary.length
      ? {
          itinerary: {
            '@type': 'ItemList',
            numberOfItems: itinerary.length,
            itemListElement: itinerary.map((day, index) => ({
              '@type': 'ListItem',
              position: index + 1,
              name: `Day ${day.day ?? index + 1}: ${day.title}`,
              ...(day.activities ? { description: day.activities } : {}),
            })),
          },
        }
      : {}),
    ...(hasPrice
      ? {
          offers: {
            '@type': 'Offer',
            price,
            priceCurrency: 'USD',
            url,
          },
        }
      : {}),
  }
}

export function createDestinationSchema({
  description,
  image,
  name,
  path,
}: {
  description: string
  image: string
  name: string
  path: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristDestination',
    name,
    description,
    image: absoluteUrl(image),
    url: absoluteUrl(path),
    containedInPlace: { '@type': 'Country', name: 'Ethiopia' },
  }
}
