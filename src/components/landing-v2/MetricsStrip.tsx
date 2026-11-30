import { metricsStripContent } from '@/data/landing'

export function MetricsStrip() {
  const [statementFirst, statementSecond] =
    metricsStripContent.statement.split('Indian teams')

  return (
    <section
      aria-label="RivinityADS network metrics"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <p className="max-w-4xl text-2xl font-semibold leading-tight tracking-[-0.03em] text-[var(--ra-ink)] sm:text-3xl lg:text-4xl">
        {statementFirst}
        <span className="text-[var(--ra-violet)]">Indian teams</span>
        {statementSecond}
      </p>

      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {metricsStripContent.metrics.map((metric, index) => {
          const highlight = index === 1
          const dark = index === 2
          const color = highlight
            ? 'bg-[#6EE7B7] text-[#111827]'
            : dark
              ? 'bg-[#14121D] text-white'
              : 'border border-black/10 bg-white text-[var(--ra-ink)]'

          return (
            <article
              key={metric.value}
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
        })}
      </div>

      <div className="mt-8 border-t border-black/10 pt-5">
        <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--ra-ink-secondary)]">
          {metricsStripContent.partnersLabel}
        </p>
        <ul
          aria-label={metricsStripContent.partnersLabel}
          className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6"
        >
          {metricsStripContent.partnerPlaceholders.map((partner) => (
            <li
              key={partner}
              className="flex min-h-12 items-center justify-center rounded-xl border border-dashed border-black/15 bg-white/50 px-3 text-center text-[10px] font-semibold uppercase tracking-[0.1em] text-slate-400"
            >
              {partner}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
