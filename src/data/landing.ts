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
  eyebrowPrefix: 'Direct Indian Ad Exchange',
  advertiser: {
    eyebrow: 'For buying teams',
    headline: 'Clearer reach. Bolder ₹ growth.',
    description:
      'Plan direct campaigns with clear ₹ INR budgets, fund with UPI or card, and reach audiences across India.',
    cta: 'Explore platform',
    href: '/campaigns/new',
    stats: [
      { value: '₹4.2L+', label: 'daily spend managed' }, // TODO: verify
      { value: '1.2B', label: 'monthly impressions' }, // TODO: verify
      { value: '<40ms', label: 'auction response' }, // TODO: verify
    ],
  },
  publisher: {
    eyebrow: 'For supply teams',
    headline: 'Make every placement work harder.',
    description:
      'Manage inventory, review placement previews, and follow publisher activity in one workspace.',
    cta: 'View publisher tools',
    href: '/publisher',
    stats: [
      { value: '98.4%', label: 'sample fill rate' }, // TODO: verify
      { value: '₹12L+', label: 'monthly payouts tracked' }, // TODO: verify
      { value: '<40ms', label: 'auction response' }, // TODO: verify
    ],
  },
  titleFirst: 'Clearer reach.',
  titleHighlight: 'Bolder ₹ growth.',
  secondaryAction: 'See how it works',
  secondaryHref: '/#how-it-works',
  rating: '4.9/5', // TODO: verify
  ratingDescription: 'from',
  brandCount: '310+', // TODO: verify
  ratingAudience: 'Indian brands & publishers',
  avatars: ['R', 'A', 'S', 'M'],
  imageSrc: '/images/hero-photo.jpg',
  imageAlt: 'Editorial campaign planning scene for the RivinityADS ad exchange',
  imagePlaceholderLabel: 'Add /images/hero-photo.jpg to show the campaign photo.',
  approvalBadge: 'Ads approved in under 15 mins', // TODO: verify
  yieldLabel: 'Net yield',
  yieldValue: '+24.7%', // TODO: verify
  chartLabel: 'Sample data: illustrative monthly net yield',
  chartMonths: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  chartValues: [26, 34, 30, 48, 43, 62, 78], // TODO: verify
  advertiserToggle: 'For Advertisers',
  publisherToggle: 'For Publishers',
  roleGroupLabel: 'Choose your role',
  estimatedLabel: 'Estimated',
  sampleLabel: 'Sample data',
  indiaFirstLabel: 'India-first media buying',
} as const

export const capabilityContent = {
  eyebrow: 'Clear operations',
  title: 'The details stay in view.',
  description:
    'Tools for campaign setup, billing, and creative checks, with the same numbers from setup through delivery.',
  cards: [
    {
      number: '01',
      title: 'Precision Geo & Audience',
      heading: 'Choose a delivery area',
      description: 'Explore a sample delivery radius around a selected point.',
      link: 'Set targeting',
      href: '/campaigns/new',
    },
    {
      number: '02',
      title: 'Transparent ₹ Billing',
      heading: 'A line for every charge',
      description: 'Review sample spend and activity in a ledger-style preview.',
      link: 'View billing',
      href: '/finance',
    },
    {
      number: '03',
      title: 'Instant Creative QA',
      heading: 'Check before launch',
      description: 'Switch between a clean creative and common pre-flight issues.',
      link: 'Open ad tester',
      href: '/ad-tester',
    },
  ],
  geo: {
    place: 'Delhi NCR',
    previewLabel: 'Illustrative geo preview',
    radiusLabel: 'Targeting radius',
    radiusUnit: 'km',
    radiusOptions: [10, 25, 50],
    estimatedReachLabel: 'Sample estimated reach',
    reaches: ['620K', '1.4M', '2.9M'], // TODO: verify
  },
  ledger: {
    amounts: ['₹4,153.00', '₹2,410.00', '₹1,743.00'], // TODO: verify
    clicks: ['1,209', '718', '491'], // TODO: verify
    sampleNote: 'Illustrative ledger rows · not account data',
    spend: 'Spend',
    clickLabel: 'Clicks',
    fee: 'Fee',
    allCampaigns: 'All campaigns',
    sampleRows: ['Spring Launch · Native', 'Retargeting · Display'],
    platformFeeLabel: PLATFORM_FEE_LABEL,
  },
  qa: {
    valid: 'Valid',
    issue: 'Issue',
    validHeadline: 'A better fit for your everyday routine.',
    invalidHeadline: 'BUY NOW!!! LIMITED OFFER',
    rows: [
      { label: 'Headline length', valid: 'OK', issue: 'Avoid ALL CAPS', tone: 'amber' },
      { label: 'Image ratio', valid: '1.91:1', issue: '1.91:1', tone: 'neutral' }, // TODO: verify
      { label: 'Landing page', valid: 'HTTPS verified', issue: 'Missing HTTPS', tone: 'red' },
      { label: 'Policy check', valid: 'Passed', issue: 'Avoid ALL CAPS', tone: 'red' },
    ],
    sampleBrand: 'Summer Sale preview',
    brandMonogram: 'R',
  },
  ledgerAriaLabel: 'Sample billing ledger filters',
  qaAriaLabel: 'Creative QA sample state',
  geoMapAriaLabel: 'Illustrative map preview; click or use arrow keys to reposition the targeting circle',
} as const

