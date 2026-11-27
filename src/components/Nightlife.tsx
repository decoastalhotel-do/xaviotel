import { motion } from 'framer-motion'
import { Music2 } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { PHOTOS } from '../data'

const SHOWCASE = [PHOTOS.karaoke, PHOTOS.barIndoor, PHOTOS.barStools]

export default function Nightlife() {
  return (
    <section className="section-y relative overflow-hidden bg-ink-deep">
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-violet/20 blur-[120px]" />
      <div className="container-xavi relative">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Nightlife at Xavi"
            title="When the Sun Goes Down, Xavi Comes Alive."
            tone="dark"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="flex max-w-md items-start gap-3 text-base leading-relaxed text-cream/70"
          >
            <Music2 size={20} className="mt-1 shrink-0 text-gold" aria-hidden="true" />
            Karaoke nights, music and drinks in the open lounge — right here at the hotel.
          </motion.p>
        </div>

        <div className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
          {SHOWCASE.map((photo, index) => (
            <motion.figure
              key={photo.src}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: index * 0.12 }}
              className="group relative h-[300px] w-[85%] shrink-0 snap-center overflow-hidden rounded-2xl border border-white/10 sm:h-[380px] sm:w-[60%] md:h-[400px] md:w-auto"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
              <figcaption className="absolute bottom-5 left-5 flex items-center gap-2 text-sm font-semibold text-cream">
                <span className="h-px w-6 bg-gold" aria-hidden="true" />
                {photo.caption}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
