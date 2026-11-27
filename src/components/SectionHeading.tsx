import { motion, useReducedMotion, type Variants } from 'framer-motion'

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  tone?: 'light' | 'dark'
  align?: 'left' | 'center'
  className?: string
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  tone = 'dark',
  align = 'left',
  className = '',
}: SectionHeadingProps) {
  const reduce = useReducedMotion()

  const hidden = reduce
    ? { opacity: 1 }
    : { opacity: 0, y: 26, filter: 'blur(10px)' }
  const visible = {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }

  const container: Variants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } },
  }
  const item: Variants = { hidden, visible }

  const eyebrowColor = tone === 'dark' ? 'text-gold' : 'text-gold-dark'
  const titleColor = tone === 'dark' ? 'text-cream' : 'text-ink'
  const bodyColor = tone === 'dark' ? 'text-cream/70' : 'text-ink/70'

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      className={`${align === 'center' ? 'text-center' : 'text-left'} ${className}`}
    >
      {eyebrow && (
        <motion.p variants={item} className={`eyebrow mb-4 ${eyebrowColor}`}>
          {eyebrow}
        </motion.p>
      )}
      <motion.h2
        variants={item}
        className={`font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl ${titleColor}`}
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          variants={item}
          className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg ${bodyColor} ${
            align === 'center' ? 'mx-auto' : ''
          }`}
        >
          {description}
        </motion.p>
      )}
    </motion.div>
  )
}
