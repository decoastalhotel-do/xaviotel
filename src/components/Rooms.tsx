import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, BookOpen, Phone, Refrigerator, Shirt, Snowflake, Tv } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { PHOTOS, ROOM_FEATURES } from '../data'

const FEATURE_ICONS = [Snowflake, Refrigerator, Tv, BookOpen, Shirt, Phone]

const ROOMS = [
  {
    name: 'Deluxe',
    price: '₦11,000',
    description: 'A comfortable room with everything you need for a good night in.',
    imageClass: 'object-center',
    tint: 'from-ink/35 via-transparent to-transparent',
  },
  {
    name: 'Super Deluxe',
    price: '₦16,000',
    description: 'A little more space and comfort, with the same warm Xavi welcome.',
    imageClass: 'object-[70%_center] scale-110',
    tint: 'from-ink/35 via-violet/10 to-transparent',
  },
]

export default function Rooms() {
  const reduce = useReducedMotion()

  return (
    <section id="rooms" className="section-y bg-cream">
      <div className="container-xavi">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Rooms & Rates"
            title="Rest easy, without breaking the bank."
            description="Two room categories, each with the essentials for a comfortable stay in Ekpan."
            tone="light"
          />
          <p className="hidden shrink-0 pb-2 text-sm text-ink/55 md:block">
            From ₦11,000 / night
          </p>
        </div>

        <div className="mt-12 grid gap-7 md:grid-cols-2">
          {ROOMS.map((room, index) => (
            <motion.article
              key={room.name}
              initial={{ opacity: 0, y: reduce ? 0 : 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              whileHover={reduce ? undefined : { y: -8 }}
              className="group overflow-hidden rounded-3xl border border-ink/10 bg-white shadow-card transition-shadow duration-500 hover:shadow-glow"
            >
              <div className="relative h-64 overflow-hidden sm:h-72">
                <img
                  src={PHOTOS.room.src}
                  alt={PHOTOS.room.alt}
                  loading="lazy"
                  className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${room.imageClass}`}
                />
                <div className={`absolute inset-0 bg-gradient-to-t ${room.tint}`} />
                <span className="absolute left-5 top-5 rounded-full bg-ink/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold backdrop-blur-md">
                  {room.name}
                </span>
              </div>

              <div className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-2xl text-ink sm:text-3xl">{room.name}</h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-ink/65">
                      {room.description}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="text-[11px] uppercase tracking-wider text-ink/50">From</p>
                    <p className="font-serif text-2xl text-gold-dark sm:text-3xl">{room.price}</p>
                    <p className="text-[11px] text-ink/50">per night</p>
                  </div>
                </div>

                <div className="mt-7 grid grid-cols-1 gap-3 border-t border-ink/10 pt-6 sm:grid-cols-2">
                  {ROOM_FEATURES.map((feature, featureIndex) => {
                    const Icon = FEATURE_ICONS[featureIndex]
                    return (
                      <div key={feature} className="flex items-center gap-2.5 text-sm text-ink/75">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-dark">
                          <Icon size={15} aria-hidden="true" />
                        </span>
                        {feature}
                      </div>
                    )
                  })}
                </div>

                <a href="#contact" className="btn-outline-dark mt-8 w-full py-3.5">
                  Reserve <ArrowUpRight size={16} />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-6 text-center text-sm text-ink/55">
          Rates vary by date and booking platform.
        </p>
      </div>
    </section>
  )
}
