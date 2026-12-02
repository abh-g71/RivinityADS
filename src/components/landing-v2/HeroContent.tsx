'use client'

import Link from 'next/link'
import { ArrowRight, Play } from 'lucide-react'
import { HeroComposer } from '@/components/landing-v2/HeroComposer'

export function HeroContent() {
  return (
    <section
      id="overview"
      aria-labelledby="hero-title"
      className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:px-8 lg:pb-24 lg:pt-20"
    >
      <div className="max-w-2xl">
        <h1
          id="hero-title"
          className="mt-0 max-w-2xl text-[clamp(3rem,4.8vw,4rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-[var(--ra-ink)]"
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
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#38BDF8] px-6 text-sm font-bold text-slate-900 transition-transform hover:-translate-y-0.5 hover:bg-[#0EA5E9] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)] focus-visible:ring-offset-2"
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

      <HeroComposer />
    </section>
  )
}
