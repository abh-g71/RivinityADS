import { existsSync } from 'node:fs'
import { join } from 'node:path'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Play } from 'lucide-react'
import { heroContent, landingUiText, PLATFORM_FEE_LABEL } from '@/lib/data'

const hasHeroPhoto = existsSync(
  join(process.cwd(), 'public', 'images', 'hero-photo.jpg'),
)

function YieldWidget() {
  const { chartLabel, chartMonths, chartValues, yieldLabel, yieldValue } = heroContent
  const maxValue = Math.max(...chartValues)
  const barWidth = 19
  const barGap = 9

  return (
    <div className="absolute -bottom-5 right-3 z-10 w-[min(13.5rem,calc(100%-1.5rem))] rounded-3xl border border-black/10 bg-white p-4 shadow-[0_16px_45px_rgba(17,24,39,0.13)] sm:-right-5 sm:bottom-7">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-editorial-secondary">{yieldLabel}</p>
          <p
            className="mt-1 text-2xl font-bold tracking-[-0.03em] text-editorial-ink"
            style={{ fontFamily: 'var(--font-jakarta)' }}
          >
            {yieldValue}
          </p>
        </div>
        <span className="rounded-full bg-editorial-mint/50 px-2.5 py-1 text-[11px] font-semibold text-editorial-ink">
          {landingUiText.estimatedLabel}
        </span>
      </div>
      <svg
        aria-label={chartLabel}
        role="img"
        viewBox={`0 0 ${chartValues.length * (barWidth + barGap) - barGap} 72`}
        className="mt-3 h-16 w-full"
      >
        <defs>
          <linearGradient id="hero-yield-bars" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#6EE7B7" />
            <stop offset="100%" stopColor="#A78BFA" />
          </linearGradient>
        </defs>
        {chartValues.map((value, index) => {
          const height = Math.max(8, (value / maxValue) * 55)
          const x = index * (barWidth + barGap)
          return (
            <g key={chartMonths[index]}>
              <rect
                x={x}
                y={62 - height}
                width={barWidth}
                height={height}
                rx="7"
                fill="url(#hero-yield-bars)"
              />
              <text
                x={x + barWidth / 2}
                y="71"
                textAnchor="middle"
                fontSize="8"
                fill="#4B5563"
              >
                {chartMonths[index]}
              </text>
            </g>
          )
        })}
      </svg>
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
            className="grid size-9 place-items-center rounded-full border-2 border-editorial-page bg-editorial-soft text-xs font-bold text-editorial-ink"
          >
            {avatar}
          </span>
        ))}
      </div>
      <p className="text-sm leading-6 text-editorial-secondary">
        <span className="font-bold text-editorial-ink">{heroContent.rating}</span>{' '}
        {heroContent.ratingDescription}{' '}
        <span className="font-semibold text-editorial-ink">{heroContent.brandCount}</span>{' '}
        {heroContent.ratingAudience}
      </p>
    </div>
  )
}

export function Hero() {
  return (
    <section
      id="overview"
      aria-labelledby="hero-title"
      className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-20 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 lg:px-8 lg:pb-28 lg:pt-24"
    >
      <div className="max-w-2xl">
        <p className="inline-flex max-w-full items-center rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-semibold tracking-wide text-editorial-ink shadow-sm sm:text-sm">
          {heroContent.eyebrowPrefix}
          <span aria-hidden="true" className="mx-2 text-editorial-secondary">·</span>
          <span>{PLATFORM_FEE_LABEL}</span>
        </p>

        <h1
          id="hero-title"
          className="mt-7 text-[clamp(3.1rem,7vw,5.75rem)] font-semibold leading-[1.04] tracking-[-0.045em] text-editorial-ink"
          style={{ fontFamily: 'var(--font-jakarta)' }}
        >
          {heroContent.titleFirst}{' '}
          <span className="bg-gradient-to-r from-editorial-violet to-editorial-violet-end bg-clip-text text-transparent">
            {heroContent.titleHighlight}
          </span>
        </h1>

        <p className="mt-6 max-w-xl text-base leading-7 text-editorial-secondary sm:text-lg sm:leading-8">
          {heroContent.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href={heroContent.primaryHref}
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-editorial-mint px-6 text-sm font-bold text-editorial-ink transition-transform hover:-translate-y-0.5 hover:bg-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-editorial-violet focus-visible:ring-offset-2"
          >
            {heroContent.primaryAction} <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link
            href={heroContent.secondaryHref}
            className="inline-flex min-h-12 items-center gap-2 rounded-full px-4 text-sm font-semibold text-editorial-ink transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-editorial-violet"
          >
            <span className="grid size-8 place-items-center rounded-full border border-black/10 bg-white">
              <Play size={13} fill="currentColor" aria-hidden="true" />
            </span>
            {heroContent.secondaryAction}
          </Link>
        </div>

        <RatingStrip />
      </div>

      <div className="relative mx-auto w-full max-w-[660px] pb-10 sm:px-4 sm:pb-8">
        <div className="relative aspect-[0.98] overflow-hidden rounded-[2rem] border border-black/10 bg-editorial-soft shadow-[0_24px_70px_rgba(17,24,39,0.12)] sm:aspect-[1.12] sm:rounded-[2.25rem]">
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
              <div className="absolute inset-0 bg-gradient-to-t from-editorial-ink/25 via-transparent to-white/10" />
            </>
          ) : (
            <div className="absolute inset-0 grid place-items-center p-8 text-center">
              <p className="max-w-xs rounded-2xl border border-black/10 bg-white/90 px-5 py-4 text-sm leading-6 text-editorial-secondary">
                {heroContent.imagePlaceholderLabel}
              </p>
            </div>
          )}
          <div className="absolute left-5 top-5 rounded-full border border-white/60 bg-white/90 px-3 py-1.5 text-xs font-semibold text-editorial-ink backdrop-blur-sm">
            {landingUiText.indiaFirstLabel}
          </div>
        </div>

        <div className="absolute -bottom-2 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border border-black/10 bg-white px-4 py-3 text-xs font-semibold text-editorial-ink shadow-[0_12px_35px_rgba(17,24,39,0.12)] sm:bottom-4 sm:left-8 sm:translate-x-0 sm:px-5 sm:text-sm">
          {heroContent.approvalBadge}
        </div>
        <YieldWidget />
      </div>
    </section>
  )
}
