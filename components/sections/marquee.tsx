const items = [
  'The New Home',
  'Rooms & Suites',
  'Terracotta Courtyard',
  'Lounge & Bar',
  'Effurun, Delta State',
]

export function Marquee() {
  return (
    <div className="overflow-hidden border-y border-gold/20 bg-ink py-4 text-cream">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 items-center gap-8 pr-8"
            aria-hidden={copy === 1 ? 'true' : undefined}
          >
            {items.map((item) => (
              <div key={`${copy}-${item}`} className="flex items-center gap-8">
                <span className="whitespace-nowrap text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-cream/70">
                  {item}
                </span>
                <span
                  className="h-1.5 w-1.5 rotate-45 bg-gold/70"
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
