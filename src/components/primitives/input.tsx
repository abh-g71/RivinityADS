import * as React from 'react'
import { cn } from '@/lib/utils'

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<'input'>>(
  ({ className, type, ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      data-slot="input"
      className={cn(
        'flex h-11 w-full min-w-0 rounded-md border border-black/12 bg-white px-3 py-2 text-sm text-[var(--ra-ink,#000000)] outline-none transition-colors placeholder:text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))] focus-visible:border-[var(--ra-ink,#000000)] focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)] disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  )
)
Input.displayName = 'Input'

export { Input }
