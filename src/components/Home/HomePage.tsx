import { AuctionWorkflow } from '@/components/landing-v2/AuctionWorkflow'
import { FeatureBento } from '@/components/landing-v2/FeatureBento'
import { Hero } from '@/components/landing-v2/Hero'
import { Footer } from '@/components/landing/Footer'
import { Navbar } from '@/components/landing/Navbar'

export function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--ra-bg)] text-[var(--ra-ink)]">
      <Navbar />
      <main>
        <Hero />
        <FeatureBento />
        <AuctionWorkflow />
      </main>
      <Footer />
    </div>
  )
}
