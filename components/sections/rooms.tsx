'use client'

import Image from 'next/image'
import { useState } from 'react'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { hotelImages } from '@/lib/images'
import { rooms, type Room } from '@/lib/rooms'
import { useBooking } from '@/lib/booking-context'
import { formatNaira } from '@/lib/utils'
import { Reveal } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/section-heading'
import { RoomDialog } from '@/components/room-dialog'

type RoomCardProps = {
  room: Room
  index: number
  onOpen: (room: Room) => void
  onReserve: (room: Room) => void
}

function RoomCard({ room, index, onOpen, onReserve }: RoomCardProps) {
  const primary = hotelImages[room.images[0]]
  const secondary = hotelImages[room.images[1] ?? room.images[0]]

  return (
    <article className="group flex h-full flex-col border border-ink/10 bg-cream p-3">
      <button
        type="button"
        onClick={() => onOpen(room)}
        className="relative block aspect-[4/5] w-full overflow-hidden bg-ink/10 text-left"
        aria-label={`View the ${room.name} room`}
      >
        <Image
          src={primary.src}
          alt={primary.alt}
          fill
          placeholder="blur"
          blurDataURL={primary.blurDataURL}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 90vw"
          className="object-cover saturate-[0.9] transition-all duration-700 ease-out-expo group-hover:scale-[1.04] group-hover:opacity-0"
        />
        <Image
          src={secondary.src}
          alt=""
          fill
          placeholder="blur"
          blurDataURL={secondary.blurDataURL}
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 90vw"
          className="object-cover opacity-0 saturate-[0.9] transition-all duration-700 ease-out-expo group-hover:scale-[1.04] group-hover:opacity-100"
        />

        <span className="absolute left-4 top-4 flex h-8 min-w-8 items-center justify-center rounded-full border border-cream/40 bg-ink/35 px-2 text-[0.58rem] font-semibold tracking-[0.18em] text-cream backdrop-blur-md">
          0{index + 1}
        </span>
        <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-cream/90 text-ink transition-colors duration-300 group-hover:bg-gold">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </button>

      <div className="flex flex-1 flex-col px-2 pb-3 pt-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-serif text-3xl font-light leading-none tracking-[-0.02em]">
              {room.name}
            </h3>
            <p className="mt-2 text-xs leading-5 text-ink/50">
              {room.tagline}
            </p>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-[0.5rem] font-semibold uppercase tracking-[0.18em] text-ink/35">
              From
            </p>
            <p className="mt-1 font-serif text-xl leading-none">
              {formatNaira(room.price)}
            </p>
            <p className="mt-1 text-[0.5rem] uppercase tracking-[0.14em] text-ink/35">
              per night
            </p>
          </div>
        </div>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {room.features.slice(0, 3).map((feature) => (
            <li
              key={feature}
              className="border border-ink/10 px-2.5 py-1 text-[0.52rem] font-semibold uppercase tracking-[0.12em] text-ink/50"
            >
              {feature}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4">
          <button
            type="button"
            onClick={() => onOpen(room)}
            className="link-arrow text-ink"
          >
            View room
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onReserve(room)}
            className="text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-ink/45 transition-colors hover:text-gold-dark"
          >
            Reserve
          </button>
        </div>
      </div>
    </article>
  )
}

export function Rooms() {
  const [activeRoom, setActiveRoom] = useState<Room | null>(null)
  const { selectRoom } = useBooking()

  const scrollToBooking = () => {
    const target = document.getElementById('reserve')
    if (!target) return
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    window.setTimeout(() => {
      target.scrollIntoView({
        behavior: reduceMotion ? 'auto' : 'smooth',
        block: 'start',
      })
    }, 80)
  }

  const reserveRoom = (room: Room) => {
    selectRoom(room.id)
    setActiveRoom(null)
    scrollToBooking()
  }

  return (
    <section id="rooms" className="section-pad bg-cream-light">
      <div className="shell">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="02 / Rooms & suites"
            title={
              <>
                Three ways
                <br />
                to <span className="italic text-gold-dark">stay.</span>
              </>
            }
          />
          <Reveal delay={0.16} className="max-w-sm lg:pb-2">
            <p className="text-sm leading-7 text-ink/60">
              Each room has its own mood — from a bold turquoise retreat to a
              suite with a separate lounge. Choose the pace that suits you.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rooms.map((room, index) => (
            <Reveal key={room.id} delay={index * 0.08} y={32}>
              <RoomCard
                room={room}
                index={index}
                onOpen={setActiveRoom}
                onReserve={reserveRoom}
              />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <div className="mt-8 flex flex-col justify-between gap-3 border-t border-ink/10 pt-5 text-[0.65rem] uppercase tracking-[0.14em] text-ink/40 sm:flex-row sm:items-center">
            <p>Rates are per night and subject to confirmation.</p>
            <a
              href="#reserve"
              className="transition-colors hover:text-gold-dark"
            >
              Check availability
            </a>
          </div>
        </Reveal>
      </div>

      <RoomDialog
        room={activeRoom}
        onClose={() => setActiveRoom(null)}
        onReserve={reserveRoom}
      />
    </section>
  )
}
