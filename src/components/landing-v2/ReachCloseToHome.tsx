'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { Eye, Map, MapPin, ShieldCheck } from 'lucide-react'
import worldDots from '@/data/world-dots.json'

const START_HOLD_MS = 500
const LEG_DRAW_MS = 950
const LEG_DWELL_MS = 550
const LEG_TOTAL_MS = LEG_DRAW_MS + LEG_DWELL_MS
const LOOP_PAUSE_MS = 2200

const HIGHLIGHTS = [
  {
    icon: MapPin,
    title: 'Target by city or region',
    description: 'Choose cities, regions, or countries when setting up a campaign.',
  },
  {
    icon: Map,
    title: 'Pick places on a map',
    description: 'Select and adjust your campaign coverage directly on the location map.',
  },
  {
    icon: Eye,
    title: 'Preview before launch',
    description: 'Check your ad format, copy, and landing page before submitting.',
  },
  {
    icon: ShieldCheck,
    title: 'Every ad reviewed',
    description: 'Campaign details and creatives are checked before they go live.',
  },
] as const

const HEX_POINTS = '0,-6 5.2,-3 5.2,3 0,6 -5.2,3 -5.2,-3'
const ACTIVE_HEX_POINTS = '0,-7.5 6.5,-3.75 6.5,3.75 0,7.5 -6.5,3.75 -6.5,-3.75'

type ArcSegment = {
  from: { name: string; x: number; y: number }
  to: { name: string; x: number; y: number }
  cx: number
  cy: number
  d: string
}

function buildArcSegments(cities: ReadonlyArray<{ name: string; x: number; y: number }>): ArcSegment[] {
  const segments: ArcSegment[] = []
  for (let i = 0; i < cities.length - 1; i++) {
    const from = cities[i]
    const to = cities[i + 1]
    const dx = to.x - from.x
    const dy = to.y - from.y
    const dist = Math.hypot(dx, dy)
    const mx = (from.x + to.x) / 2
    const my = (from.y + to.y) / 2

    // Bow upward for cross-continental spans, and slightly west for the short India hops.
    const isMostlyHorizontal = Math.abs(dx) > Math.abs(dy)
    const cx = isMostlyHorizontal ? mx : mx - Math.max(12, dist * 0.45)
    const cy = isMostlyHorizontal ? my - Math.min(115, dist * 0.23) : my

    segments.push({
      from,
      to,
      cx,
      cy,
      d: `M ${from.x} ${from.y} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${to.x} ${to.y}`,
    })
  }
  return segments
}

