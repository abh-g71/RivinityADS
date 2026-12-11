'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Eye, Map, MapPin, ShieldCheck } from 'lucide-react'
import worldDots from '@/data/world-dots.json'

const CYCLE_MS = 2500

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

export function ReachCloseToHome() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncPreference = () => setReducedMotion(preference.matches)
    syncPreference()
    preference.addEventListener('change', syncPreference)
    return () => preference.removeEventListener('change', syncPreference)
  }, [])

  useEffect(() => {
    if (reducedMotion || isPaused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % worldDots.cities.length)
    }, CYCLE_MS)

    return () => window.clearInterval(timer)
  }, [reducedMotion, isPaused])

  const visibleIndex = reducedMotion ? 0 : activeIndex
  const activeCity = worldDots.cities[visibleIndex]
  const activeLeftPct = (activeCity.x / worldDots.width) * 100
  const activeTopPct = (activeCity.y / worldDots.height) * 100
  const alignLeft = activeLeftPct > 55

  return (
    <section
      id="reach-close-to-home"
      aria-label="Reach people close to home"
      data-landing-scroll-reveal
      className="w-full bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[32px] bg-black p-6 text-white sm:p-10 lg:p-14">
          <div className="max-w-lg">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#F97316]">
              Target regions
            </p>
            <h2 className="mt-3 text-white">
              Show your ad where your customers are
            </h2>
            <Link
              href="/campaigns/new"
              className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-black transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              Create campaign
            </Link>
          </div>

          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="relative mx-auto mt-7 w-full max-w-[300px] aspect-[1000/460] sm:mt-9 sm:max-w-[680px] lg:mt-8 lg:max-w-[960px]"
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
              {worldDots.cities.map((city, index) => {
                const isActive = index === visibleIndex
                return (
                  <g key={city.name} transform={`translate(${city.x}, ${city.y})`}>
                    {isActive && !reducedMotion && (
                      <polygon
                        points={ACTIVE_HEX_POINTS}
                        fill="none"
                        stroke="#F97316"
                        strokeWidth={1.6}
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

          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-6 border-t border-white/10 pt-8 lg:mt-10 lg:grid-cols-4 lg:gap-8">
            {HIGHLIGHTS.map(({ icon: Icon, title, description }) => (
              <div key={title} className="min-w-0">
                <Icon size={16} aria-hidden="true" className="text-[#F97316]" />
                <h3 className="mt-2.5 text-sm font-semibold text-white">{title}</h3>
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
            opacity: 0.85;
          }
          100% {
            transform: scale(2.35);
            opacity: 0;
          }
        }

        .reach-map-pulse {
          animation: reach-hex-pulse 2.2s cubic-bezier(0.2, 0.8, 0.2, 1) infinite;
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
