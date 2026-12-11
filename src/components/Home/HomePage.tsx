import { FeatureBento } from '@/components/landing-v2/FeatureBento'
import { Hero } from '@/components/landing-v2/Hero'
import { CampaignSections } from '@/components/landing-v2/CampaignSections'
import { CampaignSetupCanvas } from '@/components/landing-v2/CampaignSetupCanvas'
import { PlatformWorkflowTabs } from '@/components/landing-v2/PlatformWorkflowTabs'
import { ReachCloseToHome } from '@/components/landing-v2/ReachCloseToHome'
import { LandingProductSections } from '@/components/landing-v2/LandingProductSections'
import { PlatformAtWork } from '@/components/landing-v2/PlatformAtWork'
import { BuiltForAdOperations } from '@/components/landing-v2/BuiltForAdOperations'
import { LandingScrollReveal } from '@/components/landing-v2/LandingScrollReveal'
import { DashboardPreview } from '@/components/landing-v2/DashboardPreview'
import { FaqSection } from '@/components/landing-v2/FaqSection'
import { Footer } from '@/components/landing/Footer'
import { Navbar } from '@/components/landing/Navbar'

export function HomePage() {
  return (
    <div className="ra-home min-h-screen bg-[var(--ra-bg)] text-[var(--ra-ink)]">
      <LandingScrollReveal />
      <Navbar />
      <main>
        <Hero />
        <DashboardPreview />
        <CampaignSections />
        <CampaignSetupCanvas />
        <PlatformWorkflowTabs />
        <ReachCloseToHome />
        <LandingProductSections />
        <PlatformAtWork />
        <BuiltForAdOperations />
        <FeatureBento />
        <FaqSection />
      </main>
      <Footer variant="landing" />
    </div>
  )
}
