'use client'

import { metricsStripContent } from '@/data/landing'
import { useScrollReveal } from '@/components/landing-v2/useScrollReveal'
import {
  FaInstagram,
  FaLinkedin,
  FaMeta,
  FaTiktok,
  FaXTwitter,
  FaYoutube,
} from 'react-icons/fa6'

const ecosystemLogos = [
  { name: 'YouTube', Icon: FaYoutube },
  { name: 'Instagram', Icon: FaInstagram },
  { name: 'X', Icon: FaXTwitter },
  { name: 'LinkedIn', Icon: FaLinkedin },
  { name: 'Meta', Icon: FaMeta },
  { name: 'TikTok', Icon: FaTiktok },
]

export function MetricsStrip() {
  return (
    <section
      aria-label="RivinityADS network metrics"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <p className="max-w-4xl text-2xl font-semibold leading-tight tracking-[-0.03em] text-[var(--ra-ink)] sm:text-3xl lg:text-4xl">
        {metricsStripContent.statement}
      </p>

      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {metricsStripContent.metrics.map((metric, index) => (
          <MetricCard key={metric.value} metric={metric} index={index} />
        ))}
      </div>

      <div className="mt-8 border-t border-black/10 pt-5">
        <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--ra-ink-secondary)]">
          {metricsStripContent.partnersLabel}
        </p>
        <ul
          aria-label={metricsStripContent.partnersLabel}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
        >
          {ecosystemLogos.map(({ name, Icon }) => (
            <li
              key={name}
              className="flex min-h-12 items-center justify-center text-slate-400 transition-colors hover:text-slate-700"
            >
              <span className="sr-only">{name}</span>
              <Icon size={28} aria-hidden="true" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function MetricCard({
  metric,
  index,
}: {
  metric: (typeof metricsStripContent.metrics)[number]
  index: number
}) {
  const reveal = useScrollReveal(index)
  const highlight = index === 3
  const dark = index === 2
  const color = highlight
    ? 'bg-[#6EE7B7] text-[#111827]'
    : dark
      ? 'bg-[#14121D] text-white'
      : 'border border-black/10 bg-white text-[var(--ra-ink)]'

  return (
    <article
      ref={reveal}
      className={`flex min-h-32 flex-col justify-between rounded-3xl p-5 sm:p-6 ${color}`}
    >
      <p className={`text-2xl font-semibold tracking-tight sm:text-3xl ${highlight ? 'text-[#111827]' : ''}`}>
        {metric.value}
      </p>
      {metric.label && (
        <p className={`mt-3 text-sm font-medium ${dark ? 'text-white/70' : highlight ? 'text-[#111827]/75' : 'text-[var(--ra-ink-secondary)]'}`}>
          {metric.label}
        </p>
      )}
    </article>
  )
}
