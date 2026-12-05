import type { ImageKey } from '@/lib/images'

export type RoomId = 'executive' | 'deluxe' | 'suite'

export type Room = {
  id: RoomId
  name: string
  price: number
  tagline: string
  description: string
  images: ImageKey[]
  features: string[]
}

export const rooms: Room[] = [
  {
    id: 'executive',
    name: 'Executive',
    price: 25_000,
    tagline: 'A considered retreat',
    description:
      'A calm, considered room with a bold turquoise note, crisp linens and the essentials close at hand.',
    images: ['executiveBlue', 'executiveTurquoise', 'executivePurple'],
    features: [
      'Double bed',
      'Air conditioning',
      'Flat-screen TV',
      'Private room',
    ],
  },
  {
    id: 'deluxe',
    name: 'Deluxe',
    price: 30_000,
    tagline: 'Texture and breathing room',
    description:
      'Deep charcoal, warm timber and a leather headboard — a little more texture, a little more space to exhale.',
    images: [
      'deluxeWarmWood',
      'deluxeLeather',
      'deluxeSmartTv',
      'deluxeBlackGold',
    ],
    features: [
      'Double bed',
      'Air conditioning',
      'Flat-screen TV',
      'Warm timber detailing',
    ],
  },
  {
    id: 'suite',
    name: 'Suite',
    price: 40_000,
    tagline: 'Room to settle in',
    description:
      'A bedroom and a separate lounge, with plush seating, a mini fridge and room to settle in for longer.',
    images: [
      'suiteAqua',
      'suiteLounge',
      'suitePlush',
      'suiteFridge',
      'suiteTvFridge',
    ],
    features: [
      'Separate living area',
      'Plush lounge seating',
      'Flat-screen TV',
      'Mini fridge',
    ],
  },
]

export const roomOptions = rooms.map((room) => ({
  value: room.id,
  label: room.name,
  price: room.price,
}))

export function getRoom(id: RoomId) {
  return rooms.find((room) => room.id === id) ?? rooms[0]
}
