'use client'

import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import Link from 'next/link'
import {
  ArrowUpRight,
  BarChart3,
  Check,
  CircleDollarSign,
  Code2,
  CreditCard,
  Globe2,
  LayoutDashboard,
  MapPin,
  Megaphone,
  MousePointer2,
  Play,
  ShieldCheck,
  Wallet,
} from 'lucide-react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { publisherAdFormats } from '@/data/publisher'

const launchStages = [
  {
    title: 'Fund',
    detail: 'Add funds to your advertiser account.',
    icon: Wallet,
    gradient: 'from-orange-100 via-orange-50 to-amber-50',
    iconStyle: 'bg-orange-200/80 text-orange-700',
  },
  {
    title: 'Target',
    detail: 'Choose regions and ad placements.',
    icon: MapPin,
    gradient: 'from-pink-100 via-rose-50 to-pink-50',
    iconStyle: 'bg-pink-200/80 text-pink-700',
  },
  {
    title: 'Go live',
    detail: 'Submit your campaign for review.',
    icon: Play,
    gradient: 'from-violet-100 via-purple-50 to-fuchsia-50',
    iconStyle: 'bg-violet-200/80 text-violet-700',
  },
] as const

const statuses = [
  { label: 'Spring launch preview', status: 'Active', tone: 'bg-emerald-100 text-emerald-700' },
  { label: 'Product awareness demo', status: 'Pending', tone: 'bg-orange-100 text-orange-700' },
  { label: 'Store visits sample', status: 'Paused', tone: 'bg-slate-100 text-black/60' },
] as const

const flowSteps = [
  { title: 'Submit', detail: 'Send a campaign for review.' },
  { title: 'Review', detail: 'Campaign details are checked.' },
  { title: 'Live', detail: 'An approved campaign can run.' },
] as const

function ProductSectionHeading({ title, description }: { title: string; description: string }) {
  return (
    <header className="mx-auto mb-9 max-w-3xl text-center sm:mb-12 lg:mb-5">
      <h2 className="!text-3xl !font-semibold tracking-tight text-[var(--landing-heading)] sm:!text-4xl">{title}</h2>
      <p className="mx-auto mt-3 max-w-2xl text-sm text-[var(--landing-body)] sm:text-base lg:mt-2">{description}</p>
    </header>
  )
}

function EntranceCard({
  children,
  index,
  className = '',
}: {
  children: ReactNode
  index: number
  className?: string
}) {
  const reducedMotion = useReducedMotion() ?? false
  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reducedMotion ? 0 : 0.4, delay: reducedMotion ? 0 : index * 0.06 }}
      className={className}
    >
      {children}
    </motion.article>
  )
}

function ExampleTag({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium ${
        dark ? 'bg-white/10 text-white/80' : 'bg-slate-100 text-black/60'
      }`}
    >
      Example data
    </span>
  )
}

function ToolCard({
  title,
  description,
  icon: Icon,
  children,
  className = '',
  index,
}: {
  title: string
  description: string
  icon: typeof BarChart3
  children: ReactNode
  className?: string
  index: number
}) {
  return (
    <EntranceCard
      index={index}
      className={`flex min-h-[230px] flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.045)] sm:p-6 lg:min-h-[200px] lg:p-4 ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="!text-lg !font-semibold text-[var(--landing-heading)]">{title}</h3>
          <p className="mt-1 text-sm leading-5 text-[var(--landing-body)]">{description}</p>
        </div>
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-orange-50 text-orange-500" aria-hidden="true">
          <Icon size={17} />
        </span>
      </div>
      {children}
    </EntranceCard>
  )
}

function AdTesterCard() {
  const reducedMotion = useReducedMotion() ?? false
  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reducedMotion ? 0 : 0.4 }}
      className="relative flex min-h-[370px] flex-col overflow-hidden rounded-3xl bg-slate-900 p-6 text-white shadow-[0_18px_48px_rgba(15,23,42,0.14)] sm:min-h-[490px] sm:p-8 lg:row-span-2 lg:min-h-[416px] lg:p-6"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="!text-2xl !font-semibold text-white">Ad Tester</h3>
          <p className="mt-2 max-w-[25ch] text-sm leading-6 text-white/80">
            Preview ad formats and check landing pages before submitting a campaign.
          </p>
        </div>
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-orange-300" aria-hidden="true">
          <MousePointer2 size={19} />
        </span>
      </div>

      <div className="my-auto py-6 lg:py-2" aria-hidden="true">
        <div className="mx-auto max-w-[320px] -rotate-1 rounded-2xl border border-white/15 bg-slate-800 p-4 shadow-2xl">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-white/30" />
              <span className="size-2 rounded-full bg-white/30" />
              <span className="ml-1 text-xs font-medium text-white/75">Native Banner</span>
            </div>
            <ExampleTag dark />
          </div>
          <div className="rounded-xl bg-white p-4 text-left">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-orange-100 text-xs font-bold text-orange-700">
                NB
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-black">Nila Botanics</p>
                <p className="truncate text-[11px] text-black/60">nilabotanics.example</p>
              </div>
            </div>
            <div className="mt-3 rounded-lg bg-orange-50/70 p-3">
              <p className="text-sm font-semibold leading-snug text-black">A brighter routine, made simple</p>
              <p className="mt-1 text-xs leading-5 text-black/65">
                Meet a lightweight vitamin C serum made for warm, everyday skin care.
              </p>
            </div>
            <span className="mt-3 inline-flex rounded-full bg-[var(--landing-primary)] px-4 py-1.5 text-xs font-semibold text-white">
              Shop Now
            </span>
          </div>
        </div>
      </div>

      <Link
        href="/ad-tester"
        className="inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-slate-900 transition-colors hover:bg-orange-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
      >
        Open Ad Tester <ArrowUpRight size={16} aria-hidden="true" />
      </Link>
    </motion.article>
  )
}

