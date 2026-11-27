import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { useRef } from 'react'
import CountUp from './CountUp'
import SectionHeading from './SectionHeading'
import { PHOTOS } from '../data'

const STATS = [
  { to: 15, suffix: '', label: 'Rooms' },
  { to: 2, suffix: '', label: 'Room Categories' },
  { to: 24, suffix: '/7', label: 'Security' },
  { to: 24, suffix: '/7', label: 'Power Backup' },
]

export default function About() {
  const imageRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: imageRef, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-10%', '10%'])

  return (
    <section id="about" className="section-y relative overflow-hidden bg-ink">
      <div className="pointer-events-none absolute inset-0 bg-violet-glow opacity-60" />
      <div className="container-xavi relative grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading
            eyebrow="About Xavi Hotel"
            title="A homely stay in the heart of Ekpan."
            tone="dark"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="mt-7 max-w-xl text-base leading-relaxed text-cream/75 sm:text-lg"
          >
            Xavi Hotel is a budget-friendly, 15-room hotel on Omimi-Nigercat Link Road in Ekpan,
            Warri, combining comfortable rooms with a lively bar, restaurant and outdoor lounge,
            all in one compound with secure parking.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mt-4 max-w-xl text-base leading-relaxed text-cream/60"
          >
            Come for a restful night, stay for the good company. Great value, right where you need
            to be.
          </motion.p>

          <div className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8">
            {STATS.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="border-l border-gold/40 pl-4"
              >
                <p className="font-serif text-4xl text-gold sm:text-5xl">
                  <CountUp to={stat.to} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-xs font-medium uppercase tracking-wider text-cream/60">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          ref={imageRef}
          initial={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.9 }}
          className="relative h-[420px] overflow-hidden rounded-3xl border border-white/10 shadow-soft sm:h-[520px] lg:h-[600px]"
        >
          <motion.img
            src={PHOTOS.exterior.src}
            alt={PHOTOS.exterior.alt}
            loading="lazy"
            style={{ y }}
            className="absolute left-0 top-[-12%] h-[124%] w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/10" />
          <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl border border-white/15 bg-ink/55 px-5 py-4 backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-auto">
            <MapPin size={20} className="shrink-0 text-gold" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-cream">Ekpan, Warri</p>
              <p className="text-xs text-cream/60">Delta State, Nigeria</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
