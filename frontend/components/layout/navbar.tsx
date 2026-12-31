'use client'

import Link from 'next/link'
import Image from '@/components/shared/site-image'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Menu,
  Globe2,
  Mail,
  Minus,
  Phone,
  Plus,
  X,
} from 'lucide-react'
import { languages, useLanguage } from '@/lib/i18n/language'
import { cloudinaryImage, cloudinaryTransforms } from '@/lib/images/cloudinary'
import { siteConfig } from '@/lib/seo/site-config'

const navDestinations: NavChild[] = [
  {
    label: 'Lalibela',
    href: '/destinations/lalibela',
    meta: 'Amhara Highlands',
    image: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782247186/Bet_Giyorgis_Rock-Hewn_Church_at_Lalibela___qffnvp.jpg',
  },
  {
    label: 'Simien Mountains',
    href: '/destinations/simien-mountains-national-park',
    meta: 'Northern Ethiopia',
    image: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782373760/Day_trek_to_Simien_Mountain_m7u1xw.jpg',
  },
  {
    label: 'Danakil Depression',
    href: '/destinations/danakil-depression',
    meta: 'Afar Region',
    image: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782248872/4996249580453896_lrt6x7.jpg',
  },
  {
    label: 'Omo Valley',
    href: '/destinations/omo-valley',
    meta: 'Southern Ethiopia',
    image: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782246561/Private_Omo_Valley_Tours_From_Addis_Ababa_xvpppa.jpg',
  },
  {
    label: 'Gondar',
    href: '/destinations/gondar',
    meta: 'Amhara Highlands',
    image: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782308427/Gondar_Ethiopia_guosib.jpg',
  },
  {
    label: 'Bale Mountains',
    href: '/destinations/bale-mountains-national-park',
    meta: 'Oromia Highlands',
    image: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782373759/Trekking_at_Bale_Mountains_3_Days_konkwz.jpg',
  },
  {
    label: 'Axum',
    href: '/destinations/aksum',
    meta: 'Tigray',
    image: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782247185/Ethiopia_Axum_ytphij.jpg',
  },
  {
    label: 'Harar',
    href: '/destinations/harar',
    meta: 'Eastern Ethiopia',
    image: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782306410/Feeding_Wild_Hyenas_in_Harar_kciiku.jpg',
  },
]

const navTours: NavChild[] = [
  {
    label: 'Addis Ababa City Tour',
    href: '/tours/addis-ababa-full-day-city-tour',
    meta: 'Full Day',
    image: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782309635/Ethiopian_Museum_of_Science_ugmsqk.jpg',
  },
  {
    label: 'Debre Libanos Monastery',
    href: '/tours/1-day-debre-libanos-monastery-and-portuguese-bridge-excursion',
    meta: '1 Day',
    image: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782305234/Debre_Libanos_anvjli.jpg',
  },
  {
    label: 'Lalibela Christmas Festival',
    href: '/tours/3-day-lalibela-christmas-genna-festival-tour',
    meta: '3 Days',
    image: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782365606/Africa___Church_of_St_George__Lalibela_Ethiopia_1_yw8f4i.jpg',
  },
  {
    label: 'Danakil & Erta Ale Adventure',
    href: '/tours/4-day-danakil-depression-erta-ale-tour',
    meta: '4 Days',
    image: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782248873/Dallol_Ethiopia___%CC%97%CC%80__%E0%A9%88_z78ix6.jpg',
  },
  {
    label: 'Omo Valley Cultural Discovery',
    href: '/tours/8-day-omo-valley-cultural-discovery-tour',
    meta: '8 Days',
    image: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782375795/Dorze_Tribe_Ethiopia_ppus8s.jpg',
  },
  {
    label: 'Omo Valley & Bale Mountains',
    href: '/tours/10-day-omo-valley-and-bale-mountains-cultural-adventure',
    meta: '10 Days',
    image: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782246561/40462096650629206_q68ntv.jpg',
  },
  {
    label: 'Historic North & Omo Valley',
    href: '/tours/12-day-historic-north-omo-valley-tour',
    meta: '12 Days',
    image: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782249614/Island_in_Lake_Tana_containing_monestary_Ethiopia_l2np0l.jpg',
  },
  {
    label: 'Ethiopia History & Culture',
    href: '/tours/20-day-ethiopia-historical-cultural-adventure',
    meta: '20 Days',
    image: 'https://res.cloudinary.com/divimnzxa/image/upload/v1782367798/Site_-_Fasil_Ghebbi_-_Gondar_1_ailinf.jpg',
  },
]

