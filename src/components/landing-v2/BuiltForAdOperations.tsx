'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Wallet } from 'lucide-react'
import { useReducedMotion } from 'motion/react'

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

const targetingPins = [
  { city: 'Delhi', x: 152, y: 66 },
  { city: 'Mumbai', x: 112, y: 122 },
  { city: 'Bengaluru', x: 162, y: 154 },
] as const

const reviewChecklist = [
  { label: 'Creative format' },
  { label: 'Headline & copy' },
  { label: 'Destination URL' },
] as const

const deliverySites = [
  { name: 'dailyledger.in', y: 14, path: 'M 98 100 C 142 100, 148 38, 196 38', pktClass: 'ops-pkt-1', slotClass: 'ops-slot-1' },
  { name: 'citynotes.in', y: 76, path: 'M 98 100 L 196 100', pktClass: 'ops-pkt-2', slotClass: 'ops-slot-2' },
  { name: 'craftweekly.in', y: 138, path: 'M 98 100 C 142 100, 148 162, 196 162', pktClass: 'ops-pkt-3', slotClass: 'ops-slot-3' },
] as const

function OperationsVisual({ activeStep, reducedMotion }: { activeStep: number; reducedMotion: boolean }) {
  const [payoutAmount, setPayoutAmount] = useState(12450)

  useEffect(() => {
    if (activeStep !== 3) return
    if (reducedMotion) {
      setPayoutAmount(12450)
      return
    }

    const target = 12450
    const cycleMs = 3800
    const countMs = 1700
    const start = performance.now()
    let frameId = 0

    const tick = (now: number) => {
      const elapsed = (now - start) % cycleMs
      const progress = Math.min(1, elapsed / countMs)
      const eased = 1 - Math.pow(1 - progress, 3)
      setPayoutAmount(Math.round(target * eased))
      frameId = window.requestAnimationFrame(tick)
    }

    frameId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frameId)
  }, [activeStep, reducedMotion])

  return (
    <div className={`ad-operations-visual${reducedMotion ? ' is-static' : ''}`} aria-hidden="true">
      <span className="ad-operations-example-badge">Example data</span>

      {activeStep === 0 && (
        <svg viewBox="0 0 320 200" className="ops-stage-svg">
          <g stroke="color-mix(in srgb, var(--ops-color) 18%, transparent)" strokeWidth="1">
            <line x1="20" y1="50" x2="300" y2="50" />
            <line x1="20" y1="100" x2="300" y2="100" />
            <line x1="20" y1="150" x2="300" y2="150" />
            <line x1="80" y1="20" x2="80" y2="180" />
            <line x1="160" y1="20" x2="160" y2="180" />
            <line x1="240" y1="20" x2="240" y2="180" />
          </g>
          <path
            d="M 122 28 L 166 24 L 208 46 L 238 74 L 222 108 L 194 128 L 178 176 L 146 178 L 116 144 L 94 102 L 106 60 Z"
            fill="#FFFFFF"
            stroke="#FED7AA"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M 152 66 L 112 122 L 162 154"
            fill="none"
            stroke="color-mix(in srgb, var(--ops-color) 35%, transparent)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          {targetingPins.map((pin, index) => (
            <g key={pin.city} transform={`translate(${pin.x}, ${pin.y})`}>
              <circle
                r="14"
                fill="color-mix(in srgb, var(--ops-color) 16%, transparent)"
                stroke="var(--ops-color)"
                strokeWidth="1.5"
                className={`ops-map-ring ops-map-ring-${index + 1}`}
              />
              <g className={`ops-map-pin ops-map-pin-${index + 1}`}>
                <path
                  d="M 0 0 C -6 -7 -9 -12 -9 -17 A 9 9 0 1 1 9 -17 C 9 -12 6 -7 0 0 Z"
                  fill="var(--ops-color)"
                  stroke="#FFFFFF"
                  strokeWidth="1.75"
                />
                <circle cx="0" cy="-17" r="3" fill="#FFFFFF" />
              </g>
              <g transform="translate(13, -8)">
                <rect x="0" y="-10" width={pin.city.length * 6.4 + 12} height="17" rx="8.5" fill="#FFFFFF" stroke="#FED7AA" />
                <text x="6" y="1.5" fill="#0F172A" fontSize="9.5" fontWeight="600">
                  {pin.city}
                </text>
              </g>
            </g>
          ))}
        </svg>
      )}

      {activeStep === 1 && (
        <div className="ops-review-card">
          <div className="ops-review-head">
            <div>
              <p className="ops-review-brand">Nila Botanics</p>
              <p className="ops-review-meta">Banner · India</p>
            </div>
            <span className="ops-review-approved">
              <Check size={12} strokeWidth={2.8} />
              Approved
            </span>
          </div>
          <div className="ops-review-ad">
            <span className="ops-review-ad-title">A brighter routine, made simple</span>
            <span className="ops-review-ad-cta">Shop Now</span>
          </div>
          <ul className="ops-review-list">
            {reviewChecklist.map((item, index) => (
              <li key={item.label} className={`ops-review-item ops-review-item-${index + 1}`}>
                <span className="ops-review-tick">
                  <Check size={11} strokeWidth={3} />
                </span>
                <span>{item.label}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {activeStep === 2 && (
        <svg viewBox="0 0 320 200" className="ops-stage-svg">
          {deliverySites.map((site) => (
            <path
              key={site.name}
              d={site.path}
              fill="none"
              stroke="color-mix(in srgb, var(--ops-color) 42%, transparent)"
              strokeWidth="2"
              strokeDasharray="5 4"
              className="ops-delivery-line"
            />
          ))}

          {deliverySites.map((site) => (
            <g key={`${site.name}-pkt`} className={`ops-delivery-pkt ${site.pktClass}`}>
              <rect x="-12" y="-8" width="24" height="16" rx="4" fill="#FFFFFF" stroke="var(--ops-color)" strokeWidth="1.75" />
              <rect x="-8" y="-3" width="10" height="3" rx="1.5" fill="var(--ops-color)" />
              <rect x="-8" y="2" width="15" height="2" rx="1" fill="#CBD5E1" />
            </g>
          ))}

          <g transform="translate(14, 66)">
            <rect width="84" height="68" rx="10" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="1.5" />
            <rect x="8" y="9" width="26" height="6" rx="3" fill="color-mix(in srgb, var(--ops-color) 20%, transparent)" />
            <text x="8" y="29" fill="#0F172A" fontSize="9.5" fontWeight="700">Nila Botanics</text>
            <rect x="8" y="36" width="68" height="10" rx="4" fill="var(--ops-color)" />
            <text x="14" y="43.5" fill="#FFFFFF" fontSize="6.5" fontWeight="600">Approved ad</text>
            <rect x="8" y="52" width="44" height="4" rx="2" fill="#E2E8F0" />
          </g>

          {deliverySites.map((site) => (
            <g key={`${site.name}-card`} transform={`translate(196, ${site.y})`}>
              <rect width="110" height="48" rx="8" fill="#FFFFFF" stroke="#DDD6FE" strokeWidth="1.5" />
              <circle cx="10" cy="9" r="2" fill="#CBD5E1" />
              <circle cx="16" cy="9" r="2" fill="#CBD5E1" />
              <text x="23" y="11.5" fill="#64748B" fontSize="7" fontWeight="600">{site.name}</text>
              <rect x="8" y="17" width="94" height="14" rx="4" className={`ops-site-slot ${site.slotClass}`} />
              <rect x="8" y="36" width="60" height="4" rx="2" fill="#E2E8F0" />
            </g>
          ))}
        </svg>
      )}

      {activeStep === 3 && (
        <div className="ops-payouts-stage">
          <div className="ops-coins-lane">
            <span className="ops-coin ops-coin-1">₹</span>
            <span className="ops-coin ops-coin-2">₹</span>
            <span className="ops-coin ops-coin-3">₹</span>
          </div>
          <div className="ops-wallet-card">
            <div className="ops-wallet-top">
              <span className="ops-wallet-icon">
                <Wallet size={17} />
              </span>
              <div>
                <p className="ops-wallet-label">Publisher wallet</p>
                <p className="ops-wallet-amount">₹{payoutAmount.toLocaleString('en-IN')}</p>
              </div>
            </div>
            <div className="ops-wallet-bars">
              <span className="ops-wallet-bar ops-wallet-bar-1" />
              <span className="ops-wallet-bar ops-wallet-bar-2" />
              <span className="ops-wallet-bar ops-wallet-bar-3" />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export function BuiltForAdOperations() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeStep, setActiveStep] = useState(0)
  const reducedMotion = useReducedMotion() ?? false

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
            <OperationsVisual activeStep={activeStep} reducedMotion={reducedMotion} />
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
          scroll-margin-top: 104px;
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
          min-height: 15.5rem;
          flex: 1;
          place-items: center;
          overflow: hidden;
          padding: 2.15rem 1rem 1rem;
          border-radius: 1.25rem;
          background: var(--ops-tint);
          transition: background-color 350ms ease;
        }

        .ad-operations-example-badge {
          position: absolute;
          top: 0.75rem;
          right: 0.75rem;
          z-index: 2;
          padding: 0.2rem 0.55rem;
          border: 1px solid rgb(15 23 42 / 8%);
          border-radius: 999px;
          background: rgb(255 255 255 / 92%);
          color: #475569;
          font-size: 0.6875rem;
          font-weight: 600;
          line-height: 1.3;
        }

        .ops-stage-svg {
          width: 100%;
          max-width: 21rem;
          height: auto;
          overflow: visible;
        }

        .ops-map-pin {
          transform-box: fill-box;
          transform-origin: center bottom;
          animation: ops-pin-drop 3.8s ease-in-out infinite;
        }

        .ops-map-pin-1 { animation-delay: 0s; }
        .ops-map-pin-2 { animation-delay: 0.55s; }
        .ops-map-pin-3 { animation-delay: 1.1s; }

        .ops-map-ring {
          transform-box: fill-box;
          transform-origin: center;
          animation: ops-ring-expand 3.8s ease-out infinite;
        }

        .ops-map-ring-1 { animation-delay: 0.3s; }
        .ops-map-ring-2 { animation-delay: 0.85s; }
        .ops-map-ring-3 { animation-delay: 1.4s; }

        .ops-review-card {
          width: min(100%, 16.5rem);
          padding: 0.9rem;
          border: 1px solid #DCFCE7;
          border-radius: 1rem;
          background: #FFFFFF;
          box-shadow: 0 10px 24px rgb(15 23 42 / 6%);
        }

        .ops-review-head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
        }

        .ops-review-brand {
          margin: 0;
          color: #0F172A;
          font-size: 0.8rem;
          font-weight: 700;
        }

        .ops-review-meta {
          margin: 0.1rem 0 0;
          color: #64748B;
          font-size: 0.6875rem;
        }

        .ops-review-approved {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          padding: 0.25rem 0.55rem;
          border-radius: 999px;
          background: var(--ops-color);
          color: #FFFFFF;
          font-size: 0.6875rem;
          font-weight: 700;
          animation: ops-approved-pop 4.2s ease infinite;
        }

        .ops-review-ad {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          margin-top: 0.65rem;
          padding: 0.45rem 0.6rem;
          border: 1px solid #E2E8F0;
          border-radius: 0.6rem;
          background: #F8FAFC;
        }

        .ops-review-ad-title {
          overflow: hidden;
          color: #0F172A;
          font-size: 0.6875rem;
          font-weight: 600;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .ops-review-ad-cta {
          flex-shrink: 0;
          padding: 0.15rem 0.45rem;
          border-radius: 999px;
          background: #F97316;
          color: #FFFFFF;
          font-size: 0.625rem;
          font-weight: 600;
        }

        .ops-review-list {
          display: grid;
          gap: 0.45rem;
          margin: 0.7rem 0 0;
          padding: 0;
          list-style: none;
        }

        .ops-review-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #0F172A;
          font-size: 0.75rem;
          font-weight: 500;
        }

        .ops-review-tick {
          display: grid;
          width: 1.15rem;
          height: 1.15rem;
          place-items: center;
          border-radius: 999px;
          background: var(--ops-color);
          color: #FFFFFF;
          animation: ops-tick-on 4.2s ease infinite;
        }

        .ops-review-item-1 .ops-review-tick { animation-delay: 0.25s; }
        .ops-review-item-2 .ops-review-tick { animation-delay: 0.75s; }
        .ops-review-item-3 .ops-review-tick { animation-delay: 1.25s; }

        .ops-delivery-line {
          animation: ops-dash-flow 1.8s linear infinite;
        }

        .ops-delivery-pkt {
          animation-duration: 3.2s;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
        }

        .ops-pkt-1 { animation-name: ops-travel-1; animation-delay: 0s; }
        .ops-pkt-2 { animation-name: ops-travel-2; animation-delay: 0.45s; }
        .ops-pkt-3 { animation-name: ops-travel-3; animation-delay: 0.9s; }

        .ops-site-slot {
          fill: color-mix(in srgb, var(--ops-color) 18%, #F8FAFC);
          stroke: color-mix(in srgb, var(--ops-color) 35%, transparent);
          stroke-width: 1;
          animation: ops-slot-pulse 3.2s ease infinite;
        }

        .ops-slot-1 { animation-delay: 0s; }
        .ops-slot-2 { animation-delay: 0.45s; }
        .ops-slot-3 { animation-delay: 0.9s; }

        .ops-payouts-stage {
          position: relative;
          display: flex;
          width: min(100%, 16rem);
          flex-direction: column;
          align-items: center;
          padding-top: 2.35rem;
        }

        .ops-coins-lane {
          position: absolute;
          top: 0;
          left: 50%;
          width: 6rem;
          height: 3.4rem;
          transform: translateX(-50%);
        }

        .ops-coin {
          position: absolute;
          top: 0;
          display: grid;
          width: 1.5rem;
          height: 1.5rem;
          place-items: center;
          border: 2px solid #FFFFFF;
          border-radius: 999px;
          background: var(--ops-color);
          color: #FFFFFF;
          font-size: 0.75rem;
          font-weight: 700;
          box-shadow: 0 4px 10px color-mix(in srgb, var(--ops-color) 28%, transparent);
          animation: ops-coin-drop 3.8s ease-in infinite;
        }

        .ops-coin-1 { left: 0.45rem; animation-delay: 0s; }
        .ops-coin-2 { left: 2.25rem; animation-delay: 0.45s; }
        .ops-coin-3 { left: 4.05rem; animation-delay: 0.9s; }

        .ops-wallet-card {
          position: relative;
          z-index: 1;
          width: 100%;
          padding: 0.95rem 1rem;
          border: 1px solid #BFDBFE;
          border-radius: 1rem;
          background: #FFFFFF;
          box-shadow: 0 12px 28px rgb(15 23 42 / 7%);
        }

        .ops-wallet-top {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .ops-wallet-icon {
          display: grid;
          width: 2.35rem;
          height: 2.35rem;
          flex-shrink: 0;
          place-items: center;
          border-radius: 0.75rem;
          background: var(--ops-tint);
          color: var(--ops-color);
        }

        .ops-wallet-label {
          margin: 0;
          color: #64748B;
          font-size: 0.6875rem;
          font-weight: 500;
        }

        .ops-wallet-amount {
          margin: 0.1rem 0 0;
          color: #0F172A;
          font-size: 1.35rem;
          font-weight: 700;
          font-variant-numeric: tabular-nums;
          letter-spacing: -0.03em;
          line-height: 1.1;
        }

        .ops-wallet-bars {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.45rem;
          margin-top: 0.85rem;
        }

        .ops-wallet-bar {
          height: 0.4rem;
          border-radius: 999px;
          background: color-mix(in srgb, var(--ops-color) 28%, #E2E8F0);
          transform-origin: left center;
          animation: ops-bar-fill 3.8s ease infinite;
        }

        .ops-wallet-bar-1 { animation-delay: 0.35s; }
        .ops-wallet-bar-2 { animation-delay: 0.75s; }
        .ops-wallet-bar-3 { animation-delay: 1.15s; }

        .ad-operations-visual.is-static .ops-map-pin,
        .ad-operations-visual.is-static .ops-map-ring,
        .ad-operations-visual.is-static .ops-review-approved,
        .ad-operations-visual.is-static .ops-review-tick,
        .ad-operations-visual.is-static .ops-delivery-line,
        .ad-operations-visual.is-static .ops-delivery-pkt,
        .ad-operations-visual.is-static .ops-site-slot,
        .ad-operations-visual.is-static .ops-coin,
        .ad-operations-visual.is-static .ops-wallet-bar {
          animation: none;
        }

        .ad-operations-visual.is-static .ops-delivery-pkt {
          display: none;
        }

        .ad-operations-visual.is-static .ops-site-slot {
          fill: color-mix(in srgb, var(--ops-color) 32%, #F8FAFC);
        }

        .ad-operations-visual.is-static .ops-coin {
          top: 1.15rem;
          opacity: 0.92;
        }

        .ad-operations-visual.is-static .ops-wallet-bar {
          background: var(--ops-color);
        }

        @keyframes ops-pin-drop {
          0%, 8% { opacity: 0; transform: translateY(-20px) scale(0.85); }
          18%, 85% { opacity: 1; transform: translateY(0) scale(1); }
          95%, 100% { opacity: 0; transform: translateY(0) scale(0.9); }
        }

        @keyframes ops-ring-expand {
          0%, 10% { opacity: 0; transform: scale(0.35); }
          25% { opacity: 0.85; transform: scale(0.9); }
          55%, 100% { opacity: 0; transform: scale(1.85); }
        }

        @keyframes ops-tick-on {
          0%, 8% { opacity: 0.25; transform: scale(0.7); background: #CBD5E1; }
          20%, 86% { opacity: 1; transform: scale(1); background: var(--ops-color); }
          96%, 100% { opacity: 0.25; transform: scale(0.7); background: #CBD5E1; }
        }

        @keyframes ops-approved-pop {
          0%, 42% { opacity: 0.2; transform: scale(0.88); }
          54%, 86% { opacity: 1; transform: scale(1); }
          96%, 100% { opacity: 0.2; transform: scale(0.88); }
        }

        @keyframes ops-dash-flow {
          to { stroke-dashoffset: -18; }
        }

        @keyframes ops-travel-1 {
          0%, 8% { opacity: 0; transform: translate(98px, 100px) scale(0.9); }
          18% { opacity: 1; transform: translate(118px, 88px) scale(1); }
          45% { opacity: 1; transform: translate(148px, 52px) scale(0.95); }
          70% { opacity: 1; transform: translate(196px, 38px) scale(0.85); }
          82%, 100% { opacity: 0; transform: translate(212px, 38px) scale(0.75); }
        }

        @keyframes ops-travel-2 {
          0%, 8% { opacity: 0; transform: translate(98px, 100px) scale(0.9); }
          18% { opacity: 1; transform: translate(118px, 100px) scale(1); }
          70% { opacity: 1; transform: translate(196px, 100px) scale(0.85); }
          82%, 100% { opacity: 0; transform: translate(212px, 100px) scale(0.75); }
        }

        @keyframes ops-travel-3 {
          0%, 8% { opacity: 0; transform: translate(98px, 100px) scale(0.9); }
          18% { opacity: 1; transform: translate(118px, 112px) scale(1); }
          45% { opacity: 1; transform: translate(148px, 148px) scale(0.95); }
          70% { opacity: 1; transform: translate(196px, 162px) scale(0.85); }
          82%, 100% { opacity: 0; transform: translate(212px, 162px) scale(0.75); }
        }

        @keyframes ops-slot-pulse {
          0%, 60% { fill: color-mix(in srgb, var(--ops-color) 16%, #F8FAFC); }
          74%, 92% { fill: color-mix(in srgb, var(--ops-color) 52%, #FFFFFF); }
          100% { fill: color-mix(in srgb, var(--ops-color) 16%, #F8FAFC); }
        }

        @keyframes ops-coin-drop {
          0% { opacity: 0; transform: translateY(-6px) scale(0.85); }
          15% { opacity: 1; transform: translateY(4px) scale(1); }
          42% { opacity: 1; transform: translateY(38px) scale(0.92); }
          52%, 100% { opacity: 0; transform: translateY(44px) scale(0.75); }
        }

        @keyframes ops-bar-fill {
          0%, 10% { background: #E2E8F0; }
          35%, 86% { background: var(--ops-color); }
          96%, 100% { background: #E2E8F0; }
        }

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

        @media (min-width: 1024px) {
          .ad-operations-section {
            padding: 3.5rem 2rem;
          }

          .ad-operations-heading {
            margin-bottom: 1.75rem;
          }

          .ad-operations-summary {
            top: 6.25rem;
            min-height: min(26rem, calc(100svh - 7.5rem));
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
          .ad-operations-progress-bar,
          .ad-operations-step,
          .ad-operations-step-number,
          .ad-operations-check {
            transition: none;
          }

          .ops-map-pin,
          .ops-map-ring,
          .ops-review-approved,
          .ops-review-tick,
          .ops-delivery-line,
          .ops-delivery-pkt,
          .ops-site-slot,
          .ops-coin,
          .ops-wallet-bar {
            animation: none;
          }

          .ops-delivery-pkt {
            display: none;
          }

          .ops-site-slot {
            fill: color-mix(in srgb, var(--ops-color) 32%, #F8FAFC);
          }

          .ops-coin {
            top: 1.15rem;
            opacity: 0.92;
          }

          .ops-wallet-bar {
            background: var(--ops-color);
          }
        }
      `}</style>
    </section>
  )
}
