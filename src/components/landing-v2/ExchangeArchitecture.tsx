import { exchangeArchitectureContent } from '@/data/landing'

export function ExchangeArchitecture() {
  return (
    <section
      aria-labelledby="exchange-architecture-title"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <header className="mb-8 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ra-violet)]">
          {exchangeArchitectureContent.eyebrow}
        </p>
        <h2
          id="exchange-architecture-title"
          className="mt-3 text-3xl font-semibold text-[var(--ra-ink)] sm:text-4xl"
        >
          {exchangeArchitectureContent.headingStart}
          <span className="bg-gradient-to-r from-[#7C3AED] to-[#9333EA] bg-clip-text text-transparent">
            {exchangeArchitectureContent.headingHighlight}
          </span>
        </h2>
        <p className="mt-4 text-base leading-7 text-[var(--ra-ink-secondary)]">
          {exchangeArchitectureContent.description}
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[0.9fr_1.1fr_1.1fr]">
        <article className="rounded-3xl border border-violet-500/25 bg-white p-5 sm:p-6">
          <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ra-ink-secondary)]">
            {exchangeArchitectureContent.walletTitle}
          </h3>
          <div className="mt-5 rounded-2xl bg-[#F3F1EC] p-4">
            <p className="text-xs text-[var(--ra-ink-secondary)]">
              {exchangeArchitectureContent.activeBudgetLabel}
            </p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-[var(--ra-ink)]">
              {exchangeArchitectureContent.activeBudget}
            </p>
            <div className="mt-4 border-t border-black/10 pt-3">
              <span className="rounded-full bg-[#6EE7B7] px-3 py-1 text-xs font-semibold text-[#111827]">
                {exchangeArchitectureContent.platformFeeLabel}
              </span>
            </div>
          </div>
          <p className="mt-5 text-sm leading-6 text-[var(--ra-ink-secondary)]">
            {exchangeArchitectureContent.walletDescription}
          </p>
        </article>

        <article className="rounded-3xl border border-black/10 bg-white p-5 sm:p-6">
          <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ra-ink-secondary)]">
            {exchangeArchitectureContent.campaignsTitle}
          </h3>
          <ul className="mt-5 space-y-3">
            {exchangeArchitectureContent.campaigns.map((campaign) => (
              <li
                key={campaign.title}
                className="rounded-2xl border border-black/10 bg-white p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold text-[var(--ra-ink)]">
                    {campaign.title}
                  </p>
                  <span className="w-fit rounded-full bg-[#F3F1EC] px-3 py-1.5 text-xs font-medium text-[var(--ra-ink)]">
                    {campaign.region}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-5 text-[var(--ra-ink-secondary)]">
                  {campaign.description}
                </p>
              </li>
            ))}
          </ul>
        </article>

        <article className="rounded-3xl border border-black/10 bg-white p-5 sm:p-6">
          <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ra-ink-secondary)]">
            {exchangeArchitectureContent.publisherSlotsTitle}
          </h3>
          <ul className="mt-5 space-y-3">
            {exchangeArchitectureContent.publisherSlots.map((slot) => (
              <li
                key={slot.domain}
                className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#F3F1EC] px-4 py-3"
              >
                <span className="text-sm font-medium text-[var(--ra-ink)]">
                  {slot.domain}
                </span>
                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    slot.tone === 'mint'
                      ? 'bg-[#6EE7B7] text-[#111827]'
                      : 'bg-[#7C3AED]/10 text-[#7C3AED]'
                  }`}
                >
                  {slot.status}
                </span>
              </li>
            ))}
          </ul>
        </article>
      </div>
    </section>
  )
}
