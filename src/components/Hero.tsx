import { AnimatePresence, motion, useReducedMotion, type Variants } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Clock3, DoorOpen, Wallet } from 'lucide-react'
import { useEffect, useState } from 'react'
import { GALLERY_PHOTOS } from '../data'

const SLIDE_MS = 5000
const DRIFTS = [
  { x: 0, y: 0 },
  { x: -18, y: -10 },
  { x: 16, y: -12 },
  { x: -14, y: 14 },
  { x: 18, y: 8 },
  { x: -12, y: -16 },
]

export default function Hero() {
  const [index, setIndex] = useState(0)
  const reduce = useReducedMotion()
  const total = GALLERY_PHOTOS.length

  useEffect(() => {
    GALLERY_PHOTOS.forEach((photo) => {
      const image = new Image()
      image.src = photo.src
    })
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => setIndex((current) => (current + 1) % total), SLIDE_MS)
    return () => window.clearTimeout(timer)
  }, [index, total])

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12, delayChildren: 0.25 } },
  }
  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 28 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0.01 : 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
    },
  }

  return (
    <section id="home" className="relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-ink">
      <AnimatePresence initial={false}>
        <motion.div
          key={GALLERY_PHOTOS[index].src}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0.01 : 1.2, ease: 'easeInOut' }}
        >
          <motion.img
            src={GALLERY_PHOTOS[index].src}
            alt={GALLERY_PHOTOS[index].alt}
            fetchPriority="high"
            initial={{ scale: 1, x: 0, y: 0 }}
            animate={reduce ? { scale: 1 } : { scale: 1.12, x: DRIFTS[index].x, y: DRIFTS[index].y }}
            transition={{ duration: reduce ? 0 : 6.4, ease: 'easeOut' }}
            className="h-full w-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/50 to-ink/35" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ink/75 via-ink/25 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-violet/10 mix-blend-screen" />

      <div className="relative z-20 mx-auto flex h-full w-full max-w-7xl flex-col justify-end px-5 pb-24 sm:px-8 md:pb-20 lg:px-12">
        <motion.div variants={container} initial="hidden" animate="visible" className="max-w-3xl text-center md:text-left">
          <motion.p variants={item} className="eyebrow mb-5 text-gold">
            Ekpan · Warri · Delta State
          </motion.p>
          <motion.h1
            variants={item}
            className="font-serif text-[2.6rem] leading-[1.05] text-cream sm:text-5xl md:text-6xl lg:text-[4.4rem]"
          >
            Comfort, Good Vibes &amp; a Great Night&apos;s Rest
          </motion.h1>
          <motion.p variants={item} className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-cream/80 sm:text-lg md:mx-0">
            A cozy 15-room hotel with an in-house bar, restaurant and outdoor karaoke lounge.
            Affordable stays, unforgettable evenings.
          </motion.p>
          <motion.div variants={item} className="mt-8 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <motion.a href="#contact" className="btn-gold px-7 py-3.5" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              Book Your Stay <ArrowUpRight size={17} />
            </motion.a>
            <motion.a href="#rooms" className="btn-outline-light px-7 py-3.5" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              Explore Rooms
            </motion.a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-10 flex flex-wrap justify-center gap-y-5 rounded-2xl border border-white/15 bg-white/10 px-5 py-4 text-left backdrop-blur-md sm:justify-between sm:px-8 md:justify-start md:gap-x-10"
          >
            <div className="flex items-center gap-3">
              <Wallet size={18} className="text-gold" aria-hidden="true" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-cream/55">From</p>
                <p className="text-sm font-semibold text-cream">₦11,000 / night</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <DoorOpen size={18} className="text-gold" aria-hidden="true" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-cream/55">Rooms</p>
                <p className="text-sm font-semibold text-cream">15 Rooms</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock3 size={18} className="text-gold" aria-hidden="true" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-cream/55">Check-in</p>
                <p className="text-sm font-semibold text-cream">12:00 PM</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-10 left-1/2 z-20 flex h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-white/30 text-cream/80 backdrop-blur-sm"
        animate={reduce ? undefined : { y: [0, 8, 0] }}
        transition={reduce ? undefined : { duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      >
        <ArrowDown size={17} />
      </motion.a>

      <div className="absolute inset-x-0 bottom-0 z-30 flex gap-1.5 px-5 pb-3 sm:px-8 lg:px-12">
        {GALLERY_PHOTOS.map((photo, slideIndex) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setIndex(slideIndex)}
            aria-label={`Show slide ${slideIndex + 1}: ${photo.caption}`}
            className="h-[3px] flex-1 overflow-hidden rounded-full bg-white/25 transition-colors hover:bg-white/40"
          >
            <motion.span
              key={`${index}-${slideIndex}`}
              className="block h-full origin-left rounded-full bg-gold"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: slideIndex === index ? 1 : 0 }}
              transition={{ duration: slideIndex === index && !reduce ? SLIDE_MS / 1000 : 0.01, ease: 'linear' }}
            />
          </button>
        ))}
      </div>
    </section>
  )
}
