import { motion, type Variants } from 'framer-motion'
import {
  Car,
  Mic2,
  ShieldCheck,
  Snowflake,
  Tv,
  UtensilsCrossed,
  Wine,
  Zap,
  type LucideIcon,
} from 'lucide-react'
import SectionHeading from './SectionHeading'
import { AMENITIES } from '../data'

const ICONS: Record<string, LucideIcon> = {
  wine: Wine,
  utensils: UtensilsCrossed,
  mic: Mic2,
  zap: Zap,
  shield: ShieldCheck,
  car: Car,
  snow: Snowflake,
  tv: Tv,
}

export default function Amenities() {
  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
  }
  const item: Variants = {
    hidden: { opacity: 0, y: 26 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
    },
  }

  return (
    <section id="amenities" className="section-y relative bg-ink">
      <div className="pointer-events-none absolute inset-0 bg-violet-glow opacity-40" />
      <div className="container-xavi relative">
        <SectionHeading
          eyebrow="Amenities"
          title="Everything you need, all in one compound."
          description="Comfortable rooms and the good stuff downstairs — food, drinks, music and space to park."
          tone="dark"
          align="center"
        />

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3"
        >
          {AMENITIES.map((amenity) => {
            const Icon = ICONS[amenity.icon]
            return (
              <motion.div
                key={amenity.label}
                variants={item}
                whileHover={{ y: -5 }}
                className="glass-card flex flex-col items-start gap-4 p-5 transition-colors duration-300 hover:border-gold/40 sm:flex-row sm:items-center sm:p-6"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold sm:h-12 sm:w-12">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <p className="text-sm font-medium leading-snug text-cream sm:text-base">
                  {amenity.label}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
