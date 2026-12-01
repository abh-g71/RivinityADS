'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Menu, X } from 'lucide-react'
import { landingNav } from '@/data/landing'

export function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-4 z-50 px-3 sm:px-6">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 rounded-full border border-black/10 bg-white px-4 shadow-[0_8px_28px_rgba(17,24,39,0.06)] sm:px-6">
        <Link
          href="/"
          aria-label={landingNav.brandLabel}
          className="inline-flex items-center gap-2.5 rounded-full text-sm font-bold tracking-tight text-[var(--ra-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)] focus-visible:ring-offset-2"
        >
          <svg aria-hidden="true" className="h-9 w-9" viewBox="0 0 40 40" fill="none">
            <path
              d="M7 32V16.5C7 9.6 12.6 4 19.5 4S32 9.6 32 16.5V32"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path
              d="M14 32V17.5a5.5 5.5 0 0 1 11 0V32M20 24l8 8"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>{landingNav.brand}</span>
        </Link>

        <nav
          aria-label={landingNav.navigationLabel}
          className="hidden items-center gap-5 lg:flex xl:gap-7"
        >
          {landingNav.links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-1 py-2 text-sm font-medium text-[var(--ra-ink-secondary)] transition-colors hover:text-[var(--ra-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/campaigns/new"
          className="hidden min-h-11 items-center gap-2 rounded-full bg-[#38BDF8] px-5 text-sm font-bold text-slate-900 transition-colors hover:bg-[#0EA5E9] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)] focus-visible:ring-offset-2 lg:inline-flex"
        >
          {landingNav.cta} <ArrowRight size={16} aria-hidden="true" />
        </Link>

        <button
          type="button"
          aria-label={open ? landingNav.closeMenu : landingNav.openMenu}
          aria-expanded={open}
          aria-controls="ra-mobile-navigation"
          onClick={() => setOpen((current) => !current)}
          className="grid size-10 place-items-center rounded-full border border-black/10 text-[var(--ra-ink)] transition-colors hover:bg-[var(--ra-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)] lg:hidden"
        >
          {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <nav
          id="ra-mobile-navigation"
          aria-label={landingNav.mobileNavigationLabel}
          className="mx-auto mt-2 grid max-w-7xl gap-1 rounded-3xl border border-black/10 bg-white p-3 shadow-[0_8px_28px_rgba(17,24,39,0.06)] lg:hidden"
        >
          {landingNav.links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-full px-4 py-3 text-sm font-medium text-[var(--ra-ink)] hover:bg-[var(--ra-soft)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)]"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/campaigns/new"
            onClick={() => setOpen(false)}
            className="mt-1 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#38BDF8] px-5 text-sm font-bold text-slate-900 transition-colors hover:bg-[#0EA5E9] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-violet)] focus-visible:ring-offset-2"
          >
            {landingNav.cta} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </nav>
      )}
    </header>
  )
}
