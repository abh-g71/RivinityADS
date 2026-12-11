'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useInView, useReducedMotion } from 'motion/react'
import type { Variants } from 'motion/react'
import { ArrowRight, Check, Copy, LoaderCircle } from 'lucide-react'

const CTR = 0.012 // Example only; this is not a verified campaign rate.
const PUBLISHER_PAYOUT_SHARE = 0.7 // Example only; actual publisher payout rates are not connected.
const MIN_BUDGET = 5_000
const MAX_BUDGET = 500_000
const BUDGET_STEP = 5_000
const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1]

const regions = [
  { name: 'North America', cpm: 120, reach: '42M' },
  { name: 'Europe', cpm: 105, reach: '38M' },
  { name: 'APAC', cpm: 85, reach: '64M' },
] as const

const currencyFormatter = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 })
const numberFormatter = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })

function useCardVariants() {
  const reduce = useReducedMotion() ?? false
  return useMemo(() => {
    const card: Variants = {
      hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 20 },
      show: (order: number = 0) => ({
        opacity: 1,
        ...(reduce ? {} : { y: 0 }),
        transition: { duration: reduce ? 0.15 : 0.55, ease: EASE, delay: order * 0.07 },
      }),
    }
    return { card }
  }, [reduce])
}

function cardMotion(variants: Variants, order: number) {
  return { variants, custom: order, initial: 'hidden' as const, whileInView: 'show' as const, viewport: { once: true, amount: 0.16 } }
}

function ExampleLabel() {
  return <span className="shrink-0 text-[11px] font-medium text-[var(--ra-ink-secondary)]">Example data</span>
}

