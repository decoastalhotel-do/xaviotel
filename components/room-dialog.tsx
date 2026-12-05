'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  X,
} from 'lucide-react'
import { hotelImages } from '@/lib/images'
import type { Room } from '@/lib/rooms'
import { cn, formatNaira } from '@/lib/utils'

type RoomDialogProps = {
  room: Room | null
  onClose: () => void
  onReserve: (room: Room) => void
}

export function RoomDialog({ room, onClose, onReserve }: RoomDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [imageIndex, setImageIndex] = useState(0)

  useEffect(() => {
    setImageIndex(0)
  }, [room?.id])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (room && !dialog.open) {
      dialog.showModal()
    }

    if (!room && dialog.open) {
      dialog.close()
    }
  }, [room])

  useEffect(() => {
    if (!room) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [room])

  const images = room ? room.images.map((key) => hotelImages[key]) : []
  const image = images[imageIndex] ?? images[0]

  const moveImage = (direction: number) => {
    if (!images.length) return
    setImageIndex(
      (index) => (index + direction + images.length) % images.length,
    )
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          dialogRef.current?.close()
        }
      }}
      className="m-auto w-[min(92vw,68rem)] max-h-[90vh] overflow-y-auto bg-cream text-ink shadow-2xl"
      aria-labelledby={room ? 'room-dialog-title' : undefined}
    >
      {room && image ? (
        <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
          <div className="bg-ink">
            <div className="relative aspect-[4/3] sm:aspect-[16/11] lg:aspect-auto lg:h-[600px]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority
                placeholder="blur"
                blurDataURL={image.blurDataURL}
                sizes="(min-width: 1024px) 55vw, 92vw"
                className="object-cover"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink/80 to-transparent p-4 pt-16">
                <p className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-cream/75">
                  {image.caption}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => moveImage(-1)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/30 text-cream transition-colors hover:border-gold hover:text-gold"
                    aria-label="Previous room image"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveImage(1)}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/30 text-cream transition-colors hover:border-gold hover:text-gold"
                    aria-label="Next room image"
                  >
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            <div
              className="grid gap-2 p-3"
              style={{
                gridTemplateColumns: `repeat(${images.length}, minmax(0, 1fr))`,
              }}
            >
              {images.map((thumb, index) => (
                <button
                  key={`${thumb.src}-${index}`}
                  type="button"
                  onClick={() => setImageIndex(index)}
                  className={cn(
                    'relative aspect-[4/3] overflow-hidden border-2 transition-opacity',
                    index === imageIndex
                      ? 'border-gold'
                      : 'border-transparent opacity-55 hover:opacity-90',
                  )}
                  aria-label={`Show ${thumb.caption} ${index + 1}`}
                  aria-current={index === imageIndex ? 'true' : undefined}
                >
                  <Image
                    src={thumb.src}
                    alt=""
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="relative p-6 sm:p-9 lg:p-11">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink/60 transition-colors hover:border-ink hover:text-ink"
              aria-label="Close room details"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <p className="eyebrow text-gold-dark">The room</p>
            <h2
              id="room-dialog-title"
              className="mt-4 font-serif text-5xl font-light leading-none tracking-[-0.03em]"
            >
              {room.name}
            </h2>
            <p className="mt-2 font-serif text-xl italic text-ink/50">
              {room.tagline}
            </p>

            <p className="mt-6 text-sm leading-7 text-ink/65">
              {room.description}
            </p>

            <div className="mt-7 flex items-end gap-2 border-y border-ink/10 py-5">
              <span className="font-serif text-3xl">
                {formatNaira(room.price)}
              </span>
              <span className="pb-1 text-xs uppercase tracking-[0.14em] text-ink/45">
                / night
              </span>
            </div>

            <ul className="mt-6 grid grid-cols-2 gap-3">
              {room.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-center gap-2 text-xs text-ink/70"
                >
                  <Check
                    className="h-3.5 w-3.5 text-gold-dark"
                    aria-hidden="true"
                  />
                  {feature}
                </li>
              ))}
            </ul>

            <p className="mt-7 text-[0.68rem] leading-5 text-ink/40">
              Rates are per night and subject to confirmation. Check-in and
              check-out times are confirmed directly when you book.
            </p>

            <button
              type="button"
              onClick={() => onReserve(room)}
              className="btn-gold mt-7 w-full"
            >
              Reserve this room
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </dialog>
  )
}
