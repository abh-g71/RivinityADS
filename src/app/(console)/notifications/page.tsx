'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { EmptyState } from '@/components/shared/EmptyState'
import { PageHeader } from '@/components/shared/PageHeader'
import { useLocalStorageJson } from '@/components/shared/useLocalStorageJson'
import { useToast } from '@/components/shared/Toast'
import {
  isConsoleNotificationList,
  mockConsoleNotifications,
  mockSettingsStorageKeys,
} from '@/data/console'

type NotificationTab = 'all' | 'unread'

export default function NotificationsPage() {
  const [tab, setTab] = useState<NotificationTab>('all')
  const toast = useToast()
  const { value: notifications, setValue: saveNotifications } = useLocalStorageJson(
    mockSettingsStorageKeys.notificationItems,
    mockConsoleNotifications,
    isConsoleNotificationList,
  )
  const unreadCount = notifications.filter((notification) => !notification.read).length
  const visibleNotifications = useMemo(
    () => tab === 'unread' ? notifications.filter((notification) => !notification.read) : notifications,
    [notifications, tab],
  )

  function save(next: typeof notifications) {
    try {
      saveNotifications(next)
    } catch {
      toast({ title: 'Could not save notifications', description: 'Browser storage is unavailable.', variant: 'error' })
    }
  }

  function markAsRead(id: string) {
    save(notifications.map((notification) => notification.id === id ? { ...notification, read: true } : notification))
  }

  function markAllAsRead() {
    if (!unreadCount) return
    save(notifications.map((notification) => ({ ...notification, read: true })))
  }

  function deleteNotification(id: string) {
    save(notifications.filter((notification) => notification.id !== id))
  }

  return (
    <div className="space-y-4">
      <PageHeader
        breadcrumbs={[{ label: 'Advertiser' }, { label: 'Notifications' }]}
        title="Notifications"
        description="Example data"
        action={(
          <Button type="button" variant="outline" onClick={markAllAsRead} disabled={!unreadCount}>
            Mark all as read
          </Button>
        )}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Notification filter" className="inline-flex rounded-lg border border-black/12 bg-white p-1">
          {(['all', 'unread'] as const).map((value) => (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={tab === value}
              onClick={() => setTab(value)}
              className={`min-h-9 rounded-md px-4 text-sm font-medium capitalize focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)] ${tab === value ? 'bg-[var(--ra-cta,#000000)] text-white' : 'text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))] hover:bg-[var(--ra-soft,rgba(0,0,0,0.03))]'}`}
            >
              {value === 'all' ? `All (${notifications.length})` : `Unread (${unreadCount})`}
            </button>
          ))}
        </div>
        <p className="text-sm text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]" aria-live="polite">
          {unreadCount} unread
        </p>
      </div>

      {visibleNotifications.length ? (
        <ul className="space-y-3" aria-label={`${tab === 'unread' ? 'Unread' : 'All'} notifications`}>
          {visibleNotifications.map((notification) => (
            <li key={notification.id}>
              <Card className={`p-4 sm:p-5 ${notification.read ? '' : 'border-black/25'}`}>
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <span
                    aria-label={notification.read ? 'Read' : 'Unread'}
                    className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${notification.read ? 'bg-black/25' : 'bg-[var(--ra-green)]'}`}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">
                      <span className="font-medium">{notification.category}</span>
                      <span aria-hidden="true">·</span>
                      <time>{notification.time}</time>
                      {!notification.read && <span className="font-semibold text-[var(--ra-ink,#000000)]">Unread</span>}
                    </div>
                    <Link
                      href={notification.href}
                      onClick={() => markAsRead(notification.id)}
                      className="mt-1 inline-flex rounded-sm text-base font-semibold text-[var(--ra-ink,#000000)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ra-ink,#000000)]"
                    >
                      {notification.title}
                    </Link>
                    <p className="mt-1 text-sm leading-6 text-[var(--ra-ink-secondary,rgba(0,0,0,0.60))]">
                      {notification.description}
                    </p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2 sm:justify-end">
                    {!notification.read && (
                      <Button
                        type="button"
                        variant="ghost"
                        className="!h-9 !px-3 text-xs"
                        onClick={() => markAsRead(notification.id)}
                      >
                        Mark as read
                      </Button>
                    )}
                    <Button
                      type="button"
                      variant="ghost"
                      className="!h-9 !px-3 text-xs"
                      onClick={() => deleteNotification(notification.id)}
                      aria-label={`Delete ${notification.title} notification`}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState
          title={tab === 'unread' ? 'You are all caught up' : 'No notifications'}
          description={tab === 'unread' ? 'There are no unread notifications.' : 'New notifications will appear here.'}
        />
      )}
    </div>
  )
}
