import { motion } from 'framer-motion'
import { Ban, Clock3, CreditCard, LogOut, Users, Wind, type LucideIcon } from 'lucide-react'
import SectionHeading from './SectionHeading'
import { POLICIES } from '../data'

const ICONS: Record<string, LucideIcon> = {
  clock: Clock3,
  logout: LogOut,
  users: Users,
  ban: Ban,
  wind: Wind,
  card: CreditCard,
}

export default function Policies() {
  return (
    <section id="policies" className="section-y bg-cream">
      <div className="container-xavi">
        <SectionHeading
          eyebrow="Policies & Info"
          title="The details, made simple."
          description="A few things to know before you check in."
          tone="light"
          align="center"
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {POLICIES.map((policy, index) => {
            const Icon = ICONS[policy.icon]
            return (
              <motion.div
                key={policy.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
                className="rounded-2xl border border-ink/10 bg-white p-6 shadow-card transition-shadow duration-300 hover:shadow-glow sm:p-7"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/15 text-gold-dark">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-serif text-xl text-ink">{policy.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{policy.detail}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
