import { cn } from '@/lib/utils'
import { forwardRef, type TextareaHTMLAttributes } from 'react'

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className, id, required, ...props }, ref) => {
    const textareaId = id || props.name

    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={textareaId}
            className="font-body text-sm font-medium text-slate-800"
          >
            {label}
            {required && <span className="text-error"> *</span>}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          required={required}
          className={cn(
            'w-full rounded-md border-[1.5px] border-slate-200 bg-white px-4 py-3 font-body text-slate-950 placeholder:text-slate-400 transition-colors duration-150',
            'focus:border-navy-500 focus:outline-none focus:ring-2 focus:ring-navy-100',
            'min-h-[120px] resize-y',
            error && 'border-error focus:border-error focus:ring-red-100',
            className
          )}
          aria-invalid={error ? 'true' : undefined}
          aria-describedby={error ? `${textareaId}-error` : undefined}
          {...props}
        />
        {error && (
          <p
            id={`${textareaId}-error`}
            className="font-body text-xs text-error"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>
    )
  }
)
Textarea.displayName = 'Textarea'

export { Textarea }
export type { TextareaProps }
