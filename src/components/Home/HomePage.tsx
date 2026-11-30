import { Hero } from '@/components/Home/Hero'
import { Navbar } from '@/components/Home/Navbar'

export function HomePage() {
  return (
    <div
      className="editorial-site min-h-screen overflow-x-clip bg-editorial-page text-editorial-ink"
      style={{ fontFamily: 'var(--font-inter)' }}
    >
      <Navbar />
      <main>
        <Hero />
      </main>
    </div>
  )
}
