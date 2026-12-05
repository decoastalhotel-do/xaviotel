'use client'

import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { RoomId } from '@/lib/rooms'

type BookingContextValue = {
  selectedRoom: RoomId
  selectRoom: (room: RoomId) => void
}

const BookingContext = createContext<BookingContextValue | null>(null)

export function BookingProvider({ children }: { children: ReactNode }) {
  const [selectedRoom, setSelectedRoom] = useState<RoomId>('deluxe')

  const value = useMemo(
    () => ({ selectedRoom, selectRoom: setSelectedRoom }),
    [selectedRoom],
  )

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  )
}

export function useBooking() {
  const context = useContext(BookingContext)
  if (!context) {
    throw new Error('useBooking must be used within BookingProvider')
  }
  return context
}
