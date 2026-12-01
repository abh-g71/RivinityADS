'use client'

import { useRef, useState } from 'react'
import { Check, ChevronDown, Copy } from 'lucide-react'
import { consoleShowcaseContent } from '@/data/landing'
import { useScrollReveal } from '@/components/landing-v2/useScrollReveal'

function smoothPath(values: readonly number[]) {
  const width = 520
  const height = 180
  const padding = 12
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const points = values.map((value, index) => ({
    x: padding + (index * (width - padding * 2)) / (values.length - 1),
    y: height - padding - ((value - min) / span) * (height - padding * 2),
  }))

  return points.reduce((path, point, index) => {
    if (index === 0) return `M ${point.x} ${point.y}`
    const previous = points[index - 1]
    const midpoint = (previous.x + point.x) / 2
    return `${path} Q ${previous.x} ${previous.y} ${midpoint} ${(previous.y + point.y) / 2}`
  }, '') + ` T ${points[points.length - 1].x} ${points[points.length - 1].y}`
}

function WorkflowAccordion() {
  const [openIndex, setOpenIndex] = useState(0)
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([])
  const reveal = useScrollReveal(0)

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    const itemCount = consoleShowcaseContent.workflow.length
    let nextIndex: number | undefined

    switch (event.key) {
      case 'ArrowDown':
        nextIndex = (index + 1) % itemCount
        break
      case 'ArrowUp':
        nextIndex = (index - 1 + itemCount) % itemCount
        break
      case 'Home':
        nextIndex = 0
        break
      case 'End':
        nextIndex = itemCount - 1
        break
      default:
        return
    }

    event.preventDefault()
    buttonRefs.current[nextIndex]?.focus()
  }

  return (
    <div
      ref={reveal}
      aria-label={consoleShowcaseContent.accordionLabel}
      className="divide-y divide-black/10"
    >
      {consoleShowcaseContent.workflow.map((item, index) => {
        const expanded = openIndex === index
        const buttonId = `workflow-trigger-${index}`
        const panelId = `workflow-panel-${index}`

        return (
          <div key={item.title} className="py-1">
            <h3>
              <button
                ref={(element) => {
                  buttonRefs.current[index] = element
                }}
                id={buttonId}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpenIndex(expanded ? -1 : index)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className="flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left text-base font-semibold text-[var(--ra-ink)] transition-colors hover:text-[var(--ra-violet)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)]"
              >
                <span className="flex items-center gap-3">
                  <span className={`text-xs font-semibold tabular-nums ${expanded ? 'text-[var(--ra-violet)]' : 'text-[var(--ra-ink-secondary)]'}`}>
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {item.title}
                </span>
                <ChevronDown
                  size={18}
                  aria-hidden="true"
                  className={`shrink-0 transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!expanded}
              inert={!expanded}
              className="grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none"
              style={{ gridTemplateRows: expanded ? '1fr' : '0fr' }}
            >
              <div className="overflow-hidden">
                <p className="max-w-lg pb-4 pl-9 pr-4 text-sm leading-6 text-[var(--ra-ink-secondary)]">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

function ForecastChart({ regionIndex }: { regionIndex: number }) {
  const region = consoleShowcaseContent.regions[regionIndex]

  return (
    <svg
      viewBox="0 0 520 210"
      role="img"
      aria-label={`${consoleShowcaseContent.forecastSeriesLabel} — ${region.name}`}
      className="mt-4 h-48 w-full overflow-visible"
    >
      <defs>
        <linearGradient id="forecast-area" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#7C3AED" stopOpacity="0" />
        </linearGradient>
      </defs>
      {[48, 96, 144, 192].map((y) => (
        <line key={y} x1="12" x2="508" y1={y} y2={y} stroke="#E5E7EB" strokeDasharray="3 5" />
      ))}
      <path
        d={`${smoothPath(region.impressions)} L 508 192 L 12 192 Z`}
        fill="url(#forecast-area)"
        transform="translate(0 6)"
      />
      <path
        d={smoothPath(region.impressions)}
        fill="none"
        stroke="#7C3AED"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-[d] duration-500"
      />
      <path
        d={smoothPath(region.ecpmTrend)}
        fill="none"
        stroke="#10B981"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="7 5"
        className="transition-[d] duration-500"
      />
      {consoleShowcaseContent.chartTimes.map((time, index) => (
        <text
          key={time}
          x={12 + (index * 496) / (consoleShowcaseContent.chartTimes.length - 1)}
          y="207"
          fill="#6B7280"
          fontSize="10"
          textAnchor="middle"
        >
          {time}
        </text>
      ))}
    </svg>
  )
}

function ForecastCard() {
  const [regionIndex, setRegionIndex] = useState(0)
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle')
  const region = consoleShowcaseContent.regions[regionIndex]
  const reveal = useScrollReveal(1)

  async function copyEmbed() {
    try {
      await navigator.clipboard.writeText(consoleShowcaseContent.embedSnippet)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('error')
    }
  }

  return (
    <article
      ref={reveal}
      className="rounded-[1.75rem] border border-black/10 bg-white p-5 shadow-[0_16px_45px_rgba(17,24,39,0.06)] sm:p-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-semibold text-[var(--ra-ink)]">
            {consoleShowcaseContent.forecastTitle}
          </h3>
          <p className="mt-1 text-xs text-[var(--ra-ink-secondary)]">
            {consoleShowcaseContent.forecastLabel}
          </p>
        </div>
        <div
          role="group"
          aria-label={consoleShowcaseContent.regionGroupLabel}
          className="flex flex-wrap gap-1 rounded-full bg-[var(--ra-bg)] p-1"
        >
          {consoleShowcaseContent.regions.map((item, index) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={regionIndex === index}
              onClick={() => setRegionIndex(index)}
              className={`rounded-full px-2.5 py-1.5 text-[10px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)] sm:px-3 sm:text-xs ${
                regionIndex === index
                  ? 'bg-[var(--ra-dark)] text-white'
                  : 'text-[var(--ra-ink-secondary)] hover:text-[var(--ra-ink)]'
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>

      <ForecastChart regionIndex={regionIndex} />
      <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-[var(--ra-ink-secondary)]">
        <span className="inline-flex items-center gap-2">
          <span className="size-2 rounded-full bg-violet-600" aria-hidden="true" />
          {consoleShowcaseContent.impressionsSeriesLabel}
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
          {consoleShowcaseContent.ecpmSeriesLabel}
        </span>
      </div>

      <div className="mt-5 grid gap-3 border-t border-black/10 pt-4 sm:grid-cols-2">
        <div>
          <p className="text-xs text-[var(--ra-ink-secondary)]">{consoleShowcaseContent.blendedEcpmLabel}</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums tracking-tight text-[var(--ra-ink)]">
            {region.ecpm}
          </p>
        </div>
        <div className="sm:text-right">
          <p className="text-xs text-[var(--ra-ink-secondary)]">{consoleShowcaseContent.payoutLabel}</p>
          <p className="mt-1 text-sm font-semibold text-[var(--ra-ink)]">
            {consoleShowcaseContent.nextPayoutLabel}
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-2xl bg-[var(--ra-bg)] p-3 sm:p-4">
        <div className="mb-2 flex items-center justify-between gap-3">
          <p className="text-xs font-semibold text-[var(--ra-ink)]">{consoleShowcaseContent.embedTitle}</p>
          <button
            type="button"
            onClick={copyEmbed}
            className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 text-xs font-semibold text-[var(--ra-ink)] transition-colors hover:bg-violet-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)]"
          >
            {copyStatus === 'copied' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            {copyStatus === 'copied' ? consoleShowcaseContent.embedCopiedLabel : consoleShowcaseContent.embedCopyLabel}
          </button>
        </div>
        <pre className="overflow-x-auto whitespace-pre-wrap break-all rounded-xl border border-black/5 bg-white px-3 py-2.5 text-[10px] leading-5 text-[var(--ra-ink-secondary)]">
          <code>{consoleShowcaseContent.embedSnippet}</code>
        </pre>
        <p aria-live="polite" role="status" className={`mt-2 min-h-4 text-xs ${copyStatus === 'error' ? 'text-red-700' : 'text-emerald-800'}`}>
          {copyStatus === 'copied'
            ? consoleShowcaseContent.embedCopyAnnouncement
            : copyStatus === 'error'
              ? consoleShowcaseContent.embedErrorLabel
              : ''}
        </p>
      </div>
    </article>
  )
}

export function ConsoleShowcase() {
  return (
    <section
      id="exchange-tools"
      aria-labelledby="console-showcase-title"
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-12 sm:px-6 lg:px-8 lg:py-16"
    >
      <header className="mb-7 max-w-2xl">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--ra-violet)]">
          {consoleShowcaseContent.eyebrow}
        </p>
        <h2 id="console-showcase-title" className="mt-3 text-3xl font-semibold text-[var(--ra-ink)] sm:text-4xl">
          {consoleShowcaseContent.title}
        </h2>
      </header>
      <div className="grid gap-5 min-[768px]:grid-cols-2 lg:gap-8">
        <WorkflowAccordion />
        <ForecastCard />
      </div>
    </section>
  )
}
