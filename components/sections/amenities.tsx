import Image from 'next/image'
import {
  ArrowRight,
  BellRing,
  ShieldCheck,
  Target,
  Trees,
  Tv,
  Wine,
} from 'lucide-react'
import { hotelImages } from '@/lib/images'
import { Reveal } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/section-heading'

const amenities = [
  {
    label: 'Lounge & bar',
    detail: 'An Edison-lit bar, marble tables and a pool table.',
    icon: Wine,
  },
  {
    label: 'The courtyard',
    detail: 'Open-air seating framed in terracotta and murals.',
    icon: Trees,
  },
  {
    label: 'Billiards',
    detail: 'A green-felt table for slow, unhurried evenings.',
    icon: Target,
  },
  {
    label: 'Gated arrival',
    detail: 'A secure compound and a quieter kind of entrance.',
    icon: ShieldCheck,
  },
  {
    label: 'Reception',
    detail: 'A warm welcome, with a gold XAVI O’ TEL detail.',
    icon: BellRing,
  },
  {
    label: 'In-room comfort',
    detail: 'Air conditioning and a flat-screen television.',
    icon: Tv,
  },
]

export function Amenities() {
  return (
    <section id="facilities" className="section-pad overflow-hidden bg-ink text-cream">
      <div className="shell">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              theme="dark"
              eyebrow="03 / Facilities"
              title={
                <>
                  Beyond
                  <br />
                  <span className="italic text-gold-light">the room.</span>
                </>
              }
              copy="A courtyard for the golden hour, a lounge for after dark, and the small details that make a stay feel easy."
            />

            <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-7 sm:grid-cols-2">
              {amenities.map((item, index) => {
                const Icon = item.icon
                return (
                  <Reveal key={item.label} delay={0.04 * index}>
                    <div className="border-t border-cream/10 pt-4">
                      <Icon
                        className="h-4 w-4 text-gold"
                        strokeWidth={1.4}
                        aria-hidden="true"
                      />
                      <h3 className="mt-3 font-serif text-xl text-cream">
                        {item.label}
                      </h3>
                      <p className="mt-1.5 text-xs leading-5 text-cream/50">
                        {item.detail}
                      </p>
                    </div>
                  </Reveal>
                )
              })}
            </div>

            <Reveal delay={0.2}>
              <p className="mt-8 max-w-sm text-[0.65rem] leading-5 text-cream/35">
                Facilities are subject to availability. Confirm any specific
                request directly when you book.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-12 gap-3 sm:gap-4">
              <Reveal className="col-span-8" y={34}>
                <div className="image-frame aspect-[4/5]">
                  <Image
                    src={hotelImages.lounge.src}
                    alt={hotelImages.lounge.alt}
                    fill
                    placeholder="blur"
                    blurDataURL={hotelImages.lounge.blurDataURL}
                    sizes="(min-width: 1024px) 38vw, 66vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-5 pt-16">
                    <p className="text-[0.55rem] font-semibold uppercase tracking-[0.22em] text-cream/65">
                      The lounge
                    </p>
                  </div>
                </div>
              </Reveal>

              <div className="col-span-4 flex flex-col gap-3 sm:gap-4">
                <Reveal delay={0.1} y={34}>
                  <div className="image-frame aspect-square">
                    <Image
                      src={hotelImages.bar.src}
                      alt={hotelImages.bar.alt}
                      fill
                      placeholder="blur"
                      blurDataURL={hotelImages.bar.blurDataURL}
                      sizes="(min-width: 1024px) 19vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                </Reveal>
                <Reveal delay={0.18} y={34}>
                  <div className="image-frame aspect-square">
                    <Image
                      src={hotelImages.billiards.src}
                      alt={hotelImages.billiards.alt}
                      fill
                      placeholder="blur"
                      blurDataURL={hotelImages.billiards.blurDataURL}
                      sizes="(min-width: 1024px) 19vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                </Reveal>
              </div>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3 sm:mt-4 sm:gap-4">
              <Reveal delay={0.12} y={28}>
                <div className="image-frame aspect-[16/10]">
                  <Image
                    src={hotelImages.courtyard.src}
                    alt={hotelImages.courtyard.alt}
                    fill
                    placeholder="blur"
                    blurDataURL={hotelImages.courtyard.blurDataURL}
                    sizes="(min-width: 1024px) 29vw, 45vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/75 to-transparent p-4 pt-12">
                    <p className="text-[0.52rem] font-semibold uppercase tracking-[0.2em] text-cream/65">
                      The courtyard
                    </p>
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.2} y={28}>
                <div className="image-frame aspect-[16/10]">
                  <Image
                    src={hotelImages.reception.src}
                    alt={hotelImages.reception.alt}
                    fill
                    placeholder="blur"
                    blurDataURL={hotelImages.reception.blurDataURL}
                    sizes="(min-width: 1024px) 29vw, 45vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/75 to-transparent p-4 pt-12">
                    <p className="text-[0.52rem] font-semibold uppercase tracking-[0.2em] text-cream/65">
                      Reception
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.22}>
              <a
                href="#gallery"
                className="link-arrow mt-7 text-cream/70 hover:text-gold"
              >
                See the spaces
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
