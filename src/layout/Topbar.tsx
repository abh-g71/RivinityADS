'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Bell, CircleUserRound, LifeBuoy, Menu, Plus, Search, Settings } from 'lucide-react'
import { Button } from '../components/ui/Button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/primitives/dropdown-menu'
import { useToast } from '@/components/shared/Toast'
import { useLocalStorageJson } from '@/components/shared/useLocalStorageJson'
import {
  mockAdvertiserBalance,
  mockConsoleNotifications,
  mockConsoleUser,
  isConsoleNotificationList,
  mockSettingsStorageKeys,
  type ConsoleNotification,
} from '@/data/console'
import { getNavGroups, type ConsoleRole } from '@/data/navigation'

type TopBarProps = {
  role: ConsoleRole
  hasScrolled: boolean
  onMenuClick: () => void
  onLogout: () => void
}

const currency = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
})

export function TopBar({ role, hasScrolled, onMenuClick, onLogout }: TopBarProps) {
  const { value: notifications, setValue: saveNotifications } = useLocalStorageJson(
    mockSettingsStorageKeys.notificationItems,
    mockConsoleNotifications,
    isConsoleNotificationList,
  )
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const searchRef = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const toast = useToast()
  const unreadCount = notifications.filter((notification) => !notification.read).length
  const balance = currency.format(mockAdvertiserBalance)

  // Every page in this role's menu, with its section name, is searchable.
  const pages = useMemo(
    () => getNavGroups(role).flatMap((group) => group.items.map((item) => ({ ...item, section: group.title ?? 'Main' }))),
    [role],
  )
  const q = query.trim().toLowerCase()
  const results = (q ? pages.filter((p) => `${p.label} ${p.section}`.toLowerCase().includes(q)) : pages).slice(0, 7)

  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [])

  function go(href: string) {
    if (role === 'advertiser' && href === '/campaigns/new') window.dispatchEvent(new Event('ra:open-campaign-picker'))
    else {
      window.dispatchEvent(new Event('ra:close-campaign-picker'))
      router.push(href)
    }
    setOpen(false)
    setQuery('')
  }

  function markAllAsRead() {
    if (!unreadCount) return
    try {
      saveNotifications(notifications.map((notification) => ({ ...notification, read: true })))
      toast({ title: 'Notifications marked as read', description: 'All notifications are now read.', variant: 'success' })
    } catch {
      toast({ title: 'Could not save notifications', description: 'Browser storage is unavailable.', variant: 'error' })
    }
  }

  function markNotificationAsRead(notification: ConsoleNotification) {
    if (notification.read) return
    try {
      saveNotifications(notifications.map((item) =>
        item.id === notification.id ? { ...item, read: true } : item,
      ))
    } catch {
      toast({ title: 'Could not save notifications', description: 'Browser storage is unavailable.', variant: 'error' })
    }
  }

  return (
    <header className={`sticky top-0 z-20 flex min-h-[68px] flex-wrap items-center gap-x-6 gap-y-3 border-b border-slate-100 bg-white px-6 py-3.5 transition-shadow duration-300 ease-out motion-reduce:transition-none md:h-[68px] md:flex-nowrap ${hasScrolled ? 'shadow-[0_4px_12px_rgba(15,23,42,0.06)]' : 'shadow-none'}`}>
      <Button
        variant="ghost"
        className="h-9 w-9 shrink-0 px-0"
        onClick={onMenuClick}
        aria-label="Open menu"
      >
        <Menu className="h-5 w-5" aria-hidden="true" />
      </Button>
      <p className="min-w-fit max-w-[220px] truncate text-lg font-semibold tracking-tight text-slate-900">
        {role === 'publisher' ? 'Publisher Console' : role === 'admin' ? 'Admin Console' : 'Advertiser Console'}
      </p>

      {/* Search: own row on phones, centred on wider screens */}
      <div ref={searchRef} className="relative order-last w-full md:order-none md:mx-auto md:w-auto md:max-w-xl md:flex-1">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
        <input
          type="search"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true) }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Escape') setOpen(false)
            if (e.key === 'Enter' && results[0]) go(results[0].href)
          }}
          placeholder="Search pages, e.g. reports, add funds"
          aria-label="Search pages"
          autoComplete="off"
          className="h-10 w-full rounded-full border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent focus:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        {open && (
          <div className="absolute left-0 right-0 top-full z-30 mt-1 overflow-hidden rounded-lg border border-border bg-white p-1" role="listbox" aria-label="Search results">
            {results.length ? results.map((p) => (
              <button
                key={p.id}
                type="button"
                role="option"
                aria-selected="false"
                onClick={() => go(p.href)}
                className="flex w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-sm text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span>{p.label}</span>
                <span className="text-sm text-muted-foreground">{p.section}</span>
              </button>
            )) : <p className="px-3 py-3 text-sm text-muted-foreground">No pages match &ldquo;{query}&rdquo;.</p>}
          </div>
        )}
      </div>

      <div className="flex min-w-0 shrink-0 items-center gap-2 sm:gap-3">
        {role === 'advertiser' && (
          <>
            <Button
              type="button"
              aria-label="Create Campaign"
              className="shrink-0 bg-[#F97316] px-5 text-sm text-white hover:bg-[#EA580C] hover:text-white active:bg-[#EA580C] focus-visible:ring-[#F97316]"
              onClick={() => window.dispatchEvent(new Event('ra:open-campaign-picker'))}
            >
              <span className="lg:hidden">New</span>
              <span className="hidden lg:inline">Create Campaign</span>
            </Button>
            <Link
              href="/add-funds"
              className="inline-flex h-11 shrink-0 items-center gap-1 rounded-lg border border-border px-5 text-sm font-semibold text-foreground hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              aria-label={`Advertiser balance ${balance}. Add funds`}
            >
              <span className="hidden lg:inline">{balance}</span>
              <span aria-hidden="true">+</span>
            </Link>
          </>
        )}

        {role === 'publisher' && (
          <Link
            href="/publisher/websites"
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-[var(--ra-cta,#000000)] px-5 text-sm font-semibold text-white hover:bg-[var(--ra-cta-hover,rgba(0,0,0,0.85))] focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Add website</span>
            <span className="sm:hidden">Add</span>
          </Link>
        )}

        <DropdownMenu>
          <DropdownMenuTrigger
            className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`Notifications, ${unreadCount} unread`}
          >
            <Bell className="h-5 w-5" aria-hidden="true" />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 inline-flex min-w-4 items-center justify-center rounded-full bg-danger-600 px-1 text-sm font-semibold leading-4 text-white">
                {unreadCount}
              </span>
            )}
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 max-w-[calc(100vw-2rem)]">
            <div className="flex items-center justify-between gap-2">
              <DropdownMenuLabel>Notifications</DropdownMenuLabel>
              <DropdownMenuItem
                disabled={!unreadCount}
                onSelect={markAllAsRead}
                className="text-sm text-foreground"
              >
                Mark all as read
              </DropdownMenuItem>
            </div>
            <DropdownMenuSeparator />
            {notifications.map((notification) => (
              <DropdownMenuItem
                key={notification.id}
                onSelect={() => markNotificationAsRead(notification)}
                className="items-start gap-3 whitespace-normal py-3"
              >
                <span
                  aria-label={notification.read ? 'Read' : 'Unread'}
                  className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${notification.read ? 'bg-muted-foreground' : 'bg-primary'}`}
                />
                <span className="min-w-0">
                  <span className="block font-medium text-foreground">{notification.title}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{notification.description.replace(/\b(?:sample|mock)\s+/gi, '')}</span>
                  <span className="mt-1 block text-sm text-muted-foreground">{notification.time}</span>
                </span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger
            className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg px-2 text-sm font-semibold text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={`Open user menu for ${mockConsoleUser.name}`}
          >
            <CircleUserRound className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span className="hidden lg:inline">{mockConsoleUser.name}</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuLabel>{mockConsoleUser.name}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild>
              <Link href="/settings" className="flex items-center gap-2">
                <Settings aria-hidden="true" />
                Profile &amp; Settings
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem asChild>
              <Link href="/support" className="flex items-center gap-2">
                <LifeBuoy aria-hidden="true" />
                Support
              </Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={onLogout} variant="destructive">
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
