'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Play } from 'lucide-react'
import { heroContent, PLATFORM_FEE_LABEL } from '@/data/landing'

function YieldWidget() {
  const maxValue = Math.max(...heroContent.chartValues)
  const barWidth = 19
  const barGap = 9

  return (
    <div className="absolute -bottom-5 right-3 z-10 w-[min(13.5rem,calc(100%-1.5rem))] rounded-3xl border border-black/10 bg-white p-4 shadow-[0_16px_45px_rgba(17,24,39,0.13)] sm:-right-5 sm:bottom-7">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[var(--ra-ink-secondary)]">{heroContent.yieldLabel}</p>
          <p className="mt-1 text-2xl font-bold tracking-[-0.03em] text-[var(--ra-ink)]">
            {heroContent.yieldValue}
          </p>
        </div>
        <span className="rounded-full bg-[var(--ra-mint)]/50 px-2.5 py-1 text-[11px] font-semibold text-[var(--ra-ink)]">
          {heroContent.estimatedLabel}
        </span>
      </div>
      <p className="sr-only">{heroContent.chartLabel}</p>
      <svg
        aria-hidden="true"
        viewBox={`0 0 ${heroContent.chartValues.length * (barWidth + barGap) - barGap} 72`}
        className="mt-3 h-16 w-full"
      >
        <defs>
          <linearGradient id="ra-hero-yield-bars" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#6EE7B7" />
            <stop offset="100%" stopColor="#A78BFA" />
          </linearGradient>
        </defs>
        {heroContent.chartValues.map((value, index) => {
          const height = Math.max(8, (value / maxValue) * 55)
          const x = index * (barWidth + barGap)
          return (
            <g key={heroContent.chartMonths[index]}>
              <rect
                x={x}
                y={62 - height}
                width={barWidth}
                height={height}
                rx="7"
                fill="url(#ra-hero-yield-bars)"
              />
              <text
                x={x + barWidth / 2}
                y="71"
                textAnchor="middle"
                fontSize="8"
                fill="#4B5563"
              >
                {heroContent.chartMonths[index]}
              </text>
            </g>
          )
        })}
      </svg>
      <span className="mt-1 block text-[10px] font-medium text-[var(--ra-ink-secondary)]">
        {heroContent.sampleLabel}
      </span>
    </div>
  )
}

export function HeroContent({ hasHeroPhoto }: { hasHeroPhoto: boolean }) {
  // TODO: verify the sample budget displayed in the hero campaign preview.
  return (
    <section
      id="overview"
      aria-labelledby="hero-title"
      className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-8 lg:pb-24 lg:pt-24"
    >
      <div className="max-w-2xl">
        <p className="inline-flex max-w-full items-center rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-[var(--ra-ink)] shadow-sm sm:text-sm">
          Direct Global Ad Exchange · {PLATFORM_FEE_LABEL}
        </p>

        <h1
          id="hero-title"
          className="mt-7 max-w-2xl text-[clamp(3rem,4.8vw,4rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-[var(--ra-ink)]"
        >
          Reach the right people.
          <span className="block bg-gradient-to-r from-[#7C3AED] to-[#9333EA] bg-clip-text text-transparent">
            Anywhere.
          </span>
        </h1>
        <p className="mt-5 max-w-xl text-base leading-7 text-[var(--ra-ink-secondary)] sm:text-lg sm:leading-8">
          Target audiences by city or region worldwide. Fund instantly by card, UPI, or wallet, and pay publishers directly.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href="/campaigns/new"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#6EE7B7] px-6 text-sm font-bold text-[var(--ra-ink)] transition-transform hover:-translate-y-0.5 hover:bg-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)] focus-visible:ring-offset-2"
          >
            Explore platform <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link
            href="/#how-it-works"
            className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-sm font-semibold text-[var(--ra-ink)] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)]"
          >
            <span className="grid size-8 place-items-center rounded-full border border-black/10 bg-white">
              <Play size={13} fill="currentColor" aria-hidden="true" />
            </span>
            See how it works
          </Link>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[660px] px-2 pb-10 pt-4 sm:px-4 sm:pb-8 lg:pt-8">
        <div className="absolute -inset-x-5 inset-y-0 rounded-[3rem] bg-[radial-gradient(ellipse_at_55%_45%,rgba(196,181,253,0.38),rgba(209,250,229,0.38)_45%,transparent_75%)] blur-2xl" aria-hidden="true" />
        <div className="relative aspect-[0.98] overflow-hidden rounded-3xl border border-black/10 bg-gradient-to-br from-[#F5F3FF] via-white to-[#ECFDF5] shadow-[0_24px_70px_rgba(17,24,39,0.12)] sm:aspect-[1.12]">
          {hasHeroPhoto ? (
            <>
              <Image
                src={heroContent.imageSrc}
                alt={heroContent.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 660px"
                className="object-cover"
                loading="eager"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--ra-ink)]/25 via-transparent to-white/10" />
            </>
          ) : (
            <div className="absolute inset-0 overflow-hidden p-6 sm:p-8">
              <div className="absolute -right-10 -top-8 size-56 rounded-full bg-violet-200/70 blur-3xl" />
              <div className="absolute -bottom-16 -left-12 size-64 rounded-full bg-emerald-100/90 blur-3xl" />
              <div className="relative flex h-full flex-col justify-between rounded-[1.35rem] border border-white/80 bg-white/45 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-sm sm:p-7">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ra-ink-secondary)]">Campaign studio</span>
                  <span className="text-xs font-medium text-[var(--ra-ink-secondary)]">Sample</span>
                </div>
                <div className="mx-auto grid w-full max-w-[23rem] gap-3">
                  <div className="rounded-2xl border border-white bg-white/85 p-4 shadow-[0_12px_30px_rgba(17,24,39,0.07)]">
                    <div>
                      <span className="text-xs font-medium text-[var(--ra-ink-secondary)]">Global reach</span>
                    </div>
                    <div className="mt-3 flex items-end gap-1.5" aria-hidden="true">
                      {[32, 46, 39, 62, 52, 78, 66, 92, 75, 100, 84, 112].map((height, index) => (
                        <span
                          key={index}
                          className="flex-1 rounded-t-md bg-gradient-to-t from-violet-300 to-emerald-300"
                          style={{ height: `${height}px` }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl border border-white bg-white/85 p-4 shadow-[0_12px_30px_rgba(17,24,39,0.07)]">
                      <span className="text-xs text-[var(--ra-ink-secondary)]">Monthly budget</span>
                      <p className="mt-1 text-lg font-semibold">₹1,20,000</p>
                    </div>
                    <div className="rounded-2xl border border-white bg-white/85 p-4 shadow-[0_12px_30px_rgba(17,24,39,0.07)]">
                      <span className="text-xs text-[var(--ra-ink-secondary)]">Campaign status</span>
                      <p className="mt-1 text-lg font-semibold">Draft</p>
                    </div>
                  </div>
                </div>
                <p className="text-xs font-medium text-[var(--ra-ink-secondary)]">Sample campaign plan. Values are illustrative.</p>
              </div>
            </div>
          )}
        </div>

        <YieldWidget />
      </div>
    </section>
  )
}
