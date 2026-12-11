import { landingFooter, landingNav } from '@/data/landing'
import { MotionFooter } from '@/components/ui/motion-footer'
import Link from 'next/link'

const landingColumns = [
  {
    heading: 'Product',
    links: [
      { label: 'Advertisers', href: '/advertisers' },
      { label: 'Publishers', href: '/publishers' },
      { label: 'Ad formats', href: '/ad-formats' },
      { label: 'Ad Tester', href: '/ad-tester' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'Home', href: '/' },
      { label: 'FAQ', href: '/#faq' },
      { label: 'Support', href: '/support' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'How it works', href: '/#how-it-works' },
      { label: 'Reports', href: '/reports' },
      { label: 'Publisher placements', href: '/publisher/placements' },
    ],
  },
  {
    heading: 'Legal',
    links: [],
  },
] as const

function LandingFooter() {
  return (
    <div className="landing-footer-shell">
      <section className="landing-cta-section" aria-labelledby="landing-cta-title" data-landing-scroll-reveal>
        <div className="landing-cta-card">
          <div className="landing-cta-glow" aria-hidden="true" />
          <div className="landing-cta-content">
            <h2 id="landing-cta-title">Ready to run your first campaign?</h2>
            <p>Campaign delivery and publisher tools for brands and publishers worldwide.</p>
            <div className="landing-cta-actions">
              <Link href="/campaigns/new" className="landing-cta-primary">Create campaign</Link>
              <Link href="/publisher/websites" className="landing-cta-secondary">Add your website</Link>
            </div>
          </div>
        </div>
      </section>

      <footer className="landing-footer">
        <div className="landing-footer-content">
          <div className="landing-footer-brand">
            <Link href="/" aria-label={landingNav.brandLabel} className="landing-footer-logo">
              <svg aria-hidden="true" viewBox="0 0 40 40" fill="none">
                <path d="M7 32V16.5C7 9.6 12.6 4 19.5 4S32 9.6 32 16.5V32" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M14 32V17.5a5.5 5.5 0 0 1 11 0V32M20 24l8 8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span>{landingNav.brand}</span>
            </Link>
            <p>{landingFooter.brandDescription}</p>
          </div>

          <nav aria-label="Footer navigation" className="landing-footer-columns">
            {landingColumns.map((column) => (
              <div key={column.heading} className="landing-footer-column">
                <h3>{column.heading}</h3>
                {column.links.length > 0 ? (
                  <ul>
                    {column.links.map((item) => (
                      <li key={item.href}><Link href={item.href}>{item.label}</Link></li>
                    ))}
                  </ul>
                ) : (
                  <p className="landing-footer-empty">No legal pages are available in the app.</p>
                )}
              </div>
            ))}
          </nav>
        </div>

        <div className="landing-footer-bottom">
          <p>{landingFooter.copyright}</p>
          <p>{landingFooter.note}</p>
        </div>
        <p className="landing-footer-decoration" aria-hidden="true">RIVINITYADS</p>
      </footer>

      <style>{`
        .landing-footer-shell {
          width: 100%;
          overflow: hidden;
          background: #fff;
          color: var(--landing-heading, #0f172a);
        }

        .landing-cta-section {
          padding: 1.5rem 1rem 4rem;
        }

        .landing-cta-card {
          position: relative;
          isolation: isolate;
          width: min(100%, 80rem);
          min-height: 25rem;
          display: grid;
          place-items: center;
          overflow: hidden;
          margin: 0 auto;
          padding: 3rem 1.5rem;
          border: 1px solid #e2e8f0;
          border-radius: 2rem;
          background: #fff;
          text-align: center;
        }

        .landing-cta-glow {
          position: absolute;
          z-index: -1;
          inset: -35%;
          background: radial-gradient(ellipse at center, rgb(249 115 22 / 14%), transparent 58%);
          filter: blur(28px);
          pointer-events: none;
        }

        .landing-cta-content {
          width: min(100%, 48rem);
        }

        .landing-cta-content h2 {
          margin: 0;
          color: var(--landing-heading, #0f172a);
          font-size: clamp(2.25rem, 5vw, 4rem);
          font-weight: 600;
          letter-spacing: -0.05em;
          line-height: 1.02;
        }

        .landing-cta-content p {
          max-width: 39rem;
          margin: 1.25rem auto 0;
          color: var(--landing-body, #64748b);
          font-size: 1rem;
          line-height: 1.65;
        }

        .landing-cta-actions {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 0.75rem;
          margin-top: 2rem;
        }

        .landing-cta-actions a {
          display: inline-flex;
          min-height: 2.875rem;
          align-items: center;
          justify-content: center;
          padding: 0.75rem 1.4rem;
          border: 1px solid transparent;
          border-radius: 999px;
          font-size: 0.875rem;
          font-weight: 600;
          text-decoration: none;
          transition: background-color 160ms ease, border-color 160ms ease, color 160ms ease;
        }

        .landing-cta-primary {
          color: #fff;
          background: var(--landing-primary, #f97316);
        }

        .landing-cta-primary:hover {
          background: #ea580c;
        }

        .landing-cta-secondary {
          border-color: rgba(255, 255, 255, 0.78) !important;
          color: var(--landing-heading, #0f172a);
          background: rgba(255, 255, 255, 0.58);
          backdrop-filter: blur(16px) saturate(150%);
          -webkit-backdrop-filter: blur(16px) saturate(150%);
          box-shadow:
            0 6px 22px rgba(15, 23, 42, 0.08),
            0 0 0 1px rgba(15, 23, 42, 0.06),
            inset 0 1px 0 rgba(255, 255, 255, 0.9);
        }

        .landing-cta-secondary:hover {
          border-color: rgba(254, 215, 170, 0.9) !important;
          background: rgba(255, 255, 255, 0.78);
          box-shadow:
            0 10px 26px rgba(15, 23, 42, 0.12),
            0 0 0 1px rgba(249, 115, 22, 0.16),
            inset 0 1px 0 rgba(255, 255, 255, 0.95);
        }

        .landing-cta-actions a:focus-visible,
        .landing-footer a:focus-visible {
          outline: 2px solid var(--landing-primary, #f97316);
          outline-offset: 3px;
        }

        .landing-footer {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          padding: 4rem max(1rem, calc((100vw - 80rem) / 2 + 1rem)) 1.25rem;
          background: #fff;
        }

        .landing-footer-content {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: minmax(0, 1fr);
          gap: 3rem;
          padding-bottom: 3rem;
        }

        .landing-footer-logo {
          display: inline-flex;
          align-items: center;
          gap: 0.65rem;
          color: var(--landing-heading, #0f172a);
          font-size: 1rem;
          font-weight: 700;
          text-decoration: none;
        }

        .landing-footer-logo svg {
          width: 2.5rem;
          height: 2.5rem;
        }

        .landing-footer-brand > p {
          max-width: 20rem;
          margin: 1rem 0 0;
          color: var(--landing-body, #64748b);
          font-size: 0.875rem;
          line-height: 1.6;
        }

        .landing-footer-columns {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 2rem 1rem;
        }

        .landing-footer-column h3 {
          margin: 0 0 1rem;
          color: var(--landing-heading, #0f172a);
          font-size: 0.875rem;
          font-weight: 600;
        }

        .landing-footer-column ul {
          display: grid;
          gap: 0.7rem;
          margin: 0;
          padding: 0;
          list-style: none;
        }

        .landing-footer-column a,
        .landing-footer-empty {
          color: var(--landing-body, #64748b);
          font-size: 0.8125rem;
          line-height: 1.5;
          text-decoration: none;
        }

        .landing-footer-column a:hover {
          color: var(--landing-heading, #0f172a);
        }

        .landing-footer-empty {
          max-width: 11rem;
          margin: 0;
        }

        .landing-footer-bottom {
          position: relative;
          z-index: 1;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          padding-top: 1.25rem;
          border-top: 1px solid #e2e8f0;
          color: var(--landing-body, #64748b);
          font-size: 0.75rem;
        }

        .landing-footer-bottom p {
          margin: 0;
        }

        .landing-footer-decoration {
          position: absolute;
          z-index: 0;
          right: 50%;
          bottom: -0.12em;
          width: max-content;
          margin: 0;
          color: var(--landing-heading, #0f172a);
          font-size: clamp(5rem, 20vw, 18rem);
          font-weight: 800;
          letter-spacing: -0.08em;
          line-height: 0.75;
          opacity: 0.045;
          pointer-events: none;
          transform: translateX(50%);
          white-space: nowrap;
        }

        @media (min-width: 640px) {
          .landing-cta-section {
            padding: 2rem 1.5rem 5rem;
          }

          .landing-cta-card {
            min-height: 29rem;
            padding: 4rem 2rem;
          }

          .landing-footer-content {
            grid-template-columns: minmax(14rem, 1.2fr) 2fr;
            gap: 3rem;
          }

          .landing-footer-columns {
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 1.5rem;
          }
        }

        @media (min-width: 1024px) {
          .landing-cta-section {
            padding: 1rem 1.5rem 2.5rem;
          }

          .landing-cta-card {
            min-height: 21rem;
            padding: 3rem 2rem;
          }

          .landing-footer-content {
            gap: 5rem;
          }

          .landing-footer-bottom {
            flex-direction: row;
            justify-content: space-between;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .landing-cta-actions a {
            transition: none;
          }
        }
      `}</style>
    </div>
  )
}

export function Footer({ variant = 'default' }: { variant?: 'default' | 'landing' }) {
  if (variant === 'landing') return <LandingFooter />

  return (
    <MotionFooter
      brand={landingNav.brand}
      brandLabel={landingNav.brandLabel}
      brandDescription={landingFooter.brandDescription}
      ctaLabel={landingNav.cta}
      columns={landingFooter.columns}
      copyright={landingFooter.copyright}
      note={landingFooter.note}
      navigationLabel={landingFooter.navigationLabel}
    />
  )
}
