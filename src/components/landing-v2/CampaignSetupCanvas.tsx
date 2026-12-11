'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

type SetupFieldKey = 'budget' | 'region' | 'format' | 'creative'

const setupFields: { key: SetupFieldKey; title: string; rowTitle?: string; value: string; detail?: string }[] = [
  { key: 'budget', title: 'Budget', value: '₹50,000', detail: 'Example data' },
  { key: 'region', title: 'Region', value: 'Delhi, Mumbai' },
  { key: 'format', title: 'Ad format', rowTitle: 'Format', value: 'Banner' },
  { key: 'creative', title: 'Creative', value: 'Coffee shop launch' },
]

type ConnectionLayout = {
  viewBox: string
  paths: string[]
}

function measureConnections(canvas: HTMLDivElement): ConnectionLayout {
  const bounds = canvas.getBoundingClientRect()
  const centerCard = canvas.querySelector<HTMLElement>('[data-setup-campaign]')
  const centerBounds = centerCard?.getBoundingClientRect()
  const width = Math.max(1, Math.round(bounds.width))
  const height = Math.max(1, Math.round(bounds.height))

  if (!centerBounds) return { viewBox: `0 0 ${width} ${height}`, paths: [] }

  const paths = setupFields.map(({ key }) => {
    const source = canvas.querySelector<HTMLElement>(`[data-setup-card="${key}"]`)
    const target = canvas.querySelector<HTMLElement>(`[data-setup-row="${key}"]`)
    if (!source || !target) return ''

    const sourceBounds = source.getBoundingClientRect()
    const targetBounds = target.getBoundingClientRect()
    const isLeft = sourceBounds.right <= centerBounds.left
    const direction = isLeft ? 1 : -1
    const startX = (isLeft ? sourceBounds.right : sourceBounds.left) - bounds.left
    const startY = sourceBounds.top + sourceBounds.height / 2 - bounds.top
    const endX = (isLeft ? targetBounds.left : targetBounds.right) - bounds.left
    const endY = targetBounds.top + targetBounds.height / 2 - bounds.top
    const curve = Math.max(36, Math.abs(endX - startX) * 0.42)

    return `M ${startX} ${startY} C ${startX + direction * curve} ${startY}, ${endX - direction * curve} ${endY}, ${endX} ${endY}`
  })

  return { viewBox: `0 0 ${width} ${height}`, paths }
}

