export const PLATFORM_FEE_LABEL = '₹0.00 platform fee'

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

export const heroContent = {
  imageSrc: '/images/hero-photo.jpg',
  imageAlt: 'Editorial campaign planning scene for the RivinityADS ad exchange',
  approvalBadge: 'Ads approved in under 15 mins', // TODO: verify
  yieldLabel: 'Net yield',
  yieldValue: '+24.7%', // TODO: verify
  chartLabel: 'Sample data: illustrative monthly net yield',
  chartMonths: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  chartValues: [26, 34, 30, 48, 43, 62, 78], // TODO: verify
  estimatedLabel: 'Estimated',
  sampleLabel: 'Sample data',
  indiaFirstLabel: 'India-first media buying',
  avatars: ['R', 'A', 'S', 'M'],
} as const

export const metricsStripContent = {
  statement:
    'Direct ad-tech infrastructure for Indian teams who want clearer metrics and bolder ROI.',
  metrics: [
    { value: '28+', label: 'Indian metros' }, // TODO: verify
    { value: PLATFORM_FEE_LABEL, label: '' },
    { value: '1.2B+', label: 'Monthly impressions' }, // TODO: verify
    { value: '<38ms', label: 'Auction latency' }, // TODO: verify
  ],
  partnersLabel: 'Partner ecosystem',
  partnerPlaceholders: [
    'Partner placeholder 01',
    'Partner placeholder 02',
    'Partner placeholder 03',
    'Partner placeholder 04',
    'Partner placeholder 05',
    'Partner placeholder 06',
  ],
} as const

export const consoleShowcaseContent = {
  eyebrow: 'Built for every side of the exchange',
  title: 'One connected advertising workflow.',
  accordionLabel: 'Platform workflow details',
  workflow: [
    {
      title: 'Campaign Posting',
      description:
        'Set your audience, choose placements, and publish an INR campaign with clear budget controls.',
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
        'Track delivery signals and forecast impressions across active publisher inventory.',
    },
    {
      title: 'Publisher Script Studio',
      description:
        'Prepare a publisher tag and manage placements from the publisher console.',
    },
  ],
  forecastTitle: 'Live impression and eCPM forecast',
  forecastSampleLabel: 'Sample data',
  regionGroupLabel: 'Choose forecast region',
  forecastSeriesLabel: 'Illustrative impressions and eCPM',
  chartTimes: ['00', '06', '12', '18', '24'],
  impressionsSeriesLabel: 'Impressions',
  ecpmSeriesLabel: 'eCPM',
  regions: [
    {
      name: 'Delhi NCR',
      ecpm: '₹84.20', // TODO: verify
      impressions: [18, 30, 25, 55, 66, 58, 84],
      ecpmTrend: [22, 38, 34, 49, 45, 70, 76],
    },
    {
      name: 'Mumbai',
      ecpm: '₹91.60', // TODO: verify
      impressions: [25, 35, 29, 62, 71, 64, 92],
      ecpmTrend: [30, 43, 40, 56, 52, 75, 86],
    },
    {
      name: 'Bengaluru',
      ecpm: '₹78.40', // TODO: verify
      impressions: [14, 28, 22, 48, 62, 54, 80],
      ecpmTrend: [18, 34, 31, 45, 42, 66, 72],
    },
  ],
  blendedEcpmLabel: 'Blended eCPM',
  nextPayoutLabel: 'Next payout: in 6 days', // TODO: verify
  payoutSampleLabel: 'Sample payout schedule',
  embedTitle: 'Publisher embed snippet',
  embedCopyLabel: 'Copy',
  embedCopiedLabel: 'Copied',
  embedErrorLabel: 'Could not copy. Please copy the snippet manually.',
  embedCopyAnnouncement: 'Embed snippet copied to clipboard.',
  embedSnippet:
    '<script async src="https://ads.rivinityads.in/tag.js" data-placement="YOUR_PLACEMENT_ID"></script>',
} as const

export const landingFooter = {
  brandDescription:
    'Campaign delivery and publisher tools with clear reporting at every step.',
  links: [
    { label: 'Advertisers', href: '/advertisers' },
    { label: 'Publishers', href: '/publishers' },
    { label: 'Ad formats', href: '/ad-formats' },
    { label: 'Log in', href: '/login' },
    { label: 'Get started', href: '/signup' },
    { label: 'Account help', href: '/forgot-password' },
  ],
  copyright: '© 2026 RivinityADS',
  note: 'For Indian teams · Budgets shown in INR',
  navigationLabel: 'Footer navigation',
} as const
