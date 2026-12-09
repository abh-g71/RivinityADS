'use client'

import { useEffect, useRef } from 'react'

const cards = [
  {
    title: 'Campaign overview',
    description: 'Review campaign status and details in one place.',
    type: 'campaigns',
    size: 'wide',
  },
  {
    title: 'Ad Tester',
    description: 'Preview an ad before submitting it for review.',
    type: 'tester',
    size: 'wide',
  },
  {
    title: 'Publisher websites',
    description: 'See website submissions and their review status.',
    type: 'websites',
    size: 'small',
  },
  {
    title: 'Placement setup',
    description: 'Prepare an ad placement for a website.',
    type: 'placement',
    size: 'small',
  },
  {
    title: 'Campaign review',
    description: 'Review submitted campaign details before approval.',
    type: 'review',
    size: 'small',
  },
] as const

function MiniScreen({ type }: { type: (typeof cards)[number]['type'] }) {
  if (type === 'campaigns') {
    return (
      <div className="work-screen">
        <div className="work-screen-heading"><span className="work-square" /><span className="work-line work-line-medium" /><span className="work-example">Example data</span></div>
        <div className="work-table-head"><span>Campaign</span><span>Status</span></div>
        <div className="work-table-row"><span>Active campaign</span><span className="work-status work-status-green">Active</span></div>
        <div className="work-table-row"><span>Campaign in review</span><span className="work-status work-status-orange">Pending</span></div>
      </div>
    )
  }

  if (type === 'tester') {
    return (
      <div className="work-screen work-tester-screen">
        <div className="work-browser-bar"><i /><i /><i /><span className="work-line work-line-small" /></div>
        <div className="work-ad-preview">
          <div className="work-ad-image" />
          <span className="work-line work-line-medium" />
          <span className="work-line work-line-short" />
          <span className="work-ad-button" />
        </div>
      </div>
    )
  }

  if (type === 'websites') {
    return (
      <div className="work-screen">
        <div className="work-screen-heading"><span className="work-square work-square-orange" /><span className="work-line work-line-medium" /></div>
        <div className="work-website-row">
          <div><span className="work-line work-line-medium" /><span className="work-line work-line-short work-muted-line" /></div>
          <span className="work-status work-status-orange">Pending</span>
        </div>
        <span className="work-example work-example-bottom">Example data</span>
      </div>
    )
  }

  if (type === 'placement') {
    return (
      <div className="work-screen">
        <div className="work-screen-heading"><span className="work-square work-square-orange" /><span className="work-line work-line-medium" /></div>
        <div className="work-placement-preview">
          <span className="work-line work-line-medium" />
          <span className="work-line work-line-long" />
          <span className="work-line work-line-short work-orange-line" />
        </div>
        <div className="work-placement-footer"><span className="work-line work-line-short" /><span className="work-copy-button">Copy</span></div>
      </div>
    )
  }

  return (
    <div className="work-screen">
      <div className="work-screen-heading"><span className="work-square" /><span className="work-line work-line-medium" /><span className="work-example">Example data</span></div>
      <div className="work-review-row"><span className="work-review-step work-review-done">1</span><span className="work-line work-line-medium" /><span className="work-status work-status-green">Submitted</span></div>
      <div className="work-review-row"><span className="work-review-step">2</span><span className="work-line work-line-long" /><span className="work-status work-status-orange">Pending</span></div>
    </div>
  )
}