function EverythingGrid() {
  return (
    <section id="platform-tools" className="w-full scroll-mt-[104px] bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-5">
      <div className="mx-auto max-w-7xl">
        <ProductSectionHeading
          title="Everything you need to run ads"
          description="Campaign tools for advertisers, publishers, and campaign review."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-3.5">
          <AdTesterCard />
          <ToolCard title="Campaign tracking" description="Review campaign status and delivery." icon={BarChart3} index={1}>
            <div className="mt-5 flex flex-1 flex-col justify-between gap-3 rounded-2xl bg-slate-50 p-4 lg:mt-2.5 lg:gap-2 lg:p-3" aria-hidden="true">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-xs font-semibold text-black">Spring launch preview</span>
                <ExampleTag />
              </div>
              <div className="grid grid-cols-3 gap-2 text-left">
                <div>
                  <p className="text-[11px] text-black/60">Impressions</p>
                  <p className="text-xs font-semibold tabular-nums text-black">58,240</p>
                </div>
                <div>
                  <p className="text-[11px] text-black/60">Clicks</p>
                  <p className="text-xs font-semibold tabular-nums text-black">432</p>
                </div>
                <div>
                  <p className="text-[11px] text-black/60">CTR</p>
                  <p className="text-xs font-semibold tabular-nums text-black">0.74%</p>
                </div>
              </div>
              <div className="flex h-16 items-end gap-2 pt-1 lg:h-11">
                {[
                  { day: 'M', height: 42 },
                  { day: 'T', height: 64 },
                  { day: 'W', height: 52 },
                  { day: 'T', height: 82 },
                  { day: 'F', height: 68 },
                  { day: 'S', height: 100 },
                  { day: 'S', height: 74 },
                ].map((bar, index) => (
                  <div key={`${bar.day}-${index}`} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                    <div className="flex w-full flex-1 items-end">
                      <span
                        className={`w-full rounded-t-md ${index === 5 ? 'bg-[var(--landing-primary)]' : 'bg-slate-200'}`}
                        style={{ height: `${bar.height}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-medium text-black/60">{bar.day}</span>
                  </div>
                ))}
              </div>
            </div>
          </ToolCard>
          <ToolCard title="Target regions" description="Choose the locations for a campaign." icon={Globe2} index={2}>
            <div className="mt-5 flex flex-1 flex-col justify-between gap-3 rounded-2xl bg-orange-50/70 p-4 lg:mt-2.5 lg:gap-2 lg:p-3" aria-hidden="true">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-black">Active markets</span>
                <ExampleTag />
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['India', 'United States', 'United Kingdom'].map((country, index) => (
                  <span
                    key={country}
                    className={`rounded-full border px-2.5 py-1 text-[11px] font-medium ${
                      index === 0
                        ? 'border-orange-300 bg-white text-orange-800'
                        : 'border-orange-200/70 bg-white/75 text-black/75'
                    }`}
                  >
                    {country}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between gap-2 rounded-xl bg-white/85 px-3 py-2 text-xs">
                <span className="truncate font-medium text-black">Delhi · Mumbai · Bengaluru</span>
                <span className="shrink-0 font-semibold tabular-nums text-orange-700">₹120 CPM</span>
              </div>
            </div>
          </ToolCard>
          <ToolCard title="Publisher tag" description="Prepare an ad placement for a website." icon={Code2} index={3}>
            <div className="mt-5 flex flex-1 flex-col justify-between gap-3 rounded-2xl bg-slate-50 p-4 lg:mt-2.5 lg:gap-2 lg:p-3" aria-hidden="true">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-xs font-semibold text-black">rivinity-demo.test</span>
                <ExampleTag />
              </div>
              <pre className="overflow-hidden whitespace-pre-wrap break-all rounded-xl bg-slate-900 p-3 font-mono text-[11px] leading-5 text-white/90">
                <code>{'<script async src="https://ads.rivinityads.example/serve.js" data-placement="placement-demo"></script>'}</code>
              </pre>
            </div>
          </ToolCard>
          <ToolCard title="Reports" description="View campaign activity in one place." icon={LayoutDashboard} index={4}>
            <div className="mt-5 flex flex-1 flex-col justify-between gap-3 rounded-2xl bg-slate-50 p-4 lg:mt-2.5 lg:gap-2 lg:p-3" aria-hidden="true">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-black">Last 7 days</span>
                <ExampleTag />
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'Impressions', value: '58,240' },
                  { label: 'Clicks', value: '432' },
                  { label: 'Spend', value: '₹1,296' },
                ].map((metric) => (
                  <div key={metric.label} className="rounded-lg bg-white px-2.5 py-2">
                    <p className="text-[10px] text-black/60">{metric.label}</p>
                    <p className="mt-0.5 text-xs font-semibold tabular-nums text-black">{metric.value}</p>
                  </div>
                ))}
              </div>
              <div className="flex h-14 items-end gap-2 rounded-lg bg-white px-3 pb-2 pt-2 lg:h-11">
                {[
                  { label: '12', height: 40 },
                  { label: '13', height: 62 },
                  { label: '14', height: 48 },
                  { label: '15', height: 80 },
                  { label: '16', height: 68 },
                  { label: '17', height: 96 },
                ].map((bar, index) => (
                  <div key={bar.label} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                    <div className="flex w-full flex-1 items-end">
                      <span
                        className={`w-full rounded-t-sm ${index === 5 ? 'bg-[var(--landing-primary)]' : 'bg-slate-200'}`}
                        style={{ height: `${bar.height}%` }}
                      />
                    </div>
                    <span className="text-[10px] tabular-nums text-black/60">{bar.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </ToolCard>
        </div>
      </div>
    </section>
  )
}

function LaunchSequence() {
  const sectionRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)
  const [centers, setCenters] = useState<number[]>([])
  const [pinned, setPinned] = useState(false)
  const reducedMotion = useReducedMotion() ?? false
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end end'] })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])

  useEffect(() => {
    const section = sectionRef.current
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!section || !viewport || !track) return

    const measure = () => {
      const shouldPin = window.innerWidth >= 768 && !reducedMotion
      const nextDistance = Math.max(0, track.scrollWidth - viewport.clientWidth)
      const nextCenters = Array.from(track.querySelectorAll<HTMLElement>('[data-launch-stage]')).map((card) =>
        nextDistance === 0
          ? 0.5
          : Math.min(1, Math.max(0, (card.getBoundingClientRect().left - track.getBoundingClientRect().left + card.offsetWidth / 2 - viewport.clientWidth / 2) / nextDistance)),
      )
      setPinned(shouldPin)
      setDistance(nextDistance)
      setCenters(nextCenters)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(viewport)
    observer.observe(track)
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [reducedMotion])

  return (
    <section
      ref={sectionRef}
      id="campaign-steps"
      aria-labelledby="campaign-steps-title"
      className="relative w-full scroll-mt-[104px] bg-white"
      style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}
    >
      <div className={`flex flex-col justify-center py-16 md:py-12 lg:py-2 ${pinned ? 'sticky top-0 h-svh min-h-0 overflow-hidden lg:top-[88px] lg:h-[calc(100svh-96px)]' : 'min-h-[620px]'}`}>
        <header className="mx-auto mb-8 max-w-3xl px-5 text-center sm:mb-10 lg:mb-4">
          <h2 id="campaign-steps-title" className="!text-3xl !font-semibold tracking-tight text-[var(--landing-heading)] sm:!text-4xl">
            From funding to live ads in 3 steps
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[var(--landing-body)] sm:text-base lg:mt-2">
            Follow a clear path from account funding to campaign delivery.
          </p>
        </header>

        <div
          ref={viewportRef}
          role="region"
          aria-label="Campaign launch steps"
          tabIndex={0}
          className={`campaign-steps-viewport w-full ${pinned ? 'overflow-hidden' : 'overflow-x-auto overscroll-x-contain'}`}
        >
          <motion.div
            ref={trackRef}
            style={{ x: pinned ? x : 0 }}
            className="campaign-launch-track flex items-stretch gap-5 py-3"
          >
            {launchStages.map(({ title, detail, icon: Icon, gradient, iconStyle }, index) => (
              <LaunchStageCard
                key={title}
                title={title}
                detail={detail}
                Icon={Icon}
                gradient={gradient}
                iconStyle={iconStyle}
                index={index}
                progress={scrollYProgress}
                center={centers[index] ?? [0.2, 0.5, 0.8][index]}
                pinned={pinned}
              />
            ))}
          </motion.div>
        </div>

        <div className="relative mx-auto mt-8 flex w-full max-w-3xl items-center justify-between px-6 sm:mt-10 sm:px-10 lg:mt-4" aria-label="Campaign launch progress">
          <LaunchProgressLine progress={scrollYProgress} centers={centers} />
          {flowSteps.map((step, index) => (
            <LaunchProgressPill
              key={step.title}
              step={step}
              index={index}
              progress={scrollYProgress}
              center={centers[index] ?? [0.2, 0.5, 0.8][index]}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function LaunchStageCard({
  title,
  detail,
  Icon,
  gradient,
  iconStyle,
  index,
  progress,
  center,
  pinned,
}: {
  title: string
  detail: string
  Icon: (typeof launchStages)[number]['icon']
  gradient: string
  iconStyle: string
  index: number
  progress: MotionValue<number>
  center: number
  pinned: boolean
}) {
  const scale = useTransform(progress, (value) => Math.max(0.96, 1.06 - Math.abs(value - center) * 0.2))
  return (
    <motion.article
      data-launch-stage
      style={{ scale: pinned ? scale : 1 }}
      className={`flex min-h-[300px] flex-col justify-between gap-4 rounded-3xl border border-slate-200/70 bg-gradient-to-br ${gradient} p-6 shadow-[0_12px_34px_rgba(15,23,42,0.06)] sm:min-h-[325px] sm:p-7 lg:min-h-[clamp(245px,37svh,315px)] lg:p-5`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className={`grid size-12 shrink-0 place-items-center rounded-2xl shadow-sm ${iconStyle}`}>
          <Icon size={22} aria-hidden="true" />
        </div>
        <div className="min-w-0 flex-1 rounded-2xl border border-white/80 bg-white/90 px-3.5 py-2.5 shadow-sm" aria-hidden="true">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-medium text-black/60">
              {index === 0 ? 'Balance' : index === 1 ? 'Region' : 'Campaign'}
            </span>
            <ExampleTag />
          </div>
          {index === 0 && (
            <div className="mt-1.5 flex items-center justify-between gap-2">
              <span className="text-sm font-semibold tabular-nums text-black">₹0.00</span>
              <span className="text-[11px] font-medium text-orange-700">₹500 · ₹1,000 · ₹5,000</span>
            </div>
          )}
          {index === 1 && (
            <div className="mt-1.5 flex flex-wrap items-center justify-between gap-1.5">
              <span className="text-xs font-semibold text-black">India · Delhi, Mumbai</span>
              <span className="text-[11px] text-black/60">Native Banner</span>
            </div>
          )}
          {index === 2 && (
            <div className="mt-1.5 flex items-center justify-between gap-2">
              <span className="truncate text-xs font-semibold text-black">Spring launch preview</span>
              <span className="shrink-0 rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-medium text-emerald-700">Active</span>
            </div>
          )}
        </div>
      </div>
      <div>
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-black/60">0{index + 1}</span>
        <h3 className="mt-2 !text-2xl !font-semibold text-[var(--landing-heading)]">{title}</h3>
        <p className="mt-2 max-w-[28ch] text-sm leading-6 text-[var(--landing-body)]">{detail}</p>
      </div>
    </motion.article>
  )
}

function LaunchProgressPill({
  step,
  index,
  progress,
  center,
}: {
  step: (typeof flowSteps)[number]
  index: number
  progress: MotionValue<number>
  center: number
}) {
  const active = useTransform(progress, (value) => value >= center)
  const backgroundColor = useTransform(active, (value) => value ? '#F97316' : '#FFFFFF')
  const borderColor = useTransform(active, (value) => value ? '#F97316' : '#CBD5E1')
  const color = useTransform(active, (value) => value ? '#FFFFFF' : '#94A3B8')
  return (
    <div className="relative z-10 flex min-w-0 flex-col items-center gap-2 px-1 text-center">
      <motion.span
        style={{ backgroundColor, borderColor, color }}
        className="grid size-8 place-items-center rounded-full border-2 text-white"
        aria-hidden="true"
      >
        {index === 0 ? <CircleDollarSign size={15} /> : index === 1 ? <MapPin size={15} /> : <Check size={15} />}
      </motion.span>
      <span className="text-xs font-semibold text-[var(--landing-heading)] sm:text-sm">{step.title}</span>
      <span className="hidden max-w-[18ch] text-xs text-[var(--landing-body)] sm:block">{step.detail}</span>
    </div>
  )
}

function LaunchProgressLine({ progress, centers }: { progress: MotionValue<number>; centers: number[] }) {
  const fill = useTransform(progress, (value) => {
    const start = centers[0] ?? 0.2
    const end = centers[2] ?? 0.8
    return Math.max(0, Math.min(1, (value - start) / Math.max(0.01, end - start)))
  })
  return (
    <span className="absolute left-[16%] right-[16%] top-4 h-px bg-slate-200" aria-hidden="true">
      <motion.span className="block h-full origin-left bg-[var(--landing-primary)]" style={{ scaleX: fill }} />
    </span>
  )
}

type AdFormatName = (typeof publisherAdFormats)[number]

const AD_FORMAT_PREVIEWS: ReadonlyArray<{
  format: AdFormatName
  description: string
}> = [
  {
    format: 'Banner',
    description: 'A display banner placed inside the page header or content area.',
  },
  {
    format: 'Native',
    description: 'An in-feed ad that matches the layout of surrounding articles.',
  },
  {
    format: 'Popunder',
    description: 'Opens an advertiser landing tab behind the active browser window.',
  },
  {
    format: 'Push',
    description: 'A compact alert-style card delivered to opted-in browsers.',
  },
  {
    format: 'Social Bar',
    description: 'A floating prompt bar anchored at the edge of the webpage.',
  },
]

function FormatWebpageMock({ format }: { format: AdFormatName }) {
  const frameClass =
    'relative flex h-[clamp(148px,min(15vw,27svh),215px)] flex-col overflow-hidden rounded-xl border border-slate-200 bg-slate-50'
  const domainTextClass = 'ml-1 truncate text-[clamp(11px,min(0.85vw,1.65svh),13px)] font-medium text-black/60'
  const titleTextClass = 'text-[clamp(12px,min(0.95vw,1.85svh),15px)] font-semibold text-black'
  const subTextClass = 'truncate text-[clamp(11px,min(0.85vw,1.65svh),13px)] text-black/60'
  const ctaClass =
    'shrink-0 rounded-full bg-[var(--landing-primary)] px-[clamp(10px,0.8vw,13px)] py-[clamp(4px,0.35vw,6px)] text-[clamp(11px,min(0.85vw,1.65svh),13px)] font-semibold text-white'

  if (format === 'Banner') {
    return (
      <div className={frameClass}>
        <div className="flex items-center gap-1.5 border-b border-slate-200/80 bg-white px-3 py-1.5">
          <span className="size-2 rounded-full bg-slate-200" />
          <span className="size-2 rounded-full bg-slate-200" />
          <span className={domainTextClass}>dailyledger.in</span>
        </div>
        <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-3">
          <div className="flex items-center justify-between gap-2.5 rounded-lg border border-orange-200 bg-orange-50 px-3 py-2">
            <div className="min-w-0">
              <p className="text-[clamp(11px,min(0.85vw,1.65svh),13px)] font-semibold uppercase tracking-wide text-orange-700">
                Nila Botanics
              </p>
              <p className={`truncate ${titleTextClass}`}>A brighter routine, made simple</p>
            </div>
            <span className={ctaClass}>Shop Now</span>
          </div>
          <div className="px-0.5">
            <p className={titleTextClass}>The Daily Ledger</p>
            <p className={subTextClass}>Morning brief · Independent business stories</p>
          </div>
        </div>
      </div>
    )
  }

  if (format === 'Native') {
    return (
      <div className={frameClass}>
        <div className="flex items-center gap-1.5 border-b border-slate-200/80 bg-white px-3 py-1.5">
          <span className="size-2 rounded-full bg-slate-200" />
          <span className="size-2 rounded-full bg-slate-200" />
          <span className={domainTextClass}>dailyledger.in / business</span>
        </div>
        <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-3">
          <p className={`truncate ${titleTextClass}`}>Everyday choices shaping modern teams</p>
          <div className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white p-2 sm:p-2.5">
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-orange-100 text-[clamp(11px,min(0.85vw,1.65svh),13px)] font-bold text-orange-700 sm:size-10">
              NB
            </span>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="rounded bg-orange-50 px-1.5 py-0.5 text-[clamp(10px,min(0.78vw,1.5svh),12px)] font-semibold text-orange-700">
                  Sponsored
                </span>
                <span className="truncate text-[clamp(11px,min(0.85vw,1.65svh),13px)] font-medium text-black/60">
                  Nila Botanics
                </span>
              </div>
              <p className={`mt-0.5 truncate ${titleTextClass}`}>A brighter routine, made simple</p>
            </div>
            <span className={ctaClass}>Shop Now</span>
          </div>
        </div>
      </div>
    )
  }

  if (format === 'Popunder') {
    return (
      <div className="relative h-[clamp(148px,min(15vw,27svh),215px)] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 p-2.5">
        <div className="ml-auto flex h-[60%] w-[88%] flex-col justify-start gap-2 rounded-lg border border-orange-200 bg-orange-50 p-2.5 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="truncate text-[clamp(11px,min(0.85vw,1.65svh),13px)] font-medium text-orange-800">
              nilabotanics.example
            </span>
            <span className={ctaClass}>Shop Now</span>
          </div>
          <p className={`truncate ${titleTextClass}`}>Nila Botanics · A brighter routine</p>
        </div>
        <div className="absolute bottom-2.5 left-2.5 flex h-[50%] w-[84%] flex-col justify-between rounded-lg border border-slate-200 bg-white p-2.5 shadow-md">
          <div className="flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-slate-200" />
            <span className="truncate text-[clamp(11px,min(0.85vw,1.65svh),13px)] font-medium text-black/60">
              dailyledger.in (Active window)
            </span>
          </div>
          <p className={`truncate ${titleTextClass}`}>The Daily Ledger</p>
          <p className={subTextClass}>Landing tab stays open behind this page</p>
        </div>
      </div>
    )
  }

  if (format === 'Push') {
    return (
      <div className={frameClass}>
        <div className="flex items-center gap-1.5 border-b border-slate-200/80 bg-white px-3 py-1.5">
          <span className="size-2 rounded-full bg-slate-200" />
          <span className="size-2 rounded-full bg-slate-200" />
          <span className={domainTextClass}>dailyledger.in</span>
        </div>
        <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-3">
          <div className="ml-auto w-[92%] rounded-lg border border-orange-200 bg-white p-2.5 shadow-sm">
            <div className="flex items-center gap-2.5">
              <span className="grid size-8 shrink-0 place-items-center rounded-md bg-orange-100 text-[clamp(11px,min(0.85vw,1.65svh),13px)] font-bold text-orange-700 sm:size-9">
                NB
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[clamp(11px,min(0.85vw,1.65svh),13px)] font-semibold text-black">
                  Nila Botanics
                </p>
                <p className="truncate text-[clamp(12px,min(0.92vw,1.8svh),14px)] text-black/70">
                  A brighter routine, made simple
                </p>
              </div>
              <span className={ctaClass}>Shop Now</span>
            </div>
          </div>
          <p className={subTextClass}>The Daily Ledger · Browser alert preview</p>
        </div>
      </div>
    )
  }

  return (
    <div className={frameClass}>
      <div className="flex items-center gap-1.5 border-b border-slate-200/80 bg-white px-3 py-1.5">
        <span className="size-2 rounded-full bg-slate-200" />
        <span className="size-2 rounded-full bg-slate-200" />
        <span className={domainTextClass}>dailyledger.in</span>
      </div>
      <div className="flex flex-1 flex-col justify-between p-2.5 sm:p-3">
        <div>
          <p className={titleTextClass}>The Daily Ledger</p>
          <p className={subTextClass}>Independent stories and daily market notes</p>
        </div>
        <div className="flex items-center justify-between gap-2.5 rounded-full border border-orange-200 bg-white px-3 py-1.5 shadow-sm">
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-orange-100 text-[clamp(11px,min(0.85vw,1.65svh),13px)] font-bold text-orange-700 sm:size-8">
            NB
          </span>
          <p className={`min-w-0 flex-1 truncate ${titleTextClass}`}>
            Nila Botanics · A brighter routine
          </p>
          <span className={ctaClass}>Shop Now</span>
        </div>
      </div>
    </div>
  )
}

function AdFormatsCoverflow() {
  const pinRef = useRef<HTMLDivElement>(null)
  const jumpTargetRef = useRef<{ index: number; until: number } | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [canPin, setCanPin] = useState(false)
  const reducedMotion = useReducedMotion() ?? false

  const pinned = canPin && !reducedMotion
  const total = AD_FORMAT_PREVIEWS.length

  const { scrollYProgress } = useScroll({
    target: pinRef,
    offset: ['start start', 'end end'],
  })

  useEffect(() => {
    const checkViewport = () => {
      setCanPin(window.innerWidth >= 768 && window.innerHeight >= 580)
    }

    checkViewport()
    window.addEventListener('resize', checkViewport)
    return () => window.removeEventListener('resize', checkViewport)
  }, [])

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    if (!pinned) return

    const nextIndex = Math.max(0, Math.min(total - 1, Math.floor(value * total)))
    const jump = jumpTargetRef.current

    if (jump) {
      if (nextIndex === jump.index || Date.now() > jump.until) {
        jumpTargetRef.current = null
      } else {
        return
      }
    }

    setActiveIndex((current) => (current === nextIndex ? current : nextIndex))
  })

  useEffect(() => {
    if (pinned || reducedMotion || paused) return
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % total)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [pinned, reducedMotion, paused, total])

  function selectFormat(index: number) {
    setActiveIndex(index)

    if (!pinned || !pinRef.current) return

    const container = pinRef.current
    const rect = container.getBoundingClientRect()
    const scrollable = Math.max(1, rect.height - window.innerHeight)
    const stepFraction = (index + 0.4) / total
    const targetY = window.scrollY + rect.top + scrollable * stepFraction

    jumpTargetRef.current = { index, until: Date.now() + 900 }
    window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' })
  }

  return (
    <div
      ref={pinRef}
      className="relative lg:col-span-2"
      style={pinned ? { height: `${total * 75}svh` } : undefined}
    >
      <div
        className={
          pinned
            ? 'sticky top-[88px] flex h-[calc(100svh-96px)] flex-col justify-center overflow-hidden'
            : ''
        }
      >
        <div
          className="rounded-3xl border border-slate-200/80 bg-white p-3.5 shadow-[0_10px_30px_rgba(15,23,42,0.045)] sm:px-5 sm:py-4"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setPaused(false)
            }
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div>
              <h3 className="!text-[clamp(1.125rem,1.45vw,1.375rem)] !font-semibold text-[var(--landing-heading)]">
                Available ad formats
              </h3>
              <p className="mt-0.5 text-[clamp(0.875rem,1.05vw,1rem)] text-[var(--landing-body)]">
                Preview how each format appears on a publisher page.
              </p>
            </div>
            <ExampleTag />
          </div>

          <div
            className="relative mt-2 h-[clamp(305px,min(28vw,55svh),435px)] overflow-hidden"
            style={{ perspective: '1100px' }}
            role="region"
            aria-label="Ad format previews"
          >
            {AD_FORMAT_PREVIEWS.map((item, index) => {
              const diff = ((index - activeIndex + total + 2) % total) - 2
              const isCenter = diff === 0
              const absDiff = Math.abs(diff)
              const translateX = diff === 0 ? '0%' : `${diff * 54}%`
              const scale = isCenter ? 1 : absDiff === 1 ? 0.85 : 0.72
              const rotateY = diff * -16
              const opacity = isCenter ? 1 : absDiff === 1 ? 0.88 : 0.55
              const zIndex = 30 - absDiff * 10

              return (
                <div
                  key={item.format}
                  onClick={() => selectFormat(index)}
                  aria-hidden={!isCenter}
                  style={{
                    transform: `translate3d(-50%, -50%, 0) translateX(${translateX}) scale(${scale}) rotateY(${rotateY}deg)`,
                    opacity,
                    zIndex,
                    transition: reducedMotion
                      ? 'none'
                      : 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1), opacity 420ms ease',
                  }}
                  className={`absolute left-1/2 top-1/2 w-[min(78vw,clamp(300px,min(31vw,62svh),450px))] cursor-pointer rounded-2xl border bg-white p-3.5 shadow-[0_14px_34px_rgba(15,23,42,0.1)] sm:p-4 ${
                    isCenter ? 'border-orange-300 shadow-[0_18px_42px_rgba(15,23,42,0.12)]' : 'border-slate-200/90'
                  }`}
                >
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-[clamp(0.875rem,min(1.1vw,2.1svh),1.0625rem)] font-semibold text-black">
                      {item.format}
                    </span>
                    <span className="text-[clamp(0.75rem,min(0.95vw,1.85svh),0.875rem)] font-medium text-black/60">
                      Nila Botanics
                    </span>
                  </div>
                  <FormatWebpageMock format={item.format} />
                  <p className="mt-2.5 text-[clamp(0.8125rem,min(1.05vw,2.2svh),0.96875rem)] leading-[1.35] text-black/70">
                    {item.description}
                  </p>
                </div>
              )
            })}
          </div>

          <div role="tablist" aria-label="Choose an ad format" className="mt-2 flex flex-wrap items-center justify-center gap-2.5">
            {AD_FORMAT_PREVIEWS.map((item, index) => {
              const isActive = index === activeIndex
              return (
                <button
                  key={item.format}
                  type="button"
                  role="tab"
                  id={`ad-format-tab-${index}`}
                  aria-selected={isActive}
                  onClick={() => selectFormat(index)}
                  onKeyDown={(event) => {
                    const nextIndex = event.key === 'ArrowRight'
                      ? (index + 1) % total
                      : event.key === 'ArrowLeft'
                        ? (index - 1 + total) % total
                        : null
                    if (nextIndex === null) return
                    event.preventDefault()
                    selectFormat(nextIndex)
                    document.getElementById(`ad-format-tab-${nextIndex}`)?.focus()
                  }}
                  className={`min-h-[clamp(2.5rem,3.2vw,2.875rem)] rounded-full border px-[clamp(1.125rem,1.5vw,1.375rem)] text-[clamp(0.8125rem,1vw,0.9375rem)] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--landing-primary)] ${
                    isActive
                      ? 'border-[var(--landing-primary)] bg-[var(--landing-primary)] text-white'
                      : 'border-slate-200 bg-slate-50 text-black/75 hover:border-orange-200 hover:bg-orange-50 hover:text-black'
                  }`}
                >
                  {item.format}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}

function AudienceSection() {
  return (
    <section id="advertisers-publishers" className="w-full scroll-mt-[104px] bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:pt-8 lg:pb-6">
      <div className="mx-auto max-w-7xl">
        <ProductSectionHeading
          title="Built for advertisers and publishers"
          description="Separate tools for campaign management and website monetization."
        />

        <div className="grid gap-4 lg:grid-cols-2">
          <EntranceCard index={0} className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.045)] sm:p-8">
            <div className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-orange-50 text-orange-500" aria-hidden="true"><BarChart3 size={20} /></span>
              <div>
                <h3 className="!text-xl !font-semibold text-[var(--landing-heading)]">For advertisers</h3>
                <p className="mt-1 text-sm leading-6 text-[var(--landing-body)]">Create campaigns, choose targeting and formats, and review campaign activity.</p>
              </div>
            </div>
            <div className="mt-7 grid grid-cols-3 gap-2" aria-hidden="true">
              {[
                { label: 'Campaigns', icon: Megaphone },
                { label: 'Targeting', icon: MapPin },
                { label: 'Reports', icon: BarChart3 },
              ].map(({ label, icon: ItemIcon }) => (
                <div key={label} className="rounded-xl bg-slate-50 px-3 py-3 text-center">
                  <span className="mx-auto grid size-8 place-items-center rounded-lg bg-orange-100 text-orange-600">
                    <ItemIcon size={16} />
                  </span>
                  <span className="mt-2 block text-xs font-medium text-black/70">{label}</span>
                </div>
              ))}
            </div>
          </EntranceCard>

          <EntranceCard index={1} className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.045)] sm:p-8">
            <div className="flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-violet-50 text-violet-500" aria-hidden="true"><Globe2 size={20} /></span>
              <div>
                <h3 className="!text-xl !font-semibold text-[var(--landing-heading)]">For publishers</h3>
                <p className="mt-1 text-sm leading-6 text-[var(--landing-body)]">Submit a website, prepare ad placements, and view publisher activity.</p>
              </div>
            </div>
            <div className="mt-7 grid grid-cols-3 gap-2" aria-hidden="true">
              {[
                { label: 'Websites', icon: Globe2 },
                { label: 'Placements', icon: Code2 },
                { label: 'Earnings', icon: Wallet },
              ].map(({ label, icon: ItemIcon }) => (
                <div key={label} className="rounded-xl bg-slate-50 px-3 py-3 text-center">
                  <span className="mx-auto grid size-8 place-items-center rounded-lg bg-violet-100 text-violet-600">
                    <ItemIcon size={16} />
                  </span>
                  <span className="mt-2 block text-xs font-medium text-black/70">{label}</span>
                </div>
              ))}
            </div>
          </EntranceCard>

          <AdFormatsCoverflow />
        </div>
      </div>
    </section>
  )
}

function MiniScreen({ type }: { type: 'wallet' | 'campaign' | 'website' }) {
  if (type === 'wallet') {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <span className="flex items-center gap-2 text-xs font-medium text-black/60"><Wallet size={14} /> Balance</span>
          <ExampleTag />
        </div>
        <p className="mt-3 text-2xl font-semibold tracking-tight text-[var(--landing-heading)]">₹0.00</p>
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
          <span className="text-xs text-black/60">Transactions</span>
          <span className="text-xs font-medium text-black/75">No transactions yet</span>
        </div>
      </div>
    )
  }

  if (type === 'campaign') {
    return (
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-4 py-3">
          <span className="flex items-center gap-2 text-xs font-medium text-black/75"><LayoutDashboard size={14} /> Campaigns</span>
          <ExampleTag />
        </div>
        <div className="space-y-3 p-4">
          {statuses.map((item) => (
            <div key={item.label} className="flex items-center justify-between gap-2">
              <span className="truncate text-xs text-black/75">{item.label}</span>
              <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${item.tone}`}>{item.status}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-4 py-3">
        <span className="flex items-center gap-2 text-xs font-medium text-black/75"><Globe2 size={14} /> Websites</span>
        <ExampleTag />
      </div>
      <div className="flex items-center justify-between gap-2 p-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-orange-50 text-orange-500"><Globe2 size={16} /></span>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-black">rivinity-demo.test</p>
            <p className="mt-0.5 text-[11px] text-black/60">Technology · 2026-11-13</p>
          </div>
        </div>
        <span className="shrink-0 rounded-full bg-orange-100 px-2.5 py-0.5 text-[11px] font-medium text-orange-700">Pending</span>
      </div>
    </div>
  )
}

function PlatformPreview() {
  return (
    <section id="platform-preview" className="w-full scroll-mt-[104px] bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-10">
      <div className="mx-auto max-w-7xl">
        <ProductSectionHeading
          title="Inside the platform"
          description="A look at account, campaign, and website views. Values shown are examples."
        />
        <div className="grid gap-4 md:grid-cols-3">
          {([
            { title: 'Wallet balance', type: 'wallet', icon: CreditCard },
            { title: 'Campaign status', type: 'campaign', icon: BarChart3 },
            { title: 'Website approval', type: 'website', icon: ShieldCheck },
          ] as const).map(({ title, type, icon: Icon }, index) => (
            <EntranceCard key={title} index={index} className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.045)] sm:p-6">
              <div className="flex items-center gap-2">
                <span className="grid size-8 place-items-center rounded-lg bg-orange-50 text-orange-500" aria-hidden="true"><Icon size={16} /></span>
                <h3 className="!text-base !font-semibold text-[var(--landing-heading)]">{title}</h3>
              </div>
              <div className="mt-5">
                <MiniScreen type={type} />
              </div>
            </EntranceCard>
          ))}
        </div>
      </div>
    </section>
  )
}

export function LandingProductSections() {
  return (
    <>
      <EverythingGrid />
      <LaunchSequence />
      <AudienceSection />
      <PlatformPreview />
    </>
  )
}
