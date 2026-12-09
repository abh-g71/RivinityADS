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
  MousePointer2,
  Play,
  ShieldCheck,
  Wallet,
} from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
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
  { label: 'Active campaign', status: 'Active', tone: 'bg-emerald-100 text-emerald-700' },
  { label: 'Campaign in review', status: 'Pending', tone: 'bg-orange-100 text-orange-700' },
  { label: 'Paused campaign', status: 'Paused', tone: 'bg-slate-100 text-slate-600' },
] as const

const flowSteps = [
  { title: 'Submit', detail: 'Send a campaign for review.' },
  { title: 'Review', detail: 'Campaign details are checked.' },
  { title: 'Live', detail: 'An approved campaign can run.' },
] as const

function ProductSectionHeading({ title, description }: { title: string; description: string }) {
  return (
    <header className="mx-auto mb-9 max-w-3xl text-center sm:mb-12">
      <h2 className="!text-3xl !font-semibold tracking-tight text-[var(--landing-heading)] sm:!text-4xl">{title}</h2>
      <p className="mx-auto mt-3 max-w-2xl text-sm text-[var(--landing-body)] sm:text-base">{description}</p>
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

function PreviewLines({ count = 3 }: { count?: number }) {
  return (
    <div className="mt-4 space-y-2.5" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="flex items-center gap-2">
          <span className={`size-2 rounded-full ${index === 0 ? 'bg-orange-300' : 'bg-slate-200'}`} />
          <span className={`h-1.5 rounded-full ${index === 1 ? 'w-2/3' : 'w-full'} bg-slate-200`} />
        </div>
      ))}
    </div>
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
      className={`flex min-h-[230px] flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_10px_30px_rgba(15,23,42,0.045)] sm:p-6 ${className}`}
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
      className="relative flex min-h-[370px] flex-col overflow-hidden rounded-3xl bg-slate-900 p-6 text-white shadow-[0_18px_48px_rgba(15,23,42,0.14)] sm:min-h-[490px] sm:p-8 lg:row-span-2"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="!text-2xl !font-semibold text-white">Ad Tester</h3>
          <p className="mt-2 max-w-[25ch] text-sm leading-6 text-slate-300">
            Preview ad formats and check landing pages before submitting a campaign.
          </p>
        </div>
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-orange-300" aria-hidden="true">
          <MousePointer2 size={19} />
        </span>
      </div>

      <div className="my-auto py-8" aria-hidden="true">
        <div className="mx-auto max-w-[300px] -rotate-2 rounded-2xl border border-white/15 bg-slate-800 p-4 shadow-2xl">
          <div className="mb-4 flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-white/20" />
            <span className="size-2 rounded-full bg-white/20" />
            <span className="ml-auto h-2 w-14 rounded-full bg-white/10" />
          </div>
          <div className="rounded-xl bg-white p-4">
            <div className="flex items-center gap-3">
              <span className="size-10 rounded-lg bg-orange-100" />
              <div className="flex-1 space-y-2">
                <span className="block h-2 w-3/4 rounded-full bg-slate-200" />
                <span className="block h-1.5 w-1/2 rounded-full bg-slate-100" />
              </div>
            </div>
            <div className="mt-4 h-20 rounded-lg bg-slate-50 p-3">
              <span className="block h-2 w-4/5 rounded-full bg-slate-200" />
              <span className="mt-2 block h-1.5 w-3/5 rounded-full bg-slate-100" />
            </div>
            <span className="mt-3 block h-7 w-20 rounded-full bg-orange-400" />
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
    <section id="platform-tools" className="w-full bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <ProductSectionHeading
          title="Everything you need to run ads"
          description="Campaign tools for advertisers, publishers, and campaign review."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AdTesterCard />
          <ToolCard title="Campaign tracking" description="Review campaign status and delivery." icon={BarChart3} index={1}>
            <div className="mt-5 flex flex-1 items-end gap-2 rounded-2xl bg-slate-50 px-4 pt-6" aria-hidden="true">
              {[36, 54, 42, 75, 58, 90, 68].map((height, index) => (
                <span key={index} className={`flex-1 rounded-t-md ${index === 5 ? 'bg-orange-300' : 'bg-slate-200'}`} style={{ height: `${height}%` }} />
              ))}
            </div>
          </ToolCard>
          <ToolCard title="Target regions" description="Choose the locations for a campaign." icon={Globe2} index={2}>
            <div className="mt-5 flex flex-1 items-center justify-center rounded-2xl bg-orange-50/70" aria-hidden="true">
              <div className="relative grid size-32 place-items-center rounded-full border border-orange-200/70 bg-orange-100/50">
                <div className="grid size-20 place-items-center rounded-full border border-orange-200 bg-white/70">
                  <Globe2 size={34} className="text-orange-300" />
                </div>
                <span className="absolute left-5 top-6 size-2 rounded-full bg-orange-400" />
                <span className="absolute bottom-5 right-6 size-2 rounded-full bg-orange-300" />
              </div>
            </div>
          </ToolCard>
          <ToolCard title="Publisher tag" description="Prepare an ad placement for a website." icon={Code2} index={3}>
            <div className="mt-5 flex flex-1 flex-col justify-center rounded-2xl bg-slate-50 p-4" aria-hidden="true">
              <div className="mb-3 flex items-center gap-2">
                <span className="size-5 rounded-md bg-orange-100" />
                <span className="h-1.5 w-20 rounded-full bg-slate-200" />
              </div>
              <PreviewLines />
            </div>
          </ToolCard>
          <ToolCard title="Reports" description="View campaign activity in one place." icon={LayoutDashboard} index={4}>
            <div className="mt-5 flex flex-1 flex-col justify-center gap-3 rounded-2xl bg-slate-50 p-4" aria-hidden="true">
              <div className="flex gap-2">
                {[0, 1, 2].map((item) => <span key={item} className="h-8 flex-1 rounded-lg bg-white" />)}
              </div>
              <div className="flex h-14 items-end gap-2 rounded-lg bg-white px-3 pt-2">
                {[36, 62, 46, 80, 68, 96].map((height, index) => <span key={index} className={`flex-1 rounded-t-sm ${index === 5 ? 'bg-orange-300' : 'bg-slate-200'}`} style={{ height: `${height}%` }} />)}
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
      className="relative w-full bg-white"
      style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}
    >
      <div className={`flex flex-col justify-center py-16 md:py-12 ${pinned ? 'sticky top-0 h-svh min-h-0 overflow-hidden' : 'min-h-[620px]'}`}>
        <header className="mx-auto mb-8 max-w-3xl px-5 text-center sm:mb-10">
          <h2 id="campaign-steps-title" className="!text-3xl !font-semibold tracking-tight text-[var(--landing-heading)] sm:!text-4xl">
            From funding to live ads in 3 steps
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[var(--landing-body)] sm:text-base">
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
            className="campaign-launch-track flex items-stretch gap-5"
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

        <div className="relative mx-auto mt-8 flex w-full max-w-3xl items-center justify-between px-6 sm:mt-10 sm:px-10" aria-label="Campaign launch progress">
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
      className={`flex h-[280px] flex-col justify-between rounded-3xl border border-slate-200/70 bg-gradient-to-br ${gradient} p-6 shadow-[0_12px_34px_rgba(15,23,42,0.06)] sm:h-[310px] sm:p-8`}
    >
      <div className={`grid size-14 place-items-center rounded-2xl shadow-sm ${iconStyle}`}>
        <Icon size={25} aria-hidden="true" />
      </div>
      <div>
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">0{index + 1}</span>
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