export function PlatformAtWork() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const revealCards = Array.from(section.querySelectorAll<HTMLElement>('.platform-work-card'))
    if (!('IntersectionObserver' in window)) return

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.setAttribute('data-reveal', 'visible')
        currentObserver.unobserve(entry.target)
      })
    }, { threshold: 0.12 })

    revealCards.forEach((card) => {
      card.setAttribute('data-reveal', 'hidden')
      observer.observe(card)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="platform-work-section" aria-labelledby="platform-work-title">
      <div className="platform-work-container">
        <header className="platform-work-heading">
          <h2 id="platform-work-title">See the platform at work</h2>
          <p>Explore sample views from campaign and publisher workflows.</p>
        </header>

        <div className="platform-work-grid">
          {cards.map((card) => (
            <article key={card.title} className={`platform-work-card platform-work-card-${card.size}`}>
              <div className="platform-work-copy">
                <h3>{card.title}</h3>
                <p>{card.description}</p>
              </div>
              <MiniScreen type={card.type} />
            </article>
          ))}
        </div>
      </div>

      <style>{`
        .platform-work-section {
          width: 100%;
          padding: 4.5rem 1rem;
          background: var(--landing-page, #fff);
        }

        .platform-work-container {
          width: min(100%, 80rem);
          margin: 0 auto;
        }

        .platform-work-heading {
          margin: 0 auto 2.5rem;
          text-align: center;
        }

        .platform-work-heading h2 {
          margin: 0;
          color: var(--landing-heading, #0f172a);
          font-size: clamp(1.875rem, 3.2vw, 2.5rem);
          font-weight: 600;
          letter-spacing: -0.035em;
          line-height: 1.1;
        }

        .platform-work-heading p {
          max-width: 42rem;
          margin: 0.75rem auto 0;
          color: var(--landing-body, #64748b);
          font-size: 1rem;
          line-height: 1.6;
        }

        .platform-work-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 1rem;
        }

        .platform-work-card {
          display: flex;
          min-width: 0;
          min-height: 17rem;
          flex-direction: column;
          justify-content: space-between;
          gap: 1.5rem;
          overflow: hidden;
          padding: 1.5rem;
          border: 1px solid #e2e8f0;
          border-radius: 1.5rem;
          background: #fff;
          box-shadow: 0 10px 30px rgb(15 23 42 / 5%);
          opacity: 1;
          transform: translateY(0);
          transition: opacity 450ms ease, transform 450ms ease;
        }

        .platform-work-card h3 {
          margin: 0;
          color: var(--landing-heading, #0f172a);
          font-size: 1.125rem;
          font-weight: 600;
          line-height: 1.3;
        }

        .platform-work-card p {
          max-width: 34ch;
          margin: 0.35rem 0 0;
          color: var(--landing-body, #64748b);
          font-size: 0.875rem;
          line-height: 1.5;
        }

        .platform-work-card[data-reveal="hidden"] {
          opacity: 0;
          transform: translateY(14px);
        }

        .work-screen {
          position: relative;
          display: flex;
          min-height: 9.5rem;
          flex-direction: column;
          justify-content: center;
          gap: 0.75rem;
          padding: 1rem;
          border: 1px solid #e2e8f0;
          border-radius: 1rem;
          background: #f8fafc;
        }

        .work-screen-heading,
        .work-browser-bar,
        .work-table-head,
        .work-table-row,
        .work-website-row,
        .work-placement-footer,
        .work-review-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
        }

        .work-square {
          width: 1.25rem;
          height: 1.25rem;
          flex: 0 0 auto;
          border-radius: 0.375rem;
          background: #e2e8f0;
        }

        .work-square-orange {
          background: #ffedd5;
        }

        .work-line {
          display: block;
          height: 0.35rem;
          border-radius: 999px;
          background: #cbd5e1;
        }

        .work-line-long { width: 100%; }
        .work-line-medium { width: 6rem; }
        .work-line-small { width: 3rem; }
        .work-line-short { width: 4rem; }
        .work-muted-line { margin-top: 0.45rem; background: #e2e8f0; }
        .work-orange-line { background: #fdba74; }

        .work-example {
          margin-left: auto;
          color: #94a3b8;
          font-size: 0.625rem;
          white-space: nowrap;
        }

        .work-table-head {
          padding: 0.5rem 0 0.25rem;
          border-bottom: 1px solid #e2e8f0;
          color: #94a3b8;
          font-size: 0.625rem;
        }

        .work-table-row {
          color: #475569;
          font-size: 0.6875rem;
        }

        .work-status {
          flex: 0 0 auto;
          padding: 0.25rem 0.5rem;
          border-radius: 999px;
          font-size: 0.625rem;
          font-weight: 500;
        }

        .work-status-green {
          color: #15803d;
          background: #dcfce7;
        }

        .work-status-orange {
          color: #c2410c;
          background: #ffedd5;
        }

        .work-browser-bar {
          justify-content: flex-start;
        }

        .work-browser-bar i {
          width: 0.4rem;
          height: 0.4rem;
          border-radius: 50%;
          background: #cbd5e1;
        }

        .work-browser-bar .work-line {
          margin-left: auto;
        }

        .work-ad-preview {
          display: flex;
          min-height: 7rem;
          flex-wrap: wrap;
          align-content: center;
          align-items: center;
          gap: 0.65rem;
          padding: 0.75rem;
          border: 1px solid #e2e8f0;
          border-radius: 0.75rem;
          background: #fff;
        }

        .work-ad-image {
          width: 2rem;
          height: 2rem;
          border-radius: 0.5rem;
          background: #ffedd5;
        }

        .work-ad-button {
          width: 3.5rem;
          height: 1rem;
          margin-left: auto;
          border-radius: 999px;
          background: var(--landing-primary, #f97316);
        }

        .work-website-row {
          padding: 0.75rem;
          border: 1px solid #e2e8f0;
          border-radius: 0.75rem;
          background: #fff;
        }

        .work-example-bottom {
          align-self: flex-end;
        }

        .work-placement-preview {
          display: grid;
          gap: 0.65rem;
          padding: 0.75rem;
          border: 1px solid #e2e8f0;
          border-radius: 0.75rem;
          background: #fff;
        }

        .work-copy-button {
          padding: 0.3rem 0.65rem;
          border-radius: 0.5rem;
          color: #c2410c;
          background: #ffedd5;
          font-size: 0.625rem;
          font-weight: 600;
        }

        .work-review-step {
          display: grid;
          width: 1.25rem;
          height: 1.25rem;
          flex: 0 0 auto;
          place-items: center;
          border-radius: 50%;
          color: #64748b;
          background: #e2e8f0;
          font-size: 0.625rem;
          font-weight: 600;
        }

        .work-review-done {
          color: #fff;
          background: #16a34a;
        }

        @media (min-width: 640px) {
          .platform-work-section {
            padding: 5rem 1.5rem;
          }

          .platform-work-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (min-width: 1024px) {
          .platform-work-section {
            padding: 5.5rem 2rem;
          }

          .platform-work-grid {
            grid-template-columns: repeat(6, minmax(0, 1fr));
          }

          .platform-work-card-wide {
            grid-column: span 3;
            min-height: 18rem;
          }

          .platform-work-card-small {
            grid-column: span 2;
            min-height: 16rem;
          }

          .platform-work-card-small .work-screen {
            min-height: 8.5rem;
            padding: 0.75rem;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .platform-work-card,
          .platform-work-card[data-reveal="hidden"] {
            opacity: 1;
            transform: none;
            transition: none;
          }
        }
      `}</style>
    </section>
  )
}
