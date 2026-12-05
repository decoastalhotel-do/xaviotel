'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { ArrowUpRight, CalendarDays, Check, ChevronDown } from 'lucide-react'
import { useBooking } from '@/lib/booking-context'
import { getRoom, roomOptions, type RoomId } from '@/lib/rooms'
import { siteConfig, whatsappUrl } from '@/lib/site-config'
import {
  addDays,
  formatNaira,
  formatShortDate,
  nightsBetween,
  toDateInputValue,
} from '@/lib/utils'

type Errors = Partial<
  Record<'name' | 'checkIn' | 'checkOut' | 'guests', string>
>

export function BookingForm() {
  const { selectedRoom, selectRoom } = useBooking()
  const [name, setName] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [room, setRoom] = useState<RoomId>(selectedRoom)
  const [guests, setGuests] = useState('2')
  const [today, setToday] = useState('')
  const [errors, setErrors] = useState<Errors>({})
  const [preparedUrl, setPreparedUrl] = useState('')

  useEffect(() => {
    setToday(toDateInputValue(new Date()))
  }, [])

  useEffect(() => {
    setRoom(selectedRoom)
    setPreparedUrl('')
  }, [selectedRoom])

  const nights = nightsBetween(checkIn, checkOut)
  const activeRoom = getRoom(room)
  const total = activeRoom.price * nights
  const checkOutMin = checkIn ? addDays(checkIn, 1) : today

  const onRoomChange = (value: RoomId) => {
    setRoom(value)
    selectRoom(value)
    setPreparedUrl('')
  }

  const onCheckInChange = (value: string) => {
    setCheckIn(value)
    setPreparedUrl('')
    setErrors((current) => ({ ...current, checkIn: undefined, checkOut: undefined }))
    if (checkOut && value && checkOut <= value) {
      setCheckOut(addDays(value, 1))
    }
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextErrors: Errors = {}
    const guestCount = Number(guests)

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.'
    }
    if (!checkIn) {
      nextErrors.checkIn = 'Choose an arrival date.'
    } else if (today && checkIn < today) {
      nextErrors.checkIn = 'Arrival cannot be in the past.'
    }
    if (!checkOut) {
      nextErrors.checkOut = 'Choose a departure date.'
    } else if (nights < 1) {
      nextErrors.checkOut = 'Departure must be after arrival.'
    }
    if (!guestCount || guestCount < 1) {
      nextErrors.guests = 'Choose at least one guest.'
    }

    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    const message = [
      `Hello ${siteConfig.name}, I'd like to reserve a stay.`,
      '',
      `Name: ${name.trim()}`,
      `Room: ${activeRoom.name}`,
      `Check-in: ${formatShortDate(checkIn)}`,
      `Check-out: ${formatShortDate(checkOut)}`,
      `Guests: ${guestCount}`,
      `Nights: ${nights}`,
      `Rate: ${formatNaira(activeRoom.price)} / night`,
      `Estimated total: ${formatNaira(total)}`,
      '',
      'Please confirm availability. Thank you.',
    ].join('\n')

    const url = whatsappUrl(message)
    setPreparedUrl(url)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative border border-cream/10 bg-cream p-6 text-ink shadow-2xl sm:p-9"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gold" aria-hidden="true" />

      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="eyebrow text-gold-dark">Booking enquiry</p>
          <h3 className="mt-2 font-serif text-3xl font-light tracking-[-0.02em]">
            Tell us about your stay.
          </h3>
        </div>
        <CalendarDays
          className="mt-1 h-5 w-5 shrink-0 text-gold-dark"
          strokeWidth={1.4}
          aria-hidden="true"
        />
      </div>

      <div className="mt-8 space-y-6">
        <div>
          <label htmlFor="booking-name" className="field-label">
            Full name
          </label>
          <input
            id="booking-name"
            name="name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => {
              setName(event.target.value)
              setPreparedUrl('')
              setErrors((current) => ({ ...current, name: undefined }))
            }}
            placeholder="Your name"
            className="field"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'booking-name-error' : undefined}
          />
          {errors.name ? (
            <p id="booking-name-error" className="mt-1.5 text-[0.65rem] text-rust">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="booking-check-in" className="field-label">
              Check-in
            </label>
            <input
              id="booking-check-in"
              name="checkIn"
              type="date"
              min={today || undefined}
              value={checkIn}
              onChange={(event) => onCheckInChange(event.target.value)}
              className="field"
              aria-invalid={Boolean(errors.checkIn)}
              aria-describedby={
                errors.checkIn ? 'booking-check-in-error' : undefined
              }
            />
            {errors.checkIn ? (
              <p
                id="booking-check-in-error"
                className="mt-1.5 text-[0.65rem] text-rust"
              >
                {errors.checkIn}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="booking-check-out" className="field-label">
              Check-out
            </label>
            <input
              id="booking-check-out"
              name="checkOut"
              type="date"
              min={checkOutMin || undefined}
              value={checkOut}
              onChange={(event) => {
                setCheckOut(event.target.value)
                setPreparedUrl('')
                setErrors((current) => ({ ...current, checkOut: undefined }))
              }}
              className="field"
              aria-invalid={Boolean(errors.checkOut)}
              aria-describedby={
                errors.checkOut ? 'booking-check-out-error' : undefined
              }
            />
            {errors.checkOut ? (
              <p
                id="booking-check-out-error"
                className="mt-1.5 text-[0.65rem] text-rust"
              >
                {errors.checkOut}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <label htmlFor="booking-room" className="field-label">
              Room
            </label>
            <div className="relative">
              <select
                id="booking-room"
                name="room"
                value={room}
                onChange={(event) => onRoomChange(event.target.value as RoomId)}
                className="field appearance-none pr-8"
              >
                {roomOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label} — {formatNaira(option.price)}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-1 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40"
                aria-hidden="true"
              />
            </div>
          </div>

          <div>
            <label htmlFor="booking-guests" className="field-label">
              Guests
            </label>
            <div className="relative">
              <select
                id="booking-guests"
                name="guests"
                value={guests}
                onChange={(event) => {
                  setGuests(event.target.value)
                  setPreparedUrl('')
                  setErrors((current) => ({ ...current, guests: undefined }))
                }}
                className="field appearance-none pr-8"
                aria-invalid={Boolean(errors.guests)}
                aria-describedby={
                  errors.guests ? 'booking-guests-error' : undefined
                }
              >
                {[1, 2, 3, 4].map((count) => (
                  <option key={count} value={count}>
                    {count} {count === 1 ? 'guest' : 'guests'}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-1 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40"
                aria-hidden="true"
              />
            </div>
            {errors.guests ? (
              <p
                id="booking-guests-error"
                className="mt-1.5 text-[0.65rem] text-rust"
              >
                {errors.guests}
              </p>
            ) : null}
          </div>
        </div>
      </div>

      <div className="mt-7 bg-ink px-5 py-4 text-cream">
        {nights > 0 ? (
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-cream/45">
                {nights} {nights === 1 ? 'night' : 'nights'} · {activeRoom.name}
              </p>
              <p className="mt-1 text-xs text-cream/65">
                {formatNaira(activeRoom.price)} per night
              </p>
            </div>
            <div className="text-right">
              <p className="text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-gold">
                Estimate
              </p>
              <p className="mt-1 font-serif text-2xl text-cream">
                {formatNaira(total)}
              </p>
            </div>
          </div>
        ) : (
          <p className="text-xs text-cream/55">
            Choose your dates to see an estimated total.
          </p>
        )}
      </div>

      <button type="submit" className="btn-gold mt-6 w-full">
        Send enquiry on WhatsApp
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      </button>

      <p className="mt-4 text-center text-[0.62rem] leading-5 text-ink/40">
        This opens WhatsApp with your details. No payment is taken here.
      </p>

      <div aria-live="polite">
        {preparedUrl ? (
          <div className="mt-4 border border-gold/30 bg-gold/10 p-4 text-xs leading-5 text-ink/70">
            <p className="flex items-center gap-2 font-semibold text-ink">
              <Check className="h-4 w-4 text-gold-dark" aria-hidden="true" />
              Your enquiry is ready.
            </p>
            <p className="mt-1">
              If WhatsApp did not open,{' '}
              <a
                href={preparedUrl}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-gold-dark underline underline-offset-2"
              >
                open it here
              </a>
              .
            </p>
          </div>
        ) : null}
      </div>
    </form>
  )
}