type NavChild = {
  label: string
  href: string
  meta: string
  image: string
}

type NavLink = {
  label: string
  href: string
  children?: NavChild[]
  intro?: string
  seeMoreLabel?: string
}

function MenuCard({
  item,
  loadImage = true,
  onNavigate,
  className,
}: {
  item: NavChild
  loadImage?: boolean
  onNavigate?: () => void
  className: string
}) {
  return (
    <a
      href={item.href}
      onClick={onNavigate}
      className={`group/card relative block overflow-hidden rounded-lg bg-forest outline-none ring-gold ring-offset-2 ring-offset-cream focus-visible:ring-2 ${className}`}
    >
      {loadImage && (
        // Cloudinary already serves these at card size in the best format.
        <Image
          src={cloudinaryImage(item.image, cloudinaryTransforms.menu)}
          alt=""
          fill
          unoptimized
          className="object-cover transition-transform duration-700 ease-out group-hover/card:scale-105 motion-reduce:transition-none"
        />
      )}
      <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
      <span className="absolute inset-x-3.5 bottom-3">
        <span className="block font-sans text-[0.6rem] font-medium uppercase tracking-widest text-cream/90">
          {item.meta}
        </span>
        <span className="mt-1 block font-serif text-base leading-tight text-cream xl:text-lg">
          {item.label}
        </span>
      </span>
    </a>
  )
}

