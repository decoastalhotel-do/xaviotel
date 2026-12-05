import Image from 'next/image'
import {
  ArrowUp,
  ArrowUpRight,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react'
import { navLinks, siteConfig, whatsappUrl } from '@/lib/site-config'

export function SiteFooter() {
  return (
    <footer className="border-t border-gold/20 bg-ink text-cream">
      <div className="shell py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#top"
              className="group inline-flex items-center gap-4"
              aria-label="Back to top"
            >
              <Image
                src="/logo.png"
                alt=""
                width={1024}
                height={1536}
                className="h-28 w-auto opacity-95 transition-opacity duration-300 group-hover:opacity-100"
              />
              <span>
                <span className="block font-serif text-2xl tracking-[0.14em] text-cream">
                  XAVI O&apos; TEL
                </span>
                <span className="mt-1.5 block text-[0.5rem] font-semibold uppercase tracking-[0.38em] text-gold">
                  Effurun
                </span>
              </span>
            </a>
            <p className="mt-6 max-w-sm text-sm leading-7 text-cream/50">
              Rooms, suites, a terracotta courtyard and a lounge in Effurun,
              Delta State. A quieter kind of stay.
            </p>
            <p className="mt-5 font-serif text-xl italic text-gold-light">
              The New Home.
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow text-gold">Explore</p>
            <nav aria-label="Footer navigation" className="mt-5 flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="w-fit text-sm text-cream/55 transition-colors hover:text-gold-light"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#reserve"
                className="mt-2 inline-flex w-fit items-center gap-2 text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-gold"
              >
                Reserve a stay
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </nav>
          </div>

          <div className="lg:col-span-4">
            <p className="eyebrow text-gold">Contact</p>
            <div className="mt-5 space-y-4 text-sm">
              <a
                href={siteConfig.mapsDirectionsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex gap-3 text-cream/55 transition-colors hover:text-cream"
              >
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold/80"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="max-w-xs leading-6">
                  {siteConfig.address.full}
                </span>
              </a>
              <a
                href={`tel:${siteConfig.phoneE164}`}
                className="flex items-center gap-3 text-cream/55 transition-colors hover:text-cream"
              >
                <Phone
                  className="h-4 w-4 shrink-0 text-gold/80"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                {siteConfig.phoneDisplay}
              </a>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-cream/55 transition-colors hover:text-cream"
              >
                <MessageCircle
                  className="h-4 w-4 shrink-0 text-gold/80"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                WhatsApp us
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-cream/10 pt-6 text-[0.58rem] uppercase tracking-[0.14em] text-cream/30 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
          <p>Demo site · Enquiries are handled on WhatsApp.</p>
          <a
            href="#top"
            className="inline-flex w-fit items-center gap-2 text-cream/45 transition-colors hover:text-gold"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
