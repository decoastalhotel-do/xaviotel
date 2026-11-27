import { AnimatePresence, motion, useReducedMotion, useScroll, type Variants } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NAV_LINKS } from '../data'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()

  useEffect(() => scrollY.on('change', (value) => setScrolled(value > 40)), [scrollY])

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.querySelector(link.href)).filter(
      (node): node is Element => node !== null,
    )
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setOpen(false)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [open])

  const menuContainer: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
  }
  const menuItem: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0.01 : 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
    },
  }

  const solid = scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
        solid ? 'border-white/10 bg-ink/85 shadow-soft backdrop-blur-xl' : 'border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="relative z-50 mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        <a
          href="#top"
          onClick={() => setOpen(false)}
          className="font-serif text-xl tracking-wide text-cream sm:text-2xl"
          aria-label="Xavi Hotel, back to top"
        >
          XAVI <span className="text-gold">HOTEL</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative text-sm font-medium transition-colors ${
                active === link.href ? 'text-gold' : 'text-cream/75 hover:text-cream'
              }`}
            >
              {link.label}
              {active === link.href && (
                <motion.span
                  layoutId="nav-active"
                  className="absolute -bottom-1.5 left-0 h-px w-full bg-gold"
                />
              )}
            </a>
          ))}
          <a href="#contact" className="btn-gold px-5 py-2.5">
            Book Now <ArrowUpRight size={15} />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="rounded-full border border-white/20 p-2.5 text-cream transition-colors hover:border-gold hover:text-gold md:hidden"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 bg-ink/98 backdrop-blur-2xl md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0.01 : 0.3 }}
          >
            <motion.nav
              aria-label="Mobile navigation"
              variants={menuContainer}
              initial="hidden"
              animate="visible"
              className="flex h-full flex-col justify-center gap-2 px-7 pt-16"
            >
              {NAV_LINKS.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  variants={menuItem}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 border-b border-white/10 py-3 font-serif text-4xl text-cream"
                >
                  <span className="text-sm text-gold">0{index + 1}</span>
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                variants={menuItem}
                href="#contact"
                onClick={() => setOpen(false)}
                className="btn-gold mt-8 w-full py-4 text-base"
              >
                Book Now <ArrowUpRight size={17} />
              </motion.a>
              <motion.p variants={menuItem} className="mt-8 text-sm text-cream/50">
                Ekpan · Warri · Delta State
              </motion.p>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
