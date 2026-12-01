import Link from 'next/link'
import { landingFooter, landingNav } from '@/data/landing'

export function Footer() {
  return (
    <footer className="w-full bg-[#FAF9F6] px-4 pb-8 pt-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 border-t border-black/10 py-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <Link
              href="/"
              className="text-lg font-bold tracking-[-0.03em] text-[var(--ra-ink)]"
            >
              {landingNav.brand}
            </Link>
            <p className="mt-3 text-sm leading-6 text-[var(--ra-ink-secondary)]">
              {landingFooter.brandDescription}
            </p>
          </div>
          <nav
            aria-label={landingFooter.navigationLabel}
            className="grid grid-cols-2 gap-x-10 text-sm"
          >
            {landingFooter.columns.map((column) => (
              <div key={column.heading}>
                <h2 className="mb-3 font-semibold text-[var(--ra-ink)]">
                  {column.heading}
                </h2>
                <ul className="grid gap-3">
                  {column.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="rounded-sm text-[var(--ra-ink-secondary)] hover:text-[var(--ra-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)]"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="flex flex-col gap-2 border-t border-black/10 pt-5 text-sm text-[var(--ra-ink-secondary)] sm:flex-row sm:items-center sm:justify-between">
          <span>{landingFooter.copyright}</span>
          <span>{landingFooter.note}</span>
        </div>
      </div>
    </footer>
  )
}
