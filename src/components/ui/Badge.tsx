import type { HTMLAttributes } from 'react'

type BadgeTone = 'neutral' | 'brand' | 'success' | 'warning' | 'danger'

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: BadgeTone
}

const toneStyles: Record<BadgeTone, string> = {
  neutral: 'border border-black/12 bg-white text-black/60',
  brand: 'border border-black/12 bg-white text-black',
  success: 'border border-black/12 bg-white text-[var(--ra-green)]',
  warning: 'border border-black/12 bg-white text-[var(--ra-orange)]',
  danger: 'border border-black bg-white text-black',
}

export function Badge({ tone = 'neutral', className = '', ...props }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-sm font-medium ${toneStyles[tone]} ${className}`}
      {...props}
    />
  )
}
