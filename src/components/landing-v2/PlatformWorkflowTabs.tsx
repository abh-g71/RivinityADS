'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useMotionValueEvent, useReducedMotion, useScroll } from 'motion/react'

const workflowTabs = [
  {
    title: 'Create campaign',
    href: '/campaigns/new',
    lines: ['Set the name, budget, and region.', 'Review your setup before submitting.'],
  },
  {
    title: 'Preview your ad',
    href: '/ad-tester',
    lines: ['Check format, policy, and landing page.', 'Preview your creative before review.'],
  },
  {
    title: 'Track results',
    href: '/reports',
    lines: ['Review delivery and campaign activity.', 'Open reports in the advertiser console.'],
  },
  {
    title: 'Get paid',
    href: '/publisher/payments',
    lines: ['View publisher earnings and payout details.', 'Manage available payment methods.'],
  },
] as const

function ExampleLabel() {
  return (
    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-medium text-slate-500">
      Example data
    </span>
  )
}

function FormPreview() {
  return (
    <div className="space-y-2">
      {[
        ['Name', 'Spring launch preview'],
        ['Budget', '₹5,000'],
        ['Region', 'India'],
      ].map(([label, value]) => (
        <div key={label} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 px-3 py-2">
          <span className="text-xs text-slate-500">{label}</span>
          <span className="truncate text-right text-xs font-medium text-slate-700">{value}</span>
        </div>
      ))}
    </div>
  )
}

function CreativePreview() {
  return (
    <div className="grid gap-3 sm:grid-cols-[minmax(0,1.3fr)_minmax(150px,0.7fr)] sm:items-center">
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-slate-600">Native Banner</span>
          <span className="text-[11px] text-slate-500">nilabotanics.example</span>
        </div>
        <div className="flex min-h-20 items-center gap-3 rounded-lg bg-white p-2.5">
          <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-orange-100 text-xs font-bold text-orange-700" aria-hidden="true">
            NB
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-slate-900">Nila Botanics</p>
            <p className="mt-0.5 text-xs leading-snug text-slate-600">A brighter routine, made simple</p>
          </div>
          <span className="shrink-0 rounded-full bg-orange-500 px-3 py-1.5 text-xs font-semibold text-white">
            Shop Now
          </span>
        </div>
      </div>
      <ul className="space-y-2" aria-label="Creative checks">
        {['Format', 'Policy', 'Landing page'].map((check) => (
          <li key={check} className="flex items-center gap-2.5 text-xs text-slate-600">
            <svg viewBox="0 0 16 16" className="size-4 shrink-0 text-orange-600" aria-hidden="true">
              <path d="m3.5 8 3 3 6-6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
            </svg>
            {check}
          </li>
        ))}
      </ul>
    </div>
  )
}

function ResultsPreview() {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <p className="text-xs font-medium text-slate-500">Campaign activity</p>
        <ExampleLabel />
      </div>
      <svg viewBox="0 0 560 120" role="img" aria-label="Example campaign activity line chart" className="h-16 w-full overflow-visible">
        {[24, 60, 96].map((y) => (
          <line key={y} x1="10" x2="550" y1={y} y2={y} stroke="#E2E8F0" strokeDasharray="3 5" />
        ))}
        <path d="M12 94 C72 86 90 64 144 72 S225 42 278 56 S362 28 416 42 S500 18 548 22" fill="none" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <div className="mt-2.5 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-slate-200 px-3 py-2">
          <p className="text-[11px] text-slate-500">Impressions</p>
          <p className="mt-0.5 text-base font-semibold tabular-nums text-slate-800">58,240</p>
        </div>
        <div className="rounded-xl border border-slate-200 px-3 py-2">
          <p className="text-[11px] text-slate-500">Clicks</p>
          <p className="mt-0.5 text-base font-semibold tabular-nums text-slate-800">432</p>
        </div>
      </div>
    </div>
  )
}

function PayoutPreview() {
  return (
    <div className="mx-auto w-full max-w-sm rounded-xl border border-slate-200 bg-slate-50/60 p-3.5">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-xs font-medium text-slate-500">Publisher balance</span>
        <p className="text-xl font-semibold tabular-nums tracking-tight text-slate-900">₹1,245.50</p>
      </div>
      <div className="mt-2.5 flex items-center justify-between border-t border-slate-200/80 pt-2.5">
        <span className="text-xs text-slate-500">Payout method</span>
        <span className="text-xs font-medium text-slate-700">UPI</span>
      </div>
      <button type="button" disabled className="mt-3 inline-flex min-h-9 items-center justify-center rounded-full bg-orange-500 px-4 text-xs font-semibold text-white disabled:cursor-default disabled:opacity-100">
        Request payout
      </button>
    </div>
  )
}

function MiniScreen({ activeTab }: { activeTab: number }) {
  return (
    <div key={activeTab} className="platform-workflow-panel-enter w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_12px_30px_rgba(15,23,42,0.08)] sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-3 border-b border-slate-100 pb-2.5">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-orange-400" aria-hidden="true" />
          <p className="text-xs font-semibold text-slate-700">{workflowTabs[activeTab].title}</p>
        </div>
        <ExampleLabel />
      </div>
      {activeTab === 0 && <FormPreview />}
      {activeTab === 1 && <CreativePreview />}
      {activeTab === 2 && <ResultsPreview />}
      {activeTab === 3 && <PayoutPreview />}
    </div>
  )
}