export function CampaignSetupCanvas() {
  const sectionRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLDivElement>(null)
  const timersRef = useRef<number[]>([])
  const startedRef = useRef(false)
  const [connectedCount, setConnectedCount] = useState(0)
  const [connecting, setConnecting] = useState(false)
  const [connectionLayout, setConnectionLayout] = useState<ConnectionLayout | null>(null)
  const ready = connectedCount === setupFields.length

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const updateConnections = () => {
      setConnectionLayout(measureConnections(canvas))
    }

    updateConnections()

    const resizeObserver = typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(updateConnections)
      : null

    if (resizeObserver) {
      resizeObserver.observe(canvas)
      const centerCard = canvas.querySelector<HTMLElement>('[data-setup-campaign]')
      if (centerCard) resizeObserver.observe(centerCard)
    }

    window.addEventListener('resize', updateConnections)
    return () => {
      resizeObserver?.disconnect()
      window.removeEventListener('resize', updateConnections)
    }
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    const canvas = canvasRef.current
    if (!section || !canvas) return

    const clearTimers = () => {
      timersRef.current.forEach(window.clearTimeout)
      timersRef.current = []
    }

    const connectImmediately = () => {
      clearTimers()
      startedRef.current = true
      setConnectionLayout(measureConnections(canvas))
      setConnectedCount(setupFields.length)
      setConnecting(false)
    }

    const startSequence = () => {
      if (startedRef.current) return
      startedRef.current = true
      setConnectionLayout(measureConnections(canvas))

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        setConnectedCount(setupFields.length)
        setConnecting(false)
        return
      }

      setConnecting(true)
      setupFields.forEach((_, index) => {
        timersRef.current.push(window.setTimeout(() => {
          setConnectedCount(index + 1)
          if (index === setupFields.length - 1) setConnecting(false)
        }, index * 650))
      })
    }

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onPreferenceChange = () => {
      if (preference.matches) connectImmediately()
    }
    preference.addEventListener('change', onPreferenceChange)

    if (preference.matches || !('IntersectionObserver' in window)) {
      const frame = window.requestAnimationFrame(connectImmediately)
      return () => {
        window.cancelAnimationFrame(frame)
        preference.removeEventListener('change', onPreferenceChange)
        clearTimers()
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        observer.disconnect()
        startSequence()
      },
      { threshold: 0.25 },
    )

    observer.observe(section)

    return () => {
      observer.disconnect()
      preference.removeEventListener('change', onPreferenceChange)
      clearTimers()
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="campaign-setup-title"
      data-landing-scroll-reveal
      className="scroll-mt-[104px] bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-5"
    >
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 md:mb-10 lg:mb-4">
          <h2 id="campaign-setup-title" className="!text-3xl !font-semibold tracking-tight text-[var(--landing-heading)] sm:!text-4xl">
            Set up a campaign in a minute
          </h2>
          <p className="mt-3 max-w-2xl text-sm text-[var(--landing-body)] sm:text-base lg:mt-1.5">
            Budget, region, format, and creative come together in one place.
          </p>
        </header>

        <div
          ref={canvasRef}
          className="campaign-setup-canvas relative isolate grid grid-cols-1 gap-4 overflow-hidden rounded-[2rem] border border-slate-200 bg-white p-4 shadow-[0_14px_40px_rgba(15,23,42,0.06)] sm:p-6 md:min-h-[560px] md:grid-cols-[minmax(0,1fr)_minmax(280px,1.15fr)_minmax(0,1fr)] md:grid-rows-[minmax(190px,1fr)_minmax(190px,1fr)] md:gap-6 md:p-8 lg:min-h-[clamp(400px,56svh,520px)] lg:grid-rows-[minmax(150px,1fr)_minmax(150px,1fr)] lg:gap-4 lg:p-5"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(148,163,184,0.32) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
          }}
        >
          {connectionLayout && (
            <svg
              className="campaign-setup-connectors pointer-events-none absolute inset-0 z-0 h-full w-full"
              viewBox={connectionLayout.viewBox}
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {connectionLayout.paths.map((path, index) => (
                <path
                  key={setupFields[index].key}
                  d={path}
                  pathLength="1"
                  className={`campaign-setup-connector${connectedCount > index ? ' is-active' : ''}`}
                  style={{ strokeDashoffset: connectedCount > index ? 0 : 1 }}
                />
              ))}
            </svg>
          )}

          <article
            data-setup-campaign
            className="relative z-10 rounded-3xl border border-slate-200 bg-white p-5 shadow-[0_14px_36px_rgba(15,23,42,0.1)] sm:p-6 md:col-start-2 md:row-span-2 md:row-start-1 lg:p-4"
          >
            <div className="flex items-start gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-orange-50" aria-hidden="true">
                <span className="size-4 rounded-md border-2 border-orange-400" />
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">Campaign setup</p>
                <h3 className="mt-1 text-xl font-semibold text-[var(--landing-heading)]">Campaign</h3>
              </div>
            </div>

            <div className="mt-5 space-y-2.5 lg:mt-3 lg:space-y-1.5">
              {setupFields.map(({ key, title, rowTitle, value }, index) => {
                const connected = index < connectedCount
                return (
                  <div
                    key={key}
                    data-setup-row={key}
                    className={`flex min-h-14 items-center justify-between gap-3 rounded-xl border px-3 py-2.5 transition-colors duration-300 motion-reduce:transition-none lg:min-h-11 lg:py-2 ${
                      connected ? 'border-orange-200 bg-orange-50/60' : 'border-slate-200 bg-white'
                    }`}
                  >
                    <span className="text-xs font-medium text-slate-500">{rowTitle ?? title}</span>
                    <span className="flex min-w-0 items-center gap-2">
                      <span className="truncate text-right text-xs font-semibold text-[var(--landing-heading)]">{value}</span>
                      <span className={`campaign-setup-tick${connected ? ' is-connected' : ''}`} aria-hidden="true" />
                    </span>
                  </div>
                )
              })}
            </div>

            <p className="mt-4 text-xs font-medium text-[var(--landing-body)] lg:mt-2.5">
              {ready
                ? 'Ready to launch 4/4'
                : connecting
                  ? `Connecting inputs ${connectedCount}/4`
                  : `Awaiting inputs ${connectedCount}/4`}
            </p>
            {ready && (
              <Link
                href="/campaigns/new"
                className="mt-4 inline-flex min-h-10 w-full items-center justify-center rounded-full bg-[var(--landing-primary)] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#EA580C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--landing-primary)] focus-visible:ring-offset-2 lg:mt-2.5"
              >
                Launch
              </Link>
            )}
          </article>

          {setupFields.map(({ key, title, value, detail }) => (
            <article
              key={key}
              data-setup-card={key}
              className={`relative z-10 flex min-h-32 flex-col justify-center rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-[0_8px_24px_rgba(15,23,42,0.07)] sm:p-5 ${
                key === 'budget'
                  ? 'md:col-start-1 md:row-start-1'
                  : key === 'region'
                    ? 'md:col-start-1 md:row-start-2'
                    : key === 'format'
                      ? 'md:col-start-3 md:row-start-1'
                      : 'md:col-start-3 md:row-start-2'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full bg-orange-300" aria-hidden="true" />
                <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-slate-500">{title}</h3>
              </div>
              {key === 'region' ? (
                <div className="mt-3 flex gap-1.5">
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">Delhi</span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">Mumbai</span>
                </div>
              ) : (
                <p className="mt-3 break-words text-base font-semibold text-[var(--landing-heading)] sm:text-lg">{value}</p>
              )}
              {detail && <span className="mt-1 text-[10px] font-medium text-slate-400">{detail}</span>}
            </article>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes campaign-setup-draw {
          from { stroke-dashoffset: 1; }
          to { stroke-dashoffset: 0; }
        }

        .campaign-setup-connector {
          fill: none;
          stroke: #F97316;
          stroke-width: 2;
          stroke-linecap: round;
          stroke-dasharray: 1;
          stroke-dashoffset: 1;
          opacity: 0.82;
        }

        .campaign-setup-connector.is-active {
          animation: campaign-setup-draw 560ms ease-out forwards;
        }

        .campaign-setup-tick {
          position: relative;
          display: inline-block;
          width: 1rem;
          height: 1rem;
          flex: 0 0 auto;
          border: 1px solid #CBD5E1;
          border-radius: 50%;
          transition: background-color 250ms ease, border-color 250ms ease;
        }

        .campaign-setup-tick.is-connected {
          border-color: #F97316;
          background: #F97316;
        }

        .campaign-setup-tick.is-connected::after {
          position: absolute;
          top: 0.16rem;
          left: 0.27rem;
          width: 0.3rem;
          height: 0.48rem;
          border-right: 1.5px solid white;
          border-bottom: 1.5px solid white;
          content: "";
          transform: rotate(45deg);
        }

        @media (max-width: 767px) {
          .campaign-setup-connectors {
            display: none;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .campaign-setup-connector.is-active {
            animation: none;
            stroke-dashoffset: 0;
          }

          .campaign-setup-tick {
            transition: none;
          }
        }
      `}</style>
    </section>
  )
}
