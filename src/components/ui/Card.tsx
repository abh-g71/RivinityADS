import type { HTMLAttributes } from 'react'

export function Card({
  className = '',
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="shared-card"
      className={`rounded-xl border border-black/[0.08] bg-white shadow-[0_1px_3px_rgba(15,23,42,0.05),0_8px_24px_rgba(15,23,42,0.035)] ${className}`}
      {...props}
    />
  )
}
