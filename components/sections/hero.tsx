'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { ArrowDown, ArrowUpRight, Pause, Play } from 'lucide-react'
import { heroImages, hotelImages } from '@/lib/images'
import { EASE } from '@/lib/motion'
import { cn, formatNaira } from '@/lib/utils'
import { siteConfig } from '@/lib/site-config'

const heroContent = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
}

const heroItem = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE },
  },
}

export function Hero() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduceMotion = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '12%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  const currentKey = heroImages[active]
  const current = hotelImages[currentKey]

  useEffect(() => {
    if (paused || reduceMotion) return

    const timer = window.setInterval(() => {
      setActive((index) => (index + 1) % heroImages.length)
    }, 6500)

    return () => window.clearInterval(timer)
  }, [paused, reduceMotion])

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-cream"
      aria-roledescription="carousel"
      aria-label="XAVI O' TEL highlights"
    >
      <motion.div
        className="absolute inset-0 -z-20"
        style={reduceMotion ? undefined : { y: imageY }}
      >
        <AnimatePresence mode="sync">
          <motion.div
            key={currentKey}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2, ease: EASE }}
          >
            <motion.div
              className="absolute inset-0"
              initial={reduceMotion ? false : { scale: 1.03 }}
              animate={reduceMotion ? undefined : { scale: 1.1 }}
              transition={{ duration: 8, ease: 'linear' }}
            >
              <Image
                src={current.src}
                alt={current.alt}
                fill
                priority={active === 0}
                quality={85}
                placeholder="blur"
                blurDataURL={current.blurDataURL}
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </motion.div>

      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(8,14,12,0.88)_0%,rgba(8,14,12,0.6)_45%,rgba(8,14,12,0.18)_78%,rgba(8,14,12,0.35)_100%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(8,14,12,0.5)_0%,transparent_35%,rgba(8,14,12,0.72)_100%)]"
        aria-hidden="true"
      />

      <motion.div
        className="shell relative z-10 flex flex-1 flex-col justify-center pb-44 pt-32 sm:pb-48 lg:pb-52 lg:pt-36"
        style={
          reduceMotion
            ? undefined
            : { y: contentY, opacity: contentOpacity }
        }
      >
        <motion.div
          variants={heroContent}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          <motion.div
            variants={heroItem}
            className="flex items-center gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-gold-light"
          >
            <span className="h-px w-10 bg-gold" aria-hidden="true" />
            XAVI O&apos; TEL · Effurun, Delta State
          </motion.div>

          <motion.h1
            variants={heroItem}
            className="mt-6 max-w-4xl text-[clamp(3.7rem,9vw,8.4rem)] font-light leading-[0.86] tracking-[-0.045em] text-cream text-shadow-soft"
          >
            A{' '}
            <span className="font-normal italic text-gold-light">quieter</span>
            <br />
            kind of stay.
          </motion.h1>

          <motion.p
            variants={heroItem}
            className="mt-7 max-w-xl text-sm leading-7 text-cream/75 sm:text-base sm:leading-8"
          >
            Rooms and suites, a terracotta courtyard and a lounge that comes
            alive after dark — a new home on Omimi Link Road.
          </motion.p>

          <motion.div
            variants={heroItem}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a href="#reserve" className="btn-gold">
              Reserve your stay
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href="#rooms" className="btn-outline-light">
              Explore rooms
            </a>
          </motion.div>
        </motion.div>
      </motion.div>

      <div className="absolute inset-x-0 bottom-0 z-20 border-t border-cream/15 bg-ink/30 backdrop-blur-md">
        <div className="shell flex flex-col gap-5 pb-[5.5rem] pt-5 sm:flex-row sm:items-center sm:justify-between sm:py-5">
          <div className="flex items-center gap-8">
            <div>
              <p className="text-[0.55rem] font-semibold uppercase tracking-[0.24em] text-cream/45">
                Address
              </p>
              <p className="mt-1 text-xs text-cream/80">
                Omimi Link Road, Effurun
              </p>
            </div>
            <div className="h-8 w-px bg-cream/15" aria-hidden="true" />
            <div>
              <p className="text-[0.55rem] font-semibold uppercase tracking-[0.24em] text-cream/45">
                Rooms from
              </p>
              <p className="mt-1 text-xs text-cream/80">
                {formatNaira(25_000)}{' '}
                <span className="text-cream/45">/ night</span>
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between gap-5 sm:justify-end">
            <div className="hidden items-center gap-3 sm:flex">
              <ArrowDown
                className="h-4 w-4 animate-soft-pulse text-gold"
                aria-hidden="true"
              />
              <span className="text-[0.55rem] font-semibold uppercase tracking-[0.24em] text-cream/50">
                Scroll
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPaused((value) => !value)}
                className="mr-1 flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-cream/70 transition-colors hover:border-gold hover:text-gold"
                aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
              >
                {paused ? (
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>

              {heroImages.map((key, index) => {
                const image = hotelImages[key]
                const isActive = index === active

                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-label={`Show ${image.caption}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'group flex items-center gap-2 py-2 text-[0.58rem] font-semibold tracking-[0.16em] transition-colors',
                      isActive ? 'text-gold' : 'text-cream/40 hover:text-cream/75',
                    )}
                  >
                    <span
                      className={cn(
                        'h-px transition-all duration-500',
                        isActive ? 'w-8 bg-gold' : 'w-3 bg-cream/30',
                      )}
                      aria-hidden="true"
                    />
                    <span className="hidden sm:inline">
                      0{index + 1}
                    </span>
                  </button>
                )
              })}
            </div>

            <p className="hidden max-w-[9rem] text-right text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-cream/50 lg:block">
              {current.caption}
            </p>
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="off">
        {siteConfig.name} — {current.caption}
      </p>
    </section>
  )
}
