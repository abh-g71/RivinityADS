'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Check, MousePointer2, ShieldCheck } from 'lucide-react'
import { PLATFORM_FEE_LABEL } from '@/data/landing'
import { useCountUp, useScrollReveal } from '@/components/landing-v2/useScrollReveal'

const CPM = 120 // TODO: verify estimator CPM.
const CTR = 0.012 // TODO: verify estimator CTR.
const MIN_BUDGET = 5_000
const MAX_BUDGET = 500_000
const BUDGET_STEP = 5_000
const regions = [
  { name: 'North America', cpm: 120, reach: '42M' },
  { name: 'Europe', cpm: 105, reach: '38M' },
  { name: 'APAC', cpm: 85, reach: '64M' },
] as const

const currencyFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
})

const numberFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
})

function EstimatorCard() {
  const [budget, setBudget] = useState(100_000)
  const [role, setRole] = useState<'advertiser' | 'publisher'>('advertiser')
  const [isVisible, setIsVisible] = useState(false)
  const reveal = useScrollReveal(2, setIsVisible)
  const impressions = Math.round((budget / CPM) * 1_000)
  const clicks = Math.round(impressions * CTR)
  const countedImpressions = useCountUp(impressions, isVisible)
  const countedClicks = useCountUp(clicks, isVisible)

  return (
    <article
      ref={reveal}
      id="estimator"
      aria-labelledby="estimator-title"
      className="flex h-full flex-col rounded-[1.75rem] border border-black/10 bg-white p-5 shadow-[0_16px_45px_rgba(17,24,39,0.07)] sm:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ra-violet)]">Campaign estimator</p>
          <h2 id="estimator-title" className="mt-2 text-2xl font-semibold text-[var(--ra-ink)] sm:text-[1.7rem]">
            Budget &amp; Yield Estimator
          </h2>
        </div>
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-violet-50 text-[var(--ra-violet)]">
          <MousePointer2 size={19} aria-hidden="true" />
        </span>
      </div>

      <div role="group" aria-label="Choose estimator view" className="mt-5 inline-flex w-fit rounded-full border border-black/10 bg-[var(--ra-bg)] p-1">
        {(['advertiser', 'publisher'] as const).map((value) => (
          <button
            key={value}
            type="button"
            aria-pressed={role === value}
            onClick={() => setRole(value)}
            className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)] ${
              role === value
                ? 'bg-[var(--ra-dark)] text-white'
                : 'text-[var(--ra-ink-secondary)] hover:text-[var(--ra-ink)]'
            }`}
          >
            {value === 'advertiser' ? 'Advertiser' : 'Publisher'}
          </button>
        ))}
      </div>

      <div className="mt-5 rounded-2xl bg-[var(--ra-bg)] p-4">
        <div className="flex items-end justify-between gap-2">
          <div>
            <label htmlFor="ra-budget-range" className="text-xs font-medium text-[var(--ra-ink-secondary)]">
              Campaign budget
            </label>
            <p className="mt-1 text-2xl font-semibold tabular-nums tracking-tight text-[var(--ra-ink)]">
              {currencyFormatter.format(budget)}
            </p>
          </div>
          <span className="pb-1 text-xs text-[var(--ra-ink-secondary)]">INR</span>
        </div>
        <input
          id="ra-budget-range"
          type="range"
          min={MIN_BUDGET}
          max={MAX_BUDGET}
          step={BUDGET_STEP}
          value={budget}
          onChange={(event) => setBudget(Number(event.target.value))}
          className="mt-4 h-2 w-full cursor-pointer accent-violet-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)] focus-visible:ring-offset-2"
        />
        <div className="mt-1 flex justify-between text-[11px] tabular-nums text-[var(--ra-ink-secondary)]">
          <span>{currencyFormatter.format(MIN_BUDGET)}</span>
          <span>{currencyFormatter.format(MAX_BUDGET)}</span>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-[var(--ra-ink)]">Estimated</h3>
        <span className="text-xs text-[var(--ra-ink-secondary)]">
          {role === 'advertiser' ? 'Campaign reach' : 'Placement potential'}
        </span>
      </div>
      <dl className="mt-2 divide-y divide-black/5 border-t border-black/5">
        <div className="flex items-center justify-between gap-3 py-3">
          <dt className="text-sm text-[var(--ra-ink-secondary)]">Impressions</dt>
          <dd className="text-sm font-semibold tabular-nums text-[var(--ra-ink)]">{numberFormatter.format(countedImpressions)}</dd>
        </div>
        <div className="flex items-center justify-between gap-3 py-3">
          <dt className="text-sm text-[var(--ra-ink-secondary)]">Clicks</dt>
          <dd className="text-sm font-semibold tabular-nums text-[var(--ra-ink)]">{numberFormatter.format(countedClicks)}</dd>
        </div>
        <div className="flex items-center justify-between gap-3 py-3">
          <dt className="text-sm text-[var(--ra-ink-secondary)]">{PLATFORM_FEE_LABEL}</dt>
          <dd className="text-sm font-semibold text-emerald-700">Included</dd>
        </div>
      </dl>
      <p className="mt-auto pt-2 text-[11px] leading-5 text-[var(--ra-ink-secondary)]">
        Illustrative estimates based on ₹{CPM} CPM and {(CTR * 100).toFixed(1)}% CTR.
      </p>
    </article>
  )
}

function CampaignCard() {
  const [selectedRegion, setSelectedRegion] = useState(0)
  const reveal = useScrollReveal(0)
  const region = regions[selectedRegion]

  return (
    <article
      ref={reveal}
      className="flex min-h-56 flex-col rounded-[1.75rem] border border-black/10 bg-white p-5 shadow-[0_12px_35px_rgba(17,24,39,0.04)] sm:p-6"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ra-ink-secondary)]">
        01 <span aria-hidden="true" className="mx-1 text-black/20">/</span> Global Campaigns
      </p>
      <div role="group" aria-label="Choose a campaign region" className="mt-5 flex flex-wrap gap-2">
        {regions.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={selectedRegion === index}
            onClick={() => setSelectedRegion(index)}
            className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)] ${
              selectedRegion === index
                ? 'border-[var(--ra-ink)] bg-[var(--ra-ink)] text-white'
                : 'border-black/10 bg-white text-[var(--ra-ink-secondary)] hover:text-[var(--ra-ink)]'
            }`}
          >
            {item.name}
          </button>
        ))}
      </div>
      <p className="mt-4 text-sm font-semibold tabular-nums text-[var(--ra-ink)]">
        ₹{region.cpm} CPM <span className="text-[var(--ra-ink-secondary)]">·</span> {region.reach} reach
      </p>
      <p className="mt-auto pt-5 text-sm leading-6 text-[var(--ra-ink-secondary)]">
        Set budgets and placements for audiences in your chosen markets.
      </p>
    </article>
  )
}

