import { ArrowUp, MapPin } from 'lucide-react'
import { NAV_LINKS } from '../data'

export default function Footer() {
  return (
    <footer className="bg-ink-deep pb-28 pt-16 sm:pb-10 sm:pt-20">
      <div className="container-xavi">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <a href="#top" className="font-serif text-2xl text-cream" aria-label="Xavi Hotel, back to top">
              XAVI <span className="text-gold">HOTEL</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/60">
              Comfortable rooms, good food and good vibes in Ekpan, Warri. Great value, right where
              you need to be.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold">Explore</h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-cream/65 transition-colors hover:text-cream">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold">Stay</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/65">
              <li>Deluxe — from ₦11,000 / night</li>
              <li>Super Deluxe — from ₦16,000 / night</li>
              <li>Check-in 12:00 PM · Check-out 11:59 AM</li>
              <li>Rates vary by date and booking platform.</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold">Find us</h3>
            <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-cream/65">
              <MapPin size={17} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
              Omimi-Nigercat Link Road, Ekpan, Warri, Delta State, Nigeria.
            </p>
            <a href="#contact" className="btn-gold mt-5 px-5 py-2.5 text-xs">
              Book Now
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
          <p className="text-center text-xs text-cream/45 sm:text-left">
            © 2026 Xavi Hotel. Website demo concept.
          </p>
          <a
            href="#top"
            aria-label="Back to top"
            className="flex items-center gap-2 text-xs text-cream/55 transition-colors hover:text-gold"
          >
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}
