'use client'

import { useState } from 'react'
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

function RatingStrip() {
  return (
    <div className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-2">
      <div className="flex -space-x-2" aria-hidden="true">
        {heroContent.avatars.map((avatar, index) => (
          <span
            key={`${avatar}-${index}`}
            className="grid size-9 place-items-center rounded-full border-2 border-[var(--ra-bg)] bg-[var(--ra-soft)] text-xs font-bold text-[var(--ra-ink)]"
          >
            {avatar}
          </span>
        ))}
      </div>
      <p className="text-sm leading-6 text-[var(--ra-ink-secondary)]">
        <span className="font-bold text-[var(--ra-ink)]">{heroContent.rating}</span>{' '}
        {heroContent.ratingDescription}{' '}
        <span className="font-semibold text-[var(--ra-ink)]">{heroContent.brandCount}</span>{' '}
        {heroContent.ratingAudience}
      </p>
    </div>
  )
}

export function HeroContent({ hasHeroPhoto }: { hasHeroPhoto: boolean }) {
  const [role, setRole] = useState<'advertiser' | 'publisher'>('advertiser')
  const content = heroContent[role]

  return (
    <section
      id="overview"
      aria-labelledby="hero-title"
      className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-20 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 lg:px-8 lg:pb-28 lg:pt-24"
    >
      <div className="max-w-2xl">
        <div
          role="tablist"
          aria-label={heroContent.roleGroupLabel}
          className="inline-grid grid-cols-2 rounded-full border border-black/10 bg-white p-1 shadow-sm"
        >
          {(['advertiser', 'publisher'] as const).map((item) => (
            <button
              key={item}
              type="button"
              role="tab"
              aria-selected={role === item}
              onClick={() => setRole(item)}
              className={`min-h-10 rounded-full px-3 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)] sm:px-4 sm:text-sm ${
                role === item
                  ? 'bg-[var(--ra-dark)] text-white'
                  : 'text-[var(--ra-ink-secondary)] hover:text-[var(--ra-ink)]'
              }`}
            >
              {item === 'advertiser' ? heroContent.advertiserToggle : heroContent.publisherToggle}
            </button>
          ))}
        </div>

        <p className="mt-5 inline-flex max-w-full items-center rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-[var(--ra-ink)] shadow-sm sm:text-sm">
          {heroContent.eyebrowPrefix}
          <span aria-hidden="true" className="mx-2 text-[var(--ra-ink-secondary)]">·</span>
          <span>{PLATFORM_FEE_LABEL}</span>
        </p>

        <div key={role} className="animate-[ra-fade-up_220ms_ease-out_both]">
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--ra-ink-secondary)]">
            {content.eyebrow}
          </p>
          <h1
            id="hero-title"
            className="mt-3 max-w-xl text-[clamp(3.1rem,7vw,5.75rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-[var(--ra-ink)]"
          >
            {role === 'advertiser' ? (
              <>
                {heroContent.titleFirst}{' '}
                <span className="bg-gradient-to-r from-[var(--ra-violet)] to-[var(--ra-violet-end)] bg-clip-text text-transparent">
                  {heroContent.titleHighlight}
                </span>
              </>
            ) : content.headline}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-[var(--ra-ink-secondary)] sm:text-lg sm:leading-8">
            {content.description}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={content.href}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--ra-mint)] px-6 text-sm font-bold text-[var(--ra-ink)] transition-transform hover:-translate-y-0.5 hover:bg-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)] focus-visible:ring-offset-2"
            >
              {content.cta} <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link
              href={heroContent.secondaryHref}
              className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-sm font-semibold text-[var(--ra-ink)] transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)]"
            >
              <span className="grid size-8 place-items-center rounded-full border border-black/10 bg-white">
                <Play size={13} fill="currentColor" aria-hidden="true" />
              </span>
              {heroContent.secondaryAction}
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-3 border-t border-black/10 pt-4">
            {content.stats.map((stat) => (
              <div key={stat.label} className="min-w-0">
                <p className="truncate text-2xl font-semibold tabular-nums tracking-tight text-[var(--ra-ink)]">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs leading-5 text-[var(--ra-ink-secondary)] sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
          <RatingStrip />
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[660px] pb-10 sm:px-4 sm:pb-8">
        <div className="relative aspect-[0.98] overflow-hidden rounded-[2rem] border border-black/10 bg-[var(--ra-soft)] shadow-[0_24px_70px_rgba(17,24,39,0.12)] sm:aspect-[1.12] sm:rounded-[2.25rem]">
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
            <div className="absolute inset-0 grid place-items-center p-8 text-center">
              <p className="max-w-xs rounded-2xl border border-black/10 bg-white/90 px-5 py-4 text-sm leading-6 text-[var(--ra-ink-secondary)]">
                {heroContent.imagePlaceholderLabel}
              </p>
            </div>
          )}
          <div className="absolute left-5 top-5 rounded-full border border-white/60 bg-white/90 px-3 py-1.5 text-xs font-semibold text-[var(--ra-ink)]">
            {heroContent.indiaFirstLabel}
          </div>
        </div>

        <div className="absolute -bottom-2 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border border-black/10 bg-white px-4 py-3 text-xs font-semibold text-[var(--ra-ink)] shadow-[0_12px_35px_rgba(17,24,39,0.12)] sm:bottom-4 sm:left-8 sm:translate-x-0 sm:px-5 sm:text-sm">
          {heroContent.approvalBadge}
        </div>
        <YieldWidget />
      </div>
    </section>
  )
}
