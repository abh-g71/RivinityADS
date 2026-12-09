'use client'

import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { Sidebar } from './Sidebar'
import { TopBar } from './Topbar'
import type { ConsoleRole } from '@/data/navigation'
import { TooltipProvider } from '@/components/primitives/tooltip'
import { ToastProvider } from '@/components/shared/Toast'
import { ConsoleRoleProvider } from '@/components/shared/ConsoleRoleContext'
import { PageTransition } from '@/components/shared/PageTransition'
import { GuidedCampaignWizard } from '@/features/advertiser/GuidedCampaignWizard'

export function ConsoleLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [contentScrolled, setContentScrolled] = useState(false)
  const [showCampaignEntry, setShowCampaignEntry] = useState(false)
  const [campaignInitialCountry, setCampaignInitialCountry] = useState('')
  const pathname = usePathname()
  const previousPathname = useRef(pathname)
  const checkedInitialRoute = useRef(false)
  const router = useRouter()
  const role: ConsoleRole =
    pathname.startsWith('/publisher')
      ? 'publisher'
      : pathname.startsWith('/admin')
        ? 'admin'
        : 'advertiser'
  const campaignRoute = pathname === '/campaigns/new'
  const campaignWizardOpen = role === 'advertiser' && (showCampaignEntry || campaignRoute)

  useEffect(() => {
    if (previousPathname.current !== pathname) {
      previousPathname.current = pathname
      setShowCampaignEntry(false)
      return
    }

    if (checkedInitialRoute.current) return
    checkedInitialRoute.current = true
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
    const closeCampaignEntry = () => setShowCampaignEntry(false)
    window.addEventListener('ra:close-campaign-picker', closeCampaignEntry)
    window.addEventListener('popstate', closeCampaignEntry)
    return () => {
      window.removeEventListener('ra:close-campaign-picker', closeCampaignEntry)
      window.removeEventListener('popstate', closeCampaignEntry)
    }
  }, [])

  useEffect(() => {
    const openCampaignPicker = (event: Event) => {
      if (role !== 'advertiser') return
      const detail = (event as CustomEvent<{ href?: string }>).detail
      if (pathname === '/campaigns/new') {
        window.dispatchEvent(new Event('ra:restart-guided-campaign'))
        return
      }
      let country = ''
      if (detail?.href) {
        try { country = new URL(detail.href, window.location.origin).searchParams.get('country') ?? '' } catch { country = '' }
      }
      setCampaignInitialCountry(country)
      setShowCampaignEntry(true)
    }
    window.addEventListener('ra:open-campaign-picker', openCampaignPicker)
    return () => window.removeEventListener('ra:open-campaign-picker', openCampaignPicker)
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
        <div className="console-shell flex h-svh overflow-hidden bg-[#F6F7F6]">
          <Sidebar
            role={role}
            isOpen={menuOpen}
            isCollapsed={sidebarCollapsed}
            campaignWizardOpen={campaignWizardOpen}
            onClose={() => setMenuOpen(false)}
            onToggleCollapse={() => setSidebarCollapsed((collapsed) => !collapsed)}
          />
          <div className="flex min-h-0 min-w-0 flex-1 flex-col">
            <TopBar
              role={role}
              hasScrolled={contentScrolled}
              onMenuClick={() => setMenuOpen(true)}
              onLogout={() => router.push('/login')}
            />
            <main onScroll={(event) => setContentScrolled(event.currentTarget.scrollTop > 0)} className={`console-page console-scrollbar relative flex min-h-0 flex-1 flex-col ${campaignWizardOpen ? 'overflow-hidden' : 'overflow-auto overscroll-contain'} ${campaignRoute ? 'p-0' : pathname === '/reports' ? 'p-3 pb-6 lg:snap-y lg:snap-mandatory lg:scroll-p-0 lg:p-0' : pathname === '/ad-tester' ? 'p-3 pb-6 lg:overflow-hidden lg:p-0' : 'px-3 pt-3 pb-6 lg:px-4 lg:pt-4'}`}>
              <ConsoleRoleProvider role={role}>
                <div className={`min-h-0 flex-1 ${campaignWizardOpen && !campaignRoute ? 'invisible' : ''}`} aria-hidden={campaignWizardOpen && !campaignRoute} inert={campaignWizardOpen && !campaignRoute}>
                  <PageTransition pageKey={pathname}>{children}</PageTransition>
                </div>
              </ConsoleRoleProvider>
              {showCampaignEntry && role === 'advertiser' && <GuidedCampaignWizard embedded initialCountry={campaignInitialCountry} onClose={() => setShowCampaignEntry(false)} />}
            </main>
          </div>
        </div>
      </ToastProvider>
    </TooltipProvider>
  )
}
