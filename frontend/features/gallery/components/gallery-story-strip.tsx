import { HomePhoto } from '@/components/shared/home-photo'
import { Reveal } from '@/components/shared/reveal'
import { galleryStories } from '../data/gallery-stories'

/** Three tall photos. On a computer, the one under the pointer opens wider. */
export function GalleryStoryStrip() {
  return (
    <section className="bg-background pt-16 md:pt-24">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-4 px-4 sm:px-6 lg:h-[520px] lg:flex-row lg:px-16">
        {galleryStories.map((story, index) => (
          <Reveal
            key={story.title}
            effect="curtain"
            delay={index * 1.5}
            className="group relative h-72 overflow-hidden rounded-2xl bg-coffee lg:h-full lg:min-w-0 lg:flex-1 lg:!transition-[flex-grow,clip-path] lg:duration-700 lg:hover:flex-[1.7]"
          >
            <HomePhoto
              name={story.photo}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 60vw"
              className="object-cover"
              style={{ objectPosition: story.position }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-cream md:p-8">
              <h2 className="font-serif text-3xl font-medium leading-tight md:text-4xl">{story.title}</h2>
              <p className="mt-3 max-w-sm font-sans text-sm font-light leading-relaxed text-cream/85 md:text-base">
                {story.text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
