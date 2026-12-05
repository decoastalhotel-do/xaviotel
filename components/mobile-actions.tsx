import { MessageCircle, Phone } from 'lucide-react'
import { siteConfig, whatsappUrl } from '@/lib/site-config'

export function MobileActions() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-cream/10 bg-ink/95 pb-[calc(0.65rem+env(safe-area-inset-bottom))] pt-[0.65rem] backdrop-blur-xl md:hidden">
      <div className="grid grid-cols-2 gap-3 px-4">
        <a
          href={`tel:${siteConfig.phoneE164}`}
          className="flex items-center justify-center gap-2 rounded-full border border-cream/20 px-4 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-cream"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call
        </a>
        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noreferrer"
          className="flex items-center justify-center gap-2 rounded-full bg-gold px-4 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-ink"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </div>
  )
}
