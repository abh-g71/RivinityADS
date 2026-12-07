'use client'

import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Sidebar } from './Sidebar'
import { TopBar } from './Topbar'
import type { ConsoleRole } from '@/data/navigation'
import { TooltipProvider } from '@/components/primitives/tooltip'
import { ToastProvider } from '@/components/shared/Toast'
import { ConsoleRoleProvider } from '@/components/shared/ConsoleRoleContext'
import { PageTransition } from '@/components/shared/PageTransition'

export function ConsoleLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [showCampaignEntry, setShowCampaignEntry] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const role: ConsoleRole =
    pathname.startsWith('/publisher')
      ? 'publisher'
      : pathname.startsWith('/admin')
        ? 'admin'
        : 'advertiser'

  useEffect(() => {
    if (role !== 'advertiser' || (pathname !== '/dashboard' && pathname !== '/advertiser' && !pathname.startsWith('/advertiser/'))) return
    const timer = window.setTimeout(() => {
      const storageKey = 'ra_seen_create_prompt'
      try {
        if (window.sessionStorage.getItem(storageKey)) return
        window.sessionStorage.setItem(storageKey, 'true')
      } catch {
        // Still show the prompt if session storage is unavailable.
      }
      setShowCampaignEntry(true)
    }, 0)
    return () => window.clearTimeout(timer)
  }, [pathname, role])

  useEffect(() => {
    if (!showCampaignEntry) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setShowCampaignEntry(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [showCampaignEntry])

  return (
    <TooltipProvider>
      <ToastProvider>
        <div className="flex min-h-screen bg-[#FFFFFF] lg:h-dvh lg:overflow-hidden">
          <Sidebar
            role={role}
            isOpen={menuOpen}
            isCollapsed={sidebarCollapsed}
            onClose={() => setMenuOpen(false)}
            onToggleCollapse={() => setSidebarCollapsed((collapsed) => !collapsed)}
          />
          <div className="flex min-w-0 flex-1 flex-col lg:h-full lg:overflow-hidden">
            <TopBar
              role={role}
              onMenuClick={() => setMenuOpen(true)}
              onLogout={() => router.push('/login')}
            />
            <main className="console-scrollbar flex min-h-0 flex-1 flex-col overflow-y-auto p-3 lg:p-4">
              <ConsoleRoleProvider role={role}>
                <PageTransition pageKey={pathname}>{children}</PageTransition>
              </ConsoleRoleProvider>
            </main>
          </div>
        </div>
        {showCampaignEntry && role === 'advertiser' && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowCampaignEntry(false) }}>
            <section role="dialog" aria-modal="true" aria-labelledby="campaign-entry-title" className="w-full max-w-md rounded-lg border border-black/12 bg-white p-6 shadow-xl">
              <h2 id="campaign-entry-title" className="text-xl font-semibold text-[var(--ra-ink,#000000)]">Create a campaign</h2>
              <p className="mt-2 text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">Set your objective, audience, and creative in a few guided steps.</p>
              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button autoFocus type="button" onClick={() => setShowCampaignEntry(false)} className="h-11 rounded-lg border border-black/12 px-5 text-sm font-semibold text-[var(--ra-ink,#000000)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black">Maybe later</button>
                <Link href="/campaigns/new" onClick={() => setShowCampaignEntry(false)} className="inline-flex h-11 items-center justify-center rounded-lg bg-[var(--ra-cta,#000000)] px-5 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black">Create Campaign</Link>
              </div>
            </section>
          </div>
        )}
      </ToastProvider>
    </TooltipProvider>
  )
}
