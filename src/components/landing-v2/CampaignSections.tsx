'use client'

import { useEffect, useRef, useState } from 'react'
import {
  BarChart3,
  LayoutDashboard,
  Megaphone,
  MousePointerClick,
} from 'lucide-react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'

const campaignTools = [
  {
    title: 'Create campaigns',
    description: 'Set a budget and reach your audience.',
    preview: 'campaign',
  },
  {
    title: 'Ad Tester',
    description: 'Preview creative before launch.',
    preview: 'tester',
  },
  {
    title: 'Reports',
    description: 'Follow delivery and campaign results.',
    preview: 'reports',
  },
  {
    title: 'Publisher tag',
    description: 'Prepare ad placements for your site.',
    preview: 'tag',
  },
  {
    title: 'Add funds',
    description: 'Top up your balance when needed.',
    preview: 'funds',
  },
  {
    title: 'Admin review',
    description: 'Review campaigns before they go live.',
    preview: 'review',
  },
] as const

const launchSteps = [
  {
    title: 'Set up your campaign',
    icon: Megaphone,
    tone: 'from-orange-100 via-orange-50 to-amber-50',
    iconTone: 'bg-orange-200/70 text-orange-700',
    lines: ['Choose a format and add your creative.', 'Set a budget that fits your goals.', 'Select the places you want to reach.'],
  },
  {
    title: 'Check before launch',
    icon: MousePointerClick,
    tone: 'from-pink-100 via-rose-50 to-pink-50',
    iconTone: 'bg-pink-200/70 text-pink-700',
    lines: ['Preview your ad in its selected format.', 'Check the destination and campaign details.', 'Make changes before you submit for review.'],
  },
  {
    title: 'Track your progress',
    icon: BarChart3,
    tone: 'from-violet-100 via-purple-50 to-fuchsia-50',
    iconTone: 'bg-violet-200/70 text-violet-700',
    lines: ['Follow delivery from your dashboard.', 'Review example reach and engagement data.', 'Adjust your campaign as your needs change.'],
  },
] as const

type PreviewKind = (typeof campaignTools)[number]['preview']

function ExampleBadge() {
  return (
    <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[9px] font-medium text-black/60">
      Example data
    </span>
  )
}

