'use client'

import { useEffect, useRef, useState } from 'react'
import {
  BarChart3,
  CreditCard,
  Globe,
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

function CardPreview({ kind }: { kind: PreviewKind }) {
  if (kind === 'reports') {
    return (
      <div className="flex h-full items-end gap-3 px-6 pb-5 pt-8" aria-hidden="true">
        {[35, 54, 43, 76, 62, 92, 70, 100].map((height, index) => (
          <span
            key={index}
            className={`flex-1 rounded-t-md ${index === 5 ? 'bg-orange-400' : 'bg-slate-200'}`}
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
    )
  }

  if (kind === 'tester') {
    return (
      <div className="flex h-full items-center justify-center p-5" aria-hidden="true">
        <div className="w-full max-w-[210px] rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
          <div className="mb-3 flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-slate-200" />
            <span className="size-2 rounded-full bg-slate-200" />
            <span className="ml-auto h-2 w-12 rounded-full bg-slate-100" />
          </div>
          <div className="flex h-20 items-end gap-2 rounded-lg bg-orange-50 p-3">
            <span className="h-7 w-7 rounded-lg bg-orange-200" />
            <span className="mb-1 h-2 w-20 rounded-full bg-slate-200" />
            <span className="mb-1 h-2 w-10 rounded-full bg-slate-100" />
          </div>
          <div className="mt-3 flex items-center justify-between">
            <span className="h-2 w-16 rounded-full bg-slate-200" />
            <span className="h-5 w-12 rounded-full bg-orange-400" />
          </div>
        </div>
      </div>
    )
  }

  if (kind === 'tag') {
    return (
      <div className="flex h-full items-center justify-center p-5" aria-hidden="true">
        <div className="w-full max-w-[230px] space-y-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2">
            <span className="size-6 rounded-md bg-orange-100" />
            <span className="h-2 w-20 rounded-full bg-slate-200" />
          </div>
          <div className="space-y-2 rounded-lg bg-slate-50 p-3">
            <span className="block h-1.5 w-full rounded-full bg-slate-200" />
            <span className="block h-1.5 w-4/5 rounded-full bg-slate-200" />
            <span className="block h-1.5 w-3/5 rounded-full bg-orange-200" />
          </div>
        </div>
      </div>
    )
  }

  if (kind === 'funds') {
    return (
      <div className="flex h-full items-center justify-center p-5" aria-hidden="true">
        <div className="w-full max-w-[230px] rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="h-2 w-16 rounded-full bg-slate-200" />
            <CreditCard className="size-4 text-orange-400" />
          </div>
          <div className="mt-5 h-5 w-28 rounded-full bg-slate-100" />
          <div className="mt-4 flex gap-2">
            <span className="h-7 flex-1 rounded-lg border border-slate-200" />
            <span className="h-7 w-16 rounded-lg bg-orange-400" />
          </div>
        </div>
      </div>
    )
  }

  if (kind === 'review') {
    return (
      <div className="flex h-full items-center justify-center p-5" aria-hidden="true">
        <div className="w-full max-w-[230px] space-y-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
          {[0, 1, 2].map((item) => (
            <div key={item} className="flex items-center gap-3">
              <span className={`size-7 rounded-lg ${item === 0 ? 'bg-orange-100' : 'bg-slate-100'}`} />
              <span className="h-2 flex-1 rounded-full bg-slate-200" />
              <span className={`h-5 w-12 rounded-full ${item === 0 ? 'bg-orange-100' : 'bg-slate-100'}`} />
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full items-center justify-center p-5" aria-hidden="true">
      <div className="w-full max-w-[230px] rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <span className="h-2 w-20 rounded-full bg-slate-200" />
          <Globe className="size-4 text-slate-300" />
        </div>
        <div className="mt-4 space-y-3">
          <span className="block h-8 rounded-lg bg-slate-50" />
          <div className="flex gap-2">
            <span className="h-6 flex-1 rounded-md bg-slate-100" />
            <span className="h-6 w-14 rounded-md bg-orange-100" />
          </div>
          <div className="flex justify-end">
            <span className="h-6 w-16 rounded-full bg-orange-400" />
          </div>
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
      className="relative flex h-[330px] min-w-0 flex-col overflow-hidden rounded-3xl border-2 bg-white shadow-[0_12px_36px_rgba(15,23,42,0.06)] sm:h-[350px]"
      aria-label={`${title}: ${description}`}
    >
      <div className="flex items-start justify-between px-6 pt-6">
        <div>
          <h3 className="!text-lg !font-semibold text-[var(--landing-heading)]">{title}</h3>
          <p className="mt-1 !text-sm text-[var(--landing-body)]">{description}</p>
        </div>
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-orange-50 text-orange-500" aria-hidden="true">
          <LayoutDashboard size={17} />
        </span>
      </div>
      <div className="mt-4 min-h-0 flex-1 border-t border-slate-100 bg-slate-50/60">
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
        className="relative w-full bg-white"
        style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}
      >
        <div
          className={`flex flex-col justify-center py-16 md:py-12 ${
            pinned ? 'sticky top-0 h-svh min-h-0 overflow-hidden' : 'min-h-[620px]'
          }`}
        >
          <header className="mx-auto mb-9 w-full max-w-3xl px-5 text-center sm:mb-12">
            <h2 id="campaign-platform-title" className="!text-3xl !font-semibold tracking-tight text-[var(--landing-heading)] sm:!text-4xl">
              One platform for every campaign
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-[var(--landing-body)] sm:text-base">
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
              className="campaign-carousel-track relative flex items-stretch gap-6"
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
        className="w-full bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      >
        <div className="mx-auto max-w-7xl">
          <header className="mx-auto mb-9 max-w-3xl text-center sm:mb-12">
            <h2 id="launch-campaigns-title" className="!text-3xl !font-semibold tracking-tight text-[var(--landing-heading)] sm:!text-4xl">
              Launch campaigns in minutes
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-[var(--landing-body)] sm:text-base">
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
                <div className={`flex h-44 items-center justify-center bg-gradient-to-br ${tone}`}>
                  <span className={`grid size-20 place-items-center rounded-[1.75rem] shadow-sm ${iconTone}`}>
                    <Icon size={34} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                </div>
                <div className="p-6">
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
