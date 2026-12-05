import {
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react'
import { siteConfig, whatsappUrl } from '@/lib/site-config'
import { Reveal } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/section-heading'

export function Location() {
  return (
    <section id="location" className="section-pad bg-cream-light">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="07 / Location"
              title={
                <>
                  Find us in
                  <br />
                  <span className="italic text-gold-dark">Effurun.</span>
                </>
              }
              copy="Along Omimi Link Road, at Nigercat Junction — a quiet turn away from the everyday."
            />

            <div className="mt-10 space-y-0 border-t border-ink/10">
              <Reveal delay={0.08}>
                <a
                  href={siteConfig.mapsDirectionsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex gap-4 border-b border-ink/10 py-5"
                >
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-ink/35">
                      Address
                    </p>
                    <p className="mt-1.5 max-w-xs text-sm leading-6 text-ink/70">
                      {siteConfig.address.full}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="ml-auto h-4 w-4 shrink-0 text-ink/25 transition-colors group-hover:text-gold-dark"
                    aria-hidden="true"
                  />
                </a>
              </Reveal>

              <Reveal delay={0.14}>
                <a
                  href={`tel:${siteConfig.phoneE164}`}
                  className="group flex gap-4 border-b border-ink/10 py-5"
                >
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-ink/35">
                      Call
                    </p>
                    <p className="mt-1.5 font-serif text-xl text-ink/80 transition-colors group-hover:text-gold-dark">
                      {siteConfig.phoneDisplay}
                    </p>
                  </div>
                </a>
              </Reveal>

              <Reveal delay={0.2}>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex gap-4 border-b border-ink/10 py-5"
                >
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-ink/35">
                      WhatsApp
                    </p>
                    <p className="mt-1.5 text-sm text-ink/70">
                      Message us directly
                    </p>
                  </div>
                  <ArrowUpRight
                    className="ml-auto h-4 w-4 shrink-0 text-ink/25 transition-colors group-hover:text-gold-dark"
                    aria-hidden="true"
                  />
                </a>
              </Reveal>
            </div>

            <Reveal delay={0.26}>
              <a
                href={siteConfig.mapsDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-outline-dark mt-8"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                Get directions
              </a>
            </Reveal>

            <Reveal delay={0.3}>
              <p className="mt-6 max-w-sm text-[0.65rem] leading-5 text-ink/35">
                Check-in and check-out times are confirmed directly when your
                stay is arranged.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.12} y={30}>
              <div className="relative border border-ink/10 bg-sand p-2">
                <div className="relative h-[430px] overflow-hidden bg-sand sm:h-[520px]">
                  <div
                    className="absolute inset-0 flex flex-col items-center justify-center bg-[radial-gradient(circle_at_50%_42%,rgba(24,60,46,0.1),transparent_58%)] px-8 text-center"
                    aria-hidden="true"
                  >
                    <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-dark/30 bg-cream/70">
                      <MapPin
                        className="h-5 w-5 text-gold-dark"
                        strokeWidth={1.5}
                      />
                    </span>
                    <p className="mt-5 font-serif text-2xl text-ink/80">
                      XAVI O&apos; TEL
                    </p>
                    <p className="mt-2 max-w-xs text-xs leading-5 text-ink/45">
                      Omimi Link Road, Nigercat Junction, Effurun
                    </p>
                  </div>
                  <iframe
                    title="Map showing XAVI O' TEL in Effurun, Delta State"
                    src={siteConfig.mapsEmbedUrl}
                    className="relative z-10 h-full w-full grayscale-[0.45] contrast-[1.02]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
                <div className="flex items-center justify-between gap-4 px-3 py-3">
                  <div>
                    <p className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-ink/35">
                      XAVI O&apos; TEL
                    </p>
                    <p className="mt-1 text-xs text-ink/60">
                      Omimi Link Road, Effurun
                    </p>
                  </div>
                  <a
                    href={siteConfig.mapsDirectionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link-arrow shrink-0 text-ink"
                  >
                    Open map
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
