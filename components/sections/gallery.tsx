'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Plus, X } from 'lucide-react'
import { galleryImages, hotelImages, type ImageCategory } from '@/lib/images'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/section-heading'

type Filter = 'all' | ImageCategory

const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'rooms', label: 'Rooms' },
  { id: 'spaces', label: 'Spaces' },
  { id: 'exterior', label: 'Exterior' },
]

const allImages = galleryImages.map((key) => ({
  key,
  ...hotelImages[key],
}))

export function Gallery() {
  const [filter, setFilter] = useState<Filter>('all')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const touchStartX = useRef<number | null>(null)

  const images =
    filter === 'all'
      ? allImages
      : allImages.filter((image) => image.category === filter)
  const isOpen = lightboxIndex !== null
  const current = lightboxIndex !== null ? images[lightboxIndex] : null

  const close = () => setLightboxIndex(null)
  const previous = () => {
    setLightboxIndex((index) =>
      index === null ? null : (index - 1 + images.length) % images.length,
    )
  }
  const next = () => {
    setLightboxIndex((index) =>
      index === null ? null : (index + 1) % images.length,
    )
  }

  useEffect(() => {
    setLightboxIndex(null)
  }, [filter])

  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowLeft') previous()
      if (event.key === 'ArrowRight') next()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isOpen, images.length])

  return (
    <section id="gallery" className="section-pad bg-cream">
      <div className="shell">
        <div className="flex flex-col justify-between gap-9 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="04 / Gallery"
            title={
              <>
                A closer
                <br />
                <span className="italic text-gold-dark">look.</span>
              </>
            }
          />
          <Reveal delay={0.16} className="max-w-sm lg:pb-2">
            <p className="text-sm leading-7 text-ink/60">
              Terracotta edges, quiet corridors and rooms with their own
              character. A glimpse of the details that shape a stay.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className="no-scrollbar mt-10 flex gap-2 overflow-x-auto pb-1">
            {filters.map((item) => {
              const count =
                item.id === 'all'
                  ? allImages.length
                  : allImages.filter((image) => image.category === item.id)
                      .length
              const active = filter === item.id

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  aria-pressed={active}
                  className={cn(
                    'shrink-0 rounded-full border px-4 py-2.5 text-[0.6rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300',
                    active
                      ? 'border-ink bg-ink text-cream'
                      : 'border-ink/15 text-ink/55 hover:border-ink/40 hover:text-ink',
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      'ml-2 text-[0.5rem]',
                      active ? 'text-gold' : 'text-ink/30',
                    )}
                  >
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              )
            })}
          </div>
        </Reveal>

        <div className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {images.map((image, index) => (
            <button
              key={`${image.key}-${index}`}
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group relative mb-4 block w-full break-inside-avoid overflow-hidden bg-ink/10 text-left"
              aria-label={`Open image: ${image.caption}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                placeholder="blur"
                blurDataURL={image.blurDataURL}
                sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                className="h-auto w-full object-cover transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
              />
              <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/25" />
              <span className="absolute bottom-0 left-0 right-0 flex items-center justify-between gap-4 bg-gradient-to-t from-ink/80 to-transparent p-4 pt-14 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-cream/85">
                  {image.caption}
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full border border-cream/35 text-cream">
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {isOpen && current ? (
          <motion.div
            className="fixed inset-0 z-[100] flex flex-col bg-ink/95 text-cream backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            role="dialog"
            aria-modal="true"
            aria-label="Gallery image viewer"
            onClick={(event) => {
              if (event.target === event.currentTarget) close()
            }}
            onTouchStart={(event) => {
              touchStartX.current = event.touches[0]?.clientX ?? null
            }}
            onTouchEnd={(event) => {
              if (touchStartX.current === null) return
              const endX = event.changedTouches[0]?.clientX ?? touchStartX.current
              const delta = endX - touchStartX.current
              touchStartX.current = null
              if (Math.abs(delta) > 50) {
                if (delta > 0) previous()
                else next()
              }
            }}
          >
            <div className="flex items-center justify-between border-b border-cream/10 px-5 py-4 sm:px-8">
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-cream/50">
                {String((lightboxIndex ?? 0) + 1).padStart(2, '0')} /{' '}
                {String(images.length).padStart(2, '0')}
              </p>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={close}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors hover:border-gold hover:text-gold"
                aria-label="Close gallery viewer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center px-4 py-5 sm:px-16">
              <button
                type="button"
                onClick={previous}
                className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/20 bg-ink/50 text-cream transition-colors hover:border-gold hover:text-gold sm:left-7"
                aria-label="Previous image"
              >
                <ArrowLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.src}
                  initial={{ opacity: 0, scale: 0.99 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.3 }}
                  className="flex max-h-[74vh] items-center justify-center"
                >
                  <Image
                    src={current.src}
                    alt={current.alt}
                    width={current.width}
                    height={current.height}
                    sizes="92vw"
                    priority
                    className="h-auto max-h-[74vh] w-auto max-w-[92vw] object-contain"
                  />
                </motion.div>
              </AnimatePresence>

              <button
                type="button"
                onClick={next}
                className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/20 bg-ink/50 text-cream transition-colors hover:border-gold hover:text-gold sm:right-7"
                aria-label="Next image"
              >
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-end justify-between gap-6 border-t border-cream/10 px-5 py-5 sm:px-8">
              <div>
                <p className="text-[0.55rem] font-semibold uppercase tracking-[0.2em] text-gold">
                  {current.category}
                </p>
                <p className="mt-1 font-serif text-2xl text-cream">
                  {current.caption}
                </p>
              </div>
              <p className="hidden text-[0.55rem] uppercase tracking-[0.16em] text-cream/35 sm:block">
                Use arrow keys to browse
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  )
}
