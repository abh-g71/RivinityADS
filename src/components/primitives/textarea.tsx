import * as React from 'react'
import { cn } from '@/lib/utils'

const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<'textarea'>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      data-slot="textarea"
      className={cn(
        'flex min-h-24 w-full rounded-lg border border-black/12 bg-white px-3 py-2 text-sm text-[var(--ra-ink,#000000)] shadow-sm outline-none transition-colors placeholder:text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))] focus-visible:border-[var(--ra-ink,#000000)] focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)] disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  )
)
Textarea.displayName = 'Textarea'

export { Textarea }
