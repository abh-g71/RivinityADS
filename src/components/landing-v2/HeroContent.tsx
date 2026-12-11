'use client'

import Link from 'next/link'
import { ArrowRight, Play } from 'lucide-react'
import { HeroComposer } from '@/components/landing-v2/HeroComposer'

export function HeroContent() {
  return (
    <section
      id="overview"
      aria-labelledby="hero-title"
      className="mx-auto flex w-full max-w-7xl scroll-mt-[104px] flex-col items-center px-4 pt-24 pb-10 text-center sm:px-6 lg:px-8 lg:pt-9 lg:pb-6"
    >
      <div className="mx-auto max-w-4xl">
        <h1
          id="hero-title"
          className="landing-load-headline landing-hero-heading mx-auto mt-0 max-w-4xl text-[clamp(32px,4.17vw,60px)] font-semibold leading-[1] tracking-[-0.045em] text-[var(--landing-heading)]"
        >
          Reach the right people.
          <span className="block text-[var(--landing-heading)]">
            Anywhere.
          </span>
        </h1>
        <p className="landing-load-subcopy landing-subcopy mx-auto !mt-2 text-[var(--landing-body)]">
          Target audiences by city or region worldwide. Fund by card, UPI, or wallet, and pay publishers directly.
        </p>
        <div className="landing-load-actions relative isolate mt-5 flex flex-wrap items-center justify-center gap-3">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-24 w-[min(90vw,420px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.24)_0%,rgba(251,146,60,0.11)_48%,rgba(255,255,255,0)_74%)] blur-2xl"
          />
          <Link
            href="/campaigns/new"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--landing-primary)] px-6 text-sm font-semibold text-[var(--landing-primary-foreground)] shadow-[0_6px_18px_rgba(249,115,22,0.2)] transition-transform hover:-translate-y-0.5 hover:bg-[#EA580C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--landing-primary)] focus-visible:ring-offset-2"
          >
            Explore platform <ArrowRight size={17} aria-hidden="true" />
          </Link>
          <Link
            href="/#how-it-works"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/75 bg-white/55 px-6 text-sm font-semibold text-[var(--landing-heading)] backdrop-blur-xl backdrop-saturate-150 shadow-[0_6px_22px_rgba(15,23,42,0.08),0_0_0_1px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] transition-all hover:border-orange-200/80 hover:bg-white/75 hover:shadow-[0_10px_28px_rgba(15,23,42,0.12),0_0_0_1px_rgba(249,115,22,0.16),inset_0_1px_0_rgba(255,255,255,0.95)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--landing-primary)]"
          >
            <span className="grid size-8 place-items-center rounded-full border border-white/85 bg-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
              <Play size={13} fill="currentColor" aria-hidden="true" />
            </span>
            See how it works
          </Link>
        </div>
      </div>

      <HeroComposer />
    </section>
  )
}
