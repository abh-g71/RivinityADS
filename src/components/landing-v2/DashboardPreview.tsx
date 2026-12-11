'use client'

import { useState } from 'react'
import {
  BarChart3,
  CreditCard,
  Globe,
  LayoutDashboard,
  Layers,
  Search,
} from 'lucide-react'
import { useScrollReveal } from '@/components/landing-v2/useScrollReveal'

type Metric = 'Earnings' | 'Impressions' | 'Clicks'

const numberFormat = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })
const currencyFormat = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 })
const metrics: Metric[] = ['Earnings', 'Impressions', 'Clicks']
const chartPaths: Record<Metric, { current: string; previous: string }> = {
  Earnings: {
    current: 'M24 150 C58 142 68 126 104 132 S153 112 184 116 S230 88 264 98 S307 72 344 82 S393 55 424 66 S469 34 504 48 S550 27 576 24',
    previous: 'M24 158 C60 148 78 145 104 146 S152 130 184 138 S232 120 264 126 S309 104 344 112 S391 88 424 102 S472 76 504 91 S550 69 576 76',
  },
  Impressions: {
    current: 'M24 156 C60 142 72 148 104 126 S153 133 184 107 S230 116 264 88 S308 100 344 72 S394 81 424 58 S466 68 504 39 S545 45 576 24',
    previous: 'M24 160 C58 151 78 155 104 145 S153 138 184 132 S228 139 264 116 S309 128 344 104 S391 111 424 90 S470 100 504 77 S548 87 576 68',
  },
  Clicks: {
    current: 'M24 155 C59 150 73 132 104 139 S151 104 184 115 S229 92 264 103 S305 63 344 77 S393 51 424 68 S468 37 504 52 S547 28 576 24',
    previous: 'M24 164 C60 154 77 158 104 148 S151 143 184 139 S230 118 264 128 S306 103 344 117 S393 91 424 104 S469 80 504 96 S549 70 576 80',
  },
}

function CountValue({
  target,
  format,
}: {
  target: number
  format: (value: number) => string
}) {
  return <>{format(target)}</>
}

function TrendBadge({ value }: { value: string }) {
  return (
    <span className="shrink-0 rounded-full bg-orange-50 px-2 py-1 text-[10px] font-medium tabular-nums text-orange-700">
      {value}
    </span>
  )
}

