import { PLATFORM_FEE_LABEL } from '@/data/landing'

const campaigns = [
  { name: 'Launch', format: 'Native 1.91:1', region: 'North America' },
  { name: 'Retargeting', format: 'Display 300×250', region: 'Europe' },
  { name: 'Brand', format: 'Video 16:9', region: 'APAC' },
] as const

const publisherSlots = [
  { domain: 'dailynews.com', status: '● Live', tone: 'mint' },
  { domain: 'techworld.io', status: '✓ Approved', tone: 'violet' },
  { domain: 'finstack.co', status: '◐ Pending QA', tone: 'violet' },
  { domain: 'metropulse.net', status: '● Serving', tone: 'mint' },
] as const

function Connector() {
  return (
    <div className="flex items-center justify-center" aria-hidden="true">
      <span className="h-6 w-px bg-black/15 lg:h-px lg:w-8" />
    </div>
  )
}

export function ExchangeArchitecture() {
  return (
    <section
      aria-labelledby="exchange-architecture-title"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <header className="mb-8 max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ra-violet)]">
          Exchange architecture
        </p>
        <h2
          id="exchange-architecture-title"
          className="mt-3 text-3xl font-semibold text-[var(--ra-ink)] sm:text-4xl"
        >
          Organised like an exchange, not a black box.
        </h2>
      </header>

      <div className="grid items-stretch gap-0 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.2fr)_auto_minmax(0,1fr)]">
        <article className="rounded-3xl border border-black/10 bg-white p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ra-ink-secondary)]">
            Advertiser Wallet
          </p>
          <div className="mt-5 rounded-2xl bg-[#F3F1EC] p-4">
            <p className="text-sm font-semibold text-[var(--ra-ink)]">Brand account</p>
            <p className="mt-5 text-xs text-[var(--ra-ink-secondary)]">Active budget · Sample</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums text-[var(--ra-ink)]">
              ₹1,50,000
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-black/10 pt-3">
              <span className="text-xs text-[var(--ra-ink-secondary)]">Platform fee</span>
              <span className="rounded-full bg-[#6EE7B7] px-3 py-1 text-xs font-semibold text-[#111827]">
                {PLATFORM_FEE_LABEL}
              </span>
            </div>
          </div>
          <p className="mt-4 text-sm leading-6 text-[var(--ra-ink-secondary)]">
            Add funds by card, UPI, or wallet. Payment methods vary by location.
          </p>
        </article>

        <Connector />

        <article className="rounded-3xl border border-black/10 bg-white p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ra-ink-secondary)]">
            Active Campaigns
          </p>
          <ul className="mt-5 space-y-3">
            {campaigns.map((campaign) => (
              <li
                key={campaign.name}
                className="flex flex-col gap-3 rounded-2xl border border-black/10 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-semibold text-[var(--ra-ink)]">{campaign.name}</p>
                  <p className="mt-1 text-xs text-[var(--ra-ink-secondary)]">
                    {campaign.format}
                  </p>
                </div>
                <span className="w-fit rounded-full bg-[#F3F1EC] px-3 py-1.5 text-xs font-medium text-[var(--ra-ink)]">
                  {campaign.region}
                </span>
              </li>
            ))}
          </ul>
        </article>

        <Connector />

        <article className="rounded-3xl border border-black/10 bg-white p-5 sm:p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ra-ink-secondary)]">
            Verified Publisher Slots
          </p>
          <ul className="mt-5 space-y-3">
            {publisherSlots.map((slot) => (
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
          <p className="mt-4 text-sm leading-6 text-[var(--ra-ink-secondary)]">
            Publishers can review campaign delivery and payout details from their account.
          </p>
        </article>
      </div>
    </section>
  )
}
