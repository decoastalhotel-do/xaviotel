import { AnimatePresence, motion } from 'framer-motion'
import { useCallback, useState } from 'react'
import Lightbox from './Lightbox'
import SectionHeading from './SectionHeading'
import { GALLERY_PHOTOS } from '../data'

const TILES = [
  { photo: GALLERY_PHOTOS[0], span: 'col-span-2 row-span-2' },
  { photo: GALLERY_PHOTOS[1], span: 'col-span-2' },
  { photo: GALLERY_PHOTOS[2], span: 'col-span-2' },
  { photo: GALLERY_PHOTOS[3], span: 'col-span-1' },
  { photo: GALLERY_PHOTOS[4], span: 'col-span-1' },
  { photo: GALLERY_PHOTOS[5], span: 'col-span-2' },
]

export default function Gallery() {
  const [active, setActive] = useState<number | null>(null)
  const total = GALLERY_PHOTOS.length

  const close = useCallback(() => setActive(null), [])
  const prev = useCallback(
    () => setActive((current) => (current === null ? null : (current - 1 + total) % total)),
    [total],
  )
  const next = useCallback(
    () => setActive((current) => (current === null ? null : (current + 1) % total)),
    [total],
  )

  return (
    <section id="gallery" className="section-y bg-ink">
      <div className="container-xavi">
        <SectionHeading
          eyebrow="Gallery"
          title="Take a look around."
          description="The rooms, the bar, the lounge and the compound — tap any photo to view it full screen."
          tone="dark"
          align="center"
        />

        <div className="mt-12 grid auto-rows-[140px] grid-cols-2 gap-3 sm:auto-rows-[190px] md:auto-rows-[170px] md:grid-cols-4 lg:auto-rows-[200px]">
          {TILES.map((tile, index) => (
            <motion.button
              key={tile.photo.src}
              type="button"
              onClick={() => setActive(index)}
              aria-label={`Open photo: ${tile.photo.caption}`}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: (index % 3) * 0.08 }}
              className={`group relative overflow-hidden rounded-2xl border border-white/10 ${tile.span}`}
            >
              <img
                src={tile.photo.src}
                alt={tile.photo.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="absolute bottom-3 left-3 translate-y-1 text-left text-xs font-semibold text-cream opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:bottom-4 sm:left-4 sm:text-sm">
                {tile.photo.caption}
              </span>
              <span className="absolute right-3 top-3 rounded-full bg-ink/50 px-2.5 py-1 text-[11px] text-cream/80 backdrop-blur-sm">
                {String(index + 1).padStart(2, '0')}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <Lightbox photos={GALLERY_PHOTOS} index={active} onClose={close} onPrev={prev} onNext={next} />
        )}
      </AnimatePresence>
    </section>
  )
}
