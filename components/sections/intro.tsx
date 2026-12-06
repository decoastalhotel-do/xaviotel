import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { hotelImages } from '@/lib/images'
import { Reveal } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/section-heading'
import { PromoFilm } from '@/components/promo-film'

const facts = [
  { label: 'Rooms & suites', value: 'Three tiers' },
  { label: 'The courtyard', value: 'Open air' },
  { label: 'The lounge', value: 'Bar & billiards' },
]

export function Intro() {
  return (
    <section id="stay" className="section-pad bg-cream">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5 lg:pt-8">
            <SectionHeading
              eyebrow="01 / The stay"
              title={
                <>
                  A new home,
                  <br />
                  in the heart of{' '}
                  <span className="italic text-gold-dark">Effurun.</span>
                </>
              }
            />

            <Reveal delay={0.18}>
              <div className="mt-8 space-y-5 text-sm leading-7 text-ink/65 sm:text-base sm:leading-8">
                <p>
                  Set along Omimi Link Road, XAVI O&apos; TEL is part hotel,
                  part apartment — a quiet address with a warm, residential
                  rhythm.
                </p>
                <p>
                  The rooms are considered, the terracotta courtyard is made for
                  lingering, and the lounge gives the evening somewhere to go.
                  Everything you need, without the noise.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.28}>
              <a href="#rooms" className="link-arrow mt-9 text-ink">
                Discover the rooms
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>

            <Reveal delay={0.36}>
              <dl className="mt-12 grid grid-cols-3 border-y border-ink/10 py-6">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="border-r border-ink/10 px-4 first:pl-0 last:border-r-0 last:pr-0"
                  >
                    <dt className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-ink/40">
                      {fact.label}
                    </dt>
                    <dd className="mt-2 font-serif text-lg text-ink">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.44}>
              <p className="mt-8 font-serif text-2xl italic text-gold-dark">
                The New Home.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-12 gap-3 sm:gap-4">
              <Reveal className="col-span-8" y={36}>
                <div className="image-frame aspect-[4/5]">
                  <Image
                    src={hotelImages.entryway.src}
                    alt={hotelImages.entryway.alt}
                    fill
                    placeholder="blur"
                    blurDataURL={hotelImages.entryway.blurDataURL}
                    sizes="(min-width: 1024px) 40vw, 66vw"
                    className="object-cover transition-transform duration-1000 ease-out-expo hover:scale-[1.03]"
                  />
                </div>
              </Reveal>

              <div className="col-span-4 flex flex-col justify-between gap-4">
                <Reveal delay={0.16} y={36}>
                  <div className="image-frame aspect-[3/4]">
                    <Image
                      src={hotelImages.courtyardArches.src}
                      alt={hotelImages.courtyardArches.alt}
                      fill
                      placeholder="blur"
                      blurDataURL={hotelImages.courtyardArches.blurDataURL}
                      sizes="(min-width: 1024px) 20vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                </Reveal>

                <Reveal delay={0.24}>
                  <div className="flex flex-col items-end gap-3 pb-2">
                    <span className="h-16 w-px bg-gold/60" aria-hidden="true" />
                    <p className="vertical-text text-[0.55rem] font-semibold uppercase tracking-[0.28em] text-ink/45">
                      Est. Effurun
                    </p>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>

        <PromoFilm />
      </div>
    </section>
  )
}
