import { Navbar } from '@/components/layout/navbar'
import { SiteFooter } from '@/components/layout/site-footer'
import { createMetadata } from '@/lib/seo/create-metadata'

export const metadata = createMetadata({
  title: 'Photo Credits',
  description: 'Photographers and licenses for the photos on the Ethio Origins Tour homepage.',
  canonicalPath: '/photo-credits',
  primaryKeyword: 'Ethio Origins Tour Photo Credits',
  noIndex: true,
})

const BY_SA_4 = { name: 'CC BY-SA 4.0', url: 'https://creativecommons.org/licenses/by-sa/4.0/' }
const BY_3 = { name: 'CC BY 3.0', url: 'https://creativecommons.org/licenses/by/3.0/' }
const FREE_ART = { name: 'Free Art License 1.3', url: 'https://artlibre.org/licence/lal/en/' }

const credits = [
  { subject: 'Church of Saint George, Lalibela', author: 'Thomas Fuhrmann', license: BY_SA_4, file: 'Ethiopia - sunset at Church of Saint George, Lalibela 01.jpg' },
  { subject: 'Lake Assale', author: 'Thomas Fuhrmann', license: BY_SA_4, file: 'Ethiopia - Lake Assale.jpg' },
  { subject: 'Simien Mountains', author: 'Hervé Doulat', license: BY_SA_4, file: 'Relief du Simien.jpg' },
  { subject: 'Erta Ale volcano', author: 'A.Savin', license: FREE_ART, file: 'ET Afar asv2018-01 img100 Ertale.jpg' },
  { subject: 'Blue Nile Falls', author: 'A.Savin', license: FREE_ART, file: 'ET Bahir Dar asv2018-02 img17 Tis Issat.jpg' },
  { subject: 'Royal castles of Gondar', author: 'Sailko', license: BY_3, file: 'Gondar, cittadella, palazzo di re fasiladas 05.jpg' },
]

export default function PhotoCreditsPage() {
  return (
    <main className="bg-background text-foreground">
      <Navbar />
      <header className="bg-forest px-6 pb-14 pt-32 text-cream md:pb-20 md:pt-44">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-serif text-5xl font-medium md:text-6xl">Photo Credits</h1>
          <p className="mt-6 font-sans text-base font-light leading-relaxed text-cream/75">
            These homepage photos come from Wikimedia Commons. They were resized and may appear cropped.
          </p>
        </div>
      </header>
      <ul className="mx-auto max-w-3xl divide-y divide-border px-6 py-12 md:py-16">
        {credits.map((credit) => (
          <li key={credit.file} className="py-5 font-sans text-base font-normal">
            <a
              href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(credit.file.replaceAll(' ', '_'))}`}
              target="_blank"
              rel="noreferrer"
              className="font-semibold underline underline-offset-4 hover:text-gold-dark"
            >
              {credit.subject}
            </a>
            <p className="mt-1 text-sm text-muted-foreground">
              © {credit.author},{' '}
              <a href={credit.license.url} target="_blank" rel="noreferrer" className="underline underline-offset-4 hover:text-gold-dark">
                {credit.license.name}
              </a>
            </p>
          </li>
        ))}
      </ul>
      <SiteFooter />
    </main>
  )
}
