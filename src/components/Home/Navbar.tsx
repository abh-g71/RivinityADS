'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Menu, X } from 'lucide-react'
import { landingNavLinks, landingUiText } from '@/lib/data'

function BrandMark() {
  return (
    <Link
      href="/"
      aria-label={landingUiText.homeLinkLabel}
      className="inline-flex items-center gap-2.5 rounded-full text-sm font-bold tracking-tight text-editorial-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-editorial-violet focus-visible:ring-offset-2"
    >
      <svg
        aria-hidden="true"
        className="h-9 w-9"
        viewBox="0 0 40 40"
        fill="none"
      >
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
      <span>{landingUiText.brandName}</span>
    </Link>
  )
}

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-4 z-50 px-3 sm:px-6">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 rounded-full border border-black/10 bg-white px-4 shadow-[0_8px_28px_rgba(17,24,39,0.06)] sm:px-6">
        <BrandMark />

        <nav aria-label={landingUiText.mainNavigation} className="hidden items-center gap-5 lg:flex xl:gap-7">
          {landingNavLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-1 py-2 text-sm font-medium text-editorial-secondary transition-colors hover:text-editorial-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-editorial-violet"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/campaigns/new"
          className="hidden min-h-11 items-center gap-2 rounded-full bg-editorial-mint px-5 text-sm font-bold text-editorial-ink transition-colors hover:bg-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-editorial-violet focus-visible:ring-offset-2 lg:inline-flex"
        >
          {landingUiText.launchCampaign} <ArrowRight size={16} aria-hidden="true" />
        </Link>

        <button
          type="button"
          aria-label={menuOpen ? landingUiText.closeMenu : landingUiText.openMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="grid size-10 place-items-center rounded-full border border-black/10 text-editorial-ink transition-colors hover:bg-editorial-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-editorial-violet lg:hidden"
        >
          {menuOpen ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          aria-label={landingUiText.mobileNavigation}
          className="mx-auto mt-2 grid max-w-7xl gap-1 rounded-3xl border border-black/10 bg-white p-3 shadow-[0_8px_28px_rgba(17,24,39,0.06)] lg:hidden"
        >
          {landingNavLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-full px-4 py-3 text-sm font-medium text-editorial-ink hover:bg-editorial-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-editorial-violet"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/campaigns/new"
            onClick={() => setMenuOpen(false)}
            className="mt-1 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-editorial-mint px-5 text-sm font-bold text-editorial-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-editorial-violet focus-visible:ring-offset-2"
          >
            {landingUiText.launchCampaign} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </nav>
      )}
    </header>
  )
}