function pointOnQuadratic(seg: ArcSegment, t: number): [number, number] {
  const inv = 1 - t
  const x = inv * inv * seg.from.x + 2 * inv * t * seg.cx + t * t * seg.to.x
  const y = inv * inv * seg.from.y + 2 * inv * t * seg.cy + t * t * seg.to.y
  return [x, y]
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

export function ReachCloseToHome() {
  const sectionRef = useRef<HTMLElement>(null)
  const elapsedRef = useRef(0)
  const [hasEntered, setHasEntered] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)
  const [elapsedMs, setElapsedMs] = useState(0)

  const segments = useMemo(() => buildArcSegments(worldDots.cities), [])
  const totalCycleMs = START_HOLD_MS + segments.length * LEG_TOTAL_MS + LOOP_PAUSE_MS

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncPreference = () => setReducedMotion(preference.matches)
    syncPreference()
    preference.addEventListener('change', syncPreference)
    return () => preference.removeEventListener('change', syncPreference)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section || reducedMotion || !('IntersectionObserver' in window)) {
      const frame = window.requestAnimationFrame(() => setHasEntered(true))
      return () => window.cancelAnimationFrame(frame)
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        setHasEntered(true)
        observer.disconnect()
      },
      { threshold: 0.2 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [reducedMotion])

  useEffect(() => {
    if (!hasEntered || reducedMotion || isPaused) return

    let frameId = 0
    let lastTime = performance.now()

    const tick = (now: number) => {
      const delta = Math.min(64, now - lastTime)
      lastTime = now
      const next = (elapsedRef.current + delta) % totalCycleMs
      elapsedRef.current = next
      setElapsedMs(next)
      frameId = window.requestAnimationFrame(tick)
    }

    frameId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frameId)
  }, [hasEntered, reducedMotion, isPaused, totalCycleMs])

  // Derive drawn lines, bouncing leading dot, active city, and landing pulse from cycle elapsedMs.
  let activeCityIndex = 0
  let pulsingCityIndex: number | null = null
  let leadingDot: [number, number] | null = null
  const segmentProgress = segments.map(() => 0)

  if (reducedMotion) {
    for (let i = 0; i < segments.length; i++) segmentProgress[i] = 1
    activeCityIndex = 0
  } else if (hasEntered) {
    if (elapsedMs < START_HOLD_MS) {
      activeCityIndex = 0
      pulsingCityIndex = 0
    } else {
      const tourMs = elapsedMs - START_HOLD_MS
      const currentLeg = Math.floor(tourMs / LEG_TOTAL_MS)

      if (currentLeg >= segments.length) {
        for (let i = 0; i < segments.length; i++) segmentProgress[i] = 1
        activeCityIndex = worldDots.cities.length - 1
      } else {
        for (let i = 0; i < currentLeg; i++) segmentProgress[i] = 1
        const inLegMs = tourMs - currentLeg * LEG_TOTAL_MS

        if (inLegMs < LEG_DRAW_MS) {
          const rawT = inLegMs / LEG_DRAW_MS
          const easedT = easeInOutCubic(rawT)
          segmentProgress[currentLeg] = easedT
          activeCityIndex = currentLeg
          const [dotX, dotY] = pointOnQuadratic(segments[currentLeg], easedT)
          const bounceLift = Math.abs(Math.sin(rawT * Math.PI * 3)) * 6
          leadingDot = [dotX, dotY - bounceLift]
        } else {
          segmentProgress[currentLeg] = 1
          activeCityIndex = currentLeg + 1
          pulsingCityIndex = currentLeg + 1
        }
      }
    }
  }

  const activeCity = worldDots.cities[activeCityIndex]
  const activeLeftPct = (activeCity.x / worldDots.width) * 100
  const activeTopPct = (activeCity.y / worldDots.height) * 100
  const alignLeft = activeLeftPct > 55

  return (
    <section
      ref={sectionRef}
      id="reach-close-to-home"
      aria-label="Reach people close to home"
      data-landing-scroll-reveal
      className="w-full scroll-mt-[104px] bg-white px-4 pt-4 pb-12 sm:px-6 sm:pt-5 sm:pb-16 lg:px-8 lg:pt-3 lg:pb-6"
    >
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[32px] bg-black p-5 text-white sm:p-8 lg:px-10 lg:py-5">
          <div className="max-w-4xl lg:flex lg:max-w-none lg:items-end lg:justify-between lg:gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F97316]">
                Target regions
              </p>
              <h2 className="mt-1.5 text-white">
                Show your ad where your customers are
              </h2>
            </div>
            <Link
              href="/campaigns/new"
              className="mt-3.5 inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-black transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 focus-visible:ring-offset-black lg:mt-0"
            >
              Create campaign
            </Link>
          </div>

          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative mx-auto mt-3 w-full max-w-[320px] aspect-[1000/460] sm:mt-4 sm:max-w-[700px] lg:mt-2 lg:max-w-[min(100%,calc((100svh-330px)*1000/460))]"
          >
            <svg
              viewBox={`0 0 ${worldDots.width} ${worldDots.height}`}
              aria-hidden="true"
              className="h-full w-full overflow-visible"
            >
              <g fill="rgba(255, 255, 255, 0.16)">
                {worldDots.dots.map(([x, y], index) => (
                  <circle key={index} cx={x} cy={y} r={1.65} />
                ))}
              </g>
              <g fill="rgba(255, 255, 255, 0.42)">
                {worldDots.bright.map(([x, y], index) => (
                  <circle key={index} cx={x} cy={y} r={1.75} />
                ))}
              </g>

              <g fill="none" strokeLinecap="round">
                {segments.map((seg, index) => {
                  const progress = segmentProgress[index]
                  if (progress <= 0) return null
                  return (
                    <path
                      key={`${seg.from.name}-${seg.to.name}`}
                      d={seg.d}
                      pathLength={1}
                      stroke="#F97316"
                      strokeOpacity={0.85}
                      strokeWidth={1.8}
                      strokeDasharray={1}
                      strokeDashoffset={1 - progress}
                    />
                  )
                })}
              </g>

              {leadingDot && !reducedMotion && (
                <g transform={`translate(${leadingDot[0]}, ${leadingDot[1]})`}>
                  <circle r={6} fill="#F97316" fillOpacity={0.28} />
                  <circle r={2.8} fill="#FFFFFF" stroke="#F97316" strokeWidth={1.4} />
                </g>
              )}

              {worldDots.cities.map((city, index) => {
                const isActive = index === activeCityIndex
                const isPulsing = pulsingCityIndex === index && !reducedMotion
                return (
                  <g key={city.name} transform={`translate(${city.x}, ${city.y})`}>
                    {isPulsing && (
                      <polygon
                        key={`pulse-${index}-${Math.floor(elapsedMs / totalCycleMs)}`}
                        points={ACTIVE_HEX_POINTS}
                        fill="none"
                        stroke="#F97316"
                        strokeWidth={1.8}
                        className="reach-map-pulse"
                      />
                    )}
                    <polygon
                      points={isActive ? ACTIVE_HEX_POINTS : HEX_POINTS}
                      fill={isActive ? '#FB923C' : '#F97316'}
                      stroke="#000000"
                      strokeWidth={1.2}
                    />
                  </g>
                )
              })}
            </svg>

            <div
              key={activeCity.name}
              style={{
                left: `${activeLeftPct}%`,
                top: `${activeTopPct}%`,
                transform: alignLeft
                  ? 'translate(calc(-100% - 12px), -50%)'
                  : 'translate(12px, -50%)',
              }}
              className="pointer-events-none absolute z-10 rounded-lg border border-white/15 bg-zinc-950/95 px-2.5 py-1.5 shadow-lg"
            >
              <span className="block whitespace-nowrap text-[11px] font-semibold leading-tight text-white">
                {activeCity.name}
              </span>
              <span className="block whitespace-nowrap font-mono [font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace] text-[10px] leading-tight text-white/75 tabular-nums">
                Example CPM ₹120
              </span>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-white/10 pt-6 lg:mt-3 lg:grid-cols-4 lg:gap-8 lg:pt-3">
            {HIGHLIGHTS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="min-w-0">
                <Icon size={16} aria-hidden="true" className="text-[#F97316]" />
                <h3 className="mt-2 text-sm font-semibold text-white">{title}</h3>
                <p className="mt-1 text-xs leading-5 text-white/65">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes reach-hex-pulse {
          0% {
            transform: scale(1);
            opacity: 0.9;
          }
          100% {
            transform: scale(2.6);
            opacity: 0;
          }
        }

        .reach-map-pulse {
          animation: reach-hex-pulse 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) forwards;
        }

        @media (prefers-reduced-motion: reduce) {
          .reach-map-pulse {
            animation: none;
          }
        }
      `}</style>
    </section>
  )
}