export const formatContent = {
  eyebrow: 'Live ad slot',
  title: 'See each format in context.',
  description: 'Select a placement to preview how it can appear within a publication.',
  groupLabel: 'Ad format preview',
  formats: {
    Native: {
      ratio: '1.91:1',
      ctr: '1.20%', // TODO: verify
      use: 'In-feed articles and recommendations',
    }, // TODO: verify
    Display: {
      ratio: '300 × 250',
      ctr: '0.42%', // TODO: verify
      use: 'Sidebar and standard page placements',
    }, // TODO: verify
    Push: {
      ratio: '2:1',
      ctr: '1.80%', // TODO: verify
      use: 'Opt-in alerts and return visits',
    }, // TODO: verify
    Video: {
      ratio: '16:9',
      ctr: '0.85%', // TODO: verify
      use: 'In-stream and editorial video',
    }, // TODO: verify
  },
  labels: {
    ratio: 'Placement ratio',
    ctr: 'Typical CTR',
    bestFor: 'Best for',
    sponsored: 'Sponsored',
    publication: 'sample-publication.com / stories',
    publisher: 'The Daily Ledger',
    category: 'Business',
    story: 'What a changing market means for independent businesses',
    creativeHeadline: 'A practical guide to smarter energy use',
    creativeDescription: 'See how small changes can make a measurable difference at home.',
    cta: 'Learn more',
    pushLabel: 'Daily brief',
    videoLength: '0:15',
    storyBody: 'Sample publication article · Sample editorial',
    articleLine: 'Sponsored placement preview · sample data',
  },
} as const

export const auctionContent = {
  eyebrow: 'Auction workflow',
  title: 'From placement request to verified event in < 40ms.', // TODO: verify
  description: 'Each step records what was requested, selected, delivered, and measured.',
  steps: [
    { number: '01', title: 'Placement request', detail: 'A page calls for an ad.' },
    { number: '02', title: 'Bid match', detail: 'Eligible campaigns compete.' },
    { number: '03', title: 'Creative delivery', detail: 'The selected ad is served.' },
    { number: '04', title: 'Verified attribution', detail: 'Delivery and events are recorded.' },
  ],
  startCampaignLabel: 'Start a campaign',
  startCampaignHref: '/campaigns/new',
  launchHeading: 'Launch your first campaign.',
  publisherHeading: 'Make your inventory work harder.',
  publisherAction: 'Explore publisher tools',
  publisherHref: '/publishers',
  estimatorTitle: 'Reach & budget estimator',
  monthlyLabel: 'monthly',
  budgetLabel: 'Monthly campaign budget',
  minBudget: 10_000,
  maxBudget: 500_000,
  budgetStep: 10_000,
  initialBudget: 100_000,
  cpm: 24, // TODO: verify
  ctr: 0.0098, // TODO: verify
  impressionsLabel: 'Estimated impressions',
  clicksLabel: 'Estimated clicks',
  currency: 'INR',
  advertiserLabel: 'Advertiser',
  publisherLabel: 'Publisher',
  modeLabel: 'Choose estimator view',
  sampleLabel: 'Illustrative estimate · sample data',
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
