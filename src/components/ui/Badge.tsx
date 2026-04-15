import { cn } from '@/lib/utils'
import { cva, type VariantProps } from 'class-variance-authority'
import { forwardRef, type HTMLAttributes } from 'react'

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 font-body text-xs font-medium',
  {
    variants: {
      variant: {
        default: 'bg-navy-100 text-navy-700',
        accent: 'bg-gold-100 text-gold-600',
        outline: 'border border-slate-200 bg-white text-slate-600',
        dark: 'bg-navy-800 text-navy-300',
      },
      size: {
        sm: 'px-2 py-0.5 rounded-sm text-[0.6875rem]',
        md: 'px-2.5 py-1 rounded-full',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  }
)

interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
  ({ variant, size, className, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={cn(badgeVariants({ variant, size }), className)}
        {...props}
      />
    )
  }
)
Badge.displayName = 'Badge'

export { Badge, badgeVariants }
export type { BadgeProps }
