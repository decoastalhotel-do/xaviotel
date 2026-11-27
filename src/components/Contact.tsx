import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2, Clock3, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from 'react'
import SectionHeading from './SectionHeading'
import { WHATSAPP_PLACEHOLDER } from '../data'

type FormState = {
  name: string
  phone: string
  checkIn: string
  checkOut: string
  roomType: string
  message: string
}

type Errors = Partial<Record<keyof FormState, string>>

type FieldProps = {
  label: string
  error?: string
  children: ReactNode
}

const INPUT_CLASS =
  'w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-gold focus:outline-none focus:ring-2 focus:ring-gold/30'

const EMPTY_FORM: FormState = {
  name: '',
  phone: '',
  checkIn: '',
  checkOut: '',
  roomType: '',
  message: '',
}

function Field({ label, error, children }: FieldProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-ink/75">{label}</span>
      {children}
      {error && <span className="mt-1.5 block text-xs text-red-700">{error}</span>}
    </label>
  )
}

export default function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle')
  const today = useMemo(() => new Date().toISOString().slice(0, 10), [])

  const update = (field: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const next: Errors = {}
    if (form.name.trim().length < 2) next.name = 'Please enter your name.'
    if (!/^[+\d][\d\s()-]{7,}$/.test(form.phone.trim())) next.phone = 'Please enter a valid phone number.'
    if (!form.checkIn) next.checkIn = 'Please choose a check-in date.'
    if (!form.checkOut) next.checkOut = 'Please choose a check-out date.'
    if (form.checkIn && form.checkOut && new Date(form.checkOut) <= new Date(form.checkIn)) {
      next.checkOut = 'Check-out must be after check-in.'
    }
    if (!form.roomType) next.roomType = 'Please choose a room type.'
    setErrors(next)
    if (Object.keys(next).length > 0) return

    // Demo only: replace this log with a POST to your booking endpoint,
    // or redirect to wa.me/<number>?text=<encoded enquiry> for WhatsApp delivery.
    console.info('Xavi Hotel booking enquiry (demo only):', form)
    setStatus('sending')
  }

  useEffect(() => {
    if (status !== 'sending') return
    const timer = window.setTimeout(() => setStatus('success'), 800)
    return () => window.clearTimeout(timer)
  }, [status])

  return (
    <section id="contact" className="section-y bg-sand">
      <div className="container-xavi">
        <SectionHeading
          eyebrow="Location & Contact"
          title="Find us, talk to us, book with us."
          description="Omimi-Nigercat Link Road, Ekpan, Warri, Delta State, Nigeria."
          tone="light"
          align="center"
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-6">
            <div id="location" className="h-[320px] scroll-mt-24 overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-card sm:h-[400px]">
              <iframe
                title="Map of Omimi-Nigercat Link Road, Ekpan, Warri"
                src="https://www.google.com/maps?q=Omimi-Nigercat%20Link%20Road%2C%20Ekpan%2C%20Warri&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full w-full"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-ink/10 bg-white p-5 shadow-card">
                <MapPin size={20} className="text-gold-dark" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold text-ink">Address</p>
                <p className="mt-1 text-sm leading-relaxed text-ink/65">
                  Omimi-Nigercat Link Road, Ekpan, Warri, Delta State, Nigeria.
                </p>
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=Omimi-Nigercat+Link+Road,+Ekpan,+Warri"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-gold-dark hover:text-ink"
                >
                  Get directions <ArrowUpRight size={14} />
                </a>
              </div>
              <div className="rounded-2xl border border-ink/10 bg-white p-5 shadow-card">
                <Clock3 size={20} className="text-gold-dark" aria-hidden="true" />
                <p className="mt-3 text-sm font-semibold text-ink">Front desk</p>
                <p className="mt-1 text-sm leading-relaxed text-ink/65">
                  Check-in from 12:00 PM · Check-out by 11:59 AM
                </p>
                <p className="mt-3 text-xs text-ink/45">On-site security, day and night.</p>
              </div>
            </div>

            <div className="space-y-3 rounded-2xl border border-ink/10 bg-white p-5 shadow-card sm:p-6">
              <a
                href="tel:+234XXXXXXXXXX"
                className="flex items-center gap-3 text-sm text-ink/75 transition-colors hover:text-gold-dark"
              >
                <Phone size={18} className="shrink-0 text-gold-dark" aria-hidden="true" />
                +234 XXX XXX XXXX <span className="text-xs text-ink/40">(placeholder)</span>
              </a>
              <a
                href={WHATSAPP_PLACEHOLDER}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-ink/75 transition-colors hover:text-gold-dark"
              >
                <MessageCircle size={18} className="shrink-0 text-gold-dark" aria-hidden="true" />
                WhatsApp us <span className="text-xs text-ink/40">(placeholder number)</span>
              </a>
              <a
                href="mailto:info@xavihotel.com"
                className="flex items-center gap-3 text-sm text-ink/75 transition-colors hover:text-gold-dark"
              >
                <Mail size={18} className="shrink-0 text-gold-dark" aria-hidden="true" />
                info@xavihotel.com <span className="text-xs text-ink/40">(placeholder)</span>
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-ink/10 bg-white p-6 shadow-card sm:p-9">
            <h3 className="font-serif text-2xl text-ink sm:text-3xl">Booking enquiry</h3>
            <p className="mt-2 text-sm text-ink/60">
              Tell us your dates and room type and we&apos;ll get back to you.
            </p>

            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.45 }}
                  className="mt-8 flex min-h-[360px] flex-col items-center justify-center rounded-2xl bg-cream px-6 text-center"
                  role="status"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.1 }}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-gold/20 text-gold-dark"
                  >
                    <CheckCircle2 size={34} aria-hidden="true" />
                  </motion.span>
                  <h4 className="mt-5 font-serif text-2xl text-ink">Enquiry noted!</h4>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink/65">
                    Thanks, {form.name.split(' ')[0]}. This is a demo — nothing was actually sent,
                    but your details were captured in the browser.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(EMPTY_FORM)
                      setStatus('idle')
                    }}
                    className="btn-outline-dark mt-7"
                  >
                    Send another enquiry
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="mt-7 space-y-5"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="Full name" error={errors.name}>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(event) => update('name', event.target.value)}
                        placeholder="Your name"
                        autoComplete="name"
                        className={INPUT_CLASS}
                      />
                    </Field>
                    <Field label="Phone number" error={errors.phone}>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(event) => update('phone', event.target.value)}
                        placeholder="+234 ..."
                        autoComplete="tel"
                        className={INPUT_CLASS}
                      />
                    </Field>
                    <Field label="Check-in" error={errors.checkIn}>
                      <input
                        type="date"
                        min={today}
                        value={form.checkIn}
                        onChange={(event) => update('checkIn', event.target.value)}
                        className={INPUT_CLASS}
                      />
                    </Field>
                    <Field label="Check-out" error={errors.checkOut}>
                      <input
                        type="date"
                        min={form.checkIn || today}
                        value={form.checkOut}
                        onChange={(event) => update('checkOut', event.target.value)}
                        className={INPUT_CLASS}
                      />
                    </Field>
                  </div>

                  <Field label="Room type" error={errors.roomType}>
                    <select
                      value={form.roomType}
                      onChange={(event) => update('roomType', event.target.value)}
                      className={INPUT_CLASS}
                    >
                      <option value="">Select a room</option>
                      <option value="Deluxe">Deluxe</option>
                      <option value="Super Deluxe">Super Deluxe</option>
                    </select>
                  </Field>

                  <Field label="Message (optional)">
                    <textarea
                      value={form.message}
                      onChange={(event) => update('message', event.target.value)}
                      placeholder="Anything else we should know?"
                      rows={3}
                      className={`${INPUT_CLASS} resize-none`}
                    />
                  </Field>

                  <button type="submit" disabled={status === 'sending'} className="btn-gold w-full py-3.5 disabled:opacity-60">
                    {status === 'sending' ? 'Sending...' : 'Send Enquiry'}
                    <ArrowUpRight size={16} />
                  </button>
                  <p className="text-center text-xs text-ink/45">
                    Demo form — no data leaves this page.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
