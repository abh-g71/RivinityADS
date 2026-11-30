'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Check, Play } from 'lucide-react'
import { capabilityContent, formatContent } from '@/data/landing'

type Radius = 10 | 25 | 50
type Format = keyof typeof formatContent.formats

function GeoPreview() {
  const [radius, setRadius] = useState<Radius>(25)
  const [center, setCenter] = useState({ x: 212, y: 98 })
  const radiusSize: Record<Radius, number> = { 10: 25, 25: 48, 50: 82 }

  return (
    <div className="relative mt-5 h-48 overflow-hidden rounded-2xl border border-black/10 bg-white">
      <svg
        viewBox="0 0 420 208"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <rect width="420" height="208" fill="#FFFFFF" />
        <path d="M0 149 52 132 99 142 138 121 188 133 218 117 260 126 300 108 345 120 420 95V208H0Z" fill="#F3F1EC" />
        <path d="M20 0h47v38H20zM82 12h58v35H82zM153 0h43v43h-43zM212 12h54v35h-54zM282 0h47v39h-47zM343 13h57v34h-57zM0 53h46v34H0zM60 58h55v39H60zM132 53h51v39h-51zM203 58h45v36h-45zM267 53h58v38h-58zM340 57h80v36h-80z" fill="#F3F1EC" />
        <path d="M-8 104 427 70M-4 183 425 145M44-8 77 216M184-4 164 213M322-4 344 215" fill="none" stroke="#E5E7EB" strokeWidth="5" />
        <path d="M0 31 420 187M12 122 399 40M112 0 286 208M402 0 228 208" fill="none" stroke="#D1D5DB" strokeWidth="2" />
        <circle
          cx={center.x}
          cy={center.y}
          r={radiusSize[radius]}
          fill="rgba(110, 231, 183, 0.18)"
          stroke="#059669"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
        <circle cx={center.x} cy={center.y} r="5" fill="#059669" stroke="#FFFFFF" strokeWidth="2" />
      </svg>
      <button
        type="button"
        aria-label={capabilityContent.geoMapAriaLabel}
        aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown"
        className="absolute inset-0 z-0 cursor-crosshair border-0 bg-transparent p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--ra-violet)]"
        onClick={(event) => {
          if (event.detail === 0) {
            setCenter({ x: 210, y: 104 })
            return
          }
          const bounds = event.currentTarget.getBoundingClientRect()
          setCenter({
            x: Math.max(24, Math.min(396, ((event.clientX - bounds.left) / bounds.width) * 420)),
            y: Math.max(20, Math.min(188, ((event.clientY - bounds.top) / bounds.height) * 208)),
          })
        }}
        onKeyDown={(event) => {
          const moves: Record<string, { x: number; y: number }> = {
            ArrowLeft: { x: -8, y: 0 },
            ArrowRight: { x: 8, y: 0 },
            ArrowUp: { x: 0, y: -8 },
            ArrowDown: { x: 0, y: 8 },
          }
          const movement = moves[event.key]
          if (!movement) return
          event.preventDefault()
          setCenter((current) => ({
            x: Math.max(24, Math.min(396, current.x + movement.x)),
            y: Math.max(20, Math.min(188, current.y + movement.y)),
          }))
        }}
      />
      <div className="absolute left-2 top-2 z-10 flex flex-col gap-1.5">
        <span className="w-fit rounded-full border border-black/10 bg-white px-2.5 py-1 text-xs font-medium text-[var(--ra-ink)]">
          {capabilityContent.geo.place}
        </span>
        <div role="group" aria-label={capabilityContent.geo.radiusLabel} className="flex rounded-full border border-black/10 bg-white p-0.5">
          {capabilityContent.geo.radiusOptions.map((value) => (
            <button
              key={value}
              type="button"
              aria-pressed={radius === value}
              onClick={() => setRadius(value)}
              className={`rounded-full px-2 py-1 text-xs font-medium tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)] ${
                radius === value
                  ? 'bg-[var(--ra-dark)] text-white'
                  : 'text-[var(--ra-ink-secondary)] hover:bg-[var(--ra-soft)]'
              }`}
            >
              {value} {capabilityContent.geo.radiusUnit}
            </button>
          ))}
        </div>
      </div>
      <span className="absolute bottom-2 left-2 z-10 rounded-full border border-black/10 bg-white px-3 py-1.5 text-xs font-medium text-[var(--ra-ink)]">
        {capabilityContent.geo.estimatedReachLabel}:{' '}
        {capabilityContent.geo.reaches[capabilityContent.geo.radiusOptions.indexOf(radius)]}
      </span>
      <span className="absolute bottom-2 right-2 z-10 rounded-full border border-black/10 bg-white px-3 py-1.5 text-xs font-medium text-[var(--ra-ink)]">
        {capabilityContent.geo.previewLabel}
      </span>
    </div>
  )
}

