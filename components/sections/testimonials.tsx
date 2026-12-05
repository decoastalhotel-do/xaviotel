import { Quote } from 'lucide-react'
import { Reveal } from '@/components/ui/reveal'
import { SectionHeading } from '@/components/section-heading'

const testimonials = [
  {
    quote:
      'The courtyard is the kind of place you linger in longer than planned. Calm, warm and beautifully lit.',
    name: 'Weekend guest',
    detail: 'Lagos',
  },
  {
    quote:
      'Our suite had space to spread out, and the lounge downstairs made the evening easy.',
    name: 'Suite guest',
    detail: 'Abuja',
  },
  {
    quote:
      'A quiet, considered stay — the details feel thought through, from arrival to check-out.',
    name: 'Returning guest',
    detail: 'Warri',
  },
]

export function Testimonials() {
  return (
    <section className="section-pad bg-sand">
      <div className="shell">
        <SectionHeading
          align="center"
          eyebrow="05 / Guest notes"
          title={
            <>
              A stay that{' '}
              <span className="italic text-gold-dark">lingers.</span>
            </>
          }
          copy="Illustrative guest impressions for this demo — a sense of the stay we want every guest to have."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 0.09} y={30}>
              <figure className="flex h-full flex-col border border-ink/10 bg-cream/75 p-7 sm:p-8">
                <Quote
                  className="h-6 w-6 text-gold-dark"
                  strokeWidth={1.2}
                  aria-hidden="true"
                />
                <blockquote className="mt-7 flex-1 font-serif text-[1.6rem] font-light leading-[1.25] tracking-[-0.01em] text-ink/85">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-8 border-t border-ink/10 pt-4">
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ink/65">
                    {testimonial.name}
                  </p>
                  <p className="mt-1 text-[0.55rem] uppercase tracking-[0.18em] text-ink/35">
                    {testimonial.detail} · Sample note
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
