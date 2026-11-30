'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { auctionContent } from '@/data/landing'

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: auctionContent.currency,
  maximumFractionDigits: 0,
})

export function AuctionWorkflow() {
  const [budget, setBudget] = useState<number>(auctionContent.initialBudget)
  const [role, setRole] = useState<'advertiser' | 'publisher'>('advertiser')
  const impressions = Math.round((budget / auctionContent.cpm) * 1000)
  const clicks = Math.round(impressions * auctionContent.ctr)
  const currency = (amount: number) => inrFormatter.format(amount)

  return (
    <section
      id="how-it-works"
      aria-labelledby="workflow-title"
      className="scroll-mt-24 bg-[var(--ra-dark)] text-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <header className="flex flex-col justify-between gap-5 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--ra-mint)]">
              {auctionContent.eyebrow}
            </p>
            <h2 id="workflow-title" className="mt-3 max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
              {auctionContent.title}
            </h2>
          </div>
          <p className="max-w-sm text-base leading-7 text-white/70">{auctionContent.description}</p>
        </header>

        <div className="relative mt-8">
          <div
            aria-hidden="true"
            className="absolute left-[10%] right-[10%] top-5 hidden h-px bg-white/15 lg:block"
          />
          <div
            aria-hidden="true"
            className="absolute left-[10%] top-[17px] z-10 hidden size-2 rounded-full bg-[var(--ra-mint)] lg:block motion-safe:animate-[ra-timeline-travel_5s_linear_infinite]"
          />
          <ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {auctionContent.steps.map((item) => (
              <li
                key={item.number}
                className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-5"
              >
                <span className="font-semibold tabular-nums text-[var(--ra-mint)]">{item.number}</span>
                <h3 className="mt-6 text-xl font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/70">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>

        <section
          id="estimator"
          aria-labelledby="estimator-title"
          className="mt-8 grid gap-6 rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-5 sm:p-6 lg:grid-cols-[0.8fr_1.2fr] lg:items-center"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2
                id="estimator-title"
                className="text-sm font-semibold uppercase tracking-[0.12em] text-white/75"
              >
                {auctionContent.estimatorTitle}
              </h2>
              <div role="group" aria-label={auctionContent.modeLabel} className="inline-flex rounded-full border border-white/15 p-0.5">
                {(['advertiser', 'publisher'] as const).map((value) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={role === value}
                    onClick={() => setRole(value)}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-mint)] ${
                      role === value
                        ? 'bg-[var(--ra-mint)] text-[var(--ra-ink)]'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    {value === 'advertiser' ? auctionContent.advertiserLabel : auctionContent.publisherLabel}
                  </button>
                ))}
              </div>
            </div>
            <p className="mt-3 text-2xl font-semibold tabular-nums tracking-tight text-white">
              {currency(budget)} <span className="text-sm font-normal text-white/70">{auctionContent.monthlyLabel}</span>
            </p>
            <label htmlFor="ra-budget-range" className="sr-only">{auctionContent.budgetLabel}</label>
            <input
              id="ra-budget-range"
              type="range"
              min={auctionContent.minBudget}
              max={auctionContent.maxBudget}
              step={auctionContent.budgetStep}
              value={budget}
              onChange={(event) => setBudget(Number(event.target.value))}
              className="mt-5 h-2 w-full cursor-pointer accent-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-mint)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ra-dark)]"
            />
            <div className="mt-2 flex justify-between text-xs tabular-nums text-white/60">
              <span>{currency(auctionContent.minBudget)}</span>
              <span>{currency(auctionContent.maxBudget)}</span>
            </div>
            <p className="mt-3 text-xs leading-5 text-white/60">{auctionContent.sampleLabel}</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 p-4">
              <p className="text-sm text-white/65">{auctionContent.impressionsLabel}</p>
              <p className="mt-2 text-2xl font-semibold tabular-nums text-white">
                {impressions.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 p-4">
              <p className="text-sm text-white/65">{auctionContent.clicksLabel}</p>
              <p className="mt-2 text-2xl font-semibold tabular-nums text-white">
                {clicks.toLocaleString('en-IN')}
              </p>
            </div>
            <p className="col-span-2 flex items-center justify-end gap-2 text-xs text-white/55">
              {role === 'advertiser' ? auctionContent.advertiserLabel : auctionContent.publisherLabel}
              <ArrowRight size={14} aria-hidden="true" />
              {auctionContent.monthlyLabel}
            </p>
          </div>
        </section>
        <div className="mt-8 flex justify-center">
          <Link
            href={auctionContent.startCampaignHref}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--ra-mint)] px-6 text-sm font-bold text-[var(--ra-ink)] transition-colors hover:bg-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-mint)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ra-dark)]"
          >
            {auctionContent.startCampaignLabel} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
