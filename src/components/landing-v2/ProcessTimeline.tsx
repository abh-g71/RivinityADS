'use client'

import Link from 'next/link'
import { useScrollReveal } from '@/components/landing-v2/useScrollReveal'

const steps = [
  {
    number: '01',
    title: 'Fund and Target',
    description: 'Fund your wallet, target a city or region, and select placements.',
  },
  {
    number: '02',
    title: 'Pre-flight Ad Tester',
    description: 'Preview creative formats and check the destination before submission.',
  },
  {
    number: '03',
    title: 'Admin Approval',
    description: 'Campaign details and creative are reviewed before delivery.',
  },
  {
    number: '04',
    title: 'Live Delivery',
    description: 'Track impressions and delivery across publisher inventory worldwide.',
  },
] as const

export function ProcessTimeline() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="process-timeline-title"
      className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <div className="rounded-[32px] bg-[#14121D] px-5 py-10 text-white sm:px-8 sm:py-12 lg:px-12">
        <h2
          id="process-timeline-title"
          className="mx-auto max-w-3xl text-center text-3xl font-semibold leading-tight sm:text-4xl"
        >
          From ad submission to live delivery in 4 steps.
        </h2>

        <ol className="relative mt-10 grid gap-5 lg:grid-cols-4">
          <div
            aria-hidden="true"
            className="absolute bottom-5 left-1/2 top-5 w-px -translate-x-1/2 bg-white/25 lg:hidden"
          />
          <div
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-5 hidden h-px bg-white/25 lg:block"
          />
          {steps.map((step, index) => (
            <TimelineStep key={step.number} step={step} index={index} />
          ))}
        </ol>

        <div className="mt-8 text-center">
          <Link
            href="/campaigns/new"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#6EE7B7] px-6 text-sm font-bold text-[#111827] transition-colors hover:bg-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#14121D]"
          >
            Start your first campaign →
          </Link>
        </div>
      </div>
    </section>
  )
}

function TimelineStep({
  step,
  index,
}: {
  step: (typeof steps)[number]
  index: number
}) {
  const reveal = useScrollReveal(index)

  return (
    <li className="relative flex flex-col items-center text-center">
      <span
        aria-hidden="true"
        className="relative z-10 grid size-10 place-items-center rounded-full border border-white/30 bg-[#14121D] text-xs font-semibold tabular-nums text-[#6EE7B7]"
      >
        {step.number}
      </span>
      <article
        ref={reveal}
        className="mt-4 w-full rounded-2xl border border-white/10 bg-[#1D1A27] p-5"
      >
        <h3 className="text-lg font-semibold">
          {step.number} {step.title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-white/70">
          {step.description}
        </p>
      </article>
    </li>
  )
}
