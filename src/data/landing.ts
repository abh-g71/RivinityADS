export const landingNav = {
  links: [
    { label: 'Overview', href: '/#overview' },
    { label: 'Estimator', href: '/#estimator' },
    { label: 'Consoles', href: '/#consoles' },
    { label: 'How it Works', href: '/#how-it-works' },
    { label: 'Publisher Tag', href: '/publisher/placements' },
  ],
  brand: 'RivinityADS',
  brandLabel: 'RivinityADS home',
  cta: 'Launch Campaign',
  openMenu: 'Open navigation menu',
  closeMenu: 'Close navigation menu',
  navigationLabel: 'Main navigation',
  mobileNavigationLabel: 'Mobile navigation',
}

export const consoleShowcaseContent = {
  title: 'Campaign setup, review, and delivery in one place.',
  workflow: [
    {
      title: 'Campaign Posting',
      description:
        'Set a budget, choose audiences by city or region worldwide, and select placements.',
    },
    {
      title: 'Pre-flight Ad Tester',
      description:
        'Preview creative formats and check landing pages before submitting a campaign for review.',
    },
    {
      title: 'Admin Approval',
      description:
        'Review campaign details and creative checks before approving ads for delivery.',
    },
    {
      title: 'Live Delivery',
      description:
        'Track delivery and forecast impressions across publisher inventory in multiple regions.',
    },
    {
      title: 'Publisher Script Studio',
      description:
        'Prepare a publisher tag and manage placements from the publisher console.',
    },
  ],
  embedCopyLabel: 'Copy',
  embedCopiedLabel: 'Copied',
  embedErrorLabel: 'Could not copy. Please copy the snippet manually.',
  embedCopyAnnouncement: 'Embed snippet copied to clipboard.',
  embedSnippet:
    '<script async src="https://ads.rivinityads.in/tag.js" data-placement="YOUR_PLACEMENT_ID"></script>',
} as const

export const landingFooter = {
  brandDescription:
    'Campaign delivery and publisher tools for brands and publishers worldwide.',
  columns: [
    {
      heading: 'Platform',
      links: [
        { label: 'Advertisers', href: '/advertisers' },
        { label: 'Publishers', href: '/publishers' },
        { label: 'Ad Formats', href: '/ad-formats' },
      ],
    },
    {
      heading: 'Account',
      links: [
        { label: 'Log in', href: '/login' },
        { label: 'Get started', href: '/signup' },
        { label: 'Account help', href: '/forgot-password' },
      ],
    },
  ],
  copyright: '© 2026 RivinityADS',
  note: 'Built for brands & publishers worldwide.',
  navigationLabel: 'Footer navigation',
} as const