export function Navbar({ solid = false }: { solid?: boolean } = {}) {
  const { language, setLanguage, t } = useLanguage()
  const [scrolled, setScrolled] = useState(false)
  const scrolledRef = useRef(false)
  // Slides away while moving down the page and returns as soon as the visitor heads back up.
  const [tucked, setTucked] = useState(false)
  const lastScrollY = useRef(0)
  const [open, setOpen] = useState(false)
  const [openMenu, setOpenMenu] = useState<string | null>(null)
  // A menu's photos are only requested once a visitor reaches for that menu.
  const [visitedMenus, setVisitedMenus] = useState<string[]>([])
  const menuTimer = useRef<number | null>(null)
  const pendingMenu = useRef<string | null>(null)
  const [languageMenuOpen, setLanguageMenuOpen] = useState(false)
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null)
  const selectedLanguage =
    languages.find((item) => item.code === language) ?? languages[0]
  const links: NavLink[] = [
    { label: t.nav.home, href: '/#home' },
    { label: t.nav.about, href: '/about' },
    {
      label: t.nav.destinations,
      href: '/destinations',
      intro: t.nav.destinationsIntro,
      seeMoreLabel: t.nav.seeMoreDestinations,
      children: navDestinations,
    },
    {
      label: t.nav.tours,
      href: '/tours',
      intro: t.nav.toursIntro,
      seeMoreLabel: t.nav.seeMoreTours,
      children: navTours,
    },
    { label: t.nav.gallery, href: '/gallery' },
    { label: t.nav.blog, href: '/blog' },
    { label: t.nav.contact, href: '/contact' },
  ]

  useEffect(() => {
    let frameId: number | null = null

    const updateScrolledState = () => {
      frameId = null
      const nextScrolled = window.scrollY > 40

      if (scrolledRef.current !== nextScrolled) {
        scrolledRef.current = nextScrolled
        setScrolled(nextScrolled)
      }

      const y = window.scrollY
      if (y <= 120) {
        setTucked(false)
        lastScrollY.current = y
      } else if (Math.abs(y - lastScrollY.current) > 8) {
        setTucked(y > lastScrollY.current)
        lastScrollY.current = y
      }
    }

    const onScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateScrolledState)
      }
    }

    updateScrolledState()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId)
      }
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        setExpandedMobile(null)
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', closeOnEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  const cancelMenuTimer = () => {
    if (menuTimer.current !== null) {
      window.clearTimeout(menuTimer.current)
      menuTimer.current = null
    }
  }

  const showMenu = (href: string | null) => {
    cancelMenuTimer()
    setOpenMenu(href)
    if (href) {
      setLanguageMenuOpen(false)
      setVisitedMenus((current) =>
        current.includes(href) ? current : [...current, href],
      )
    }
  }

  // The short delay lets the pointer cross a neighbouring link on its way to a card.
  const scheduleMenu = (href: string | null) => {
    if (href === openMenu) {
      cancelMenuTimer()
      return
    }
    if (menuTimer.current !== null && pendingMenu.current === href) return
    cancelMenuTimer()
    pendingMenu.current = href
    menuTimer.current = window.setTimeout(
      () => showMenu(href),
      href && !openMenu ? 60 : 180,
    )
  }

  useEffect(() => {
    if (!openMenu) return

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenMenu(null)
    }
    const closeOnOutsidePress = (event: PointerEvent) => {
      if (!(event.target as Element).closest('[data-mega-menu]')) setOpenMenu(null)
    }

    window.addEventListener('keydown', closeOnEscape)
    window.addEventListener('pointerdown', closeOnOutsidePress)

    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      window.removeEventListener('pointerdown', closeOnOutsidePress)
    }
  }, [openMenu])

  useEffect(
    () => () => {
      if (menuTimer.current !== null) window.clearTimeout(menuTimer.current)
    },
    [],
  )

  const closeMobileMenu = () => {
    setOpen(false)
    setExpandedMobile(null)
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid || scrolled || openMenu
          ? 'bg-forest/95 backdrop-blur-md shadow-lg shadow-forest/20'
          : 'bg-transparent'
      } ${
        tucked && !open && !openMenu && !languageMenuOpen
          ? '-translate-y-full has-[:focus-visible]:translate-y-0'
          : ''
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3 md:px-8 md:py-4">
        <Link
          href="/#home"
          className="flex h-16 w-32 shrink-0 items-center justify-center md:h-20 md:w-40"
          aria-label="Ethio Origins Tour home"
        >
          <Image
            src="/brand/ethio-origin-logo-dark-480.webp"
            unoptimized
            alt="Ethio Origins Ethiopia Tours"
            width={420}
            height={223}
            priority
            className="h-full w-full object-contain"
          />
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((l) => {
            if (!l.children) {
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="font-sans text-sm font-light text-cream/90 transition-colors hover:text-gold"
                  >
                    {l.label}
                  </a>
                </li>
              )
            }

            const isOpen = openMenu === l.href
            const panelId = `menu-${l.href.slice(1)}`

            return (
              <li
                key={l.href}
                data-mega-menu
                onPointerEnter={(event) => {
                  if (event.pointerType === 'mouse') scheduleMenu(l.href)
                }}
                onPointerMove={(event) => {
                  if (event.pointerType === 'mouse') scheduleMenu(l.href)
                }}
                onPointerLeave={(event) => {
                  if (event.pointerType === 'mouse') scheduleMenu(null)
                }}
                onBlur={(event) => {
                  if (
                    event.relatedTarget &&
                    !event.currentTarget.contains(event.relatedTarget)
                  ) {
                    showMenu(null)
                  }
                }}
              >
                <div className="flex items-center">
                  <a
                    href={l.href}
                    className={`py-3 font-sans text-sm font-light transition-colors hover:text-gold ${
                      isOpen ? 'text-gold' : 'text-cream/90'
                    }`}
                  >
                    {l.label}
                  </a>
                  <button
                    type="button"
                    onClick={(event) => {
                      // Mouse users already opened it by hovering.
                      if (event.detail > 0 && isOpen && window.matchMedia('(hover: hover)').matches) return
                      showMenu(isOpen ? null : l.href)
                    }}
                    aria-label={l.label}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className={`-mr-1.5 p-1.5 transition-colors hover:text-gold ${
                      isOpen ? 'text-gold' : 'text-cream/70'
                    }`}
                  >
                    <ChevronDown
                      className={`size-3.5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                </div>

                {/* The ::before strip bridges the header padding so the menu stays open on the way down. */}
                <div
                  id={panelId}
                  className={`absolute inset-x-0 top-full transition-all duration-300 before:absolute before:inset-x-0 before:-top-7 before:h-7 motion-reduce:transition-none ${
                    isOpen
                      ? 'visible translate-y-0 opacity-100'
                      : 'pointer-events-none invisible -translate-y-2 opacity-0'
                  }`}
                >
                  <div className="max-h-[calc(100dvh-7rem)] overflow-y-auto border-t border-gold/30 bg-cream shadow-2xl shadow-black/30">
                    <div className="mx-auto grid max-w-7xl grid-cols-[13rem_1fr] gap-8 px-8 py-8 xl:grid-cols-[17rem_1fr] xl:gap-12">
                      <div>
                        <p className="font-serif text-3xl font-medium leading-tight text-coffee xl:text-4xl">
                          {l.label}
                        </p>
                        <p className="mt-3 font-sans text-sm leading-relaxed text-foreground/70">
                          {l.intro}
                        </p>
                        <a
                          href={l.href}
                          className="group/all mt-6 inline-flex items-center gap-2 font-sans text-sm font-semibold text-forest transition-colors hover:text-gold-dark"
                        >
                          {l.seeMoreLabel}
                          <ArrowRight className="size-4 transition-transform duration-300 group-hover/all:translate-x-1" />
                        </a>
                      </div>
                      <div className="grid grid-cols-4 gap-3 xl:gap-4">
                        {l.children.map((child) => (
                          <MenuCard
                            key={child.href}
                            item={child}
                            loadImage={visitedMenus.includes(l.href)}
                            className="h-36 xl:h-40"
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-3">
          <div className="group relative hidden lg:block">
            <button
              type="button"
              onClick={() => setLanguageMenuOpen((value) => !value)}
              className="flex items-center gap-2 rounded-sm border border-cream/18 bg-cream/8 px-3.5 py-2.5 font-sans text-[0.68rem] font-bold uppercase tracking-[0.16em] text-cream transition-colors hover:border-gold/70 hover:text-gold"
              aria-label={t.nav.changeLanguage}
              aria-expanded={languageMenuOpen}
            >
              <Globe2 className="size-4" />
              {selectedLanguage.code}
              <ChevronDown className="size-3.5 transition-transform duration-300 group-hover:rotate-180" />
            </button>

            <div
              className={`absolute right-0 top-full z-50 w-44 pt-4 transition-all duration-300 ${
                languageMenuOpen
                  ? 'pointer-events-auto translate-y-1 opacity-100'
                  : 'pointer-events-none opacity-0'
              }`}
            >
              <div className="overflow-hidden rounded-md border border-cream/15 bg-forest/95 p-1.5 shadow-2xl shadow-black/30 backdrop-blur-xl">
                {languages.map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => {
                      setLanguage(item.code)
                      setLanguageMenuOpen(false)
                    }}
                    className="flex w-full items-center justify-between rounded-sm px-3 py-2.5 text-left font-sans text-sm text-cream/80 transition-colors hover:bg-cream/8 hover:text-gold"
                  >
                    <span className="flex items-center gap-2">
                      <span className="font-sans text-[0.65rem] font-bold uppercase tracking-widest text-gold">
                        {item.code}
                      </span>
                      {item.displayName}
                    </span>
                    {language === item.code && (
                      <Check className="size-3.5 text-gold" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <a
            href="/contact"
            className="hidden rounded-sm border border-gold/70 px-5 py-2.5 font-sans text-xs uppercase tracking-widest text-cream transition-colors hover:bg-gold hover:text-coffee md:inline-block"
          >
            {t.nav.plan}
          </a>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="group inline-flex size-11 items-center justify-center rounded-full border border-cream/20 bg-coffee/35 text-cream shadow-lg shadow-black/10 backdrop-blur-md transition-colors hover:border-gold/70 hover:bg-coffee/60 hover:text-gold lg:hidden"
          >
            <Menu className="size-6 transition-transform duration-300 group-hover:scale-110" strokeWidth={2.4} />
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-[60] h-[100dvh] overflow-y-auto bg-coffee text-cream lg:hidden"
        >
          <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_85%_8%,rgba(201,162,39,0.12),transparent_28%),radial-gradient(circle_at_10%_70%,rgba(31,77,58,0.38),transparent_36%)]" />

          <div className="relative min-h-full animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-cream/10 bg-coffee/90 px-5 py-4 backdrop-blur-xl">
              <Link
                href="/#home"
                onClick={closeMobileMenu}
                className="flex h-14 w-28 shrink-0 items-center"
              >
                <Image
                  src="/brand/ethio-origin-logo-dark-480.webp"
            unoptimized
                  alt="Ethio Origins Ethiopia Tours"
                  width={420}
                  height={223}
                  className="h-full w-full object-contain"
                />
              </Link>

              <div className="ml-auto mr-4 text-right">
                <p className="font-sans text-[0.58rem] uppercase tracking-[0.24em] text-gold">
                  {t.nav.menuLabel}
                </p>
                <p className="mt-1 font-sans text-[0.68rem] text-cream/50">
                  {t.nav.menuContext}
                </p>
              </div>

              <button
                type="button"
                onClick={closeMobileMenu}
                aria-label="Close menu"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-cream/15 bg-cream/5 text-cream transition-colors hover:border-gold hover:text-gold"
              >
                <X className="size-5" />
              </button>
            </div>

            <div className="relative px-5 pb-10 pt-8">
              <div className="mb-5 flex items-end justify-between">
                <div>
                  <p className="font-sans text-[0.62rem] uppercase tracking-[0.3em] text-gold">
                    {t.nav.discover}
                  </p>
                  <h2 className="mt-2 font-serif text-4xl font-medium leading-none text-cream">
                    {t.nav.menuTitleLine1}<br />{t.nav.menuTitleLine2}
                  </h2>
                </div>
                <span className="mb-1 size-2 rounded-full bg-gold shadow-[0_0_18px_rgba(201,162,39,0.8)]" />
              </div>

              <nav aria-label="Primary mobile navigation">
                <ul className="border-t border-cream/12">
                  {links.map((link, index) => {
                    const isExpanded = expandedMobile === link.label

                    return (
                      <li key={link.href} className="border-b border-cream/12">
                        {link.children ? (
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedMobile((current) =>
                                current === link.label ? null : link.label,
                              )
                            }
                            className="group flex w-full items-center gap-4 py-4 text-left"
                            aria-expanded={isExpanded}
                          >
                            <span className="w-5 font-sans text-[0.58rem] tracking-widest text-gold/70">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <span className="flex-1 font-serif text-[1.85rem] font-medium leading-none text-cream transition-colors group-hover:text-gold">
                              {link.label}
                            </span>
                            <span className={`inline-flex size-10 items-center justify-center rounded-full border transition-colors ${
                              isExpanded
                                ? 'border-gold bg-gold text-coffee'
                                : 'border-cream/15 bg-cream/5 text-cream/70 group-hover:border-gold/60 group-hover:text-gold'
                            }`}>
                              {isExpanded ? <Minus className="size-4" /> : <Plus className="size-4" />}
                            </span>
                          </button>
                        ) : (
                          <a
                            href={link.href}
                            onClick={closeMobileMenu}
                            className="group flex items-center gap-4 py-4"
                          >
                            <span className="w-5 font-sans text-[0.58rem] tracking-widest text-gold/70">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <span className="flex-1 font-serif text-[1.85rem] font-medium leading-none text-cream transition-colors group-hover:text-gold">
                              {link.label}
                            </span>
                            <ArrowUpRight className="size-4 text-cream/35 transition-colors group-hover:text-gold" />
                          </a>
                        )}

                        {link.children && isExpanded && (
                          <div className="mb-5 overflow-hidden rounded-md border border-cream/10 bg-cream/[0.035] p-2">
                            <a
                              href={link.href}
                              onClick={closeMobileMenu}
                              className="flex items-center justify-between rounded-sm border-b border-cream/10 px-3 py-3 font-sans text-[0.64rem] font-bold uppercase tracking-[0.18em] text-gold transition-colors hover:bg-cream/5"
                            >
                              {link.seeMoreLabel}
                              <ArrowUpRight className="size-3.5" />
                            </a>
                            <div className="grid grid-cols-2 gap-2 pt-2">
                              {link.children.map((child) => (
                                <MenuCard
                                  key={child.href}
                                  item={child}
                                  onNavigate={closeMobileMenu}
                                  className="h-32"
                                />
                              ))}
                            </div>
                          </div>
                        )}
                      </li>
                    )
                  })}
                </ul>
              </nav>

              <section className="mt-8 border border-cream/12 bg-[linear-gradient(135deg,rgba(250,248,244,0.07),rgba(250,248,244,0.02))] p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="flex items-center gap-2 font-sans text-[0.6rem] uppercase tracking-[0.22em] text-gold">
                      <Globe2 className="size-3.5" />
                      {t.nav.language}
                    </p>
                    <p className="mt-1 font-sans text-xs text-cream/45">
                      {selectedLanguage.displayName}
                    </p>
                  </div>
                  <div className="flex gap-1.5">
                    {languages.map((item) => (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => setLanguage(item.code)}
                        className={`inline-flex size-9 items-center justify-center rounded-full border font-sans text-[0.6rem] font-bold transition-colors ${
                          language === item.code
                            ? 'border-gold bg-gold text-coffee'
                            : 'border-cream/15 bg-cream/5 text-cream/55 hover:border-gold/60 hover:text-gold'
                        }`}
                        aria-label={`${t.nav.changeLanguage} to ${item.label}`}
                      >
                        {item.code}
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              <section className="relative mt-4 overflow-hidden border border-gold/25 bg-forest/45 p-5 shadow-2xl shadow-black/15">
                <div className="absolute -right-12 -top-12 size-36 rounded-full border border-gold/10" />
                <div className="absolute -right-6 -top-6 size-20 rounded-full border border-gold/15" />
                <p className="font-sans text-[0.6rem] uppercase tracking-[0.26em] text-gold">
                  {t.nav.supportLabel}
                </p>
                <h3 className="mt-2 max-w-xs font-serif text-2xl leading-tight text-cream">
                  {t.nav.supportTitle}
                </h3>

                <div className="mt-5 grid gap-2">
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="group flex items-center gap-3 font-sans text-sm text-cream/72 transition-colors hover:text-cream"
                  >
                    <span className="inline-flex size-9 items-center justify-center rounded-full border border-cream/15 bg-cream/5 text-gold">
                      <Phone className="size-4" />
                    </span>
                    {siteConfig.contact.phone}
                  </a>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="group flex items-center gap-3 font-sans text-sm text-cream/72 transition-colors hover:text-cream"
                  >
                    <span className="inline-flex size-9 items-center justify-center rounded-full border border-cream/15 bg-cream/5 text-gold">
                      <Mail className="size-4" />
                    </span>
                    {siteConfig.contact.email}
                  </a>
                </div>

                <a
                  href="/contact"
                  onClick={closeMobileMenu}
                  className="mt-5 flex items-center justify-between bg-gold px-4 py-3.5 font-sans text-[0.68rem] font-bold uppercase tracking-[0.18em] text-coffee transition-colors hover:bg-cream"
                >
                  {t.nav.plan}
                  <ArrowUpRight className="size-4" />
                </a>
              </section>

              <div className="mt-5 flex items-center justify-between border-t border-cream/10 pt-5">
                <p className="font-sans text-[0.6rem] uppercase tracking-[0.18em] text-cream/35">
                  {t.nav.follow}
                </p>
                <div className="flex gap-2">
                  <a
                    href={siteConfig.social.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Instagram"
                    className="inline-flex size-10 items-center justify-center rounded-full border border-cream/15 bg-cream/5 font-sans text-[0.62rem] font-bold text-cream/65 transition-colors hover:border-gold hover:text-gold"
                  >
                    IG
                  </a>
                  <a
                    href={siteConfig.social.facebook}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="inline-flex size-10 items-center justify-center rounded-full border border-cream/15 bg-cream/5 font-sans text-[0.62rem] font-bold text-cream/65 transition-colors hover:border-gold hover:text-gold"
                  >
                    FB
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
