'use client'

import { useEffect, useRef, useState } from 'react'
import { Check } from 'lucide-react'

const operationSteps = [
  {
    title: 'Targeting',
    description: 'Set a campaign budget, choose audiences by city or region, and select ad placements.',
    points: ['Choose a city or region', 'Select an ad format', 'Set a campaign budget'],
  },
  {
    title: 'Review',
    description: 'Campaign details and creative checks are reviewed before ads are approved for delivery.',
    points: ['Submit campaign details', 'Preview creative and destination', 'Review before approval'],
  },
  {
    title: 'Delivery',
    description: 'Approved campaigns can run across publisher inventory, with delivery details available to review.',
    points: ['Follow campaign status', 'Review delivery details', 'Manage publisher placements'],
  },
  {
    title: 'Payouts',
    description: 'Publishers can review earnings, payment methods, and payout information in their account.',
    points: ['View publisher earnings', 'Manage payment methods', 'Review payout information'],
  },
] as const

export function BuiltForAdOperations() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeStep, setActiveStep] = useState(0)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || !('IntersectionObserver' in window)) return

    const cards = Array.from(section.querySelectorAll<HTMLElement>('[data-operation-step]'))
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return
        const viewportCenter = window.innerHeight / 2
        const closestIndex = cards.reduce(
          (closest, card, index) => {
            const rect = card.getBoundingClientRect()
            const distance = Math.abs(rect.top + rect.height / 2 - viewportCenter)
            return distance < closest.distance ? { index, distance } : closest
          },
          { index: 0, distance: Number.POSITIVE_INFINITY },
        ).index
        setActiveStep(closestIndex)
      },
      { rootMargin: '-40% 0px -40% 0px' },
    )

    cards.forEach((card) => observer.observe(card))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="ad-operations-section"
      data-step={activeStep + 1}
      aria-labelledby="ad-operations-title"
    >
      <div className="ad-operations-container">
        <header className="ad-operations-heading">
          <h2 id="ad-operations-title">Built for ad operations</h2>
        </header>

        <div className="ad-operations-layout">
          <aside className="ad-operations-summary" aria-label="Current ad operations step">
            <div className="ad-operations-visual" aria-hidden="true">
              <span className="ad-operations-orbit" />
              <span className="ad-operations-core" />
              <span className="ad-operations-node ad-operations-node-one" />
              <span className="ad-operations-node ad-operations-node-two" />
              <span className="ad-operations-node ad-operations-node-three" />
            </div>
            <div className="ad-operations-summary-footer">
              <div>
                <p className="ad-operations-overline">Operations</p>
                <p className="ad-operations-counter" aria-live="polite">
                  {String(activeStep + 1).padStart(2, '0')} <span>/ 04</span>
                </p>
              </div>
              <div className="ad-operations-progress" aria-hidden="true">
                {operationSteps.map((step, index) => (
                  <span
                    key={step.title}
                    className={`ad-operations-progress-bar${index <= activeStep ? ' is-complete' : ''}`}
                  />
                ))}
              </div>
            </div>
          </aside>

          <div className="ad-operations-steps">
            {operationSteps.map((step, index) => (
              <article
                key={step.title}
                data-operation-step
                data-active={activeStep === index}
                aria-labelledby={`ad-operations-step-${index + 1}`}
                className="ad-operations-step"
              >
                <span className="ad-operations-step-number">0{index + 1}</span>
                <h3 id={`ad-operations-step-${index + 1}`}>{step.title}</h3>
                <p>{step.description}</p>
                <ul>
                  {step.points.map((point) => (
                    <li key={point}>
                      <span className="ad-operations-check" aria-hidden="true"><Check size={14} /></span>
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .ad-operations-section {
          --ops-color: #F97316;
          --ops-tint: #FFF7ED;
          width: 100%;
          padding: 5rem 1rem;
          background: var(--landing-page, #FFFFFF);
        }

        .ad-operations-section[data-step="2"] {
          --ops-color: #16A34A;
          --ops-tint: #F0FDF4;
        }

        .ad-operations-section[data-step="3"] {
          --ops-color: #8B5CF6;
          --ops-tint: #F5F3FF;
        }

        .ad-operations-section[data-step="4"] {
          --ops-color: #3B82F6;
          --ops-tint: #EFF6FF;
        }

        .ad-operations-container {
          width: min(100%, 80rem);
          margin: 0 auto;
        }

        .ad-operations-heading {
          margin: 0 auto 2.5rem;
          text-align: center;
        }

        .ad-operations-heading h2 {
          margin: 0;
          color: var(--landing-heading, #0F172A);
          font-size: clamp(1.875rem, 3.2vw, 2.5rem);
          font-weight: 600;
          letter-spacing: -0.035em;
          line-height: 1.1;
        }

        .ad-operations-layout {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          align-items: start;
          gap: 1.25rem;
        }

        .ad-operations-summary {
          position: sticky;
          top: 7rem;
          display: flex;
          min-height: 24rem;
          flex-direction: column;
          justify-content: space-between;
          overflow: hidden;
          padding: 1.5rem;
          border: 1px solid #E2E8F0;
          border-radius: 1.75rem;
          background: #FFFFFF;
          box-shadow: 0 16px 42px rgb(15 23 42 / 7%);
        }

        .ad-operations-visual {
          position: relative;
          display: grid;
          width: 100%;
          min-height: 15rem;
          flex: 1;
          place-items: center;
          overflow: hidden;
          border-radius: 1.25rem;
          background: var(--ops-tint);
          transition: background-color 350ms ease;
        }

        .ad-operations-orbit {
          position: absolute;
          width: 11rem;
          height: 11rem;
          border: 1px solid color-mix(in srgb, var(--ops-color) 25%, transparent);
          border-radius: 50%;
          transition: border-color 350ms ease;
        }

        .ad-operations-orbit::before,
        .ad-operations-orbit::after {
          position: absolute;
          inset: 1rem;
          border: 1px solid color-mix(in srgb, var(--ops-color) 18%, transparent);
          border-radius: 50%;
          content: "";
        }

        .ad-operations-orbit::after {
          inset: 2rem;
        }

        .ad-operations-core {
          z-index: 1;
          width: 4.5rem;
          height: 4.5rem;
          border: 0.75rem solid #FFFFFF;
          border-radius: 1.5rem;
          background: var(--ops-color);
          box-shadow: 0 12px 30px color-mix(in srgb, var(--ops-color) 24%, transparent);
          transform: rotate(-8deg);
          transition: background-color 350ms ease, box-shadow 350ms ease;
        }

        .ad-operations-node {
          position: absolute;
          width: 0.75rem;
          height: 0.75rem;
          border: 0.2rem solid #FFFFFF;
          border-radius: 50%;
          background: var(--ops-color);
          box-shadow: 0 2px 8px rgb(15 23 42 / 12%);
          transition: background-color 350ms ease;
        }

        .ad-operations-node-one { top: 24%; left: 32%; }
        .ad-operations-node-two { right: 24%; bottom: 30%; }
        .ad-operations-node-three { top: 32%; right: 28%; width: 0.55rem; height: 0.55rem; }

        .ad-operations-summary-footer {
          display: flex;
          align-items: end;
          justify-content: space-between;
          gap: 1rem;
          padding-top: 1.5rem;
        }

        .ad-operations-overline {
          margin: 0 0 0.35rem;
          color: var(--landing-body, #64748B);
          font-size: 0.75rem;
          font-weight: 500;
        }

        .ad-operations-counter {
          margin: 0;
          color: var(--landing-heading, #0F172A);
          font-size: 1.75rem;
          font-weight: 600;
          letter-spacing: -0.04em;
          line-height: 1;
        }

        .ad-operations-counter span {
          color: #94A3B8;
          font-size: 1rem;
          font-weight: 500;
        }

        .ad-operations-progress {
          display: flex;
          width: min(48%, 11rem);
          gap: 0.35rem;
          padding-bottom: 0.2rem;
        }

        .ad-operations-progress-bar {
          height: 0.3rem;
          flex: 1;
          overflow: hidden;
          border-radius: 999px;
          background: #E2E8F0;
          transition: background-color 350ms ease;
        }

        .ad-operations-progress-bar.is-complete {
          background: var(--ops-color);
        }

        .ad-operations-steps {
          display: grid;
          gap: 1rem;
        }

        .ad-operations-step {
          display: flex;
          min-height: 19rem;
          flex-direction: column;
          justify-content: center;
          padding: 2rem;
          border: 1px solid #E2E8F0;
          border-radius: 1.75rem;
          background: #FFFFFF;
          box-shadow: 0 10px 30px rgb(15 23 42 / 4%);
          opacity: 0.38;
          transition: opacity 350ms ease;
        }

        .ad-operations-step[data-active="true"] {
          opacity: 1;
        }

        .ad-operations-step-number {
          color: var(--ops-color);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.15em;
          transition: color 350ms ease;
        }

        .ad-operations-step h3 {
          margin: 0.75rem 0 0;
          color: var(--landing-heading, #0F172A);
          font-size: clamp(1.6rem, 2.8vw, 2.25rem);
          font-weight: 600;
          letter-spacing: -0.04em;
          line-height: 1.1;
        }

        .ad-operations-step p {
          max-width: 46ch;
          margin: 0.85rem 0 0;
          color: var(--landing-body, #64748B);
          font-size: 1rem;
          line-height: 1.65;
        }

        .ad-operations-step ul {
          display: grid;
          gap: 0.8rem;
          margin: 1.5rem 0 0;
          padding: 0;
          list-style: none;
        }

        .ad-operations-step li {
          display: flex;
          align-items: center;
          gap: 0.7rem;
          color: var(--landing-heading, #0F172A);
          font-size: 0.9rem;
          line-height: 1.4;
        }

        .ad-operations-check {
          display: grid;
          width: 1.35rem;
          height: 1.35rem;
          flex: 0 0 auto;
          place-items: center;
          border-radius: 50%;
          color: var(--ops-color);
          background: var(--ops-tint);
          transition: color 350ms ease, background-color 350ms ease;
        }

        @media (min-width: 768px) {
          .ad-operations-section {
            padding: 6rem 1.5rem;
          }

          .ad-operations-layout {
            grid-template-columns: minmax(17rem, 0.8fr) minmax(0, 1.2fr);
            gap: 2rem;
          }

          .ad-operations-summary {
            min-height: min(28rem, calc(100svh - 9rem));
          }

          .ad-operations-step {
            min-height: 65svh;
            padding: clamp(2.5rem, 5vw, 4.5rem);
          }
        }

        @media (max-width: 767px) {
          .ad-operations-summary {
            position: static;
            top: auto;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .ad-operations-visual,
          .ad-operations-orbit,
          .ad-operations-core,
          .ad-operations-node,
          .ad-operations-progress-bar,
          .ad-operations-step,
          .ad-operations-step-number,
          .ad-operations-check {
            transition: none;
          }
        }
      `}</style>
    </section>
  )
}
