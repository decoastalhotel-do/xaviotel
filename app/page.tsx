import { siteConfig } from '@/lib/site-config'
import { rooms } from '@/lib/rooms'
import { Hero } from '@/components/sections/hero'
import { Marquee } from '@/components/sections/marquee'
import { Intro } from '@/components/sections/intro'
import { Rooms } from '@/components/sections/rooms'
import { Amenities } from '@/components/sections/amenities'
import { Gallery } from '@/components/sections/gallery'
import { Testimonials } from '@/components/sections/testimonials'
import { Booking } from '@/components/sections/booking'
import { Location } from '@/components/sections/location'

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Hotel',
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  image: [
    `${siteConfig.url}/og.jpg`,
    `${siteConfig.url}/images/exterior/courtyard.webp`,
  ],
  telephone: siteConfig.phoneE164,
  priceRange: '₦₦',
  address: {
    '@type': 'PostalAddress',
    streetAddress: siteConfig.address.street,
    addressLocality: 'Effurun',
    addressRegion: 'Delta State',
    addressCountry: 'NG',
  },
  hasMap: siteConfig.mapsDirectionsUrl,
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: 'Lounge and bar', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Courtyard', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Billiards', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Gated compound', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Reception', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Air conditioning', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'Flat-screen television', value: true },
  ],
  makesOffer: rooms.map((room) => ({
    '@type': 'Offer',
    name: `${room.name} room`,
    priceCurrency: 'NGN',
    price: room.price,
    description: room.description,
  })),
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Hero />
      <Marquee />
      <Intro />
      <Rooms />
      <Amenities />
      <Gallery />
      <Testimonials />
      <Booking />
      <Location />
    </>
  )
}
