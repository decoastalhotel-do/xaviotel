export type Photo = {
  src: string
  alt: string
  caption: string
}

export const PHOTOS = {
  exterior: {
    src: '/images/xavi-exterior-lounge.jpg',
    alt: 'Xavi Hotel exterior at night with the outdoor lounge and graffiti wall',
    caption: 'Lounge & graffiti wall',
  },
  parking: {
    src: '/images/xavi-parking.jpg',
    alt: 'Xavi Hotel at night with secure parking and arched rooms lit purple',
    caption: 'Parking & arched rooms',
  },
  karaoke: {
    src: '/images/xavi-karaoke-lounge.jpg',
    alt: 'Outdoor karaoke lounge with a DJ setup, speakers and seated guests',
    caption: 'Outdoor karaoke lounge',
  },
  barIndoor: {
    src: '/images/xavi-bar-indoor.jpg',
    alt: 'Indoor lounge at Xavi Hotel with a bar counter and sofas',
    caption: 'Indoor bar & sofas',
  },
  barStools: {
    src: '/images/xavi-bar-stools.jpg',
    alt: 'Bar counter with stools and a television at Xavi Hotel',
    caption: 'Bar stools & TV',
  },
  room: {
    src: '/images/xavi-room.jpg',
    alt: 'Deluxe room at Xavi Hotel with a bed, desk, air conditioner and chair',
    caption: 'Deluxe room',
  },
} satisfies Record<string, Photo>

export const GALLERY_PHOTOS: Photo[] = [
  PHOTOS.exterior,
  PHOTOS.parking,
  PHOTOS.karaoke,
  PHOTOS.barIndoor,
  PHOTOS.barStools,
  PHOTOS.room,
]

export const NAV_LINKS = [
  { label: 'Rooms', href: '#rooms' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Location', href: '#location' },
  { label: 'Contact', href: '#contact' },
]

export const ROOM_FEATURES = [
  'Air conditioning',
  'Refrigerator',
  'DStv',
  'Reading desk',
  'Wardrobe',
  'Bedside intercom',
]

export const AMENITIES = [
  { label: 'In-house Bar', icon: 'wine' },
  { label: 'Restaurant', icon: 'utensils' },
  { label: 'Outdoor Karaoke Lounge', icon: 'mic' },
  { label: 'Standby Diesel Generators', icon: 'zap' },
  { label: 'On-site Security', icon: 'shield' },
  { label: 'Secure Parking Space', icon: 'car' },
  { label: 'Air-conditioned Rooms', icon: 'snow' },
  { label: 'DStv in Every Room', icon: 'tv' },
] as const

export const POLICIES = [
  { title: 'Check-in', detail: '12:00 PM', icon: 'clock' },
  { title: 'Check-out', detail: '11:59 AM', icon: 'logout' },
  {
    title: 'Occupancy',
    detail: 'Up to 2 adults per room; up to 2 children with prior notice',
    icon: 'users',
  },
  { title: 'Pets', detail: 'Not allowed', icon: 'ban' },
  { title: 'Smoking', detail: 'Only in the open outdoor lounge', icon: 'wind' },
  { title: 'Payment', detail: 'Cash and card accepted', icon: 'card' },
] as const

export const WHATSAPP_PLACEHOLDER = 'https://wa.me/234XXXXXXXXXX'
