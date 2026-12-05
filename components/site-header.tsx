'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { navLinks, siteConfig, whatsappUrl } from '@/lib/site-config'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((section): section is HTMLElement => Boolean(section))

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`)
          }
        })
      },
      { rootMargin: '-30% 0px -60% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!menuOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-[70] transition-colors duration-500',
        scrolled || menuOpen
          ? 'border-b border-cream/10 bg-ink/95 backdrop-blur-xl'
          : 'bg-gradient-to-b from-ink/80 via-ink/35 to-transparent',
      )}
    >
      <div className="shell flex h-20 items-center justify-between gap-6 lg:h-24">
        <Link
          href="#top"
          className="group relative z-10 flex items-center gap-3"
          aria-label="XAVI O' TEL home"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/logo.png"
            alt=""
            width={1024}
            height={1536}
            priority
            className="h-11 w-auto opacity-95 transition-opacity duration-300 group-hover:opacity-100"
          />
          <span className="flex flex-col leading-none">
            <span className="font-serif text-[1.05rem] tracking-[0.14em] text-cream sm:text-xl">
              XAVI O&apos; TEL
            </span>
            <span className="mt-1.5 text-[0.48rem] font-semibold uppercase tracking-[0.4em] text-gold">
              Effurun
            </span>
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 lg:flex"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                'relative py-2 text-[0.63rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-300',
                active === link.href
                  ? 'text-gold'
                  : 'text-cream/65 hover:text-cream',
              )}
            >
              {link.label}
              <span
                className={cn(
                  'absolute -bottom-0.5 left-0 h-px bg-gold transition-all duration-300',
                  active === link.href ? 'w-full' : 'w-0',
                )}
                aria-hidden="true"
              />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#reserve"
            className="hidden items-center gap-2 rounded-full bg-gold px-5 py-3 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:bg-gold-light sm:inline-flex"
          >
            Reserve
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-cream/20 text-cream transition-colors duration-300 hover:border-gold hover:text-gold lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            ref={menuRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="fixed inset-0 z-[65] bg-ink pt-24 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="shell flex h-[calc(100%-6rem)] flex-col overflow-y-auto pb-10">
              <nav
                aria-label="Mobile navigation"
                className="flex flex-col border-t border-cream/10"
              >
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-center justify-between border-b border-cream/10 py-4 text-cream"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.05 + index * 0.06,
                    }}
                  >
                    <span className="font-serif text-4xl font-light">
                      {link.label}
                    </span>
                    <span className="text-[0.6rem] font-semibold tracking-[0.25em] text-gold/70">
                      0{index + 1}
                    </span>
                  </motion.a>
                ))}
              </nav>

              <div className="mt-auto pt-12">
                <p className="eyebrow text-gold">Direct contact</p>
                <a
                  href={`tel:${siteConfig.phoneE164}`}
                  className="mt-3 flex items-center gap-3 font-serif text-2xl text-cream"
                >
                  <Phone className="h-4 w-4 text-gold" aria-hidden="true" />
                  {siteConfig.phoneDisplay}
                </a>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 flex items-center gap-3 text-sm text-cream/65"
                >
                  <MessageCircle className="h-4 w-4 text-gold" aria-hidden="true" />
                  Message us on WhatsApp
                </a>
                <a
                  href="#reserve"
                  onClick={() => setMenuOpen(false)}
                  className="btn-gold mt-8 w-full"
                >
                  Reserve a stay
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
