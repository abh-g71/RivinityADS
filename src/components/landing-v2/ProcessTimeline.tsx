'use client'

import { useEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import Link from 'next/link'
import { Pause, Play } from 'lucide-react'

const STEP_DURATION = 2600
const STEP_HEIGHTS = [40, 55, 70, 85] as const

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
  const sectionRef = useRef<HTMLElement>(null)
  const [currentStep, setCurrentStep] = useState(0)
  const [inView, setInView] = useState(false)
  const [paused, setPaused] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotionPreference = () => setReducedMotion(mediaQuery.matches)
    updateMotionPreference()
    mediaQuery.addEventListener('change', updateMotionPreference)
    return () => mediaQuery.removeEventListener('change', updateMotionPreference)
  }, [])

  useEffect(() => {
    const section = sectionRef.current
    if (!section || reducedMotion) return

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 },
    )
    observer.observe(section)
    return () => observer.disconnect()
  }, [reducedMotion])

  useEffect(() => {
    if (!inView || paused || reducedMotion) return

    const timeout = window.setTimeout(() => {
      setCurrentStep((step) => (step + 1) % steps.length)
    }, STEP_DURATION)

    return () => window.clearTimeout(timeout)
  }, [currentStep, inView, paused, reducedMotion])

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="process-timeline-title"
      className="flex min-h-svh items-center overflow-x-clip bg-white px-4 py-8 sm:px-6 lg:h-svh lg:min-h-0 lg:px-8"
    >
      <div className="mx-auto w-full max-w-7xl">
        <h2
          id="process-timeline-title"
          className="mb-4 text-3xl font-medium leading-tight tracking-tight text-[var(--ra-ink)] lg:text-4xl"
        >
          From ad submission to live delivery in 4 steps.
        </h2>

        <div className="lg:relative lg:h-[clamp(380px,48svh,420px)]">
          <ol className="border-b border-black/20 lg:relative lg:h-full lg:border-0">
            {steps.map((step, index) => {
              const isOn = reducedMotion || index <= currentStep
              const inactiveStroke = '1.2px rgba(0, 0, 0, 0.22)'

              return (
                <li
                  key={step.number}
                  style={{
                    '--step-left': `${index * 25}%`,
                    '--step-height': `${STEP_HEIGHTS[index]}%`,
                  } as CSSProperties}
                  className={`relative flex min-h-24 gap-3 border-l border-t-2 px-4 py-4 transition-colors duration-500 motion-reduce:transition-none lg:absolute lg:bottom-0 lg:left-[var(--step-left)] lg:h-[var(--step-height)] lg:w-1/4 lg:min-h-0 lg:flex-col lg:items-start lg:gap-2 lg:px-3 lg:py-2 ${
                    isOn
                      ? 'border-t-[var(--ra-green)] border-l-black bg-black/[0.04]'
                      : 'border-t-black/20 border-l-black/20 bg-transparent'
                  }`}
                >
                  {!reducedMotion && index === currentStep && (
                    <span
                      aria-hidden="true"
                      className="absolute -left-2 top-4 size-3.5 rounded-full bg-[var(--ra-green)] transition-transform duration-500 motion-reduce:transition-none lg:hidden"
                    />
                  )}
                  <span
                    className={`shrink-0 text-4xl font-medium leading-none transition-colors duration-500 motion-reduce:transition-none lg:text-4xl xl:text-5xl ${
                      isOn ? 'text-black' : 'text-transparent'
                    }`}
                    style={{ WebkitTextStroke: isOn ? '1.2px #000000' : inactiveStroke }}
                  >
                    {step.number}
                  </span>
                  <div className="min-w-0">
                    <h3
                      className={`text-sm font-medium transition-colors duration-500 motion-reduce:transition-none sm:text-base ${
                        isOn ? 'text-black' : 'text-black/45'
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={`mt-1 text-[13px] leading-5 transition-colors duration-500 motion-reduce:transition-none ${
                        isOn ? 'text-black' : 'text-black/45'
                      }`}
                    >
                      {step.description}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>

          {!reducedMotion && (
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute z-10 hidden size-3.5 rounded-full bg-[var(--ra-green)] lg:block ${
                paused ? '' : 'transition-[left,top] duration-[800ms] ease-[cubic-bezier(0.6,0,0.3,1)]'
              }`}
              style={{
                left: `${currentStep * 25}%`,
                top: `${100 - STEP_HEIGHTS[currentStep]}%`,
              }}
            />
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <Link
            href="/campaigns/new"
            className="inline-flex min-h-12 items-center rounded-full bg-black px-6 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
          >
            Start your first campaign →
          </Link>
          {!reducedMotion && (
            <button
              type="button"
              aria-pressed={paused}
              aria-label={paused ? 'Play animation' : 'Pause animation'}
              onClick={() => setPaused((value) => !value)}
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-black bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2"
            >
              {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
