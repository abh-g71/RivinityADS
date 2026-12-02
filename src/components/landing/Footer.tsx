import Link from 'next/link'
import { landingFooter, landingNav } from '@/data/landing'

export function Footer() {
  return (
    <footer className="w-full bg-[var(--ra-bg)] px-4 pb-6 pt-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 pb-14 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-16">
          <div className="max-w-md">
            <Link
              href="/"
              className="inline-flex rounded-sm text-3xl font-semibold tracking-[-0.04em] text-[var(--ra-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ra-bg)] sm:text-4xl"
            >
              {landingNav.brand}
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-[var(--ra-ink-secondary)] sm:text-base">
              {landingFooter.brandDescription}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:gap-x-14">
            {landingFooter.columns.map((column) => (
              <nav
                key={column.heading}
                aria-label={column.heading}
                className="min-w-0 text-sm"
              >
                <h2 className="mb-5 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--ra-violet)]">
                  {column.heading}
                </h2>
                <ul className="grid justify-items-start gap-4 sm:gap-5">
                  {column.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={
                          item.label === 'Get started'
                            ? 'inline-flex min-h-11 items-center justify-center rounded-full bg-[#38BDF8] px-5 py-2 text-sm font-semibold text-slate-900 transition-colors hover:bg-[#0EA5E9] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ra-bg)]'
                            : 'relative inline-flex rounded-sm text-[var(--ra-ink-secondary)] transition-colors hover:text-[var(--ra-ink)] after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:after:scale-x-100 motion-reduce:after:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ra-bg)]'
                        }
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-1 border-t border-black/10 pt-4 text-xs text-[var(--ra-ink-secondary)] sm:flex-row sm:items-center sm:justify-between sm:text-sm">
          <span>{landingFooter.copyright}</span>
          <span>{landingFooter.note}</span>
        </div>
      </div>
    </footer>
  )
}
