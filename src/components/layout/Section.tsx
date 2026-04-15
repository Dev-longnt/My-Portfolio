import { cn } from '@/lib/utils'

interface SectionProps {
  id?: string
  className?: string
  background?: 'white' | 'slate' | 'navy' | 'navy-dark'
  children: React.ReactNode
}

const bgMap = {
  white: 'bg-white',
  slate: 'bg-slate-50',
  navy: 'bg-navy-800',
  'navy-dark': 'bg-navy-950',
} as const

export function Section({
  id,
  className,
  background = 'white',
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn('py-12 md:py-16 lg:py-24', bgMap[background], className)}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-6 lg:px-8">{children}</div>
    </section>
  )
}
