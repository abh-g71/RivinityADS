'use client'

import { useId } from 'react'
import { motion, useReducedMotion } from 'motion/react'

export type SegmentedItem<T extends string | number> = {
  value: T
  label: string
}

export function SegmentedControl<T extends string | number>({
  items,
  value,
  onChange,
  label,
}: {
  items: SegmentedItem<T>[]
  value: T
  onChange: (value: T) => void
  label: string
}) {
  const layoutId = useId()
  const reduceMotion = useReducedMotion()
  return (
    <div role="group" aria-label={label} className="relative inline-flex min-h-9 w-fit max-w-full items-stretch gap-0.5 overflow-x-auto rounded-xl border border-slate-200 bg-slate-100 p-0.5 no-scrollbar">
      {items.map((item) => (
        <button
          key={String(item.value)}
          type="button"
          data-segmented-item
          aria-pressed={item.value === value}
          onClick={() => onChange(item.value)}
          className={`relative z-10 min-h-8 shrink-0 whitespace-nowrap rounded-lg px-3 text-sm font-medium transition-colors motion-reduce:transition-none ${item.value === value ? 'text-white' : 'text-slate-600 hover:text-slate-900'}`}
        >
          {item.value === value && <motion.span layoutId={`segmented-${layoutId}`} className="absolute inset-0 -z-10 rounded-lg bg-orange-500 shadow-sm" transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 520, damping: 38 }} />}
          <span className="relative">{item.label}</span>
        </button>
      ))}
    </div>
  )
}
