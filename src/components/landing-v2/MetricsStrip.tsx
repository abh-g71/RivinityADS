'use client'

import { metricsStripContent } from '@/data/landing'
import { useScrollReveal } from '@/components/landing-v2/useScrollReveal'

const metrics = [
  { value: '5', label: 'Ad formats', detail: 'Banner, Native, Popunder, Push, Social Bar' },
  { value: '5', label: 'Ways to target a place', detail: 'Country, region, city, PIN code, radius' },
  { value: '3', label: 'Ways to fund', detail: 'UPI, card, wallet' },
  { value: '2', label: 'Ways to get paid', detail: 'UPI, bank transfer' },
] as const

export function MetricsStrip() {
  return (
    <section
      aria-label="RivinityADS platform capabilities"
      className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
    >
      <p className="max-w-4xl text-2xl font-semibold leading-tight tracking-[-0.03em] text-[var(--ra-ink)] sm:text-3xl lg:text-4xl">
        {metricsStripContent.statement}
      </p>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric, index) => (
          <MetricCard key={metric.label} metric={metric} index={index} />
        ))}
      </div>
    </section>
  )
}

function MetricCard({
  metric,
  index,
}: {
  metric: (typeof metrics)[number]
  index: number
}) {
  const reveal = useScrollReveal(index)
  const highlight = index === 3
  const dark = index === 1
  const color = highlight
    ? 'bg-[#6EE7B7] text-[#111827]'
    : dark
      ? 'bg-[#14121D] text-white'
      : 'border border-black/10 bg-white text-[var(--ra-ink)]'

  return (
    <article
      ref={reveal}
      className={`flex min-h-28 flex-col justify-between rounded-3xl p-4 ${color}`}
    >
      <p className={`text-4xl font-semibold tracking-tight ${highlight ? 'text-[#111827]' : ''}`}>
        {metric.value}
      </p>
      <div className="mt-2">
        <p className={`text-sm font-medium ${dark ? 'text-white/85' : highlight ? 'text-[#111827]/85' : 'text-[var(--ra-ink)]'}`}>
          {metric.label}
        </p>
        <p className={`mt-1 text-xs leading-5 ${dark ? 'text-white/65' : highlight ? 'text-[#111827]/70' : 'text-[var(--ra-ink-secondary)]'}`}>
          {metric.detail}
        </p>
      </div>
    </article>
  )
}