function PaperSketch({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden ${className}`}>
      <Image src={src} alt={alt} fill sizes="(max-width: 639px) 90vw, (max-width: 1023px) 46vw, 40vw" style={{ filter: 'brightness(1.12)' }} className="object-contain mix-blend-multiply" />
    </div>
  )
}

function RegionCard({ selectedRegion, onSelect }: { selectedRegion: number; onSelect: (index: number) => void }) {
  const { card } = useCardVariants()
  const region = regions[selectedRegion]

  return (
    <motion.article {...cardMotion(card, 1)} className="flex min-h-0 min-w-0 flex-col gap-3 overflow-hidden rounded-3xl border border-black/8 bg-[#FAF9F6] p-4 shadow-[0_12px_35px_rgba(0,0,0,0.07)] lg:h-full">
      <div className="flex items-center justify-between gap-3">
        <h2 className="!text-lg !font-semibold">Target region</h2>
        <ExampleLabel />
      </div>
      <div className="grid min-w-0 flex-1 items-center gap-4 md:grid-cols-[minmax(0,1.15fr)_minmax(180px,0.85fr)]">
        <div className="flex min-w-0 flex-col gap-3">
          <div role="group" aria-label="Choose a campaign region" className="flex flex-wrap gap-1.5">
            {regions.map((item, index) => (
              <button key={item.name} type="button" aria-pressed={selectedRegion === index} onClick={() => onSelect(index)} className={`min-h-8 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-green)] ${selectedRegion === index ? 'border-black bg-black text-white' : 'border-black/10 bg-white text-black/65 hover:text-black'}`}>
                {item.name}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
            <p className="text-sm font-semibold tabular-nums">₹{region.cpm} CPM</p>
            <p className="text-xs text-[var(--ra-ink-secondary)]">{region.reach} example reach</p>
          </div>
        </div>
        <PaperSketch src="/bento/region.webp" alt="Hand-drawn map with a highlighted campaign target" className="h-36 w-full sm:h-40 lg:h-28" />
      </div>
    </motion.article>
  )
}

function BudgetChart({ budget, cpm, maxImpressions }: { budget: number; cpm: number; maxImpressions: number }) {
  const points = Array.from({ length: 9 }, (_, index) => {
    const x = 22 + index * 32
    const value = (index / 8) * MAX_BUDGET
    const impressions = (value / cpm) * 1_000
    const y = 82 - (impressions / maxImpressions) * 64
    return `${x},${y}`
  }).join(' ')
  const selectedX = 22 + ((budget - MIN_BUDGET) / (MAX_BUDGET - MIN_BUDGET)) * 256
  const selectedY = 82 - (((budget / cpm) * 1_000) / maxImpressions) * 64

  return (
    <div className="flex min-h-0 flex-1 flex-col rounded-xl border border-black/8 bg-white px-3 pb-2 pt-2">
      <div className="mb-1 flex items-center justify-between gap-2"><p className="text-xs font-semibold">Impressions by budget</p><span className="text-[10px] text-black/50">Example estimate</span></div>
      <svg viewBox="0 0 300 100" preserveAspectRatio="none" role="img" aria-label={`Estimated impressions increase with campaign budget. At ${currencyFormatter.format(budget)}: ${numberFormatter.format(Math.round((budget / cpm) * 1000))} impressions.`} className="min-h-0 w-full flex-1 overflow-hidden">
        {[18, 50, 82].map((y) => <line key={y} x1="22" x2="278" y1={y} y2={y} stroke="rgba(0,0,0,0.08)" strokeDasharray="3 4" />)}
        <line x1="22" x2="22" y1="12" y2="82" stroke="rgba(0,0,0,0.2)" />
        <line x1="22" x2="278" y1="82" y2="82" stroke="rgba(0,0,0,0.2)" />
        <polyline points={points} fill="none" stroke="var(--ra-green)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <line x1={selectedX} x2={selectedX} y1="14" y2="82" stroke="rgba(0,0,0,0.32)" strokeDasharray="3 3" />
        <circle cx={selectedX} cy={selectedY} r="5" fill="white" stroke="var(--ra-green)" strokeWidth="3" />
      </svg>
      <div className="flex justify-between pl-5 text-[10px] tabular-nums text-black/50"><span>{currencyFormatter.format(MIN_BUDGET)}</span><span>Budget</span><span>{currencyFormatter.format(MAX_BUDGET)}</span></div>
    </div>
  )
}

function EstimatorCard({ selectedRegion }: { selectedRegion: number }) {
  const { card } = useCardVariants()
  const [budget, setBudget] = useState(100_000)
  const [role, setRole] = useState<'advertiser' | 'publisher'>('advertiser')
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })
  const cpm = regions[selectedRegion].cpm
  const impressions = Math.round((budget / cpm) * 1_000)
  const clicks = Math.round(impressions * CTR)
  const publisherEarnings = Math.round(impressions * (cpm * PUBLISHER_PAYOUT_SHARE / 1_000))
  const maxImpressions = MAX_BUDGET / cpm * 1_000

  return (
    <motion.article ref={ref} {...cardMotion(card, 0)} id="estimator" aria-labelledby="estimator-title" className="flex min-h-0 min-w-0 scroll-mt-[104px] flex-col gap-3 overflow-hidden rounded-3xl border border-black/8 bg-[#FAF9F6] p-4 shadow-[0_16px_45px_rgba(0,0,0,0.08)] lg:h-full lg:scroll-mt-[112px]">
      <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-[minmax(0,1fr)_112px] sm:gap-3">
        <div><h2 id="estimator-title" className="!text-lg !font-semibold">Budget &amp; Yield Estimator</h2><span className="mt-1 block text-[11px] font-medium text-[var(--ra-ink-secondary)]">Example data · {regions[selectedRegion].name}</span></div>
        <PaperSketch src="/bento/estimator.webp" alt="Hand-drawn advertiser estimating a campaign from a phone" className="h-20 w-full" />
      </div>

      <div role="group" aria-label="Choose estimator view" className="inline-flex w-fit rounded-full border border-black/8 bg-white p-0.5">
        {(['advertiser', 'publisher'] as const).map((value) => <button key={value} type="button" aria-pressed={role === value} onClick={() => setRole(value)} className={`min-h-8 rounded-full px-3.5 text-xs font-semibold capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-green)] ${role === value ? 'bg-black text-white' : 'text-black/60 hover:text-black'}`}>{value}</button>)}
      </div>
      <div className="rounded-xl bg-white p-2">
        <div className="flex items-end justify-between gap-2"><div><label htmlFor="ra-budget-range" className="text-[11px] font-medium text-[var(--ra-ink-secondary)]">Campaign budget</label><p className="text-lg font-semibold tabular-nums tracking-tight">{currencyFormatter.format(budget)}</p></div><span className="pb-1 text-[10px] text-black/50">INR</span></div>
        <input id="ra-budget-range" type="range" min={MIN_BUDGET} max={MAX_BUDGET} step={BUDGET_STEP} value={budget} onChange={(event) => setBudget(Number(event.target.value))} className="mt-2 h-2 w-full cursor-pointer accent-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-green)] focus-visible:ring-offset-2" />
        <div className="mt-0.5 flex justify-between text-[10px] tabular-nums text-[var(--ra-ink-secondary)]"><span>{currencyFormatter.format(MIN_BUDGET)}</span><span>{currencyFormatter.format(MAX_BUDGET)}</span></div>
      </div>

      <BudgetChart budget={budget} cpm={cpm} maxImpressions={maxImpressions} />
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-white p-2"><p className="text-[10px] text-black/55">Estimated impressions</p><p className="text-sm font-semibold tabular-nums">{numberFormatter.format(inView ? impressions : 0)}</p></div>
        <div className="rounded-xl bg-white p-2"><p className="text-[10px] text-black/55">{role === 'advertiser' ? 'Estimated clicks' : 'Publisher earnings'}</p><p className="text-sm font-semibold tabular-nums">{role === 'advertiser' ? numberFormatter.format(inView ? clicks : 0) : currencyFormatter.format(inView ? publisherEarnings : 0)}</p></div>
      </div>
      {role === 'publisher' && <p className="mt-2 text-[10px] leading-4 text-black/55">Illustrative 70% publisher share of modeled CPM; actual payout rates are not connected.</p>}
    </motion.article>
  )
}

const PUBLISHER_TAG = '<div class="rva-ad-slot" data-placement="pub-slot-001"></div>\n<script async src="https://cdn.rivinityads.example/ads.js" data-placement="pub-slot-001"></script>'
const PUBLISHER_TAG_PREVIEW = '<div data-placement="pub-slot-001"></div>\n<script async src="/ads.js"\n  data-placement="pub-slot-001"></script>'

function PublisherStudioCard() {
  const { card } = useCardVariants()
  const [copyStatus, setCopyStatus] = useState('')

  async function copyTag() {
    try {
      await navigator.clipboard.writeText(PUBLISHER_TAG)
      setCopyStatus('Tag copied.')
    } catch {
      setCopyStatus('Clipboard unavailable. Select and copy the sample tag.')
    }
  }

  return (
    <motion.article {...cardMotion(card, 2)} className="flex h-full min-h-0 min-w-0 flex-col justify-between overflow-hidden rounded-3xl border border-black/12 bg-[#FAF9F6] p-4 shadow-[0_10px_28px_rgba(0,0,0,0.05)] lg:p-3.5">
      <div className="flex min-h-0 flex-col gap-2">
        <div className="flex items-center justify-between gap-3"><h2 className="!text-lg !font-semibold">Publisher tag</h2><ExampleLabel /></div>
        <PaperSketch src="/bento/tag.webp" alt="Hand-drawn publisher viewing an ad placement on a laptop" className="h-20 w-full lg:h-12" />
        <div className="overflow-hidden rounded-xl border border-black/12 bg-white">
          <div className="flex items-center justify-between gap-2 border-b border-black/8 px-2 py-1"><p role={copyStatus ? 'status' : undefined} className="text-[10px] font-semibold">{copyStatus || 'Sample placement code'}</p><button type="button" onClick={copyTag} className="inline-flex min-h-7 shrink-0 items-center gap-1 rounded-md border border-black/12 px-2 text-[10px] font-semibold hover:bg-black/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-green)]"><Copy size={12} aria-hidden="true" />Copy</button></div>
          <pre className="overflow-hidden whitespace-pre-wrap break-all bg-black p-2 text-[9px] leading-3 text-white"><code>{PUBLISHER_TAG_PREVIEW}</code></pre>
        </div>
        <p className="text-[9px] leading-3 text-[var(--ra-ink-secondary)]">Sample only; the reserved .example delivery endpoint is not connected.</p>
      </div>
      <Link href="/publisher/placements" className="group inline-flex w-fit items-center gap-1.5 pt-2 text-xs font-semibold text-[var(--ra-ink)] hover:text-[var(--ra-green)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-green)]">Open script studio <ArrowRight size={13} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></Link>
    </motion.article>
  )
}

const PREFLIGHT_CHECKS = ['Format', 'Policy', 'Landing page'] as const
type CheckStatus = 'queued' | 'checking' | 'passed'

function PreFlightCard() {
  const { card } = useCardVariants()
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.25 })
  const [checkState, setCheckState] = useState<Record<(typeof PREFLIGHT_CHECKS)[number], CheckStatus>>({ Format: 'queued', Policy: 'queued', 'Landing page': 'queued' })

  useEffect(() => {
    if (!inView) return
    const timers: number[] = []
    PREFLIGHT_CHECKS.forEach((label, index) => {
      timers.push(window.setTimeout(() => setCheckState((current) => ({ ...current, [label]: 'checking' })), index * 650))
      timers.push(window.setTimeout(() => setCheckState((current) => ({ ...current, [label]: 'passed' })), index * 650 + 420))
    })
    return () => timers.forEach(window.clearTimeout)
  }, [inView])

  return (
    <motion.article ref={ref} {...cardMotion(card, 3)} className="flex h-full min-h-0 min-w-0 flex-col justify-between overflow-hidden rounded-3xl border border-black/12 bg-[#FAF9F6] p-4 shadow-[0_10px_28px_rgba(0,0,0,0.05)] lg:p-3.5">
      <div className="flex min-h-0 flex-col gap-2">
        <div className="flex items-center justify-between gap-3"><h2 className="!text-lg !font-semibold">Creative checks</h2><ExampleLabel /></div>
        <PaperSketch src="/bento/checks.webp" alt="Hand-drawn creative being reviewed on a checklist" className="h-20 w-full lg:h-12" />
        <ul aria-label="Sample creative checks" className="space-y-1">
          {PREFLIGHT_CHECKS.map((label) => {
            const status = checkState[label]
            return <li key={label} className="flex items-center justify-between gap-3 text-[11px]"><span className="flex items-center gap-2"><span className={`grid size-5 place-items-center rounded-full ${status === 'passed' ? 'bg-[var(--ra-green)] text-white' : status === 'checking' ? 'bg-black/8 text-black' : 'bg-black/5 text-black/35'}`}>{status === 'passed' ? <Check size={12} strokeWidth={3} aria-hidden="true" /> : status === 'checking' ? <LoaderCircle size={12} className="animate-spin" aria-hidden="true" /> : <span className="size-1.5 rounded-full bg-current" />}</span>{label}</span><span className="text-[10px] font-medium text-black/50">{status === 'passed' ? 'Passed' : status === 'checking' ? 'Checking' : 'Queued'}</span></li>
          })}
        </ul>
        <p className="text-[9px] leading-3 text-[var(--ra-ink-secondary)]">Example preview only; every creative is reviewed before it goes live.</p>
      </div>
      <Link href="/ad-tester" className="group inline-flex w-fit items-center gap-2 pt-2 text-xs font-semibold text-[var(--ra-ink)] hover:text-[var(--ra-green)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-green)]">Test an ad <ArrowRight size={13} aria-hidden="true" className="transition-transform group-hover:translate-x-1" /></Link>
    </motion.article>
  )
}

export function FeatureBento() {
  const [selectedRegion, setSelectedRegion] = useState(0)

  return (
    <section id="consoles" aria-label="RivinityADS platform tools" className="mx-auto w-full max-w-7xl scroll-mt-[104px] px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-4">
      <div className="grid min-h-0 grid-cols-1 items-stretch gap-4 lg:min-h-[clamp(500px,calc(100svh-124px),600px)] lg:grid-cols-2 lg:grid-rows-[minmax(0,0.86fr)_minmax(0,1.14fr)] lg:gap-3">
        <div className="min-h-0 lg:col-start-1 lg:col-end-2 lg:row-start-1 lg:row-end-3 lg:h-full"><EstimatorCard selectedRegion={selectedRegion} /></div>
        <div className="min-h-0 lg:col-start-2 lg:col-end-3 lg:row-start-1 lg:row-end-2 lg:h-full"><RegionCard selectedRegion={selectedRegion} onSelect={setSelectedRegion} /></div>
        <div className="grid min-h-0 min-w-0 grid-cols-1 items-stretch gap-4 lg:col-start-2 lg:col-end-3 lg:row-start-2 lg:row-end-3 lg:h-full lg:grid-cols-2 lg:gap-3">
          <div className="lg:col-start-1 lg:row-start-1 lg:h-full"><PublisherStudioCard /></div>
          <div className="lg:col-start-2 lg:row-start-1 lg:h-full"><PreFlightCard /></div>
        </div>
      </div>
    </section>
  )
}