function BillingPreview() {
  const [selected, setSelected] = useState(0)
  const ledger = capabilityContent.ledger
  const rows = [
    { label: ledger.allCampaigns, amount: ledger.amounts[0], clicks: ledger.clicks[0] },
    { label: ledger.sampleRows[0], amount: ledger.amounts[1], clicks: ledger.clicks[1] },
    { label: ledger.sampleRows[1], amount: ledger.amounts[2], clicks: ledger.clicks[2] },
  ]

  return (
    <div className="mt-5 flex min-h-48 flex-col rounded-2xl border border-black/10 bg-white p-3">
      <div className="grid grid-cols-3 gap-2 border-b border-black/10 pb-2">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--ra-ink-secondary)]">{ledger.spend}</p>
          <p className="mt-1 whitespace-nowrap text-xs font-semibold tabular-nums text-[var(--ra-ink)]">{rows[selected].amount}</p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--ra-ink-secondary)]">{ledger.clickLabel}</p>
          <p className="mt-1 text-xs font-semibold tabular-nums text-[var(--ra-ink)]">{rows[selected].clicks}</p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-[var(--ra-ink-secondary)]">{ledger.fee}</p>
          <p className="mt-1 whitespace-nowrap text-[10px] font-semibold leading-4 text-[var(--ra-ink)]">{ledger.platformFeeLabel}</p>
        </div>
      </div>
      <div role="group" aria-label={capabilityContent.ledgerAriaLabel} className="my-2 flex flex-1 flex-col justify-center">
        {rows.map((row, index) => (
          <button
            key={row.label}
            type="button"
            aria-pressed={selected === index}
            onClick={() => setSelected(index)}
            className={`flex w-full items-center justify-between gap-2 rounded-xl px-2 py-1.5 text-left text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)] ${
              selected === index ? 'bg-[var(--ra-soft)]' : 'hover:bg-[var(--ra-soft)]'
            }`}
          >
            <span className="truncate text-[var(--ra-ink-secondary)]">{row.label}</span>
            <span className="shrink-0 font-semibold tabular-nums text-[var(--ra-ink)]">{row.amount}</span>
          </button>
        ))}
      </div>
      <div className="flex items-center gap-2 border-t border-black/10 pt-2 text-xs text-[var(--ra-ink-secondary)]">
        <Check size={14} className="shrink-0 text-emerald-700" aria-hidden="true" />
        {ledger.sampleNote}
      </div>
    </div>
  )
}