function CompoundingCard() {
  const reveal = useScrollReveal(1)

  return (
    <article
      ref={reveal}
      className="flex min-h-64 flex-col justify-between rounded-[1.75rem] bg-[#14121D] p-6 text-white shadow-[0_16px_40px_rgba(20,18,29,0.18)] sm:p-7"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-emerald-200">Advertiser workspace</p>
      <h2 className="mt-8 max-w-sm text-2xl font-semibold leading-tight sm:text-[1.75rem]">
        Manage campaign budgets and delivery from one workspace.
      </h2>
      <Link
        href="/campaigns"
        className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-white/85 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-mint)]"
      >
        View campaigns <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </article>
  )
}

function PublisherStudioCard() {
  const reveal = useScrollReveal(3)

  return (
    <article
      ref={reveal}
      className="flex min-h-64 flex-col rounded-[1.75rem] border border-violet-200/70 bg-gradient-to-br from-[#F5F3FF] to-[#EDE9FE] p-5 sm:p-6"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-violet-800">
        02 <span aria-hidden="true" className="mx-1 text-violet-300">/</span> Publisher Script Studio
      </p>
      <div className="mt-5 rounded-2xl border border-white/80 bg-white/80 p-3.5 shadow-sm">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-rose-300" />
          <span className="size-2 rounded-full bg-amber-300" />
          <span className="size-2 rounded-full bg-emerald-300" />
        </div>
        <p className="mt-3 font-mono text-[11px] leading-5 text-violet-950">
          <span className="text-violet-500">&lt;script</span> src=<span className="text-emerald-700">&quot;/publisher.js&quot;</span>
          <br />
          <span className="text-violet-500">&gt;&lt;/script&gt;</span>
        </p>
      </div>
      <p className="mt-auto pt-5 text-sm leading-6 text-[var(--ra-ink-secondary)]">
        Create and manage publisher tags for your inventory.
      </p>
      <Link
        href="/publisher/placements"
        className="mt-3 inline-flex w-fit items-center gap-2 text-sm font-semibold text-violet-900 hover:text-violet-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)]"
      >
        Open script studio <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </article>
  )
}

function PreFlightCard() {
  const reveal = useScrollReveal(2)

  return (
    <article
      ref={reveal}
      className="flex min-h-64 flex-col rounded-[1.75rem] border border-emerald-200/70 bg-gradient-to-br from-[#ECFDF5] to-[#D1FAE5] p-5 sm:p-6"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-emerald-900">
        03 <span aria-hidden="true" className="mx-1 text-emerald-400">/</span> Pre-Flight Ad Tester
      </p>
      <div className="mt-5 rounded-2xl border border-white/80 bg-white/80 p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-xl bg-emerald-100 text-emerald-800">
            <ShieldCheck size={19} aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-semibold text-[var(--ra-ink)]">Creative checks</p>
            <p className="text-xs text-[var(--ra-ink-secondary)]">Ready for review</p>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2 text-xs font-medium text-emerald-800">
          <Check size={14} aria-hidden="true" />
          Format, policy &amp; landing page
        </div>
      </div>
      <p className="mt-auto pt-5 text-sm leading-6 text-[var(--ra-ink-secondary)]">
        Preview a creative and catch issues before launch.
      </p>
      <Link
        href="/ad-tester"
        className="mt-3 inline-flex w-fit items-center gap-2 text-sm font-semibold text-emerald-900 hover:text-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700"
      >
        Test an ad <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </article>
  )
}

export function FeatureBento() {
  return (
    <section
      id="consoles"
      aria-label="RivinityADS platform tools"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 pb-20 pt-6 sm:px-6 lg:px-8 lg:pb-24"
    >
      <div className="grid items-stretch gap-4 lg:grid-cols-[0.92fr_1.16fr_0.92fr]">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-[0.9fr_1.1fr]">
          <CampaignCard />
          <CompoundingCard />
        </div>
        <EstimatorCard />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2">
          <PublisherStudioCard />
          <PreFlightCard />
        </div>
      </div>
    </section>
  )
}
