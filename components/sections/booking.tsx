import Image from 'next/image'
import { ArrowUpRight, MessageCircle, Phone } from 'lucide-react'
import { hotelImages } from '@/lib/images'
import { siteConfig, whatsappUrl } from '@/lib/site-config'
import { BookingForm } from '@/components/booking-form'
import { Reveal } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/section-heading'

export function Booking() {
  return (
    <section
      id="reserve"
      className="section-pad relative overflow-hidden bg-ink text-cream"
    >
      <div
        className="pointer-events-none absolute -right-40 top-10 h-[34rem] w-[34rem] rounded-full bg-gold/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="shell relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              theme="dark"
              eyebrow="06 / Reserve"
              title={
                <>
                  Your stay,
                  <br />
                  <span className="italic text-gold-light">arranged.</span>
                </>
              }
              copy="Tell us when you're coming and which room you'd like. We'll open WhatsApp with your details ready to send."
            />

            <Reveal delay={0.18}>
              <div className="mt-10 border-t border-cream/10 pt-6">
                <p className="eyebrow text-gold">Prefer to talk?</p>
                <a
                  href={`tel:${siteConfig.phoneE164}`}
                  className="mt-3 inline-flex items-center gap-3 font-serif text-3xl text-cream transition-colors hover:text-gold-light"
                >
                  <Phone className="h-5 w-5 text-gold" aria-hidden="true" />
                  {siteConfig.phoneDisplay}
                </a>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 flex items-center gap-3 text-sm text-cream/55 transition-colors hover:text-cream"
                >
                  <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
                  Message us directly on WhatsApp
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="image-frame mt-9 aspect-[4/3]">
                <Image
                  src={hotelImages.suiteLounge.src}
                  alt={hotelImages.suiteLounge.alt}
                  fill
                  placeholder="blur"
                  blurDataURL={hotelImages.suiteLounge.blurDataURL}
                  sizes="(min-width: 1024px) 36vw, 92vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 to-transparent p-5 pt-16">
                  <p className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-cream/65">
                    The Suite lounge
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.28}>
              <p className="mt-5 max-w-sm text-[0.65rem] leading-5 text-cream/35">
                Check-in and check-out times are confirmed directly when your
                stay is arranged. No payment is taken on this website.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.12} y={30}>
              <BookingForm />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
