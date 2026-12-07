'use client'

import { useRef, useState } from 'react'
import { Play } from 'lucide-react'

export function PromoFilm() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [started, setStarted] = useState(false)

  const play = () => {
    setStarted(true)
    void videoRef.current?.play()
  }

  return (
    <div className="mt-16 sm:mt-20">
      <div className="flex flex-col gap-4 border-t border-ink/10 pt-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="eyebrow text-gold-dark">The film</p>
          <h3 className="mt-3 font-serif text-3xl font-light tracking-[-0.02em] sm:text-4xl">
            A minute inside{' '}
            <span className="italic text-gold-dark">XAVI O&apos; TEL.</span>
          </h3>
        </div>
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.2em] text-ink/40">
          00:53 · Sound on
        </p>
      </div>

      <div className="image-frame group relative mt-8 aspect-video bg-ink">
        <video
          ref={videoRef}
          src="/video/Xavi_Hotel_Promo_v2_whatsapp.mp4"
          poster="/images/film-poster.webp"
          controls={started}
          playsInline
          preload="metadata"
          onPlay={() => setStarted(true)}
          className="h-full w-full object-cover"
        >
          Your browser does not support the video tag.
        </video>

        {!started && (
          <button
            type="button"
            onClick={play}
            aria-label="Play the XAVI O' TEL film"
            className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-ink/20 text-cream transition-colors duration-300 hover:bg-ink/30"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-cream/50 bg-ink/40 backdrop-blur-md transition duration-300 ease-out-expo group-hover:scale-105 group-hover:border-gold group-hover:bg-gold group-hover:text-ink sm:h-20 sm:w-20">
              <Play
                className="ml-0.5 h-6 w-6 fill-current sm:h-7 sm:w-7"
                aria-hidden="true"
              />
            </span>
            <span className="rounded-full bg-ink/55 px-4 py-2 text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-cream backdrop-blur-sm">
              Watch the film
            </span>
          </button>
        )}
      </div>

      <p className="mt-4 max-w-2xl text-xs leading-6 text-ink/45">
        A look at the rooms, courtyard and lounge — filmed on location at XAVI
        O&apos; TEL, Effurun.
      </p>
    </div>
  )
}
