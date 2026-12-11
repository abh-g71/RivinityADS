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
        <div className="work-screen-heading"><span className="work-title">All campaigns</span><span className="work-example">Example data</span></div>
        <div className="work-table-head"><span>Campaign</span><span>Status</span></div>
        <div className="work-table-row"><span>Spring launch preview</span><span className="work-status work-status-green">Active</span></div>
        <div className="work-table-row"><span>Product awareness demo</span><span className="work-status work-status-orange">Pending</span></div>
      </div>
    )
  }

  if (type === 'tester') {
    return (
      <div className="work-screen work-tester-screen">
        <div className="work-screen-heading"><span className="work-title">Native Banner</span><span className="work-example">Example data</span></div>
        <div className="work-ad-preview">
          <div className="work-ad-image">NB</div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-black">Nila Botanics</p>
            <p className="truncate text-[11px] text-black/60">A brighter routine, made simple</p>
          </div>
          <span className="work-ad-button">Shop Now</span>
        </div>
      </div>
    )
  }

  if (type === 'websites') {
    return (
      <div className="work-screen">
        <div className="work-screen-heading"><span className="work-title">Websites</span><span className="work-example">Example data</span></div>
        <div className="work-website-row">
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-black">rivinity-demo.test</p>
            <p className="mt-0.5 truncate text-[11px] text-black/60">Technology · 2026-11-13</p>
          </div>
          <span className="work-status work-status-orange">Pending</span>
        </div>
      </div>
    )
  }

  if (type === 'placement') {
    return (
      <div className="work-screen">
        <div className="work-screen-heading"><span className="work-title">Demo header placement</span><span className="work-example">Example data</span></div>
        <div className="work-placement-preview">
          <code className="block break-all font-mono text-[11px] leading-4 text-black/75">
            {'<script async src="https://ads.rivinityads.example/serve.js" data-placement="placement-demo"></script>'}
          </code>
        </div>
        <div className="work-placement-footer"><span className="text-[11px] text-black/60">Banner · rivinity-demo.test</span><span className="work-copy-button">Copy</span></div>
      </div>
    )
  }

  return (
    <div className="work-screen">
      <div className="work-screen-heading"><span className="work-title">Spring launch preview</span><span className="work-example">Example data</span></div>
      <div className="work-review-row"><span className="work-review-step work-review-done">1</span><span className="truncate text-xs text-black/75">Creative &amp; URL check</span><span className="work-status work-status-green">Submitted</span></div>
      <div className="work-review-row"><span className="work-review-step">2</span><span className="truncate text-xs text-black/75">Admin review</span><span className="work-status work-status-orange">Pending</span></div>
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
    <section ref={sectionRef} className="platform-work-section scroll-mt-[104px]" aria-labelledby="platform-work-title">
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

        .work-title {
          min-width: 0;
          overflow: hidden;
          color: #0f172a;
          font-size: 0.75rem;
          font-weight: 600;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .work-example {
          margin-left: auto;
          color: #64748b;
          font-size: 0.6875rem;
          white-space: nowrap;
        }

        .work-table-head {
          padding: 0.45rem 0 0.25rem;
          border-bottom: 1px solid #e2e8f0;
          color: #64748b;
          font-size: 0.6875rem;
        }

        .work-table-row {
          color: #0f172a;
          font-size: 0.75rem;
        }

        .work-status {
          flex: 0 0 auto;
          padding: 0.2rem 0.55rem;
          border-radius: 999px;
          font-size: 0.6875rem;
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

        .work-ad-preview {
          display: flex;
          min-height: 6.25rem;
          flex-wrap: wrap;
          align-content: center;
          align-items: center;
          gap: 0.75rem;
          padding: 0.85rem;
          border: 1px solid #e2e8f0;
          border-radius: 0.75rem;
          background: #fff;
        }

        .work-ad-image {
          display: grid;
          width: 2.25rem;
          height: 2.25rem;
          flex: 0 0 auto;
          place-items: center;
          border-radius: 0.5rem;
          color: #c2410c;
          background: #ffedd5;
          font-size: 0.6875rem;
          font-weight: 700;
        }

        .work-ad-button {
          flex: 0 0 auto;
          margin-left: auto;
          padding: 0.3rem 0.75rem;
          border-radius: 999px;
          color: #fff;
          background: var(--landing-primary, #f97316);
          font-size: 0.6875rem;
          font-weight: 600;
        }

        .work-website-row {
          padding: 0.75rem;
          border: 1px solid #e2e8f0;
          border-radius: 0.75rem;
          background: #fff;
        }

        .work-placement-preview {
          padding: 0.75rem;
          border: 1px solid #e2e8f0;
          border-radius: 0.75rem;
          background: #fff;
        }

        .work-copy-button {
          padding: 0.25rem 0.65rem;
          border-radius: 0.5rem;
          color: #c2410c;
          background: #ffedd5;
          font-size: 0.6875rem;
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
            padding: 1.5rem 2rem;
          }

          .platform-work-heading {
            margin: 0 auto 1.15rem;
          }

          .platform-work-heading p {
            margin-top: 0.4rem;
          }

          .platform-work-grid {
            grid-template-columns: repeat(6, minmax(0, 1fr));
            gap: 0.75rem;
          }

          .platform-work-card {
            gap: 0.75rem;
            padding: 1rem 1.25rem;
          }

          .platform-work-card-wide {
            grid-column: span 3;
            min-height: 11.75rem;
          }

          .platform-work-card-small {
            grid-column: span 2;
            min-height: 11.5rem;
          }

          .platform-work-card-small .work-screen {
            min-height: 6.5rem;
            padding: 0.75rem;
          }

          .work-ad-preview {
            min-height: 4.5rem;
            padding: 0.65rem;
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
