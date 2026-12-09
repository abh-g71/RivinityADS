'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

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
    <div className="space-y-2.5">
      {[
        ['Name', 'Coffee shop launch'],
        ['Budget', '₹50,000'],
        ['Region', 'Delhi, Mumbai'],
      ].map(([label, value]) => (
        <div key={label} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 px-3 py-2.5">
          <span className="text-xs text-slate-500">{label}</span>
          <span className="truncate text-right text-xs font-medium text-slate-700">{value}</span>
        </div>
      ))}
    </div>
  )
}

function CreativePreview() {
  return (
    <div className="grid gap-4 sm:grid-cols-[minmax(0,1.3fr)_minmax(150px,0.7fr)] sm:items-center">
      <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
        <div className="mb-3 flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2 rounded-full bg-slate-300" />
          <span className="size-2 rounded-full bg-slate-300" />
          <span className="size-2 rounded-full bg-slate-300" />
          <span className="ml-auto h-2 w-14 rounded-full bg-slate-200" />
        </div>
        <div className="flex min-h-24 items-center gap-3 rounded-lg bg-white p-3">
          <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-orange-100" aria-hidden="true">
            <span className="size-5 rounded-full border-2 border-orange-400" />
          </span>
          <div className="min-w-0 flex-1">
            <span className="block h-2 w-3/4 rounded-full bg-slate-300" />
            <span className="mt-2 block h-1.5 w-full rounded-full bg-slate-100" />
            <span className="mt-1.5 block h-1.5 w-2/3 rounded-full bg-slate-100" />
          </div>
          <span className="h-7 w-14 shrink-0 rounded-full bg-orange-400" aria-hidden="true" />
        </div>
      </div>
      <ul className="space-y-2.5" aria-label="Creative checks">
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
      <div className="mb-4 flex items-center justify-between">
        <p className="text-xs font-medium text-slate-500">Campaign activity</p>
        <ExampleLabel />
      </div>
      <svg viewBox="0 0 560 150" role="img" aria-label="Example campaign activity line chart" className="h-32 w-full overflow-visible">
        {[30, 75, 120].map((y) => (
          <line key={y} x1="10" x2="550" y1={y} y2={y} stroke="#E2E8F0" strokeDasharray="3 5" />
        ))}
        <path d="M12 116 C72 108 90 82 144 91 S225 54 278 71 S362 36 416 53 S500 22 548 28" fill="none" stroke="#F97316" strokeWidth="3" strokeLinecap="round" />
      </svg>
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div className="rounded-xl border border-slate-200 p-3">
          <p className="text-[11px] text-slate-500">Impressions</p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-slate-800">12,480</p>
        </div>
        <div className="rounded-xl border border-slate-200 p-3">
          <p className="text-[11px] text-slate-500">Clicks</p>
          <p className="mt-1 text-lg font-semibold tabular-nums text-slate-800">318</p>
        </div>
      </div>
    </div>
  )
}

function PayoutPreview() {
  return (
    <div className="mx-auto w-full max-w-sm rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-slate-500">Publisher balance</span>
        <ExampleLabel />
      </div>
      <p className="mt-4 text-3xl font-semibold tracking-tight text-slate-900">₹1,245.50</p>
      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-xs text-slate-500">Payout method</span>
        <span className="text-xs font-medium text-slate-700">UPI</span>
      </div>
      <button type="button" disabled className="mt-5 inline-flex min-h-10 items-center justify-center rounded-full bg-orange-500 px-4 text-xs font-semibold text-white disabled:cursor-default disabled:opacity-100">
        Request payout
      </button>
    </div>
  )
}

function MiniScreen({ activeTab }: { activeTab: number }) {
  return (
    <div key={activeTab} className="platform-workflow-panel-enter w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_12px_30px_rgba(15,23,42,0.08)] sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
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
  const [activeTab, setActiveTab] = useState(0)
  const [paused, setPaused] = useState(false)
  const [stoppedByClick, setStoppedByClick] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updatePreference = () => setReducedMotion(preference.matches)
    updatePreference()
    preference.addEventListener('change', updatePreference)
    return () => preference.removeEventListener('change', updatePreference)
  }, [])

  useEffect(() => {
    if (paused || stoppedByClick || reducedMotion) return
    const interval = window.setInterval(() => {
      setActiveTab((current) => (current + 1) % workflowTabs.length)
    }, 5000)
    return () => window.clearInterval(interval)
  }, [paused, stoppedByClick, reducedMotion])

  function selectTab(index: number) {
    setActiveTab(index)
    setStoppedByClick(true)
  }

  return (
    <section
      aria-labelledby="platform-workflow-title"
      data-landing-scroll-reveal
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-7 max-w-3xl sm:mb-9">
          <h2 id="platform-workflow-title" className="!text-3xl !font-semibold tracking-tight text-[var(--landing-heading)] sm:!text-4xl">
            Everything between your ad and your audience
          </h2>
        </header>

        <div className="flex min-h-[350px] items-center justify-center rounded-[2rem] border border-slate-200 bg-gradient-to-br from-slate-50 via-slate-100 to-slate-200 p-4 sm:min-h-[380px] sm:p-8">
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

        <div className="mt-6 overflow-x-auto overscroll-x-contain">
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
                <div key={tab.title} className="px-3 pt-5 sm:px-5">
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
                    <div className="mt-2 pb-2">
                      <p className="text-xs leading-5 text-[var(--landing-body)]">
                        <span className="block">{tab.lines[0]}</span>
                        <span className="block">{tab.lines[1]}</span>
                      </p>
                      <Link
                        href={tab.href}
                        className="mt-2 inline-flex text-xs font-semibold text-orange-700 underline decoration-orange-200 underline-offset-4 hover:text-orange-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--landing-primary)]"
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