function TrendChart({ metric }: { metric: Metric }) {
  const paths = chartPaths[metric]
  const area = `${paths.current} L576 184 L24 184 Z`

  return (
    <svg
      key={metric}
      viewBox="0 0 600 190"
      preserveAspectRatio="none"
      className="h-full min-h-0 w-full"
      role="img"
      aria-label={`${metric} for the current and previous periods`}
    >
      <path d={area} fill="rgba(249,115,22,0.07)" />
      <path
        d={paths.previous}
        fill="none"
        stroke="#CBD5E1"
        strokeWidth="2"
        strokeDasharray="5 6"
        strokeLinecap="round"
      />
      <path
        d={paths.current}
        fill="none"
        stroke="var(--landing-primary)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  )
}

const navGroups = [
  {
    title: 'INVENTORY',
    items: [
      { label: 'Websites', Icon: Globe },
      { label: 'Ad Placements', Icon: Layers },
    ],
  },
  {
    title: 'INSIGHTS',
    items: [{ label: 'Statistics', Icon: BarChart3 }, { label: 'Earnings', Icon: BarChart3 }],
  },
  {
    title: 'MONEY',
    items: [{ label: 'Payments', Icon: CreditCard }],
  },
]

export function DashboardPreview() {
  const [metric, setMetric] = useState<Metric>('Earnings')
  const sectionRef = useScrollReveal()

  const stats = [
    { label: 'Earnings', value: 7860, format: (value: number) => `₹${currencyFormat.format(value)}`, trend: '+12.6%' },
    { label: 'Impressions', value: 99200, format: (value: number) => numberFormat.format(value), trend: '+15.9%' },
    { label: 'Clicks', value: 2380, format: (value: number) => numberFormat.format(value), trend: '+9.4%' },
    { label: 'eCPM', value: 7923, format: (value: number) => `₹${(value / 100).toFixed(2)}`, trend: '-1.3%' },
  ]
  const chartTotal = metric === 'Earnings'
    ? stats[0].value
    : metric === 'Impressions'
      ? stats[1].value
      : stats[2].value
  const formatChartTotal = (value: number) => metric === 'Earnings'
    ? `₹${currencyFormat.format(value)}`
    : numberFormat.format(value)

  function selectMetric(next: Metric) {
    setMetric(next)
  }

  return (
    <section
      ref={sectionRef}
      id="dashboard-preview"
      className="scroll-mt-[104px] bg-white px-4 py-16 text-[var(--landing-heading)] sm:px-6 sm:py-20 lg:px-8 lg:py-6"
    >
      <div className="mx-auto w-full max-w-7xl">
        <header className="mb-7 flex flex-wrap items-end justify-between gap-3 sm:mb-9 lg:mb-4">
          <h2>Your campaigns, at a glance</h2>
          <span className="shrink-0 text-xs font-medium text-[var(--landing-body)]">Example data</span>
        </header>

        <div className="rounded-3xl border border-slate-200 bg-slate-50 p-2 shadow-[0_12px_36px_rgba(15,23,42,0.06)] sm:p-4 lg:p-3">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white lg:flex">
          <aside className="hidden w-[170px] shrink-0 flex-col border-r border-slate-200 bg-slate-50/60 p-3 lg:flex">
            <div className="flex items-center gap-2 px-1 py-1.5">
              <span className="grid size-8 place-items-center rounded-full bg-[var(--landing-primary)] text-sm font-semibold text-white">R</span>
              <span className="text-xs font-semibold">RivinityADS</span>
            </div>
            <nav aria-label="Dashboard preview" className="mt-5 space-y-4">
              <div className="rounded-full bg-orange-50 px-3 py-2 text-orange-700">
                <span className="flex items-center gap-2 text-xs font-medium">
                  <LayoutDashboard size={14} aria-hidden="true" /> Dashboard
                </span>
              </div>
              {navGroups.map((group) => (
                <div key={group.title}>
                  <p className="px-2 text-[9px] font-semibold tracking-[0.12em] text-slate-400">{group.title}</p>
                  <ul className="mt-1 space-y-0.5">
                    {group.items.map(({ label, Icon }) => (
                      <li key={label} className="flex items-center gap-2 rounded-full px-2 py-1.5 text-[11px] text-slate-600">
                        <Icon size={13} aria-hidden="true" /> {label}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </aside>

          <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-4 lg:p-3.5">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-sm font-semibold">Publisher Console</h3>
              <label className="flex h-8 w-40 items-center gap-2 rounded-full border border-slate-200 px-3 text-slate-400 sm:w-52">
                <Search size={13} aria-hidden="true" />
                <input aria-label="Search pages" placeholder="Search pages" className="min-w-0 flex-1 bg-transparent text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none" />
              </label>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2 lg:mt-2.5 lg:grid-cols-4">
              {stats.map((stat) => (
                <article
                  key={stat.label}
                  className="min-w-0 rounded-xl border border-slate-200 bg-white p-2.5 sm:p-3"
                >
                  <p className="text-[10px] text-slate-500 sm:text-xs">{stat.label}</p>
                  <div className="mt-1 flex flex-wrap items-center justify-between gap-1">
                    <p className="font-sans text-base font-semibold tabular-nums sm:text-lg">
                      <CountValue target={stat.value} format={stat.format} />
                    </p>
                    <TrendBadge value={stat.trend} />
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-3 grid gap-3 lg:mt-2.5 lg:min-h-[clamp(260px,36svh,360px)] lg:flex-1 lg:grid-cols-[minmax(0,1.6fr)_minmax(250px,1fr)] lg:gap-2.5">
              <section
                aria-label="Publisher performance"
                className="flex min-h-[240px] min-w-0 flex-col rounded-xl border border-slate-200 p-3 sm:p-4 lg:min-h-0"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div role="group" aria-label="Performance metric" className="flex items-center gap-1">
                    {metrics.map((item) => (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={metric === item}
                        onClick={() => selectMetric(item)}
                        className={`rounded-full px-3 py-1.5 text-[10px] font-medium sm:text-xs ${metric === item ? 'bg-[var(--landing-primary)] text-white' : 'text-slate-600 hover:bg-orange-50 hover:text-orange-700'}`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-3 text-[9px] text-slate-500 sm:text-[10px]">
                    <span className="flex items-center gap-1.5"><span className="h-0.5 w-4 bg-[var(--landing-primary)]" aria-hidden="true" />This period</span>
                    <span className="flex items-center gap-1.5"><span className="w-4 border-t border-dashed border-slate-300" aria-hidden="true" />Previous</span>
                  </div>
                </div>
                <p className="mt-3 text-base font-semibold tabular-nums sm:text-lg">
                  <CountValue target={chartTotal} format={formatChartTotal} />{' '}
                  <span className="text-xs font-normal text-slate-500 sm:text-sm">in the last 30 days</span>
                </p>
                <div className="mt-2 min-h-0 flex-1">
                  <TrendChart metric={metric} />
                </div>
              </section>

              <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:flex-col">
                <section aria-label="Next payout" className="rounded-xl border border-slate-200 p-3 sm:p-4">
                  <h3 className="text-xs font-semibold sm:text-sm">Next payout</h3>
                  <p className="mt-2 text-lg font-semibold tabular-nums sm:text-xl">₹7,860 / ₹10,000</p>
                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-[var(--landing-primary)]" style={{ width: '79%' }} />
                  </div>
                  <p className="mt-2 text-[10px] text-slate-500 sm:text-xs">79% of the minimum payout.</p>
                </section>

                <section aria-label="Tasks to complete" className="rounded-xl border border-slate-200 p-3 sm:p-4 lg:flex-1">
                  <h3 className="text-xs font-semibold sm:text-sm">Tasks to complete</h3>
                  <ul className="mt-1 divide-y divide-slate-100">
                    {[
                      { label: 'Site is in review', action: 'View' },
                      { label: 'Add a payout method', action: 'Add' },
                    ].map((task) => (
                      <li key={task.label} className="flex items-center justify-between gap-2 py-2.5">
                        <span className="min-w-0 text-[11px] text-slate-600 sm:text-xs">{task.label}</span>
                        <button type="button" className="shrink-0 rounded-full border border-slate-200 px-3 py-1 text-[10px] font-medium text-slate-700 hover:border-orange-200 hover:text-orange-700 sm:text-xs">
                          {task.action}
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>
          </div>
          </div>
        </div>
      </div>
    </section>
  )
}