function CardPreview({ kind }: { kind: PreviewKind }) {
  if (kind === 'reports') {
    const bars = [
      { day: 'Mon', height: 42 },
      { day: 'Tue', height: 64 },
      { day: 'Wed', height: 52 },
      { day: 'Thu', height: 82 },
      { day: 'Fri', height: 68 },
      { day: 'Sat', height: 100 },
      { day: 'Sun', height: 74 },
    ]
    return (
      <div className="flex h-full items-center justify-center p-4" aria-hidden="true">
        <div className="flex h-full w-full max-w-[280px] flex-col justify-between rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-4">
              <div>
                <p className="text-[9px] font-medium text-black/60">Impressions</p>
                <p className="text-xs font-semibold tabular-nums text-black">58,240</p>
              </div>
              <div>
                <p className="text-[9px] font-medium text-black/60">Clicks</p>
                <p className="text-xs font-semibold tabular-nums text-black">432</p>
              </div>
            </div>
            <ExampleBadge />
          </div>
          <div className="mt-2 flex h-24 items-end gap-2 pt-2">
            {bars.map((bar, index) => (
              <div key={bar.day} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <div className="flex w-full flex-1 items-end">
                  <span
                    className={`w-full rounded-t-sm ${index === 5 ? 'bg-[var(--landing-primary)]' : 'bg-slate-200'}`}
                    style={{ height: `${bar.height}%` }}
                  />
                </div>
                <span className="text-[9px] font-medium text-black/60">{bar.day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (kind === 'tester') {
    return (
      <div className="flex h-full items-center justify-center p-4" aria-hidden="true">
        <div className="flex h-full w-full max-w-[280px] flex-col justify-between rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="size-2 rounded-full bg-slate-200" />
              <span className="size-2 rounded-full bg-slate-200" />
              <span className="text-[10px] font-medium text-black/60">Banner</span>
            </div>
            <ExampleBadge />
          </div>
          <div className="mt-2 flex flex-1 flex-col justify-between rounded-lg border border-orange-100 bg-orange-50/70 p-3">
            <div className="flex items-start gap-2.5">
              <span className="mt-0.5 size-7 shrink-0 rounded-lg bg-orange-200" />
              <div className="min-w-0">
                <p className="text-[9px] font-semibold uppercase tracking-wide text-orange-700">Nila Botanics</p>
                <p className="mt-0.5 text-xs font-semibold leading-snug text-black">
                  A brighter routine, made simple
                </p>
              </div>
            </div>
            <div className="mt-2 flex items-center justify-between gap-2">
              <span className="truncate text-[9px] text-black/60">nilabotanics.example</span>
              <span className="shrink-0 rounded-full bg-[var(--landing-primary)] px-3 py-1 text-[10px] font-semibold text-white">
                Shop Now
              </span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (kind === 'tag') {
    return (
      <div className="flex h-full items-center justify-center p-4" aria-hidden="true">
        <div className="flex h-full w-full max-w-[280px] flex-col justify-between rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold text-black">Placement code</span>
            <ExampleBadge />
          </div>
          <pre className="mt-2 overflow-hidden whitespace-pre-wrap break-all rounded-lg bg-slate-900 p-2.5 font-mono text-[9.5px] leading-4 text-white/90">
            <code>{'<script async\n  src="https://ads.rivinityads.example/serve.js"\n  data-placement="placement-demo">\n</script>'}</code>
          </pre>
          <div className="mt-2 flex items-center justify-between text-[10px]">
            <span className="truncate text-black/60">rivinity-demo.test</span>
            <span className="rounded-md bg-orange-50 px-2 py-0.5 font-semibold text-orange-700">Copy</span>
          </div>
        </div>
      </div>
    )
  }

  if (kind === 'funds') {
    return (
      <div className="flex h-full items-center justify-center p-4" aria-hidden="true">
        <div className="flex h-full w-full max-w-[280px] flex-col justify-between rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-[9px] font-medium text-black/60">Balance</p>
              <p className="text-base font-semibold tabular-nums text-black">₹0.00</p>
            </div>
            <ExampleBadge />
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {['₹500', '₹1,000', '₹5,000'].map((amount, index) => (
              <span
                key={amount}
                className={`rounded-lg border py-1.5 text-center text-[10px] font-semibold tabular-nums ${
                  index === 1
                    ? 'border-orange-300 bg-orange-50 text-orange-800'
                    : 'border-slate-200 bg-white text-black'
                }`}
              >
                {amount}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] text-black/60">UPI · Card</span>
            <span className="rounded-full bg-[var(--landing-primary)] px-3.5 py-1 text-[10px] font-semibold text-white">
              Add funds
            </span>
          </div>
        </div>
      </div>
    )
  }

  if (kind === 'review') {
    const items = [
      { name: 'Spring launch preview', status: 'Active', tone: 'bg-emerald-100 text-emerald-700' },
      { name: 'Product awareness demo', status: 'Pending', tone: 'bg-orange-100 text-orange-700' },
      { name: 'Store visits sample', status: 'Paused', tone: 'bg-slate-100 text-black/60' },
    ]
    return (
      <div className="flex h-full items-center justify-center p-4" aria-hidden="true">
        <div className="flex h-full w-full max-w-[280px] flex-col justify-between rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-semibold text-black">Campaign review</span>
            <ExampleBadge />
          </div>
          <div className="mt-2 space-y-2">
            {items.map((item) => (
              <div key={item.name} className="flex items-center justify-between gap-2 rounded-lg border border-slate-100 bg-slate-50 px-2.5 py-1.5">
                <span className="truncate text-[10px] font-medium text-black">{item.name}</span>
                <span className={`shrink-0 rounded-full px-2 py-0.5 text-[9px] font-semibold ${item.tone}`}>
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full items-center justify-center p-4" aria-hidden="true">
      <div className="flex h-full w-full max-w-[280px] flex-col justify-between rounded-xl border border-slate-200 bg-white p-3.5 shadow-sm">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-semibold text-black">Campaign setup</span>
          <ExampleBadge />
        </div>
        <div className="space-y-2">
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5">
            <p className="text-[9px] text-black/60">Campaign name</p>
            <p className="truncate text-[11px] font-semibold text-black">Spring launch preview</p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5">
              <p className="text-[9px] text-black/60">Budget</p>
              <p className="text-[11px] font-semibold tabular-nums text-black">₹5,000</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5">
              <p className="text-[9px] text-black/60">Region</p>
              <p className="truncate text-[11px] font-semibold text-black">India</p>
            </div>
          </div>
        </div>
        <div className="flex justify-end">
          <span className="rounded-full bg-[var(--landing-primary)] px-3.5 py-1 text-[10px] font-semibold text-white">
            Create campaign
          </span>
        </div>
      </div>
    </div>
  )
}

function CampaignToolCard({
  title,
  description,
  preview,
  progress,
  center,
  pinned,
}: {
  title: string
  description: string
  preview: PreviewKind
  progress: MotionValue<number>
  center: number
  pinned: boolean
}) {
  const opacity = useTransform(progress, (value) => Math.max(0.38, 1 - Math.abs(value - center) * 1.3))
  const scale = useTransform(progress, (value) => Math.max(0.96, 1.035 - Math.abs(value - center) * 0.14))
  const borderColor = useTransform(progress, (value) => {
    const intensity = Math.max(0, 1 - Math.abs(value - center) / 0.1)
    const channels = [226, 232, 240].map((base, index) =>
      Math.round(base + ([249, 115, 22][index] - base) * intensity),
    )
    return `rgb(${channels.join(' ')})`
  })

  return (
    <motion.article
      data-campaign-card
      style={{
        opacity: pinned ? opacity : 1,
        scale: pinned ? scale : 1,
        borderColor: pinned ? borderColor : '#E2E8F0',
      }}
      className="relative flex h-[350px] min-w-0 flex-col overflow-hidden rounded-3xl border-2 bg-white shadow-[0_12px_36px_rgba(15,23,42,0.06)] sm:h-[365px] lg:h-[clamp(325px,48svh,375px)]"
      aria-label={`${title}: ${description}`}
    >
      <div className="flex items-start justify-between px-6 pt-6 lg:px-5 lg:pt-5">
        <div>
          <h3 className="!text-lg !font-semibold text-[var(--landing-heading)]">{title}</h3>
          <p className="mt-1 !text-sm text-[var(--landing-body)]">{description}</p>
        </div>
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-orange-50 text-orange-500" aria-hidden="true">
          <LayoutDashboard size={17} />
        </span>
      </div>
      <div className="mt-4 min-h-0 flex-1 border-t border-slate-100 bg-slate-50/60 lg:mt-3">
        <CardPreview kind={preview} />
      </div>
    </motion.article>
  )
}

export function CampaignSections() {
  const sectionRef = useRef<HTMLElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)
  const [centers, setCenters] = useState<number[]>([])
  const [pinned, setPinned] = useState(false)
  const reducedMotion = useReducedMotion() ?? false
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  })
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance])

  useEffect(() => {
    const section = sectionRef.current
    const viewport = viewportRef.current
    const track = trackRef.current
    if (!section || !viewport || !track) return

    const measure = () => {
      const shouldPin = window.innerWidth >= 768 && !reducedMotion
      const nextDistance = Math.max(0, track.scrollWidth - viewport.clientWidth)
      const nextCenters = Array.from(track.querySelectorAll<HTMLElement>('[data-campaign-card]')).map((card) =>
        nextDistance === 0
          ? 0.5
          : Math.min(1, Math.max(0, (card.offsetLeft + card.offsetWidth / 2 - viewport.clientWidth / 2) / nextDistance)),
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
    <>
      <section
        ref={sectionRef}
        id="campaign-platform"
        aria-labelledby="campaign-platform-title"
        className="relative w-full scroll-mt-[104px] bg-white"
        style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}
      >
        <div
          className={`flex flex-col justify-center py-16 md:py-12 lg:py-2 ${
            pinned ? 'sticky top-0 h-svh min-h-0 overflow-hidden lg:top-[88px] lg:h-[calc(100svh-96px)]' : 'min-h-[620px]'
          }`}
        >
          <header className="mx-auto mb-9 w-full max-w-3xl px-5 text-center sm:mb-12 lg:mb-5">
            <h2 id="campaign-platform-title" className="!text-3xl !font-semibold tracking-tight text-[var(--landing-heading)] sm:!text-4xl">
              One platform for every campaign
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-[var(--landing-body)] sm:text-base lg:mt-2">
              Everything you need to create, review, fund, and track your campaigns.
            </p>
          </header>

          <div
            ref={viewportRef}
            role="region"
            aria-label="Campaign tools"
            tabIndex={0}
            className={`campaign-carousel-viewport w-full ${
              pinned ? 'overflow-hidden' : 'overflow-x-auto overscroll-x-contain'
            }`}
          >
            <motion.div
              ref={trackRef}
              style={{ x: pinned ? x : 0 }}
              className="campaign-carousel-track relative flex items-stretch gap-6 py-3"
            >
              {campaignTools.map((tool, index) => (
                <CampaignToolCard
                  key={tool.title}
                  {...tool}
                  progress={scrollYProgress}
                  center={centers[index] ?? (index + 0.5) / campaignTools.length}
                  pinned={pinned}
                />
              ))}
            </motion.div>
          </div>
          <div className="mt-5 flex justify-center gap-1.5 md:hidden" aria-hidden="true">
            {campaignTools.map((tool) => <span key={tool.title} className="size-1.5 rounded-full bg-slate-300" />)}
          </div>
        </div>
      </section>

      <section
        id="launch-campaigns"
        aria-labelledby="launch-campaigns-title"
        className="w-full scroll-mt-[104px] bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-8"
      >
        <div className="mx-auto max-w-7xl">
          <header className="mx-auto mb-9 max-w-3xl text-center sm:mb-12 lg:mb-6">
            <h2 id="launch-campaigns-title" className="!text-3xl !font-semibold tracking-tight text-[var(--landing-heading)] sm:!text-4xl">
              Launch campaigns in minutes
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-[var(--landing-body)] sm:text-base lg:mt-2">
              A straightforward path from your first idea to a campaign you can follow.
            </p>
          </header>
          <div className="grid gap-5 md:grid-cols-3">
            {launchSteps.map(({ title, icon: Icon, tone, iconTone, lines }, index) => (
              <motion.article
                key={title}
                initial={reducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : index * 0.08 }}
                className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_10px_30px_rgba(15,23,42,0.05)]"
              >
                <div className={`flex h-44 items-center justify-center bg-gradient-to-br lg:h-[clamp(108px,16svh,160px)] ${tone}`}>
                  <span className={`grid size-20 place-items-center rounded-[1.75rem] shadow-sm ${iconTone}`}>
                    <Icon size={34} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                </div>
                <div className="p-6 lg:p-5">
                  <h3 className="!text-lg !font-semibold text-[var(--landing-heading)]">{title}</h3>
                  <ul className="mt-3 space-y-2">
                    {lines.map((line) => (
                      <li key={line} className="text-sm leading-6 text-[var(--landing-body)]">{line}</li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
