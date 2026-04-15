import { cn } from '@/lib/utils'

interface SectionHeadingProps {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
  dark?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  dark = false,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'mb-12 md:mb-16',
        align === 'center' && 'mx-auto max-w-2xl text-center'
      )}
    >
      {eyebrow && (
        <p className="mb-3 font-body text-sm font-semibold uppercase tracking-widest text-gold-500">
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          'mb-4 font-heading text-3xl font-bold leading-tight md:text-4xl',
          dark ? 'text-white' : 'text-slate-950'
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'font-body text-lg leading-relaxed',
            dark ? 'text-navy-300' : 'text-slate-600'
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
