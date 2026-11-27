import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { Photo } from '../data'

type LightboxProps = {
  photos: Photo[]
  index: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

export default function Lightbox({ photos, index, onClose, onPrev, onNext }: LightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const reduce = useReducedMotion()
  const photo = photos[index]

  useEffect(() => {
    closeRef.current?.focus()
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onPrev()
      if (event.key === 'ArrowRight') onNext()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      window.removeEventListener('keydown', handleKey)
      document.body.style.overflow = previousOverflow
    }
  }, [onClose, onPrev, onNext])

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-label="Photo gallery lightbox"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0.01 : 0.28 }}
      onClick={onClose}
    >
      <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-4 py-4 sm:px-8">
        <span className="font-serif text-lg text-cream">
          XAVI <span className="text-gold">HOTEL</span>
        </span>
        <div className="flex items-center gap-4">
          <span className="text-sm tabular-nums text-cream/70">
            {index + 1} / {photos.length}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onClose()
            }}
            aria-label="Close gallery"
            className="rounded-full border border-white/20 p-2 text-cream transition-colors hover:border-gold hover:text-gold"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      <div className="relative flex h-full w-full items-center justify-center px-3 sm:px-16" onClick={(event) => event.stopPropagation()}>
        <AnimatePresence mode="wait">
          <motion.img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={(_, info) => {
              if (info.offset.x > 60) onPrev()
              else if (info.offset.x < -60) onNext()
            }}
            initial={{ opacity: 0, scale: reduce ? 1 : 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: reduce ? 1 : 0.97 }}
            transition={{ duration: reduce ? 0.01 : 0.3 }}
            className="max-h-[82vh] max-w-full cursor-grab rounded-xl object-contain shadow-2xl active:cursor-grabbing"
          />
        </AnimatePresence>
      </div>

      <p className="absolute inset-x-0 bottom-5 z-10 px-4 text-center text-sm text-cream/70 sm:bottom-7">
        {photo.caption} · use arrow keys or swipe to navigate
      </p>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          onPrev()
        }}
        aria-label="Previous photo"
        className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-ink/60 p-2.5 text-cream transition-colors hover:border-gold hover:text-gold sm:left-6"
      >
        <ChevronLeft size={22} />
      </button>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation()
          onNext()
        }}
        aria-label="Next photo"
        className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-ink/60 p-2.5 text-cream transition-colors hover:border-gold hover:text-gold sm:right-6"
      >
        <ChevronRight size={22} />
      </button>
    </motion.div>
  )
}