function AudienceSection() {
  return (
    <section id="advertisers-publishers" className="w-full bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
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
              {['Campaigns', 'Targeting', 'Reports'].map((label) => (
                <div key={label} className="rounded-xl bg-slate-50 px-3 py-3 text-center">
                  <span className="mx-auto block size-6 rounded-lg bg-orange-100" />
                  <span className="mt-2 block text-[10px] font-medium text-slate-500">{label}</span>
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
              {['Websites', 'Placements', 'Earnings'].map((label) => (
                <div key={label} className="rounded-xl bg-slate-50 px-3 py-3 text-center">
                  <span className="mx-auto block size-6 rounded-lg bg-violet-100" />
                  <span className="mt-2 block text-[10px] font-medium text-slate-500">{label}</span>
                </div>
              ))}
            </div>
          </EntranceCard>

          <EntranceCard index={2} className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.045)] sm:p-8 lg:col-span-2">
            <h3 className="!text-lg !font-semibold text-[var(--landing-heading)]">Available ad formats</h3>
            <p className="mt-1 text-sm text-[var(--landing-body)]">Choose from the formats listed in the platform.</p>
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Ad formats">
              {publisherAdFormats.map((format) => (
                <li key={format} className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700">{format}</li>
              ))}
            </ul>
          </EntranceCard>

          <EntranceCard index={3} className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-[0_10px_30px_rgba(15,23,42,0.045)] sm:p-8 lg:col-span-2">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-sm">
                <h3 className="!text-lg !font-semibold text-[var(--landing-heading)]">Campaign review process</h3>
                <p className="mt-1 text-sm leading-6 text-[var(--landing-body)]">Campaigns are reviewed before they are approved for delivery.</p>
              </div>
              <ol className="grid flex-1 gap-3 sm:grid-cols-3">
                {flowSteps.map((step, index) => (
                  <li key={step.title} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4">
                    <span className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-semibold ${index === 2 ? 'bg-orange-100 text-orange-700' : 'bg-white text-slate-500'}`}>{index + 1}</span>
                    <span>
                      <strong className="block text-sm font-semibold text-[var(--landing-heading)]">{step.title}</strong>
                      <span className="mt-0.5 block text-xs text-[var(--landing-body)]">{step.detail}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </EntranceCard>
        </div>
      </div>
    </section>
  )
}

function MiniScreen({ type }: { type: 'wallet' | 'campaign' | 'website' }) {
  if (type === 'wallet') {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="flex items-center gap-2 text-xs font-medium text-slate-500"><Wallet size={14} /> Balance</span>
          <span className="rounded-full bg-slate-100 px-2 py-1 text-[9px] text-slate-500">Example data</span>
        </div>
        <p className="mt-3 text-2xl font-semibold tracking-tight text-[var(--landing-heading)]">₹0.00</p>
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
          <span className="text-[10px] text-slate-400">Transactions</span>
          <span className="text-[10px] font-medium text-slate-500">No transactions yet</span>
        </div>
      </div>
    )
  }

  if (type === 'campaign') {
    return (
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
          <span className="flex items-center gap-2 text-xs font-medium text-slate-600"><LayoutDashboard size={14} /> Campaigns</span>
          <span className="text-[9px] text-slate-400">Example data</span>
        </div>
        <div className="space-y-3 p-4">
          {statuses.map((item) => (
            <div key={item.label} className="flex items-center justify-between gap-2">
              <span className="truncate text-[10px] text-slate-600">{item.label}</span>
              <span className={`rounded-full px-2 py-1 text-[9px] font-medium ${item.tone}`}>{item.status}</span>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
        <span className="flex items-center gap-2 text-xs font-medium text-slate-600"><Globe2 size={14} /> Websites</span>
        <span className="text-[9px] text-slate-400">Example data</span>
      </div>
      <div className="flex items-center justify-between gap-2 p-4">
        <div className="flex min-w-0 items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-orange-50 text-orange-400"><Globe2 size={16} /></span>
          <div className="min-w-0">
            <p className="truncate text-xs font-medium text-slate-700">rivinity-demo.test</p>
            <p className="mt-1 text-[10px] text-slate-400">Website submission</p>
          </div>
        </div>
        <span className="shrink-0 rounded-full bg-orange-100 px-2.5 py-1 text-[9px] font-medium text-orange-700">Pending</span>
      </div>
    </div>
  )
}

function PlatformPreview() {
  return (
    <section id="platform-preview" className="w-full bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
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