export function PlatformWorkflowTabs() {
  const sectionRef = useRef<HTMLElement>(null)
  const jumpTargetRef = useRef<{ index: number; until: number } | null>(null)
  const [activeTab, setActiveTab] = useState(0)
  const [canPin, setCanPin] = useState(false)
  const reducedMotion = useReducedMotion() ?? false

  const pinned = canPin && !reducedMotion

  const { scrollYProgress } = useScroll({
    target: sectionRef,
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

    const nextIndex = Math.max(0, Math.min(workflowTabs.length - 1, Math.floor(value * workflowTabs.length)))
    const jump = jumpTargetRef.current

    if (jump) {
      if (nextIndex === jump.index || Date.now() > jump.until) {
        jumpTargetRef.current = null
      } else {
        return
      }
    }

    setActiveTab((current) => (current === nextIndex ? current : nextIndex))
  })

  function selectTab(index: number) {
    setActiveTab(index)

    if (!pinned || !sectionRef.current) return

    const section = sectionRef.current
    const rect = section.getBoundingClientRect()
    const scrollable = Math.max(1, rect.height - window.innerHeight)
    const stepFraction = (index + 0.4) / workflowTabs.length
    const targetY = window.scrollY + rect.top + scrollable * stepFraction

    jumpTargetRef.current = { index, until: Date.now() + 900 }
    window.scrollTo({ top: Math.max(0, targetY), behavior: 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      aria-labelledby="platform-workflow-title"
      className={`relative w-full scroll-mt-[104px] bg-white ${pinned ? '' : 'px-4 py-16 sm:px-6 sm:py-20 lg:px-8'}`}
      style={pinned ? { height: `${workflowTabs.length * 75}svh` } : undefined}
    >
      <div
        className={
          pinned
            ? 'sticky top-[88px] flex h-[calc(100svh-96px)] flex-col justify-center overflow-hidden px-4 sm:px-6 lg:px-8'
            : ''
        }
      >
        <div className="mx-auto w-full max-w-7xl">
          <header className={pinned ? 'mb-4 max-w-5xl' : 'mb-7 max-w-3xl sm:mb-9'}>
            <h2 id="platform-workflow-title" className="!text-3xl !font-semibold tracking-tight text-[var(--landing-heading)] sm:!text-4xl">
              Everything between your ad and your audience
            </h2>
          </header>

          <div
            className={`flex items-center justify-center rounded-[2rem] border border-slate-200 bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 ${
              pinned ? 'h-[285px] p-4 sm:h-[295px] sm:p-5 lg:h-[clamp(260px,40svh,345px)]' : 'min-h-[290px] p-4 sm:min-h-[320px] sm:p-6'
            }`}
          >
            <div
              id="platform-workflow-panel"
              role="tabpanel"
              aria-labelledby={`platform-workflow-tab-${activeTab}`}
              tabIndex={0}
              className="flex w-full justify-center"
            >
              <MiniScreen activeTab={activeTab} />
            </div>
          </div>

          <div className={`${pinned ? 'mt-4' : 'mt-6'} overflow-x-auto overscroll-x-contain`}>
            <div
              role="tablist"
              aria-label="Platform workflow"
              className="platform-workflow-tabs relative grid min-w-[720px] grid-cols-4 md:min-w-0"
            >
              <span className="absolute inset-x-0 top-0 h-px bg-slate-200" aria-hidden="true" />
              <span
                className="platform-workflow-indicator absolute left-0 top-0 z-10 h-0.5 w-1/4 bg-orange-500"
                style={{ transform: `translateX(${activeTab * 100}%)` }}
                aria-hidden="true"
              />
              {workflowTabs.map((tab, index) => {
                const isActive = activeTab === index
                return (
                  <div key={tab.title} className={`px-3 sm:px-5 ${pinned ? 'pt-3.5' : 'pt-5'}`}>
                    <button
                      type="button"
                      role="tab"
                      id={`platform-workflow-tab-${index}`}
                      aria-selected={isActive}
                      aria-controls="platform-workflow-panel"
                      onClick={() => selectTab(index)}
                      onKeyDown={(event) => {
                        const nextIndex = event.key === 'ArrowRight'
                          ? (index + 1) % workflowTabs.length
                          : event.key === 'ArrowLeft'
                            ? (index - 1 + workflowTabs.length) % workflowTabs.length
                            : null
                        if (nextIndex === null) return
                        event.preventDefault()
                        selectTab(nextIndex)
                        document.getElementById(`platform-workflow-tab-${nextIndex}`)?.focus()
                      }}
                      tabIndex={isActive ? 0 : -1}
                      className={`text-left text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--landing-primary)] sm:text-base ${
                        isActive ? 'text-[var(--landing-heading)]' : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {tab.title}
                    </button>
                    {isActive && (
                      <div className="mt-1.5 pb-1">
                        <p className="text-xs leading-5 text-[var(--landing-body)]">
                          <span className="block">{tab.lines[0]}</span>
                          <span className="block">{tab.lines[1]}</span>
                        </p>
                        <Link
                          href={tab.href}
                          className="mt-1.5 inline-flex text-xs font-semibold text-orange-700 underline decoration-orange-200 underline-offset-4 hover:text-orange-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--landing-primary)]"
                        >
                          Explore {tab.title.toLowerCase()}
                        </Link>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes platform-workflow-panel-enter {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .platform-workflow-panel-enter {
          animation: platform-workflow-panel-enter 380ms ease-out both;
        }

        .platform-workflow-indicator {
          transition: transform 450ms cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        @media (prefers-reduced-motion: reduce) {
          .platform-workflow-panel-enter {
            animation: none;
          }

          .platform-workflow-indicator {
            transition: none;
          }
        }
      `}</style>
    </section>
  )
}
