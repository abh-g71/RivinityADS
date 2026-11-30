import { FeatureBento } from '@/components/landing-v2/FeatureBento'
import { Hero } from '@/components/landing-v2/Hero'
import { ConsoleShowcase } from '@/components/landing-v2/ConsoleShowcase'
import { MetricsStrip } from '@/components/landing-v2/MetricsStrip'
import { Navbar } from '@/components/landing/Navbar'

export function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--ra-bg)] text-[var(--ra-ink)]">
      <Navbar />
      <main>
        <Hero />
        <FeatureBento />
        <MetricsStrip />
        <ConsoleShowcase />
      </main>
    </div>
  )
}