function CreativePreview() {
  const [hasIssue, setHasIssue] = useState(false)
  const qa = capabilityContent.qa

  return (
    <div className="mt-5 flex min-h-48 flex-col rounded-2xl border border-black/10 bg-white p-3">
      <div className="flex items-center gap-2 border-b border-black/10 pb-2">
        <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-[var(--ra-dark)] text-[11px] font-semibold text-white">
          {qa.brandMonogram}
        </span>
        <span className="min-w-0 flex-1 truncate text-xs font-semibold text-[var(--ra-ink)]">{qa.sampleBrand}</span>
        <div role="group" aria-label={capabilityContent.qaAriaLabel} className="flex rounded-full border border-black/10 p-0.5">
          {[false, true].map((issue) => (
            <button
              key={String(issue)}
              type="button"
              aria-pressed={hasIssue === issue}
              onClick={() => setHasIssue(issue)}
              className={`rounded-full px-2 py-1 text-xs font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)] ${
                hasIssue === issue
                  ? 'bg-[var(--ra-dark)] text-white'
                  : 'text-[var(--ra-ink-secondary)] hover:bg-[var(--ra-soft)]'
              }`}
            >
              {issue ? qa.issue : qa.valid}
            </button>
          ))}
        </div>
      </div>
      <p className="truncate py-2 text-xs font-medium text-[var(--ra-ink)]">
        {hasIssue ? qa.invalidHeadline : qa.validHeadline}
      </p>
      <div className="flex flex-1 flex-col justify-center divide-y divide-black/5">
        {qa.rows.map((row) => {
          const warning = hasIssue && row.tone !== 'neutral'
          const result = hasIssue ? row.issue : row.valid
          return (
            <div key={row.label} className="flex items-center justify-between gap-2 py-1.5 text-xs">
              <span className="text-[var(--ra-ink-secondary)]">{row.label}</span>
              <span className={`inline-flex shrink-0 items-center gap-1 font-medium ${warning ? 'text-rose-700' : 'text-emerald-700'}`}>
                {!warning && <Check size={12} aria-hidden="true" />}
                {result}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function CapabilityCard({
  number,
  title,
  heading,
  description,
  link,
  href,
  children,
}: {
  number: string
  title: string
  heading: string
  description: string
  link: string
  href: string
  children: React.ReactNode
}) {
  return (
    <article className="flex min-w-0 flex-col rounded-[1.75rem] border border-black/10 bg-white p-5 shadow-[0_12px_35px_rgba(17,24,39,0.04)] sm:p-6">
      <p className="text-xs font-semibold uppercase tracking-wide text-[var(--ra-ink-secondary)]">
        {number} <span aria-hidden="true" className="mx-1 text-black/20">/</span> {title}
      </p>
      {children}
      <h3 className="mt-5 text-xl font-semibold text-[var(--ra-ink)]">{heading}</h3>
      <p className="mt-2 text-sm leading-6 text-[var(--ra-ink-secondary)]">{description}</p>
      <Link
        href={href}
        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--ra-ink)] hover:text-[var(--ra-violet)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)]"
      >
        {link} <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </article>
  )
}

function AdFormatShowcase() {
  const [format, setFormat] = useState<Format>('Native')
  const spec = formatContent.formats[format]
  const labels = formatContent.labels

  return (
    <section id="ad-formats" aria-labelledby="format-title" className="scroll-mt-24 border-y border-black/10">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12 lg:px-8 lg:py-20">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--ra-ink-secondary)]">
            {formatContent.eyebrow}
          </p>
          <h2 id="format-title" className="mt-3 text-4xl font-semibold text-[var(--ra-ink)] lg:text-5xl">
            {formatContent.title}
          </h2>
          <p className="mt-4 text-base leading-7 text-[var(--ra-ink-secondary)]">
            {formatContent.description}
          </p>
          <div role="tablist" aria-label={formatContent.groupLabel} className="mt-6 flex flex-wrap gap-2">
            {(Object.keys(formatContent.formats) as Format[]).map((item) => (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={format === item}
                onClick={() => setFormat(item)}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)] ${
                  format === item
                    ? 'border-[var(--ra-dark)] bg-[var(--ra-dark)] text-white'
                    : 'border-black/10 bg-white text-[var(--ra-ink-secondary)] hover:bg-[var(--ra-soft)]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <dl className="mt-5 divide-y divide-black/10 border-t border-black/10">
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-sm text-[var(--ra-ink-secondary)]">{labels.ratio}</dt>
              <dd className="font-semibold tabular-nums text-[var(--ra-ink)]">{spec.ratio}</dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="text-sm text-[var(--ra-ink-secondary)]">{labels.ctr}</dt>
              <dd className="font-semibold tabular-nums text-[var(--ra-ink)]">{spec.ctr}</dd>
            </div>
            <div className="flex items-start justify-between gap-4 py-3">
              <dt className="text-sm text-[var(--ra-ink-secondary)]">{labels.bestFor}</dt>
              <dd className="max-w-56 text-right text-sm text-[var(--ra-ink)]">{spec.use}</dd>
            </div>
          </dl>
        </div>

        <div className="min-h-[360px] overflow-hidden rounded-[1.75rem] border border-black/10 bg-white shadow-[0_12px_35px_rgba(17,24,39,0.04)] sm:min-h-[390px]">
          <div className="flex h-12 items-center justify-between border-b border-black/10 px-4">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="size-2 rounded-full bg-stone-300" />
              <span className="size-2 rounded-full bg-stone-300" />
              <span className="size-2 rounded-full bg-stone-300" />
            </div>
            <span className="truncate rounded-full bg-[var(--ra-soft)] px-3 py-1.5 text-xs text-[var(--ra-ink-secondary)]">{labels.publication}</span>
            <span className="sr-only">{labels.articleLine}</span>
          </div>
          <article className="mx-auto max-w-4xl p-5 sm:p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--ra-ink-secondary)]">
              {labels.publisher} <span aria-hidden="true">/</span> {labels.category}
            </p>
            <h3 className="mt-3 max-w-2xl text-2xl font-semibold leading-tight text-[var(--ra-ink)] sm:text-3xl">
              {labels.story}
            </h3>
            <p className="mt-2 text-sm text-[var(--ra-ink-secondary)]">{labels.storyBody}</p>
            <div className="mt-5 max-w-3xl space-y-2" aria-hidden="true">
              <div className="h-2 w-full rounded-full bg-[var(--ra-soft)]" />
              <div className="h-2 w-[92%] rounded-full bg-[var(--ra-soft)]" />
              <div className="h-2 w-[78%] rounded-full bg-[var(--ra-soft)]" />
            </div>
            <div className="mt-5 max-w-3xl rounded-2xl border border-black/10 bg-white p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between">
                <span className="inline-flex items-center rounded-full bg-[var(--ra-soft)] px-3 py-1 text-xs font-semibold text-[var(--ra-ink-secondary)]">
                  {labels.sponsored}
                </span>
                <span className="text-xs text-[var(--ra-ink-secondary)]">{format}</span>
              </div>
              <div className="grid gap-4 sm:grid-cols-[150px_1fr] sm:items-center">
                <div className="relative flex h-28 items-center justify-center overflow-hidden rounded-xl bg-[var(--ra-dark)] sm:h-32">
                  <span className="absolute left-4 top-4 size-14 border border-white/30" />
                  <span className="absolute bottom-4 right-4 size-16 rounded-lg bg-[var(--ra-mint)]" />
                  {format === 'Video' && (
                    <span className="relative grid size-10 place-items-center rounded-full bg-white text-[var(--ra-ink)]">
                      <Play size={16} fill="currentColor" aria-hidden="true" />
                    </span>
                  )}
                  {format === 'Push' && (
                    <span className="absolute left-2 top-2 rounded-full bg-white px-2 py-1 text-xs font-medium text-[var(--ra-ink)]">
                      {labels.pushLabel}
                    </span>
                  )}
                </div>
                <div>
                  <p className="text-base font-semibold leading-snug text-[var(--ra-ink)]">{labels.creativeHeadline}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ra-ink-secondary)]">{labels.creativeDescription}</p>
                  <button type="button" className="mt-3 inline-flex items-center gap-2 rounded-full bg-[var(--ra-mint)] px-4 py-2 text-sm font-semibold text-[var(--ra-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)]">
                    {labels.cta} <ArrowRight size={14} aria-hidden="true" />
                  </button>
                  {format === 'Video' && <span className="ml-3 text-xs text-[var(--ra-ink-secondary)]">{labels.videoLength}</span>}
                </div>
              </div>
            </div>
            <div className="mt-5 max-w-3xl space-y-2" aria-hidden="true">
              <div className="h-2 w-full rounded-full bg-[var(--ra-soft)]" />
              <div className="h-2 w-[86%] rounded-full bg-[var(--ra-soft)]" />
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

export function FeatureBento() {
  const cards = capabilityContent.cards

  return (
    <>
      <section id="consoles" aria-labelledby="capabilities-title" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <header className="mb-8 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--ra-ink-secondary)]">
            {capabilityContent.eyebrow}
          </p>
          <h2 id="capabilities-title" className="mt-3 text-4xl font-semibold leading-tight text-[var(--ra-ink)] lg:text-5xl">
            {capabilityContent.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--ra-ink-secondary)]">
            {capabilityContent.description}
          </p>
        </header>
        <div className="grid items-stretch gap-4 md:grid-cols-3">
          <CapabilityCard
            number={cards[0].number}
            title={cards[0].title}
            heading={cards[0].heading}
            description={cards[0].description}
            link={cards[0].link}
            href={cards[0].href}
          >
            <GeoPreview />
          </CapabilityCard>
          <CapabilityCard
            number={cards[1].number}
            title={cards[1].title}
            heading={cards[1].heading}
            description={cards[1].description}
            link={cards[1].link}
            href={cards[1].href}
          >
            <BillingPreview />
          </CapabilityCard>
          <CapabilityCard
            number={cards[2].number}
            title={cards[2].title}
            heading={cards[2].heading}
            description={cards[2].description}
            link={cards[2].link}
            href={cards[2].href}
          >
            <CreativePreview />
          </CapabilityCard>
        </div>
      </section>
      <AdFormatShowcase />
    </>
  )
}
