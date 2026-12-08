// Mock-only console shell content. No balance, user, or notification data is connected to a backend.
export const mockConsoleUser = {
  name: 'Abhi',
  initials: 'A',
}

export const mockConsoleEmail = 'abhi@example.invalid'
export const mockApiKey = 'rva_demo_local-preview-key'
export const mockSettingsStorageKeys = {
  profile: 'rivinityads.settings-profile.v1',
  notifications: 'rivinityads.settings-notifications.v1',
  notificationItems: 'rivinityads.console-notifications.v1',
  apiKey: 'rivinityads.settings-api-key.v1',
} as const
export const mockNotificationPreferences = {
  security: true,
  product: false,
  account: true,
}

// Generated values are deliberately fake and must never be accepted as credentials.
export function createMockApiKey() {
  return `rva_demo_${Math.random().toString(36).slice(2, 14).padEnd(12, '0')}`
}

export const mockAdvertiserBalance = 0

export type ConsoleNotification = {
  id: string
  category: 'Campaign' | 'Billing' | 'Support'
  title: string
  description: string
  time: string
  href: string
  read: boolean
}

export const mockConsoleNotifications: ConsoleNotification[] = [
  {
    id: 'campaign-approved',
    category: 'Campaign',
    title: 'Campaign approved',
    description: 'Spring launch preview has been approved and is ready to run.',
    time: 'Today',
    href: '/campaigns/RV-1042',
    read: false,
  },
  {
    id: 'campaign-rejected',
    category: 'Campaign',
    title: 'Campaign rejected',
    description: 'Product awareness demo needs changes before it can run.',
    time: 'Today',
    href: '/campaigns',
    read: false,
  },
  {
    id: 'low-balance',
    category: 'Billing',
    title: 'Low balance',
    description: 'Your example balance is running low. Add funds to keep campaigns ready.',
    time: 'Yesterday',
    href: '/add-funds',
    read: false,
  },
  {
    id: 'budget-used-up',
    category: 'Campaign',
    title: 'Budget used up',
    description: 'A campaign has reached its example budget limit.',
    time: 'Yesterday',
    href: '/campaigns',
    read: false,
  },
  {
    id: 'support-reply',
    category: 'Support',
    title: 'Support replied',
    description: 'There is a new reply on your billing question.',
    time: 'Nov 18',
    href: '/support',
    read: true,
  },
]

export function isConsoleNotificationList(value: unknown): value is ConsoleNotification[] {
  return Array.isArray(value) && value.every((item) =>
    item !== null
    && typeof item === 'object'
    && 'id' in item && typeof item.id === 'string'
    && 'category' in item && (item.category === 'Campaign' || item.category === 'Billing' || item.category === 'Support')
    && 'title' in item && typeof item.title === 'string'
    && 'description' in item && typeof item.description === 'string'
    && 'time' in item && typeof item.time === 'string'
    && 'href' in item && typeof item.href === 'string'
    && 'read' in item && typeof item.read === 'boolean',
  )
}
