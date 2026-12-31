import { destinations } from '@/features/destinations/data/destinations'
import { tourCategories } from '@/features/tours/data/tour-categories'
import { getTourFaqs } from '@/features/tours/data/tour-faqs'
import { formatUsdPrice, getTourStartingPrice } from '@/features/tours/lib/tour-pricing'
import { getTours } from '@/lib/api/cms'
import { searchDescription } from '@/lib/seo/search-text'
import { siteConfig } from '@/lib/seo/site-config'
import { absoluteUrl } from '@/lib/seo/urls'

// A plain-text summary of the company for AI assistants, always from the published tours.
export const dynamic = 'force-dynamic'

export async function GET() {
  const tours = await getTours()
  const link = (name: string, path: string, detail: string) =>
    `- [${name}](${absoluteUrl(path)}): ${detail}`

  const text = [
    `# ${siteConfig.name}`,
    '> A local tour company in Addis Ababa, Ethiopia. It plans private, guided and customized tours across Ethiopia. Founded and led by Asfaw Adane Ali, a professional tour guide born in Lalibela.',
    [
      `- Also known as: ${siteConfig.alternateNames.join(', ')}`,
      `- Address: ${siteConfig.contact.address}`,
      `- Phone: ${siteConfig.contact.phones.join(', ')}`,
      `- Email: ${siteConfig.contact.email}`,
      `- Plan a trip: ${absoluteUrl('/contact')}`,
      `- Reviews: ${siteConfig.social.tripadvisor}`,
    ].join('\n'),
    '## Tours',
    tours
      .map((tour) => {
        const price = getTourStartingPrice(tour)
        return link(
          tour.title,
          `/tours/${tour.slug}`,
          `${tour.duration}, ${price ? `from ${formatUsdPrice(price)} per person` : 'price on request'}. ${tour.seo.description}`,
        )
      })
      .join('\n'),
    '## Tour types',
    tourCategories
      .filter((category) => category.indexable)
      .map((category) => link(category.name, `/tours/${category.slug}`, category.description))
      .join('\n'),
    '## Destinations',
    destinations
      .filter((destination) => destination.indexable)
      .map((destination) =>
        link(
          destination.name,
          `/destinations/${destination.slug}`,
          `${searchDescription(destination.shortDescription, 220)} Best time: ${destination.bestTimeToVisit}`,
        ),
      )
      .join('\n'),
    '## Common questions',
    getTourFaqs(tours)
      .map((item) => `### ${item.question}\n${item.answer}`)
      .join('\n\n'),
    '## More',
    [
      link('About', '/about', 'The company, its founder and how it works.'),
      link('Terms and conditions', '/terms', 'Booking, payment and cancellation terms.'),
      link('Blog', '/blog', 'Travel stories and planning tips.'),
    ].join('\n'),
  ].join('\n\n')

  return new Response(`${text}\n`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  })
}
