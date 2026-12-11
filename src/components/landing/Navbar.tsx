'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { landingNav } from '@/data/landing'

const GLASS =
  'border border-white/70 bg-white/55 backdrop-blur-xl backdrop-saturate-150 shadow-[0_8px_32px_rgba(15,23,42,0.08),0_0_0_1px_rgba(15,23,42,0.05),inset_0_1px_0_rgba(255,255,255,0.85)]'

const GLASS_BUTTON =
  'border border-white/75 bg-white/55 text-[var(--landing-heading)] backdrop-blur-md backdrop-saturate-150 shadow-[0_4px_16px_rgba(15,23,42,0.06),0_0_0_1px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.9)] transition-all hover:border-orange-200/80 hover:bg-white/75 hover:shadow-[0_8px_22px_rgba(15,23,42,0.1),0_0_0_1px_rgba(249,115,22,0.16),inset_0_1px_0_rgba(255,255,255,0.95)]'

// "/#estimator" -> "estimator". Links to other pages (no "#") are ignored.
const sectionIds = landingNav.links
  .filter((item) => item.href.startsWith('/#'))
  .map((item) => item.href.slice(2))

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string | null>(null)

  // Slightly more opaque once the page moves under the bar.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the section the reader is currently in.
  useEffect(() => {
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (elements.length === 0) return

    const crossing = new Set<HTMLElement>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) crossing.add(entry.target as HTMLElement)
          else crossing.delete(entry.target as HTMLElement)
        })
        if (crossing.size === 0) return
        // When sections are nested (the estimator sits inside the consoles
        // section), the smaller one is the more specific answer.
        const best = [...crossing].sort(
          (a, b) => a.getBoundingClientRect().height - b.getBoundingClientRect().height,
        )[0]
        setActive(best.id)
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const isActive = (href: string) => href.startsWith('/#') && href.slice(2) === active

  return (
    <header className="landing-load-navbar sticky top-4 z-50 px-3 sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-4 -top-4 -z-10 mx-auto h-24 max-w-6xl rounded-full bg-[radial-gradient(ellipse_at_center,rgba(249,115,22,0.18)_0%,rgba(251,146,60,0.09)_46%,rgba(255,255,255,0)_74%)] blur-2xl"
      />
      <div
        className={`mx-auto flex min-h-16 max-w-7xl items-center justify-between gap-3 rounded-full px-4 transition-all duration-300 hover:border-white/85 hover:bg-white/65 sm:px-6 ${GLASS} ${
          scrolled ? 'bg-white/70 shadow-[0_10px_36px_rgba(15,23,42,0.11),0_0_0_1px_rgba(15,23,42,0.06),inset_0_1px_0_rgba(255,255,255,0.9)]' : ''
        }`}
      >
        <Link
          href="/"
          aria-label={landingNav.brandLabel}
          className="inline-flex items-center gap-2.5 rounded-full text-sm font-bold tracking-tight text-[var(--landing-heading)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--landing-primary)] focus-visible:ring-offset-2"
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
          className="hidden items-center gap-1 lg:flex"
        >
          {landingNav.links.map((item) => {
            const current = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={current ? 'location' : undefined}
                onClick={() => item.href.startsWith('/#') && setActive(item.href.slice(2))}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--landing-primary)] ${
                  current
                  ? 'text-[var(--landing-heading)]'
                  : 'text-[var(--landing-body)] hover:text-[var(--landing-heading)]'
                }`}
              >
                {current && (
                  <motion.span
                    layoutId="ra-nav-active"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-slate-100"
                  />
                )}
                <span className="relative">{item.label}</span>
              </Link>
            )
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link href="/login" className={`inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--landing-primary)] ${GLASS_BUTTON}`}>Login</Link>
          <Link
            href="/publisher/websites"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--landing-primary)] px-5 text-sm font-bold text-[var(--landing-primary-foreground)] shadow-[0_4px_14px_rgba(249,115,22,0.2)] transition-colors hover:bg-[#EA580C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--landing-primary)] focus-visible:ring-offset-2"
          >
            Add your website <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? landingNav.closeMenu : landingNav.openMenu}
          aria-expanded={open}
          aria-controls="ra-mobile-navigation"
          onClick={() => setOpen((current) => !current)}
          className={`grid size-10 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--landing-primary)] lg:hidden ${GLASS_BUTTON}`}
        >
          {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="ra-mobile-navigation"
            aria-label={landingNav.mobileNavigationLabel}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className={`mx-auto mt-2 grid max-w-7xl gap-1 rounded-3xl p-3 lg:hidden ${GLASS}`}
          >
            {landingNav.links.map((item) => {
              const current = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={current ? 'location' : undefined}
                  onClick={() => setOpen(false)}
                  className={`rounded-full px-4 py-3 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--landing-primary)] ${
                    current
                      ? 'bg-slate-100 text-[var(--landing-heading)]'
                      : 'text-[var(--landing-heading)] hover:bg-slate-100'
                  }`}
                >
                  {item.label}
                </Link>
              )
            })}
            <Link href="/login" onClick={() => setOpen(false)} className={`mt-1 inline-flex min-h-11 items-center justify-center rounded-full px-5 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--landing-primary)] ${GLASS_BUTTON}`}>Login</Link>
            <Link
              href="/publisher/websites"
              onClick={() => setOpen(false)}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--landing-primary)] px-5 text-sm font-bold text-[var(--landing-primary-foreground)] transition-colors hover:bg-[#EA580C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--landing-primary)] focus-visible:ring-offset-2"
            >
              Add your website <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
