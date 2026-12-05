import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/components/ui/reveal'

type SectionHeadingProps = {
  eyebrow: string
  title: ReactNode
  copy?: ReactNode
  align?: 'left' | 'center'
  theme?: 'light' | 'dark'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  copy,
  align = 'left',
  theme = 'light',
  className,
}: SectionHeadingProps) {
  const isDark = theme === 'dark'

  return (
    <div
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      <Reveal>
        <div
          className={cn(
            'eyebrow flex items-center gap-3',
            align === 'center' && 'justify-center',
            isDark ? 'text-gold-light' : 'text-gold-dark',
          )}
        >
          <span className="h-px w-8 bg-current opacity-60" aria-hidden="true" />
          {eyebrow}
        </div>
      </Reveal>
      <Reveal delay={0.08}>
        <h2
          className={cn(
            'mt-5 text-[2.65rem] font-light leading-[0.98] tracking-[-0.03em] sm:text-6xl lg:text-[4.5rem]',
            isDark ? 'text-cream' : 'text-ink',
          )}
        >
          {title}
        </h2>
      </Reveal>
      {copy ? (
        <Reveal delay={0.16}>
          <div
            className={cn(
              'mt-6 max-w-xl text-sm leading-7 sm:text-base',
              align === 'center' && 'mx-auto',
              isDark ? 'text-cream/65' : 'text-ink/65',
            )}
          >
            {copy}
          </div>
        </Reveal>
      ) : null}
    </div>
  )
}
