# XAVI O' TEL — flagship single-page site

A responsive, editorial hotel website for **XAVI O' TEL** in Effurun, Delta State. Built with Next.js App Router, TypeScript, Tailwind CSS and Framer Motion. This is a client demo: enquiries are handed off to WhatsApp; there is no booking backend. A full booking page will follow after the client commits.

## Quick start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Production checks:

```bash
npm run lint      # tsc --noEmit
npm run build     # static export written to out/
```

The site is a static export (`output: 'export'`); no Node server is needed. To preview the export locally: `python -m http.server 3000 --directory out`.

`npm audit` currently reports zero vulnerabilities.

## Demo deployment (Cloudflare Workers static assets)

1. Push this folder to a GitHub repository. Raw source photos and duplicate root icons are ignored by Git; only build inputs are committed.
2. `wrangler.jsonc` declares the Worker name `xaviotel` and serves `./out` as static assets; no OpenNext/SSR is used.
3. In Cloudflare, create a Worker project connected to Git with root directory `/`, build command `npm run build`, deploy command `npx wrangler deploy`, and Node 22 (`.nvmrc`).
4. Set build-time environment variable `NEXT_PUBLIC_SITE_URL=https://<your-domain>` (or your custom domain). Without it, canonical URLs, sitemap, robots.txt, JSON-LD and social preview URLs point at `localhost`.
5. Deploy and check `/`, `/robots.txt` and `/sitemap.xml`.

Alternative (Cloudflare Pages): build command `npm run build`, build output directory `out`, deploy command empty.

## Configuration

Set the public site URL before deploying so metadata, canonical URLs, sitemap and JSON-LD point at the live domain:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example
```

If unset, `siteConfig.url` defaults to `http://localhost:3000`.

All hotel-level details live in `lib/site-config.ts`: name, tagline, address, phone numbers, WhatsApp number, map URLs, navigation links and social links. Room names, rates, descriptions, features and image keys live in `lib/rooms.ts`.

Contact details used here:

- Display phone: `0810 694 9102`
- E.164 phone: `+2348106949102`
- WhatsApp digits: `2348106949102`
- Address: Along Omimi Link Road, Nigercat Junction, Effurun, Delta State, Nigeria

The phone number was extracted from the supplied exterior image `Exterior/Glowing Gold Guesthouse Sign at Night.png`.

## Images

Optimized WebP assets are in `public/images/`. Every hotel image path is defined once in the typed manifest `lib/images.ts`, along with its category, alt text, caption, dimensions and blur placeholder. Use image **keys** from that manifest in rooms, hero and gallery code; do not hard-code hotel image paths in components.

`lib/images.ts` also exports `heroImages` (the slideshow order) and `galleryImages` (the filterable gallery order). `public/og.jpg` is the social preview image; favicons are in `public/`. The brand logo asset is at `public/images/brand/logo.webp`.

Source photos were supplied in `Executive/`, `Deluxe/`, `Suite/`, `Exterior/`, `Bar/` and `Reception hallway/`. The original folders remain for reference; the site only serves the optimized WebP files.

## Content map

- `app/page.tsx` — page composition and `Hotel` JSON-LD.
- `app/layout.tsx` — fonts, metadata, icons, booking context, header/footer.
- `components/sections/` — hero, intro, rooms, facilities, gallery, testimonials, booking and location.
- `components/room-dialog.tsx` — room detail modal with image gallery.
- `components/booking-form.tsx` — dates, room, guests, validation, estimate and WhatsApp handoff.
- `components/site-header.tsx` / `site-footer.tsx` — navigation and contact footer.
- `lib/motion.ts`, `components/ui/reveal.tsx` — shared reveal animations with reduced-motion support.

## Booking behaviour

The booking form validates name, dates and guest count, calculates nights and an estimated total from the selected room rate, then opens WhatsApp with a prefilled message. No payment, reservation or availability check is performed. Rates shown are estimates and are confirmed by the hotel.

## Assumptions and placeholders

- **Site URL:** local by default; set `NEXT_PUBLIC_SITE_URL` in production.
- **Check-in / check-out times:** not provided; the UI says these are confirmed directly when the stay is arranged.
- **Social links:** `socialLinks` is intentionally empty pending handles/URLs.
- **Testimonials:** illustrative sample guest notes, labelled as such in the UI.
- **Amenities:** limited to what the supplied photos support — lounge/bar, courtyard, billiards, gated compound, reception, air conditioning, flat-screen TV and a suite mini fridge. Do not add WiFi, restaurant, pool, gym or 24-hour service claims without confirmation.
- **Room rates and features:** taken from the brief; confirm before launch.
- **Map:** embedded from a text query. For precise positioning, replace `mapsEmbedUrl` and `mapsDirectionsUrl` with a Google Place ID or coordinates. A text fallback is rendered behind the iframe.

## Verification performed

- `npm run lint` passes.
- `npm run build` produces a static export in `out/` with `index.html`, `404.html`, `robots.txt` and `sitemap.xml`.
- Production server smoke-tested with desktop and mobile screenshots.
- Room dialog, gallery lightbox, booking estimate, validation and WhatsApp URL were exercised in a browser.
- No browser console errors or broken image URLs were observed.
