import { formatUsdPrice, getTourStartingPrice } from '../lib/tour-pricing'
import type { Tour } from '../types/tour'

export type TourFaqItem = { question: string; answer: string }

export const tourFaqs: readonly TourFaqItem[] = [
  {
    question: 'What types of Ethiopia tour packages do you offer?',
    answer:
      'Ethio Origins Tour offers private and guided cultural, historical, adventure, nature, wildlife, trekking, photography, city and family journeys. Every itinerary can be adjusted around your dates, interests and preferred pace.',
  },
  {
    question: 'Can you create a private customized tour in Ethiopia?',
    answer:
      'Yes. Our Ethiopia travel planners create private and customized tours around your destinations, travel dates, group size, comfort preferences and special interests.',
  },
  {
    question: 'Which destinations can I include in an Ethiopia tour?',
    answer:
      'Popular routes include Lalibela, Gondar, Axum, the Simien Mountains, Danakil Depression, Omo Valley, Bale Mountains, Harar and Addis Ababa. These can be combined when travel time and local conditions allow.',
  },
  {
    question: 'Are local guides included in your Ethiopia tours?',
    answer:
      'Our guided tours use knowledgeable local guides and drivers selected for the route. Final inclusions are clearly listed in the proposal for your chosen tour package.',
  },
  {
    question: 'How do I book an Ethiopia tour?',
    answer:
      'Choose a package or contact our travel experts with your dates and interests. We will prepare a proposal with the itinerary, inclusions, price, payment schedule and booking conditions before you confirm.',
  },
]

/** The fixed questions, plus the ones whose answers come from the published tours. */
export function getTourFaqs(tours: readonly Tour[]): TourFaqItem[] {
  const priced = tours
    .map((tour) => ({ tour, price: getTourStartingPrice(tour) }))
    .filter((item): item is { tour: Tour; price: number } => item.price !== null)
    .sort((a, b) => a.price - b.price)
  const days = tours.map((tour) => Number.parseInt(tour.duration, 10)).filter(Number.isFinite)
  const items = [...tourFaqs]

  if (priced.length > 1) {
    const low = priced[0]
    const high = priced[priced.length - 1]
    items.push({
      question: 'How much does a tour in Ethiopia cost?',
      answer: `Our published starting prices run from ${formatUsdPrice(low.price)} per person for the ${low.tour.title} to ${formatUsdPrice(high.price)} per person for the ${high.tour.title}. Other tours are priced on request, because the cost depends on your dates, group size and hotels.`,
    })
  }

  if (days.length) {
    items.push({
      question: 'How many days do I need for a trip to Ethiopia?',
      answer: `Our tours last from ${Math.min(...days)} to ${Math.max(...days)} days. One day is enough for Addis Ababa or a nearby trip, about a week covers the historic north, and eight to ten days suit the Omo Valley. Longer trips combine several regions.`,
    })
  }

  items.push({
    question: 'When is the best time to visit Ethiopia?',
    answer:
      'October to March is usually the driest and most comfortable time for most routes. The Danakil Depression is best from November to February, when the heat is least extreme. The main rains fall from about June to September. Ethiopian Christmas (Genna) is around January 7 and Timkat is around January 19.',
  })

  return items
}
