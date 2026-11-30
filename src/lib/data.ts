export const PLATFORM_FEE_LABEL = '₹0.00 Platform Fee'

export const landingNavLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'Estimator', href: '#estimator' },
  { label: 'Consoles', href: '#consoles' },
  { label: 'How it Works', href: '#how-it-works' },
  { label: 'Publisher Tag', href: '#publisher-tag' },
]

export const landingUiText = {
  brandName: 'RivinityADS',
  homeLinkLabel: 'RivinityADS home',
  launchCampaign: 'Launch Campaign',
  openMenu: 'Open navigation menu',
  closeMenu: 'Close navigation menu',
  mainNavigation: 'Main navigation',
  mobileNavigation: 'Mobile navigation',
  estimatedLabel: 'Estimated',
  indiaFirstLabel: 'India-first media buying',
} as const

export const heroContent = {
  eyebrowPrefix: 'Direct Indian Ad Exchange',
  titleFirst: 'Clearer reach.',
  titleHighlight: 'Bolder ₹ growth.',
  description:
    'Plan direct campaigns with clear ₹ INR budgets, fund with UPI or card, and reach audiences with city-level targeting across India.',
  primaryAction: 'Explore platform',
  secondaryAction: 'See how it works',
  primaryHref: '#consoles',
  secondaryHref: '#how-it-works',
  imageSrc: '/images/hero-photo.jpg',
  imageAlt: 'Editorial campaign planning scene for the RivinityADS ad exchange',
  imagePlaceholderLabel: 'Add /images/hero-photo.jpg to show the campaign photo.',
  approvalBadge: 'Ads approved in under 15 mins', // TODO: verify
  yieldLabel: 'Net yield',
  yieldValue: '+24.7%', // TODO: verify
  chartLabel: 'Illustrative net yield from June to December', // TODO: verify
  chartMonths: ['Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  chartValues: [26, 34, 30, 48, 43, 62, 78], // TODO: verify
  rating: '4.9/5', // TODO: verify
  ratingDescription: 'from',
  brandCount: '310+', // TODO: verify
  ratingAudience: 'Indian brands & publishers',
  avatars: ['R', 'A', 'S', 'M'],
} as const
