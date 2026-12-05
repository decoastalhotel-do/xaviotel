export const siteConfig = {
  name: "XAVI O' TEL",
  tagline: 'The New Home',
  description:
    "A calm, considered stay in Effurun, Delta State. Rooms, suites, a courtyard and a lounge at XAVI O' TEL.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  address: {
    street: 'Along Omimi Link Road',
    locality: 'Nigercat Junction, Effurun',
    region: 'Delta State',
    country: 'Nigeria',
    full: 'Along Omimi Link Road, Nigercat Junction, Effurun, Delta State, Nigeria',
  },
  phoneDisplay: '0810 694 9102',
  phoneRaw: '08106949102',
  phoneE164: '+2348106949102',
  whatsappNumber: '2348106949102',
  mapsQuery:
    'Along Omimi Link Road, Nigercat Junction, Effurun, Delta State, Nigeria',
  mapsEmbedUrl:
    'https://www.google.com/maps?q=Along%20Omimi%20Link%20Road%2C%20Nigercat%20Junction%2C%20Effurun%2C%20Delta%20State%2C%20Nigeria&output=embed',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Along%20Omimi%20Link%20Road%2C%20Nigercat%20Junction%2C%20Effurun%2C%20Delta%20State%2C%20Nigeria',
  socialLinks: [] as { label: string; href: string }[],
} as const

export const navLinks = [
  { label: 'Stay', href: '#stay' },
  { label: 'Rooms', href: '#rooms' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Location', href: '#location' },
] as const

export function whatsappUrl(message?: string) {
  const defaultMessage = `Hello ${siteConfig.name}, I'd like to enquire about a stay.`
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    message ?? defaultMessage,
  )}`
}
